import { useId, useState } from 'react'
import Icon from '@/components/ui/Icon'
import InlineText, { stripInline } from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import type { ErrorCase } from '@/content/verification'
import { ModuleLinks } from './ModuleLinks'

/**
 * "Diagnose it yourself": the symptom first, then the student commits to a
 * hypothesis and gets feedback on it, then the full case (every option's
 * explanation, cause, diagnostic test, correction) is revealed.
 */
export default function ErrorCaseCard({ errorCase: c }: { errorCase: ErrorCase }) {
  const { t, L } = useI18n()
  const uid = useId()
  const [chosen, setChosen] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)

  const choice = c.hypotheses.find((h) => h.id === chosen)

  const reset = () => {
    setChosen(null)
    setRevealed(false)
  }

  return (
    <article id={c.id} className="card scroll-mt-24 overflow-hidden" aria-labelledby={`${c.id}-title`}>
      <header className="border-b border-ink-200 px-4 py-4 dark:border-ink-800 sm:px-5">
        <div className="flex items-start gap-2">
          <h3 id={`${c.id}-title`} className="text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">
            {L(c.title)}
          </h3>
          <a
            href={`#${c.id}`}
            className="ml-auto shrink-0 rounded p-1 text-ink-400 transition-colors hover:text-accent-700 dark:text-ink-500 dark:hover:text-accent-400"
            aria-label={`${t('verif.b.copyLink')}: ${L(c.title)}`}
          >
            <Icon name="copy" size={15} />
          </a>
        </div>
        <p className="mt-1 text-pretty text-sm text-ink-600 dark:text-ink-400">{L(c.summary)}</p>
      </header>

      <div className="space-y-4 px-4 py-4 sm:px-5">
        <section className="rounded-xl border border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900/60 dark:bg-rose-950/20">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-rose-800 dark:text-rose-300">
            <Icon name="alert" size={15} />
            {t('verif.err.symptom')}
          </h4>
          <p className="mt-1 text-sm leading-6 text-ink-700 dark:text-ink-300">
            <InlineText text={L(c.symptom)} />
          </p>
        </section>

        <fieldset>
          <legend className="text-sm font-semibold text-ink-900 dark:text-ink-100">{t('verif.err.pick')}</legend>
          <div className="mt-2 space-y-2">
            {c.hypotheses.map((h) => {
              const id = `${uid}-${h.id}`
              const picked = chosen === h.id
              const showVerdict = revealed || picked
              return (
                <div
                  key={h.id}
                  className={[
                    'rounded-lg border p-3 transition-colors',
                    picked
                      ? 'border-accent-500 bg-accent-50/60 dark:border-accent-600 dark:bg-accent-950/30'
                      : 'border-ink-200 dark:border-ink-700',
                  ].join(' ')}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      id={id}
                      type="radio"
                      name={`${uid}-hyp`}
                      value={h.id}
                      checked={picked}
                      disabled={revealed}
                      onChange={() => setChosen(h.id)}
                      className="mt-1 h-4 w-4 shrink-0 accent-accent-600"
                    />
                    <label htmlFor={id} className="min-w-0 cursor-pointer text-sm leading-6 text-ink-800 dark:text-ink-200">
                      <InlineText text={L(h.text)} />
                      {picked && revealed && (
                        <span className="ml-1 text-xs text-ink-500 dark:text-ink-400">({t('verif.err.yourChoice')})</span>
                      )}
                    </label>
                  </div>
                  {showVerdict && (
                    <p
                      className={[
                        'mt-2 flex items-start gap-2 border-t pt-2 text-sm leading-6',
                        h.correct
                          ? 'border-emerald-200 text-ink-700 dark:border-emerald-900 dark:text-ink-300'
                          : 'border-ink-200 text-ink-700 dark:border-ink-700 dark:text-ink-300',
                      ].join(' ')}
                    >
                      <Icon
                        name={h.correct ? 'check-circle' : 'close'}
                        size={16}
                        className={[
                          'mt-1 shrink-0',
                          h.correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400',
                        ].join(' ')}
                      />
                      <span className="min-w-0">
                        <strong className="font-semibold">{t(h.correct ? 'verif.err.right' : 'verif.err.wrong')}.</strong>{' '}
                        <InlineText text={L(h.feedback)} />
                      </span>
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </fieldset>

        {/* Announce the verdict on the chosen option to screen readers. */}
        <p className="sr-only" aria-live="polite">
          {choice && !revealed ? `${t(choice.correct ? 'verif.err.right' : 'verif.err.wrong')}. ${stripInline(L(choice.feedback))}` : ''}
        </p>

        <div className="flex flex-wrap gap-2">
          {!revealed && (
            <button type="button" className={chosen ? 'btn-primary' : 'btn-secondary'} onClick={() => setRevealed(true)}>
              <Icon name="list" size={15} />
              {t(chosen ? 'verif.err.reveal' : 'verif.err.skip')}
            </button>
          )}
          {(chosen || revealed) && (
            <button type="button" className="btn-ghost" onClick={reset}>
              <Icon name="refresh" size={15} />
              {t('verif.err.reset')}
            </button>
          )}
        </div>

        {revealed && (
          <div className="space-y-3 border-t border-ink-200 pt-4 dark:border-ink-800">
            <CaseItem icon="target" title={t('verif.err.cause')} text={L(c.cause)} />
            <CaseItem icon="search" title={t('verif.err.diagnostic')} text={L(c.diagnostic)} />
            <CaseItem icon="check" title={t('verif.err.correction')} text={L(c.correction)} />
            <div className="pt-1">
              <ModuleLinks courseModule={c.courseModule} referenceModule={c.referenceModule} />
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

function CaseItem({ icon, title, text }: { icon: 'target' | 'search' | 'check'; title: string; text: string }) {
  return (
    <section>
      <h4 className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-ink-100">
        <Icon name={icon} size={15} className="text-accent-600 dark:text-accent-400" />
        {title}
      </h4>
      <p className="mt-1 text-sm leading-6 text-ink-700 dark:text-ink-300">
        <InlineText text={text} />
      </p>
    </section>
  )
}
