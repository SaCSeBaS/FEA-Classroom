import { useI18n } from '@/features/i18n'
import type { Localized, InlineString } from '@/content/types'
import { DisplayMath } from './Math'
import InlineText from './InlineText'

export interface Step {
  title: Localized
  text: Localized<InlineString>
  tex?: string
}

/**
 * Numbered steps joined by a vertical rule — used for derivations in lessons and
 * for worked solutions in exercises.
 */
export default function StepList({ steps }: { steps: Step[] }) {
  const { L } = useI18n()

  return (
    <ol className="space-y-0">
      {steps.map((step, i) => (
        <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
          {/* Connector line, stopped short on the final step. */}
          {i < steps.length - 1 && (
            <span
              className="absolute left-[15px] top-9 bottom-1 w-px bg-ink-200 dark:bg-ink-700"
              aria-hidden="true"
            />
          )}

          <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-accent-300 bg-accent-50 font-mono text-xs font-semibold text-accent-800 dark:border-accent-700 dark:bg-accent-950 dark:text-accent-300">
            {i + 1}
          </span>

          <div className="min-w-0 flex-1 space-y-2 pt-1">
            <h4 className="font-semibold text-ink-900 dark:text-ink-50">
              <InlineText text={L(step.title)} />
            </h4>
            <div className="text-pretty leading-7 text-ink-700 dark:text-ink-300">
              <InlineText text={L(step.text)} />
            </div>
            {step.tex && (
              <div className="rounded-lg border border-ink-200 bg-ink-50/60 px-3 py-3 dark:border-ink-800 dark:bg-ink-900/50">
                <DisplayMath tex={step.tex} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
