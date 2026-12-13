import { useId } from 'react'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { rubricCriteria, rubricLevelLabels, rubricLevels, type RubricLevel } from './evaluationContent'
import { resetRubric, setRubricLevel, useMilestone } from './milestone'
import { formatNumber } from './format'

const oneDecimal = (x: number) => formatNumber(Math.round(x * 10) / 10)

/**
 * Project rubric (report §13) with a self-assessment calculator: each
 * criterion is rated 0–5 and contributes weight × level / 5 points.
 */
export default function RubricCalculator() {
  const { t, L } = useI18n()
  const m = useMilestone()
  const uid = useId()

  return (
    <div>
      <p className="max-w-prose text-pretty leading-relaxed text-ink-700 dark:text-ink-300">
        {t('quiz.rubric.intro')}
      </p>
      <p className="mt-3 flex max-w-prose items-start gap-2 text-sm text-ink-600 dark:text-ink-400">
        <Icon name="info" size={16} className="mt-0.5 shrink-0" />
        {t('quiz.rubric.proposal')}
      </p>

      <div className="mt-4 text-xs text-ink-600 dark:text-ink-400">
        <span className="font-semibold text-ink-700 dark:text-ink-300">{t('quiz.rubric.levelsLegend')}:</span>{' '}
        {rubricLevels.map((l, i) => (
          <span key={l}>
            {i > 0 && ' · '}
            <span className="tabular-nums">{l}</span> = {L(rubricLevelLabels[l])}
          </span>
        ))}
      </div>

      <ol className="mt-4 space-y-3">
        {rubricCriteria.map((c) => {
          const level = m.rubricLevel(c.id)
          const points = ((level ?? 0) * c.weight) / 5
          return (
            <li key={c.id} className="print:break-inside-avoid">
              <fieldset className="card p-4">
                <legend className="float-left w-full">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-semibold text-ink-900 dark:text-ink-50">{L(c.title)}</span>
                    <span className="chip bg-ink-100 tabular-nums text-ink-700 dark:bg-ink-800 dark:text-ink-300">
                      {t('quiz.rubric.weight')} {c.weight} %
                    </span>
                  </span>
                </legend>
                <p className="clear-both pt-1.5 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                  <span className="font-medium text-ink-700 dark:text-ink-300">{t('quiz.rubric.fullMarks')}:</span>{' '}
                  <InlineText text={L(c.full)} />
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-xs font-medium text-ink-600 dark:text-ink-400 print:hidden">
                    {t('quiz.rubric.yourLevel')}
                  </span>
                  <div className="flex flex-wrap gap-1.5 print:hidden">
                    {rubricLevels.map((l) => (
                      <label key={l} className="relative">
                        <input
                          type="radio"
                          name={`${uid}-${c.id}`}
                          value={l}
                          checked={level === l}
                          onChange={() => setRubricLevel(c.id, l)}
                          aria-label={`${l}: ${L(rubricLevelLabels[l])}`}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          title={L(rubricLevelLabels[l])}
                          className="flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg border border-ink-300 px-2.5 text-sm font-medium tabular-nums text-ink-700 transition-colors hover:bg-ink-50 peer-checked:border-accent-600 peer-checked:bg-accent-600 peer-checked:font-bold peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-accent-500 peer-focus-visible:ring-offset-2 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800 dark:peer-checked:border-accent-400 dark:peer-checked:bg-accent-400 dark:peer-checked:text-ink-950 dark:peer-focus-visible:ring-offset-ink-900"
                        >
                          {l}
                        </span>
                      </label>
                    ))}
                  </div>
                  <span className="text-xs tabular-nums text-ink-600 dark:text-ink-400">
                    <span className="hidden print:inline">
                      {t('quiz.rubric.yourLevel')}: {level ?? '—'}
                      {' · '}
                    </span>
                    {level !== undefined && <span className="print:hidden">{L(rubricLevelLabels[level as RubricLevel])} · </span>}
                    {t('quiz.rubric.points', { points: oneDecimal(points), weight: c.weight })}
                  </span>
                </div>
              </fieldset>
            </li>
          )
        })}
      </ol>

      <div className="mt-5 card p-4 print:break-inside-avoid">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-ink-600 dark:text-ink-400">{t('quiz.rubric.total')}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-ink-900 dark:text-ink-50">
            {oneDecimal(m.rubricTotal)} <span className="text-base font-medium text-ink-500">/ 100</span>
          </p>
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
            {t('quiz.rubric.vigesimal', { grade: oneDecimal(m.rubricTotal / 5) })}
            {' · '}
            {t('quiz.rubric.rated', { rated: m.rubricRated, total: rubricCriteria.length })}
          </p>
        </div>

        <div className="mt-4 border-t border-ink-200 pt-4 dark:border-ink-800">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-ink-50">
            <Icon name="shield-check" size={16} className="text-accent-700 dark:text-accent-400" />
            {t('quiz.rubric.passTitle')}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
            <InlineText text={t('quiz.rubric.passText')} />
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {m.technicalPass ? (
              <span className="chip bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200">
                <Icon name="check-circle" size={13} />
                {t('quiz.rubric.passOk')}
              </span>
            ) : (
              <>
                <span className="chip bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-200">
                  <Icon name="alert" size={13} />
                  {t('quiz.rubric.passMissing')}
                </span>
                <a href="#milestone-verify" className="link print:hidden">
                  {t('quiz.rubric.passLink')}
                </a>
              </>
            )}
          </p>
        </div>

        {m.rubricRated > 0 && (
          <button type="button" onClick={resetRubric} className="btn-ghost mt-4 px-2.5 py-1.5 text-xs print:hidden">
            <Icon name="trash" size={14} />
            {t('quiz.rubric.reset')}
          </button>
        )}
      </div>
    </div>
  )
}
