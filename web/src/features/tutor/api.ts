import { buildGeminiBody, type ChatTurn } from './prompt'

/**
 * Where the tutor proxy lives. Set `VITE_TUTOR_API` at build time to the Render
 * Web Service URL; left empty, the app assumes a same-origin `/api` (which is
 * what the local dev proxy provides).
 */
const API_BASE = (import.meta.env.VITE_TUTOR_API ?? '').replace(/\/$/, '')

export const tutorEndpoint = `${API_BASE}/api/tutor`
export const healthEndpoint = `${API_BASE}/api/health`

/** Model used when a student supplies their own key. Mirrors the proxy default. */
const DIRECT_MODEL = import.meta.env.VITE_GEMINI_MODEL ?? 'gemini-2.5-flash'

export const OWN_KEY_STORAGE = 'aula-fea:gemini-key'

export function readOwnKey(): string | null {
  try {
    const k = localStorage.getItem(OWN_KEY_STORAGE)
    return k && k.trim() ? k.trim() : null
  } catch {
    return null
  }
}

export function writeOwnKey(key: string | null) {
  try {
    if (key && key.trim()) localStorage.setItem(OWN_KEY_STORAGE, key.trim())
    else localStorage.removeItem(OWN_KEY_STORAGE)
  } catch {
    /* private mode — the key simply won't persist */
  }
}

export class TutorError extends Error {
  constructor(
    message: string,
    readonly kind: 'offline' | 'rate-limit' | 'auth' | 'server' | 'aborted',
  ) {
    super(message)
    this.name = 'TutorError'
  }
}

/** Wakes the sleeping free-tier service so the first real message isn't slow. */
export function warmUp(): void {
  if (!navigator.onLine) return
  // Fire and forget — a failure here is not worth surfacing.
  void fetch(healthEndpoint, { method: 'GET', cache: 'no-store' }).catch(() => {})
}

interface StreamArgs {
  system: string
  turns: ChatTurn[]
  signal: AbortSignal
  onChunk: (text: string) => void
}

/**
 * Streams a tutor reply, token by token.
 *
 * Routes through the proxy by default (key stays server-side). If the student
 * has saved their own key, calls Gemini directly — same request body either
 * way, so the two paths can't drift.
 */
export async function streamTutorReply({ system, turns, signal, onChunk }: StreamArgs): Promise<void> {
  if (!navigator.onLine) {
    throw new TutorError('offline', 'offline')
  }

  const ownKey = readOwnKey()
  const body = buildGeminiBody(system, turns)

  const url = ownKey
    ? `https://generativelanguage.googleapis.com/v1beta/models/${DIRECT_MODEL}:streamGenerateContent?alt=sse&key=${encodeURIComponent(ownKey)}`
    : tutorEndpoint

  let res: Response
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    })
  } catch (err) {
    if (signal.aborted) throw new TutorError('aborted', 'aborted')
    throw new TutorError(String(err), 'offline')
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    if (res.status === 429) throw new TutorError(detail || 'rate limited', 'rate-limit')
    if (res.status === 401 || res.status === 403) throw new TutorError(detail || 'auth', 'auth')
    throw new TutorError(detail || `HTTP ${res.status}`, 'server')
  }

  if (!res.body) throw new TutorError('empty response body', 'server')

  await readSse(res.body, signal, onChunk)
}

/**
 * Parses an SSE stream of Gemini `streamGenerateContent` events.
 *
 * Both the proxy and Gemini emit the same `data: {...}` frames, so one parser
 * serves both paths.
 */
async function readSse(
  stream: ReadableStream<Uint8Array>,
  signal: AbortSignal,
  onChunk: (text: string) => void,
): Promise<void> {
  const reader = stream.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (signal.aborted) throw new TutorError('aborted', 'aborted')

      buffer += decoder.decode(value, { stream: true })

      // SSE frames are separated by a blank line.
      let sep: number
      while ((sep = buffer.indexOf('\n\n')) !== -1) {
        const frame = buffer.slice(0, sep)
        buffer = buffer.slice(sep + 2)
        handleFrame(frame, onChunk)
      }
    }
    // Flush a final frame that arrived without a trailing blank line.
    if (buffer.trim()) handleFrame(buffer, onChunk)
  } finally {
    reader.releaseLock()
  }
}

function handleFrame(frame: string, onChunk: (text: string) => void) {
  for (const line of frame.split('\n')) {
    if (!line.startsWith('data:')) continue
    const payload = line.slice(5).trim()
    if (!payload || payload === '[DONE]') continue

    try {
      const json = JSON.parse(payload) as {
        candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[]
        error?: { message?: string }
      }
      if (json.error?.message) throw new TutorError(json.error.message, 'server')

      const parts = json.candidates?.[0]?.content?.parts
      if (parts) {
        for (const part of parts) {
          if (part.text) onChunk(part.text)
        }
      }
    } catch (err) {
      if (err instanceof TutorError) throw err
      // A partial JSON frame is normal mid-stream; the next read completes it.
    }
  }
}
