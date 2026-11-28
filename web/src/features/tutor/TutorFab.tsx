import { useLocation } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { useInstall } from '@/features/install'
import { useTutor } from './TutorProvider'

/** Floating button that opens the tutor from anywhere in the classroom. */
export default function TutorFab() {
  const { t } = useI18n()
  const { open, setOpen } = useTutor()
  const { showBanner } = useInstall()
  const { pathname } = useLocation()

  // Both live in the bottom-right on a phone. The install offer is transient
  // and dismissible, so it wins while it's up.
  if (open || showBanner || pathname === '/tutor') return null

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="pb-safe group fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-accent-600 py-3 pl-3.5 pr-4 text-white shadow-lg transition-all hover:bg-accent-700 hover:shadow-xl dark:bg-accent-500 dark:text-ink-950 dark:hover:bg-accent-400"
      aria-label={t('tutor.openPanel')}
    >
      <Icon name="sparkles" size={20} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-200 group-hover:max-w-[8rem] sm:max-w-[8rem]">
        {t('nav.tutor')}
      </span>
    </button>
  )
}
