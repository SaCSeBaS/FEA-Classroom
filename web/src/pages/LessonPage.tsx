import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { BlockRenderer } from '@/components/content/BlockRenderer'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { useProgress } from '@/features/progress'
import { useTutor, useTutorPageContext } from '@/features/tutor/TutorProvider'
import {
  exercisesForLesson,
  getGlossaryEntry,
  getLesson,
  lessonHref,
  lessonNeighbours,
  moduleLabel,
} from '@/content'
import ReferenceBadge from '@/features/course/TrackBadge'

export default function LessonPage() {
  const { moduleId, lessonId } = useParams()
  const { t, L, lang } = useI18n()
  const { isLessonDone, toggleLesson, recordVisit } = useProgress()
  const { askAbout } = useTutor()

  const found = getLesson(moduleId, lessonId)

  // `useTutorPageContext` is a hook, so it must run before any early return.
  useTutorPageContext(
    found
      ? { title: found.lesson.title[lang], href: lessonHref(found.module.id, found.lesson.id), kind: 'lesson' }
      : null,
  )

  // Keyed on the ids, not on `found` - `getLesson` builds a fresh object every
  // render, so depending on it would re-run this on every render.
  const foundModuleId = found?.module.id
  const foundLessonId = found?.lesson.id
  useEffect(() => {
    if (foundModuleId && foundLessonId) recordVisit(foundModuleId, foundLessonId)
  }, [foundModuleId, foundLessonId, recordVisit])

  if (!found) return <Navigate to="/learn" replace />

  const { module, lesson } = found
  const { prev, next } = lessonNeighbours(module.id, lesson.id)
  const complete = isLessonDone(module.id, lesson.id)
  const lessonNumber = module.lessons.findIndex((l) => l.id === lesson.id) + 1
  const related = exercisesForLesson(lesson.exercises)
  const terms = (lesson.keyTerms ?? []).map(getGlossaryEntry).filter(Boolean)
  const isCourse = module.track === 'course'
  const label = moduleLabel(module, lang)
  const deepen = (lesson.deepen ?? [])
    .map((d) => getLesson(d.moduleId, d.lessonId))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex gap-10 py-8">
        {/* ------------------------------------------------------- sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24">
            <Link
              to={`/learn/${module.id}`}
              className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ink-500 transition-colors hover:text-accent-700 dark:text-ink-400 dark:hover:text-accent-400"
            >
              <Icon name={module.icon} size={15} />
              {label}
            </Link>
            <h2 className="mt-1.5 text-sm font-semibold text-ink-900 dark:text-ink-50">
              {L(module.title)}
            </h2>

            <nav className="mt-4" aria-label={t('learn.inThisModule')}>
              <ol className="space-y-0.5 border-l border-ink-200 dark:border-ink-800">
                {module.lessons.map((l, i) => {
                  const active = l.id === lesson.id
                  const done = isLessonDone(module.id, l.id)
                  return (
                    <li key={l.id}>
                      <Link
                        to={lessonHref(module.id, l.id)}
                        aria-current={active ? 'page' : undefined}
                        className={[
                          '-ml-px flex gap-2.5 border-l-2 py-1.5 pl-3 pr-2 text-sm transition-colors',
                          active
                            ? 'border-l-accent-500 font-medium text-accent-800 dark:text-accent-300'
                            : 'border-l-transparent text-ink-600 hover:border-l-ink-300 hover:text-ink-900 dark:text-ink-400 dark:hover:border-l-ink-600 dark:hover:text-ink-100',
                        ].join(' ')}
                      >
                        <span
                          className={[
                            'mt-0.5 shrink-0 text-xs tabular-nums',
                            done ? 'text-emerald-600 dark:text-emerald-400' : 'text-ink-400 dark:text-ink-600',
                          ].join(' ')}
                        >
                          {done ? <Icon name="check" size={13} /> : `${module.number}.${i + 1}`}
                        </span>
                        <span className="text-pretty leading-snug">{L(l.title)}</span>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </div>
        </aside>

        {/* ---------------------------------------------------------- article */}
        <article className="min-w-0 flex-1 lg:max-w-prose">
          {/* breadcrumb */}
          <nav
            className="flex flex-wrap items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400"
            aria-label={t('course.lesson.breadcrumb')}
          >
            <Link
              to={isCourse ? '/learn' : '/learn#reference'}
              className="transition-colors hover:text-accent-700 dark:hover:text-accent-400"
            >
              {isCourse ? t('nav.learn') : t('course.reference.title')}
            </Link>
            <Icon name="chevron-right" size={12} />
            <Link
              to={`/learn/${module.id}`}
              className="transition-colors hover:text-accent-700 dark:hover:text-accent-400"
            >
              {label} · {L(module.title)}
            </Link>
          </nav>

          <header className="mt-3">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-medium text-accent-700 dark:text-accent-400">
                {label} · {t('learn.lesson')} {module.number}.{lessonNumber}
              </p>
              {!isCourse && <ReferenceBadge />}
            </div>
            <h1 className="mt-1.5 text-balance text-3xl font-bold tracking-tight text-ink-900 dark:text-ink-50">
              {L(lesson.title)}
            </h1>
            <p className="mt-3 text-pretty text-lg text-ink-600 dark:text-ink-400">
              <InlineText text={L(lesson.summary)} />
            </p>
            <p className="mt-4 flex items-center gap-1.5 text-sm text-ink-500 dark:text-ink-400">
              <Icon name="clock" size={14} />
              {lesson.minutes} {t('learn.minutes')}
            </p>
          </header>

          {/* motivating question */}
          {lesson.hook && (
            <section
              aria-labelledby="lesson-hook"
              className="mt-7 flex gap-3.5 rounded-xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/20"
            >
              <Icon name="lightbulb" size={20} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div className="min-w-0">
                <h2 id="lesson-hook" className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                  {t('course.lesson.hook')}
                </h2>
                <p className="mt-1.5 text-pretty text-base leading-7 text-ink-800 dark:text-ink-200">
                  <InlineText text={L(lesson.hook)} />
                </p>
              </div>
            </section>
          )}

          {/* objectives */}
          {lesson.objectives.length > 0 && (
            <section className="mt-7 rounded-xl border border-ink-200 bg-ink-50/60 p-5 dark:border-ink-800 dark:bg-ink-900/40">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-ink-50">
                <Icon name="target" size={16} className="text-accent-600 dark:text-accent-400" />
                {t('learn.objectives')}
              </h2>
              <ul className="mt-3 space-y-1.5">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-ink-700 dark:text-ink-300">
                    <Icon
                      name="check"
                      size={15}
                      className="mt-0.5 shrink-0 text-accent-600 dark:text-accent-400"
                    />
                    <span>
                      <InlineText text={L(o)} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* prerequisites */}
          {lesson.prerequisites && lesson.prerequisites.length > 0 && (
            <section aria-labelledby="lesson-prereq" className="mt-5 px-1">
              <h2 id="lesson-prereq" className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-ink-50">
                <Icon name="info" size={16} className="text-ink-500 dark:text-ink-400" />
                {t('course.lesson.prerequisites')}
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-11 text-sm text-ink-700 marker:text-ink-400 dark:text-ink-300">
                {lesson.prerequisites.map((p, i) => (
                  <li key={i}>
                    <InlineText text={L(p)} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* body */}
          <div className="mt-8 space-y-5">
            <BlockRenderer blocks={lesson.blocks} />
          </div>

          {/* recap */}
          {lesson.recap && lesson.recap.length > 0 && (
            <section
              aria-labelledby="lesson-recap"
              className="mt-10 rounded-xl border border-accent-200 bg-accent-50/60 p-5 dark:border-accent-900 dark:bg-accent-950/30"
            >
              <h2 id="lesson-recap" className="flex items-center gap-2 text-base font-semibold text-ink-900 dark:text-ink-50">
                <Icon name="check-circle" size={18} className="text-accent-600 dark:text-accent-400" />
                {t('course.lesson.recap')}
              </h2>
              <p className="mt-0.5 pl-[26px] text-xs text-ink-500 dark:text-ink-400">{t('course.lesson.recapHint')}</p>
              <ul className="mt-3 space-y-2">
                {lesson.recap.map((r, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-6 text-ink-800 dark:text-ink-200">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500 dark:bg-accent-400"
                    />
                    <span>
                      <InlineText text={L(r)} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* go deeper - reference-track lessons */}
          {deepen.length > 0 && (
            <section aria-labelledby="lesson-deepen" className="mt-8">
              <h2 id="lesson-deepen" className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                {t('course.lesson.deepen')}
              </h2>
              <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">{t('course.lesson.deepenHint')}</p>
              <ul className="mt-3 space-y-2">
                {deepen.map((d) => (
                  <li key={`${d.module.id}/${d.lesson.id}`}>
                    <Link
                      to={lessonHref(d.module.id, d.lesson.id)}
                      className="card card-hover flex items-center gap-3 p-3"
                    >
                      <Icon name="library" size={17} className="shrink-0 text-ink-400 dark:text-ink-500" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{L(d.lesson.title)}</span>
                        <span className="block text-xs text-ink-500 dark:text-ink-400">
                          {moduleLabel(d.module, lang)} · {L(d.module.title)}
                        </span>
                      </span>
                      <Icon name="chevron-right" size={16} className="shrink-0 text-ink-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ask the tutor */}
          <button
            type="button"
            onClick={() =>
              askAbout(
                lang === 'es'
                  ? `Explícame los puntos clave de la sesión «${lesson.title.es}» y dime qué debería haber entendido.`
                  : `Walk me through the key points of the session “${lesson.title.en}” and tell me what I should have understood.`,
              )
            }
            className="card card-hover mt-10 flex w-full items-center gap-3 p-4 text-left"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300">
              <Icon name="sparkles" size={19} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{t('action.askAboutThis')}</span>
              <span className="block truncate text-xs text-ink-500 dark:text-ink-400">
                {L(lesson.title)}
              </span>
            </span>
            <Icon name="chevron-right" size={18} className="shrink-0 text-ink-400" />
          </button>

          {/* key terms */}
          {terms.length > 0 && (
            <section className="mt-8">
              <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                {t('learn.keyTerms')}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {terms.map((term) =>
                  term ? (
                    <Link
                      key={term.id}
                      to={`/glossary#${term.id}`}
                      className="chip border border-ink-200 bg-ink-50 text-ink-700 transition-colors hover:border-accent-400 hover:text-accent-800 dark:border-ink-700 dark:bg-ink-800/60 dark:text-ink-300 dark:hover:border-accent-600 dark:hover:text-accent-300"
                    >
                      {L(term.term)}
                    </Link>
                  ) : null,
                )}
              </div>
            </section>
          )}

          {/* related exercises */}
          {related.length > 0 && (
            <section className="mt-8">
              <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                {t('learn.relatedExercises')}
              </h2>
              <ul className="mt-3 space-y-2">
                {related.map((ex) => (
                  <li key={ex.id}>
                    <Link to={`/exercises/${ex.id}`} className="card card-hover flex items-center gap-3 p-3">
                      <Icon
                        name="pencil-ruler"
                        size={17}
                        className="shrink-0 text-ink-400 dark:text-ink-500"
                      />
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">
                        {L(ex.title)}
                      </span>
                      <span
                        className={[
                          'chip shrink-0',
                          ex.kind === 'solved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
                        ].join(' ')}
                      >
                        {ex.kind === 'solved' ? t('ex.solved') : t('ex.proposed')}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* mark complete */}
          <div className="mt-10 border-t border-ink-200 pt-6 dark:border-ink-800">
            <button
              type="button"
              onClick={() => toggleLesson(module.id, lesson.id)}
              className={complete ? 'btn-secondary w-full py-2.5 sm:w-auto' : 'btn-primary w-full py-2.5 sm:w-auto'}
              aria-pressed={complete}
            >
              <Icon name={complete ? 'check-circle' : 'circle'} size={17} />
              {complete ? t('action.completed') : t('action.markComplete')}
            </button>
          </div>

          {/* prev / next */}
          <nav className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2" aria-label={t('course.lesson.pager')}>
            {prev ? (
              <Link
                to={lessonHref(prev.module.id, prev.lesson.id)}
                className="card card-hover flex min-w-0 items-center gap-3 p-4"
              >
                <Icon name="arrow-left" size={18} className="shrink-0 text-ink-400" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-ink-500 dark:text-ink-400">
                    {t('action.previous')}
                    {prev.module.id !== module.id && ` · ${moduleLabel(prev.module, lang)}`}
                  </span>
                  <span className="block truncate text-sm font-medium">{L(prev.lesson.title)}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link
                to={lessonHref(next.module.id, next.lesson.id)}
                className="card card-hover flex min-w-0 items-center gap-3 p-4 text-right sm:col-start-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-ink-500 dark:text-ink-400">
                    {t('action.next')}
                    {next.module.id !== module.id && ` · ${moduleLabel(next.module, lang)}`}
                  </span>
                  <span className="block truncate text-sm font-medium">{L(next.lesson.title)}</span>
                </span>
                <Icon name="arrow-right" size={18} className="shrink-0 text-ink-400" />
              </Link>
            ) : isCourse ? (
              <Link
                to="/evaluation"
                className="card card-hover flex items-center gap-3 border-accent-300 bg-accent-50/60 p-4 dark:border-accent-800 dark:bg-accent-950/30 sm:col-start-2"
              >
                <Icon name="clipboard-check" size={20} className="shrink-0 text-accent-600 dark:text-accent-400" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{t('course.lesson.endTitle')}</span>
                  <span className="mt-0.5 block text-xs text-ink-600 dark:text-ink-400">
                    {t('course.lesson.endDesc')}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-accent-700 dark:text-accent-400">
                    {t('course.lesson.endCta')}
                  </span>
                </span>
                <Icon name="arrow-right" size={18} className="shrink-0 text-accent-600 dark:text-accent-400" />
              </Link>
            ) : (
              <div className="card p-4 sm:col-start-2">
                <p className="text-sm font-medium">{t('learn.endOfCourse')}</p>
                <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">
                  {t('learn.endOfCourseDesc')}
                </p>
              </div>
            )}
          </nav>
        </article>
      </div>
    </div>
  )
}
