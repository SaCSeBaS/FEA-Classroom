import { asIsoDate, asString, createLocalStore, isRecord } from '@/lib/localStore'

/**
 * Saved tutor conversations, kept only in this browser - like quiz results,
 * no account is involved. Synced across tabs through the `storage` event.
 *
 * Only what the chat view needs is stored: the retrieved course text that is
 * sent to the model with each question is dropped, and each source keeps just
 * its title and link.
 */
export const TUTOR_HISTORY_KEY = 'aula-fea:tutor-chats'

/** Most recent conversations kept; older ones are dropped first. */
export const MAX_CHATS = 50
/** Rough ceiling on the stored JSON, well inside the ~5 MB localStorage quota. */
const MAX_CHARS = 2_000_000
const TITLE_CHARS = 80

export interface TutorSource {
  id: string
  title: string
  context: string
  href: string
}

export interface StoredMessage {
  id: string
  role: 'user' | 'model'
  text: string
  sources?: TutorSource[]
}

export interface TutorChatRecord {
  id: string
  title: string
  /** ISO timestamps. */
  createdAt: string
  updatedAt: string
  messages: StoredMessage[]
}

export interface TutorHistoryData {
  v: 1
  /** Most recently updated first. */
  chats: TutorChatRecord[]
}

const EMPTY: TutorHistoryData = { v: 1, chats: [] }

// ---------------------------------------------------------------------------
// Parsing - anything unexpected is dropped, never thrown
// ---------------------------------------------------------------------------

function parseSource(v: unknown): TutorSource | undefined {
  if (!isRecord(v)) return undefined
  const id = asString(v.id)
  const title = asString(v.title)
  const href = asString(v.href)
  if (!id || !title || !href) return undefined
  // Same key order as saveChat writes, so saved and parsed chats compare equal.
  return { id, title, context: asString(v.context) ?? '', href }
}

function parseMessage(v: unknown): StoredMessage | undefined {
  if (!isRecord(v)) return undefined
  const id = asString(v.id)
  const text = asString(v.text)
  if (!id || !text || (v.role !== 'user' && v.role !== 'model')) return undefined
  const sources = Array.isArray(v.sources)
    ? v.sources.map(parseSource).filter((s): s is TutorSource => Boolean(s))
    : []
  return { id, role: v.role, text, ...(sources.length > 0 ? { sources } : {}) }
}

function parseChat(v: unknown): TutorChatRecord | undefined {
  if (!isRecord(v)) return undefined
  const id = asString(v.id)
  const createdAt = asIsoDate(v.createdAt)
  if (!id || !createdAt || !Array.isArray(v.messages)) return undefined
  const messages = v.messages.map(parseMessage).filter((m): m is StoredMessage => Boolean(m))
  if (messages.length === 0) return undefined
  return {
    id,
    createdAt,
    updatedAt: asIsoDate(v.updatedAt) ?? createdAt,
    title: asString(v.title) || titleFrom(messages),
    messages,
  }
}

function parse(raw: unknown): TutorHistoryData {
  if (!isRecord(raw) || !Array.isArray(raw.chats)) return EMPTY
  const chats = raw.chats.map(parseChat).filter((c): c is TutorChatRecord => Boolean(c))
  return { v: 1, chats: sortChats(chats) }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const sortChats = (chats: TutorChatRecord[]) =>
  [...chats].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))

/** The first question, on one line and cut at a word boundary. */
export function titleFrom(messages: StoredMessage[]): string {
  const first = messages.find((m) => m.role === 'user')?.text ?? ''
  const line = first.replace(/\s+/g, ' ').trim()
  if (line.length <= TITLE_CHARS) return line
  const cut = line.slice(0, TITLE_CHARS)
  const space = cut.lastIndexOf(' ')
  return `${(space > TITLE_CHARS / 2 ? cut.slice(0, space) : cut).trimEnd()}…`
}

/** Keeps the newest chats within the count and size limits. */
function prune(chats: TutorChatRecord[]): TutorChatRecord[] {
  const kept = sortChats(chats).slice(0, MAX_CHATS)
  let size = JSON.stringify(kept).length
  // Never drop the newest chat: it's the one being written.
  while (kept.length > 1 && size > MAX_CHARS) {
    const dropped = kept.pop()!
    size -= JSON.stringify(dropped).length
  }
  return kept
}

export function newChatId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

const store = createLocalStore<TutorHistoryData>(TUTOR_HISTORY_KEY, parse, EMPTY)

export const useTutorHistory = store.use
export const getTutorHistory = store.get

export function getChat(id: string): TutorChatRecord | undefined {
  return store.get().chats.find((c) => c.id === id)
}

/**
 * Writes a conversation, creating it if needed. Empty model replies (a
 * placeholder still waiting for its first words) are left out; a chat with no
 * saved message is not stored at all.
 */
export function saveChat(id: string, messages: StoredMessage[]): void {
  const kept = messages
    .filter((m) => m.text.trim() !== '')
    .map(({ id: mid, role, text, sources }) => ({
      id: mid,
      role,
      text,
      ...(sources && sources.length > 0
        ? { sources: sources.map(({ id: sid, title, context, href }) => ({ id: sid, title, context, href })) }
        : {}),
    }))
  if (kept.length === 0) return

  // Reopening a chat must not move it to the top: only new content does.
  const stored = getChat(id)
  if (stored && JSON.stringify(stored.messages) === JSON.stringify(kept)) return

  store.set((prev) => {
    const now = new Date().toISOString()
    const existing = prev.chats.find((c) => c.id === id)
    const chat: TutorChatRecord = {
      id,
      title: existing?.title || titleFrom(kept),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      messages: kept,
    }
    return { v: 1, chats: prune([chat, ...prev.chats.filter((c) => c.id !== id)]) }
  })
}

export function deleteChat(id: string): void {
  store.set((prev) => ({ v: 1, chats: prev.chats.filter((c) => c.id !== id) }))
}

export function clearTutorHistory(): void {
  store.set(EMPTY)
}

// ---------------------------------------------------------------------------
// The conversation open in this tab - restored after a reload, but a new tab
// starts with a fresh chat (the history is one click away).
// ---------------------------------------------------------------------------

const ACTIVE_KEY = 'aula-fea:tutor-active'

export function readActiveChatId(): string | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage.getItem(ACTIVE_KEY)
  } catch {
    return null
  }
}

export function writeActiveChatId(id: string | null): void {
  try {
    if (typeof window === 'undefined') return
    if (id) window.sessionStorage.setItem(ACTIVE_KEY, id)
    else window.sessionStorage.removeItem(ACTIVE_KEY)
  } catch {
    /* private mode: the chat is still saved, only the reload restore is lost */
  }
}
