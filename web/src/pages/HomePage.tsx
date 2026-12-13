import { Link } from 'react-router-dom'
import Icon, { type IconName } from '@/components/ui/Icon'
import ProgressBar from '@/components/ui/ProgressBar'
import { useI18n } from '@/features/i18n'
import { useProgress } from '@/features/progress'
import { useTutor } from '@/features/tutor/TutorProvider'
import {
  allLessons,
  courseLessons,
  courseModules,
  equations,
  exercises,
  glossary,
  lessonHref,
  moduleLabel,
  referenceModules,
  totalCourseLessons,
} from '@/content'
import type { UiKey } from '@/features/i18n/strings'
import CompetencyChips from '@/features/course/CompetencyChips'
import { moduleMinutes } from '@/features/course/helpers'

/** Compact entry points to the other routes (report §14: practice, verification, assessment, look-up). */
const entryPoints: { to: string; icon: IconName; label: UiKey; desc: UiKey }[] = [
  { to: '/labs', icon: 'flask', label: 'nav.labs', desc: 'course.home.entry.labs' },
  { to: '/verification', icon: 'shield-check', label: 'nav.verification', desc: 'course.home.entry.verification' },
  { to: '/evaluation', icon: 'clipboard-check', label: 'nav.evaluation', desc: 'course.home.entry.evaluation' },
  { to: '/learn#reference', icon: 'library', label: 'course.reference.title', desc: 'course.home.entry.reference' },
]

export default function HomePage() {
  const { t, L, lang } = useI18n()
  const { doneExerciseCount, isLessonDone, last, moduleDoneCount } = useProgress()
  const { setOpen } = useTutor()

  const resume = last ? allLessons.find((f) => f.module.id === last.moduleId && f.lesson.id === last.lessonId) : undefined
  const firstLesson = courseLessons[0]
  // Where the guided course picks up: the first course lesson not yet done.
  const nextCourse = courseLessons.find((f) => !isLessonDone(f.module.id, f.lesson.id)) ?? firstLesson
  // Progress on the home page is progress through the guided course; reference
  // lessons are counted separately so they don't inflate it.
  const doneCourse = courseLessons.filter((f) => isLessonDone(f.module.id, f.lesson.id)).length
  const doneReference = allLessons.filter(
    (f) => f.module.track === 'reference' && isLessonDone(f.module.id, f.lesson.id),
  ).length
  const courseMinutes = courseModules.reduce((sum, m) => sum + moduleMinutes(m), 0)

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden border-b border-ink-200 dark:border-ink-800">
        {/* Faint technical grid, echoing a mesh. */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] dark:opacity-[0.09]"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent-300 bg-accent-50 px-3 py-1 text-xs font-medium text-accent-800 dark:border-accent-800 dark:bg-accent-950/50 dark:text-accent-300">
              <Icon name="element" size={14} />
              {t('home.heroKicker')}
            </p>

            <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-5xl lg:text-6xl">
              {t('app.title')}
            </h1>

            <p className="mt-5 max-w-2xl text-pretty text-lg text-ink-600 dark:text-ink-400">
              {t('app.tagline')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {resume ? (
                <Link to={lessonHref(resume.module.id, resume.lesson.id)} className="btn-primary px-5 py-2.5">
                  {t('action.resume')}
                  <Icon name="arrow-right" size={17} />
                </Link>
              ) : (
                firstLesson && (
                  <Link
                    to={lessonHref(firstLesson.module.id, firstLesson.lesson.id)}
                    className="btn-primary px-5 py-2.5"
                  >
                    {t('action.start')}
                    <Icon name="arrow-right" size={17} />
                  </Link>
                )
              )}
              <button type="button" onClick={() => setOpen(true)} className="btn-secondary px-5 py-2.5">
                <Icon name="sparkles" size={17} />
                {t('nav.tutor')}
              </button>
            </div>

            {resume && (
              <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">
                <span className="sr-only">{t('course.home.resumeLabel')}: </span>
                {moduleLabel(resume.module, lang)} · {L(resume.lesson.title)}
                {resume.module.track === 'reference' && nextCourse && (
                  <>
                    {' · '}
                    <Link to={lessonHref(nextCourse.module.id, nextCourse.lesson.id)} className="link">
                      {t('course.index.continue')}
                    </Link>
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ------------------------------------------------------------ progress */}
        <section className="pt-12">
          <div className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold tracking-tight">{t('home.progressTitle')}</h2>
              <span className="text-sm text-ink-500 dark:text-ink-400">
                {t('home.lessonsDone', { done: doneCourse, total: totalCourseLessons })}
                {exercises.length > 0 && (
                  <>
                    {' · '}
                    {t('home.exercisesDone', { done: doneExerciseCount, total: exercises.length })}
                  </>
                )}
              </span>
            </div>

            <ProgressBar
              value={doneCourse}
              max={totalCourseLessons}
              className="mt-4"
              label={t('home.progressTitle')}
            />

            {doneCourse === 0 && doneReference === 0 && (
              <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">{t('home.noProgress')}</p>
            )}
            {doneReference > 0 && (
              <p className="mt-3 text-xs text-ink-500 dark:text-ink-400">
                {t('course.home.referenceDone', { n: doneReference })}
              </p>
            )}
          </div>
        </section>

        {/* ------------------------------------------------------------- modules */}
        <section className="py-12">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">{t('home.modulesTitle')}</h2>
              <p className="mt-1 max-w-2xl text-pretty text-sm text-ink-600 dark:text-ink-400">
                {t('course.home.modulesHint')}
              </p>
            </div>
            <Link
              to="/learn"
              className="text-sm text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
            >
              {t('action.showAll')}
            </Link>
          </div>

          <ol className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {courseModules.map((module) => {
              const done = moduleDoneCount(
                module.id,
                module.lessons.map((l) => l.id),
              )
              return (
                <li key={module.id}>
                  <Link
                    to={`/learn/${module.id}`}
                    className="card card-hover flex h-full flex-col p-5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
                        <Icon name={module.icon} size={20} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
                          {moduleLabel(module, lang)}
                        </p>
                        <h3 className="text-pretty font-semibold leading-snug text-ink-900 dark:text-ink-50">
                          {L(module.title)}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-3 flex-1 text-pretty text-sm text-ink-600 dark:text-ink-400">
                      {L(module.summary)}
                    </p>

                    <CompetencyChips competencies={module.competencies} className="mt-3" />

                    <div className="mt-4">
                      <ProgressBar value={done} max={module.lessons.length} />
                      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500 dark:text-ink-400">
                        <span>
                          {done}/{module.lessons.length} {t('learn.lessons')}
                        </span>
                        {module.video && (
                          <span className="inline-flex items-center gap-1">
                            <Icon name="video" size={12} />
                            {t('course.module.hasVideo')}
                          </span>
                        )}
                      </p>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>
          <p className="mt-5 text-sm text-ink-600 dark:text-ink-400">
            <Link to="/learn#reference" className="link">
              {t('course.reference.title')}
            </Link>{' '}
            · {t('course.reference.count', { n: referenceModules.length })}
          </p>
        </section>

        {/* -------------------------------------------------------- entry points */}
        <section className="pb-12" aria-labelledby="home-entry">
          <h2 id="home-entry" className="text-lg font-semibold tracking-tight">
            {t('course.home.entryTitle')}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {entryPoints.map((e) => (
              <li key={e.to}>
                <Link to={e.to} className="card card-hover flex h-full items-start gap-3 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
                    <Icon name={e.icon} size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{t(e.label)}</span>
                    <span className="mt-0.5 block text-pretty text-xs text-ink-500 dark:text-ink-400">
                      {t(e.desc)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------------- what's inside */}
        <section className="pb-12">
          <h2 className="text-lg font-semibold tracking-tight">{t('home.whatsInside')}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              to="/learn"
              icon="book"
              value={courseModules.length}
              label={t('course.index.courseHeading')}
              hint={
                lang === 'es'
                  ? `${totalCourseLessons} sesiones · ${courseMinutes} min`
                  : `${totalCourseLessons} lessons · ${courseMinutes} min`
              }
            />
            <StatCard
              to="/exercises"
              icon="pencil-ruler"
              value={exercises.length}
              label={t('nav.exercises')}
              hint={
                lang === 'es'
                  ? `${exercises.filter((e) => e.kind === 'solved').length} resueltos`
                  : `${exercises.filter((e) => e.kind === 'solved').length} solved`
              }
            />
            <StatCard
              to="/equations"
              icon="sigma"
              value={equations.length}
              label={t('nav.equations')}
              hint={lang === 'es' ? 'con símbolos y unidades' : 'with symbols and units'}
            />
            <StatCard
              to="/glossary"
              icon="list"
              value={glossary.length}
              label={t('nav.glossary')}
              hint={lang === 'es' ? 'bilingüe ES · EN' : 'bilingual ES · EN'}
            />
          </div>
        </section>

        {/* -------------------------------------------------------------- offline */}
        <section className="pb-16">
          <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300">
              <Icon name="download" size={22} />
            </span>
            <div className="flex-1">
              <h2 className="font-semibold">{t('home.offlineReady')}</h2>
              <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
                {t('home.offlineReadyDesc')}
              </p>
            </div>
            <Link to="/settings" className="btn-secondary shrink-0">
              {t('action.install')}
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}

function StatCard({
  to,
  icon,
  value,
  label,
  hint,
}: {
  to: string
  icon: 'book' | 'pencil-ruler' | 'sigma' | 'list'
  value: number
  label: string
  hint: string
}) {
  return (
    <Link to={to} className="card card-hover flex items-center gap-4 p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-700 dark:bg-accent-950/50 dark:text-accent-400">
        <Icon name={icon} size={21} />
      </span>
      <div className="min-w-0">
        <p className="text-2xl font-bold leading-none tracking-tight text-ink-900 dark:text-ink-50">
          {value}
        </p>
        <p className="mt-1 truncate text-sm font-medium">{label}</p>
        <p className="truncate text-xs text-ink-500 dark:text-ink-400">{hint}</p>
      </div>
    </Link>
  )
}
