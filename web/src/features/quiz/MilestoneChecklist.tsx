import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import ProgressBar from '@/components/ui/ProgressBar'
import { useI18n } from '@/features/i18n'
import { milestoneStages } from './evaluationContent'
import { resetMilestoneChecklist, toggleMilestoneItem, useMilestone } from './milestone'

/**
 * End-of-course milestone ("hito formativo", report §03) as an interactive
 * checklist on the 8-stage practice protocol (§10). Saved in this browser.
 */
export default function MilestoneChecklist() {
  const { t, L } = useI18n()
  const m = useMilestone()
  const [confirming, setConfirming] = useState(false)

  return (
    <div>
      <p className="max-w-prose text-pretty leading-relaxed text-ink-700 dark:text-ink-300">
        <InlineText text={t('quiz.milestone.intro')} />
      </p>

      <p className="mt-4 flex max-w-prose items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
        <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
        <span>{t('quiz.milestone.rule')}</span>
      </p>

      {/* progress + technical status */}
      <div className="mt-6 card p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <span className="font-medium text-ink-800 dark:text-ink-200">
            {t('quiz.milestone.progress', { done: m.done, total: m.total })}
          </span>
        </div>
        <ProgressBar
          value={m.done}
          max={m.total}
          className="mt-2 print:hidden"
          label={t('quiz.milestone.progress', { done: m.done, total: m.total })}
        />
        <p role="status" className="mt-3 text-sm">
          {m.technicalPass ? (
            <span className="flex items-start gap-2 text-emerald-800 dark:text-emerald-300">
              <Icon name="check-circle" size={16} className="mt-0.5 shrink-0" />
              {t('quiz.milestone.ok')}
            </span>
          ) : (
            <span className="flex items-start gap-2 text-rose-800 dark:text-rose-300">
              <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
              {t('quiz.milestone.missing', { count: m.missingEssential.length })}
            </span>
          )}
        </p>
      </div>

      <ol className="mt-6 grid gap-4 lg:grid-cols-2 print:block">
        {milestoneStages.map((stage, i) => {
          const done = stage.items.filter((it) => m.isChecked(it.id)).length
          const hasEssential = stage.items.some((it) => it.essential)
          return (
            <li
              key={stage.id}
              id={`milestone-${stage.id}`}
              className="scroll-mt-24 print:mb-3 print:break-inside-avoid"
            >
              <fieldset
                className={`card h-full p-4 ${hasEssential ? 'border-amber-400 dark:border-amber-700' : ''}`}
              >
                <legend className="float-left w-full">
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-100 text-sm font-bold text-accent-800 dark:bg-accent-900/50 dark:text-accent-300"
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1 font-semibold text-ink-900 dark:text-ink-50">
                      <span className="sr-only">{i + 1}. </span>
                      {L(stage.title)}
                    </span>
                    <span className="text-xs tabular-nums text-ink-500 dark:text-ink-400">
                      {t('quiz.milestone.stageProgress', { done, total: stage.items.length })}
                    </span>
                  </span>
                </legend>
                <p className="clear-both pt-1.5 text-sm text-ink-600 dark:text-ink-400">
                  <InlineText text={L(stage.purpose)} />
                </p>
                <ul className="mt-3 space-y-2">
                  {stage.items.map((item) => (
                    <li key={item.id}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-ink-50 dark:hover:bg-ink-800/60">
                        <input
                          type="checkbox"
                          checked={m.isChecked(item.id)}
                          onChange={() => toggleMilestoneItem(item.id)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-accent-600"
                        />
                        <span className="min-w-0 flex-1 leading-relaxed text-ink-800 dark:text-ink-200">
                          <InlineText text={L(item.text)} />
                          {item.essential && (
                            <span className="chip ml-2 bg-amber-100 align-middle text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                              <Icon name="shield-check" size={12} />
                              {t('quiz.milestone.essential')}
                            </span>
                          )}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            </li>
          )
        })}
      </ol>

      <div className="mt-5 flex flex-wrap items-center gap-2 print:hidden">
        <button type="button" onClick={() => window.print()} className="btn-primary">
          <Icon name="clipboard-check" size={16} />
          {t('quiz.milestone.print')}
        </button>
        {confirming ? (
          <div className="flex w-full flex-col gap-2 rounded-lg border border-rose-300 bg-rose-50 p-3 dark:border-rose-800 dark:bg-rose-950/30 sm:w-auto">
            <p className="text-sm text-ink-700 dark:text-ink-300">{t('quiz.milestone.resetConfirm')}</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  resetMilestoneChecklist()
                  setConfirming(false)
                }}
                className="btn bg-rose-600 px-3 py-1.5 text-white hover:bg-rose-700"
              >
                {t('quiz.milestone.reset')}
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="btn-ghost px-3 py-1.5">
                {t('action.dismiss')}
              </button>
            </div>
          </div>
        ) : (
          m.done > 0 && (
            <button type="button" onClick={() => setConfirming(true)} className="btn-ghost">
              <Icon name="trash" size={15} />
              {t('quiz.milestone.reset')}
            </button>
          )
        )}
      </div>
    </div>
  )
}
