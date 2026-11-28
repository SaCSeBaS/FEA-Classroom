/**
 * Must match `PROMPT_MARKER` in `web/src/features/tutor/prompt.ts`.
 *
 * The classroom builds the whole Gemini request — system instruction, retrieved
 * course material, conversation — and this service only attaches the key. That
 * keeps a single prompt definition shared between proxy mode and the student's
 * own-key mode, which otherwise drift apart.
 *
 * The cost of that design is that the endpoint accepts a model request body, so
 * requiring this marker is what stops it being used as a general-purpose Gemini
 * proxy: anyone wanting free inference would have to carry a system prompt that
 * constrains the model to this FEA course. Together with the per-IP rate limit
 * and the origin allowlist, that's proportionate for a classroom deployment.
 */
export const PROMPT_MARKER = 'AULA-FEA-TUTOR-v1'

const MAX_TURNS = 40
const MAX_SYSTEM_CHARS = 60_000
const MAX_TOTAL_CHARS = 200_000
const MAX_OUTPUT_TOKENS = 4096

interface Part {
  text?: unknown
}
interface Content {
  role?: unknown
  parts?: unknown
}

export type Validation =
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; error: string }

/**
 * Checks the shape and size of an incoming tutor request and returns a
 * sanitised body to forward. Anything unrecognised is dropped rather than
 * passed through, so the client can't set arbitrary Gemini parameters.
 */
export function validateTutorBody(raw: unknown): Validation {
  if (typeof raw !== 'object' || raw === null) {
    return { ok: false, error: 'Body must be a JSON object.' }
  }
  const body = raw as Record<string, unknown>

  // --- system instruction ---
  const system = body.systemInstruction as { parts?: Part[] } | undefined
  const systemText = system?.parts?.[0]?.text
  if (typeof systemText !== 'string' || !systemText) {
    return { ok: false, error: 'Missing systemInstruction.' }
  }
  if (!systemText.includes(PROMPT_MARKER)) {
    return { ok: false, error: 'This endpoint only serves the FEA classroom tutor.' }
  }
  if (systemText.length > MAX_SYSTEM_CHARS) {
    return { ok: false, error: 'System instruction too large.' }
  }

  // --- conversation ---
  const contents = body.contents
  if (!Array.isArray(contents) || contents.length === 0) {
    return { ok: false, error: 'Missing contents.' }
  }
  if (contents.length > MAX_TURNS) {
    return { ok: false, error: 'Conversation too long.' }
  }

  let total = systemText.length
  const cleanContents: { role: string; parts: { text: string }[] }[] = []

  for (const item of contents as Content[]) {
    const role = item.role
    if (role !== 'user' && role !== 'model') {
      return { ok: false, error: 'Each turn needs role "user" or "model".' }
    }
    if (!Array.isArray(item.parts)) {
      return { ok: false, error: 'Each turn needs a parts array.' }
    }
    const texts: { text: string }[] = []
    for (const part of item.parts as Part[]) {
      if (typeof part?.text !== 'string') {
        return { ok: false, error: 'Each part needs a text string.' }
      }
      total += part.text.length
      texts.push({ text: part.text })
    }
    cleanContents.push({ role, parts: texts })
  }

  if (total > MAX_TOTAL_CHARS) {
    return { ok: false, error: 'Request too large.' }
  }

  // --- generation config: clamp rather than trust ---
  const incoming = (body.generationConfig ?? {}) as Record<string, unknown>
  const temperature = clamp(numberOr(incoming.temperature, 0.4), 0, 1.5)
  const topP = clamp(numberOr(incoming.topP, 0.95), 0, 1)
  const maxOutputTokens = clamp(
    Math.round(numberOr(incoming.maxOutputTokens, 2048)),
    64,
    MAX_OUTPUT_TOKENS,
  )

  return {
    ok: true,
    body: {
      systemInstruction: { parts: [{ text: systemText }] },
      contents: cleanContents,
      generationConfig: { temperature, topP, maxOutputTokens },
      // Engineering text discusses fracture, failure and explosions; the
      // default thresholds occasionally trip on legitimate course content.
      safetySettings: [
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      ],
    },
  }
}

function numberOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}
