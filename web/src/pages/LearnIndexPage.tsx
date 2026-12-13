import { Link, Navigate, useParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import VideoEmbed from '@/components/content/VideoEmbed'
import PageHeader from '@/components/ui/PageHeader'
import ProgressBar from '@/components/ui/ProgressBar'
import { useI18n } from '@/features/i18n'
import { useProgress } from '@/features/progress'
import CompetencyChips from '@/features/course/CompetencyChips'
import ReferenceBadge from '@/features/course/TrackBadge'
import { moduleMinutes, nextLessonIn } from '@/features/course/helpers'
import {
  courseModules,
  exercisesForModule,
  getModule,
  lessonHref,
  moduleLabel,
  referenceModules,
} from '@/content'
import type { Module } from '@/content/types'

/**
 * `/learn` — the guided course (8 modules) up front, the advanced reference
 * (13 modules) underneath as a clearly secondary section.
 * `/learn/:moduleId` — one module: its video, criterion, lessons and practice.
 */
export default function LearnIndexPage() {
  const { moduleId } = useParams()
  if (moduleId) {
    const module = getModule(moduleId)
    if (!module) return <Navigate to="/learn" replace />
    return <ModulePage module={module} />
  }
  return <CourseIndex />
}

// ---------------------------------------------------------------------------
// /learn
// ---------------------------------------------------------------------------

function CourseIndex() {
  const { t, lang } = useI18n()
  const { isLessonDone } = useProgress()

  // The first course module with something left to do — "continue" target.
  const current = courseModules.find((m) => m.lessons.some((l) => !isLessonDone(m.id, l.id)))
  const started = courseModules.some((m) => m.lessons.some((l) => isLessonDone(m.id, l.id)))
  const target = current && started ? nextLessonIn(current, isLessonDone).lesson : undefined
  const first = courseModules[0]

  return (
    <>
      <PageHeader title={t('learn.title')} subtitle={t('learn.subtitle')}>
        <p className="mt-4 max-w-2xl text-pretty text-sm text-ink-600 dark:text-ink-400">
          <InlineText text={t('course.index.intro')} />
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {current && target ? (
            <Link to={lessonHref(current.id, target.id)} className="btn-primary px-5 py-2.5">
              {t('course.index.continue')} · {moduleLabel(current, lang)}
              <Icon name="arrow-right" size={17} />
            </Link>
          ) : (
            first && (
              <Link to={`/learn/${first.id}`} className="btn-primary px-5 py-2.5">
                {t('course.index.startHere')}
                <Icon name="arrow-right" size={17} />
              </Link>
            )
          )}
          <a
            href="#reference"
            className="text-sm text-accent-700 underline-offset-2 hover:underline dark:text-accent-400"
          >
            {t('course.reference.title')}
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section aria-labelledby="course-modules">
          <h2 id="course-modules" className="text-lg font-semibold tracking-tight">
            {t('course.index.courseHeading')}
          </h2>
          <ol className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {courseModules.map((module) => (
              <li key={module.id}>
                <CourseModuleCard module={module} />
              </li>
            ))}
          </ol>
        </section>

        <ReferenceSection />
      </div>
    </>
  )
}

function CourseModuleCard({ module }: { module: Module }) {
  const { t, L, lang } = useI18n()
  const { isLessonDone, moduleDoneCount } = useProgress()
  const total = module.lessons.length
  const done = moduleDoneCount(
    module.id,
    module.lessons.map((l) => l.id),
  )
  const { lesson: nextLesson, state } = nextLessonIn(module, isLessonDone)
  const headingId = `module-${module.id}`
  const ctaKey =
    state === 'review' ? 'course.module.review' : state === 'resume' ? 'course.module.resume' : 'course.module.start'

  return (
    <article
      aria-labelledby={headingId}
      className="card flex h-full flex-col p-5 transition-colors hover:border-accent-400 dark:hover:border-accent-600"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-950/50 dark:text-accent-400">
          <Icon name={module.icon} size={21} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
            {moduleLabel(module, lang)}
          </p>
          <h3 id={headingId} className="mt-0.5 text-pretty text-lg font-semibold leading-snug text-ink-900 dark:text-ink-50">
            <Link
              to={`/learn/${module.id}`}
              className="rounded transition-colors hover:text-accent-700 dark:hover:text-accent-400"
            >
              {L(module.title)}
            </Link>
          </h3>
        </div>
      </div>

      <p className="mt-3 text-pretty text-sm text-ink-600 dark:text-ink-400">{L(module.summary)}</p>

      {module.criterion && (
        <div className="mt-4 rounded-lg border border-ink-200 bg-ink-50/80 px-3.5 py-2.5 dark:border-ink-800 dark:bg-ink-950/40">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-900 dark:text-ink-100">
            <Icon name="target" size={13} className="text-accent-600 dark:text-accent-400" />
            {t('course.module.criterion')}
          </p>
          <p className="mt-1 text-pretty text-sm leading-6 text-ink-700 dark:text-ink-300">
            <InlineText text={L(module.criterion)} />
          </p>
        </div>
      )}

      <CompetencyChips competencies={module.competencies} className="mt-4" />

      <div className="mt-auto pt-5">
        <ModuleMeta module={module} />
        <ProgressBar
          value={done}
          max={total}
          className="mt-3"
          label={`${moduleLabel(module, lang)}: ${t('course.module.progress', { done, total })}`}
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink-500 dark:text-ink-400">
            {t('course.module.progress', { done, total })}
          </p>
          {nextLesson && (
            <Link to={lessonHref(module.id, nextLesson.id)} className="btn-secondary py-1.5">
              {t(ctaKey)}
              <span className="sr-only">
                {' '}
                — {moduleLabel(module, lang)}: {L(nextLesson.title)}
              </span>
              <Icon name="arrow-right" size={15} />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

/** Lesson count · total minutes · video marker. */
function ModuleMeta({ module, className = '' }: { module: Module; className?: string }) {
  const { t } = useI18n()
  const n = module.lessons.length
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-500 dark:text-ink-400 ${className}`}>
      <span className="inline-flex items-center gap-1">
        <Icon name="book" size={13} />
        {n === 1 ? t('course.module.lessonsCountOne') : t('course.module.lessonsCount', { n })}
      </span>
      <span className="inline-flex items-center gap-1">
        <Icon name="clock" size={13} />
        {t('course.module.minutesTotal', { n: moduleMinutes(module) })}
      </span>
      {module.video && (
        <span className="inline-flex items-center gap-1">
          <Icon name="video" size={13} />
          {t('course.module.hasVideo')}
        </span>
      )}
    </p>
  )
}

function ReferenceSection() {
  const { t, L, lang } = useI18n()
  const { moduleDoneCount } = useProgress()
  return (
    <section
      id="reference"
      aria-labelledby="reference-heading"
      className="mt-16 scroll-mt-24 border-t border-ink-200 pt-10 dark:border-ink-800"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h2 id="reference-heading" className="text-base font-semibold tracking-tight text-ink-800 dark:text-ink-200">
          {t('course.reference.title')}
        </h2>
        <span className="text-xs text-ink-500 dark:text-ink-400">
          {t('course.reference.count', { n: referenceModules.length })}
        </span>
      </div>
      <p className="mt-2 max-w-3xl text-pretty text-sm text-ink-600 dark:text-ink-400">
        {t('course.reference.intro')}
      </p>

      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {referenceModules.map((m) => {
          const done = moduleDoneCount(
            m.id,
            m.lessons.map((l) => l.id),
          )
          return (
            <li key={m.id}>
              <Link
                to={`/learn/${m.id}`}
                className="flex items-center gap-3 rounded-lg border border-ink-200 px-3 py-2.5 transition-colors hover:border-accent-400 hover:bg-ink-50 dark:border-ink-800 dark:hover:border-accent-600 dark:hover:bg-ink-900"
              >
                <Icon name={m.icon} size={17} className="shrink-0 text-ink-400 dark:text-ink-500" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
                    {moduleLabel(m, lang)}
                  </span>
                  <span className="block truncate text-sm font-medium text-ink-800 dark:text-ink-200">
                    {L(m.title)}
                  </span>
                </span>
                <span className="shrink-0 text-xs tabular-nums text-ink-500 dark:text-ink-400">
                  {done}/{m.lessons.length}
                  <span className="sr-only"> {t('learn.lessons')}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

// ---------------------------------------------------------------------------
// /learn/:moduleId
// ---------------------------------------------------------------------------

function ModulePage({ module }: { module: Module }) {
  const { t, L, lang } = useI18n()
  const { isLessonDone, moduleDoneCount } = useProgress()
  const isCourse = module.track === 'course'
  const total = module.lessons.length
  const done = moduleDoneCount(
    module.id,
    module.lessons.map((l) => l.id),
  )
  const { lesson: nextLesson, state } = nextLessonIn(module, isLessonDone)
  const exerciseCount = exercisesForModule(module.id).length
  const ctaKey =
    state === 'review' ? 'course.module.review' : state === 'resume' ? 'course.module.resume' : 'course.module.start'

  const siblings = isCourse ? courseModules : referenceModules
  const pos = siblings.findIndex((m) => m.id === module.id)
  const prevModule = pos > 0 ? siblings[pos - 1] : undefined
  const nextModule = pos >= 0 && pos < siblings.length - 1 ? siblings[pos + 1] : undefined

  return (
    <>
      <PageHeader kicker={moduleLabel(module, lang)} title={L(module.title)} subtitle={L(module.summary)}>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!isCourse && <ReferenceBadge />}
          <CompetencyChips competencies={module.competencies} />
        </div>
        <ModuleMeta module={module} className="mt-3" />
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          {nextLesson && (
            <Link to={lessonHref(module.id, nextLesson.id)} className="btn-primary px-5 py-2.5">
              {t(ctaKey)}
              <span className="sr-only"> — {L(nextLesson.title)}</span>
              <Icon name="arrow-right" size={17} />
            </Link>
          )}
          <Link
            to={isCourse ? '/learn' : '/learn#reference'}
            className="inline-flex items-center gap-1.5 text-sm text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
          >
            <Icon name="arrow-left" size={15} />
            {isCourse ? t('learn.allModules') : t('course.reference.title')}
          </Link>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,48rem)_18rem] lg:justify-between">
          <div className="min-w-0 max-w-3xl space-y-10">
            {isCourse && module.video && (
              <section aria-labelledby="module-video">
                <h2 id="module-video" className="text-lg font-semibold tracking-tight">
                  {t('course.module.videoHeading')}
                </h2>
                <div className="mt-4">
                  <VideoEmbed video={module.video} />
                </div>
              </section>
            )}

            {module.criterion && (
              <section
                aria-labelledby="module-criterion"
                className="rounded-xl border border-accent-200 bg-accent-50/60 p-5 dark:border-accent-900 dark:bg-accent-950/30"
              >
                <h2
                  id="module-criterion"
                  className="flex items-center gap-2 text-sm font-semibold text-ink-900 dark:text-ink-50"
                >
                  <Icon name="target" size={16} className="text-accent-600 dark:text-accent-400" />
                  {t('course.module.criterion')}
                </h2>
                <p className="mt-2 text-pretty leading-7 text-ink-800 dark:text-ink-200">
                  <InlineText text={L(module.criterion)} />
                </p>
              </section>
            )}

            <section aria-labelledby="module-lessons">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 id="module-lessons" className="text-lg font-semibold tracking-tight">
                  {t('course.module.lessonsHeading')}
                </h2>
                <div className="w-full sm:w-52">
                  <ProgressBar
                    value={done}
                    max={total}
                    label={t('course.module.progress', { done, total })}
                  />
                  <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">
                    {t('course.module.progress', { done, total })}
                  </p>
                </div>
              </div>
              <LessonList module={module} />
            </section>
          </div>

          <aside className="space-y-4 lg:pt-11">
            <h2 className="sr-only">{t('course.module.practice')}</h2>
            <Link to={`/exercises?module=${module.id}`} className="card card-hover flex items-start gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
                <Icon name="pencil-ruler" size={19} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{t('course.module.exercises')}</span>
                <span className="mt-0.5 block text-xs text-ink-500 dark:text-ink-400">
                  {exerciseCount > 0
                    ? t('course.module.exercisesCount', { n: exerciseCount })
                    : t('course.module.exercisesNone')}
                </span>
              </span>
            </Link>

            {isCourse && (
              <Link to={`/evaluation#${module.id}`} className="card card-hover flex items-start gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
                  <Icon name="clipboard-check" size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{t('course.module.selfAssessment')}</span>
                  <span className="mt-0.5 block text-xs text-ink-500 dark:text-ink-400">
                    {t('course.module.selfAssessmentDesc')}
                  </span>
                </span>
              </Link>
            )}

            {(prevModule || nextModule) && (
              <nav aria-label={isCourse ? t('course.track.course') : t('course.track.reference')} className="space-y-2 pt-2">
                {prevModule && <SiblingLink module={prevModule} dir="prev" />}
                {nextModule && <SiblingLink module={nextModule} dir="next" />}
              </nav>
            )}
          </aside>
        </div>
      </div>
    </>
  )
}

function SiblingLink({ module, dir }: { module: Module; dir: 'prev' | 'next' }) {
  const { t, L, lang } = useI18n()
  return (
    <Link
      to={`/learn/${module.id}`}
      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink-600 transition-colors hover:bg-ink-50 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-900 dark:hover:text-ink-100"
    >
      <Icon name={dir === 'prev' ? 'arrow-left' : 'arrow-right'} size={15} className="shrink-0" />
      <span className="min-w-0">
        <span className="block text-xs text-ink-500 dark:text-ink-400">
          {t(dir === 'prev' ? 'course.module.prev' : 'course.module.next')}
        </span>
        <span className="block truncate font-medium">
          {moduleLabel(module, lang)} · {L(module.title)}
        </span>
      </span>
    </Link>
  )
}

function LessonList({ module }: { module: Module }) {
  const { t, L } = useI18n()
  const { isLessonDone } = useProgress()

  return (
    <ol className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
      {module.lessons.map((lesson, i) => {
        const complete = isLessonDone(module.id, lesson.id)
        return (
          <li key={lesson.id}>
            <Link to={lessonHref(module.id, lesson.id)} className="card card-hover flex h-full gap-3 p-4">
              <span
                className={[
                  'mt-0.5 shrink-0',
                  complete ? 'text-emerald-600 dark:text-emerald-400' : 'text-ink-300 dark:text-ink-600',
                ].join(' ')}
              >
                <Icon name={complete ? 'check-circle' : 'circle'} size={18} />
                <span className="sr-only">{complete ? t('action.completed') : ''}</span>
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-ink-500 dark:text-ink-400">
                  {t('learn.lesson')} {module.number}.{i + 1}
                </p>
                <h3 className="mt-0.5 text-pretty font-medium leading-snug text-ink-900 dark:text-ink-50">
                  {L(lesson.title)}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-ink-600 dark:text-ink-400">
                  <InlineText text={L(lesson.summary)} />
                </p>
                <p className="mt-2.5 flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
                  <Icon name="clock" size={12} />
                  {lesson.minutes} {t('learn.minutes')}
                </p>
              </div>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
