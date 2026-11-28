import { Arrow, Axes, C, DimArrow, FixedSupport, Label, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/** A sinusoidal ray, used for radiation and for fluid streamlines. */
function wave(x0: number, x1: number, y: number, amp: number, cycles: number): string {
  return plot(
    (t) => [x0 + (x1 - x0) * t, y + amp * Math.sin(2 * Math.PI * cycles * t)],
    0,
    1,
    60,
  )
}

/** Conduction, convection and radiation side by side, each with its law. */
function HeatTransferModes() {
  const d = useDgText()

  return (
    <Svg
      width={404}
      height={212}
      title={d(
        'Los tres modos de transferencia de calor: conducción, convección y radiación',
        'The three modes of heat transfer: conduction, convection and radiation',
      )}
    >
      {/* ===================================================== conduction */}
      <Label x={68} y={14} className={C.solid} size={11} bold>
        {d('Conducción', 'Conduction')}
      </Label>

      <rect
        x={18}
        y={48}
        width={100}
        height={58}
        className={C.line}
        fill="currentColor"
        fillOpacity={0.08}
        stroke="currentColor"
        strokeWidth={1.4}
      />
      {/* Hot face / cold face */}
      <line x1={18} y1={48} x2={18} y2={106} className={C.load} stroke="currentColor" strokeWidth={3.5} />
      <line x1={118} y1={48} x2={118} y2={106} className={C.accent} stroke="currentColor" strokeWidth={3.5} />
      <Label x={12} y={38} className={C.load} size={9.5} anchor="start" bold>
        T₁
      </Label>
      <Label x={124} y={38} className={C.accent} size={9.5} anchor="end" bold>
        T₂
      </Label>

      {[62, 77, 92].map((y) => (
        <Arrow key={y} x1={28} y1={y} x2={108} y2={y} className={C.warm} width={1.4} head={6} />
      ))}
      {/* Linear temperature profile across the wall. */}
      <path
        d="M18 52 L118 102"
        className={C.muted}
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 3"
      />
      <Label x={68} y={122} className={C.muted} size={9} italic>
        {d('perfil T(x)', 'T(x) profile')}
      </Label>

      <Label x={68} y={152} className={C.solid} size={11}>
        q″ = −k dT/dx
      </Label>
      <Label x={68} y={172} className={C.muted} size={9}>
        {d('lineal · ley física', 'linear · a physical law')}
      </Label>
      <Label x={68} y={186} className={C.muted} size={9}>
        {d('k fiable a ±5 %', 'k reliable to ±5 %')}
      </Label>

      {/* ==================================================== convection */}
      <Label x={202} y={14} className={C.solid} size={11} bold>
        {d('Convección', 'Convection')}
      </Label>

      <rect
        x={148}
        y={48}
        width={26}
        height={58}
        className={C.line}
        fill="currentColor"
        fillOpacity={0.14}
        stroke="currentColor"
        strokeWidth={1.4}
      />
      <line x1={174} y1={48} x2={174} y2={106} className={C.load} stroke="currentColor" strokeWidth={3} />
      <Label x={161} y={38} className={C.muted} size={9} bold>
        Ts
      </Label>

      {/* Fluid streamlines sweeping past the surface. */}
      {[58, 77, 96].map((y, i) => (
        <path
          key={y}
          d={wave(182, 252, y, 3 + i, 1.5)}
          className={C.accent}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          strokeOpacity={0.75}
        />
      ))}
      <Arrow x1={248} y1={58} x2={256} y2={58} className={C.accent} width={1.2} head={5} />
      <Arrow x1={248} y1={77} x2={256} y2={77} className={C.accent} width={1.2} head={5} />
      <Arrow x1={248} y1={96} x2={256} y2={96} className={C.accent} width={1.2} head={5} />
      {/* Heat leaving the surface into the fluid. */}
      <Arrow x1={176} y1={67} x2={196} y2={67} className={C.warm} width={1.5} head={6} />
      <Arrow x1={176} y1={87} x2={196} y2={87} className={C.warm} width={1.5} head={6} />
      <Label x={222} y={122} className={C.accent} size={9.5} italic>
        {d('fluido  T∞', 'fluid  T∞')}
      </Label>

      <Label x={202} y={152} className={C.solid} size={11}>
        q″ = h (Ts − T∞)
      </Label>
      <Label x={202} y={172} className={C.muted} size={9}>
        {d('lineal · definición de h', 'linear · a definition of h')}
      </Label>
      <Label x={202} y={186} className={C.load} size={9} bold>
        {d('h incierto a ±50 %', 'h uncertain to ±50 %')}
      </Label>

      {/* ===================================================== radiation */}
      <Label x={336} y={14} className={C.solid} size={11} bold>
        {d('Radiación', 'Radiation')}
      </Label>

      <rect
        x={282}
        y={48}
        width={24}
        height={58}
        className={C.line}
        fill="currentColor"
        fillOpacity={0.14}
        stroke="currentColor"
        strokeWidth={1.4}
      />
      <line x1={306} y1={48} x2={306} y2={106} className={C.load} stroke="currentColor" strokeWidth={3} />
      <Label x={294} y={38} className={C.muted} size={9} bold>
        ε, Ts
      </Label>

      {[60, 77, 94].map((y) => (
        <g key={y}>
          <path
            d={wave(310, 362, y, 3.4, 3)}
            className={C.load}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.3}
          />
          <Arrow x1={360} y1={y} x2={370} y2={y} className={C.load} width={1.2} head={5} />
        </g>
      ))}
      {/* The surroundings. */}
      <path
        d="M378 44 A 44 44 0 0 1 378 110"
        className={C.muted}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <Label x={352} y={122} className={C.muted} size={9.5} italic>
        {d('entorno  Tsur', 'surroundings  Tsur')}
      </Label>

      <Label x={336} y={152} className={C.solid} size={11}>
        q″ = εσ (Ts⁴ − Tsur⁴)
      </Label>
      <Label x={336} y={172} className={C.load} size={9} bold>
        {d('NO lineal · kelvin', 'NONlinear · kelvin')}
      </Label>
      <Label x={336} y={186} className={C.muted} size={9}>
        {d('domina sobre 300 °C', 'dominates above 300 °C')}
      </Label>
    </Svg>
  )
}

/**
 * Left: exponential approach to equilibrium with the τ, 3τ, 5τ marks.
 * Right: what the time step does to a thermal shock — clipped peak versus
 * spurious oscillation.
 */
function ThermalTransient() {
  const d = useDgText()

  const ox = 42
  const oy = 162
  const len = 142
  const hgt = 118
  const tauX = len / 5 // the plot spans 5 τ

  const rox = 244
  const roy = 162
  const rlen = 142
  const rhgt = 118

  /** Exact response to a step: an asymptotic rise to the fluid temperature. */
  const exact = (s: number) => 1 - Math.exp(-3.2 * s)
  const ry = (v: number) => roy - rhgt * 0.82 * v

  // A coarse implicit step: too few, too large — the rise is lagged and flattened.
  const coarse: [number, number][] = [0, 0.25, 0.5, 0.75, 1].map((s) => [
    rox + rlen * s,
    ry(exact(Math.max(0, s - 0.16))),
  ])

  // Too small a step on a coarse mesh: a decaying oscillation about the exact curve.
  const oscill: [number, number][] = Array.from({ length: 13 }, (_, i) => {
    const s = i / 12
    const osc = Math.cos(Math.PI * i) * 0.42 * Math.exp(-3.4 * s)
    return [rox + rlen * s, ry(exact(s) + osc)]
  })

  return (
    <Svg
      width={404}
      height={222}
      title={d(
        'Respuesta transitoria exponencial y efecto del paso de tiempo',
        'Exponential transient response and the effect of the time step',
      )}
    >
      {/* ------------------------------------------------ left panel */}
      <Label x={112} y={14} className={C.solid} size={10.5} bold>
        {d('Constante de tiempo', 'Time constant')}
      </Label>

      <Axes ox={ox} oy={oy} len={len} height={hgt} xLabel="t" yLabel="T" />

      {/* Asymptote: the fluid temperature. */}
      <line
        x1={ox}
        y1={oy}
        x2={ox + len}
        y2={oy}
        className={C.ghost}
        stroke="currentColor"
        strokeWidth={1}
      />
      <Label x={ox + len + 2} y={oy + 12} className={C.muted} size={9} anchor="end">
        T∞
      </Label>
      <Label x={ox - 8} y={oy - hgt} className={C.muted} size={9} anchor="end">
        T₀
      </Label>

      <path
        d={plot((s) => [ox + len * s, oy - hgt * Math.exp(-5 * s)], 0, 1, 90)}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
      />

      {[
        { n: 1, pct: '63 %' },
        { n: 3, pct: '95 %' },
        { n: 5, pct: '99 %' },
      ].map(({ n, pct }) => {
        const x = ox + tauX * n
        const y = oy - hgt * Math.exp(-n)
        return (
          <g key={n}>
            <line
              x1={x}
              y1={oy}
              x2={x}
              y2={y}
              className={C.ghost}
              stroke="currentColor"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            <circle cx={x} cy={y} r={3} className={C.warm} fill="currentColor" />
            <Label x={x} y={oy + 13} className={C.muted} size={9} italic>
              {n === 1 ? 'τ' : `${n}τ`}
            </Label>
            <Label x={x + 5} y={y - 9} className={C.warm} size={8.5} anchor="start" bold>
              {pct}
            </Label>
          </g>
        )
      })}

      <Label x={112} y={198} className={C.muted} size={9}>
        {d('simula hasta 4–5 τ', 'simulate out to 4–5 τ')}
      </Label>
      <Label x={112} y={211} className={C.muted} size={9}>
        τ = ρVc / (h·As)
      </Label>

      {/* ----------------------------------------------- right panel */}
      <Label x={315} y={14} className={C.solid} size={10.5} bold>
        {d('Elección del paso Δt', 'Choosing the step Δt')}
      </Label>

      <Axes ox={rox} oy={roy} len={rlen} height={rhgt} xLabel="t" yLabel="T" />

      <line
        x1={rox}
        y1={ry(1)}
        x2={rox + rlen}
        y2={ry(1)}
        className={C.ghost}
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 3"
      />
      <Label x={rox + rlen} y={ry(1) - 9} className={C.muted} size={9} anchor="end">
        T∞
      </Label>

      {/* Exact solution. */}
      <path
        d={plot((s) => [rox + rlen * s, ry(exact(s))], 0, 1, 80)}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
      />
      {/* Step too large. */}
      <path
        d={polyline(coarse)}
        className={C.muted}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeDasharray="5 3"
      />
      {coarse.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.2} className={C.muted} fill="currentColor" />
      ))}
      {/* Step too small for the mesh. */}
      <path
        d={polyline(oscill)}
        className={C.load}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
      />

      <Label x={rox + 96} y={ry(exact(0.62)) + 15} className={C.accent} size={8.5} bold anchor="middle">
        {d('exacta', 'exact')}
      </Label>
      <Label x={rox + 60} y={roy - 8} className={C.muted} size={8.5} anchor="middle">
        {d('Δt grande', 'Δt large')}
      </Label>
      <Label x={rox + 36} y={ry(1.38)} className={C.load} size={8.5} bold anchor="start">
        {d('Δt pequeño', 'Δt small')}
      </Label>

      <Label x={315} y={198} className={C.load} size={9} bold>
        {d('α·Δt / δ² ≳ 0.2', 'α·Δt / δ² ≳ 0.2')}
      </Label>
      <Label x={315} y={211} className={C.muted} size={9}>
        {d('el paso está atado a la malla', 'the step is tied to the mesh')}
      </Label>
    </Svg>
  )
}

/** The same heating with three restraint conditions: the restraint makes the stress. */
function ThermalStructural() {
  const d = useDgText()

  const x0 = 104
  const x1 = 266
  const xExp = 292 // expanded end
  const barH = 20

  const rows = [
    {
      y: 52,
      left: false,
      right: false,
      es: 'Libre',
      en: 'Free',
      sigma: 'σ = 0',
      note: { es: 'dilata, sin esfuerzo', en: 'expands, no stress' },
    },
    {
      y: 112,
      left: true,
      right: false,
      es: 'Un extremo fijo',
      en: 'One end fixed',
      sigma: 'σ = 0',
      note: { es: 'también dilata libremente', en: 'still expands freely' },
    },
    {
      y: 172,
      left: true,
      right: true,
      es: 'Ambos extremos fijos',
      en: 'Both ends fixed',
      sigma: 'σ = −E α ΔT',
      note: { es: 'u = 0 y esfuerzo máximo', en: 'u = 0 and maximum stress' },
    },
  ]

  return (
    <Svg
      width={404}
      height={236}
      title={d(
        'Dilatación térmica con tres condiciones de restricción distintas',
        'Thermal expansion under three different restraint conditions',
      )}
    >
      <Label x={202} y={14} className={C.solid} size={10.5} bold>
        {d(
          'La misma barra, el mismo ΔT, tres apoyos',
          'The same bar, the same ΔT, three supports',
        )}
      </Label>

      {rows.map((r) => {
        const restrained = r.left && r.right
        const end = restrained ? x1 : xExp
        return (
          <g key={r.en}>
            <Label x={96} y={r.y + barH / 2} className={C.solid} size={9.5} anchor="end" bold>
              {d(r.es, r.en)}
            </Label>

            {/* Ghost of the cold geometry. */}
            <rect
              x={x0}
              y={r.y}
              width={x1 - x0}
              height={barH}
              className={C.ghost}
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              strokeDasharray="4 3"
            />
            {/* Heated bar. */}
            <rect
              x={x0}
              y={r.y}
              width={end - x0}
              height={barH}
              className={restrained ? C.load : C.warm}
              fill="currentColor"
              fillOpacity={0.14}
              stroke="currentColor"
              strokeWidth={1.6}
            />

            {r.left && <FixedSupport x={x0} y={r.y + barH / 2} width={barH + 14} vertical />}
            {r.right && (
              <g transform={`translate(${2 * x1},0) scale(-1,1)`}>
                <FixedSupport x={x1} y={r.y + barH / 2} width={barH + 14} vertical />
              </g>
            )}

            {restrained ? (
              <>
                <Arrow x1={x0 + 24} y1={r.y + barH / 2} x2={x0 + 6} y2={r.y + barH / 2} className={C.load} width={1.8} head={7} />
                <Arrow x1={x1 - 24} y1={r.y + barH / 2} x2={x1 - 6} y2={r.y + barH / 2} className={C.load} width={1.8} head={7} />
                <Label x={(x0 + x1) / 2} y={r.y + barH / 2} className={C.load} size={9.5} bold>
                  {d('compresión', 'compression')}
                </Label>
              </>
            ) : (
              <>
                <DimArrow x1={x1} y1={r.y + barH + 12} x2={xExp} y2={r.y + barH + 12} className={C.warm} />
                <Label x={xExp + 6} y={r.y + barH + 12} className={C.warm} size={9} anchor="start" italic>
                  αΔT·L
                </Label>
              </>
            )}

            <Label
              x={396}
              y={r.y + 4}
              className={restrained ? C.load : C.fixed}
              size={10.5}
              anchor="end"
              bold
            >
              {r.sigma}
            </Label>
            <Label x={396} y={r.y + 18} className={C.muted} size={8.5} anchor="end">
              {d(r.note.es, r.note.en)}
            </Label>
          </g>
        )
      })}

      <Label x={202} y={222} className={C.accent} size={10} bold>
        {d(
          'El esfuerzo lo produce la restricción, no el calor',
          'The restraint makes the stress, not the heat',
        )}
      </Label>
    </Svg>
  )
}

export const thermalDiagrams: DiagramRegistry = {
  'heat-transfer-modes': HeatTransferModes,
  'thermal-transient': ThermalTransient,
  'thermal-structural': ThermalStructural,
}
