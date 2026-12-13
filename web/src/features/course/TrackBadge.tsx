import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'

/** The visible "Referencia avanzada" marker on reference-track pages. */
export default function ReferenceBadge({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  return (
    <span
      className={`chip border border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200 ${className}`}
    >
      <Icon name="library" size={13} />
      {t('course.reference.badge')}
    </span>
  )
}
