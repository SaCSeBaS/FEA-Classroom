export default function ProgressBar({
  value,
  max,
  className = '',
  label,
}: {
  value: number
  max: number
  className?: string
  label?: string
}) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <div
      className={`h-1.5 w-full overflow-hidden rounded-full bg-ink-200 dark:bg-ink-800 ${className}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
    >
      <div
        className="h-full rounded-full bg-accent-500 transition-[width] duration-500 dark:bg-accent-400"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
