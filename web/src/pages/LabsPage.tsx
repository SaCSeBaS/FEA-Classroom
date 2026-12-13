import { Suspense, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { getModule, modulesInTrack, moduleLabel } from '@/content'
import { LAB_PRESET_KEYS } from '@/content/labs'
import { getLab, labRegistry, type LabEntry } from '@/features/labs/registry'
import { KindBadge } from '@/features/labs/ui/LabFrame'
import { parseInput } from '@/features/labs/ui/useLabInputs'

/**
 * Interactive labs (report §12): index of all labs at /labs, one lab at
 * /labs/:labId. A lab page accepts its preset inputs as query parameters
 * (e.g. /labs/cantilever?F=200), which is how the inline "open full page" link
 * carries the student's current values.
 */
export default function LabsPage() {
  const { labId } = useParams()
  if (labId === undefined) return <LabsIndex />
  const lab = getLab(labId)
  if (!lab) return <LabNotFound id={labId} />
  return <LabPage key={lab.id} lab={lab} />
}

function LabPage({ lab }: { lab: LabEntry }) {
  const { t, L, lang } = useI18n()
  const [params] = useSearchParams()
  const preset = useMemo(() => {
    const keys = Object.keys(LAB_PRESET_KEYS[lab.id] as Record<string, string>)
    const out: Record<string, number> = {}
    for (const k of keys) {
      const v = params.get(k)
      if (v !== null) {
        const n = parseInput(v)
        if (Number.isFinite(n)) out[k] = n
      }
    }
    return out
  }, [lab.id, params])
  const Lab = lab.component

  return (
    <>
      <PageHeader kicker={t('labs.title')} title={L(lab.title)}>
        <p className="mt-3 max-w-2xl text-pretty text-ink-600 dark:text-ink-400">
          <InlineText text={L(lab.summary)} />
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <KindBadge kind={lab.kind} />
          <span className="text-sm text-ink-600 dark:text-ink-400">
            <InlineText text={t(lab.kind === 'fem' ? 'labs.kindHelp.fem' : 'labs.kindHelp.analytical')} />
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-ink-500 dark:text-ink-400">{t('labs.inLessons')}:</span>
          {lab.modules.map((id) => {
            const m = getModule(id)
            return m ? (
              <Link key={id} to={`/learn/${id}`} className="chip border border-ink-200 text-ink-700 hover:border-accent-400 dark:border-ink-700 dark:text-ink-300">
                {moduleLabel(m, lang)} · {L(m.title)}
              </Link>
            ) : null
          })}
        </div>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link to="/labs" className="link mb-6 inline-flex items-center gap-1 text-sm">
          <Icon name="arrow-left" size={14} aria-hidden="true" />
          {t('labs.backToIndex')}
        </Link>
        <Suspense
          fallback={
            <p role="status" className="py-10 text-center text-sm text-ink-500">
              {t('labs.loading')}
            </p>
          }
        >
          <Lab mode="page" preset={preset} />
        </Suspense>
        {lab.reference.length > 0 && (
          <p className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-ink-500 dark:text-ink-400">{t('labs.reference')}:</span>
            {lab.reference.map((id) => {
              const m = getModule(id)
              return m ? (
                <Link key={id} to={`/learn/${id}`} className="link">
                  {L(m.title)}
                </Link>
              ) : null
            })}
          </p>
        )}
      </div>
    </>
  )
}

function LabCard({ lab }: { lab: LabEntry }) {
  const { t, L, lang } = useI18n()
  return (
    <li className="card card-hover relative flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-semibold text-ink-900 dark:text-ink-50">
          <Link to={`/labs/${lab.id}`} className="after:absolute after:inset-0 focus:outline-none">
            {L(lab.title)}
          </Link>
        </h2>
        <KindBadge kind={lab.kind} short />
      </div>
      <p className="mt-2 flex-1 text-sm leading-6 text-ink-600 dark:text-ink-400">
        <InlineText text={L(lab.summary)} />
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t('labs.inLessons')}>
        {lab.modules.map((id) => {
          const m = getModule(id)
          return m ? (
            <li key={id} className="chip bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
              {moduleLabel(m, lang)}
            </li>
          ) : null
        })}
      </ul>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-700 dark:text-accent-400" aria-hidden="true">
        {t('labs.open')}
        <Icon name="arrow-right" size={14} />
      </span>
    </li>
  )
}

function LabsIndex() {
  const { t, L, lang } = useI18n()
  const [module, setModule] = useState('')
  const course = modulesInTrack('course').filter((m) => labRegistry.some((l) => l.modules.includes(m.id)))
  const shown = module ? labRegistry.filter((l) => l.modules.includes(module)) : labRegistry
  const chip = (active: boolean) =>
    [
      'chip border transition-colors',
      active
        ? 'border-accent-500 bg-accent-50 text-accent-800 dark:bg-accent-900/50 dark:text-accent-300'
        : 'border-ink-200 text-ink-600 hover:border-ink-300 dark:border-ink-700 dark:text-ink-400',
    ].join(' ')
  return (
    <>
      <PageHeader kicker={t('labs.kicker')} title={t('labs.title')} subtitle={t('labs.subtitle')} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-4 text-sm text-ink-600 dark:text-ink-400">
          <p className="flex max-w-md items-start gap-2">
            <KindBadge kind="analytical" short />
            <span>
              <InlineText text={t('labs.kindHelp.analytical')} />
            </span>
          </p>
          <p className="flex max-w-md items-start gap-2">
            <KindBadge kind="fem" short />
            <span>
              <InlineText text={t('labs.kindHelp.fem')} />
            </span>
          </p>
        </div>
        <div role="group" aria-label={t('labs.filterLabel')} className="mt-6 flex flex-wrap gap-2">
          <button type="button" aria-pressed={module === ''} onClick={() => setModule('')} className={chip(module === '')}>
            {t('labs.filterAll')}
          </button>
          {course.map((m) => (
            <button key={m.id} type="button" aria-pressed={module === m.id} onClick={() => setModule(m.id)} className={chip(module === m.id)}>
              {moduleLabel(m, lang)} · {L(m.title)}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-500 dark:text-ink-400" aria-live="polite">
          {t('labs.count', { n: shown.length })}
        </p>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l) => (
            <LabCard key={l.id} lab={l} />
          ))}
        </ul>
      </div>
    </>
  )
}

function LabNotFound({ id }: { id: string }) {
  const { t, L } = useI18n()
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400">
        <Icon name="flask" size={26} aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-xl font-semibold tracking-tight">{t('labs.notFound')}</h1>
      <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
        <code className="rounded bg-ink-100 px-1 dark:bg-ink-800">{id}</code> - {t('labs.notFoundDesc')}
      </p>
      <ul className="mt-4 space-y-1.5">
        {labRegistry.map((l) => (
          <li key={l.id}>
            <Link to={`/labs/${l.id}`} className="link text-sm">
              {L(l.title)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
