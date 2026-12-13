import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { useTutor } from './TutorProvider'
import TutorMarkdown from './TutorMarkdown'

/** Starter questions, tailored to whatever the student is currently reading. */
function useSuggestions(): string[] {
  const { lang } = useI18n()
  const { pageContext } = useTutor()

  if (pageContext?.kind === 'lesson') {
    return lang === 'es'
      ? [
          `Explícame «${pageContext.title}» con una analogía sencilla`,
          '¿Cuál es el error más común con este tema?',
          'Ponme un problema para practicar esto',
        ]
      : [
          `Explain “${pageContext.title}” with a simple analogy`,
          'What’s the most common mistake with this topic?',
          'Give me a problem to practise this',
        ]
  }

  if (pageContext?.kind === 'exercise') {
    return lang === 'es'
      ? [
          'Dame una pista sin resolverlo',
          '¿Por qué se usa esa fórmula y no otra?',
          'Explícame el paso que no entiendo',
        ]
      : [
          'Give me a hint without solving it',
          'Why that formula and not another?',
          'Explain the step I don’t understand',
        ]
  }

  return lang === 'es'
    ? [
        '¿Qué es realmente el método de elementos finitos?',
        '¿Cuándo uso análisis modal en vez de estático?',
        '¿Por qué mi esfuerzo no converge al refinar la malla?',
        'Diferencia entre esfuerzo plano y deformación plana',
      ]
    : [
        'What is the finite element method, really?',
        'When do I use modal analysis instead of static?',
        'Why doesn’t my stress converge as I refine the mesh?',
        'Difference between plane stress and plane strain',
      ]
}

export default function TutorChat({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useI18n()
  const { messages, streaming, waking, error, usingOwnKey, send, stop, pageContext } = useTutor()
  const [draft, setDraft] = useState('')
  const suggestions = useSuggestions()

  const scrollRef = useRef<HTMLDivElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const pinnedRef = useRef(true)

  // Follow the stream, but stop following the moment the student scrolls up to
  // re-read something.
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => {
      pinnedRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (pinnedRef.current) endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  // Grow the composer with its content, up to a ceiling.
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }, [draft])

  const submit = () => {
    const text = draft.trim()
    if (!text || streaming) return
    setDraft('')
    send(text)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* --- transcript --- */}
      <div ref={scrollRef} className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col justify-center py-6">
            <div className="mx-auto max-w-md text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300">
                <Icon name="sparkles" size={24} />
              </span>
              <h2 className="mt-4 text-base font-semibold">{t('tutor.title')}</h2>
              <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">{t('tutor.greeting')}</p>
            </div>

            <div className="mx-auto mt-6 w-full max-w-md space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
                {t('tutor.suggested')}
              </p>
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="card card-hover w-full px-3 py-2.5 text-left text-sm text-ink-700 dark:text-ink-300"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={compact ? 'space-y-5' : 'mx-auto max-w-3xl space-y-6'}>
            {messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-accent-600 px-4 py-2.5 text-[15px] leading-6 text-white dark:bg-accent-500 dark:text-ink-950">
                    {m.text}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300">
                    <Icon name="sparkles" size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    {m.text ? (
                      <TutorMarkdown text={m.text} />
                    ) : (
                      <p className="flex items-center gap-2 py-1 text-sm text-ink-500 dark:text-ink-400">
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-300 border-t-accent-500 dark:border-ink-600 dark:border-t-accent-400" />
                        {waking ? t('tutor.waking') : t('tutor.thinking')}
                      </p>
                    )}

                    {m.sources && m.sources.length > 0 && m.text && (
                      <details className="group mt-3">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs text-ink-500 transition-colors hover:text-ink-700 dark:text-ink-400 dark:hover:text-ink-200">
                          <Icon
                            name="chevron-right"
                            size={13}
                            className="transition-transform group-open:rotate-90"
                          />
                          {t('tutor.sources')} · {m.sources.length}
                        </summary>
                        <ul className="mt-2 space-y-1 border-l border-ink-200 pl-3 dark:border-ink-700">
                          {m.sources.map((s) => (
                            <li key={s.id}>
                              <Link
                                to={s.href}
                                className="text-xs text-ink-600 transition-colors hover:text-accent-700 dark:text-ink-400 dark:hover:text-accent-400"
                              >
                                {s.title}
                                <span className="text-ink-400 dark:text-ink-600"> · {s.context}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                </div>
              ),
            )}

            {error && (
              <div className="flex gap-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400">
                  <Icon name={error === 'offline' ? 'wifi-off' : 'alert'} size={15} />
                </span>
                <p className="flex-1 pt-1 text-sm text-ink-600 dark:text-ink-400">
                  {error === 'offline'
                    ? t('tutor.offline')
                    : error === 'rate-limit'
                      ? t('tutor.rateLimited')
                      : error === 'auth'
                        ? lang === 'es'
                          ? 'La clave de la API no es válida. Revísala en Ajustes.'
                          : 'The API key is not valid. Check it in Settings.'
                        : t('tutor.error')}
                </p>
              </div>
            )}

            <div ref={endRef} />
          </div>
        )}
      </div>

      {/* --- composer --- */}
      <div className="shrink-0 border-t border-ink-200 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 dark:border-ink-800 dark:bg-ink-900">
        <div className={compact ? '' : 'mx-auto max-w-3xl'}>
          {pageContext && (
            <p className="mb-2 flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400">
              <Icon name="book" size={13} />
              <span className="truncate">
                {t('tutor.contextOn')}: <span className="font-medium">{pageContext.title}</span>
              </span>
            </p>
          )}

          <div className="flex items-end gap-2 rounded-xl border border-ink-300 bg-white px-3 py-2 transition-colors focus-within:border-accent-500 dark:border-ink-700 dark:bg-ink-950">
            <textarea
              ref={textareaRef}
              rows={1}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  submit()
                }
              }}
              placeholder={t('tutor.placeholder')}
              aria-label={t('tutor.placeholder')}
              className="scrollbar-thin max-h-40 min-h-[24px] flex-1 resize-none bg-transparent py-1 text-[15px] text-ink-900 outline-none placeholder:text-ink-400 dark:text-ink-100"
            />
            {streaming ? (
              <button
                type="button"
                onClick={stop}
                className="btn-secondary shrink-0 px-2.5 py-1.5"
                aria-label={t('tutor.stop')}
                title={t('tutor.stop')}
              >
                <Icon name="stop" size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={!draft.trim()}
                className="btn-primary shrink-0 px-2.5 py-1.5"
                aria-label={t('tutor.send')}
                title={t('tutor.send')}
              >
                <Icon name="send" size={16} />
              </button>
            )}
          </div>

          <p className="mt-2 flex items-center justify-between gap-3 text-[11px] text-ink-400 dark:text-ink-500">
            <span>{t('tutor.disclaimer')}</span>
            {usingOwnKey && (
              <span className="flex shrink-0 items-center gap-1">
                <Icon name="key" size={11} />
                {t('tutor.usingOwnKey')}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
