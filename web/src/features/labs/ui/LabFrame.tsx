import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import InlineText, { stripInline } from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import type { LabId } from '@/content/types'
import type { Issue } from '../compute/common'
import { getLabMeta, labHref, type LabKind } from '../meta'
import { buildCsv, copyText, downloadText, type CsvRow } from './csv'
import { IssueList, TheoryPanel, type TheoryContent } from './results'

export type LabMode = 'inline' | 'page'

/** Props every lab component accepts. */
export interface LabProps {
  mode: LabMode
  /** Initial values keyed by the names in `LAB_PRESET_KEYS`. */
  preset?: Record<string, number>
  /** Author's caption from the lesson (inline mode). */
  caption?: string
}

export function KindBadge({ kind, short }: { kind: LabKind; short?: boolean }) {
  const { t } = useI18n()
  const fem = kind === 'fem'
  return (
    <span
      className={[
        'chip shrink-0 whitespace-nowrap border',
        fem
          ? 'border-accent-300 bg-accent-50 text-accent-800 dark:border-accent-700 dark:bg-accent-900/40 dark:text-accent-300'
          : 'border-ink-300 bg-ink-50 text-ink-700 dark:border-ink-600 dark:bg-ink-800 dark:text-ink-300',
      ].join(' ')}
    >
      <Icon name={fem ? 'grid' : 'sigma'} size={13} aria-hidden="true" />
      {fem ? t(short ? 'labs.kind.femShort' : 'labs.kind.fem') : t(short ? 'labs.kind.analyticalShort' : 'labs.kind.analytical')}
    </span>
  )
}

export interface LabFrameProps {
  id: LabId
  mode: LabMode
  caption?: string
  inputs: ReactNode
  figure: ReactNode
  /** Results, or null when the inputs are invalid. */
  results: ReactNode | null
  issues: Issue[]
  theory: TheoryContent
  /** Matrices, charts, comparisons: open in page mode, collapsed inline. */
  more?: ReactNode
  onReset: () => void
  /** Inputs and results for the CSV export (built on demand). */
  exportRows: () => CsvRow[]
  /** Current inputs, carried to the full page link. */
  params?: Record<string, number | string>
}

export default function LabFrame(p: LabFrameProps) {
  const { t, L, lang } = useI18n()
  const meta = getLabMeta(p.id)!
  const headingId = useId()
  const [status, setStatus] = useState('')
  const inline = p.mode === 'inline'

  const csv = () => {
    const rows: CsvRow[] = [...p.exportRows()]
    for (const i of p.issues) rows.push({ section: t('labs.csvIssue'), name: i.code, value: stripInline(i.text[lang]) })
    return buildCsv([t('labs.csvSection'), t('labs.quantity'), t('labs.symbol'), t('labs.value'), t('labs.unit')], rows)
  }
  const onCopy = async () => setStatus((await copyText(csv())) ? t('labs.copied') : t('labs.copyFailed'))
  const onDownload = () => {
    downloadText(`${p.id}.csv`, csv())
    setStatus(t('labs.downloaded'))
  }
  const onReset = () => {
    p.onReset()
    setStatus(t('labs.resetDone'))
  }

  const actions = (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn-secondary px-3 py-1.5" onClick={onReset}>
        <Icon name="refresh" size={15} aria-hidden="true" />
        {t('labs.reset')}
      </button>
      <button type="button" className="btn-secondary px-3 py-1.5" onClick={onCopy}>
        <Icon name="copy" size={15} aria-hidden="true" />
        {t('labs.copyCsv')}
      </button>
      <button type="button" className="btn-secondary px-3 py-1.5" onClick={onDownload}>
        <Icon name="download" size={15} aria-hidden="true" />
        {t('labs.downloadCsv')}
      </button>
      <p role="status" aria-live="polite" className="min-h-[1.25rem] text-xs text-ink-500 dark:text-ink-400">
        {status}
      </p>
    </div>
  )

  const resultsBlock =
    p.results ?? (
      <p className="flex items-center gap-1.5 text-sm text-ink-600 dark:text-ink-400">
        <Icon name="alert" size={16} aria-hidden="true" />
        {t('labs.fixInputs')}
      </p>
    )

  const theory = <TheoryPanel theory={p.theory} verified={meta.verified} />
  const notVerdict = (
    <p className="text-xs text-ink-500 dark:text-ink-400">{t('labs.notVerdict')}</p>
  )

  if (inline) {
    return (
      <section aria-labelledby={headingId} className="card my-2 overflow-hidden">
        <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-ink-200 bg-ink-50/70 px-4 py-3 dark:border-ink-800 dark:bg-ink-900/60">
          <Icon name="flask" size={18} className="text-accent-600 dark:text-accent-400" aria-hidden="true" />
          <h3 id={headingId} className="font-semibold text-ink-900 dark:text-ink-50">
            {L(meta.title)}
          </h3>
          <KindBadge kind={meta.kind} />
          <Link to={labHref(p.id, p.params)} className="link ml-auto inline-flex items-center gap-1 text-sm">
            {t('labs.openFull')}
            <Icon name="arrow-right" size={14} aria-hidden="true" />
          </Link>
        </header>
        <div className="space-y-5 p-4">
          {p.caption && (
            <p className="text-sm text-ink-700 dark:text-ink-300">
              <InlineText text={p.caption} />
            </p>
          )}
          <div className="grid gap-5 md:grid-cols-2">
            <fieldset className="min-w-0">
              <legend className="sr-only">{t('labs.inputs')}</legend>
              {p.inputs}
            </fieldset>
            <div className="min-w-0 space-y-4">
              <figure className="text-ink-800 dark:text-ink-200">{p.figure}</figure>
              <div>
                <h4 className="sr-only">{t('labs.results')}</h4>
                {resultsBlock}
              </div>
            </div>
          </div>
          <IssueList issues={p.issues} />
          {p.more && (
            <details className="group rounded-lg border border-ink-200 dark:border-ink-800">
              <summary className="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium text-ink-800 dark:text-ink-200">
                <Icon name="chevron-right" size={15} className="transition-transform group-open:rotate-90" aria-hidden="true" />
                {t('labs.more')}
              </summary>
              <div className="border-t border-ink-200 p-3 dark:border-ink-800">{p.more}</div>
            </details>
          )}
          <details className="group rounded-lg border border-ink-200 dark:border-ink-800">
            <summary className="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium text-ink-800 dark:text-ink-200">
              <Icon name="chevron-right" size={15} className="transition-transform group-open:rotate-90" aria-hidden="true" />
              {t('labs.theory')}
            </summary>
            <div className="border-t border-ink-200 p-3 dark:border-ink-800">{theory}</div>
          </details>
          {actions}
          {notVerdict}
        </div>
      </section>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <section aria-labelledby={`${headingId}-in`} className="card space-y-4 p-5 lg:self-start">
          <h2 id={`${headingId}-in`} className="font-semibold">
            {t('labs.inputs')}
          </h2>
          {p.inputs}
          <div className="border-t border-ink-200 pt-4 dark:border-ink-800">{actions}</div>
        </section>
        <div className="min-w-0 space-y-6">
          <section aria-labelledby={`${headingId}-fig`} className="card p-5">
            <h2 id={`${headingId}-fig`} className="mb-3 font-semibold">
              {t('labs.figure')}
            </h2>
            <figure className="mx-auto max-w-2xl text-ink-800 dark:text-ink-200">{p.figure}</figure>
          </section>
          <section aria-labelledby={`${headingId}-res`} className="card p-5">
            <h2 id={`${headingId}-res`} className="mb-3 font-semibold">
              {t('labs.results')}
            </h2>
            {resultsBlock}
          </section>
          <section aria-labelledby={`${headingId}-chk`} className="card p-5">
            <h2 id={`${headingId}-chk`} className="mb-3 font-semibold">
              {t('labs.checks')}
            </h2>
            <IssueList issues={p.issues} />
            <div className="mt-3">{notVerdict}</div>
          </section>
        </div>
      </div>
      {p.more && <div className="space-y-6">{p.more}</div>}
      <section aria-labelledby={`${headingId}-th`} className="card p-5">
        <h2 id={`${headingId}-th`} className="mb-3 font-semibold">
          {t('labs.theory')}
        </h2>
        {theory}
      </section>
    </div>
  )
}

/** Card wrapper for a block of `more` content: a card in page mode, plain inline. */
export function MoreCard({ title, mode, children }: { title: string; mode: LabMode; children: ReactNode }) {
  if (mode === 'inline') {
    return (
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-ink-900 dark:text-ink-100">{title}</h4>
        {children}
      </div>
    )
  }
  return (
    <section className="card p-5">
      <h2 className="mb-3 font-semibold">{title}</h2>
      {children}
    </section>
  )
}
