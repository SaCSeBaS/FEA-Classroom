import { useI18n } from '@/features/i18n'
import { fmt, fmtTrim } from './format'

/**
 * Small theme-aware SVG line chart. Series are told apart by colour **and**
 * by dash pattern and marker shape, and are named in a legend, so nothing
 * depends on colour alone. A data table sits behind a <details> toggle.
 *
 * Categorical colours validated (light on #fff, dark on ink-900) for contrast
 * and colour-vision-deficiency separation.
 */

export type SeriesTone = 0 | 1 | 2 | 'ref'
export type MarkerShape = 'circle' | 'square' | 'triangle' | 'none'

export interface ChartSeries {
  id: string
  label: string
  tone: SeriesTone
  /** One or more polylines (gaps between them), as [x, y] points. */
  lines: [number, number][][]
  marker?: MarkerShape
  dashed?: boolean
  /** Draw the polylines as steps? No — kept simple: straight segments. */
}

export const toneClass: Record<SeriesTone, string> = {
  0: 'text-[#0891b2] dark:text-[#0aa5c0]',
  1: 'text-[#ea580c] dark:text-[#e8641a]',
  2: 'text-[#7c3aed] dark:text-[#8b5cf6]',
  ref: 'text-ink-500 dark:text-ink-400',
}

const W = 560
const H = 280
const M = { l: 60, r: 16, t: 14, b: 44 }

function niceStep(range: number, target = 5): number {
  const raw = range / target
  const mag = 10 ** Math.floor(Math.log10(raw))
  const n = raw / mag
  return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag
}

function linearTicks(min: number, max: number): { lo: number; hi: number; ticks: number[] } {
  if (min === max) {
    const d = Math.abs(min) || 1
    min -= d * 0.5
    max += d * 0.5
  }
  const step = niceStep(max - min)
  const lo = Math.floor(min / step) * step
  const hi = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let v = lo; v <= hi + step * 1e-9; v += step) ticks.push(Math.abs(v) < step * 1e-9 ? 0 : v)
  return { lo, hi, ticks }
}

function logTicks(min: number, max: number): { lo: number; hi: number; ticks: number[] } {
  const a = Math.floor(Math.log10(min))
  let b = Math.ceil(Math.log10(max))
  if (b === a) b = a + 1
  const ticks: number[] = []
  for (let k = a; k <= b; k++) ticks.push(10 ** k)
  return { lo: 10 ** a, hi: 10 ** b, ticks }
}

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
function pow10Label(v: number): string {
  const k = Math.round(Math.log10(v))
  if (k >= 0 && k <= 3) return String(10 ** k)
  const s = String(Math.abs(k))
    .split('')
    .map((c) => SUP[Number(c)])
    .join('')
  return `10${k < 0 ? '⁻' : ''}${s}`
}

function Marker({ shape, x, y }: { shape: MarkerShape; x: number; y: number }) {
  if (shape === 'circle') return <circle cx={x} cy={y} r={4} fill="currentColor" stroke="var(--chart-surface, white)" strokeWidth={1.5} />
  if (shape === 'square') return <rect x={x - 4} y={y - 4} width={8} height={8} fill="currentColor" stroke="var(--chart-surface, white)" strokeWidth={1.5} />
  if (shape === 'triangle')
    return <path d={`M${x} ${y - 5}L${x + 4.5} ${y + 3.5}L${x - 4.5} ${y + 3.5}Z`} fill="currentColor" stroke="var(--chart-surface, white)" strokeWidth={1.5} />
  return null
}

export interface LineChartProps {
  series: ChartSeries[]
  xLabel: string
  yLabel: string
  logX?: boolean
  logY?: boolean
  /** Force the domain to include these values (e.g. 0). */
  includeX?: number[]
  includeY?: number[]
  /** A highlighted point (e.g. the current mesh). */
  highlight?: { x: number; y: number; label: string }
  /** Vertical reference line. */
  vline?: { x: number; label: string }
  title: string
  /** Significant figures in the data table. */
  sig?: number
}

export default function LineChart(p: LineChartProps) {
  const { t } = useI18n()
  const xs: number[] = [...(p.includeX ?? [])]
  const ys: number[] = [...(p.includeY ?? [])]
  for (const s of p.series)
    for (const line of s.lines)
      for (const [x, y] of line) {
        if (Number.isFinite(x) && (!p.logX || x > 0)) xs.push(x)
        if (Number.isFinite(y) && (!p.logY || y > 0)) ys.push(y)
      }
  if (p.highlight) {
    xs.push(p.highlight.x)
    ys.push(p.highlight.y)
  }
  if (xs.length === 0 || ys.length === 0) return null
  const xmin = Math.min(...xs)
  const xmax = Math.max(...xs)
  const ymin = Math.min(...ys)
  const ymax = Math.max(...ys)
  const X = p.logX ? logTicks(xmin, xmax) : { ...linearTicks(xmin, xmax), lo: xmin, hi: xmax === xmin ? xmin + 1 : xmax }
  if (!p.logX) X.ticks = X.ticks.filter((v) => v >= X.lo - 1e-9 && v <= X.hi + 1e-9)
  const Y = p.logY ? logTicks(ymin, ymax) : linearTicks(ymin, ymax)
  const sx = (x: number) =>
    M.l + ((p.logX ? Math.log10(x) - Math.log10(X.lo) : x - X.lo) / (p.logX ? Math.log10(X.hi) - Math.log10(X.lo) : X.hi - X.lo)) * (W - M.l - M.r)
  const sy = (y: number) =>
    H - M.b - ((p.logY ? Math.log10(y) - Math.log10(Y.lo) : y - Y.lo) / (p.logY ? Math.log10(Y.hi) - Math.log10(Y.lo) : Y.hi - Y.lo)) * (H - M.t - M.b)
  const valid = ([x, y]: [number, number]) =>
    Number.isFinite(x) && Number.isFinite(y) && (!p.logX || x > 0) && (!p.logY || y > 0)
  const tickLabel = (v: number, log?: boolean) => (log ? pow10Label(v) : fmtTrim(v, 3))

  return (
    <div className="mx-auto max-w-2xl">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full [--chart-surface:white] dark:[--chart-surface:#0f172a]"
        role="img"
        aria-label={p.title}
      >
        <title>{p.title}</title>
        {/* grid + ticks */}
        <g className="text-ink-400 dark:text-ink-600">
          {Y.ticks.map((v) => (
            <line key={`gy${v}`} x1={M.l} x2={W - M.r} y1={sy(v)} y2={sy(v)} stroke="currentColor" strokeOpacity={0.35} strokeWidth={0.75} />
          ))}
          {X.ticks.map((v) => (
            <line key={`gx${v}`} y1={M.t} y2={H - M.b} x1={sx(v)} x2={sx(v)} stroke="currentColor" strokeOpacity={0.2} strokeWidth={0.75} />
          ))}
          <line x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} stroke="currentColor" />
          <line x1={M.l} x2={M.l} y1={M.t} y2={H - M.b} stroke="currentColor" />
        </g>
        <g className="fill-ink-600 text-[11px] dark:fill-ink-400">
          {Y.ticks.map((v) => (
            <text key={`ty${v}`} x={M.l - 6} y={sy(v) + 4} textAnchor="end">
              {tickLabel(v, p.logY)}
            </text>
          ))}
          {X.ticks.map((v) => (
            <text key={`tx${v}`} x={sx(v)} y={H - M.b + 16} textAnchor="middle">
              {tickLabel(v, p.logX)}
            </text>
          ))}
          <text x={(M.l + W - M.r) / 2} y={H - 6} textAnchor="middle" className="fill-ink-700 text-[12px] dark:fill-ink-300">
            {p.xLabel}
          </text>
          <text
            transform={`translate(14 ${(M.t + H - M.b) / 2}) rotate(-90)`}
            textAnchor="middle"
            className="fill-ink-700 text-[12px] dark:fill-ink-300"
          >
            {p.yLabel}
          </text>
        </g>
        {p.vline && (
          <g className="text-ink-500 dark:text-ink-400">
            <line x1={sx(p.vline.x)} x2={sx(p.vline.x)} y1={M.t} y2={H - M.b} stroke="currentColor" strokeDasharray="2 3" />
            <text x={sx(p.vline.x) + 4} y={M.t + 10} className="fill-current text-[11px]">
              {p.vline.label}
            </text>
          </g>
        )}
        {p.series.map((s) => (
          <g key={s.id} className={toneClass[s.tone]}>
            {s.lines.map((line, i) => {
              const pts = line.filter(valid)
              if (pts.length < 2) return null
              return (
                <polyline
                  key={i}
                  points={pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeDasharray={s.dashed ? '6 4' : undefined}
                />
              )
            })}
            {s.marker &&
              s.marker !== 'none' &&
              s.lines.flat().filter(valid).map(([x, y], i) => (
                <g key={`m${i}`}>
                  <Marker shape={s.marker!} x={sx(x)} y={sy(y)} />
                  <title>{`${s.label}: (${fmt(x, 4)}, ${fmt(y, 4)})`}</title>
                </g>
              ))}
          </g>
        ))}
        {p.highlight && valid([p.highlight.x, p.highlight.y]) && (
          <g className="text-ink-900 dark:text-ink-50">
            <circle cx={sx(p.highlight.x)} cy={sy(p.highlight.y)} r={8} fill="none" stroke="currentColor" strokeWidth={2} />
            <text
              x={sx(p.highlight.x) + (sx(p.highlight.x) > W * 0.7 ? -12 : 12)}
              y={sy(p.highlight.y) - 10}
              textAnchor={sx(p.highlight.x) > W * 0.7 ? 'end' : 'start'}
              className="fill-current text-[11px] font-semibold"
            >
              {p.highlight.label}
            </text>
          </g>
        )}
      </svg>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-700 dark:text-ink-300" aria-label={t('labs.legend')}>
        {p.series.map((s) => (
          <li key={s.id} className="flex items-center gap-1.5">
            <svg width="30" height="12" viewBox="0 0 30 12" className={toneClass[s.tone]} aria-hidden="true">
              <line x1="1" x2="29" y1="6" y2="6" stroke="currentColor" strokeWidth="2" strokeDasharray={s.dashed ? '6 4' : undefined} />
              {s.marker && s.marker !== 'none' && <Marker shape={s.marker} x={15} y={6} />}
            </svg>
            {s.label}
          </li>
        ))}
      </ul>
      <details className="mt-2 text-xs">
        <summary className="cursor-pointer text-ink-600 underline decoration-dotted underline-offset-2 dark:text-ink-400">
          {t('labs.showTable')}
        </summary>
        <div className="mt-2 max-h-64 overflow-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-ink-200 dark:border-ink-700">
                <th scope="col" className="py-1 pr-2 font-semibold">{t('labs.legend')}</th>
                <th scope="col" className="py-1 pr-2 font-semibold">{p.xLabel}</th>
                <th scope="col" className="py-1 font-semibold">{p.yLabel}</th>
              </tr>
            </thead>
            <tbody>
              {p.series.flatMap((s) =>
                s.lines.flat().map(([x, y], i) => (
                  <tr key={`${s.id}-${i}`} className="border-b border-ink-100 dark:border-ink-800">
                    <td className="py-0.5 pr-2">{s.label}</td>
                    <td className="py-0.5 pr-2 font-mono tabular-nums">{fmt(x, p.sig ?? 4)}</td>
                    <td className="py-0.5 font-mono tabular-nums">{fmt(y, p.sig ?? 4)}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}
