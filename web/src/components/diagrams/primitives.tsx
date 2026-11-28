import type { ReactNode } from 'react'
import { useI18n } from '@/features/i18n'

/**
 * Shared building blocks for the hand-authored course diagrams.
 *
 * Every diagram is plain SVG drawn in `currentColor` and Tailwind text colours,
 * so it inverts correctly in dark mode, scales to any width, and costs nothing
 * at runtime. Semantic colours are centralised in `C` below so the whole set
 * stays visually consistent.
 */

/**
 * Bilingual label helper for figures. Diagram text is authored inline rather
 * than in the UI string table — a label only ever appears in one figure, and
 * keeping both languages at the point of use makes the drawing readable.
 *
 *   const d = useDgText()
 *   <Label …>{d('Continuo', 'Continuum')}</Label>
 */
export function useDgText(): (es: string, en: string) => string {
  const { lang } = useI18n()
  return (es, en) => (lang === 'es' ? es : en)
}

/** Semantic stroke/fill classes shared across diagrams. */
export const C = {
  /** Default geometry / outlines. */
  line: 'text-ink-400 dark:text-ink-500',
  /** Strong geometry — the thing the figure is actually about. */
  solid: 'text-ink-700 dark:text-ink-300',
  /** The highlighted concept. */
  accent: 'text-accent-600 dark:text-accent-400',
  /** Loads, forces, applied actions. */
  load: 'text-rose-600 dark:text-rose-400',
  /** Supports, constraints, fixed boundaries. */
  fixed: 'text-emerald-600 dark:text-emerald-400',
  /** Secondary emphasis — results, deformed shapes. */
  warm: 'text-amber-600 dark:text-amber-400',
  /** Muted supporting text. */
  muted: 'text-ink-500 dark:text-ink-400',
  /** Faint construction lines, grids, ghosts of original shapes. */
  ghost: 'text-ink-300 dark:text-ink-700',
} as const

interface SvgProps {
  /** Intrinsic drawing width; the SVG scales to its container. */
  width: number
  height: number
  children: ReactNode
  /** Accessible description of what the figure shows. */
  title: string
  className?: string
}

export function Svg({ width, height, children, title, className }: SvgProps) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`h-auto w-full ${className ?? ''}`}
      role="img"
      aria-label={title}
      style={{ maxHeight: `${height * 1.6}px` }}
    >
      <title>{title}</title>
      <defs>
        {/* One marker per semantic colour: SVG markers don't inherit
            currentColor from the referencing element, so each is defined
            with its own fill and selected explicitly. */}
        <marker
          id="dg-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="context-stroke" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

/**
 * A line with an arrowhead. `context-stroke` is not universally supported, so
 * the head is drawn explicitly as a small triangle — reliable everywhere and
 * it inherits the parent's colour class.
 */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  className = C.solid,
  width = 1.5,
  head = 7,
  dashed = false,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  className?: string
  width?: number
  head?: number
  dashed?: boolean
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  // Stop the shaft just short of the tip so the join stays sharp.
  const bx = x2 - Math.cos(angle) * head * 0.8
  const by = y2 - Math.sin(angle) * head * 0.8
  const spread = 0.42
  const p1x = x2 - Math.cos(angle - spread) * head
  const p1y = y2 - Math.sin(angle - spread) * head
  const p2x = x2 - Math.cos(angle + spread) * head
  const p2y = y2 - Math.sin(angle + spread) * head

  return (
    <g className={className}>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <path d={`M${x2} ${y2} L${p1x} ${p1y} L${p2x} ${p2y} Z`} fill="currentColor" />
    </g>
  )
}

/** A double-headed dimension/measurement arrow. */
export function DimArrow({
  x1,
  y1,
  x2,
  y2,
  className = C.muted,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  className?: string
}) {
  return (
    <>
      <Arrow x1={x1} y1={y1} x2={x2} y2={y2} className={className} width={1} head={5} />
      <Arrow x1={x2} y1={y2} x2={x1} y2={y1} className={className} width={1} head={5} />
    </>
  )
}

export function Label({
  x,
  y,
  children,
  className = C.solid,
  anchor = 'middle',
  size = 12,
  bold = false,
  italic = false,
  baseline = 'middle',
}: {
  x: number
  y: number
  children: ReactNode
  className?: string
  anchor?: 'start' | 'middle' | 'end'
  size?: number
  bold?: boolean
  italic?: boolean
  baseline?: 'auto' | 'middle' | 'hanging'
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline={baseline}
      fontSize={size}
      fontWeight={bold ? 600 : 400}
      fontStyle={italic ? 'italic' : undefined}
      fill="currentColor"
      className={className}
    >
      {children}
    </text>
  )
}

/** A mesh/FE node marker. */
export function Node({
  x,
  y,
  r = 3.5,
  className = C.accent,
  hollow = false,
}: {
  x: number
  y: number
  r?: number
  className?: string
  hollow?: boolean
}) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      className={className}
      fill={hollow ? 'none' : 'currentColor'}
      stroke="currentColor"
      strokeWidth={hollow ? 1.5 : 0}
    />
  )
}

/** Hatched ground symbol — the standard "fully fixed" support. */
export function FixedSupport({
  x,
  y,
  width = 36,
  vertical = false,
  className = C.fixed,
}: {
  x: number
  y: number
  width?: number
  /** Draw as a wall (hatching to the left) rather than a floor. */
  vertical?: boolean
  className?: string
}) {
  const ticks = 6
  const step = width / ticks
  return (
    <g className={className} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
      {vertical ? (
        <>
          <line x1={x} y1={y - width / 2} x2={x} y2={y + width / 2} />
          {Array.from({ length: ticks + 1 }, (_, i) => {
            const yy = y - width / 2 + i * step
            return <line key={i} x1={x} y1={yy} x2={x - 7} y2={yy + 6} strokeWidth={1} />
          })}
        </>
      ) : (
        <>
          <line x1={x - width / 2} y1={y} x2={x + width / 2} y2={y} />
          {Array.from({ length: ticks + 1 }, (_, i) => {
            const xx = x - width / 2 + i * step
            return <line key={i} x1={xx} y1={y} x2={xx - 6} y2={y + 7} strokeWidth={1} />
          })}
        </>
      )}
    </g>
  )
}

/** Pin support — a triangle on a hatched base. */
export function PinSupport({ x, y, className = C.fixed }: { x: number; y: number; className?: string }) {
  return (
    <g className={className}>
      <path
        d={`M${x} ${y} L${x - 9} ${y + 14} L${x + 9} ${y + 14} Z`}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <FixedSupport x={x} y={y + 14} width={26} className={className} />
    </g>
  )
}

/** Roller support — a triangle on wheels. */
export function RollerSupport({ x, y, className = C.fixed }: { x: number; y: number; className?: string }) {
  return (
    <g className={className}>
      <path
        d={`M${x} ${y} L${x - 9} ${y + 11} L${x + 9} ${y + 11} Z`}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <circle cx={x - 5} cy={y + 14.5} r={3.2} fill="none" stroke="currentColor" strokeWidth={1.3} />
      <circle cx={x + 5} cy={y + 14.5} r={3.2} fill="none" stroke="currentColor" strokeWidth={1.3} />
      <FixedSupport x={x} y={y + 18} width={26} className={className} />
    </g>
  )
}

/** A labelled 2-D axis pair with the origin at (ox, oy). */
export function Axes({
  ox,
  oy,
  len = 150,
  height,
  xLabel = 'x',
  yLabel = 'y',
  className = C.muted,
}: {
  ox: number
  oy: number
  len?: number
  height?: number
  xLabel?: string
  yLabel?: string
  className?: string
}) {
  const h = height ?? len
  return (
    <g>
      <Arrow x1={ox} y1={oy} x2={ox + len} y2={oy} className={className} width={1.2} head={6} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={oy - h} className={className} width={1.2} head={6} />
      <Label x={ox + len + 9} y={oy} className={className} size={11} italic>
        {xLabel}
      </Label>
      <Label x={ox - 4} y={oy - h - 8} className={className} size={11} italic anchor="end">
        {yLabel}
      </Label>
    </g>
  )
}

/** Distributed load — a row of small downward arrows under a bar. */
export function DistributedLoad({
  x1,
  x2,
  y,
  count = 7,
  length = 16,
  className = C.load,
  label,
}: {
  x1: number
  x2: number
  y: number
  count?: number
  length?: number
  className?: string
  label?: string
}) {
  const step = (x2 - x1) / (count - 1)
  return (
    <g>
      <line
        x1={x1}
        y1={y - length}
        x2={x2}
        y2={y - length}
        className={className}
        stroke="currentColor"
        strokeWidth={1.4}
      />
      {Array.from({ length: count }, (_, i) => {
        const x = x1 + i * step
        return (
          <Arrow key={i} x1={x} y1={y - length} x2={x} y2={y} className={className} width={1.2} head={5} />
        )
      })}
      {label && (
        <Label x={(x1 + x2) / 2} y={y - length - 11} className={className} size={11} bold>
          {label}
        </Label>
      )}
    </g>
  )
}

/** Light background grid, for plots. */
export function Grid({
  x,
  y,
  w,
  h,
  step = 25,
  className = C.ghost,
}: {
  x: number
  y: number
  w: number
  h: number
  step?: number
  className?: string
}) {
  const cols = Math.floor(w / step)
  const rows = Math.floor(h / step)
  return (
    <g className={className} stroke="currentColor" strokeWidth={0.6}>
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`c${i}`} x1={x + i * step} y1={y} x2={x + i * step} y2={y + h} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`r${i}`} x1={x} y1={y + i * step} x2={x + w} y2={y + i * step} />
      ))}
    </g>
  )
}

/** A rounded box with a centred caption — for flow diagrams. */
export function Box({
  x,
  y,
  w,
  h,
  label,
  sublabel,
  className = C.solid,
  filled = false,
}: {
  x: number
  y: number
  w: number
  h: number
  label: string
  sublabel?: string
  className?: string
  filled?: boolean
}) {
  return (
    <g className={className}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.1 : undefined}
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <Label
        x={x + w / 2}
        y={sublabel ? y + h / 2 - 7 : y + h / 2}
        className={className}
        size={12}
        bold
      >
        {label}
      </Label>
      {sublabel && (
        <Label x={x + w / 2} y={y + h / 2 + 9} className={C.muted} size={10}>
          {sublabel}
        </Label>
      )}
    </g>
  )
}

/** Builds an SVG path string through a series of points. */
export function polyline(points: [number, number][]): string {
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ')
}

/** Samples `fn` across [x0, x1] and returns a path string. */
export function plot(
  fn: (t: number) => [number, number],
  t0: number,
  t1: number,
  samples = 80,
): string {
  const pts: [number, number][] = []
  for (let i = 0; i <= samples; i++) {
    pts.push(fn(t0 + ((t1 - t0) * i) / samples))
  }
  return polyline(pts)
}
