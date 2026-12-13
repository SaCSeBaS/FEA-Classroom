import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { useTutor } from '@/features/tutor/TutorProvider'
import TutorChat from '@/features/tutor/TutorChat'
import TutorHistory from '@/features/tutor/TutorHistory'

export default function TutorPage() {
  const { t } = useI18n()
  const { messages, newChat } = useTutor()
  // Below lg the history replaces the chat; from lg up it's a side column.
  const [showHistory, setShowHistory] = useState(false)

  return (
    // Fills the viewport below the 4rem header so the composer pins to the bottom.
    <div className="flex h-[calc(100dvh-4rem)] flex-col">
      <header className="flex shrink-0 items-center gap-3 border-b border-ink-200 px-4 py-3 dark:border-ink-800 sm:px-6 lg:px-8">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300">
          <Icon name="sparkles" size={19} />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-semibold leading-tight">{t('tutor.title')}</h1>
          <p className="truncate text-xs text-ink-500 dark:text-ink-400">{t('tutor.subtitle')}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowHistory((v) => !v)}
          className="btn-secondary shrink-0 px-3 py-1.5 text-xs lg:hidden"
          aria-pressed={showHistory}
        >
          <Icon name={showHistory ? 'arrow-left' : 'history'} size={14} />
          <span className="hidden sm:inline">{showHistory ? t('tutor.backToChat') : t('tutor.history')}</span>
          <span className="sr-only sm:hidden">{showHistory ? t('tutor.backToChat') : t('tutor.showHistory')}</span>
        </button>
        {messages.length > 0 && (
          <button type="button" onClick={newChat} className="btn-secondary shrink-0 px-3 py-1.5 text-xs lg:hidden">
            <Icon name="plus" size={14} />
            <span className="hidden sm:inline">{t('tutor.clearChat')}</span>
            <span className="sr-only sm:hidden">{t('tutor.clearChat')}</span>
          </button>
        )}
      </header>

      <div className="flex min-h-0 flex-1">
        <aside
          className={`${showHistory ? 'flex' : 'hidden'} min-h-0 w-full flex-col border-ink-200 dark:border-ink-800 lg:flex lg:w-72 lg:shrink-0 lg:border-r`}
          aria-label={t('tutor.history')}
        >
          <TutorHistory onPick={() => setShowHistory(false)} />
        </aside>
        <div className={`${showHistory ? 'hidden' : 'flex'} min-h-0 min-w-0 flex-1 flex-col lg:flex`}>
          <TutorChat />
        </div>
      </div>
    </div>
  )
}
