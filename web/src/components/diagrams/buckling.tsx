import { Arrow, Axes, C, FixedSupport, Label, Node, PinSupport, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * Normalised buckled shapes. `s` runs 0 (bottom) → 1 (top); the returned value
 * is scaled so the peak lateral offset is exactly 1, which keeps every column
 * in the figure drawn at the same visual amplitude regardless of its mode.
 */
const K_FP = 4.4934 // root of tan k = k, the fixed–pinned eigenvalue

const shapes = {
  /** Pinned–pinned, mode n. */
  pinPin: (s: number, n = 1) => Math.sin(n * Math.PI * s),
  /** Fixed–fixed: zero slope at both ends. */
  fixFix: (s: number) => 0.5 * (1 - Math.cos(2 * Math.PI * s)),
  /** Fixed at the base, pinned at the top. */
  fixPin: (s: number) =>
    Math.sin(K_FP * s) - K_FP * Math.cos(K_FP * s) - K_FP * s + K_FP,
  /** Fixed at the base, free at the top — the cantilever column. */
  fixFree: (s: number) => 1 - Math.cos((Math.PI * s) / 2),
}

/** Samples a shape and returns an SVG path for a vertical column, bottom at `yBot`. */
function columnPath(
  cx: number,
  yBot: number,
  h: number,
  amp: number,
  f: (s: number) => number,
): string {
  // Normalise on the fly: the analytic shapes have very different peak values.
  let peak = 0
  for (let i = 0; i <= 60; i++) peak = Math.max(peak, Math.abs(f(i / 60)))
  const k = peak === 0 ? 0 : amp / peak
  const pts: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const s = i / 60
    pts.push([cx + k * f(s), yBot - h * s])
  }
  return polyline(pts)
}

/** End conditions, effective length factors, and the first three modes. */
function BucklingModes() {
  const d = useDgText()

  const yBot = 176
  const h = 122
  const amp = 15

  const cases = [
    {
      cx: 56,
      f: shapes.pinPin,
      k: '1.0',
      ratio: null,
      es: 'Biarticulada',
      en: 'Pinned–pinned',
      base: 'pin' as const,
      top: 'pin' as const,
    },
    {
      cx: 152,
      f: shapes.fixFix,
      k: '0.5',
      ratio: '4',
      es: 'Biempotrada',
      en: 'Fixed–fixed',
      base: 'fix' as const,
      top: 'fix' as const,
    },
    {
      cx: 248,
      f: shapes.fixPin,
      k: '0.7',
      ratio: '2',
      es: 'Empotrada–articulada',
      en: 'Fixed–pinned',
      base: 'fix' as const,
      top: 'pin' as const,
    },
    {
      cx: 344,
      f: shapes.fixFree,
      k: '2.0',
      ratio: '¼',
      es: 'Empotrada–libre',
      en: 'Fixed–free',
      base: 'fix' as const,
      top: 'free' as const,
    },
  ]

  const modes = [
    { cx: 104, n: 1, factor: '1' },
    { cx: 202, n: 2, factor: '4' },
    { cx: 300, n: 3, factor: '9' },
  ]
  const myBot = 352
  const mh = 86

  return (
    <Svg
      width={404}
      height={392}
      title={d(
        'Condiciones de extremo, factores de longitud efectiva y modos de pandeo de una columna',
        'End conditions, effective length factors and buckling modes of a column',
      )}
    >
      {cases.map((c) => (
        <g key={c.en}>
          <Label x={c.cx} y={12} className={C.solid} size={9.5} bold>
            {d(c.es, c.en)}
          </Label>

          {/* Applied compressive load */}
          <Arrow x1={c.cx} y1={24} x2={c.cx} y2={yBot - h - 6} className={C.load} width={1.6} head={7} />
          <Label x={c.cx + 8} y={30} className={C.load} size={10} anchor="start" italic bold>
            P
          </Label>

          {/* Undeformed axis */}
          <line
            x1={c.cx}
            y1={yBot - h}
            x2={c.cx}
            y2={yBot}
            className={C.ghost}
            stroke="currentColor"
            strokeWidth={1}
            strokeDasharray="3 3"
          />

          {/* Buckled shape */}
          <path
            d={columnPath(c.cx, yBot, h, amp, c.f)}
            className={C.accent}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          />

          {/* Base support */}
          {c.base === 'pin' ? (
            <PinSupport x={c.cx} y={yBot} />
          ) : (
            <FixedSupport x={c.cx} y={yBot} width={34} />
          )}

          {/* Top support */}
          {c.top === 'pin' && <Node x={c.cx} y={yBot - h} r={3.6} hollow className={C.fixed} />}
          {c.top === 'fix' && (
            <line
              x1={c.cx - 15}
              y1={yBot - h}
              x2={c.cx + 15}
              y2={yBot - h}
              className={C.fixed}
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          )}

          <Label x={c.cx} y={212} className={C.warm} size={11} bold>
            {`K = ${c.k}`}
          </Label>
          <Label x={c.cx} y={227} className={C.muted} size={9}>
            {c.ratio === null ? d('referencia', 'baseline') : `P cr × ${c.ratio}`}
          </Label>
        </g>
      ))}

      <line
        x1={16}
        y1={244}
        x2={388}
        y2={244}
        className={C.ghost}
        stroke="currentColor"
        strokeWidth={1}
      />

      <Label x={202} y={262} className={C.solid} size={10.5} bold>
        {d(
          'Modos de una columna biarticulada: el solver los devuelve todos',
          'Modes of a pinned column: the solver returns all of them',
        )}
      </Label>

      {modes.map((m) => (
        <g key={m.n}>
          <line
            x1={m.cx}
            y1={myBot - mh}
            x2={m.cx}
            y2={myBot}
            className={C.ghost}
            stroke="currentColor"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <path
            d={columnPath(m.cx, myBot, mh, 13, (s) => shapes.pinPin(s, m.n))}
            className={m.n === 1 ? C.accent : C.line}
            fill="none"
            stroke="currentColor"
            strokeWidth={m.n === 1 ? 2 : 1.5}
            strokeLinecap="round"
          />
          <Node x={m.cx} y={myBot} r={3} hollow className={C.fixed} />
          <Node x={m.cx} y={myBot - mh} r={3} hollow className={C.fixed} />
          <Label
            x={m.cx}
            y={370}
            className={m.n === 1 ? C.accent : C.muted}
            size={10}
            bold={m.n === 1}
          >
            {`${d('modo', 'mode')} ${m.n}`}
          </Label>
          <Label x={m.cx} y={384} className={C.muted} size={9}>
            {`λ = ${m.factor} λ₁`}
          </Label>
        </g>
      ))}
    </Svg>
  )
}

/**
 * Left: the ideal bifurcation versus the smooth paths real, imperfect columns
 * follow. Right: a limit point and the snap-through that load control cannot
 * negotiate.
 */
function BucklingImperfection() {
  const d = useDgText()

  // --- left panel geometry ---
  const ox = 40
  const oy = 176
  const len = 146
  const hgt = 128
  const yPcr = oy - 0.76 * hgt // load level of the ideal critical load

  /** Imperfect path: P/Pcr = 1 − a0/a, drawn from a = a0 outwards. */
  const imperfect = (a0: number) =>
    plot(
      (a) => [ox + a, oy - (oy - yPcr) * (1 - a0 / a)],
      a0,
      len - 6,
      70,
    )

  // --- right panel geometry: a shallow-arch cubic with a limit point ---
  const rox = 234
  const roy = 176
  const rlen = 150
  const rhgt = 128
  const cubic = (u: number) => u * u * u - 3 * u * u + 2.4 * u
  const uMax = 0.5528 // local maximum of the cubic
  const uMin = 1.4472 // local minimum
  const uSnap = 1.895 // same load level as the peak, on the rising branch
  const pScale = rhgt / 2.9
  const uScale = rlen / 2.65
  const pt = (u: number): [number, number] => [rox + u * uScale, roy - cubic(u) * pScale]

  return (
    <Svg
      width={404}
      height={236}
      title={d(
        'Bifurcación ideal frente a trayectorias con imperfección, y punto límite con snap-through',
        'Ideal bifurcation versus imperfect paths, and a limit point with snap-through',
      )}
    >
      {/* ------------------------------------------------ left panel */}
      <Label x={110} y={14} className={C.solid} size={10.5} bold>
        {d('Bifurcación e imperfecciones', 'Bifurcation and imperfections')}
      </Label>

      <Axes
        ox={ox}
        oy={oy}
        len={len}
        height={hgt}
        xLabel={d('flecha a', 'deflection a')}
        yLabel="P"
      />

      <line
        x1={ox}
        y1={yPcr}
        x2={ox + len}
        y2={yPcr}
        className={C.ghost}
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 3"
      />
      <Label x={ox + len} y={yPcr - 9} className={C.muted} size={9.5} anchor="end" italic>
        P cr
      </Label>

      {/* Ideal column: straight up the axis, then the post-critical branch. */}
      <line
        x1={ox}
        y1={oy}
        x2={ox}
        y2={yPcr}
        className={C.accent}
        stroke="currentColor"
        strokeWidth={2.4}
      />
      <path
        d={`M${ox} ${yPcr} Q ${ox + 50} ${yPcr - 6} ${ox + 112} ${yPcr - 16}`}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
      />
      <Node x={ox} y={yPcr} r={3.4} className={C.accent} />
      <Label x={ox + 54} y={yPcr - 22} className={C.accent} size={9} bold anchor="start">
        {d('columna perfecta', 'perfect column')}
      </Label>

      {/* Real columns with growing initial imperfection. */}
      {[7, 18, 36].map((a0, i) => (
        <g key={a0}>
          <path
            d={imperfect(a0)}
            className={C.warm}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeOpacity={1 - i * 0.22}
          />
          <Node x={ox + a0} y={oy} r={2.4} className={C.warm} />
        </g>
      ))}
      <Label x={ox + 96} y={oy - 30} className={C.warm} size={9} bold anchor="middle">
        {d('a₀ creciente', 'growing a₀')}
      </Label>
      <Arrow x1={ox + 62} y1={oy - 22} x2={ox + 108} y2={oy - 12} className={C.warm} width={1.1} head={5} />

      <Label x={110} y={210} className={C.muted} size={9}>
        {d('ninguna columna real bifurca', 'no real column ever bifurcates')}
      </Label>
      <Label x={110} y={223} className={C.muted} size={9}>
        {d('P cr es una asíntota, no un salto', 'P cr is an asymptote, not a jump')}
      </Label>

      {/* ------------------------------------------------ right panel */}
      <Label x={306} y={14} className={C.solid} size={10.5} bold>
        {d('Punto límite y snap-through', 'Limit point and snap-through')}
      </Label>

      <Axes
        ox={rox}
        oy={roy}
        len={rlen}
        height={rhgt}
        xLabel={d('desplaz. u', 'displ. u')}
        yLabel="P"
      />

      {/* Stable rising branch up to the limit point. */}
      <path
        d={plot((u) => pt(u), 0, uMax, 50)}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
      />
      {/* Unstable descending branch — negative tangent stiffness. */}
      <path
        d={plot((u) => pt(u), uMax, uMin, 40)}
        className={C.load}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeDasharray="5 3"
      />
      {/* Recovered stable branch. */}
      <path
        d={plot((u) => pt(u), uMin, 2.55, 50)}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
      />

      {/* The dynamic jump at constant load. */}
      <Arrow
        x1={pt(uMax)[0] + 4}
        y1={pt(uMax)[1]}
        x2={pt(uSnap)[0] - 4}
        y2={pt(uMax)[1]}
        className={C.warm}
        width={1.4}
        head={6}
        dashed
      />
      <Label x={(pt(uMax)[0] + pt(uSnap)[0]) / 2} y={pt(uMax)[1] - 11} className={C.warm} size={9} bold>
        snap-through
      </Label>

      <Node x={pt(uMax)[0]} y={pt(uMax)[1]} r={3.4} className={C.load} />
      <Label x={pt(uMax)[0] - 6} y={pt(uMax)[1] - 12} className={C.load} size={9} anchor="end" bold>
        {d('punto límite', 'limit point')}
      </Label>
      <Node x={pt(uMin)[0]} y={pt(uMin)[1]} r={3} className={C.load} hollow />

      <Label x={306} y={210} className={C.muted} size={9}>
        {d('el tramo rojo tiene rigidez tangente negativa', 'the red branch has negative tangent stiffness')}
      </Label>
      <Label x={306} y={223} className={C.muted} size={9}>
        {d('solo se recorre con longitud de arco', 'only arc length can trace it')}
      </Label>
    </Svg>
  )
}

export const bucklingDiagrams: DiagramRegistry = {
  'buckling-modes': BucklingModes,
  'buckling-imperfection': BucklingImperfection,
}
