import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { useTutor } from './TutorProvider'
import TutorChat from './TutorChat'
import TutorHistory from './TutorHistory'
import { useTutorHistory } from './history'

/**
 * The tutor as a slide-over, available on every page. The full-page view at
 * `/tutor` renders the same `<TutorChat>` against the same provider state, so
 * a conversation survives moving between the two.
 */
export default function TutorPanel() {
  const { t } = useI18n()
  const { open, setOpen, newChat, messages } = useTutor()
  const { chats } = useTutorHistory()
  const { pathname } = useLocation()
  const [showHistory, setShowHistory] = useState(false)

  // Reopening the panel lands on the chat, not on the list left open last time.
  useEffect(() => {
    if (!open) setShowHistory(false)
  }, [open])

  // The dedicated page already shows the chat; the panel would be a duplicate.
  const onTutorPage = pathname === '/tutor'

  useEffect(() => {
    if (!open || onTutorPage) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    // Lock the page behind the panel on mobile, where it covers the viewport.
    const prev = document.body.style.overflow
    if (window.innerWidth < 1024) document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onTutorPage, setOpen])

  if (!open || onTutorPage) return null

  return (
    <div className="fixed inset-0 z-40 lg:left-auto lg:w-[28rem]">
      <div
        className="absolute inset-0 animate-drift-in bg-ink-950/40 backdrop-blur-sm lg:hidden"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="absolute inset-y-0 right-0 flex w-full animate-slide-in flex-col border-l border-ink-200 bg-white shadow-2xl dark:border-ink-800 dark:bg-ink-900 lg:w-[28rem]"
        role="dialog"
        aria-modal="true"
        aria-label={t('tutor.title')}
      >
        <header className="pt-safe flex h-14 shrink-0 items-center gap-2 border-b border-ink-200 px-4 dark:border-ink-800">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300">
            <Icon name="sparkles" size={16} />
          </span>
          <h2 className="flex-1 truncate text-sm font-semibold">
            {showHistory ? t('tutor.history') : t('tutor.title')}
          </h2>

          {showHistory ? (
            <button
              type="button"
              onClick={() => setShowHistory(false)}
              className="btn-ghost px-2"
              aria-label={t('tutor.backToChat')}
              title={t('tutor.backToChat')}
            >
              <Icon name="arrow-left" size={16} />
            </button>
          ) : (
            <>
              {chats.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowHistory(true)}
                  className="btn-ghost px-2"
                  aria-label={t('tutor.showHistory')}
                  title={t('tutor.showHistory')}
                >
                  <Icon name="history" size={16} />
                </button>
              )}
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={newChat}
                  className="btn-ghost px-2"
                  aria-label={t('tutor.clearChat')}
                  title={t('tutor.clearChat')}
                >
                  <Icon name="plus" size={16} />
                </button>
              )}
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="btn-ghost px-2"
            aria-label={t('nav.close')}
          >
            <Icon name="close" size={18} />
          </button>
        </header>

        {showHistory ? <TutorHistory onPick={() => setShowHistory(false)} /> : <TutorChat compact />}
      </aside>
    </div>
  )
}
