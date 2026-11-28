import type { ReactNode } from 'react'

/** Consistent title block for every top-level section. */
export default function PageHeader({
  kicker,
  title,
  subtitle,
  children,
}: {
  kicker?: string
  title: string
  subtitle?: string
  children?: ReactNode
}) {
  return (
    <div className="border-b border-ink-200 bg-ink-50/50 dark:border-ink-800 dark:bg-ink-900/30">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {kicker && (
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
            {kicker}
          </p>
        )}
        <h1 className="mt-2 text-balance text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-50 sm:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-pretty text-ink-600 dark:text-ink-400">{subtitle}</p>
        )}
        {children}
      </div>
    </div>
  )
}
