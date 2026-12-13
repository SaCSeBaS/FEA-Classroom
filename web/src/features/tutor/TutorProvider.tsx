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
import {
  clearTutorHistory,
  deleteChat,
  getChat,
  newChatId,
  readActiveChatId,
  saveChat,
  useTutorHistory,
  writeActiveChatId,
  type TutorSource,
} from './history'

export interface TutorMessage {
  id: string
  role: 'user' | 'model'
  text: string
  /**
   * Course material the answer drew on - rendered as source links. Fresh
   * answers carry the full retrieved chunks; saved ones keep only the links.
   */
  sources?: (RetrievedChunk | TutorSource)[]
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
  /** The saved conversation shown in the chat, or null for a new one. */
  activeId: string | null
  /** Starts an empty conversation; the current one stays in the history. */
  newChat: () => void
  /** Reopens a saved conversation. */
  openChat: (id: string) => void
  removeChat: (id: string) => void
  clearHistory: () => void
  /** Opens the panel pre-filled with a question about the current page. */
  askAbout: (prompt: string) => void
  setPageContext: (ctx: PageContext | null) => void
}

const TutorContext = createContext<TutorValue | null>(null)

// Random, not a counter: ids must stay unique against saved conversations.
const nextId = () => `m-${newChatId()}`

/** While a reply streams, save at most this often. */
const SAVE_EVERY_MS = 1000

/** How long the proxy may take before we tell the student it's waking up. */
const WAKE_NOTICE_MS = 2500

export function TutorProvider({ children }: { children: ReactNode }) {
  const { lang } = useI18n()
  const [open, setOpen] = useState(false)
  // A reload in the same tab brings back the conversation that was open.
  const [activeId, setActiveId] = useState<string | null>(() => {
    const id = readActiveChatId()
    return id && getChat(id) ? id : null
  })
  const [messages, setMessages] = useState<TutorMessage[]>(() =>
    activeId ? (getChat(activeId)?.messages ?? []) : [],
  )
  const [streaming, setStreaming] = useState(false)
  const [waking, setWaking] = useState(false)
  const [error, setError] = useState<ErrorKind>(null)
  const [pageContext, setPageContext] = useState<PageContext | null>(null)
  const [usingOwnKey, setUsingOwnKey] = useState(() => Boolean(readOwnKey()))

  const abortRef = useRef<AbortController | null>(null)
  const messagesRef = useRef<TutorMessage[]>([])
  messagesRef.current = messages
  const activeIdRef = useRef(activeId)
  activeIdRef.current = activeId
  const saveTimer = useRef<number | undefined>(undefined)
  const history = useTutorHistory()

  const cancelSave = useCallback(() => {
    window.clearTimeout(saveTimer.current)
    saveTimer.current = undefined
  }, [])

  // If the open conversation was deleted elsewhere (Settings, another tab),
  // don't resurrect it on the next save: start a new one instead. Reads the
  // store directly, so it never acts on a value older than the last save.
  useEffect(() => {
    if (activeId && messagesRef.current.length > 0 && !getChat(activeId) && !abortRef.current) {
      cancelSave()
      setActiveId(null)
      setMessages([])
      setError(null)
    }
  }, [history, activeId, cancelSave])

  // Save as the conversation changes: right away when idle, throttled while a
  // reply streams in.
  useEffect(() => {
    if (!activeId || messages.length === 0) return
    if (!streaming) {
      cancelSave()
      saveChat(activeId, messages)
      return
    }
    if (saveTimer.current === undefined) {
      saveTimer.current = window.setTimeout(() => {
        saveTimer.current = undefined
        if (activeIdRef.current === activeId) saveChat(activeId, messagesRef.current)
      }, SAVE_EVERY_MS)
    }
  }, [activeId, messages, streaming, cancelSave])

  useEffect(() => writeActiveChatId(activeId), [activeId])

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

  /** Stops any reply and saves where the current conversation got to. */
  const leaveCurrent = useCallback(() => {
    stop()
    cancelSave()
    const id = activeIdRef.current
    if (id && messagesRef.current.length > 0) saveChat(id, messagesRef.current)
  }, [stop, cancelSave])

  const newChat = useCallback(() => {
    leaveCurrent()
    setActiveId(null)
    setMessages([])
    setError(null)
  }, [leaveCurrent])

  const openChat = useCallback(
    (id: string) => {
      if (id === activeIdRef.current) return
      const chat = getChat(id)
      if (!chat) return
      leaveCurrent()
      setActiveId(id)
      setMessages(chat.messages)
      setError(null)
    },
    [leaveCurrent],
  )

  const removeChat = useCallback(
    (id: string) => {
      if (id === activeIdRef.current) {
        stop()
        cancelSave()
        setActiveId(null)
        setMessages([])
        setError(null)
      }
      deleteChat(id)
    },
    [stop, cancelSave],
  )

  const clearHistory = useCallback(() => {
    stop()
    cancelSave()
    setActiveId(null)
    setMessages([])
    setError(null)
    clearTutorHistory()
  }, [stop, cancelSave])

  const send = useCallback(
    (text: string) => {
      const question = text.trim()
      if (!question || streaming) return

      setError(null)
      setUsingOwnKey(Boolean(readOwnKey()))
      if (!activeIdRef.current) {
        const id = newChatId()
        activeIdRef.current = id
        setActiveId(id)
      }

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
      activeId,
      newChat,
      openChat,
      removeChat,
      clearHistory,
      askAbout,
      setPageContext,
    }),
    [
      open,
      messages,
      streaming,
      waking,
      error,
      usingOwnKey,
      pageContext,
      send,
      stop,
      activeId,
      newChat,
      openChat,
      removeChat,
      clearHistory,
      askAbout,
    ],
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
