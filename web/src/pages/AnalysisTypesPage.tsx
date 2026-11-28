import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import { DisplayMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import { analysisTypes, lessonHref } from '@/content'
import type { AnalysisCategory, AnalysisType } from '@/content/types'

const categoryLabel: Record<AnalysisCategory, { es: string; en: string }> = {
  structural: { es: 'Estructural', en: 'Structural' },
  dynamics: { es: 'Dinámica', en: 'Dynamics' },
  thermal: { es: 'Térmico', en: 'Thermal' },
  fluid: { es: 'Fluidos', en: 'Fluids' },
  durability: { es: 'Durabilidad', en: 'Durability' },
  multiphysics: { es: 'Multifísica', en: 'Multiphysics' },
}

const categoryChip: Record<AnalysisCategory, string> = {
  structural: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  dynamics: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300',
  thermal: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  fluid: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300',
  durability: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
  multiphysics: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
}

export default function AnalysisTypesPage() {
  const { t, L, lang } = useI18n()
  const [category, setCategory] = useState<AnalysisCategory | ''>('')

  const filtered = useMemo(
    () => (category ? analysisTypes.filter((a) => a.category === category) : analysisTypes),
    [category],
  )

  const categories = useMemo(
    () => [...new Set(analysisTypes.map((a) => a.category))],
    [],
  )

  return (
    <>
      <PageHeader title={t('analysis.title')} subtitle={t('analysis.subtitle')} />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* chooser */}
        <section className="card p-5">
          <h2 className="flex items-center gap-2 font-semibold">
            <Icon name="target" size={18} className="text-accent-600 dark:text-accent-400" />
            {t('analysis.chooser')}
          </h2>
          <p className="mt-1.5 text-sm text-ink-600 dark:text-ink-400">{t('analysis.chooserDesc')}</p>

          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {analysisTypes.map((a) => (
              <li key={a.id}>
                <a
                  href={`#${a.id}`}
                  className="flex h-full items-start gap-2.5 rounded-lg border border-ink-200 p-3 text-sm transition-colors hover:border-accent-400 dark:border-ink-800 dark:hover:border-accent-600"
                >
                  <Icon
                    name="chevron-right"
                    size={15}
                    className="mt-0.5 shrink-0 text-ink-400 dark:text-ink-500"
                  />
                  <span className="text-pretty text-ink-700 dark:text-ink-300">
                    {L(a.question)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* category filter */}
        {categories.length > 1 && (
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('')}
              className={[
                'chip border transition-colors',
                category === ''
                  ? 'border-accent-500 bg-accent-50 text-accent-800 dark:bg-accent-950/50 dark:text-accent-300'
                  : 'border-ink-200 text-ink-600 hover:border-ink-300 dark:border-ink-700 dark:text-ink-400',
              ].join(' ')}
            >
              {t('ex.allKinds')}
            </button>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={[
                  'chip border transition-colors',
                  category === c
                    ? 'border-accent-500 bg-accent-50 text-accent-800 dark:bg-accent-950/50 dark:text-accent-300'
                    : 'border-ink-200 text-ink-600 hover:border-ink-300 dark:border-ink-700 dark:text-ink-400',
                ].join(' ')}
              >
                {categoryLabel[c][lang]}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 space-y-5">
          {filtered.map((a) => (
            <AnalysisCard key={a.id} analysis={a} />
          ))}
        </div>
      </div>
    </>
  )
}

function AnalysisCard({ analysis: a }: { analysis: AnalysisType }) {
  const { t, L, lang } = useI18n()

  return (
    <article id={a.id} className="card scroll-mt-24 overflow-hidden">
      <header className="border-b border-ink-200 px-5 py-4 dark:border-ink-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`chip ${categoryChip[a.category]}`}>{categoryLabel[a.category][lang]}</span>
          <span className="chip bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-400">
            {a.linearity === 'linear'
              ? t('analysis.linear')
              : a.linearity === 'nonlinear'
                ? t('analysis.nonlinear')
                : t('analysis.both')}
          </span>
          <span
            className="ml-auto flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400"
            title={t('analysis.cost')}
          >
            {t('analysis.cost')}
            <span className="flex gap-0.5" aria-label={`${a.cost}/5`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={[
                    'h-1.5 w-3 rounded-sm',
                    n <= a.cost ? 'bg-accent-500 dark:bg-accent-400' : 'bg-ink-200 dark:bg-ink-700',
                  ].join(' ')}
                />
              ))}
            </span>
          </span>
        </div>

        <h2 className="mt-3 text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">
          {L(a.name)}
        </h2>
        <p className="mt-1.5 text-pretty text-sm text-ink-600 dark:text-ink-400">
          {L(a.question)}
        </p>
      </header>

      <div className="border-b border-ink-200 bg-ink-50/50 px-5 py-4 dark:border-ink-800 dark:bg-ink-900/40">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
          {a.governingName ? L(a.governingName) : t('analysis.governing')}
        </p>
        <DisplayMath tex={a.governing} />
      </div>

      <div className="grid gap-5 px-5 py-5 sm:grid-cols-2">
        <Facts title={t('analysis.inputs')} icon="arrow-right" items={a.inputs.map(L)} />
        <Facts title={t('analysis.outputs')} icon="check" items={a.outputs.map(L)} />
        <Facts title={t('analysis.whenToUse')} icon="target" items={a.whenToUse.map(L)} />
        <Facts title={t('analysis.pitfalls')} icon="alert" items={a.pitfalls.map(L)} tone="warn" />
        <div className="sm:col-span-2">
          <Facts title={t('analysis.assumptions')} icon="info" items={a.assumptions.map(L)} />
        </div>
      </div>

      {a.lessonId && (
        <footer className="border-t border-ink-200 px-5 py-3 dark:border-ink-800">
          <Link
            to={lessonHref(a.moduleId, a.lessonId)}
            className="inline-flex items-center gap-1.5 text-sm text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
          >
            <Icon name="book" size={15} />
            {t('analysis.studyIt')}
          </Link>
        </footer>
      )}
    </article>
  )
}

function Facts({
  title,
  icon,
  items,
  tone,
}: {
  title: string
  icon: 'arrow-right' | 'check' | 'target' | 'alert' | 'info'
  items: string[]
  tone?: 'warn'
}) {
  if (items.length === 0) return null
  return (
    <div>
      <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
        <Icon
          name={icon}
          size={13}
          className={tone === 'warn' ? 'text-amber-600 dark:text-amber-400' : undefined}
        />
        {title}
      </h3>
      <ul className="mt-2 space-y-1.5">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex gap-2 text-sm text-ink-700 dark:text-ink-300"
          >
            <span
              className={[
                'mt-[9px] h-1 w-1 shrink-0 rounded-full',
                tone === 'warn' ? 'bg-amber-500' : 'bg-ink-300 dark:bg-ink-600',
              ].join(' ')}
            />
            <span className="text-pretty">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
