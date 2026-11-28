import { Arrow, C, DimArrow, Label, Node, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/** The element zoo, grouped by the dimension of the thing being represented. */
function ElementFamily() {
  const d = useDgText()

  const caption = (x: number, y: number, es: string, en: string, subEs: string, subEn: string) => (
    <>
      <Label x={x} y={y} className={C.solid} size={9.5} bold>
        {d(es, en)}
      </Label>
      <Label x={x} y={y + 14} className={C.muted} size={8.5}>
        {d(subEs, subEn)}
      </Label>
    </>
  )

  return (
    <Svg
      width={404}
      height={252}
      title={d(
        'Familias de elementos finitos: 1D, 2D y 3D',
        'Finite element families: 1-D, 2-D and 3-D',
      )}
    >
      {[
        { x: 66, t: '1D' },
        { x: 202, t: '2D' },
        { x: 332, t: '3D' },
      ].map((h) => (
        <g key={h.t}>
          <Label x={h.x} y={20} className={C.accent} size={12} bold>
            {h.t}
          </Label>
          <line
            x1={h.x - 44}
            y1={30}
            x2={h.x + 44}
            y2={30}
            className={C.ghost}
            stroke="currentColor"
            strokeWidth={1}
          />
        </g>
      ))}

      {/* ---------- 1-D ---------- */}
      <line x1={30} y1={76} x2={102} y2={76} className={C.solid} stroke="currentColor" strokeWidth={2.4} />
      <Node x={30} y={76} />
      <Node x={102} y={76} />
      <Arrow x1={108} y1={76} x2={128} y2={76} className={C.load} width={1.2} head={5} />
      <Arrow x1={24} y1={76} x2={4} y2={76} className={C.load} width={1.2} head={5} />
      {caption(66, 116, 'Barra (2 nodos)', 'Truss (2 nodes)', 'solo fuerza axial', 'axial force only')}

      <path
        d="M30 174 Q66 150 102 174"
        className={C.ghost}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <line x1={30} y1={174} x2={102} y2={174} className={C.solid} stroke="currentColor" strokeWidth={2.4} />
      <Node x={30} y={174} />
      <Node x={102} y={174} />
      <path
        d="M18 174 A12 12 0 0 0 30 162"
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
      />
      <path
        d="M114 174 A12 12 0 0 1 102 162"
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
      />
      {caption(66, 222, 'Viga (2 nodos)', 'Beam (2 nodes)', 'flexión, cortante, torsión', 'bending, shear, torsion')}

      {/* ---------- 2-D ---------- */}
      <path
        d="M168 100 L236 100 L202 46 Z"
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.09}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <Node x={168} y={100} />
      <Node x={236} y={100} />
      <Node x={202} y={46} />
      {caption(202, 116, 'Triángulo (3 nodos)', 'Triangle (3 nodes)', 'CST: deformación constante', 'CST: constant strain')}

      <rect
        x={170}
        y={144}
        width={64}
        height={56}
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.09}
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <Node x={170} y={144} />
      <Node x={234} y={144} />
      <Node x={234} y={200} />
      <Node x={170} y={200} />
      {caption(202, 222, 'Cuadrilátero (4 nodos)', 'Quad (4 nodes)', 'mucho mejor en flexión', 'far better in bending')}

      {/* ---------- 3-D ---------- */}
      <g className={C.solid} stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinejoin="round">
        <path d="M300 100 L362 100 L322 44 Z" fill="currentColor" fillOpacity={0.09} />
        <line x1={300} y1={100} x2={338} y2={78} />
        <line x1={362} y1={100} x2={338} y2={78} />
        <line x1={322} y1={44} x2={338} y2={78} strokeDasharray="4 3" />
      </g>
      <Node x={300} y={100} />
      <Node x={362} y={100} />
      <Node x={322} y={44} />
      <Node x={338} y={78} />
      {caption(332, 116, 'Tetraedro (4 nodos)', 'Tetrahedron (4 nodes)', 'mallado automático', 'meshes automatically')}

      <g className={C.solid} stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinejoin="round">
        <rect x={302} y={158} width={50} height={44} fill="currentColor" fillOpacity={0.09} />
        <path d="M324 140 L374 140 L374 184 L352 184" />
        <line x1={302} y1={158} x2={324} y2={140} />
        <line x1={352} y1={158} x2={374} y2={140} />
        <line x1={352} y1={202} x2={374} y2={184} />
        <path d="M302 202 L324 184 L374 184" strokeDasharray="4 3" />
        <line x1={324} y1={184} x2={324} y2={140} strokeDasharray="4 3" />
      </g>
      {[
        [302, 158],
        [352, 158],
        [352, 202],
        [302, 202],
        [324, 140],
        [374, 140],
        [374, 184],
        [324, 184],
      ].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={3} />
      ))}
      {caption(332, 222, 'Hexaedro (8 nodos)', 'Hexahedron (8 nodes)', 'más preciso, más caro de mallar', 'more accurate, costlier to mesh')}
    </Svg>
  )
}

/** Truss versus beam: the rotational degree of freedom is the whole story. */
function BeamElementDof() {
  const d = useDgText()

  const dofPair = (x: number, label1: string, label2: string, anchorRight: boolean) => (
    <>
      <Arrow x1={x} y1={100} x2={x + 34} y2={100} className={C.accent} width={1.5} head={6} />
      <Label x={x + 26} y={90} className={C.accent} size={9.5} italic>
        {label1}
      </Label>
      <Arrow x1={x} y1={100} x2={x} y2={134} className={C.accent} width={1.5} head={6} />
      <Label
        x={anchorRight ? x + 8 : x - 8}
        y={138}
        className={C.accent}
        size={9.5}
        italic
        anchor={anchorRight ? 'start' : 'end'}
      >
        {label2}
      </Label>
    </>
  )

  const rotation = (x: number, label: string) => (
    <>
      <path
        d={`M${x - 18} 100 A18 18 0 0 1 ${x + 18} 100`}
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
      />
      <Arrow x1={x + 18} y1={92} x2={x + 18} y2={102} className={C.warm} width={1.4} head={6} />
      <Label x={x} y={72} className={C.warm} size={9.5} italic>
        {label}
      </Label>
    </>
  )

  return (
    <Svg
      width={404}
      height={222}
      title={d(
        'Grados de libertad de un elemento barra frente a un elemento viga',
        'Degrees of freedom of a truss element versus a beam element',
      )}
    >
      <line x1={218} y1={40} x2={218} y2={196} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="4 4" />

      {/* ---------- truss ---------- */}
      <Label x={110} y={26} className={C.solid} size={11} bold>
        {d('Barra (truss)', 'Truss')}
      </Label>
      <line x1={60} y1={100} x2={160} y2={100} className={C.solid} stroke="currentColor" strokeWidth={2.6} />
      <Node x={60} y={100} r={5} hollow />
      <Node x={160} y={100} r={5} hollow />
      {dofPair(60, 'u₁', 'v₁', false)}
      {dofPair(160, 'u₂', 'v₂', true)}
      <Label x={110} y={164} className={C.muted} size={9}>
        {d('2 GDL/nodo en 2D · 3 en 3D', '2 DOF/node in 2-D · 3 in 3-D')}
      </Label>
      <Label x={110} y={180} className={C.load} size={9} bold>
        {d('no transmite momento', 'carries no moment')}
      </Label>

      {/* ---------- beam ---------- */}
      <Label x={302} y={26} className={C.solid} size={11} bold>
        {d('Viga (beam)', 'Beam')}
      </Label>
      <path
        d="M250 100 Q300 118 350 100"
        className={C.ghost}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <line x1={250} y1={100} x2={350} y2={100} className={C.solid} stroke="currentColor" strokeWidth={2.6} />
      <Node x={250} y={100} r={5} />
      <Node x={350} y={100} r={5} />
      {dofPair(250, 'u₁', 'v₁', false)}
      {dofPair(350, 'u₂', 'v₂', true)}
      {rotation(250, 'θ₁')}
      {rotation(350, 'θ₂')}
      <Label x={302} y={164} className={C.muted} size={9}>
        {d('3 GDL/nodo en 2D · 6 en 3D', '3 DOF/node in 2-D · 6 in 3-D')}
      </Label>
      <Label x={302} y={180} className={C.fixed} size={9} bold>
        {d('la rotación transmite el momento', 'the rotation carries the moment')}
      </Label>

      <Label x={202} y={210} className={C.muted} size={9}>
        {d(
          'Un modelo de barras con cargas transversales es un mecanismo: matriz singular',
          'A truss model under transverse load is a mechanism: singular matrix',
        )}
      </Label>
    </Svg>
  )
}

/** What a shell element replaces, and the Kirchhoff / Mindlin kinematic split. */
function ShellElement() {
  const d = useDgText()

  // Left panel: a curved shell band of thickness 18 about y = f(x).
  const f = (x: number) => 76 + 0.0022 * (x - 24) ** 2
  const fp = (x: number) => 0.0044 * (x - 24)
  const off = (x: number, s: number): [number, number] => {
    const p = fp(x)
    const n = Math.hypot(1, p)
    return [x + (s * p) / n, f(x) - s / n]
  }

  const mid = plot((x) => [x, f(x)], 24, 186, 48)
  const top = plot((x) => off(x, 9), 24, 186, 48)
  const bot = plot((x) => off(x, -9), 24, 186, 48)

  return (
    <Svg
      width={404}
      height={234}
      title={d(
        'Elemento de cáscara: superficie media con espesor, y la cinemática a través del espesor',
        'Shell element: a midsurface with thickness, and the through-thickness kinematics',
      )}
    >
      {/* ---------- what a shell is ---------- */}
      <Label x={105} y={24} className={C.solid} size={11} bold>
        {d('Cáscara = superficie media + t', 'Shell = midsurface + t')}
      </Label>

      <g className={C.solid} stroke="currentColor" strokeWidth={1.5} fill="none">
        <path d={top} />
        <path d={bot} />
        <line x1={24} y1={67} x2={24} y2={85} />
        <line x1={191.2} y1={126.4} x2={180.8} y2={141} />
      </g>
      <path d={mid} className={C.accent} fill="none" stroke="currentColor" strokeWidth={1.6} strokeDasharray="5 3" />
      <Node x={150} y={f(150)} r={4} />

      <DimArrow x1={102.9} y1={80.2} x2={97.1} y2={97.2} />
      <Label x={112} y={84} className={C.muted} size={10} italic anchor="start">
        t
      </Label>
      <Label x={36} y={128} className={C.accent} size={9} anchor="start">
        {d('superficie media', 'midsurface')}
      </Label>

      <Label x={105} y={186} className={C.accent} size={10} bold>
        {d('la malla vive en la superficie media', 'the mesh lives on the midsurface')}
      </Label>
      <Label x={105} y={204} className={C.muted} size={9}>
        {d('el espesor es una propiedad, no geometría', 'thickness is a property, not geometry')}
      </Label>
      <Label x={105} y={220} className={C.muted} size={9}>
        {d('5–6 GDL por nodo · membrana + flexión', '5–6 DOF per node · membrane + bending')}
      </Label>

      {/* ---------- through-thickness kinematics ---------- */}
      <Label x={305} y={24} className={C.solid} size={11} bold>
        {d('Cinemática del espesor', 'Through-thickness kinematics')}
      </Label>

      <g className={C.ghost} stroke="currentColor" strokeWidth={1.2} strokeDasharray="4 3">
        <line x1={222} y1={100} x2={392} y2={100} />
        <line x1={320} y1={86} x2={320} y2={114} />
      </g>
      <path
        d={plot((x) => [x, 96 + 0.0016 * (x - 222) ** 2], 222, 392, 48)}
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
      />
      <Label x={250} y={118} className={C.warm} size={9} italic anchor="start">
        w(x)
      </Label>

      {/* normal to the deformed midsurface — Kirchhoff */}
      <line
        x1={324.2}
        y1={98}
        x2={315.8}
        y2={124.8}
        className={C.accent}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="4 3"
      />
      {/* the fibre as it actually rotates — Mindlin */}
      <line
        x1={328.9}
        y1={100.6}
        x2={311.1}
        y2={122.2}
        className={C.load}
        stroke="currentColor"
        strokeWidth={1.8}
      />
      <Node x={320} y={111.4} r={3} />
      <path
        d="M326.6 90.4 A22 22 0 0 1 334 94.4"
        className={C.load}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
      />
      <Label x={344} y={88} className={C.load} size={10} italic anchor="start">
        γ
      </Label>

      <Label x={305} y={186} className={C.accent} size={10} bold>
        {d('Kirchhoff (delgada): γ = 0', 'Kirchhoff (thin): γ = 0')}
      </Label>
      <Label x={305} y={204} className={C.load} size={10} bold>
        {d('Mindlin–Reissner (gruesa): γ ≠ 0', 'Mindlin–Reissner (thick): γ ≠ 0')}
      </Label>
      <Label x={305} y={220} className={C.muted} size={9}>
        {d('usa la gruesa si t/L > 1/20', 'use the thick theory if t/L > 1/20')}
      </Label>
    </Svg>
  )
}

/** Linear versus quadratic: geometry fidelity above, field fidelity below. */
function ElementOrder() {
  const d = useDgText()

  const exact = (x0: number) =>
    plot((s) => [x0 + 135 * s, 224 - 60 * (0.25 + 0.75 * s * s)], 0, 1, 40)

  const steps = polyline([
    [40, 207.8],
    [85, 207.8],
    [85, 197.8],
    [130, 197.8],
    [130, 177.8],
    [175, 177.8],
  ])

  const piecewise = polyline([
    [236, 209],
    [281, 204],
    [326, 189],
    [371, 164],
  ])

  return (
    <Svg
      width={404}
      height={266}
      title={d(
        'Elemento lineal frente a elemento cuadrático: geometría y campo de esfuerzos',
        'Linear versus quadratic element: geometry and stress field',
      )}
    >
      <Label x={105} y={22} className={C.solid} size={11} bold>
        {d('Lineal — 4 nodos', 'Linear — 4 nodes')}
      </Label>
      <Label x={300} y={22} className={C.solid} size={11} bold>
        {d('Cuadrático — 8 nodos', 'Quadratic — 8 nodes')}
      </Label>

      {/* ---------- geometry ---------- */}
      <path
        d="M128 54 Q168 90 128 126"
        className={C.ghost}
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth={1.4}
        strokeDasharray="4 3"
      />
      <rect
        x={46}
        y={54}
        width={82}
        height={72}
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.08}
        stroke="currentColor"
        strokeWidth={1.6}
      />
      {[
        [46, 54],
        [128, 54],
        [128, 126],
        [46, 126],
      ].map(([x, y], i) => (
        <Node key={i} x={x} y={y} />
      ))}
      <Label x={158} y={92} className={C.load} size={9} anchor="start">
        {d('hueco', 'gap')}
      </Label>

      <path
        d="M238 54 L320 54 Q360 90 320 126 L238 126 Z"
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.08}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {[
        [238, 54],
        [320, 54],
        [320, 126],
        [238, 126],
      ].map(([x, y], i) => (
        <Node key={i} x={x} y={y} />
      ))}
      {[
        [279, 54],
        [279, 126],
        [238, 90],
        [340, 90],
      ].map(([x, y], i) => (
        <Node key={`m${i}`} x={x} y={y} r={3.4} className={C.warm} hollow />
      ))}
      <Label x={279} y={42} className={C.warm} size={9}>
        {d('nodos intermedios', 'midside nodes')}
      </Label>

      <Label x={105} y={144} className={C.muted} size={9}>
        {d('aristas rectas: la geometría se faceta', 'straight edges: geometry is faceted')}
      </Label>
      <Label x={300} y={144} className={C.muted} size={9}>
        {d('aristas curvas: sigue el contorno', 'curved edges: follows the boundary')}
      </Label>

      {/* ---------- the field ---------- */}
      {[40, 236].map((x0, k) => (
        <g key={k}>
          <Arrow x1={x0 - 10} y1={224} x2={x0 + 148} y2={224} className={C.muted} width={1} head={5} />
          <Arrow x1={x0 - 10} y1={228} x2={x0 - 10} y2={158} className={C.muted} width={1} head={5} />
          <Label x={x0 - 16} y={160} className={C.muted} size={9} italic anchor="end">
            σ
          </Label>
          <g className={C.ghost} stroke="currentColor" strokeWidth={0.9} strokeDasharray="3 3">
            <line x1={x0 + 45} y1={224} x2={x0 + 45} y2={166} />
            <line x1={x0 + 90} y1={224} x2={x0 + 90} y2={166} />
          </g>
          <path d={exact(x0)} className={C.ghost} fill="none" stroke="currentColor" strokeWidth={1.6} />
        </g>
      ))}
      <path d={steps} className={C.load} fill="none" stroke="currentColor" strokeWidth={1.9} />
      <path d={piecewise} className={C.accent} fill="none" stroke="currentColor" strokeWidth={1.9} />

      <Label x={105} y={244} className={C.load} size={9} bold>
        {d('ε constante: contorno escalonado', 'ε constant: stair-stepped contour')}
      </Label>
      <Label x={300} y={244} className={C.accent} size={9} bold>
        {d('ε lineal: sigue la solución', 'ε linear: tracks the solution')}
      </Label>
      <Label x={202} y={260} className={C.muted} size={9}>
        {d('3 elementos en los dos casos — la curva gris es la solución exacta', 'three elements in both cases — the grey curve is the exact solution')}
      </Label>
    </Svg>
  )
}

/** Shear locking: a straight-edged element cannot bend, so it shears instead. */
function ShearLocking() {
  const d = useDgText()

  const na = (x: number) => 116 - 0.002 * (x - 104) ** 2
  const nap = (x: number) => -0.004 * (x - 104)
  const edge = (s: number) =>
    plot(
      (x) => {
        const p = nap(x)
        const n = Math.hypot(1, p)
        return [x + (s * p) / n, na(x) - s / n]
      },
      34,
      174,
      44,
    )
  const fibre = (x: number) => {
    const p = nap(x)
    const n = Math.hypot(1, p)
    return {
      x1: x + (30 * p) / n,
      y1: na(x) - 30 / n,
      x2: x - (30 * p) / n,
      y2: na(x) + 30 / n,
    }
  }

  return (
    <Svg
      width={404}
      height={256}
      title={d(
        'Bloqueo por cortante: flexión real frente a lo que puede representar un elemento lineal',
        'Shear locking: true bending versus what a linear element can represent',
      )}
    >
      <Label x={104} y={26} className={C.solid} size={11} bold>
        {d('Flexión real', 'True bending')}
      </Label>
      <Label x={300} y={26} className={C.solid} size={11} bold>
        {d('Elemento lineal (Q4)', 'Linear element (Q4)')}
      </Label>

      {/* ---------- real bending ---------- */}
      <rect
        x={34}
        y={86}
        width={140}
        height={60}
        className={C.ghost}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <g className={C.solid} stroke="currentColor" strokeWidth={1.7} fill="none">
        <path d={edge(30)} />
        <path d={edge(-30)} />
      </g>
      <path d={edge(0)} className={C.ghost} fill="none" stroke="currentColor" strokeWidth={1.1} strokeDasharray="3 3" />
      {[50, 104, 158].map((x) => {
        const l = fibre(x)
        return (
          <line
            key={x}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            className={C.accent}
            stroke="currentColor"
            strokeWidth={1.5}
          />
        )
      })}
      <rect x={104} y={110} width={11} height={11} className={C.fixed} fill="none" stroke="currentColor" strokeWidth={1.2} />

      {/* ---------- linear element ---------- */}
      <rect
        x={230}
        y={86}
        width={140}
        height={60}
        className={C.ghost}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <path
        d="M216 86 L384 86 L356 146 L244 146 Z"
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.07}
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <g className={C.load} stroke="currentColor" strokeWidth={1.5} fill="none">
        <path d="M216 86 L244 146" />
        <path d="M384 86 L356 146" />
      </g>
      <path d="M240 86 A24 24 0 0 0 226.2 107.8" className={C.load} fill="none" stroke="currentColor" strokeWidth={1.3} />
      <Label x={248} y={100} className={C.load} size={9} anchor="start">
        90° − γ
      </Label>
      <Arrow x1={300} y1={70} x2={340} y2={70} className={C.muted} width={1} head={5} />
      <Arrow x1={300} y1={70} x2={260} y2={70} className={C.muted} width={1} head={5} />
      <Label x={300} y={60} className={C.muted} size={9}>
        {d('aristas obligadas a seguir rectas', 'edges forced to stay straight')}
      </Label>

      <Label x={104} y={182} className={C.fixed} size={10} bold>
        γ = 0
      </Label>
      <Label x={104} y={200} className={C.muted} size={9}>
        {d('las fibras giran y siguen ⊥', 'fibres rotate and stay ⊥')}
      </Label>
      <Label x={300} y={182} className={C.load} size={10} bold>
        {d('γ espurio ≠ 0', 'spurious γ ≠ 0')}
      </Label>
      <Label x={300} y={200} className={C.muted} size={9}>
        {d('el ángulo recto se pierde', 'the right angle is lost')}
      </Label>

      <Label x={202} y={228} className={C.accent} size={9.5} bold>
        {d(
          'La energía de flexión se convierte en energía de corte: el elemento sale rígido',
          'Bending energy becomes shear energy: the element comes out too stiff',
        )}
      </Label>
      <Label x={202} y={246} className={C.muted} size={9}>
        {d(
          'Remedios: integración reducida, modos incompatibles, elementos cuadráticos',
          'Fixes: reduced integration, incompatible modes, quadratic elements',
        )}
      </Label>
    </Svg>
  )
}

/** The zero-energy mode reduced integration lets through. */
function Hourglassing() {
  const d = useDgText()

  const a = 9
  const nodes: [number, number, number, number][] = []
  for (let j = 0; j <= 2; j++) {
    for (let i = 0; i <= 4; i++) {
      nodes.push([i, j, 230 + 38 * i + a * ((i + j) % 2 === 0 ? 1 : -1), 74 + 34 * j])
    }
  }
  const at = (i: number, j: number): [number, number] => {
    const n = nodes.find((p) => p[0] === i && p[1] === j)!
    return [n[2], n[3]]
  }

  return (
    <Svg
      width={404}
      height={240}
      title={d(
        'Modo de reloj de arena en elementos con integración reducida',
        'Hourglass mode in reduced-integration elements',
      )}
    >
      <Label x={90} y={26} className={C.solid} size={11} bold>
        {d('Modo de energía nula', 'Zero-energy mode')}
      </Label>
      <Label x={302} y={26} className={C.solid} size={11} bold>
        {d('En la malla', 'Across the mesh')}
      </Label>

      {/* ---------- single element ---------- */}
      <rect
        x={40}
        y={70}
        width={100}
        height={100}
        className={C.ghost}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <path
        d="M24 70 L156 70 L124 170 L56 170 Z"
        className={C.load}
        fill="currentColor"
        fillOpacity={0.09}
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      {[
        [24, 70],
        [156, 70],
        [124, 170],
        [56, 170],
      ].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={3.4} className={C.load} />
      ))}
      <g className={C.accent} stroke="currentColor" strokeWidth={1.8}>
        <line x1={84} y1={114} x2={96} y2={126} />
        <line x1={96} y1={114} x2={84} y2={126} />
      </g>
      <Label x={90} y={142} className={C.accent} size={9} bold>
        {d('ε = 0 aquí', 'ε = 0 here')}
      </Label>
      <Label x={90} y={186} className={C.accent} size={9.5} bold>
        {d('1 punto de Gauss', '1 Gauss point')}
      </Label>
      <Label x={90} y={202} className={C.muted} size={9}>
        {d('⇒ el modo no cuesta energía', '⇒ the mode costs no energy')}
      </Label>

      {/* ---------- mesh pattern ---------- */}
      <g className={C.ghost} stroke="currentColor" strokeWidth={0.9} strokeDasharray="3 3">
        {[0, 1, 2].map((j) => (
          <line key={`h${j}`} x1={230} y1={74 + 34 * j} x2={382} y2={74 + 34 * j} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`v${i}`} x1={230 + 38 * i} y1={74} x2={230 + 38 * i} y2={142} />
        ))}
      </g>
      <g className={C.load} stroke="currentColor" strokeWidth={1.5} fill="currentColor" fillOpacity={0.07}>
        {[0, 1].map((j) =>
          [0, 1, 2, 3].map((i) => {
            const p = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
            return <path key={`${i}-${j}`} d={`${polyline(p)} Z`} />
          }),
        )}
      </g>
      {nodes.map(([i, j, x, y]) => (
        <Node key={`${i}-${j}`} x={x} y={y} r={2.6} className={C.load} />
      ))}

      <Label x={302} y={168} className={C.muted} size={9}>
        {d('la malla se deforma en zigzag', 'the mesh deforms in a zig-zag')}
      </Label>
      <Label x={302} y={186} className={C.load} size={9.5} bold>
        {d('deformación sin esfuerzo', 'deformation with no stress')}
      </Label>
      <Label x={302} y={202} className={C.muted} size={9}>
        {d('control de hourglass o malla más fina', 'hourglass control or a finer mesh')}
      </Label>

      <Label x={202} y={228} className={C.accent} size={9.5} bold>
        {d(
          'La integración reducida cura el bloqueo y abre modos espurios',
          'Reduced integration cures locking and opens spurious modes',
        )}
      </Label>
    </Svg>
  )
}

export const elementsDiagrams: DiagramRegistry = {
  'element-family': ElementFamily,
  'beam-element-dof': BeamElementDof,
  'shell-element': ShellElement,
  'element-order': ElementOrder,
  'shear-locking': ShearLocking,
  hourglassing: Hourglassing,
}
