import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import { DisplayMath, InlineMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import type { Benchmark } from '@/content/verification'
import { VerificationFigure } from './figures'
import { ModuleLinks } from './ModuleLinks'

function SubHeading({ children }: { children: string }) {
  return (
    <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">{children}</h4>
  )
}

export default function BenchmarkCard({ benchmark: b }: { benchmark: Benchmark }) {
  const { t, L } = useI18n()
  const isStandard = b.origin === 'standard'

  return (
    <article id={b.id} className="card scroll-mt-24 overflow-hidden" aria-labelledby={`${b.id}-title`}>
      <header className="border-b border-ink-200 px-4 py-4 dark:border-ink-800 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={[
              'chip',
              isStandard
                ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300'
                : 'bg-accent-50 text-accent-800 dark:bg-accent-950/50 dark:text-accent-300',
            ].join(' ')}
          >
            <Icon name={isStandard ? 'shield-check' : 'pencil-ruler'} size={13} />
            {t(isStandard ? 'verif.b.origin.standard' : 'verif.b.origin.course')}
          </span>
          <a
            href={`#${b.id}`}
            className="ml-auto rounded p-1 text-ink-400 transition-colors hover:text-accent-700 dark:text-ink-500 dark:hover:text-accent-400"
            aria-label={`${t('verif.b.copyLink')}: ${L(b.title)}`}
          >
            <Icon name="copy" size={15} />
          </a>
        </div>
        <h3 id={`${b.id}-title`} className="mt-2 text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">
          {L(b.title)}
        </h3>
        <p className="mt-1 text-pretty text-sm text-ink-600 dark:text-ink-400">{L(b.summary)}</p>
      </header>

      <div className="grid gap-5 px-4 py-5 sm:px-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <section>
            <SubHeading>{t('verif.b.statement')}</SubHeading>
            <p className="mt-1.5 text-sm leading-6 text-ink-700 dark:text-ink-300">
              <InlineText text={L(b.statement)} />
            </p>
          </section>
          <section>
            <SubHeading>{t('verif.b.inputs')}</SubHeading>
            <dl className="mt-1.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
              {b.inputs.map((d) => (
                <div key={d.sym + L(d.label)} className="contents">
                  <dt className="text-ink-600 dark:text-ink-400">
                    <InlineMath tex={d.sym} />
                  </dt>
                  <dd className="min-w-0 text-ink-800 dark:text-ink-200">
                    <span className="font-medium tabular-nums">{d.value}</span>
                    {d.unit && <span className="text-ink-500 dark:text-ink-400"> {d.unit}</span>}
                    <span className="text-ink-500 dark:text-ink-400"> · <InlineText text={L(d.label)} /></span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <figure className="min-w-0">
          <div className="overflow-hidden rounded-xl border border-ink-200 bg-white p-3 dark:border-ink-800 dark:bg-ink-900/60">
            <VerificationFigure id={b.figure} title={L(b.figureAlt)} />
          </div>
        </figure>
      </div>

      {/* Reference values: always visible - they are what the student compares against. */}
      <section className="border-t border-ink-200 px-4 py-4 dark:border-ink-800 sm:px-5">
        <SubHeading>{t(isStandard ? 'verif.b.target' : 'verif.b.results')}</SubHeading>
        <div className="scrollbar-thin mt-2 overflow-x-auto rounded-lg border border-ink-200 dark:border-ink-800">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-ink-50 text-left dark:bg-ink-800/60">
                <th scope="col" className="px-3 py-2 font-semibold">{t('verif.b.quantity')}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t('verif.b.symbol')}</th>
                <th scope="col" className="px-3 py-2 text-right font-semibold">{t('verif.b.value')}</th>
              </tr>
            </thead>
            <tbody>
              {b.results.map((r) => (
                <tr key={r.sym} className="border-t border-ink-200 dark:border-ink-800">
                  <td className="px-3 py-1.5 text-ink-700 dark:text-ink-300">
                    <InlineText text={L(r.label)} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5">
                    <InlineMath tex={r.sym} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 text-right font-medium tabular-nums text-ink-900 dark:text-ink-100">
                    {r.value}
                    {r.unit && <span className="font-normal text-ink-500 dark:text-ink-400"> {r.unit}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <details className="group border-t border-ink-200 dark:border-ink-800">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-medium text-accent-700 hover:bg-ink-50 dark:text-accent-400 dark:hover:bg-ink-800/50 sm:px-5 [&::-webkit-details-marker]:hidden">
          <Icon name="chevron-right" size={16} className="transition-transform group-open:rotate-90" />
          {t('verif.b.details')}
        </summary>
        <div className="space-y-5 px-4 pb-5 pt-1 sm:px-5">
          {b.solution.length > 0 && (
            <section>
              <SubHeading>{t('verif.b.solution')}</SubHeading>
              <div className="mt-2 space-y-1 rounded-lg bg-ink-50/70 px-3 py-2 dark:bg-ink-800/40">
                {b.solution.map((tex) => (
                  <DisplayMath key={tex} tex={tex} />
                ))}
              </div>
            </section>
          )}

          <section>
            <SubHeading>{t('verif.b.assumptions')}</SubHeading>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-6 text-ink-700 marker:text-ink-400 dark:text-ink-300">
              {b.assumptions.map((a, i) => (
                <li key={i}>
                  <InlineText text={L(a)} />
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SubHeading>{t('verif.b.compare')}</SubHeading>
            <ul className="mt-1.5 space-y-1.5 text-sm leading-6 text-ink-700 dark:text-ink-300">
              {b.compare.map((c, i) => (
                <li key={i} className="flex gap-2">
                  <Icon name="target" size={15} className="mt-1 shrink-0 text-accent-600 dark:text-accent-400" />
                  <span className="min-w-0">
                    <InlineText text={L(c)} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {b.avoid && (
            <aside className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-sm leading-6 text-ink-700 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-ink-300">
              <p className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300">
                <Icon name="alert" size={15} />
                {t('verif.b.avoid')}
              </p>
              <p className="mt-1">
                <InlineText text={L(b.avoid)} />
              </p>
            </aside>
          )}

          <section className="rounded-xl border border-ink-200 p-3 dark:border-ink-800">
            <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span className="font-semibold text-ink-900 dark:text-ink-100">{t('verif.b.tolerance')}:</span>
              <span className="font-semibold tabular-nums text-accent-700 dark:text-accent-400">{b.tolerance.value}</span>
            </p>
            <p className="mt-1 text-sm leading-6 text-ink-600 dark:text-ink-400">
              <InlineText text={L(b.tolerance.why)} />
            </p>
          </section>

          <section>
            <SubHeading>{t('verif.b.sources')}</SubHeading>
            <ul className="mt-1.5 space-y-1 text-sm text-ink-600 dark:text-ink-400">
              {b.sources.map((s, i) => (
                <li key={i}>
                  <InlineText text={L(s.text)} />
                  {s.url && (
                    <>
                      {' '}
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="link break-all">
                        {s.url.replace(/^https?:\/\//, '')}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </details>

      <footer className="border-t border-ink-200 px-4 py-3 dark:border-ink-800 sm:px-5">
        <ModuleLinks courseModule={b.courseModule} referenceModule={b.referenceModule} lab={b.lab} />
      </footer>
    </article>
  )
}

