import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useI18n } from '@/features/i18n'
import { buildSystemInstruction, normalizeTurns, type PageContext } from './prompt'
import { buildRetrievalQuery, retrieve, type RetrievedChunk } from './retrieval'
import { readOwnKey, streamTutorReply, TutorError, warmUp } from './api'

export interface TutorMessage {
  id: string
  role: 'user' | 'model'
  text: string
  /** Course material the answer drew on — rendered as source links. */
  sources?: RetrievedChunk[]
}

type ErrorKind = TutorError['kind'] | null

interface TutorValue {
  open: boolean
  setOpen: (open: boolean) => void
  messages: TutorMessage[]
  streaming: boolean
  /** True while the free-tier proxy is still waking from sleep. */
  waking: boolean
  error: ErrorKind
  usingOwnKey: boolean
  pageContext: PageContext | null
  send: (text: string) => void
  stop: () => void
  reset: () => void
  /** Opens the panel pre-filled with a question about the current page. */
  askAbout: (prompt: string) => void
  setPageContext: (ctx: PageContext | null) => void
}

const TutorContext = createContext<TutorValue | null>(null)

let counter = 0
const nextId = () => `m${++counter}`

/** How long the proxy may take before we tell the student it's waking up. */
const WAKE_NOTICE_MS = 2500

export function TutorProvider({ children }: { children: ReactNode }) {
  const { lang } = useI18n()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<TutorMessage[]>([])
  const [streaming, setStreaming] = useState(false)
  const [waking, setWaking] = useState(false)
  const [error, setError] = useState<ErrorKind>(null)
  const [pageContext, setPageContext] = useState<PageContext | null>(null)
  const [usingOwnKey, setUsingOwnKey] = useState(() => Boolean(readOwnKey()))

  const abortRef = useRef<AbortController | null>(null)
  const messagesRef = useRef<TutorMessage[]>([])
  messagesRef.current = messages

  // Wake the sleeping free-tier service while the student reads, so the first
  // message doesn't eat the cold start. Skipped when using an own key.
  useEffect(() => {
    if (readOwnKey()) return
    warmUp()
  }, [])

  // Keep the own-key flag honest if Settings changes it in another tab or view.
  useEffect(() => {
    const sync = () => setUsingOwnKey(Boolean(readOwnKey()))
    window.addEventListener('storage', sync)
    window.addEventListener('focus', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('focus', sync)
    }
  }, [])

  const stop = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    setStreaming(false)
    setWaking(false)
  }, [])

  const reset = useCallback(() => {
    stop()
    setMessages([])
    setError(null)
  }, [stop])

  const send = useCallback(
    (text: string) => {
      const question = text.trim()
      if (!question || streaming) return

      setError(null)
      setUsingOwnKey(Boolean(readOwnKey()))

      const userMessage: TutorMessage = { id: nextId(), role: 'user', text: question }
      const replyId = nextId()

      // Retrieve against the question plus a little recent context, so
      // follow-ups still land on the right lesson.
      const priorUserTurns = messagesRef.current.filter((m) => m.role === 'user').map((m) => m.text)
      const chunks = retrieve(lang, buildRetrievalQuery(question, priorUserTurns))

      setMessages((prev) => [
        ...prev,
        userMessage,
        { id: replyId, role: 'model', text: '', sources: chunks },
      ])

      const turns = normalizeTurns([
        ...messagesRef.current.map((m) => ({ role: m.role, text: m.text })),
        { role: 'user', text: question },
      ])

      const system = buildSystemInstruction(lang, chunks, pageContext ?? undefined)

      const controller = new AbortController()
      abortRef.current = controller
      setStreaming(true)

      // Only claim we're "waking" if the response is genuinely slow to start.
      let firstChunkSeen = false
      const wakeTimer = window.setTimeout(() => {
        if (!firstChunkSeen) setWaking(true)
      }, WAKE_NOTICE_MS)

      void streamTutorReply({
        system,
        turns,
        signal: controller.signal,
        onChunk: (delta) => {
          firstChunkSeen = true
          setWaking(false)
          setMessages((prev) =>
            prev.map((m) => (m.id === replyId ? { ...m, text: m.text + delta } : m)),
          )
        },
      })
        .catch((err: unknown) => {
          if (controller.signal.aborted) return
          const kind = err instanceof TutorError ? err.kind : 'server'
          setError(kind)
          // Drop the empty placeholder so the error isn't shown under a blank bubble.
          setMessages((prev) =>
            prev.filter((m) => !(m.id === replyId && m.role === 'model' && m.text === '')),
          )
        })
        .finally(() => {
          window.clearTimeout(wakeTimer)
          setStreaming(false)
          setWaking(false)
          abortRef.current = null
        })
    },
    [lang, pageContext, streaming],
  )

  const askAbout = useCallback(
    (prompt: string) => {
      setOpen(true)
      send(prompt)
    },
    [send],
  )

  // Abort any in-flight request when the provider unmounts.
  useEffect(() => () => abortRef.current?.abort(), [])

  const value = useMemo<TutorValue>(
    () => ({
      open,
      setOpen,
      messages,
      streaming,
      waking,
      error,
      usingOwnKey,
      pageContext,
      send,
      stop,
      reset,
      askAbout,
      setPageContext,
    }),
    [open, messages, streaming, waking, error, usingOwnKey, pageContext, send, stop, reset, askAbout],
  )

  return <TutorContext.Provider value={value}>{children}</TutorContext.Provider>
}

export function useTutor(): TutorValue {
  const ctx = useContext(TutorContext)
  if (!ctx) throw new Error('useTutor must be used inside <TutorProvider>')
  return ctx
}

/**
 * Tells the tutor what the student is currently reading. Call it from a page;
 * it clears itself on unmount.
 */
export function useTutorPageContext(ctx: PageContext | null) {
  const { setPageContext } = useTutor()
  const title = ctx?.title
  const href = ctx?.href
  const kind = ctx?.kind

  useEffect(() => {
    setPageContext(title && href && kind ? { title, href, kind } : null)
    return () => setPageContext(null)
  }, [title, href, kind, setPageContext])
}
