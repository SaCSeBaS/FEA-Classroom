import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import { InlineMath } from '@/components/content/Math'
import { getQuiz } from '@/content'
import type { Quiz, QuizQuestion } from '@/content/types'
import { useI18n } from '@/features/i18n'
import {
  checkAnswer,
  evaluateAnswer,
  parseDecimal,
  quizStatus,
  resetQuiz,
  retryQuestion,
  useQuizRecord,
  validAnswers,
  type AnswerRecord,
} from './results'
import { formatDate, formatNumber, formatScore, percent } from './format'

type HeadingLevel = 2 | 3 | 4

/**
 * A module self-assessment (report §13), embedded in a lesson by a `quiz`
 * block or listed on the evaluation page. An unknown id renders a quiet note.
 * SSR-safe: saved answers are read through `useSyncExternalStore`, whose
 * server snapshot is empty.
 */
export default function QuizBlock({
  quizId,
  headingLevel = 3,
}: {
  quizId: string
  headingLevel?: HeadingLevel
}) {
  const quiz = getQuiz(quizId)
  if (!quiz || quiz.questions.length === 0) return <QuizUnavailable />
  return <QuizView quiz={quiz} headingLevel={headingLevel} />
}

export function QuizUnavailable() {
  const { t } = useI18n()
  return (
    <p
      role="note"
      className="my-6 flex items-center gap-2 rounded-lg border border-dashed border-ink-300 px-4 py-3 text-sm text-ink-600 dark:border-ink-700 dark:text-ink-400"
    >
      <Icon name="info" size={16} className="shrink-0" />
      {t('quiz.unavailable')}
    </p>
  )
}

/** Renders a quiz object directly (also used by tests with a fixture quiz). */
export function QuizView({ quiz, headingLevel = 3 }: { quiz: Quiz; headingLevel?: HeadingLevel }) {
  const { t, L, lang } = useI18n()
  const record = useQuizRecord(quiz.id)
  const answers = validAnswers(quiz, record)
  const status = quizStatus(quiz, record)
  const titleId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  // Bumped on restart so every question drops its draft.
  const [round, setRound] = useState(0)
  const H = `h${headingLevel}` as 'h2' | 'h3' | 'h4'

  const restart = () => {
    resetQuiz(quiz.id)
    setRound((r) => r + 1)
    // The button disappears with the answers; keep focus somewhere sensible.
    headingRef.current?.focus()
  }

  return (
    <section aria-labelledby={titleId} className="card my-6 overflow-hidden">
      <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-ink-200 bg-ink-50/60 px-4 py-3 dark:border-ink-800 dark:bg-ink-800/30 sm:px-5">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
            <Icon name="clipboard-check" size={14} />
            {t('quiz.kicker')}
          </p>
          <H
            id={titleId}
            ref={headingRef}
            tabIndex={-1}
            className="mt-1 text-base font-semibold text-ink-900 focus:outline-none dark:text-ink-50"
          >
            {L(quiz.title)}
          </H>
        </div>
        <p className="text-xs text-ink-500 dark:text-ink-400">
          {t('quiz.progress', { answered: status.answered, total: status.total })}
        </p>
      </header>

      <ol className="divide-y divide-ink-200 dark:divide-ink-800">
        {quiz.questions.map((q, i) => (
          <li key={`${round}-${q.id}`} className="px-4 py-5 sm:px-5">
            <QuestionItem
              quiz={quiz}
              question={q}
              index={i}
              total={quiz.questions.length}
              answer={answers[q.id]}
            />
          </li>
        ))}
      </ol>

      <footer className="border-t border-ink-200 px-4 py-4 dark:border-ink-800 sm:px-5">
        <div role="status">
          {status.complete && (
            <div className="rounded-lg border border-accent-300 bg-accent-50 p-3 text-sm dark:border-accent-800 dark:bg-accent-950/40">
              <p className="flex flex-wrap items-center gap-1.5 font-semibold text-ink-900 dark:text-ink-50">
                <Icon name="target" size={16} className="text-accent-700 dark:text-accent-400" />
                {t('quiz.resultTitle')}:{' '}
                {t('quiz.score', {
                  score: status.firstCorrect,
                  total: status.total,
                  pct: percent(status.firstCorrect, status.total),
                })}
              </p>
              <p className="mt-1 text-xs text-ink-600 dark:text-ink-400">{t('quiz.scoreNote')}</p>
            </div>
          )}
        </div>

        {status.last && (
          <p className="mt-3 text-xs text-ink-600 dark:text-ink-400">
            {t('quiz.last')}: <strong className="font-semibold">{formatScore(status.last)}</strong>
            {status.best && (
              <>
                {' · '}
                {t('quiz.best')}: <strong className="font-semibold">{formatScore(status.best)}</strong>
              </>
            )}
            {status.completedAt && (
              <>
                {' · '}
                {t('quiz.firstCompleted', { date: formatDate(status.completedAt, lang) })}
              </>
            )}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400">
            <Icon name="info" size={13} className="shrink-0" />
            {t('quiz.savedLocally')}
          </p>
          {status.answered > 0 && (
            <button type="button" onClick={restart} className="btn-ghost px-2.5 py-1.5 text-xs">
              <Icon name="refresh" size={14} />
              {t('quiz.restart')}
            </button>
          )}
        </div>
      </footer>
    </section>
  )
}

// ---------------------------------------------------------------------------

function QuestionItem({
  quiz,
  question,
  index,
  total,
  answer,
}: {
  quiz: Quiz
  question: QuizQuestion
  index: number
  total: number
  answer: AnswerRecord | undefined
}) {
  const { t, L } = useI18n()
  const uid = useId()
  const saved = answer?.value
  const isChecked = saved !== undefined
  const [draft, setDraft] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [refocus, setRefocus] = useState(false)
  const fieldRef = useRef<HTMLFieldSetElement>(null)

  // Answers cleared elsewhere (restart, settings, another tab): drop the draft.
  const noRecord = answer === undefined
  useEffect(() => {
    if (noRecord) setDraft('')
  }, [noRecord])

  // After "try again", put focus back on the control so the student can answer.
  useEffect(() => {
    if (!refocus || isChecked) return
    const el =
      fieldRef.current?.querySelector<HTMLInputElement>('input:checked') ??
      fieldRef.current?.querySelector<HTMLInputElement>('input')
    el?.focus()
    setRefocus(false)
  }, [refocus, isChecked])

  const value = isChecked ? saved : draft
  const result = isChecked ? evaluateAnswer(question, saved) : null

  const check = () => {
    if (isChecked) return
    if (question.kind === 'single') {
      if (draft === '') return setMessage(t('quiz.chooseFirst'))
    } else {
      if (!draft.trim()) return setMessage(t('quiz.emptyNumber'))
      if (parseDecimal(draft) === null) return setMessage(t('quiz.invalidNumber', { value: draft.trim() }))
    }
    setMessage(null)
    checkAnswer(quiz, question.id, draft)
  }

  // Enter in the numeric field submits the form (implicit submission).
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    check()
  }

  const onRetry = () => {
    setDraft(saved ?? '')
    setMessage(null)
    retryQuestion(quiz.id, question.id)
    setRefocus(true)
  }

  const legendId = `${uid}-legend`
  const hintId = `${uid}-hint`
  const unitId = `${uid}-unit`
  const inputId = `${uid}-input`

  return (
    <form onSubmit={onSubmit} noValidate>
      <fieldset ref={fieldRef} aria-describedby={question.kind === 'numeric' ? hintId : undefined}>
        <legend id={legendId} className="w-full">
          <span className="block text-xs font-medium text-ink-500 dark:text-ink-400">
            {t('quiz.questionOf', { n: index + 1, total })}
          </span>
          <span className="mt-1 block text-pretty font-medium leading-relaxed text-ink-900 dark:text-ink-50">
            <InlineText text={L(question.prompt)} />
          </span>
        </legend>

        {question.kind === 'single' ? (
          <div className="mt-3 space-y-2">
            {question.options.map((o, i) => {
              const chosen = value === String(i)
              const tone = !chosen
                ? 'border-ink-200 dark:border-ink-700' +
                  (isChecked ? '' : ' hover:bg-ink-50 dark:hover:bg-ink-800/60')
                : !isChecked
                  ? 'border-accent-500 bg-accent-50 dark:bg-accent-950/40'
                  : result
                    ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/30'
                    : 'border-rose-500 bg-rose-50 dark:border-rose-600 dark:bg-rose-950/30'
              return (
                <label
                  key={i}
                  className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors ${tone} ${isChecked ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <input
                    type="radio"
                    name={`${uid}-option`}
                    value={i}
                    checked={chosen}
                    disabled={isChecked}
                    onChange={() => {
                      setDraft(String(i))
                      setMessage(null)
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-accent-600"
                  />
                  <span className="min-w-0 flex-1 text-ink-800 dark:text-ink-200">
                    <InlineText text={L(o.text)} />
                  </span>
                  {isChecked && chosen && (
                    <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-ink-700 dark:text-ink-300">
                      <Icon name={result ? 'check' : 'close'} size={14} />
                      {t('quiz.yourChoice')}
                    </span>
                  )}
                </label>
              )
            })}
          </div>
        ) : (
          <div className="mt-3">
            <label htmlFor={inputId} className="text-sm font-medium text-ink-700 dark:text-ink-300">
              {t('quiz.yourAnswer')}
            </label>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <input
                id={inputId}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                value={value}
                readOnly={isChecked}
                onChange={(e) => {
                  setDraft(e.target.value)
                  setMessage(null)
                }}
                aria-invalid={message ? true : undefined}
                aria-describedby={[question.unit ? unitId : '', hintId].filter(Boolean).join(' ')}
                className="input w-40 font-mono read-only:bg-ink-50 dark:read-only:bg-ink-800"
              />
              {question.unit && (
                <span id={unitId} className="text-sm text-ink-700 dark:text-ink-300">
                  <InlineMath tex={question.unit} />
                </span>
              )}
            </div>
            <p id={hintId} className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">
              {t('quiz.numericHint', { tol: formatNumber(question.tolerance * 100) })}
            </p>
          </div>
        )}
      </fieldset>

      <div className="mt-3">
        {/* One element that changes role, so keyboard focus stays on it. It is
            never a submit button: React re-renders before the click's default
            action, so a button that *became* a submit would check again. */}
        <button
          type="button"
          onClick={isChecked ? onRetry : check}
          className={isChecked ? 'btn-secondary px-3 py-1.5' : 'btn-primary px-3 py-1.5'}
        >
          <Icon name={isChecked ? 'refresh' : 'check'} size={15} />
          {isChecked ? t('quiz.retry') : t('quiz.check')}
        </button>
      </div>

      {/* Always mounted, so screen readers announce what appears in it. */}
      <div role="status">
        {message && (
          <p className="mt-3 flex items-start gap-2 text-sm text-amber-800 dark:text-amber-300">
            <Icon name="info" size={16} className="mt-0.5 shrink-0" />
            {message}
          </p>
        )}
        {isChecked && result !== null && (
          <Feedback question={question} value={saved} correct={result} />
        )}
      </div>
    </form>
  )
}

function Feedback({
  question,
  value,
  correct,
}: {
  question: QuizQuestion
  value: string
  correct: boolean
}) {
  const { t, L } = useI18n()
  const tone = correct
    ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100'
    : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-100'

  return (
    <div className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${tone}`}>
      <p className="flex items-center gap-1.5 font-semibold">
        <Icon name={correct ? 'check-circle' : 'alert'} size={16} className="shrink-0" />
        {correct ? t('quiz.correct') : t('quiz.incorrect')}
      </p>
      {question.kind === 'single' ? (
        <p className="mt-1">
          <InlineText text={L(question.options[Number(value)].feedback)} />
        </p>
      ) : (
        <>
          <p className="mt-1">
            {t('quiz.youWrote')}: <span className="font-mono">{value.trim()}</span>
            {' · '}
            {t('quiz.expected')}:{' '}
            <strong className="font-semibold">
              {formatNumber(question.answer)}
              {question.unit && (
                <>
                  {' '}
                  <InlineMath tex={question.unit} />
                </>
              )}
            </strong>{' '}
            (±{formatNumber(question.tolerance * 100)} %)
          </p>
          <p className="mt-1">
            <InlineText text={L(question.explanation)} />
          </p>
        </>
      )}
    </div>
  )
}
