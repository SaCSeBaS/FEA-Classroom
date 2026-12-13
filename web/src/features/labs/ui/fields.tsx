import { useId, type ReactNode } from 'react'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import { InlineMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import type { Issue } from '../compute/common'
import { parseInput } from './useLabInputs'

/** The first error issue that refers to `field`, as display text. */
export function fieldError(issues: Issue[], field: string, lang: 'es' | 'en'): string | undefined {
  const i = issues.find((x) => x.level === 'error' && x.field === field)
  return i ? i.text[lang] : undefined
}

export interface NumberFieldProps {
  label: string
  /** KaTeX symbol shown next to the label. */
  sym?: string
  unit?: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  /** Optional slider; the text box remains the precise control. */
  slider?: { min: number; max: number; step: number }
  /** Replaces the unit text (e.g. a unit selector). */
  unitSlot?: ReactNode
}

export function NumberField({ label, sym, unit, value, onChange, error, hint, slider, unitSlot }: NumberFieldProps) {
  const { t } = useI18n()
  const id = useId()
  const errId = `${id}-err`
  const hintId = `${id}-hint`
  const parsed = parseInput(value)
  const sliderValue = slider
    ? Math.min(slider.max, Math.max(slider.min, Number.isFinite(parsed) ? parsed : slider.min))
    : 0
  const described = [error ? errId : '', hint ? hintId : ''].filter(Boolean).join(' ') || undefined
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="flex flex-wrap items-baseline gap-x-1.5 text-sm font-medium text-ink-800 dark:text-ink-200">
        <span>{label}</span>
        {sym && (
          <span className="text-ink-600 dark:text-ink-400">
            <InlineMath tex={sym} />
          </span>
        )}
        {unit && !unitSlot && <span className="text-xs font-normal text-ink-500 dark:text-ink-400">({unit})</span>}
      </label>
      <div className="mt-1 flex items-center gap-2">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          className={`input font-mono tabular-nums ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-500' : ''}`}
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={described}
          onChange={(e) => onChange(e.target.value)}
        />
        {unitSlot}
      </div>
      {slider && (
        <input
          type="range"
          className="mt-2 w-full accent-accent-600 dark:accent-accent-400"
          min={slider.min}
          max={slider.max}
          step={slider.step}
          value={sliderValue}
          aria-label={t('labs.slider', { label })}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {hint && (
        <p id={hintId} className="mt-1 text-xs text-ink-500 dark:text-ink-400">
          <InlineText text={hint} />
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1 flex items-start gap-1 text-xs font-medium text-red-700 dark:text-red-400">
          <Icon name="alert" size={14} className="mt-px shrink-0" aria-hidden="true" />
          <span>
            <span className="sr-only">{t('labs.error')}: </span>
            <InlineText text={error} />
          </span>
        </p>
      )}
    </div>
  )
}

export interface ChoiceOption<V extends string> {
  value: V
  label: string
  /** Optional secondary text under the label. */
  detail?: string
}

/**
 * A segmented radio group built from native radio inputs, so arrow keys,
 * Tab and screen readers all work without extra code.
 */
export function Choice<V extends string>({
  legend,
  value,
  options,
  onChange,
  compact,
}: {
  legend: string
  value: V
  options: ChoiceOption<V>[]
  onChange: (v: V) => void
  compact?: boolean
}) {
  const name = useId()
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-medium text-ink-800 dark:text-ink-200">{legend}</legend>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {options.map((o) => {
          const checked = o.value === value
          return (
            <label
              key={o.value}
              className={[
                'relative cursor-pointer rounded-lg border text-sm transition-colors focus-within:ring-2 focus-within:ring-accent-500 focus-within:ring-offset-1 dark:focus-within:ring-offset-ink-900',
                compact ? 'px-2.5 py-1' : 'px-3 py-1.5',
                checked
                  ? 'border-accent-600 bg-accent-50 font-semibold text-accent-900 dark:border-accent-400 dark:bg-accent-950/50 dark:text-accent-200'
                  : 'border-ink-300 bg-white text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:bg-ink-800',
              ].join(' ')}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              <span className="flex items-center gap-1.5">
                {/* The check mark makes the selection visible without relying on colour. */}
                {checked && <Icon name="check" size={14} aria-hidden="true" />}
                {o.label}
              </span>
              {o.detail && <span className="block text-xs font-normal text-ink-500 dark:text-ink-400">{o.detail}</span>}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** A plain labelled <select>, for long option lists. */
export function SelectField<V extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: V
  options: ChoiceOption<V>[]
  onChange: (v: V) => void
}) {
  const id = useId()
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-sm font-medium text-ink-800 dark:text-ink-200">
        {label}
      </label>
      <select id={id} className="select mt-1" value={value} onChange={(e) => onChange(e.target.value as V)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}
