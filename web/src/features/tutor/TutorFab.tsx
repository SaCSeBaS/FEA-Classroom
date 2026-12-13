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

  // The safe-area inset goes into the offset, not the padding: padding-bottom
  // would push the icon and label off centre. The label's margin only exists
  // while it's visible, so the collapsed button on a phone stays a circle.
  // Both live in the bottom-right on a phone. The install offer is transient
  // and dismissible, so it wins while it's up.
  if (open || showBanner || pathname === '/tutor') return null

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-5 z-30 flex items-center rounded-full bg-accent-600 p-3 text-white shadow-lg transition-all hover:bg-accent-700 hover:shadow-xl dark:bg-accent-500 dark:text-ink-950 dark:hover:bg-accent-400"
      aria-label={t('tutor.openPanel')}
    >
      <Icon name="sparkles" size={20} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium leading-5 transition-all duration-200 group-hover:ml-2 group-hover:mr-1 group-hover:max-w-[8rem] sm:ml-2 sm:mr-1 sm:max-w-[8rem]">
        {t('nav.tutor')}
      </span>
    </button>
  )
}
