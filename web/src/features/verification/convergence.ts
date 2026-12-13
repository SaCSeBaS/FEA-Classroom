/**
 * Pure logic behind the convergence calculator: parsing, error vs. reference,
 * change between successive refinements and the teaching-tolerance verdict.
 * Kept free of React and the DOM so it is trivially testable and SSR-safe.
 */

export interface ConvInputRow {
  /** Element size or element count, as typed. */
  x: string
  /** Quantity of interest, as typed. */
  q: string
}

export interface ConvRow {
  index: number
  x: number
  q: number
  /** Relative error vs. reference in %, when the reference is usable as a scale. */
  errorPct: number | null
  /** |q − q_ref|, in the quantity's units, when a reference is given. */
  absDiff: number | null
  /** Change vs. the previous refinement in % (|q_i − q_{i−1}| / |q_i|). */
  changePct: number | null
  /** |q_i − q_{i−1}|, in the quantity's units. */
  changeAbs: number | null
}

export type RefMode = 'none' | 'relative' | 'absolute'

export interface ConvAnalysis {
  rows: ConvRow[]
  /** Rows that were typed but could not be parsed (1-based). */
  invalid: number[]
  reference: number | null
  refMode: RefMode
  /** Change between the last two refinements, in %. */
  lastChangePct: number | null
  /** true / false once two valid rows exist; null before. */
  toleranceMet: boolean | null
  /** Number of successive changes that shrink (a sign of monotone convergence). */
  shrinkingChanges: number
}

/**
 * Parses a number typed by a student. Accepts a comma as the decimal separator
 * (common in Spanish) when there is no dot, and ignores spaces used as
 * thousands separators ("18 500").
 */
export function parseNumber(raw: string): number | null {
  let s = raw.trim().replace(/[\s  ]/g, '')
  if (s === '') return null
  if (!s.includes('.') && (s.match(/,/g) ?? []).length === 1) s = s.replace(',', '.')
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

/**
 * A reference is "near zero" when it is tiny compared with the quantities
 * being compared: a relative error would then explode and mean nothing.
 */
export function isNearZero(ref: number, scale: number): boolean {
  return Math.abs(ref) <= 1e-12 || Math.abs(ref) < 1e-3 * scale
}

export function analyseConvergence(input: ConvInputRow[], refRaw: string, tolerancePct: number): ConvAnalysis {
  const invalid: number[] = []
  const parsed: { x: number; q: number }[] = []

  input.forEach((r, i) => {
    const blank = r.x.trim() === '' && r.q.trim() === ''
    if (blank) return
    const x = parseNumber(r.x)
    const q = parseNumber(r.q)
    if (x === null || q === null) invalid.push(i + 1)
    else parsed.push({ x, q })
  })

  const reference = parseNumber(refRaw)
  const scale = parsed.reduce((m, r) => Math.max(m, Math.abs(r.q)), 0)
  const refMode: RefMode =
    reference === null ? 'none' : isNearZero(reference, scale) ? 'absolute' : 'relative'

  const rows: ConvRow[] = parsed.map((r, i) => {
    const prev = i > 0 ? parsed[i - 1] : null
    const changeAbs = prev ? Math.abs(r.q - prev.q) : null
    const changePct =
      prev && changeAbs !== null && !isNearZero(r.q, scale) ? (100 * changeAbs) / Math.abs(r.q) : null
    return {
      index: i + 1,
      x: r.x,
      q: r.q,
      absDiff: reference === null ? null : Math.abs(r.q - reference),
      errorPct:
        reference === null || refMode !== 'relative'
          ? null
          : (100 * Math.abs(r.q - reference)) / Math.abs(reference),
      changeAbs,
      changePct,
    }
  })

  const last = rows.length >= 2 ? rows[rows.length - 1] : null
  const lastChangePct = last?.changePct ?? null

  let shrinkingChanges = 0
  for (let i = 2; i < rows.length; i++) {
    const a = rows[i - 1].changeAbs
    const b = rows[i].changeAbs
    if (a !== null && b !== null && b < a) shrinkingChanges++
  }

  return {
    rows,
    invalid,
    reference,
    refMode,
    lastChangePct,
    toleranceMet: lastChangePct === null ? null : lastChangePct <= tolerancePct,
    shrinkingChanges,
  }
}

/** CSV with a header row; `sep` lets Spanish spreadsheets get `;`. */
export function toCsv(a: ConvAnalysis, headers: string[], sep = ','): string {
  const fmt = (n: number | null) => (n === null ? '' : String(Number(n.toPrecision(8))))
  const quote = (s: string) => (/[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s)
  const lines = [headers.map(quote).join(sep)]
  for (const r of a.rows) {
    lines.push(
      [r.index, r.x, r.q, a.reference, r.absDiff, r.errorPct, r.changeAbs, r.changePct]
        .map((v) => (typeof v === 'number' || v === null ? fmt(v) : String(v)))
        .join(sep),
    )
  }
  return lines.join('\n') + '\n'
}
