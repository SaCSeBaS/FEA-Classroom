import { Arrow, Axes, C, FixedSupport, Label, Node, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/* ------------------------------------------------------------------------- */
/* The three sources of nonlinearity                                          */
/* ------------------------------------------------------------------------- */

/** Geometric, material and contact nonlinearity, each with its F–u signature. */
function NonlinearSources() {
  const d = useDgText()

  const panels = [
    { x: 8, title: d('Geométrica', 'Geometric'), sub: d('la forma cambia', 'the shape changes'), cls: C.accent },
    { x: 140, title: d('Material', 'Material'), sub: d('el módulo cambia', 'the modulus changes'), cls: C.load },
    { x: 272, title: d('Contacto', 'Contact'), sub: d('los apoyos cambian', 'the supports change'), cls: C.fixed },
  ]

  const pw = 124
  const py0 = 110 // plot baseline
  const ph = 62

  // F–u signatures, normalised to the unit square.
  const curves: ((t: number) => number)[] = [
    (t) => Math.pow(t, 1.9), // stiffening
    (t) => (t < 0.45 ? t / 0.45 : 1 + (t - 0.45) * 0.28) / 1.155, // yield plateau
    (t) => (t < 0.5 ? t * 0.55 : 0.275 + (t - 0.5) * 2.2) / 1.375, // gap closes
  ]

  return (
    <Svg
      width={404}
      height={190}
      title={d(
        'Las tres fuentes de no linealidad y su firma en la curva fuerza-desplazamiento',
        'The three sources of nonlinearity and their force-displacement signature',
      )}
    >
      {panels.map((p, i) => {
        const cx = p.x + pw / 2
        return (
          <g key={i}>
            <rect x={p.x} y={6} width={pw} height={178} rx={9} className={C.line} fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="4 4" />
            <Label x={cx} y={22} className={p.cls} size={11} bold>
              {p.title}
            </Label>
            <Label x={cx} y={36} className={C.muted} size={9}>
              {p.sub}
            </Label>
          </g>
        )
      })}

      {/* --- sketch 1: slender strip bending a lot --- */}
      <FixedSupport x={22} y={62} width={26} vertical />
      <path d="M22 62 L112 62" className={C.ghost} stroke="currentColor" strokeWidth={1.2} strokeDasharray="3 3" fill="none" />
      <path d="M22 62 Q74 64 96 94" className={C.accent} stroke="currentColor" strokeWidth={2.2} fill="none" />
      <Arrow x1={104} y1={74} x2={98} y2={94} className={C.load} width={1.3} head={6} />

      {/* --- sketch 2: bar pulled past yield --- */}
      <FixedSupport x={156} y={62} width={26} vertical />
      <rect x={156} y={54} width={66} height={16} className={C.line} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.2} />
      <rect x={222} y={56} width={18} height={12} className={C.load} fill="currentColor" fillOpacity={0.3} stroke="currentColor" strokeWidth={1.2} />
      <Arrow x1={242} y1={62} x2={258} y2={62} className={C.load} width={1.4} head={6} />
      <Label x={231} y={82} className={C.load} size={8}>
        {d('cuello', 'necking')}
      </Label>

      {/* --- sketch 3: block closing a gap onto a stop --- */}
      <rect x={288} y={48} width={42} height={28} rx={2} className={C.solid} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.3} />
      <Arrow x1={282} y1={62} x2={286} y2={62} className={C.load} width={1.4} head={6} />
      <line x1={348} y1={40} x2={348} y2={84} className={C.fixed} stroke="currentColor" strokeWidth={2.2} />
      <FixedSupport x={352} y={62} width={40} vertical className={C.fixed} />
      <line x1={330} y1={62} x2={348} y2={62} className={C.warm} stroke="currentColor" strokeWidth={1} strokeDasharray="2 2" />
      <Label x={339} y={94} className={C.warm} size={8}>
        {d('holgura', 'gap')}
      </Label>

      {/* --- F–u plots --- */}
      {panels.map((p, i) => {
        const ox = p.x + 18
        const w = pw - 36
        return (
          <g key={`c${i}`}>
            <Axes ox={ox} oy={py0 + ph} len={w + 8} height={ph + 8} xLabel="u" yLabel="F" className={C.muted} />
            <path
              d={plot((t) => [ox + t * w, py0 + ph - curves[i](t) * ph], 0, 1, 90)}
              fill="none"
              className={p.cls}
              stroke="currentColor"
              strokeWidth={2}
            />
            {/* The linear answer, for contrast. */}
            <line
              x1={ox}
              y1={py0 + ph}
              x2={ox + w}
              y2={py0 + ph - ph * 0.72}
              className={C.ghost}
              stroke="currentColor"
              strokeWidth={1.1}
              strokeDasharray="4 3"
            />
          </g>
        )
      })}
      <Label x={202} y={186} className={C.muted} size={9}>
        {d(
          'Línea discontinua: la respuesta lineal. Si no coinciden, la superposición ya no vale.',
          'Dashed line: the linear response. Where they differ, superposition no longer holds.',
        )}
      </Label>
    </Svg>
  )
}

/* ------------------------------------------------------------------------- */
/* Newton–Raphson                                                             */
/* ------------------------------------------------------------------------- */

/** The classic NR staircase: tangent predictor, residual, repeat. */
function NewtonRaphson() {
  const d = useDgText()

  const ox = 54
  const oy = 212
  const w = 300
  const h = 174

  // Internal force law: concave, monotone. F(u) = Fmax (1 - e^{-ku}).
  const Fmax = 1.25
  const k = 1.6
  const F = (u: number) => Fmax * (1 - Math.exp(-k * u))
  const dF = (u: number) => Fmax * k * Math.exp(-k * u)

  const uMax = 3.2
  const fMax = 1.35
  const X = (u: number) => ox + (u / uMax) * w
  const Y = (f: number) => oy - (f / fMax) * h

  const target = 0.95

  // Full Newton iterations from u = 0.
  const us = [0]
  for (let i = 0; i < 4; i++) {
    const u = us[us.length - 1]
    us.push(u + (target - F(u)) / dF(u))
  }

  return (
    <Svg
      width={404}
      height={252}
      title={d(
        'Iteración de Newton-Raphson hacia el equilibrio',
        'Newton-Raphson iteration towards equilibrium',
      )}
    >
      <Axes ox={ox} oy={oy} len={w + 16} height={h + 22} xLabel="u" yLabel="F" />

      {/* Target load level. */}
      <line x1={ox} y1={Y(target)} x2={ox + w} y2={Y(target)} className={C.load} stroke="currentColor" strokeWidth={1.3} strokeDasharray="5 3" />
      <Label x={ox + w + 8} y={Y(target)} className={C.load} size={10} anchor="start" bold>
        F ext
      </Label>

      {/* The true internal-force curve. */}
      <path d={plot((u) => [X(u), Y(F(u))], 0, uMax, 160)} fill="none" className={C.solid} stroke="currentColor" strokeWidth={2} />
      <Label x={X(2.75)} y={Y(F(2.75)) - 14} className={C.solid} size={9} bold>
        F int(u)
      </Label>

      {/* Tangent predictors and residual drops. */}
      {us.slice(0, 3).map((u, i) => {
        const uN = us[i + 1]
        return (
          <g key={i}>
            {/* tangent from (u, F(u)) up to the target line */}
            <line x1={X(u)} y1={Y(F(u))} x2={X(uN)} y2={Y(target)} className={C.accent} stroke="currentColor" strokeWidth={1.5} />
            {/* drop back onto the curve = new residual */}
            <line x1={X(uN)} y1={Y(target)} x2={X(uN)} y2={Y(F(uN))} className={C.warm} stroke="currentColor" strokeWidth={1.4} strokeDasharray="3 2" />
            <Node x={X(uN)} y={Y(F(uN))} r={3} className={C.accent} />
            <Label x={X(uN)} y={oy + 13} className={C.muted} size={9}>
              {`u${i + 1}`}
            </Label>
            <line x1={X(uN)} y1={oy} x2={X(uN)} y2={Y(F(uN))} className={C.ghost} stroke="currentColor" strokeWidth={0.8} strokeDasharray="2 3" />
          </g>
        )
      })}

      <Node x={X(0)} y={Y(0)} r={3} className={C.accent} />
      <Label x={X(0) - 6} y={oy + 13} className={C.muted} size={9}>
        u₀
      </Label>

      {/* Annotations. */}
      <Label x={X(0.28)} y={Y(0.55)} className={C.accent} size={9} anchor="start" bold>
        K T
      </Label>
      <Label x={X(us[1]) + 7} y={(Y(target) + Y(F(us[1]))) / 2} className={C.warm} size={9} anchor="start" bold>
        R₁
      </Label>
      <Label x={X(us[2]) + 7} y={(Y(target) + Y(F(us[2]))) / 2 - 2} className={C.warm} size={9} anchor="start" bold>
        R₂
      </Label>

      <Label x={202} y={18} className={C.muted} size={10}>
        {d(
          'Cada iteración: linealizar con K T, corregir Δu, recalcular el residuo R',
          'Each iteration: linearise with K T, correct Δu, recompute the residual R',
        )}
      </Label>
      <Label x={202} y={34} className={C.accent} size={10} bold>
        {d('R → 0 cuadráticamente cerca de la solución', 'R → 0 quadratically near the solution')}
      </Label>
    </Svg>
  )
}

/* ------------------------------------------------------------------------- */
/* Arc length                                                                 */
/* ------------------------------------------------------------------------- */

/** Snap-through: why load control dies at the limit point and arc length doesn't. */
function ArcLength() {
  const d = useDgText()

  const ox = 52
  const oy = 208
  const w = 310
  const h = 170

  const a = 3
  const b = 3
  const c = 0.8
  const F = (u: number) => a * u - b * u * u + c * u * u * u

  const uMax = 2.85
  const fMax = 2.6
  const X = (u: number) => ox + (u / uMax) * w
  const Y = (f: number) => oy - (f / fMax) * h

  const uA = 0.691 // limit point (local max)
  const uB = 1.809 // local min
  const fA = F(uA)

  // Point on the far rising branch at the same load — where the structure snaps to.
  let uSnap = 2.4
  for (let i = 0; i < 60; i++) uSnap -= (F(uSnap) - fA) / (a - 2 * b * uSnap + 3 * c * uSnap * uSnap)

  // Arc-length steps: equal arclength along the curve.
  const marks: [number, number][] = []
  {
    let s = 0
    let prev: [number, number] = [X(0), Y(F(0))]
    const stepLen = 48
    for (let i = 1; i <= 600; i++) {
      const u = (uMax * i) / 600
      const pt: [number, number] = [X(u), Y(F(u))]
      s += Math.hypot(pt[0] - prev[0], pt[1] - prev[1])
      prev = pt
      if (s >= stepLen) {
        marks.push(pt)
        s = 0
      }
    }
  }

  return (
    <Svg
      width={404}
      height={250}
      title={d(
        'Punto límite, snap-through y control por longitud de arco',
        'Limit point, snap-through and arc-length control',
      )}
    >
      <Axes ox={ox} oy={oy} len={w + 16} height={h + 24} xLabel="u" yLabel="λ" />

      {/* Equilibrium path. */}
      <path d={plot((u) => [X(u), Y(F(u))], 0, uMax, 240)} fill="none" className={C.solid} stroke="currentColor" strokeWidth={2} />
      {/* Highlight the descending branch. */}
      <path d={plot((u) => [X(u), Y(F(u))], uA, uB, 90)} fill="none" className={C.load} stroke="currentColor" strokeWidth={2.4} />

      {/* Limit point. */}
      <Node x={X(uA)} y={Y(fA)} r={4} className={C.warm} />
      <line x1={X(uA)} y1={Y(fA)} x2={X(uSnap)} y2={Y(fA)} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" />
      <Arrow x1={X(uA) + 4} y1={Y(fA)} x2={X(uSnap)} y2={Y(fA)} className={C.warm} width={1.4} head={7} dashed />
      <Label x={(X(uA) + X(uSnap)) / 2} y={Y(fA) - 10} className={C.warm} size={9} bold>
        {d('snap-through dinámico', 'dynamic snap-through')}
      </Label>
      <Label x={X(uA) - 6} y={Y(fA) - 14} className={C.warm} size={9} anchor="end" bold>
        {d('punto límite', 'limit point')}
      </Label>
      <Label x={X(1.25)} y={Y(F(1.25)) + 16} className={C.load} size={9} bold>
        {d('rama descendente: K T < 0', 'descending branch: K T < 0')}
      </Label>

      {/* Arc-length circles. */}
      {marks.slice(0, 6).map(([mx, my], i) => (
        <circle key={i} cx={mx} cy={my} r={24} className={C.accent} fill="none" stroke="currentColor" strokeWidth={0.9} strokeOpacity={0.55} strokeDasharray="3 3" />
      ))}
      {marks.slice(0, 7).map(([mx, my], i) => (
        <Node key={`n${i}`} x={mx} y={my} r={2.6} className={C.accent} />
      ))}
      <Label x={X(2.45)} y={Y(F(2.45)) + 20} className={C.accent} size={9} bold>
        {d('Δl constante (Riks)', 'constant Δl (Riks)')}
      </Label>

      {/* Load-control horizontal "ceiling". */}
      <Label x={202} y={18} className={C.muted} size={10}>
        {d(
          'Control por carga: λ solo puede subir, y en el punto límite no hay solución',
          'Load control: λ can only increase, and at the limit point there is no solution',
        )}
      </Label>
      <Label x={202} y={34} className={C.accent} size={10} bold>
        {d(
          'Longitud de arco: λ es una incógnita más, así que puede bajar',
          'Arc length: λ is one more unknown, so it is free to decrease',
        )}
      </Label>
      <Label x={ox - 10} y={oy + 14} className={C.muted} size={9} anchor="end">
        0
      </Label>
    </Svg>
  )
}

/* ------------------------------------------------------------------------- */
/* Elastic–plastic stress–strain                                              */
/* ------------------------------------------------------------------------- */

/** Engineering vs true curve, bilinear idealisation and unloading; plus hardening rules. */
function StressStrainPlastic() {
  const d = useDgText()

  // ---------- panel 1 ----------
  const ox = 48
  const oy = 146
  const w = 160
  const h = 116

  const eMax = 0.2
  const sMax = 620
  const X = (e: number) => ox + (e / eMax) * w
  const Y = (s: number) => oy - (s / sMax) * h

  const E = 200000
  const sy = 350
  const ey = sy / E

  // "True" curve: power-law hardening after yield.
  const trueS = (e: number) => (e <= ey ? E * e : sy * Math.pow(e / ey, 0.12))
  // Engineering curve: same up to UTS, then drops (necking).
  const engS = (e: number) => {
    const t = trueS(e)
    return t / (1 + e) - (e > 0.12 ? 420 * (e - 0.12) * (e - 0.12) : 0)
  }
  const ET = (trueS(eMax) - sy) / (eMax - ey)

  const unloadFrom = 0.14
  const sUnload = trueS(unloadFrom)
  const ePlastic = unloadFrom - sUnload / E

  // ---------- panel 2 ----------
  const bx = 248
  const by = 100
  const bw = 136
  const bh = 68
  const bX = (e: number) => bx + (e / 0.03) * bw
  const bY = (s: number) => by - (s / 700) * bh

  const isoPts: [number, number][] = [
    [bX(-0.004), bY(-350)],
    [bX(0), bY(0)],
    [bX(0.0018), bY(350)],
    [bX(0.015), bY(500)],
    [bX(0.0125), bY(0)],
    [bX(0.0103), bY(-500)],
    [bX(0.004), bY(-560)],
  ]
  const kinPts: [number, number][] = [
    [bX(0.015), bY(500)],
    [bX(0.0125), bY(0)],
    [bX(0.0117), bY(-200)],
    [bX(0.006), bY(-290)],
    [bX(0.0), bY(-330)],
  ]

  return (
    <Svg
      width={404}
      height={262}
      title={d(
        'Curva esfuerzo-deformación elastoplástica, descarga y reglas de endurecimiento',
        'Elastic-plastic stress-strain curve, unloading and hardening rules',
      )}
    >
      {/* ---------- panel 1 ---------- */}
      <Label x={ox + w / 2} y={16} className={C.solid} size={11} bold>
        {d('Monótona', 'Monotonic')}
      </Label>
      <Axes ox={ox} oy={oy} len={w + 16} height={h + 22} xLabel="ε" yLabel="σ" />

      <path d={plot((e) => [X(e), Y(trueS(e))], 0.0001, eMax, 160)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={2} />
      <path d={plot((e) => [X(e), Y(engS(e))], 0.0001, eMax, 160)} fill="none" className={C.muted} stroke="currentColor" strokeWidth={1.4} strokeDasharray="5 3" />
      {/* Bilinear idealisation. */}
      <path
        d={polyline([
          [X(0), Y(0)],
          [X(ey), Y(sy)],
          [X(eMax), Y(sy + ET * (eMax - ey))],
        ])}
        fill="none"
        className={C.load}
        stroke="currentColor"
        strokeWidth={1.4}
      />
      {/* Unloading, parallel to E. */}
      <line x1={X(unloadFrom)} y1={Y(sUnload)} x2={X(ePlastic)} y2={Y(0)} className={C.fixed} stroke="currentColor" strokeWidth={1.5} />
      <Node x={X(unloadFrom)} y={Y(sUnload)} r={3} className={C.fixed} />
      <line x1={X(ePlastic)} y1={oy} x2={X(ePlastic)} y2={Y(0) - 2} className={C.fixed} stroke="currentColor" strokeWidth={1} />

      <line x1={ox} y1={Y(sy)} x2={X(ey) + 4} y2={Y(sy)} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 2" />
      <Label x={ox - 6} y={Y(sy)} className={C.muted} size={9} anchor="end">
        σy
      </Label>
      <Label x={X(0.045)} y={Y(500)} className={C.accent} size={9} anchor="start" bold>
        {d('verdadera', 'true')}
      </Label>
      <Label x={X(0.125)} y={Y(330)} className={C.muted} size={9} anchor="start">
        {d('ingenieril', 'engineering')}
      </Label>
      <Label x={X(0.058)} y={Y(385) + 12} className={C.load} size={9} anchor="start" bold>
        {d('bilineal: E T', 'bilinear: E T')}
      </Label>
      <Label x={X(ePlastic)} y={oy + 13} className={C.fixed} size={9} bold>
        εp
      </Label>
      <Label x={X(0.028)} y={Y(140)} className={C.muted} size={9} anchor="start" italic>
        E
      </Label>

      {/* ---------- panel 2 ---------- */}
      <Label x={bx + bw / 2} y={16} className={C.solid} size={11} bold>
        {d('Cíclica: reglas de endurecimiento', 'Cyclic: hardening rules')}
      </Label>
      <Arrow x1={bx - 10} y1={by} x2={bx + bw + 10} y2={by} className={C.muted} width={1} head={5} />
      <Arrow x1={bX(0)} y1={by + 62} x2={bX(0)} y2={by - bh - 14} className={C.muted} width={1} head={5} />
      <Label x={bx + bw + 16} y={by} className={C.muted} size={9} italic anchor="start">
        ε
      </Label>
      <Label x={bX(0) - 6} y={by - bh - 18} className={C.muted} size={9} italic anchor="end">
        σ
      </Label>

      <path d={polyline(isoPts)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={1.8} />
      <path d={polyline(kinPts)} fill="none" className={C.load} stroke="currentColor" strokeWidth={1.8} strokeDasharray="5 3" />

      <line x1={bX(0)} y1={bY(-350)} x2={bX(0.03)} y2={bY(-350)} className={C.ghost} stroke="currentColor" strokeWidth={0.9} strokeDasharray="3 2" />
      <Label x={bx + bw / 2} y={by - bh - 2} className={C.accent} size={9} bold>
        {d('isótropo: la superficie crece', 'isotropic: surface grows')}
      </Label>
      <Label x={bx + 6} y={by + 56} className={C.load} size={9} anchor="start" bold>
        {d('cinemático: se traslada', 'kinematic: it translates')}
      </Label>
      <Label x={bx + bw - 2} y={by + 56} className={C.warm} size={9} anchor="end" bold>
        {d('← Bauschinger', '← Bauschinger')}
      </Label>

      <Label x={202} y={254} className={C.muted} size={9}>
        {d(
          'Los modelos de plasticidad esperan la curva VERDADERA, no la ingenieril.',
          'Plasticity models expect the TRUE curve, not the engineering one.',
        )}
      </Label>
    </Svg>
  )
}

/* ------------------------------------------------------------------------- */
/* Hyperelastic models                                                        */
/* ------------------------------------------------------------------------- */

/** Uniaxial nominal stress for three strain-energy models against test data. */
function HyperelasticCurves() {
  const d = useDgText()

  const ox = 56
  const oy = 196
  const w = 304
  const h = 160

  const lamMax = 5
  const pMax = 5
  const X = (l: number) => ox + ((l - 1) / (lamMax - 1)) * w
  const Y = (p: number) => oy - (p / pMax) * h

  const neo = (l: number) => 2 * 0.3 * (l - 1 / (l * l))
  const moon = (l: number) => 2 * (l - 1 / (l * l)) * (0.25 + 0.05 / l)
  const ogden = (l: number) =>
    0.45 * (Math.pow(l, 1.2) - Math.pow(l, -2.1)) + 0.002 * (Math.pow(l, 4) - Math.pow(l, -3.5))

  const data = [1.2, 1.6, 2.1, 2.7, 3.2, 3.7, 4.2, 4.6, 4.9]

  return (
    <Svg
      width={404}
      height={240}
      title={d(
        'Modelos hiperelásticos: tensión nominal uniaxial frente al estiramiento',
        'Hyperelastic models: uniaxial nominal stress versus stretch',
      )}
    >
      <Axes ox={ox} oy={oy} len={w + 16} height={h + 22} xLabel="λ" yLabel="P" />

      {[1, 2, 3, 4, 5].map((l) => (
        <g key={l}>
          <line x1={X(l)} y1={oy} x2={X(l)} y2={oy + 4} className={C.muted} stroke="currentColor" strokeWidth={1} />
          <Label x={X(l)} y={oy + 14} className={C.muted} size={9}>
            {l}
          </Label>
        </g>
      ))}
      <Label x={ox - 8} y={Y(pMax)} className={C.muted} size={9} anchor="end">
        MPa
      </Label>

      <path d={plot((l) => [X(l), Y(neo(l))], 1, lamMax, 120)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={1.9} />
      <path d={plot((l) => [X(l), Y(moon(l))], 1, lamMax, 120)} fill="none" className={C.fixed} stroke="currentColor" strokeWidth={1.7} strokeDasharray="6 3" />
      <path d={plot((l) => [X(l), Y(ogden(l))], 1, lamMax, 120)} fill="none" className={C.load} stroke="currentColor" strokeWidth={1.9} />

      {data.map((l, i) => (
        <Node key={i} x={X(l)} y={Y(ogden(l) * (1 + 0.02 * Math.sin(i * 2.3)))} r={2.8} className={C.warm} hollow />
      ))}

      <Label x={X(4.55)} y={Y(neo(4.55)) + 13} className={C.accent} size={9} anchor="end" bold>
        Neo-Hooke
      </Label>
      <Label x={X(4.3)} y={Y(moon(4.3)) + 24} className={C.fixed} size={9} anchor="end" bold>
        Mooney-Rivlin
      </Label>
      <Label x={X(3.6)} y={Y(ogden(3.6)) - 12} className={C.load} size={9} anchor="end" bold>
        Ogden
      </Label>
      <Label x={X(2.0)} y={Y(3.9)} className={C.warm} size={9} anchor="start" bold>
        {d('○ ensayo uniaxial', '○ uniaxial test')}
      </Label>

      <line x1={X(1)} y1={oy} x2={X(1)} y2={Y(pMax)} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" />
      <Label x={X(1.05)} y={Y(4.6)} className={C.muted} size={9} anchor="start">
        {d('λ = 1: sin deformar', 'λ = 1: undeformed')}
      </Label>

      <Label x={202} y={228} className={C.muted} size={9}>
        {d(
          'Ajustar solo con datos uniaxiales extrapola mal a cortante y biaxial.',
          'Fitting from uniaxial data alone extrapolates badly to shear and biaxial.',
        )}
      </Label>
    </Svg>
  )
}

export const nonlinearDiagrams: DiagramRegistry = {
  'nonlinear-sources': NonlinearSources,
  'newton-raphson': NewtonRaphson,
  'arc-length': ArcLength,
  'stress-strain-plastic': StressStrainPlastic,
  'hyperelastic-curves': HyperelasticCurves,
}
