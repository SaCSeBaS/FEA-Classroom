/**
 * Shared vocabulary for the lab compute modules.
 *
 * Every module in `compute/` is pure TypeScript: no React, no DOM, no I/O. It
 * takes plain numbers in the course's consistent N–mm–MPa system and returns
 * numbers plus a list of issues. That keeps the physics testable in Node
 * (`npm run check:labs`) and keeps the UI free of engineering logic.
 *
 * Issue texts are bilingual data (`Localized`), written in the course voice.
 * The labs never say a design is "safe": they report quantities and checks.
 */
import type { Localized } from '@/content/types'

export type IssueLevel = 'error' | 'warning' | 'info'

export interface Issue {
  level: IssueLevel
  /** Stable machine code - the tests assert on these, not on the prose. */
  code: string
  /** Input the issue refers to, so the field can show it inline. */
  field?: string
  /** Inline syntax allowed ($math$, **bold**). */
  text: Localized
}

export type Outcome<R> =
  | { ok: true; result: R; issues: Issue[] }
  | { ok: false; issues: Issue[] }

export function hasErrors(issues: Issue[]): boolean {
  return issues.some((i) => i.level === 'error')
}

/** Wraps a compute body: input validation first, then the result. */
export function outcome<R>(issues: Issue[], compute: () => R): Outcome<R> {
  if (hasErrors(issues)) return { ok: false, issues }
  return { ok: true, result: compute(), issues }
}

// ---------------------------------------------------------------------------
// Validators - each pushes an `error` issue and returns false when it fails.
// ---------------------------------------------------------------------------

/** A short display name for an input, e.g. `$E$`. */
export type FieldName = string

export function isNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v)
}

export function requireFinite(issues: Issue[], field: string, name: FieldName, v: number): boolean {
  if (isNum(v)) return true
  issues.push({
    level: 'error',
    code: 'not-a-number',
    field,
    text: {
      es: `${name}: escribe un número válido.`,
      en: `${name}: enter a valid number.`,
    },
  })
  return false
}

export function requirePositive(issues: Issue[], field: string, name: FieldName, v: number): boolean {
  if (!requireFinite(issues, field, name, v)) return false
  if (v > 0) return true
  issues.push({
    level: 'error',
    code: 'not-positive',
    field,
    text: {
      es: `${name} debe ser mayor que cero.`,
      en: `${name} must be greater than zero.`,
    },
  })
  return false
}

export function requireNonNegative(issues: Issue[], field: string, name: FieldName, v: number): boolean {
  if (!requireFinite(issues, field, name, v)) return false
  if (v >= 0) return true
  issues.push({
    level: 'error',
    code: 'negative',
    field,
    text: { es: `${name} no puede ser negativo.`, en: `${name} cannot be negative.` },
  })
  return false
}

export function requireRange(
  issues: Issue[],
  field: string,
  name: FieldName,
  v: number,
  min: number,
  max: number,
): boolean {
  if (!requireFinite(issues, field, name, v)) return false
  if (v >= min && v <= max) return true
  issues.push({
    level: 'error',
    code: 'out-of-range',
    field,
    text: {
      es: `${name} debe estar entre ${min} y ${max}.`,
      en: `${name} must be between ${min} and ${max}.`,
    },
  })
  return false
}

export function requireInteger(
  issues: Issue[],
  field: string,
  name: FieldName,
  v: number,
  min: number,
  max: number,
): boolean {
  if (!requireRange(issues, field, name, v, min, max)) return false
  if (Number.isInteger(v)) return true
  issues.push({
    level: 'error',
    code: 'not-integer',
    field,
    text: { es: `${name} debe ser un número entero.`, en: `${name} must be a whole number.` },
  })
  return false
}

/** Plain number formatting for messages (no locale grouping). */
export function num(v: number, sig = 3): string {
  if (!Number.isFinite(v)) return String(v)
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a >= 1e-3 && a < 1e6) return String(Number(v.toPrecision(sig)))
  return v.toExponential(sig - 1)
}
