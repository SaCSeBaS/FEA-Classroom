import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { useTutor } from '@/features/tutor/TutorProvider'
import TutorChat from '@/features/tutor/TutorChat'

export default function TutorPage() {
  const { t } = useI18n()
  const { messages, reset } = useTutor()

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
        {messages.length > 0 && (
          <button type="button" onClick={reset} className="btn-secondary shrink-0 px-3 py-1.5 text-xs">
            <Icon name="refresh" size={14} />
            <span className="hidden sm:inline">{t('tutor.clearChat')}</span>
          </button>
        )}
      </header>

      <TutorChat />
    </div>
  )
}
