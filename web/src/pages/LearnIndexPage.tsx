import { Link, useParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import PageHeader from '@/components/ui/PageHeader'
import ProgressBar from '@/components/ui/ProgressBar'
import { useI18n } from '@/features/i18n'
import { useProgress } from '@/features/progress'
import { lessonHref, modules } from '@/content'
import type { Module } from '@/content/types'

export default function LearnIndexPage() {
  const { moduleId } = useParams()
  const { t, L } = useI18n()
  const { moduleDoneCount } = useProgress()

  // `/learn/:moduleId` focuses one module; `/learn` shows them all.
  const focused = moduleId ? modules.find((m) => m.id === moduleId) : undefined
  const shown = focused ? [focused] : modules

  return (
    <>
      <PageHeader
        kicker={focused ? `${t('learn.module')} ${focused.number}` : undefined}
        title={focused ? L(focused.title) : t('learn.title')}
        subtitle={focused ? L(focused.summary) : t('learn.subtitle')}
      >
        {focused && (
          <Link
            to="/learn"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
          >
            <Icon name="arrow-left" size={15} />
            {t('learn.allModules')}
          </Link>
        )}
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {shown.map((module) => (
            <ModuleSection
              key={module.id}
              module={module}
              done={moduleDoneCount(
                module.id,
                module.lessons.map((l) => l.id),
              )}
              showHeading={!focused}
            />
          ))}
        </div>
      </div>
    </>
  )
}

function ModuleSection({
  module,
  done,
  showHeading,
}: {
  module: Module
  done: number
  showHeading: boolean
}) {
  const { t, L } = useI18n()
  const { isLessonDone } = useProgress()

  return (
    <section aria-labelledby={`module-${module.id}`}>
      {showHeading && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink-200 pb-3 dark:border-ink-800">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
            <Icon name={module.icon} size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">
              {t('learn.module')} {module.number}
            </p>
            <h2
              id={`module-${module.id}`}
              className="text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50"
            >
              {L(module.title)}
            </h2>
          </div>
          <div className="w-full sm:w-44">
            <ProgressBar value={done} max={module.lessons.length} />
            <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">
              {done}/{module.lessons.length} {t('learn.lessons')}
            </p>
          </div>
        </div>
      )}

      {showHeading && (
        <p className="mt-3 max-w-3xl text-pretty text-sm text-ink-600 dark:text-ink-400">
          {L(module.summary)}
        </p>
      )}

      <ol className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {module.lessons.map((lesson, i) => {
          const complete = isLessonDone(module.id, lesson.id)
          return (
            <li key={lesson.id}>
              <Link
                to={lessonHref(module.id, lesson.id)}
                className="card card-hover flex h-full gap-3 p-4"
              >
                <span
                  className={[
                    'mt-0.5 shrink-0',
                    complete
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-ink-300 dark:text-ink-600',
                  ].join(' ')}
                >
                  <Icon name={complete ? 'check-circle' : 'circle'} size={18} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-ink-500 dark:text-ink-400">
                    {module.number}.{i + 1}
                  </p>
                  <h3 className="mt-0.5 text-pretty font-medium leading-snug text-ink-900 dark:text-ink-50">
                    {L(lesson.title)}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-ink-600 dark:text-ink-400">
                    <InlineText text={L(lesson.summary)} />
                  </p>
                  <p className="mt-2.5 flex items-center gap-1 text-xs text-ink-400 dark:text-ink-500">
                    <Icon name="clock" size={12} />
                    {lesson.minutes} {t('learn.minutes')}
                  </p>
                </div>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
