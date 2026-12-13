import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import { useI18n } from '@/features/i18n'
import { useProgress } from '@/features/progress'
import { exercises, getModule, moduleLabel } from '@/content'
import ModuleOptions from '@/features/course/ModuleOptions'
import type { Difficulty } from '@/content/types'

const difficultyKey = {
  basic: 'ex.basic',
  intermediate: 'ex.intermediate',
  advanced: 'ex.advanced',
} as const

export const difficultyChip: Record<Difficulty, string> = {
  basic: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  intermediate: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300',
  advanced: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
}

export default function ExercisesPage() {
  const { t, L, lang } = useI18n()
  const { isExerciseDone } = useProgress()

  // The module filter lives in the URL (`/exercises?module=bar-1d`) so module
  // pages can deep-link to their exercises and the filter survives a reload.
  const [params, setParams] = useSearchParams()
  const moduleParam = params.get('module') ?? ''
  const moduleId = getModule(moduleParam) ? moduleParam : ''
  const filterModule = getModule(moduleId)
  const setModuleId = (id: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('module', id)
        else next.delete('module')
        return next
      },
      { replace: true },
    )
  const [difficulty, setDifficulty] = useState('')
  const [kind, setKind] = useState('')

  const filtered = useMemo(
    () =>
      exercises.filter(
        (e) =>
          (!moduleId || e.moduleId === moduleId) &&
          (!difficulty || e.difficulty === difficulty) &&
          (!kind || e.kind === kind),
      ),
    [moduleId, difficulty, kind],
  )

  const solvedCount = exercises.filter((e) => e.kind === 'solved').length

  return (
    <>
      <PageHeader title={t('ex.title')} subtitle={t('ex.subtitle')}>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-500 dark:text-ink-400">
          <span>
            <strong className="font-semibold text-ink-700 dark:text-ink-200">{solvedCount}</strong>{' '}
            {t('ex.solvedPlural').toLowerCase()}
          </span>
          <span>
            <strong className="font-semibold text-ink-700 dark:text-ink-200">
              {exercises.length - solvedCount}
            </strong>{' '}
            {t('ex.proposedPlural').toLowerCase()}
          </span>
        </p>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* filters */}
        <div className="grid gap-3 sm:grid-cols-3">
          <select
            value={moduleId}
            onChange={(e) => setModuleId(e.target.value)}
            className="select"
            aria-label={t('course.filter.module')}
          >
            <option value="">{t('ex.allModules')}</option>
            <ModuleOptions />
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="select"
            aria-label={t('ex.allDifficulties')}
          >
            <option value="">{t('ex.allDifficulties')}</option>
            {(['basic', 'intermediate', 'advanced'] as const).map((d) => (
              <option key={d} value={d}>
                {t(difficultyKey[d])}
              </option>
            ))}
          </select>

          <select
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className="select"
            aria-label={t('ex.allKinds')}
          >
            <option value="">{t('ex.allKinds')}</option>
            <option value="solved">{t('ex.solvedPlural')}</option>
            <option value="proposed">{t('ex.proposedPlural')}</option>
          </select>
        </div>

        {filterModule && (
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-600 dark:text-ink-400" role="status">
            <span>
              {t('course.filter.moduleQuery', {
                module: `${moduleLabel(filterModule, lang)} · ${L(filterModule.title)}`,
              })}
            </span>
            <button type="button" onClick={() => setModuleId('')} className="link">
              {t('course.filter.clear')}
            </button>
          </p>
        )}

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-500 dark:text-ink-400">{t('ex.none')}</p>
        ) : (
          <ul className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((ex) => {
              const module = getModule(ex.moduleId)
              const done = isExerciseDone(ex.id)
              return (
                <li key={ex.id}>
                  <Link to={`/exercises/${ex.id}`} className="card card-hover flex h-full flex-col p-4">
                    <div className="flex items-start gap-2">
                      <span
                        className={[
                          'mt-0.5 shrink-0',
                          done ? 'text-emerald-600 dark:text-emerald-400' : 'text-ink-300 dark:text-ink-600',
                        ].join(' ')}
                      >
                        <Icon name={done ? 'check-circle' : 'circle'} size={17} />
                      </span>
                      <h2 className="flex-1 text-pretty font-medium leading-snug text-ink-900 dark:text-ink-50">
                        {L(ex.title)}
                      </h2>
                    </div>

                    {module && (
                      <p className="mt-2 pl-6 text-xs text-ink-500 dark:text-ink-400">
                        {moduleLabel(module, lang)} · {L(module.title)}
                      </p>
                    )}

                    <div className="mt-auto flex flex-wrap items-center gap-2 pl-6 pt-3">
                      <span
                        className={[
                          'chip',
                          ex.kind === 'solved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
                        ].join(' ')}
                      >
                        {ex.kind === 'solved' ? t('ex.solved') : t('ex.proposed')}
                      </span>
                      <span className={`chip ${difficultyChip[ex.difficulty]}`}>
                        {t(difficultyKey[ex.difficulty])}
                      </span>
                      {ex.minutes && (
                        <span className="flex items-center gap-1 text-xs text-ink-400 dark:text-ink-500">
                          <Icon name="clock" size={12} />
                          {ex.minutes} {t('learn.minutes')}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </>
  )
}
