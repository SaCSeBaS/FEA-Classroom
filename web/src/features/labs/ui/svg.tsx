/**
 * Schematic SVG primitives for the labs. Everything strokes/fills with
 * `currentColor` so the figures follow the theme; emphasis comes from the
 * accent palette via Tailwind text classes on a wrapping <g>.
 */
import type { ReactNode } from 'react'

/** A force arrow from (x1, y1) to the tip (x2, y2). */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  head = 9,
  width = 2,
  className,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  head?: number
  width?: number
  className?: string
}) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - head * Math.cos(a)
  const hy = y2 - head * Math.sin(a)
  const px = (head / 2) * Math.sin(a)
  const py = (head / 2) * -Math.cos(a)
  return (
    <g className={className}>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke="currentColor" strokeWidth={width} />
      <path d={`M${x2} ${y2}L${hx + px} ${hy + py}L${hx - px} ${hy - py}Z`} fill="currentColor" />
    </g>
  )
}

/** A hatched wall. `side` is the side the structure attaches to. */
export function Wall({ x, y, h, side = 'right' }: { x: number; y: number; h: number; side?: 'left' | 'right' }) {
  const dir = side === 'right' ? -1 : 1
  const lines: ReactNode[] = []
  for (let yy = y - h / 2 + 4; yy <= y + h / 2; yy += 8) {
    lines.push(<line key={yy} x1={x} y1={yy} x2={x + dir * 8} y2={yy - 8} stroke="currentColor" strokeWidth={1} />)
  }
  return (
    <g>
      <line x1={x} y1={y - h / 2} x2={x} y2={y + h / 2} stroke="currentColor" strokeWidth={2} />
      {lines}
    </g>
  )
}

/** Ground hatch below a point. */
function Ground({ x, y, w = 28 }: { x: number; y: number; w?: number }) {
  const lines: ReactNode[] = []
  for (let xx = x - w / 2 + 4; xx <= x + w / 2; xx += 6) {
    lines.push(<line key={xx} x1={xx} y1={y} x2={xx - 6} y2={y + 6} stroke="currentColor" strokeWidth={1} />)
  }
  return (
    <g>
      <line x1={x - w / 2} y1={y} x2={x + w / 2} y2={y} stroke="currentColor" strokeWidth={1.5} />
      {lines}
    </g>
  )
}

/** Pin: triangle on hatched ground. The node sits at (x, y). Rotation in degrees. */
export function PinSupport({ x, y, rotate = 0, size = 12 }: { x: number; y: number; rotate?: number; size?: number }) {
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <path d={`M${x} ${y}L${x + size} ${y + size * 1.4}L${x - size} ${y + size * 1.4}Z`} fill="none" stroke="currentColor" strokeWidth={1.5} />
      <Ground x={x} y={y + size * 1.4} w={size * 2.6} />
    </g>
  )
}

/** Roller: triangle on two small wheels over hatched ground. */
export function RollerSupport({ x, y, rotate = 0, size = 12 }: { x: number; y: number; rotate?: number; size?: number }) {
  const base = y + size * 1.2
  const r = size * 0.28
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <path d={`M${x} ${y}L${x + size} ${base}L${x - size} ${base}Z`} fill="none" stroke="currentColor" strokeWidth={1.5} />
      <circle cx={x - size * 0.5} cy={base + r} r={r} fill="none" stroke="currentColor" strokeWidth={1.2} />
      <circle cx={x + size * 0.5} cy={base + r} r={r} fill="none" stroke="currentColor" strokeWidth={1.2} />
      <Ground x={x} y={base + 2 * r} w={size * 2.6} />
    </g>
  )
}

/** Fixed support drawn as a short hatched wall at the node, facing `side`. */
export function FixedSupport({ x, y, side = 'left', size = 40 }: { x: number; y: number; side?: 'left' | 'right'; size?: number }) {
  return <Wall x={x} y={y} h={size} side={side === 'left' ? 'right' : 'left'} />
}

/** Dimension line with end ticks and a centred label. */
export function Dim({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g className="text-ink-500 dark:text-ink-400">
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="currentColor" strokeWidth={1} />
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} stroke="currentColor" strokeWidth={1} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} stroke="currentColor" strokeWidth={1} />
      <text x={(x1 + x2) / 2} y={y - 5} textAnchor="middle" className="fill-current text-[11px]">
        {label}
      </text>
    </g>
  )
}

/** A small figure legend row (HTML), pairing a line sample with a label. */
export function FigLegend({ items }: { items: { label: string; dashed?: boolean; className?: string }[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-700 dark:text-ink-300">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-1.5">
          <svg width="26" height="10" viewBox="0 0 26 10" aria-hidden="true" className={i.className}>
            <line x1="1" x2="25" y1="5" y2="5" stroke="currentColor" strokeWidth="2.5" strokeDasharray={i.dashed ? '5 3' : undefined} />
          </svg>
          {i.label}
        </li>
      ))}
    </ul>
  )
}

/** "Nice" exaggeration factor so the largest drawn displacement is about `target` px. */
export function niceScale(maxDisp: number, pxPerUnit: number, target: number): number {
  if (!(maxDisp > 0) || !Number.isFinite(maxDisp)) return 1
  const raw = target / (maxDisp * pxPerUnit)
  if (raw <= 1) return 1
  const mag = 10 ** Math.floor(Math.log10(raw))
  const n = raw / mag
  return (n < 2 ? 1 : n < 5 ? 2 : 5) * mag
}

export const DEFORMED = 'text-accent-600 dark:text-accent-400'
export const LOAD = 'text-[#ea580c] dark:text-[#e8641a]'
