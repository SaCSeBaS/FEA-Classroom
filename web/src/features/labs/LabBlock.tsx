import { Suspense } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import type { LabId } from '@/content/types'
import { getLab, labHref } from './registry'

/**
 * Renders the interactive lab `lab` inline in a lesson. The lab code is lazy;
 * until it arrives (and in the Node render check) a lightweight placeholder
 * with the title and a link to the full page is shown.
 */
export default function LabBlock({ lab, preset, caption }: { lab: LabId; preset?: Record<string, number>; caption?: string }) {
  const { t, L } = useI18n()
  const entry = getLab(lab)
  if (!entry) {
    return (
      <div role="note" className="card flex items-center gap-2 p-4 text-sm text-ink-600 dark:text-ink-400">
        <Icon name="alert" size={16} aria-hidden="true" />
        {t('labs.notFound')}: {lab}
      </div>
    )
  }
  const Lab = entry.component
  const fallback = (
    <div className="card my-2 flex flex-wrap items-center gap-3 p-4" role="status" aria-live="polite">
      <Icon name="flask" size={18} className="text-accent-600 dark:text-accent-400" aria-hidden="true" />
      <span className="font-semibold">{L(entry.title)}</span>
      <span className="text-sm text-ink-500 dark:text-ink-400">{t('labs.loading')}</span>
      <Link to={labHref(lab, preset)} className="link ml-auto text-sm">
        {t('labs.openFull')}
      </Link>
    </div>
  )
  return (
    <Suspense fallback={fallback}>
      <Lab mode="inline" preset={preset} caption={caption} />
    </Suspense>
  )
}
