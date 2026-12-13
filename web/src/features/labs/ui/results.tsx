import type { ReactNode } from 'react'
import Icon, { type IconName } from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import { DisplayMath, InlineMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import type { Localized } from '@/content/types'
import type { Issue, IssueLevel } from '../compute/common'
import { fmt } from './format'

export interface ResultRow {
  key: string
  label: string
  /** KaTeX symbol. */
  sym?: string
  value: number | string
  unit?: string
  sig?: number
  /** Short qualifier shown under the value, e.g. "tracción". */
  note?: string
  /** Visually emphasise (key result). */
  strong?: boolean
}

export function ResultTable({ rows, caption }: { rows: ResultRow[]; caption?: string }) {
  const { t } = useI18n()
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        {caption && <caption className="mb-2 text-left text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">{caption}</caption>}
        <thead className="sr-only">
          <tr>
            <th scope="col">{t('labs.quantity')}</th>
            <th scope="col">{t('labs.symbol')}</th>
            <th scope="col">{t('labs.value')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
          {rows.map((r) => (
            <tr key={r.key}>
              <th scope="row" className="py-1.5 pr-3 text-left font-normal text-ink-600 dark:text-ink-400">
                {r.label}
              </th>
              <td className="whitespace-nowrap py-1.5 pr-3 text-ink-600 dark:text-ink-400">{r.sym && <InlineMath tex={r.sym} />}</td>
              <td className={`py-1.5 text-right font-mono tabular-nums ${r.strong ? 'font-semibold text-ink-900 dark:text-ink-50' : 'text-ink-800 dark:text-ink-200'}`}>
                <span className="whitespace-nowrap">
                  {typeof r.value === 'number' ? fmt(r.value, r.sig) : r.value}
                  {r.unit && <span className="ml-1 font-sans text-xs font-normal text-ink-500 dark:text-ink-400">{r.unit}</span>}
                </span>
                {r.note && <span className="block font-sans text-xs font-normal text-ink-500 dark:text-ink-400">{r.note}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const levelStyle: Record<IssueLevel, { icon: IconName; wrap: string; key: 'labs.error' | 'labs.warning' | 'labs.info' }> = {
  error: { icon: 'alert', wrap: 'border-l-red-500 bg-red-50 text-red-900 dark:bg-red-950/30 dark:text-red-200', key: 'labs.error' },
  warning: { icon: 'alert', wrap: 'border-l-amber-500 bg-amber-50 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100', key: 'labs.warning' },
  info: { icon: 'info', wrap: 'border-l-ink-400 bg-ink-50 text-ink-800 dark:border-l-ink-500 dark:bg-ink-800/50 dark:text-ink-200', key: 'labs.info' },
}

/** Issues with an icon and a text label per level - never colour alone. Live region. */
export function IssueList({ issues, showEmpty = true }: { issues: Issue[]; showEmpty?: boolean }) {
  const { t, L } = useI18n()
  const order: IssueLevel[] = ['error', 'warning', 'info']
  const sorted = [...issues].sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level))
  return (
    <div aria-live="polite" aria-atomic="false">
      {sorted.length === 0 ? (
        showEmpty ? (
          <p className="flex items-center gap-1.5 text-sm text-ink-600 dark:text-ink-400">
            <Icon name="check-circle" size={16} aria-hidden="true" />
            {t('labs.noIssues')}
          </p>
        ) : null
      ) : (
        <ul className="space-y-2">
          {sorted.map((i, n) => {
            const s = levelStyle[i.level]
            return (
              <li key={`${i.code}-${i.field ?? ''}-${n}`} className={`rounded-lg border-l-4 px-3 py-2 text-sm leading-6 ${s.wrap}`}>
                <span className="mr-1 inline-flex items-center gap-1 font-semibold">
                  <Icon name={s.icon} size={15} aria-hidden="true" />
                  {t(s.key)}:
                </span>
                <InlineText text={L(i.text)} />
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export interface TheoryContent {
  equations: { tex: string; label?: Localized }[]
  assumptions: Localized[]
  domain: Localized[]
  sources: Localized[]
}

export function TheoryPanel({ theory, verified }: { theory: TheoryContent; verified: string }) {
  const { t, L } = useI18n()
  const list = (items: Localized[]) => (
    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-ink-700 dark:text-ink-300">
      {items.map((x, i) => (
        <li key={i}>
          <InlineText text={L(x)} />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold text-ink-900 dark:text-ink-100">{t('labs.equations')}</h4>
        <div className="mt-1 space-y-2">
          {theory.equations.map((e, i) => (
            <div key={i}>
              {e.label && <p className="text-xs text-ink-500 dark:text-ink-400"><InlineText text={L(e.label)} /></p>}
              <DisplayMath tex={e.tex} />
            </div>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-ink-900 dark:text-ink-100">{t('labs.assumptions')}</h4>
        {list(theory.assumptions)}
      </div>
      <div>
        <h4 className="text-sm font-semibold text-ink-900 dark:text-ink-100">{t('labs.domain')}</h4>
        {list(theory.domain)}
      </div>
      <div>
        <h4 className="text-sm font-semibold text-ink-900 dark:text-ink-100">{t('labs.sources')}</h4>
        {list(theory.sources)}
        <p className="mt-2 flex items-start gap-1.5 text-xs text-ink-500 dark:text-ink-400">
          <Icon name="shield-check" size={14} className="mt-px shrink-0" aria-hidden="true" />
          {t('labs.verified', { date: verified })}
        </p>
      </div>
    </div>
  )
}

/** A titled sub-section inside a lab. */
export function LabSection({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h3 className="mb-2 text-sm font-semibold text-ink-900 dark:text-ink-100">{title}</h3>
      {children}
    </section>
  )
}

/** Converts display rows to CSV rows for the export. */
export function toCsvRows(section: string, rows: ResultRow[]): import('./csv').CsvRow[] {
  return rows.map((r) => ({ section, name: r.label, symbol: r.sym, value: r.value, unit: r.unit }))
}
