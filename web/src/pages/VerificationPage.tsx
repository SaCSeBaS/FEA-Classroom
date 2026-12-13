import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Icon, { type IconName } from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import InlineText from '@/components/content/InlineText'
import { DisplayMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import {
  acceptanceChecks,
  errorCases,
  exampleConvergence,
  manufacturerReferences,
  practiceStages,
  referenceProblems,
  standardBenchmarks,
  verificationSections,
  vvConcepts,
} from '@/content/verification'
import BenchmarkCard from '@/features/verification/BenchmarkCard'
import ErrorCaseCard from '@/features/verification/ErrorCaseCard'
import ConvergenceCalculator from '@/features/verification/ConvergenceCalculator'

type SectionId = (typeof verificationSections)[number]['id']

const sectionIcon: Record<SectionId, IconName> = {
  vv: 'shield-check',
  'reference-library': 'pencil-ruler',
  'published-benchmarks': 'library',
  'error-metric': 'sigma',
  'convergence-calculator': 'target',
  acceptance: 'clipboard-check',
  'deliberate-errors': 'alert',
  documentation: 'list',
}

/**
 * Scrolls to `#id` after client-side navigation (the router doesn't), opening
 * any collapsed `<details>` that contains the target first.
 */
function useHashScroll() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    const el = document.getElementById(id)
    if (!el) return
    let parent = el.parentElement?.closest('details')
    while (parent) {
      parent.open = true
      parent = parent.parentElement?.closest('details') ?? null
    }
    const frame = requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [hash])
}

/** Highlights the section currently in view in the table of contents. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0])
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -60% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids])
  return active
}

const sectionIds = verificationSections.map((s) => s.id)

export default function VerificationPage() {
  const { t, L } = useI18n()
  useHashScroll()
  const active = useActiveSection(sectionIds)
  const mobileToc = useRef<HTMLDetailsElement>(null)

  const tocLinks = (onClick?: () => void) => (
    <ol className="space-y-0.5 text-sm">
      {verificationSections.map((s) => {
        const isActive = active === s.id
        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              onClick={onClick}
              aria-current={isActive ? 'location' : undefined}
              className={[
                'flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors',
                isActive
                  ? 'bg-accent-50 font-medium text-accent-800 dark:bg-accent-950/50 dark:text-accent-300'
                  : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800/60 dark:hover:text-ink-100',
              ].join(' ')}
            >
              <Icon name={sectionIcon[s.id]} size={15} className="shrink-0" />
              {L(s.title)}
            </a>
          </li>
        )
      })}
    </ol>
  )

  return (
    <>
      <PageHeader kicker={t('verif.kicker')} title={t('verif.title')} subtitle={t('verif.subtitle')} />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 lg:px-8 lg:py-8">
        {/* Table of contents: collapsible on small screens, sticky on large ones. */}
        <aside className="lg:order-none">
          <details ref={mobileToc} className="card mb-6 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              <Icon name="list" size={16} />
              {t('verif.tocToggle')}
              <Icon name="chevron-down" size={16} className="ml-auto" />
            </summary>
            <nav aria-label={t('verif.toc')} className="px-2 pb-3">
              {tocLinks(() => {
                if (mobileToc.current) mobileToc.current.open = false
              })}
            </nav>
          </details>
          <nav aria-label={t('verif.toc')} className="sticky top-20 hidden lg:block">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
              {t('verif.toc')}
            </p>
            {tocLinks()}
          </nav>
        </aside>

        <div className="min-w-0 space-y-14">
          <VvSection />

          <Section id="reference-library">
            <Prose text={t('verif.lib.intro')} />
            <Note icon="info" text={t('verif.lib.ownNote')} />
            <QuickIndex items={referenceProblems.map((b) => ({ id: b.id, title: L(b.title) }))} />
            <div className="space-y-6">
              {referenceProblems.map((b) => (
                <BenchmarkCard key={b.id} benchmark={b} />
              ))}
            </div>
          </Section>

          <Section id="published-benchmarks">
            <Prose text={t('verif.pub.intro')} />
            <div className="space-y-6">
              {standardBenchmarks.map((b) => (
                <BenchmarkCard key={b.id} benchmark={b} />
              ))}
            </div>
            <div className="card p-4 sm:p-5">
              <h3 className="flex items-center gap-2 font-semibold text-ink-900 dark:text-ink-50">
                <Icon name="library" size={17} className="text-accent-600 dark:text-accent-400" />
                {t('verif.pub.manufacturer')}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-ink-600 dark:text-ink-400">
                <InlineText text={t('verif.pub.manufacturerNote')} />
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink-700 dark:text-ink-300">
                {manufacturerReferences.map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <Icon name="external" size={15} className="mt-1 shrink-0 text-ink-400" />
                    <span className="min-w-0">
                      <InlineText text={L(r.text)} />
                      {r.url && (
                        <>
                          {' '}
                          <a href={r.url} target="_blank" rel="noopener noreferrer" className="link break-all">
                            {r.url.replace(/^https?:\/\//, '')}
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <ErrorMetricSection />

          <Section id="convergence-calculator">
            <ConvergenceCalculator />
          </Section>

          <AcceptanceSection />

          <Section id="deliberate-errors">
            <Prose text={t('verif.err.intro')} />
            <Note icon="info" text={t('verif.err.illustrative')} />
            <QuickIndex items={errorCases.map((c) => ({ id: c.id, title: L(c.title) }))} />
            <div className="space-y-6">
              {errorCases.map((c) => (
                <ErrorCaseCard key={c.id} errorCase={c} />
              ))}
            </div>
          </Section>

          <DocumentationSection />
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------------------
// Layout helpers
// ---------------------------------------------------------------------------

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const { L } = useI18n()
  const section = verificationSections.find((s) => s.id === id)!
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 space-y-5">
      <h2
        id={`${id}-heading`}
        className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-2xl"
      >
        <Icon name={sectionIcon[id]} size={22} className="shrink-0 text-accent-600 dark:text-accent-400" />
        {L(section.title)}
      </h2>
      {children}
    </section>
  )
}

function Prose({ text }: { text: string }) {
  return (
    <p className="max-w-prose text-pretty leading-7 text-ink-700 dark:text-ink-300">
      <InlineText text={text} />
    </p>
  )
}

function Note({ icon, text, tone = 'note' }: { icon: IconName; text: string; tone?: 'note' | 'warning' }) {
  const styles =
    tone === 'warning'
      ? 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/20'
      : 'border-ink-200 bg-accent-50/50 dark:border-ink-800 dark:bg-accent-950/20'
  const iconTone = tone === 'warning' ? 'text-amber-700 dark:text-amber-300' : 'text-accent-700 dark:text-accent-300'
  return (
    <aside className={`flex gap-2.5 rounded-xl border p-4 text-sm leading-6 text-ink-700 dark:text-ink-300 ${styles}`}>
      <Icon name={icon} size={17} className={`mt-0.5 shrink-0 ${iconTone}`} />
      <p className="min-w-0">
        <InlineText text={text} />
      </p>
    </aside>
  )
}

function QuickIndex({ items }: { items: { id: string; title: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            className="chip border border-ink-200 py-1 text-ink-700 transition-colors hover:border-accent-400 hover:text-accent-800 dark:border-ink-700 dark:text-ink-300 dark:hover:border-accent-600 dark:hover:text-accent-300"
          >
            {it.title}
          </a>
        </li>
      ))}
    </ul>
  )
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

function VvSection() {
  const { t, L } = useI18n()
  return (
    <Section id="vv">
      <Prose text={t('verif.vv.intro')} />

      {/* Table from sm up; stacked definition list on phones. */}
      <div className="hidden overflow-hidden rounded-xl border border-ink-200 dark:border-ink-800 sm:block">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-ink-50 text-left dark:bg-ink-800/60">
              <th scope="col" className="w-44 px-4 py-2.5 font-semibold">{t('verif.vv.concept')}</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">{t('verif.vv.question')}</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">{t('verif.vv.evidence')}</th>
            </tr>
          </thead>
          <tbody>
            {vvConcepts.map((c) => (
              <tr key={c.id} id={c.id} className="scroll-mt-24 border-t border-ink-200 align-top dark:border-ink-800">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-ink-900 dark:text-ink-100">
                  {L(c.name)}
                </th>
                <td className="px-4 py-3 leading-6 text-ink-700 dark:text-ink-300">
                  <InlineText text={L(c.question)} />
                </td>
                <td className="px-4 py-3 leading-6 text-ink-700 dark:text-ink-300">
                  <InlineText text={L(c.evidence)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-3 sm:hidden">
        {vvConcepts.map((c) => (
          <div key={c.id} className="card p-4">
            <h3 className="font-semibold text-ink-900 dark:text-ink-50">{L(c.name)}</h3>
            <dl className="mt-2 space-y-2 text-sm leading-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t('verif.vv.question')}
                </dt>
                <dd className="text-ink-700 dark:text-ink-300">
                  <InlineText text={L(c.question)} />
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t('verif.vv.evidence')}
                </dt>
                <dd className="text-ink-700 dark:text-ink-300">
                  <InlineText text={L(c.evidence)} />
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <aside className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
        <p className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-300">
          <Icon name="alert" size={16} />
          {t('verif.vv.warningTitle')}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-ink-700 dark:text-ink-300">
          <InlineText text={t('verif.vv.warning')} />
        </p>
      </aside>
    </Section>
  )
}

function ErrorMetricSection() {
  const { t, lang } = useI18n()
  const ref = exampleConvergence.reference
  const fmtPct = (q: number) =>
    `${((100 * Math.abs(q - ref)) / ref).toLocaleString(lang === 'es' ? 'es-PE' : 'en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 3,
    })} %`
  const num = (n: number, d = 3) =>
    n.toLocaleString(lang === 'es' ? 'es-PE' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

  return (
    <Section id="error-metric">
      <Prose text={t('verif.metric.intro')} />
      <div className="card px-4 py-3">
        <DisplayMath
          tex={
            lang === 'es'
              ? 'e = 100\\,\\dfrac{\\lvert q_{MEF} - q_{ref} \\rvert}{\\lvert q_{ref} \\rvert}\\ \\%'
              : 'e = 100\\,\\dfrac{\\lvert q_{FEM} - q_{ref} \\rvert}{\\lvert q_{ref} \\rvert}\\ \\%'
          }
        />
      </div>
      <ul className="max-w-prose space-y-3 text-sm leading-6 text-ink-700 dark:text-ink-300">
        <li className="flex gap-2.5">
          <Icon name="info" size={16} className="mt-1 shrink-0 text-accent-600 dark:text-accent-400" />
          <span className="min-w-0">
            <InlineText text={t('verif.metric.nearZero')} />
          </span>
        </li>
        <li className="flex gap-2.5">
          <Icon name="alert" size={16} className="mt-1 shrink-0 text-amber-600 dark:text-amber-400" />
          <span className="min-w-0">
            <InlineText text={t('verif.metric.no5')} />
          </span>
        </li>
      </ul>

      <div className="card p-4 sm:p-5">
        <h3 className="flex items-center gap-2 font-semibold text-ink-900 dark:text-ink-50">
          <Icon name="key" size={17} className="text-accent-600 dark:text-accent-400" />
          {t('verif.metric.conventions')}
        </h3>
        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-ink-700 dark:text-ink-300">
          <li className="flex gap-2">
            <Icon name="check" size={15} className="mt-1 shrink-0 text-accent-600 dark:text-accent-400" />
            <span>
              <InlineText text={t('verif.metric.tol1')} />
            </span>
          </li>
          <li className="flex gap-2">
            <Icon name="check" size={15} className="mt-1 shrink-0 text-accent-600 dark:text-accent-400" />
            <span>
              <InlineText text={t('verif.metric.tol2')} />
            </span>
          </li>
        </ul>
        <p className="mt-3 text-sm leading-6 text-ink-600 dark:text-ink-400">
          <InlineText text={t('verif.metric.conventionNote')} />
        </p>
      </div>
      <Prose text={t('verif.metric.record')} />

      <figure className="space-y-2">
        <h3 className="font-semibold text-ink-900 dark:text-ink-50">{t('verif.ex.title')}</h3>
        <div className="scrollbar-thin overflow-x-auto rounded-xl border border-ink-200 dark:border-ink-800">
          <table className="w-full border-collapse text-sm tabular-nums">
            <thead>
              <tr className="bg-ink-50 text-right dark:bg-ink-800/60">
                <th scope="col" className="px-3 py-2 font-semibold">{t('verif.ex.h')}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t('verif.ex.elements')}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t('verif.ex.delta')}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t('verif.ex.error')}</th>
              </tr>
            </thead>
            <tbody>
              {exampleConvergence.rows.map((r) => (
                <tr key={r.h} className="border-t border-ink-200 text-right dark:border-ink-800">
                  <td className="px-3 py-1.5">{r.h.toLocaleString(lang === 'es' ? 'es-PE' : 'en-US')}</td>
                  <td className="px-3 py-1.5">{r.elements.toLocaleString(lang === 'es' ? 'es-PE' : 'en-US')}</td>
                  <td className="px-3 py-1.5">{num(r.q)}</td>
                  <td className="px-3 py-1.5">{fmtPct(r.q)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figcaption className="text-sm text-ink-600 dark:text-ink-400">
          <InlineText text={t('verif.ex.caption')} />
        </figcaption>
      </figure>
    </Section>
  )
}

function AcceptanceSection() {
  const { t, L } = useI18n()
  const [done, setDone] = useState<Set<string>>(() => new Set())
  const toggle = (id: string) =>
    setDone((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <Section id="acceptance">
      <Prose text={t('verif.acc.intro')} />
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm font-medium text-ink-700 dark:text-ink-300" aria-live="polite">
          {t('verif.acc.progress', { n: done.size, total: acceptanceChecks.length })}
        </p>
        {done.size > 0 && (
          <button type="button" className="btn-ghost px-2 py-1" onClick={() => setDone(new Set())}>
            {t('verif.acc.reset')}
          </button>
        )}
      </div>
      <ol className="space-y-3">
        {acceptanceChecks.map((c, i) => {
          const checked = done.has(c.id)
          const inputId = `acc-input-${c.id}`
          return (
            <li
              key={c.id}
              id={c.id}
              className={[
                'card scroll-mt-24 p-4 transition-colors',
                checked ? 'border-emerald-400 dark:border-emerald-700' : '',
              ].join(' ')}
            >
              <div className="flex items-start gap-3">
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(c.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"
                />
                <div className="min-w-0">
                  <label htmlFor={inputId} className="cursor-pointer font-semibold text-ink-900 dark:text-ink-50">
                    <span className="mr-1.5 tabular-nums text-ink-400">{i + 1}.</span>
                    {L(c.title)}
                  </label>
                  <dl className="mt-1.5 space-y-1.5 text-sm leading-6">
                    <div>
                      <dt className="inline font-medium text-ink-900 dark:text-ink-100">{t('verif.acc.how')}: </dt>
                      <dd className="inline text-ink-700 dark:text-ink-300">
                        <InlineText text={L(c.how)} />
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-ink-900 dark:text-ink-100">{t('verif.acc.evidence')}: </dt>
                      <dd className="inline text-ink-700 dark:text-ink-300">
                        <InlineText text={L(c.evidence)} />
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

function DocumentationSection() {
  const { t, L } = useI18n()
  const rules = ['verif.doc.shot1', 'verif.doc.shot2', 'verif.doc.shot3', 'verif.doc.shot4', 'verif.doc.shot5'] as const
  return (
    <Section id="documentation">
      <Prose text={t('verif.doc.intro')} />
      <ol className="grid gap-3 sm:grid-cols-2" aria-label={`${t('verif.doc.stage')} / ${t('verif.doc.evidence')}`}>
        {practiceStages.map((s, i) => (
          <li key={s.id} id={s.id} className="card flex scroll-mt-24 gap-3 p-4">
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-100 text-sm font-semibold text-accent-800 dark:bg-accent-950/60 dark:text-accent-300"
            >
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold text-ink-900 dark:text-ink-50">
                <span className="sr-only">{t('verif.doc.stage')} {i + 1}: </span>
                {L(s.title)}
              </h3>
              <p className="mt-1 text-sm leading-6 text-ink-700 dark:text-ink-300">
                <InlineText text={L(s.evidence)} />
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="card p-4 sm:p-5">
        <h3 className="flex items-center gap-2 font-semibold text-ink-900 dark:text-ink-50">
          <Icon name="clipboard-check" size={17} className="text-accent-600 dark:text-accent-400" />
          {t('verif.doc.shotTitle')}
        </h3>
        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-ink-700 dark:text-ink-300">
          {rules.map((k) => (
            <li key={k} className="flex gap-2">
              <Icon name="check" size={15} className="mt-1 shrink-0 text-accent-600 dark:text-accent-400" />
              <span className="min-w-0">
                <InlineText text={t(k)} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
