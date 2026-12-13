import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import { useI18n, langLabel } from '@/features/i18n'
import { useTheme, type ThemePref } from '@/features/theme'
import { useProgress } from '@/features/progress'
import { readOwnKey, writeOwnKey } from '@/features/tutor/api'
import { useTutor } from '@/features/tutor/TutorProvider'
import { useTutorHistory } from '@/features/tutor/history'
import { useInstall } from '@/features/install'
import {
  allLessons,
  courseLessons,
  exercises,
  getModule,
  moduleLabel,
  quizzes,
  totalCourseLessons,
} from '@/content'
import type { Lang } from '@/content/types'
import { useQuizResults } from '@/features/quiz/results'
import { clearMilestone, useMilestone } from '@/features/quiz/milestone'
import { formatDate, formatScore } from '@/features/quiz/format'

export default function SettingsPage() {
  const { t, lang, setLang } = useI18n()

  return (
    <>
      <PageHeader title={t('set.title')} />

      <div className="mx-auto max-w-2xl space-y-5 px-4 py-8 sm:px-6 lg:px-8">
        {/* ----------------------------------------------------- language */}
        <Section title={t('set.language')} description={t('set.languageDesc')} icon="languages">
          <div className="flex gap-2">
            {(['es', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={l === lang}
                className={[
                  'flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors',
                  l === lang
                    ? 'border-accent-500 bg-accent-50 text-accent-800 dark:bg-accent-950/50 dark:text-accent-300'
                    : 'border-ink-300 text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800',
                ].join(' ')}
              >
                {langLabel[l]}
              </button>
            ))}
          </div>
        </Section>

        <ThemeSection />
        <ApiKeySection />
        <InstallSection />
        <ProgressSection />
        <QuizResultsSection />
        <MilestoneSection />
        <TutorHistorySection />
      </div>
    </>
  )
}

// ---------------------------------------------------------------------------

function Section({
  title,
  description,
  icon,
  children,
}: {
  title: string
  description?: string
  icon: 'languages' | 'sun' | 'key' | 'download' | 'target' | 'clipboard-check' | 'list' | 'sparkles'
  children: ReactNode
}) {
  return (
    <section className="card p-5">
      <h2 className="flex items-center gap-2 font-semibold">
        <Icon name={icon} size={18} className="text-accent-600 dark:text-accent-400" />
        {title}
      </h2>
      {description && (
        <p className="mt-1.5 text-sm text-ink-600 dark:text-ink-400">{description}</p>
      )}
      <div className="mt-4">{children}</div>
    </section>
  )
}

function ThemeSection() {
  const { t } = useI18n()
  const { pref, setPref } = useTheme()

  const options: { value: ThemePref; label: string; icon: 'sun' | 'moon' | 'monitor' }[] = [
    { value: 'light', label: t('set.themeLight'), icon: 'sun' },
    { value: 'dark', label: t('set.themeDark'), icon: 'moon' },
    { value: 'system', label: t('set.themeSystem'), icon: 'monitor' },
  ]

  return (
    <Section title={t('set.theme')} icon="sun">
      <div className="flex gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => setPref(o.value)}
            aria-pressed={pref === o.value}
            className={[
              'flex flex-1 flex-col items-center gap-1.5 rounded-lg border px-3 py-3 text-xs font-medium transition-colors',
              pref === o.value
                ? 'border-accent-500 bg-accent-50 text-accent-800 dark:bg-accent-950/50 dark:text-accent-300'
                : 'border-ink-300 text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800',
            ].join(' ')}
          >
            <Icon name={o.icon} size={18} />
            {o.label}
          </button>
        ))}
      </div>
    </Section>
  )
}

function ApiKeySection() {
  const { t } = useI18n()
  const [value, setValue] = useState(() => readOwnKey() ?? '')
  const [saved, setSaved] = useState(() => Boolean(readOwnKey()))

  const save = () => {
    writeOwnKey(value.trim() || null)
    setSaved(Boolean(value.trim()))
  }

  const remove = () => {
    writeOwnKey(null)
    setValue('')
    setSaved(false)
  }

  return (
    <Section title={t('set.apiKey')} description={t('set.apiKeyDesc')} icon="key">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t('set.apiKeyPlaceholder')}
          aria-label={t('set.apiKey')}
          className="input flex-1 font-mono"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="button" onClick={save} className="btn-primary shrink-0">
          {t('action.save')}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {saved && (
          <>
            <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
              <Icon name="check-circle" size={15} />
              {t('set.apiKeySaved')}
            </span>
            <button type="button" onClick={remove} className="btn-ghost px-2 py-1 text-xs">
              <Icon name="trash" size={13} />
              {t('set.apiKeyRemove')}
            </button>
          </>
        )}
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-1.5 text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
        >
          {t('set.apiKeyGet')}
          <Icon name="external" size={13} />
        </a>
      </div>
    </Section>
  )
}

function InstallSection() {
  const { t, lang } = useI18n()
  const { canInstall, install, installed, isIos } = useInstall()

  return (
    <Section title={t('set.install')} description={t('set.installDesc')} icon="download">
      {installed ? (
        <p className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
          <Icon name="check-circle" size={16} />
          {t('set.installed')}
        </p>
      ) : isIos ? (
        <p className="rounded-lg border border-ink-200 bg-ink-50 p-3 text-sm text-ink-700 dark:border-ink-700 dark:bg-ink-800/60 dark:text-ink-300">
          {t('set.installIos')}
        </p>
      ) : canInstall ? (
        <button
          type="button"
          onClick={() => void install()}
          className="btn-primary w-full py-2.5 sm:w-auto"
        >
          <Icon name="download" size={16} />
          {t('action.install')}
        </button>
      ) : (
        // A disabled button with no explanation reads as a broken app. The
        // browser decides when installation is offered, so say so.
        <p className="rounded-lg border border-ink-200 bg-ink-50 p-3 text-sm text-ink-700 dark:border-ink-700 dark:bg-ink-800/60 dark:text-ink-300">
          {lang === 'es'
            ? 'Tu navegador aún no ofrece la instalación. En Chrome puedes instalarla desde el menú ⋮ → «Añadir a pantalla principal». Requiere una conexión https.'
            : 'Your browser isn’t offering installation yet. In Chrome you can install from the ⋮ menu → “Add to Home screen”. An https connection is required.'}
        </p>
      )}
    </Section>
  )
}

function ProgressSection() {
  const { t } = useI18n()
  const { isLessonDone, doneExerciseCount, reset } = useProgress()
  const courseDone = courseLessons.filter((f) => isLessonDone(f.module.id, f.lesson.id)).length
  const reference = allLessons.filter((f) => f.module.track === 'reference')
  const referenceDone = reference.filter((f) => isLessonDone(f.module.id, f.lesson.id)).length

  return (
    <Section title={t('set.progress')} description={t('set.progressDesc')} icon="target">
      <p className="text-sm text-ink-700 dark:text-ink-300">
        {t('quiz.set.courseLessons', { done: courseDone, total: totalCourseLessons })}
        {' · '}
        {t('home.exercisesDone', { done: doneExerciseCount, total: exercises.length })}
      </p>
      {reference.length > 0 && (
        <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">
          {t('quiz.set.referenceLessons', { done: referenceDone, total: reference.length })}
        </p>
      )}

      <ConfirmReset
        className="mt-4"
        label={t('set.resetProgress')}
        confirm={t('set.resetConfirm')}
        onReset={reset}
      />
    </Section>
  )
}

function QuizResultsSection() {
  const { t, L, lang } = useI18n()
  const { data, statusFor, clearAll } = useQuizResults()
  const saved = quizzes.filter((q) => data.quizzes[q.id])
  const hasAnything = Object.keys(data.quizzes).length > 0

  return (
    <Section title={t('quiz.set.quizTitle')} description={t('quiz.set.quizDesc')} icon="clipboard-check">
      {saved.length === 0 ? (
        <p className="text-sm text-ink-600 dark:text-ink-400">{t('quiz.set.noResults')}</p>
      ) : (
        <ul className="divide-y divide-ink-200 text-sm dark:divide-ink-800">
          {saved.map((q) => {
            const status = statusFor(q)
            const module = getModule(q.moduleId)
            return (
              <li key={q.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2">
                <Link to={`/evaluation#${q.moduleId}`} className="link min-w-0">
                  {module ? `${moduleLabel(module, lang)} · ` : ''}
                  {L(q.title)}
                </Link>
                <span className="text-xs tabular-nums text-ink-600 dark:text-ink-400">
                  {status.last ? (
                    <>
                      {t('quiz.last')} {formatScore(status.last)}
                      {status.best && ` · ${t('quiz.best')} ${formatScore(status.best)}`}
                      {` · ${formatDate(status.last.at, lang)}`}
                    </>
                  ) : (
                    t('quiz.eval.inProgress', { answered: status.answered, total: status.total })
                  )}
                </span>
              </li>
            )
          })}
        </ul>
      )}

      {hasAnything && (
        <ConfirmReset
          className="mt-4"
          label={t('quiz.set.resetQuizzes')}
          confirm={t('quiz.set.resetQuizzesConfirm')}
          onReset={clearAll}
        />
      )}
    </Section>
  )
}

function MilestoneSection() {
  const { t } = useI18n()
  const m = useMilestone()
  const hasAnything = m.data.checked.length > 0 || Object.keys(m.data.rubric).length > 0

  return (
    <Section title={t('quiz.set.milestoneTitle')} description={t('quiz.set.milestoneDesc')} icon="list">
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-ink-700 dark:text-ink-300">
        <span>
          {t('quiz.set.milestoneSummary', {
            done: m.done,
            total: m.total,
            score: Math.round(m.rubricTotal * 10) / 10,
          })}
        </span>
        <Link to="/evaluation#milestone" className="link text-xs">
          {t('quiz.set.open')}
        </Link>
      </p>

      {hasAnything && (
        <ConfirmReset
          className="mt-4"
          label={t('quiz.set.resetMilestone')}
          confirm={t('quiz.set.resetMilestoneConfirm')}
          onReset={clearMilestone}
        />
      )}
    </Section>
  )
}

function TutorHistorySection() {
  const { t } = useI18n()
  const { chats } = useTutorHistory()
  const { clearHistory } = useTutor()

  return (
    <Section title={t('tutor.set.title')} description={t('tutor.set.desc')} icon="sparkles">
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-ink-700 dark:text-ink-300">
        <span>{t('tutor.set.count', { n: chats.length })}</span>
        <Link to="/tutor" className="link text-xs">
          {t('tutor.openPanel')}
        </Link>
      </p>

      {chats.length > 0 && (
        <ConfirmReset
          className="mt-4"
          label={t('tutor.set.reset')}
          confirm={t('tutor.set.resetConfirm')}
          onReset={clearHistory}
        />
      )}
    </Section>
  )
}

/** A destructive button that asks once before acting. */
function ConfirmReset({
  label,
  confirm,
  onReset,
  className = '',
}: {
  label: string
  confirm: string
  onReset: () => void
  className?: string
}) {
  const { t } = useI18n()
  const [confirming, setConfirming] = useState(false)

  return (
    <div className={className}>
      {confirming ? (
        <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 dark:border-rose-800 dark:bg-rose-950/30">
          <p className="text-sm text-ink-700 dark:text-ink-300">{confirm}</p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                onReset()
                setConfirming(false)
              }}
              className="btn bg-rose-600 px-3 py-1.5 text-white hover:bg-rose-700"
            >
              {t('action.reset')}
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="btn-ghost px-3 py-1.5">
              {t('action.dismiss')}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="btn-secondary text-rose-700 dark:text-rose-400"
        >
          <Icon name="trash" size={15} />
          {label}
        </button>
      )}
    </div>
  )
}
