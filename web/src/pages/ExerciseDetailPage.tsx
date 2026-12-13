import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { BlockRenderer } from '@/components/content/BlockRenderer'
import InlineText from '@/components/content/InlineText'
import { DisplayMath, InlineMath } from '@/components/content/Math'
import StepList from '@/components/content/StepList'
import { useI18n } from '@/features/i18n'
import { useProgress } from '@/features/progress'
import { useTutor, useTutorPageContext } from '@/features/tutor/TutorProvider'
import { getExercise, getLesson, getModule, lessonHref, moduleLabel } from '@/content'
import { difficultyChip } from './ExercisesPage'

const difficultyKey = {
  basic: 'ex.basic',
  intermediate: 'ex.intermediate',
  advanced: 'ex.advanced',
} as const

export default function ExerciseDetailPage() {
  const { exerciseId } = useParams()
  const { t, L, lang } = useI18n()
  const { isExerciseDone, toggleExercise } = useProgress()
  const { askAbout } = useTutor()

  const exercise = getExercise(exerciseId)

  // Steps reveal one at a time, so the student has a chance to try first.
  const [revealed, setRevealed] = useState(0)
  const [hintsShown, setHintsShown] = useState(0)
  const [answerShown, setAnswerShown] = useState(false)

  useTutorPageContext(
    exercise
      ? { title: exercise.title[lang], href: `/exercises/${exercise.id}`, kind: 'exercise' }
      : null,
  )

  if (!exercise) return <Navigate to="/exercises" replace />

  const module = getModule(exercise.moduleId)
  const lesson = exercise.lessonId ? getLesson(exercise.moduleId, exercise.lessonId) : undefined
  const done = isExerciseDone(exercise.id)
  const steps = exercise.steps ?? []
  const hints = exercise.hints ?? []

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* breadcrumb */}
      <nav
        className="flex flex-wrap items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400"
        aria-label={t('course.lesson.breadcrumb')}
      >
        <Link to="/exercises" className="transition-colors hover:text-accent-700 dark:hover:text-accent-400">
          {t('nav.exercises')}
        </Link>
        {module && (
          <>
            <Icon name="chevron-right" size={12} />
            <Link
              to={`/exercises?module=${module.id}`}
              className="transition-colors hover:text-accent-700 dark:hover:text-accent-400"
            >
              {moduleLabel(module, lang)} · {L(module.title)}
            </Link>
          </>
        )}
      </nav>

      <header className="mt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={[
              'chip',
              exercise.kind === 'solved'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
            ].join(' ')}
          >
            {exercise.kind === 'solved' ? t('ex.solved') : t('ex.proposed')}
          </span>
          <span className={`chip ${difficultyChip[exercise.difficulty]}`}>
            {t(difficultyKey[exercise.difficulty])}
          </span>
          {exercise.minutes && (
            <span className="flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
              <Icon name="clock" size={12} />
              {exercise.minutes} {t('learn.minutes')}
            </span>
          )}
        </div>

        <h1 className="mt-3 text-balance text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-3xl">
          {L(exercise.title)}
        </h1>

        {lesson && (
          <Link
            to={lessonHref(lesson.module.id, lesson.lesson.id)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
          >
            <Icon name="book" size={14} />
            {L(lesson.lesson.title)}
          </Link>
        )}
      </header>

      {/* statement */}
      <section className="mt-7 space-y-5">
        <BlockRenderer blocks={exercise.statement} />
      </section>

      {/* given */}
      {exercise.given && exercise.given.length > 0 && (
        <section className="mt-7">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
            {t('ex.given')}
          </h2>
          <div className="mt-3 overflow-hidden rounded-xl border border-ink-200 dark:border-ink-800">
            <table className="w-full border-collapse text-sm">
              <tbody>
                {exercise.given.map((g, i) => (
                  <tr key={i} className="border-b border-ink-100 last:border-0 dark:border-ink-800/70">
                    <th scope="row" className="w-px whitespace-nowrap px-4 py-2.5 text-left font-normal">
                      {g.sym !== '-' ? <InlineMath tex={g.sym} /> : <span className="text-ink-400">—</span>}
                    </th>
                    <td className="w-px whitespace-nowrap px-2 py-2.5 font-medium text-ink-900 dark:text-ink-100">
                      <InlineMath tex={g.value} />
                    </td>
                    <td className="px-4 py-2.5 text-ink-600 dark:text-ink-400">
                      <InlineText text={L(g.desc)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* find */}
      <section className="mt-6 rounded-xl border-l-4 border-l-accent-500 bg-accent-50 p-4 dark:bg-accent-950/30">
        <h2 className="text-sm font-semibold text-accent-700 dark:text-accent-300">{t('ex.find')}</h2>
        <p className="mt-1.5 text-ink-700 dark:text-ink-300">
          <InlineText text={L(exercise.find)} />
        </p>
      </section>

      {/* ---------------------------------------------- solved: step reveal */}
      {exercise.kind === 'solved' && steps.length > 0 && (
        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold tracking-tight">{t('ex.solution')}</h2>
            {revealed > 0 && (
              <button type="button" onClick={() => setRevealed(0)} className="btn-ghost px-2 py-1 text-xs">
                {t('ex.hideSteps')}
              </button>
            )}
          </div>

          {revealed === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-ink-300 p-6 text-center dark:border-ink-700">
              <p className="text-sm text-ink-600 dark:text-ink-400">{t('ex.tryFirst')}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button type="button" onClick={() => setRevealed(1)} className="btn-primary">
                  <Icon name="play" size={15} />
                  {t('ex.showStep')}
                </button>
                <button
                  type="button"
                  onClick={() => setRevealed(steps.length)}
                  className="btn-secondary"
                >
                  {t('ex.showAllSteps')}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-5">
                <StepList steps={steps.slice(0, revealed)} />
              </div>

              {revealed < steps.length && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setRevealed((r) => r + 1)}
                    className="btn-primary"
                  >
                    <Icon name="chevron-down" size={15} />
                    {t('ex.showStep')}
                    <span className="opacity-70">
                      ({revealed}/{steps.length})
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealed(steps.length)}
                    className="btn-secondary"
                  >
                    {t('ex.showAllSteps')}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* ------------------------------------------- proposed: hints + answer */}
      {exercise.kind === 'proposed' && hints.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold tracking-tight">{t('ex.hint')}</h2>
          <div className="mt-4 space-y-3">
            {hints.slice(0, hintsShown).map((hint, i) => (
              <div
                key={i}
                className="animate-fade-in rounded-xl border-l-4 border-l-emerald-500 bg-emerald-50 p-4 dark:bg-emerald-950/30"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {t('ex.hint')} {i + 1}
                </p>
                <p className="mt-1.5 text-sm text-ink-700 dark:text-ink-300">
                  <InlineText text={L(hint)} />
                </p>
              </div>
            ))}
          </div>

          {hintsShown < hints.length && (
            <button
              type="button"
              onClick={() => setHintsShown((h) => h + 1)}
              className="btn-secondary mt-4"
            >
              <Icon name="lightbulb" size={15} />
              {t('ex.showHint')}
              {hints.length > 1 && (
                <span className="opacity-70">
                  ({hintsShown}/{hints.length})
                </span>
              )}
            </button>
          )}
        </section>
      )}

      {/* answer */}
      {exercise.answer && (
        <section className="mt-8">
          {answerShown ? (
            <div className="animate-fade-in rounded-xl border border-ink-200 bg-ink-50/60 p-5 dark:border-ink-800 dark:bg-ink-900/40">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  {t('ex.answer')}
                </h2>
                <button
                  type="button"
                  onClick={() => setAnswerShown(false)}
                  className="btn-ghost px-2 py-1 text-xs"
                >
                  {t('ex.hideAnswer')}
                </button>
              </div>
              {exercise.answerTex && (
                <div className="mt-3">
                  <DisplayMath tex={exercise.answerTex} />
                </div>
              )}
              <p className="mt-3 text-ink-700 dark:text-ink-300">
                <InlineText text={L(exercise.answer)} />
              </p>
            </div>
          ) : (
            <button type="button" onClick={() => setAnswerShown(true)} className="btn-secondary w-full py-3">
              <Icon name="check-circle" size={16} />
              {t('ex.showAnswer')}
            </button>
          )}
        </section>
      )}

      {/* ask the tutor */}
      <button
        type="button"
        onClick={() =>
          askAbout(
            lang === 'es'
              ? `Estoy con el ejercicio «${exercise.title.es}». Dame una pista para empezar, sin resolvérmelo.`
              : `I'm working on the exercise “${exercise.title.en}”. Give me a hint to get started, without solving it for me.`,
          )
        }
        className="card card-hover mt-8 flex w-full items-center gap-3 p-4 text-left"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300">
          <Icon name="sparkles" size={19} />
        </span>
        <span className="min-w-0 flex-1 text-sm font-medium">{t('action.askAboutThis')}</span>
        <Icon name="chevron-right" size={18} className="shrink-0 text-ink-400" />
      </button>

      {/* mark solved */}
      <div className="mt-8 border-t border-ink-200 pt-6 dark:border-ink-800">
        <button
          type="button"
          onClick={() => toggleExercise(exercise.id)}
          className={done ? 'btn-secondary w-full py-2.5 sm:w-auto' : 'btn-primary w-full py-2.5 sm:w-auto'}
          aria-pressed={done}
        >
          <Icon name={done ? 'check-circle' : 'circle'} size={17} />
          {done ? t('ex.markedSolved') : t('ex.markSolved')}
        </button>
      </div>
    </div>
  )
}
