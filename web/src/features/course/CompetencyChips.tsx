import type { Competency } from '@/content/types'
import { useI18n } from '@/features/i18n'

/**
 * Competency chips (report §02: C1 Comprender … C5 Decidir). The name is always
 * visible next to the code, and the observable performance is in `title` and
 * in a visually hidden description for screen readers, so nothing depends on
 * hovering.
 */
export default function CompetencyChips({
  competencies,
  className = '',
  size = 'sm',
}: {
  competencies?: Competency[]
  className?: string
  size?: 'sm' | 'md'
}) {
  const { t } = useI18n()
  if (!competencies || competencies.length === 0) return null
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label={t('course.module.competencies')}>
      {competencies.map((c) => (
        <li
          key={c}
          title={t(`course.comp.${c}.desc`)}
          className={[
            'chip border border-accent-200 bg-accent-50 text-accent-800 dark:border-accent-800 dark:bg-accent-950/40 dark:text-accent-300',
            size === 'md' ? 'px-3 py-1 text-sm' : '',
          ].join(' ')}
        >
          <span className="font-mono font-semibold">{c}</span>
          <span>{t(`course.comp.${c}`)}</span>
          <span className="sr-only">: {t(`course.comp.${c}.desc`)}</span>
        </li>
      ))}
    </ul>
  )
}
