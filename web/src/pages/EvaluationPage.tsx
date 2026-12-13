import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon, { type IconName } from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import PageHeader from '@/components/ui/PageHeader'
import { courseModules, moduleLabel, quizzes, quizzesForModule } from '@/content'
import type { Module } from '@/content/types'
import { useI18n } from '@/features/i18n'
import { QuizView } from '@/features/quiz/QuizBlock'
import MilestoneChecklist from '@/features/quiz/MilestoneChecklist'
import RubricCalculator from '@/features/quiz/RubricCalculator'
import { projectParts } from '@/features/quiz/evaluationContent'
import { useQuizResults, type QuizStatus } from '@/features/quiz/results'
import { formatScore } from '@/features/quiz/format'

/**
 * Assessment (report §13): module self-assessments, the end-of-course
 * milestone checklist, the project rubric with a self-assessment calculator
 * and the optional two-part project. Everything is saved in this browser only
 * (§14: no compulsory account). `/evaluation#<moduleId>` opens that module's
 * quiz.
 */

const SECTIONS = [
  { id: 'self-assessment', key: 'quiz.eval.modulesTitle', icon: 'clipboard-check' },
  { id: 'milestone', key: 'quiz.milestone.title', icon: 'target' },
  { id: 'rubric', key: 'quiz.rubric.title', icon: 'list' },
  { id: 'project', key: 'quiz.project.title', icon: 'flask' },
] as const

/**
 * Printing keeps only the milestone checklist and the rubric: the app chrome
 * lives outside this page, so it is hidden here rather than in the shell, and
 * dark-theme colours are forced to black on white.
 */
const PRINT_CSS = `@media print {
  #root > div > :not(main) { display: none !important; }
  .eval-print, .eval-print * { color: #000 !important; background: transparent !important; box-shadow: none !important; }
  .eval-print .card { border-color: #9ca3af !important; }
}`

export default function EvaluationPage() {
  const { t } = useI18n()
  const { hash } = useLocation()
  const hashId = decodeURIComponent(hash.replace(/^#/, ''))

  const [open, setOpen] = useState<Set<string>>(
    () => new Set(courseModules.some((m) => m.id === hashId) ? [hashId] : []),
  )

  // The page is lazy-loaded, so the browser's own jump to the anchor happens
  // before the target exists: open the module's quiz and scroll ourselves.
  useEffect(() => {
    if (!hashId) return
    if (courseModules.some((m) => m.id === hashId)) {
      setOpen((prev) => (prev.has(hashId) ? prev : new Set(prev).add(hashId)))
    }
    const frame = requestAnimationFrame(() => document.getElementById(hashId)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hashId])

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <>
      <style>{PRINT_CSS}</style>

      <div className="print:hidden">
        <PageHeader kicker={t('quiz.kicker')} title={t('nav.evaluation')} subtitle={t('quiz.eval.subtitle')}>
          <p className="mt-4 flex max-w-2xl items-start gap-2 text-sm text-ink-600 dark:text-ink-400">
            <Icon name="info" size={16} className="mt-0.5 shrink-0" />
            {t('quiz.eval.storage')}
          </p>
          <nav aria-label={t('quiz.eval.toc')} className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink-300 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 transition-colors hover:border-accent-400 hover:text-accent-800 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-600 dark:hover:text-accent-300"
                  >
                    <Icon name={s.icon} size={15} />
                    {t(s.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </PageHeader>
      </div>

      <div className="eval-print mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-6 lg:px-8 print:space-y-6 print:py-0">
        <PrintHeader />

        <Section id="self-assessment" icon="clipboard-check" title={t('quiz.eval.modulesTitle')} className="print:hidden">
          <ModuleAssessments open={open} onToggle={toggle} />
        </Section>

        <Section id="milestone" icon="target" title={t('quiz.milestone.title')}>
          <MilestoneChecklist />
        </Section>

        <Section id="rubric" icon="list" title={t('quiz.rubric.title')}>
          <RubricCalculator />
        </Section>

        <Section id="project" icon="flask" title={t('quiz.project.title')} className="print:hidden">
          <Project />
        </Section>
      </div>
    </>
  )
}

// ---------------------------------------------------------------------------

function Section({
  id,
  icon,
  title,
  className = '',
  children,
}: {
  id: string
  icon: IconName
  title: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-20 ${className}`}>
      <h2
        id={`${id}-title`}
        className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-2xl"
      >
        <Icon name={icon} size={22} className="shrink-0 text-accent-600 dark:text-accent-400 print:hidden" />
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** Name / date lines that only appear on paper. */
function PrintHeader() {
  const { t } = useI18n()
  return (
    <div className="hidden print:block">
      <p className="text-xs">{t('quiz.milestone.printedFrom')}</p>
      <div className="mt-4 flex gap-8 text-sm">
        <p className="flex-1 border-b border-black pb-1">{t('quiz.milestone.printName')}:</p>
        <p className="w-48 border-b border-black pb-1">{t('quiz.milestone.printDate')}:</p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Module self-assessments
// ---------------------------------------------------------------------------

function ModuleAssessments({ open, onToggle }: { open: Set<string>; onToggle: (id: string) => void }) {
  const { t } = useI18n()
  const { statusFor } = useQuizResults()
  const completed = quizzes.filter((q) => statusFor(q).completedAt).length

  return (
    <>
      <p className="max-w-prose text-pretty leading-relaxed text-ink-700 dark:text-ink-300">
        {t('quiz.eval.modulesIntro')}
      </p>
      {quizzes.length > 0 && (
        <p className="mt-3 text-sm font-medium text-ink-700 dark:text-ink-300">
          {t('quiz.eval.summary', { done: completed, total: quizzes.length })}
        </p>
      )}
      <ol className="mt-5 space-y-3">
        {courseModules.map((m) => (
          <li key={m.id}>
            <ModuleEntry module={m} open={open.has(m.id)} onToggle={() => onToggle(m.id)} />
          </li>
        ))}
      </ol>
    </>
  )
}

function ModuleEntry({ module: m, open, onToggle }: { module: Module; open: boolean; onToggle: () => void }) {
  const { t, L, lang } = useI18n()
  const { statusFor } = useQuizResults()
  const moduleQuizzes = quizzesForModule(m.id).filter((q) => q.questions.length > 0)
  const panelId = `${m.id}-quiz`
  const titleId = `${m.id}-title`

  return (
    <article id={m.id} aria-labelledby={titleId} className="card scroll-mt-20 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-950/50 dark:text-accent-400">
          <Icon name={m.icon} size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
            {moduleLabel(m, lang)}
          </p>
          <h3 id={titleId} className="mt-0.5 text-pretty font-semibold text-ink-900 dark:text-ink-50">
            {L(m.title)}
          </h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {moduleQuizzes.length === 0 ? (
              <li>
                <StatusChip icon="clock" tone="muted">
                  {t('quiz.eval.inPreparation')}
                </StatusChip>
              </li>
            ) : (
              moduleQuizzes.map((q) => (
                <li key={q.id}>
                  <QuizStatusChip status={statusFor(q)} label={moduleQuizzes.length > 1 ? L(q.title) : undefined} />
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {moduleQuizzes.length > 0 ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={panelId}
            className="btn-secondary px-3 py-1.5"
          >
            <Icon
              name="chevron-down"
              size={16}
              className={`transition-transform ${open ? 'rotate-180' : ''}`}
            />
            {open ? t('quiz.eval.close') : t('quiz.eval.open')}
          </button>
        ) : (
          <p className="text-sm text-ink-500 dark:text-ink-400">{t('quiz.eval.inPreparationDesc')}</p>
        )}
        <Link
          to={`/learn/${m.id}`}
          className="btn-ghost px-3 py-1.5"
          aria-label={`${t('quiz.eval.goToModule')}: ${moduleLabel(m, lang)}`}
        >
          {t('quiz.eval.goToModule')}
          <Icon name="arrow-right" size={15} />
        </Link>
      </div>

      {moduleQuizzes.length > 0 && (
        <div id={panelId} hidden={!open}>
          {open && moduleQuizzes.map((q) => <QuizView key={q.id} quiz={q} headingLevel={4} />)}
        </div>
      )}
    </article>
  )
}

function QuizStatusChip({ status, label }: { status: QuizStatus; label?: string }) {
  const { t } = useI18n()
  const prefix = label ? `${label}: ` : ''
  if (status.last) {
    return (
      <StatusChip icon="check-circle" tone="done">
        {prefix}
        {t('quiz.eval.scoreChip', {
          last: formatScore(status.last),
          best: formatScore(status.best ?? status.last),
        })}
      </StatusChip>
    )
  }
  if (status.answered > 0) {
    return (
      <StatusChip icon="clock" tone="progress">
        {prefix}
        {t('quiz.eval.inProgress', { answered: status.answered, total: status.total })}
      </StatusChip>
    )
  }
  return (
    <StatusChip icon="circle" tone="muted">
      {prefix}
      {t('quiz.eval.notStarted')}
    </StatusChip>
  )
}

const chipTone = {
  muted: 'bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300',
  progress: 'bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200',
  done: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200',
} as const

function StatusChip({
  icon,
  tone,
  children,
}: {
  icon: IconName
  tone: keyof typeof chipTone
  children: ReactNode
}) {
  return (
    <span className={`chip ${chipTone[tone]}`}>
      <Icon name={icon} size={13} />
      {children}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Optional project
// ---------------------------------------------------------------------------

function Project() {
  const { t, L } = useI18n()
  return (
    <>
      <p className="max-w-prose text-pretty leading-relaxed text-ink-700 dark:text-ink-300">
        {t('quiz.project.intro')}
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {projectParts.map((part) => (
          <div key={part.id} className="card p-4">
            <h3 className="font-semibold text-ink-900 dark:text-ink-50">{L(part.title)}</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-700 marker:text-ink-400 dark:text-ink-300">
              {part.items.map((item, i) => (
                <li key={i}>
                  <InlineText text={L(item)} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link to="/verification" className="link mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
        <Icon name="shield-check" size={16} />
        {t('quiz.project.verification')}
        <Icon name="arrow-right" size={14} />
      </Link>
    </>
  )
}
