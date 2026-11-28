import { Arrow, Axes, C, FixedSupport, Label, Node, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/* ------------------------------------------------------------------------- */
/* Mode shapes                                                                */
/* ------------------------------------------------------------------------- */

/** Exact cantilever mode shape, normalised so its tip value is ±1. */
function cantileverMode(xi: number, bL: number, sigma: number): number {
  const b = bL * xi
  return Math.cosh(b) - Math.cos(b) - sigma * (Math.sinh(b) - Math.sin(b))
}

/**
 * The first three bending modes of a cantilever. The point of the figure is
 * that the shapes are *shapes*: the vertical scale is arbitrary, identical in
 * every panel, and carries no physical amplitude.
 */
function ModeShapes() {
  const d = useDgText()

  const modes = [
    { bL: 1.8751, sigma: 0.7341, es: 'Modo 1 · flexión', en: 'Mode 1 · bending', f: '24.3 Hz' },
    { bL: 4.6941, sigma: 1.0185, es: 'Modo 2 · flexión', en: 'Mode 2 · bending', f: '152 Hz' },
    { bL: 7.8548, sigma: 0.9992, es: 'Modo 3 · flexión', en: 'Mode 3 · bending', f: '426 Hz' },
  ]

  const x0 = 58
  const x1 = 330
  const amp = 22

  return (
    <Svg
      width={404}
      height={268}
      title={d(
        'Los tres primeros modos de flexión de una viga en voladizo',
        'The first three bending modes of a cantilever beam',
      )}
    >
      {modes.map((m, k) => {
        const yBase = 44 + k * 74
        // Normalise to unit tip deflection so every panel has the same scale.
        const tip = cantileverMode(1, m.bL, m.sigma)
        const shape = (xi: number) => cantileverMode(xi, m.bL, m.sigma) / tip

        const path = plot(
          (t) => [x0 + (x1 - x0) * t, yBase - amp * shape(t)],
          0,
          1,
          120,
        )

        // Interior zero crossings — the "nodes" of the mode.
        const zeros: number[] = []
        let prev = shape(0.001)
        for (let i = 1; i <= 400; i++) {
          const t = i / 400
          const v = shape(t)
          if (prev < 0 !== v < 0) zeros.push(t)
          prev = v
        }

        return (
          <g key={k}>
            <FixedSupport x={x0} y={yBase} width={34} vertical />
            {/* Undeformed axis. */}
            <line
              x1={x0}
              y1={yBase}
              x2={x1}
              y2={yBase}
              className={C.ghost}
              stroke="currentColor"
              strokeWidth={1}
              strokeDasharray="4 3"
            />
            {/* Mirror image, to remind that the sign is arbitrary. */}
            <path
              d={plot((t) => [x0 + (x1 - x0) * t, yBase + amp * shape(t)], 0, 1, 120)}
              fill="none"
              className={C.ghost}
              stroke="currentColor"
              strokeWidth={1.2}
              strokeDasharray="3 3"
            />
            <path d={path} fill="none" className={C.accent} stroke="currentColor" strokeWidth={2} />
            {zeros.map((t, i) => (
              <Node key={i} x={x0 + (x1 - x0) * t} y={yBase} r={3} className={C.load} hollow />
            ))}
            <Label x={x0 + 2} y={yBase - 32} className={C.solid} size={10} anchor="start" bold>
              {d(m.es, m.en)}
            </Label>
            <Label x={x1 + 8} y={yBase} className={C.warm} size={10} anchor="start" bold>
              {m.f}
            </Label>
          </g>
        )
      })}

      <Label x={202} y={246} className={C.muted} size={10}>
        {d(
          'Círculos rojos: nodos del modo (desplazamiento nulo)',
          'Red circles: nodes of the mode (zero displacement)',
        )}
      </Label>
      <Label x={202} y={261} className={C.load} size={10} bold>
        {d(
          'La amplitud está normalizada: no son milímetros',
          'The amplitude is normalised: these are not millimetres',
        )}
      </Label>
    </Svg>
  )
}

/* ------------------------------------------------------------------------- */
/* Harmonic response                                                          */
/* ------------------------------------------------------------------------- */

/** Complex FRF of a three-mode system, evaluated at frequency `f`. */
function frf(f: number, zeta: number): [number, number] {
  const modes = [
    { fn: 24, a: 1 },
    { fn: 70, a: 0.42 },
    { fn: 150, a: 0.2 },
  ]
  let re = 0
  let im = 0
  for (const m of modes) {
    const r = f / m.fn
    const dr = 1 - r * r
    const di = 2 * zeta * r
    const den = dr * dr + di * di
    re += (m.a * dr) / den
    im += (-m.a * di) / den
  }
  return [re, im]
}

/** Magnitude and phase of a frequency sweep, for two damping levels. */
function HarmonicResponse() {
  const d = useDgText()

  const x0 = 50
  const x1 = 378
  const fMin = 2
  const fMax = 260
  const fx = (f: number) => x0 + ((Math.log10(f) - Math.log10(fMin)) / (Math.log10(fMax) - Math.log10(fMin))) * (x1 - x0)

  // Magnitude panel (log scale).
  const magTop = 24
  const magBot = 146
  const vMin = 0.02
  const vMax = 40
  const my = (v: number) =>
    magBot - ((Math.log10(Math.max(v, vMin)) - Math.log10(vMin)) / (Math.log10(vMax) - Math.log10(vMin))) * (magBot - magTop)

  // Phase panel.
  const phTop = 178
  const phBot = 240
  const py = (deg: number) => phBot - (deg / 540) * (phBot - phTop)

  const magPath = (zeta: number) =>
    plot(
      (t) => {
        const f = fMin * Math.pow(fMax / fMin, t)
        const [re, im] = frf(f, zeta)
        return [fx(f), my(Math.hypot(re, im))]
      },
      0,
      1,
      240,
    )

  const phasePath = (zeta: number) => {
    const pts: [number, number][] = []
    let turns = 0
    let prev = 0
    for (let i = 0; i <= 240; i++) {
      const f = fMin * Math.pow(fMax / fMin, i / 240)
      const [re, im] = frf(f, zeta)
      let lag = (-Math.atan2(im, re) * 180) / Math.PI
      if (lag < 0) lag += 360
      if (lag + turns * 360 < prev - 180) turns += 1
      prev = lag + turns * 360
      pts.push([fx(f), py(Math.min(prev, 540))])
    }
    return polyline(pts)
  }

  const peaks = [24, 70, 150]

  return (
    <Svg
      width={404}
      height={262}
      title={d(
        'Función de transferencia: amplitud y fase frente a la frecuencia de excitación',
        'Transfer function: amplitude and phase versus excitation frequency',
      )}
    >
      {/* --- resonance guide lines across both panels --- */}
      {peaks.map((f, i) => (
        <line
          key={i}
          x1={fx(f)}
          y1={magTop}
          x2={fx(f)}
          y2={phBot}
          className={C.ghost}
          stroke="currentColor"
          strokeWidth={0.9}
          strokeDasharray="3 3"
        />
      ))}

      {/* --- magnitude --- */}
      <Axes ox={x0} oy={magBot} len={x1 - x0 + 12} height={magBot - magTop + 6} xLabel="" yLabel="" />
      <Label x={x0 - 8} y={magTop + 4} className={C.muted} size={9} anchor="end">
        |U|
      </Label>
      <path d={magPath(0.02)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={1.9} />
      <path d={magPath(0.08)} fill="none" className={C.warm} stroke="currentColor" strokeWidth={1.6} strokeDasharray="5 3" />

      <Label x={x0 + 6} y={magTop + 4} className={C.accent} size={9} anchor="start" bold>
        ζ = 2 %
      </Label>
      <Label x={x0 + 6} y={magTop + 17} className={C.warm} size={9} anchor="start" bold>
        ζ = 8 %
      </Label>

      {peaks.map((f, i) => (
        <Label key={i} x={fx(f)} y={magTop - 10} className={C.load} size={9} bold>
          {`f${i + 1}`}
        </Label>
      ))}

      <Label x={fx(5)} y={magBot - 12} className={C.muted} size={9}>
        {d('cuasi-estático', 'quasi-static')}
      </Label>
      <Label x={fx(230)} y={magBot - 12} className={C.muted} size={9}>
        {d('inercia', 'inertia')}
      </Label>

      {/* --- phase --- */}
      <Axes ox={x0} oy={phBot} len={x1 - x0 + 12} height={phBot - phTop + 6} xLabel="" yLabel="" />
      <path d={phasePath(0.02)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={1.7} />
      <Label x={x0 - 8} y={py(0)} className={C.muted} size={9} anchor="end">
        0°
      </Label>
      <Label x={x0 - 8} y={py(180)} className={C.muted} size={9} anchor="end">
        180°
      </Label>
      <Label x={x0 - 8} y={py(540) + 4} className={C.muted} size={9} anchor="end">
        540°
      </Label>
      <Label x={x0 + 6} y={phTop + 2} className={C.muted} size={9} anchor="start">
        {d('desfase', 'phase lag')}
      </Label>

      {/* --- sweep arrow --- */}
      <Arrow x1={x0} y1={161} x2={x1} y2={161} className={C.load} width={1.3} head={7} />
      <Label x={202} y={153} className={C.load} size={9} bold>
        {d('barrido de frecuencia (escala log)', 'frequency sweep (log scale)')}
      </Label>
      <Label x={x1 + 14} y={phBot} className={C.muted} size={10} italic>
        f
      </Label>
    </Svg>
  )
}

/* ------------------------------------------------------------------------- */
/* Damping types                                                              */
/* ------------------------------------------------------------------------- */

/** Free decay for three damping regimes, plus the Rayleigh ζ(f) curve. */
function DampingTypes() {
  const d = useDgText()

  // --- panel 1: free vibration decay ---
  const ax = 44
  const ay = 78
  const aw = 150
  const amp = 34
  const wn = 1
  const tEnd = 11

  const under = (zeta: number) => {
    const wd = wn * Math.sqrt(1 - zeta * zeta)
    return plot(
      (t) => [ax + (t / tEnd) * aw, ay - amp * Math.exp(-zeta * wn * t) * Math.cos(wd * t)],
      0,
      tEnd,
      200,
    )
  }
  const envelope = (sign: number) =>
    plot((t) => [ax + (t / tEnd) * aw, ay - sign * amp * Math.exp(-0.08 * wn * t)], 0, tEnd, 80)
  const critical = plot(
    (t) => [ax + (t / tEnd) * aw, ay - amp * (1 + wn * t) * Math.exp(-wn * t)],
    0,
    tEnd,
    140,
  )
  const over = plot(
    (t) => [ax + (t / tEnd) * aw, ay - amp * (1.28 * Math.exp(-0.27 * t) - 0.28 * Math.exp(-3.73 * t))],
    0,
    tEnd,
    140,
  )

  // --- panel 2: Rayleigh ζ(f) ---
  const bx = 240
  const by = 130
  const bw = 140
  const bh = 86
  const f1 = 20
  const f2 = 200
  const zetaT = 0.02
  const w1 = 2 * Math.PI * f1
  const w2 = 2 * Math.PI * f2
  const alpha = (2 * zetaT * w1 * w2) / (w1 + w2)
  const beta = (2 * zetaT) / (w1 + w2)
  const fTop = 300
  const zTop = 0.06
  const rx = (f: number) => bx + (f / fTop) * bw
  const ry = (z: number) => by - (Math.min(z, zTop) / zTop) * bh
  const zeta = (f: number) => alpha / (2 * 2 * Math.PI * f) + (beta * 2 * Math.PI * f) / 2

  return (
    <Svg
      width={404}
      height={168}
      title={d(
        'Regímenes de amortiguamiento y ajuste del modelo de Rayleigh',
        'Damping regimes and fitting of the Rayleigh model',
      )}
    >
      {/* ---------- panel 1 ---------- */}
      <Label x={118} y={14} className={C.solid} size={11} bold>
        {d('Vibración libre', 'Free vibration')}
      </Label>
      <line x1={ax} y1={ay} x2={ax + aw + 10} y2={ay} className={C.muted} stroke="currentColor" strokeWidth={1} />
      <Arrow x1={ax} y1={ay + 44} x2={ax} y2={ay - 46} className={C.muted} width={1} head={5} />
      <Label x={ax + aw + 14} y={ay} className={C.muted} size={10} italic anchor="start">
        t
      </Label>

      <path d={envelope(1)} fill="none" className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" />
      <path d={envelope(-1)} fill="none" className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" />
      <path d={under(0.08)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={1.8} />
      <path d={critical} fill="none" className={C.load} stroke="currentColor" strokeWidth={1.5} />
      <path d={over} fill="none" className={C.fixed} stroke="currentColor" strokeWidth={1.5} strokeDasharray="5 3" />

      <Label x={ax + 4} y={137} className={C.accent} size={9} anchor="start" bold>
        {d('ζ < 1 subamortiguado', 'ζ < 1 underdamped')}
      </Label>
      <Label x={ax + 4} y={150} className={C.load} size={9} anchor="start" bold>
        {d('ζ = 1 crítico', 'ζ = 1 critical')}
      </Label>
      <Label x={ax + 4} y={163} className={C.fixed} size={9} anchor="start" bold>
        {d('ζ > 1 sobreamortiguado', 'ζ > 1 overdamped')}
      </Label>

      {/* ---------- panel 2 ---------- */}
      <Label x={310} y={14} className={C.solid} size={11} bold>
        {d('Amortiguamiento de Rayleigh', 'Rayleigh damping')}
      </Label>
      <Axes ox={bx} oy={by} len={bw + 14} height={bh + 12} xLabel="" yLabel="" />
      <Label x={bx + bw + 20} y={by} className={C.muted} size={10} italic anchor="start">
        f
      </Label>
      <Label x={bx - 6} y={by - bh - 10} className={C.muted} size={9} anchor="end">
        ζ
      </Label>

      {/* Target level and the two anchor frequencies. */}
      <line
        x1={bx}
        y1={ry(zetaT)}
        x2={bx + bw}
        y2={ry(zetaT)}
        className={C.ghost}
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 3"
      />
      {/* α branch (mass proportional) and β branch (stiffness proportional). */}
      <path
        d={plot((f) => [rx(f), ry(alpha / (2 * 2 * Math.PI * f))], 4, fTop, 120)}
        fill="none"
        className={C.load}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <path
        d={plot((f) => [rx(f), ry((beta * 2 * Math.PI * f) / 2)], 4, fTop, 120)}
        fill="none"
        className={C.fixed}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <path d={plot((f) => [rx(f), ry(zeta(f))], 4, fTop, 160)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={1.9} />

      <Node x={rx(f1)} y={ry(zetaT)} r={3.2} className={C.warm} />
      <Node x={rx(f2)} y={ry(zetaT)} r={3.2} className={C.warm} />
      <Label x={rx(f1)} y={by + 11} className={C.warm} size={9} bold>
        f₁
      </Label>
      <Label x={rx(f2)} y={by + 11} className={C.warm} size={9} bold>
        f₂
      </Label>
      <Label x={bx + 30} y={ry(0.052)} className={C.load} size={9} anchor="start">
        α/2ω
      </Label>
      <Label x={bx + bw - 6} y={ry(0.053)} className={C.fixed} size={9} anchor="end">
        βω/2
      </Label>
      <Label x={310} y={150} className={C.muted} size={9}>
        {d('Solo dos frecuencias quedan exactas', 'Only two frequencies come out exact')}
      </Label>
      <Label x={310} y={163} className={C.muted} size={9}>
        {d('fuera de [f₁, f₂] se sobreamortigua', 'outside [f₁, f₂] it over-damps')}
      </Label>
    </Svg>
  )
}

/* ------------------------------------------------------------------------- */
/* Explicit vs implicit                                                       */
/* ------------------------------------------------------------------------- */

/** Side-by-side contrast of the two time-integration families. */
function ExplicitVsImplicit() {
  const d = useDgText()

  const implicitSteps = 5
  const explicitTicks = 46
  const lx0 = 16
  const lx1 = 192
  const rx0 = 212
  const rx1 = 388
  const tY = 96

  return (
    <Svg
      width={404}
      height={252}
      title={d(
        'Integración implícita frente a explícita en el tiempo',
        'Implicit versus explicit time integration',
      )}
    >
      {/* ---------- headers ---------- */}
      <rect x={lx0 - 6} y={10} width={lx1 - lx0 + 12} height={214} rx={9} className={C.line} fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="4 4" />
      <rect x={rx0 - 6} y={10} width={rx1 - rx0 + 12} height={214} rx={9} className={C.line} fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="4 4" />

      <Label x={(lx0 + lx1) / 2} y={28} className={C.accent} size={12} bold>
        {d('Implícito', 'Implicit')}
      </Label>
      <Label x={(lx0 + lx1) / 2} y={44} className={C.muted} size={9}>
        {d('Newmark · incondicionalmente estable', 'Newmark · unconditionally stable')}
      </Label>

      <Label x={(rx0 + rx1) / 2} y={28} className={C.load} size={12} bold>
        {d('Explícito', 'Explicit')}
      </Label>
      <Label x={(rx0 + rx1) / 2} y={44} className={C.muted} size={9}>
        {d('diferencias centradas · condicional', 'central difference · conditional')}
      </Label>

      {/* ---------- implicit time line ---------- */}
      <line x1={lx0} y1={tY} x2={lx1} y2={tY} className={C.solid} stroke="currentColor" strokeWidth={1.4} />
      {Array.from({ length: implicitSteps + 1 }, (_, i) => {
        const x = lx0 + (i * (lx1 - lx0)) / implicitSteps
        return <line key={i} x1={x} y1={tY - 7} x2={x} y2={tY + 7} className={C.accent} stroke="currentColor" strokeWidth={1.8} />
      })}
      {/* Equilibrium iterations inside one step. */}
      {Array.from({ length: implicitSteps }, (_, i) => {
        const xa = lx0 + (i * (lx1 - lx0)) / implicitSteps
        const xb = lx0 + ((i + 1) * (lx1 - lx0)) / implicitSteps
        const xm = (xa + xb) / 2
        return (
          <g key={i} className={C.warm} stroke="currentColor" fill="none" strokeWidth={1.2}>
            <path d={`M${xm - 9} ${tY + 20} q9 -12 18 0 q-9 12 -18 0`} />
          </g>
        )
      })}
      <Label x={(lx0 + lx1) / 2} y={tY + 40} className={C.warm} size={9} bold>
        {d('iterar hasta equilibrio', 'iterate to equilibrium')}
      </Label>
      <Label x={(lx0 + lx1) / 2} y={tY - 18} className={C.accent} size={9} bold>
        {d('Δt grande · fijado por precisión', 'large Δt · set by accuracy')}
      </Label>

      {/* ---------- explicit time line ---------- */}
      <line x1={rx0} y1={tY} x2={rx1} y2={tY} className={C.solid} stroke="currentColor" strokeWidth={1.4} />
      {Array.from({ length: explicitTicks + 1 }, (_, i) => {
        const x = rx0 + (i * (rx1 - rx0)) / explicitTicks
        return <line key={i} x1={x} y1={tY - 5} x2={x} y2={tY + 5} className={C.load} stroke="currentColor" strokeWidth={0.9} />
      })}
      <Label x={(rx0 + rx1) / 2} y={tY + 24} className={C.load} size={9} bold>
        {d('sin iteración · sin factorizar [K]', 'no iteration · no [K] factorisation')}
      </Label>
      <Label x={(rx0 + rx1) / 2} y={tY - 18} className={C.load} size={9} bold>
        Δt ≤ L_min / c
      </Label>
      <Label x={(rx0 + rx1) / 2} y={tY + 40} className={C.muted} size={9}>
        {d('10⁵–10⁶ pasos por análisis', '10⁵–10⁶ steps per analysis')}
      </Label>

      {/* ---------- bullet comparison ---------- */}
      {[
        [d('Matriz tangente factorizada', 'Tangent matrix factorised'), d('Masa diagonal, sin sistema', 'Lumped mass, no system')],
        [d('Coste alto por paso', 'High cost per step'), d('Coste bajísimo por paso', 'Tiny cost per step')],
        [d('Puede no converger', 'May fail to converge'), d('Nunca «no converge»', 'Never “fails to converge”')],
      ].map(([l, r], i) => (
        <g key={i}>
          <Label x={(lx0 + lx1) / 2} y={160 + i * 15} className={C.muted} size={9}>
            {`· ${l}`}
          </Label>
          <Label x={(rx0 + rx1) / 2} y={160 + i * 15} className={C.muted} size={9}>
            {`· ${r}`}
          </Label>
        </g>
      ))}

      {/* ---------- regime bar ---------- */}
      <rect x={lx0} y={230} width={rx1 - lx0} height={14} rx={7} className={C.ghost} fill="currentColor" fillOpacity={0.45} />
      <Label x={lx0 + 54} y={237} className={C.accent} size={9} bold>
        {d('cuasi-estático · segundos', 'quasi-static · seconds')}
      </Label>
      <Label x={rx1 - 62} y={237} className={C.load} size={9} bold>
        {d('impacto · milisegundos', 'impact · milliseconds')}
      </Label>
      <line x1={202} y1={226} x2={202} y2={248} className={C.solid} stroke="currentColor" strokeWidth={1.2} />
    </Svg>
  )
}

export const dynamicsDiagrams: DiagramRegistry = {
  'mode-shapes': ModeShapes,
  'harmonic-response': HarmonicResponse,
  'damping-types': DampingTypes,
  'explicit-vs-implicit': ExplicitVsImplicit,
}
