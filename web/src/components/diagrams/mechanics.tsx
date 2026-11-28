import { Arrow, C, DimArrow, Label, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * The Cauchy stress tensor drawn where it lives: on the faces of an
 * infinitesimal cube. Oblique projection with +x to the screen right, +y up and
 * +z toward the viewer (drawn down-left).
 */
function StressCube() {
  const d = useDgText()

  // Matrix cell centres, right-hand panel.
  const col = [258, 302, 346]
  const row = [72, 102, 132]

  return (
    <Svg
      width={404}
      height={220}
      title={d(
        'Las nueve componentes del tensor de esfuerzos de Cauchy sobre un cubo elemental',
        'The nine components of the Cauchy stress tensor on an elemental cube',
      )}
    >
      {/* ---- cube ---- */}
      <path
        d="M34 86 L124 86 L162 56 L72 56 Z"
        className={C.line}
        fill="currentColor"
        fillOpacity={0.14}
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <path
        d="M124 86 L162 56 L162 146 L124 176 Z"
        className={C.line}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <path
        d="M34 86 L124 86 L124 176 L34 176 Z"
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.06}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {/* ---- x face: one normal + two shears ---- */}
      <Arrow x1={152} y1={106} x2={198} y2={106} className={C.accent} width={1.7} head={7} />
      <Label x={202} y={106} className={C.accent} size={10} anchor="start" bold>
        σxx
      </Label>
      <Arrow x1={152} y1={106} x2={152} y2={78} className={C.warm} width={1.3} head={6} />
      <Label x={152} y={69} className={C.warm} size={9}>
        τxy
      </Label>
      <Arrow x1={152} y1={106} x2={133} y2={121} className={C.warm} width={1.3} head={6} />
      <Label x={128} y={128} className={C.warm} size={9} anchor="end">
        τxz
      </Label>

      {/* ---- y face ---- */}
      <Arrow x1={98} y1={71} x2={98} y2={28} className={C.accent} width={1.7} head={7} />
      <Label x={98} y={19} className={C.accent} size={10} bold>
        σyy
      </Label>
      <Arrow x1={98} y1={71} x2={130} y2={71} className={C.warm} width={1.3} head={6} />
      <Label x={134} y={67} className={C.warm} size={9} anchor="start">
        τyx
      </Label>
      <Arrow x1={98} y1={71} x2={80} y2={85} className={C.warm} width={1.3} head={6} />
      <Label x={75} y={92} className={C.warm} size={9} anchor="end">
        τyz
      </Label>

      {/* ---- z face (toward the viewer) ---- */}
      <Arrow x1={79} y1={131} x2={30} y2={170} className={C.accent} width={1.7} head={7} />
      <Label x={22} y={180} className={C.accent} size={10} anchor="start" bold>
        σzz
      </Label>

      {/* ---- axis triad ---- */}
      <Arrow x1={190} y1={186} x2={212} y2={186} className={C.muted} width={1} head={5} />
      <Arrow x1={190} y1={186} x2={190} y2={166} className={C.muted} width={1} head={5} />
      <Arrow x1={190} y1={186} x2={173} y2={199} className={C.muted} width={1} head={5} />
      <Label x={216} y={186} className={C.muted} size={9} italic anchor="start">
        x
      </Label>
      <Label x={190} y={158} className={C.muted} size={9} italic>
        y
      </Label>
      <Label x={168} y={205} className={C.muted} size={9} italic anchor="end">
        z
      </Label>

      {/* ---- the tensor as a matrix ---- */}
      <Label x={307} y={34} className={C.solid} size={11} bold>
        {d('Tensor de Cauchy', 'Cauchy stress tensor')}
      </Label>
      <g className={C.solid} stroke="currentColor" strokeWidth={1.3} fill="none">
        <path d="M250 54 L242 54 L242 150 L250 150" />
        <path d="M364 54 L372 54 L372 150 L364 150" />
      </g>

      {/* Faint links between the pairs symmetry makes equal. */}
      <g className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 3">
        <line x1={col[1]} y1={row[0]} x2={col[0]} y2={row[1]} />
        <line x1={col[2]} y1={row[0]} x2={col[0]} y2={row[2]} />
        <line x1={col[2]} y1={row[1]} x2={col[1]} y2={row[2]} />
      </g>

      {[
        ['σxx', 'τxy', 'τxz'],
        ['τyx', 'σyy', 'τyz'],
        ['τzx', 'τzy', 'σzz'],
      ].map((cells, r) =>
        cells.map((t, c) => (
          <Label
            key={`${r}-${c}`}
            x={col[c]}
            y={row[r]}
            className={r === c ? C.accent : C.warm}
            size={12}
            bold={r === c}
          >
            {t}
          </Label>
        )),
      )}

      <Label x={307} y={172} className={C.accent} size={13} bold>
        τij = τji
      </Label>
      <Label x={307} y={192} className={C.muted} size={9}>
        {d('⇒ 6 componentes independientes', '⇒ 6 independent components')}
      </Label>
    </Svg>
  )
}

/**
 * Normal strain versus shear strain — and the factor of two that separates
 * engineering shear strain from the tensor component.
 */
function StrainDeformation() {
  const d = useDgText()

  // Simple symmetric shear: u = a·y, v = a·x with a = 0.2 on an 80 px square.
  const sheared = polyline([
    [252, 160],
    [332, 144],
    [348, 64],
    [268, 80],
  ])

  return (
    <Svg
      width={404}
      height={224}
      title={d(
        'Deformación normal y deformación cortante en un elemento diferencial',
        'Normal strain and shear strain on a differential element',
      )}
    >
      {/* ================= normal strain ================= */}
      <Label x={100} y={26} className={C.solid} size={11} bold>
        {d('Deformación normal', 'Normal strain')}
      </Label>

      <rect
        x={44}
        y={70}
        width={90}
        height={90}
        className={C.ghost}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <rect
        x={44}
        y={77}
        width={112}
        height={83}
        className={C.warm}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.6}
      />
      <Arrow x1={160} y1={118} x2={184} y2={118} className={C.load} width={1.5} head={6} />
      <Arrow x1={40} y1={118} x2={16} y2={118} className={C.load} width={1.5} head={6} />

      <DimArrow x1={44} y1={176} x2={134} y2={176} />
      <DimArrow x1={134} y1={176} x2={156} y2={176} className={C.warm} />
      <Label x={89} y={188} className={C.muted} size={9} italic>
        L
      </Label>
      <Label x={152} y={188} className={C.warm} size={9} italic anchor="start">
        ΔL
      </Label>
      <Label x={100} y={208} className={C.accent} size={11}>
        εxx = ΔL / L = ∂u/∂x
      </Label>

      {/* ================= shear strain ================= */}
      <Label x={300} y={26} className={C.solid} size={11} bold>
        {d('Deformación cortante', 'Shear strain')}
      </Label>

      <rect
        x={252}
        y={80}
        width={80}
        height={80}
        className={C.ghost}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <path
        d={`${sheared} Z`}
        className={C.warm}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />

      {/* Angle changes at the corner that started out square. */}
      <path
        d="M292 160 A40 40 0 0 0 291.2 152"
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
      />
      <path
        d="M252 120 A40 40 0 0 0 259.8 120.8"
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
      />
      <Label x={298} y={150} className={C.accent} size={9} anchor="start">
        θ₁
      </Label>
      <Label x={248} y={112} className={C.accent} size={9} anchor="end">
        θ₂
      </Label>
      <Label x={300} y={190} className={C.accent} size={11}>
        γxy = θ₁ + θ₂ = ∂u/∂y + ∂v/∂x
      </Label>
      <Label x={300} y={208} className={C.load} size={11} bold>
        εxy = γxy / 2
      </Label>
    </Svg>
  )
}

/** Mohr's circle: every cutting plane through a point, drawn as one circle. */
function MohrCircle() {
  const d = useDgText()

  const cx = 212
  const cy = 160
  const R = 62
  // One face of the element, at −50° on the circle.
  const a = (-50 * Math.PI) / 180
  const px = cx + R * Math.cos(a)
  const py = cy + R * Math.sin(a)
  const qx = cx - R * Math.cos(a)
  const qy = cy - R * Math.sin(a)

  return (
    <Svg
      width={404}
      height={262}
      title={d(
        'Círculo de Mohr: esfuerzos principales, cortante máximo y ángulo 2θp',
        'Mohr’s circle: principal stresses, maximum shear and the angle 2θp',
      )}
    >
      {/* axes */}
      <Arrow x1={40} y1={cy} x2={392} y2={cy} className={C.muted} width={1.1} head={6} />
      <Arrow x1={70} y1={250} x2={70} y2={44} className={C.muted} width={1.1} head={6} />
      <Label x={388} y={174} className={C.muted} size={11} italic>
        σ
      </Label>
      <Label x={58} y={48} className={C.muted} size={11} italic anchor="end">
        τ
      </Label>

      {/* the circle */}
      <circle
        cx={cx}
        cy={cy}
        r={R}
        className={C.accent}
        fill="currentColor"
        fillOpacity={0.07}
        stroke="currentColor"
        strokeWidth={1.7}
      />

      {/* construction lines from the known face stresses */}
      <g className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 3">
        <line x1={px} y1={py} x2={px} y2={cy} />
        <line x1={qx} y1={qy} x2={qx} y2={cy} />
        <line x1={px} y1={py} x2={70} y2={py} />
      </g>
      <line
        x1={px}
        y1={py}
        x2={qx}
        y2={qy}
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.4}
        strokeDasharray="5 3"
      />
      <circle cx={px} cy={py} r={3.4} className={C.warm} fill="currentColor" />
      <circle cx={qx} cy={qy} r={3.4} className={C.warm} fill="currentColor" />
      <Label x={px + 6} y={py - 10} className={C.warm} size={9} anchor="start">
        (σx, τxy)
      </Label>
      <Label x={qx - 6} y={qy + 12} className={C.warm} size={9} anchor="end">
        (σy, −τxy)
      </Label>
      <Label x={64} y={py} className={C.muted} size={9} anchor="end">
        τxy
      </Label>

      {/* principal stresses */}
      <circle cx={cx - R} cy={cy} r={3.4} className={C.load} fill="currentColor" />
      <circle cx={cx + R} cy={cy} r={3.4} className={C.load} fill="currentColor" />
      <Label x={cx - R} y={cy + 16} className={C.load} size={11} bold>
        σ₂
      </Label>
      <Label x={cx + R} y={cy + 16} className={C.load} size={11} bold>
        σ₁
      </Label>
      <Label x={cx} y={cy + 16} className={C.muted} size={9}>
        σprom
      </Label>
      <circle cx={cx} cy={cy} r={2} className={C.muted} fill="currentColor" />

      {/* radius = maximum shear */}
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy - R} className={C.fixed} width={1.4} head={6} />
      <Label x={cx + 6} y={cy - R + 6} className={C.fixed} size={9} anchor="start">
        R = τmax
      </Label>

      {/* 2θp */}
      <path
        d="M238 160 A26 26 0 0 0 228.7 140.1"
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
      />
      <Label x={246} y={148} className={C.accent} size={9} anchor="start">
        2θp
      </Label>

      {/* element aligned with the principal directions */}
      <g transform="translate(336 72) rotate(-25)">
        <rect
          x={-21}
          y={-21}
          width={42}
          height={42}
          className={C.load}
          fill="currentColor"
          fillOpacity={0.1}
          stroke="currentColor"
          strokeWidth={1.4}
        />
        <Arrow x1={21} y1={0} x2={44} y2={0} className={C.load} width={1.3} head={6} />
        <Arrow x1={-21} y1={0} x2={-44} y2={0} className={C.load} width={1.3} head={6} />
        <Arrow x1={0} y1={-21} x2={0} y2={-40} className={C.load} width={1.3} head={6} />
        <Arrow x1={0} y1={21} x2={0} y2={40} className={C.load} width={1.3} head={6} />
      </g>
      <Label x={336} y={128} className={C.load} size={9}>
        {d('planos principales: τ = 0', 'principal planes: τ = 0')}
      </Label>

      <Label x={202} y={252} className={C.muted} size={9}>
        {d(
          'Cada punto del círculo es un plano de corte distinto por el mismo punto material',
          'Every point on the circle is a different cutting plane through the same material point',
        )}
      </Label>
    </Svg>
  )
}

/** Yield surfaces in the σ1–σ2 plane (plane stress, σ3 = 0). */
function YieldSurfaces() {
  const d = useDgText()

  const ox = 150
  const oy = 132
  const s = 62
  const X = (v: number) => ox + s * v
  const Y = (v: number) => oy - s * v

  // von Mises: σ1 = cos t + sin t/√3, σ2 = cos t − sin t/√3
  const r3 = Math.sqrt(3)
  const mises = plot(
    (t) => [X(Math.cos(t) + Math.sin(t) / r3), Y(Math.cos(t) - Math.sin(t) / r3)],
    0,
    Math.PI * 2,
    120,
  )

  const tresca = polyline(
    ([
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 0],
      [-1, -1],
      [0, -1],
    ] as [number, number][]).map(([a, b]) => [X(a), Y(b)] as [number, number]),
  )

  const st = 0.3
  const sc = 1.35
  const mc = polyline(
    ([
      [st, st],
      [st, 0],
      [0, -sc],
      [-sc, -sc],
      [-sc, 0],
      [0, st],
    ] as [number, number][]).map(([a, b]) => [X(a), Y(b)] as [number, number]),
  )

  const legend: { c: string; es: string; en: string }[] = [
    { c: C.accent, es: 'von Mises — dúctil', en: 'von Mises — ductile' },
    { c: C.warm, es: 'Tresca — conservador', en: 'Tresca — conservative' },
    { c: C.load, es: 'Mohr–Coulomb — frágil', en: 'Mohr–Coulomb — brittle' },
  ]

  return (
    <Svg
      width={404}
      height={258}
      title={d(
        'Superficies de fluencia de von Mises, Tresca y Mohr–Coulomb en esfuerzo plano',
        'Yield surfaces of von Mises, Tresca and Mohr–Coulomb in plane stress',
      )}
    >
      <Arrow x1={52} y1={oy} x2={240} y2={oy} className={C.muted} width={1} head={6} />
      <Arrow x1={ox} y1={232} x2={ox} y2={38} className={C.muted} width={1} head={6} />
      <Label x={244} y={oy + 12} className={C.muted} size={10} italic anchor="start">
        σ₁
      </Label>
      <Label x={ox + 10} y={34} className={C.muted} size={10} italic anchor="start">
        σ₂
      </Label>

      <path
        d={`${mc} Z`}
        className={C.load}
        fill="currentColor"
        fillOpacity={0.07}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d={`${mises} Z`}
        className={C.accent}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.9}
      />
      <path
        d={`${tresca} Z`}
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeDasharray="5 3"
        strokeLinejoin="round"
      />

      <Label x={ox + 26} y={oy - 18} className={C.accent} size={9} anchor="start">
        {d('elástico', 'elastic')}
      </Label>

      {legend.map((l, i) => (
        <g key={i}>
          <line
            x1={258}
            y1={62 + i * 26}
            x2={286}
            y2={62 + i * 26}
            className={l.c}
            stroke="currentColor"
            strokeWidth={2.2}
          />
          <Label x={292} y={62 + i * 26} className={l.c} size={9.5} anchor="start">
            {d(l.es, l.en)}
          </Label>
        </g>
      ))}

      <Label x={258} y={150} className={C.muted} size={9} anchor="start">
        σ₃ = 0
      </Label>
      <Label x={258} y={166} className={C.muted} size={9} anchor="start">
        {d('dentro ⇒ elástico', 'inside ⇒ elastic')}
      </Label>
      <Label x={258} y={182} className={C.muted} size={9} anchor="start">
        {d('fuera ⇒ fluye', 'outside ⇒ yields')}
      </Label>

      <Label x={202} y={248} className={C.muted} size={9}>
        {d(
          'Tresca va inscrito en von Mises: hasta un 15 % más conservador en corte puro',
          'Tresca is inscribed in von Mises: up to 15 % more conservative in pure shear',
        )}
      </Label>
    </Svg>
  )
}

/** When a 3-D problem collapses to 2-D — and which way it collapses. */
function PlaneStressStrain() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={232}
      title={d(
        'Esfuerzo plano en una chapa delgada frente a deformación plana en un cuerpo largo',
        'Plane stress in a thin sheet versus plane strain in a long body',
      )}
    >
      {/* ================= plane stress ================= */}
      <Label x={100} y={24} className={C.accent} size={11} bold>
        {d('Esfuerzo plano', 'Plane stress')}
      </Label>

      <path
        d="M40 66 L150 66 L166 53 L56 53 Z"
        className={C.line}
        fill="currentColor"
        fillOpacity={0.14}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <path
        d="M150 66 L166 53 L166 153 L150 166 Z"
        className={C.line}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <rect
        x={40}
        y={66}
        width={110}
        height={100}
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.06}
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <circle
        cx={95}
        cy={116}
        r={17}
        className={C.solid}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
      />

      <Arrow x1={36} y1={116} x2={10} y2={116} className={C.load} width={1.6} head={7} />
      <Arrow x1={170} y1={103} x2={196} y2={103} className={C.load} width={1.6} head={7} />

      <DimArrow x1={152} y1={46} x2={168} y2={33} />
      <Label x={176} y={32} className={C.muted} size={9} italic anchor="start">
        t
      </Label>
      <Label x={100} y={182} className={C.muted} size={9}>
        {d('t ≪ dimensiones en el plano', 't ≪ in-plane dimensions')}
      </Label>
      <Label x={100} y={200} className={C.accent} size={10} bold>
        σzz = τxz = τyz = 0
      </Label>
      <Label x={100} y={216} className={C.muted} size={9}>
        {d('εzz ≠ 0 — la chapa adelgaza libremente', 'εzz ≠ 0 — the sheet is free to thin')}
      </Label>

      {/* ================= plane strain ================= */}
      <Label x={306} y={24} className={C.fixed} size={11} bold>
        {d('Deformación plana', 'Plane strain')}
      </Label>

      {/* far cross-section */}
      <path
        d="M306 136 L306 62 L332 62 L356 136 Z"
        className={C.ghost}
        fill="currentColor"
        fillOpacity={0.12}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      {/* extrusion edges */}
      <g className={C.line} stroke="currentColor" strokeWidth={1.2}>
        <line x1={236} y1={96} x2={306} y2={62} />
        <line x1={262} y1={96} x2={332} y2={62} />
        <line x1={236} y1={170} x2={306} y2={136} />
        <line x1={286} y1={170} x2={356} y2={136} />
      </g>
      {/* near cross-section */}
      <path
        d="M236 170 L236 96 L262 96 L286 170 Z"
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {/* highlighted unit slice */}
      <path
        d="M264 156 L264 82 L290 82 L314 156 Z"
        className={C.accent}
        fill="currentColor"
        fillOpacity={0.16}
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinejoin="round"
        strokeDasharray="4 3"
      />

      <DimArrow x1={250} y1={182} x2={320} y2={148} />
      <Label x={296} y={176} className={C.muted} size={9} italic anchor="start">
        L
      </Label>

      <Label x={306} y={200} className={C.fixed} size={10} bold>
        εzz = γxz = γyz = 0
      </Label>
      <Label x={306} y={216} className={C.muted} size={9}>
        {d('σzz = ν(σxx + σyy) ≠ 0', 'σzz = ν(σxx + σyy) ≠ 0')}
      </Label>
    </Svg>
  )
}

export const mechanicsDiagrams: DiagramRegistry = {
  'stress-cube': StressCube,
  'strain-deformation': StrainDeformation,
  'mohr-circle': MohrCircle,
  'yield-surfaces': YieldSurfaces,
  'plane-stress-strain': PlaneStressStrain,
}
