import { useId, useMemo, useState } from 'react'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { exampleConvergence } from '@/content/verification'
import { analyseConvergence, toCsv, type ConvAnalysis, type ConvInputRow } from './convergence'

const MIN_ROWS = 2
const MAX_ROWS = 6

type XKind = 'size' | 'count'

const emptyRows = (): ConvInputRow[] => [
  { x: '', q: '' },
  { x: '', q: '' },
  { x: '', q: '' },
]

/** Compact, locale-aware number formatting with meaningful digits. */
function useFmt() {
  const { lang } = useI18n()
  return (n: number | null, digits = 4) => {
    if (n === null || !Number.isFinite(n)) return '—'
    const v = Number(n.toPrecision(digits))
    return v.toLocaleString(lang === 'es' ? 'es-PE' : 'en-US', { maximumFractionDigits: 10 })
  }
}

export default function ConvergenceCalculator() {
  const { t } = useI18n()
  const fmt = useFmt()
  const uid = useId()

  const [xKind, setXKind] = useState<XKind>('size')
  const [rows, setRows] = useState<ConvInputRow[]>(emptyRows)
  const [reference, setReference] = useState('')
  const [unit, setUnit] = useState('')
  const [tolerance, setTolerance] = useState('2')
  const [announce, setAnnounce] = useState('')

  const tol = Number(tolerance.replace(',', '.'))
  const tolValid = Number.isFinite(tol) && tol > 0
  const analysis = useMemo(
    () => analyseConvergence(rows, reference, tolValid ? tol : 2),
    [rows, reference, tol, tolValid],
  )

  const xLabel = t(xKind === 'size' ? 'verif.calc.x.size' : 'verif.calc.x.count')
  const u = unit.trim()

  const update = (i: number, key: keyof ConvInputRow, value: string) =>
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [key]: value } : r)))

  const loadExample = () => {
    setXKind('size')
    setRows(exampleConvergence.rows.map((r) => ({ x: String(r.h), q: String(r.q) })))
    setReference(String(exampleConvergence.reference))
    setUnit('mm')
    setTolerance('2')
    setAnnounce(t('verif.calc.exampleLoaded'))
  }

  const clear = () => {
    setRows(emptyRows())
    setReference('')
    setUnit('')
    setAnnounce('')
  }

  const exportCsv = () => {
    // Browser-only, and only on click: safe for SSR.
    const csv = toCsv(analysis, t('verif.calc.csvHeaders').split(','))
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'convergencia.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const valid = analysis.rows.length

  return (
    <div className="card p-4 sm:p-5">
      <p className="text-sm leading-6 text-ink-600 dark:text-ink-400">{t('verif.calc.intro')}</p>

      {/* settings */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor={`${uid}-xkind`} className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-400">
            {t('verif.calc.xKind')}
          </label>
          <select
            id={`${uid}-xkind`}
            className="select"
            value={xKind}
            onChange={(e) => setXKind(e.target.value as XKind)}
          >
            <option value="size">{t('verif.calc.x.size')}</option>
            <option value="count">{t('verif.calc.x.count')}</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-unit`} className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-400">
            {t('verif.calc.unit')}
          </label>
          <input
            id={`${uid}-unit`}
            className="input"
            value={unit}
            maxLength={12}
            placeholder={t('verif.calc.unitPlaceholder')}
            onChange={(e) => setUnit(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-ref`} className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-400">
            {t('verif.calc.reference')}
          </label>
          <input
            id={`${uid}-ref`}
            className="input tabular-nums"
            inputMode="decimal"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-tol`} className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-400">
            {t('verif.calc.tolerance')}
          </label>
          <input
            id={`${uid}-tol`}
            className="input tabular-nums"
            inputMode="decimal"
            value={tolerance}
            aria-invalid={!tolValid}
            onChange={(e) => setTolerance(e.target.value)}
          />
        </div>
      </div>

      {/* refinements */}
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-ink-900 dark:text-ink-100">
          {xLabel} · {t('verif.calc.q')}
          {u && ` (${u})`}
        </legend>
        <ol className="mt-2 space-y-2">
          {rows.map((r, i) => {
            const rowLabel = t('verif.calc.row', { n: i + 1 })
            return (
              <li key={i} className="grid grid-cols-[2rem_minmax(0,1fr)_minmax(0,1fr)_2.25rem] items-center gap-2">
                <span className="text-center text-sm font-medium tabular-nums text-ink-500 dark:text-ink-400" aria-hidden>
                  {i + 1}
                </span>
                <input
                  className="input tabular-nums"
                  inputMode="decimal"
                  value={r.x}
                  placeholder={xKind === 'size' ? 'h' : 'N'}
                  aria-label={`${xLabel}, ${rowLabel}`}
                  onChange={(e) => update(i, 'x', e.target.value)}
                />
                <input
                  className="input tabular-nums"
                  inputMode="decimal"
                  value={r.q}
                  placeholder="q"
                  aria-label={`${t('verif.calc.q')}, ${rowLabel}`}
                  onChange={(e) => update(i, 'q', e.target.value)}
                />
                <button
                  type="button"
                  className="btn-ghost h-9 w-9 p-0"
                  disabled={rows.length <= MIN_ROWS}
                  aria-label={t('verif.calc.removeRow', { n: i + 1 })}
                  onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}
                >
                  <Icon name="trash" size={15} />
                </button>
              </li>
            )
          })}
        </ol>
      </fieldset>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-secondary"
          disabled={rows.length >= MAX_ROWS}
          onClick={() => setRows((rs) => [...rs, { x: '', q: '' }])}
        >
          {t('verif.calc.addRow')}
        </button>
        <button type="button" className="btn-secondary" onClick={loadExample}>
          {t('verif.calc.loadExample')}
        </button>
        <button type="button" className="btn-ghost" onClick={clear}>
          {t('verif.calc.clear')}
        </button>
        <button type="button" className="btn-primary sm:ml-auto" disabled={valid === 0} onClick={exportCsv}>
          <Icon name="download" size={15} />
          {t('verif.calc.export')}
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      {/* results */}
      <section className="mt-6" aria-labelledby={`${uid}-results`}>
        <h3 id={`${uid}-results`} className="text-sm font-semibold text-ink-900 dark:text-ink-100">
          {t('verif.calc.results')}
        </h3>

        <div aria-live="polite" className="mt-2 space-y-2 text-sm">
          {analysis.invalid.length > 0 && (
            <p className="flex items-start gap-2 text-rose-700 dark:text-rose-400">
              <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
              {t('verif.calc.invalid', { rows: analysis.invalid.join(', ') })}
            </p>
          )}
          <Verdict analysis={analysis} tol={tolValid ? tol : 2} unit={u} fmt={fmt} />
          {analysis.refMode === 'absolute' && (
            <p className="flex items-start gap-2 text-ink-600 dark:text-ink-400">
              <Icon name="info" size={16} className="mt-0.5 shrink-0" />
              {t('verif.calc.nearZeroRef')}
            </p>
          )}
        </div>

        {valid > 0 && (
          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="scrollbar-thin min-w-0 overflow-x-auto rounded-lg border border-ink-200 dark:border-ink-800">
              <table className="w-full border-collapse text-xs tabular-nums sm:text-sm">
                <thead>
                  <tr className="bg-ink-50 text-left dark:bg-ink-800/60">
                    <th scope="col" className="px-2 py-2 font-semibold sm:px-3">{t('verif.calc.col.n')}</th>
                    <th scope="col" className="px-2 py-2 font-semibold sm:px-3">{xKind === 'size' ? 'h' : 'N'}</th>
                    <th scope="col" className="px-2 py-2 font-semibold sm:px-3">q{u && ` (${u})`}</th>
                    {analysis.refMode === 'relative' && (
                      <th scope="col" className="px-2 py-2 font-semibold sm:px-3">{t('verif.calc.col.error')}</th>
                    )}
                    {analysis.refMode === 'absolute' && (
                      <th scope="col" className="px-2 py-2 font-semibold sm:px-3">{t('verif.calc.col.abs')}</th>
                    )}
                    <th scope="col" className="px-2 py-2 font-semibold sm:px-3">{t('verif.calc.col.change')}</th>
                  </tr>
                </thead>
                <tbody>
                  {analysis.rows.map((r) => (
                    <tr key={r.index} className="border-t border-ink-200 dark:border-ink-800">
                      <td className="px-2 py-1.5 sm:px-3 text-ink-500 dark:text-ink-400">{r.index}</td>
                      <td className="px-2 py-1.5 sm:px-3">{fmt(r.x, 6)}</td>
                      <td className="px-2 py-1.5 sm:px-3 font-medium text-ink-900 dark:text-ink-100">{fmt(r.q, 6)}</td>
                      {analysis.refMode === 'relative' && <td className="px-2 py-1.5 sm:px-3">{fmt(r.errorPct, 3)} %</td>}
                      {analysis.refMode === 'absolute' && <td className="px-2 py-1.5 sm:px-3">{fmt(r.absDiff, 3)}</td>}
                      <td className="px-2 py-1.5 sm:px-3">
                        {r.changePct !== null ? `${fmt(r.changePct, 3)} %` : r.changeAbs !== null ? fmt(r.changeAbs, 3) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ConvergenceChart analysis={analysis} xKind={xKind} unit={u} fmt={fmt} />
          </div>
        )}
      </section>
    </div>
  )
}

function Verdict({
  analysis,
  tol,
  unit,
  fmt,
}: {
  analysis: ConvAnalysis
  tol: number
  unit: string
  fmt: (n: number | null, d?: number) => string
}) {
  const { t } = useI18n()
  const n = analysis.rows.length
  if (n < 2) {
    return (
      <p className="flex items-start gap-2 text-ink-600 dark:text-ink-400">
        <Icon name="info" size={16} className="mt-0.5 shrink-0" />
        {t('verif.calc.needTwo')}
      </p>
    )
  }
  const last = analysis.rows[n - 1]
  const showShrinkHint = n >= 3 && analysis.shrinkingChanges < n - 2

  return (
    <>
      {analysis.lastChangePct === null ? (
        <p className="flex items-start gap-2 text-ink-700 dark:text-ink-300">
          <Icon name="info" size={16} className="mt-0.5 shrink-0" />
          {t('verif.calc.zeroQ', { abs: `${fmt(last.changeAbs, 3)}${unit ? ` ${unit}` : ''}` })}
        </p>
      ) : analysis.toleranceMet ? (
        <p className="flex items-start gap-2 font-medium text-emerald-700 dark:text-emerald-400">
          <Icon name="check-circle" size={16} className="mt-0.5 shrink-0" />
          {t('verif.calc.met', { change: fmt(analysis.lastChangePct, 3), tol: fmt(tol, 3) })}
        </p>
      ) : (
        <p className="flex items-start gap-2 font-medium text-amber-700 dark:text-amber-400">
          <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
          {t('verif.calc.notMet', { change: fmt(analysis.lastChangePct, 3), tol: fmt(tol, 3) })}
        </p>
      )}
      {showShrinkHint && (
        <p className="flex items-start gap-2 text-ink-700 dark:text-ink-300">
          <Icon name="lightbulb" size={16} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>
            <InlineText text={t('verif.calc.notShrinking')} />
          </span>
        </p>
      )}
    </>
  )
}

/**
 * Single-series line: the quantity at each refinement, evenly spaced (the
 * table carries the exact sizes), plus the reference as a labelled dashed
 * line. One series, so no legend; the table is the accessible data view.
 */
function ConvergenceChart({
  analysis,
  xKind,
  unit,
  fmt,
}: {
  analysis: ConvAnalysis
  xKind: XKind
  unit: string
  fmt: (n: number | null, d?: number) => string
}) {
  const { t } = useI18n()
  const W = 360
  const H = 210
  const pad = { l: 52, r: 16, t: 16, b: 46 }
  const rows = analysis.rows
  const ref = analysis.reference

  const values = rows.map((r) => r.q).concat(ref !== null ? [ref] : [])
  let lo = Math.min(...values)
  let hi = Math.max(...values)
  if (hi - lo < 1e-12) {
    const d = Math.abs(hi) * 0.05 || 1
    lo -= d
    hi += d
  }
  const span = hi - lo
  lo -= span * 0.08
  hi += span * 0.08

  const pw = W - pad.l - pad.r
  const ph = H - pad.t - pad.b
  const xAt = (i: number) => pad.l + (rows.length === 1 ? pw / 2 : (i * pw) / (rows.length - 1))
  const yAt = (v: number) => pad.t + ((hi - v) / (hi - lo)) * ph
  const ticks = [lo + (hi - lo) * 0.1, (lo + hi) / 2, hi - (hi - lo) * 0.1]
  const prefix = xKind === 'size' ? 'h' : 'N'

  return (
    <figure className="min-w-0 rounded-lg border border-ink-200 p-2 dark:border-ink-800">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={t('verif.calc.chartAlt', { ref: ref !== null ? t('verif.calc.chartRef') : '' })}
      >
        <title>{t('verif.calc.chartTitle')}</title>
        {/* recessive grid + y ticks */}
        {ticks.map((v, i) => (
          <g key={i}>
            <line x1={pad.l} x2={W - pad.r} y1={yAt(v)} y2={yAt(v)} className="text-ink-200 dark:text-ink-800" stroke="currentColor" strokeWidth={1} />
            <text x={pad.l - 6} y={yAt(v)} textAnchor="end" dominantBaseline="middle" fontSize={10} fill="currentColor" className="text-ink-500 dark:text-ink-400">
              {fmt(v, 3)}
            </text>
          </g>
        ))}
        <line x1={pad.l} x2={W - pad.r} y1={pad.t + ph} y2={pad.t + ph} className="text-ink-300 dark:text-ink-700" stroke="currentColor" />

        {ref !== null && (
          <g className="text-ink-500 dark:text-ink-400">
            <line x1={pad.l} x2={W - pad.r} y1={yAt(ref)} y2={yAt(ref)} stroke="currentColor" strokeWidth={1.5} strokeDasharray="6 4" />
            <text x={W - pad.r} y={yAt(ref) - 6} textAnchor="end" fontSize={10} fill="currentColor">
              {t('verif.calc.refLabel')} {fmt(ref, 6)}
              {unit && ` ${unit}`}
            </text>
          </g>
        )}

        {rows.length > 1 && (
          <polyline
            points={rows.map((r, i) => `${xAt(i)},${yAt(r.q)}`).join(' ')}
            fill="none"
            className="text-accent-600 dark:text-accent-400"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinejoin="round"
          />
        )}
        {rows.map((r, i) => (
          <g key={r.index}>
            <circle
              cx={xAt(i)}
              cy={yAt(r.q)}
              r={4.5}
              className="fill-accent-600 stroke-white dark:fill-accent-400 dark:stroke-ink-900"
              strokeWidth={2}
            >
              <title>
                {`${prefix} = ${fmt(r.x, 6)} → q = ${fmt(r.q, 6)}${unit ? ` ${unit}` : ''}`}
              </title>
            </circle>
            <text x={xAt(i)} y={pad.t + ph + 14} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-500 dark:text-ink-400">
              {fmt(r.x, 4)}
            </text>
          </g>
        ))}
        <text x={pad.l + pw / 2} y={H - 8} textAnchor="middle" fontSize={10} fill="currentColor" className="text-ink-500 dark:text-ink-400">
          {prefix} · {t('verif.calc.xAxis')}
        </text>
      </svg>
    </figure>
  )
}
