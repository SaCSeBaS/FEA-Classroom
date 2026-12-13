import {
  Arrow,
  Box,
  C,
  DimArrow,
  FixedSupport,
  Label,
  Node,
  PinSupport,
  RollerSupport,
  Svg,
  plot,
  polyline,
  useDgText,
} from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * Figures for course group A (modules 1–3: intro, review, discretization).
 * Ids are declared in `src/content/course/diagram-ids/a.ts`. Every figure uses
 * the shared primitives so it themes with `currentColor` and translates with
 * `useDgText`. Checks and values are always written out as text, never
 * conveyed by colour alone.
 */

// ---------------------------------------------------------------------------
// Module 1
// ---------------------------------------------------------------------------

/** The CAE process as a loop, with the check that belongs to each stage. */
function CaeProcess() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={226}
      title={d(
        'El proceso CAE: del problema real a la decisión, con una comprobación en cada etapa',
        'The CAE process: from the real problem to the decision, with a check at every stage',
      )}
    >
      {/* Row 1: building the model */}
      <Box x={8} y={16} w={116} h={56} label={d('Problema real', 'Real problem')} sublabel={d('pieza · uso · cargas', 'part · use · loads')} />
      <Box x={144} y={16} w={116} h={56} label={d('Modelo físico', 'Physical model')} sublabel={d('hipótesis', 'assumptions')} />
      <Box x={280} y={16} w={116} h={56} label={d('Modelo MEF', 'FE model')} sublabel={d('malla · apoyos', 'mesh · supports')} />
      <Arrow x1={126} y1={44} x2={142} y2={44} className={C.muted} width={1.4} head={6} />
      <Arrow x1={262} y1={44} x2={278} y2={44} className={C.muted} width={1.4} head={6} />
      <Arrow x1={338} y1={74} x2={338} y2={126} className={C.muted} width={1.4} head={6} />

      {/* Row 2: solving and using it */}
      <Box x={280} y={128} w={116} h={56} label={d('Solución', 'Solution')} sublabel="[K]{u} = {F}" className={C.accent} filled />
      <Box x={144} y={128} w={116} h={56} label={d('Resultados', 'Results')} sublabel={d('u · σ · reacciones', 'u · σ · reactions')} />
      <Box x={8} y={128} w={116} h={56} label={d('Decisión', 'Decision')} sublabel={d('diseño · informe', 'design · report')} />
      <Arrow x1={278} y1={156} x2={262} y2={156} className={C.muted} width={1.4} head={6} />
      <Arrow x1={142} y1={156} x2={126} y2={156} className={C.muted} width={1.4} head={6} />

      {/* Feedback loop: if a check fails, go back to the assumptions. */}
      <Arrow x1={202} y1={126} x2={202} y2={76} className={C.warm} width={1.3} head={6} dashed />
      <Label x={210} y={96} anchor="start" className={C.warm} size={9} bold>
        {d('¿no cuadra? revisa', 'doesn’t add up? revisit')}
      </Label>
      <Label x={210} y={108} anchor="start" className={C.warm} size={9} bold>
        {d('las hipótesis', 'the assumptions')}
      </Label>

      {/* The check that belongs to each stage, written out. */}
      <Label x={338} y={198} className={C.fixed} size={9} bold>
        {d('✓ convergencia', '✓ convergence')}
      </Label>
      <Label x={202} y={198} className={C.fixed} size={9} bold>
        {d('✓ equilibrio · unidades', '✓ equilibrium · units')}
      </Label>
      <Label x={202} y={212} className={C.fixed} size={9} bold>
        {d('✓ orden de magnitud', '✓ order of magnitude')}
      </Label>
      <Label x={66} y={198} className={C.fixed} size={9} bold>
        {d('✓ validación', '✓ validation')}
      </Label>
      <Label x={66} y={212} className={C.muted} size={9}>
        {d('ensayo · medición', 'test · measurement')}
      </Label>
    </Svg>
  )
}

/** A tapered bar and its stepped approximation with four constant-area elements. */
function TaperedBar() {
  const d = useDgText()
  const x0 = 50
  const x1 = 330
  const n = 4
  const w = (x1 - x0) / n
  // Drawn height is proportional to the area: 40 px ↔ 200 mm², 20 px ↔ 100 mm².
  const H = (t: number) => 40 - 20 * t
  const cy = 128
  return (
    <Svg
      width={404}
      height={196}
      title={d(
        'Barra de sección variable y su aproximación con cuatro elementos de área constante',
        'A tapered bar and its approximation with four constant-area elements',
      )}
    >
      <Label x={8} y={12} anchor="start" className={C.solid} size={11} bold>
        {d('Real: el área varía de 200 a 100 mm²', 'Real: area varies from 200 to 100 mm²')}
      </Label>
      <FixedSupport x={x0} y={45} width={56} vertical />
      <path
        d={`M${x0} ${45 - H(0) / 2} L${x1} ${45 - H(1) / 2} L${x1} ${45 + H(1) / 2} L${x0} ${45 + H(0) / 2} Z`}
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.08}
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <Arrow x1={x1 + 4} y1={45} x2={x1 + 44} y2={45} className={C.load} width={2} head={8} />
      <Label x={x1 + 30} y={32} className={C.load} size={11} bold>
        F
      </Label>

      <Label x={8} y={92} anchor="start" className={C.accent} size={11} bold>
        {d('Modelo: 4 elementos de área constante', 'Model: 4 constant-area elements')}
      </Label>
      <FixedSupport x={x0} y={cy} width={56} vertical />
      {Array.from({ length: n }, (_, i) => {
        const h = H((i + 0.5) / n)
        return (
          <rect
            key={i}
            x={x0 + i * w}
            y={cy - h / 2}
            width={w}
            height={h}
            className={C.accent}
            fill="currentColor"
            fillOpacity={0.12}
            stroke="currentColor"
            strokeWidth={1.3}
          />
        )
      })}
      {/* Ghost of the true taper over the steps. */}
      <path
        d={`M${x0} ${cy - H(0) / 2} L${x1} ${cy - H(1) / 2} M${x0} ${cy + H(0) / 2} L${x1} ${cy + H(1) / 2}`}
        className={C.muted}
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="4 3"
        fill="none"
      />
      {Array.from({ length: n + 1 }, (_, i) => (
        <Node key={i} x={x0 + i * w} y={cy} r={3} />
      ))}
      <Arrow x1={x1 + 4} y1={cy} x2={x1 + 44} y2={cy} className={C.load} width={2} head={8} />

      <Label x={8} y={172} anchor="start" className={C.solid} size={10}>
        {d('Exacto: δ = 0.1386 mm', 'Exact: δ = 0.1386 mm')}
      </Label>
      <Label x={8} y={187} anchor="start" className={C.accent} size={10} bold>
        {d('4 elementos: δ = 0.1382 mm (error 0.28 %)', '4 elements: δ = 0.1382 mm (error 0.28 %)')}
      </Label>
    </Svg>
  )
}

/** The same bar, same load, two support assumptions: two plausible but different answers. */
function TwoSupports() {
  const d = useDgText()
  const xa = 40
  const xb = 260
  const L = xb - xa
  const mid = (xa + xb) / 2
  // Normalised deflected shapes for a central point load (symmetric about mid-span).
  const fixedFixed = (t: number) => {
    const s = t <= 0.5 ? t : 1 - t
    return 4 * s * s * (3 - 4 * s)
  }
  const pinned = (t: number) => {
    const s = t <= 0.5 ? t : 1 - t
    return s * (3 - 4 * s * s)
  }

  const panel = (y0: number, kind: 'fixed' | 'pinned') => {
    const beamY = y0 + 52
    const amp = kind === 'fixed' ? 6 : 24
    const shape = kind === 'fixed' ? fixedFixed : pinned
    return (
      <g>
        <rect x={xa} y={beamY - 4} width={L} height={8} className={C.solid} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
        {kind === 'fixed' ? (
          <>
            <FixedSupport x={xa} y={beamY} width={40} vertical />
            <g transform={`translate(${2 * xb} 0) scale(-1 1)`}>
              <FixedSupport x={xb} y={beamY} width={40} vertical />
            </g>
          </>
        ) : (
          <>
            <PinSupport x={xa} y={beamY + 4} />
            <RollerSupport x={xb} y={beamY + 4} />
          </>
        )}
        <Arrow x1={mid} y1={beamY - 34} x2={mid} y2={beamY - 6} className={C.load} width={2} head={8} />
        <Label x={mid + 8} y={beamY - 26} anchor="start" className={C.load} size={10} bold>
          F = 100 N
        </Label>
        <path
          d={plot((t) => [xa + t * L, beamY + amp * shape(t)], 0, 1, 60)}
          className={C.warm}
          stroke="currentColor"
          strokeWidth={1.8}
          strokeDasharray="5 3"
          fill="none"
        />
        <Label x={286} y={beamY - 8} anchor="start" className={C.warm} size={11} bold>
          {kind === 'fixed' ? 'δ = 0.0125 mm' : 'δ = 0.050 mm'}
        </Label>
        <Label x={286} y={beamY + 10} anchor="start" className={C.solid} size={11}>
          {kind === 'fixed' ? 'σmax = 7.5 MPa' : 'σmax = 15 MPa'}
        </Label>
      </g>
    )
  }

  return (
    <Svg
      width={404}
      height={262}
      title={d(
        'La misma barra con la misma carga y dos hipótesis de apoyo: empotrada en ambos extremos o simplemente apoyada',
        'The same bar with the same load and two support assumptions: fixed at both ends or simply supported',
      )}
    >
      <Label x={8} y={12} anchor="start" className={C.solid} size={11} bold>
        {d('A · ambos extremos empotrados', 'A · both ends fixed')}
      </Label>
      {panel(10, 'fixed')}
      <Label x={8} y={132} anchor="start" className={C.solid} size={11} bold>
        {d('B · articulado + deslizante (apoyo simple)', 'B · pinned + roller (simply supported)')}
      </Label>
      {panel(130, 'pinned')}
      <Label x={202} y={250} className={C.muted} size={10}>
        {d(
          'Mismo perfil 20 × 10 mm, L = 200 mm: la flecha difiere 4 veces',
          'Same 20 × 10 mm section, L = 200 mm: deflection differs by a factor of 4',
        )}
      </Label>
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// Module 2
// ---------------------------------------------------------------------------

/** The report's cantilever and its free-body diagram with both reactions. */
function CantileverFbd() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={156}
      title={d(
        'Viga en voladizo y su diagrama de cuerpo libre con la reacción vertical y el momento de empotramiento',
        'Cantilever beam and its free-body diagram with the vertical reaction and the fixed-end moment',
      )}
    >
      {/* Left: the physical part */}
      <FixedSupport x={30} y={66} width={56} vertical />
      <rect x={30} y={60} width={140} height={12} className={C.solid} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
      <Arrow x1={166} y1={24} x2={166} y2={58} className={C.load} width={2} head={8} />
      <Label x={160} y={16} anchor="end" className={C.load} size={10} bold>
        F = 100 N
      </Label>
      <DimArrow x1={30} y1={92} x2={170} y2={92} />
      <Label x={100} y={104} className={C.muted} size={10}>
        L = 200 mm
      </Label>
      <Label x={100} y={140} className={C.solid} size={11} bold>
        {d('Pieza real', 'Real part')}
      </Label>

      <line x1={200} y1={14} x2={200} y2={146} className={C.ghost} stroke="currentColor" strokeWidth={1} />

      {/* Right: free-body diagram — the wall is replaced by what it does. */}
      <rect x={250} y={60} width={140} height={12} className={C.solid} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
      <Arrow x1={386} y1={24} x2={386} y2={58} className={C.load} width={2} head={8} />
      <Label x={380} y={16} anchor="end" className={C.load} size={10} bold>
        F
      </Label>
      <Arrow x1={258} y1={116} x2={258} y2={74} className={C.fixed} width={2} head={8} />
      <Label x={266} y={108} anchor="start" className={C.fixed} size={10} bold>
        R = 100 N ↑
      </Label>
      {/* Counter-clockwise reaction moment around the left end. */}
      <path d="M248 42 A24 24 0 0 0 242 89" className={C.fixed} stroke="currentColor" strokeWidth={1.8} fill="none" />
      <Arrow x1={238} y1={88} x2={250} y2={90} className={C.fixed} width={1.8} head={8} />
      <Label x={236} y={30} anchor="start" className={C.fixed} size={10} bold>
        M = 20 000 N·mm ↺
      </Label>
      <Label x={302} y={140} className={C.solid} size={11} bold>
        {d('Diagrama de cuerpo libre', 'Free-body diagram')}
      </Label>
    </Svg>
  )
}

/** Four-point bending: constant moment between the loads, linear stress through the depth. */
function PureBending() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={200}
      title={d(
        'Flexión en cuatro puntos: el tramo central tiene momento constante y la tensión varía linealmente con la altura',
        'Four-point bending: the central span has constant moment and the stress varies linearly through the depth',
      )}
    >
      {/* Beam, supports, loads */}
      <rect x={30} y={40} width={260} height={12} className={C.solid} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
      <PinSupport x={30} y={52} />
      <RollerSupport x={290} y={52} />
      <Arrow x1={95} y1={8} x2={95} y2={38} className={C.load} width={2} head={8} />
      <Arrow x1={225} y1={8} x2={225} y2={38} className={C.load} width={2} head={8} />
      <Label x={103} y={14} anchor="start" className={C.load} size={10} bold>
        P
      </Label>
      <Label x={233} y={14} anchor="start" className={C.load} size={10} bold>
        P
      </Label>
      <DimArrow x1={30} y1={30} x2={95} y2={30} />
      <Label x={62} y={22} className={C.muted} size={10} italic>
        a
      </Label>

      {/* Bending-moment diagram */}
      <line x1={30} y1={104} x2={290} y2={104} className={C.muted} stroke="currentColor" strokeWidth={1} />
      <path d={polyline([[30, 104], [95, 140], [225, 140], [290, 104]]) + ' Z'} className={C.accent} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.5} />
      <Label x={18} y={104} className={C.muted} size={11} italic>
        M
      </Label>
      <Label x={160} y={126} className={C.accent} size={10} bold>
        M = P·a
      </Label>
      <Label x={160} y={160} className={C.accent} size={10} bold>
        {d('tramo central: M constante → flexión pura', 'central span: constant M → pure bending')}
      </Label>

      {/* Cross-section and stress distribution */}
      <line x1={306} y1={14} x2={306} y2={186} className={C.ghost} stroke="currentColor" strokeWidth={1} />
      <rect x={318} y={40} width={16} height={60} className={C.solid} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
      <line x1={314} y1={70} x2={396} y2={70} className={C.muted} stroke="currentColor" strokeWidth={1} strokeDasharray="4 3" />
      <line x1={366} y1={36} x2={366} y2={104} className={C.muted} stroke="currentColor" strokeWidth={1} />
      <path d="M366 40 L346 40 L366 70 Z" className={C.accent} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={1.2} />
      <path d="M366 70 L386 100 L366 100 Z" className={C.load} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={1.2} />
      <Label x={350} y={30} className={C.accent} size={9} bold>
        {d('compresión', 'compression')}
      </Label>
      <Label x={402} y={112} anchor="end" className={C.load} size={9} bold>
        {d('tracción', 'tension')}
      </Label>
      <Label x={356} y={128} className={C.muted} size={9}>
        {d('eje neutro (σ = 0)', 'neutral axis (σ = 0)')}
      </Label>
      <Label x={356} y={150} className={C.solid} size={11} bold italic>
        σ = M·c / I
      </Label>
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// Module 3
// ---------------------------------------------------------------------------

/** Counting degrees of freedom in a 1-D, a 2-D and a 3-D example. */
function DofCount() {
  const d = useDgText()
  const dof = (x: number, y: number, dirs: ('x' | 'y' | 'z')[]) =>
    dirs.map((k) => {
      const [dx, dy] = k === 'x' ? [15, 0] : k === 'y' ? [0, -15] : [-10, 9]
      return <Arrow key={k} x1={x} y1={y} x2={x + dx} y2={y + dy} className={C.accent} width={1.3} head={5} />
    })

  const tri: [number, number][] = [[158, 112], [246, 112], [202, 48]]
  const tet: [number, number][] = [[290, 110], [372, 110], [338, 132], [334, 46]]

  return (
    <Svg
      width={404}
      height={170}
      title={d(
        'Conteo de grados de libertad: barra 1D con 3 GDL, armadura 2D con 6 GDL y tetraedro 3D con 12 GDL',
        'Counting degrees of freedom: 1-D bar with 3 DOF, 2-D truss with 6 DOF and 3-D tetrahedron with 12 DOF',
      )}
    >
      {/* 1-D */}
      <Label x={66} y={14} className={C.solid} size={11} bold>
        {d('1D · barra', '1-D · bar')}
      </Label>
      <line x1={18} y1={84} x2={112} y2={84} className={C.solid} stroke="currentColor" strokeWidth={2} />
      {[18, 65, 112].map((x) => (
        <g key={x}>
          {dof(x, 84, ['x'])}
          <Node x={x} y={84} />
        </g>
      ))}
      <Label x={66} y={146} className={C.muted} size={10}>
        {d('3 nodos × 1', '3 nodes × 1')}
      </Label>
      <Label x={66} y={160} className={C.accent} size={11} bold>
        {d('= 3 GDL', '= 3 DOF')}
      </Label>

      <line x1={134} y1={10} x2={134} y2={160} className={C.ghost} stroke="currentColor" strokeWidth={1} />

      {/* 2-D */}
      <Label x={202} y={14} className={C.solid} size={11} bold>
        {d('2D · armadura', '2-D · truss')}
      </Label>
      <path d={polyline([...tri, tri[0]])} className={C.solid} stroke="currentColor" strokeWidth={2} fill="none" />
      {tri.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {dof(x, y, ['x', 'y'])}
          <Node x={x} y={y} />
        </g>
      ))}
      <Label x={202} y={146} className={C.muted} size={10}>
        {d('3 nodos × 2', '3 nodes × 2')}
      </Label>
      <Label x={202} y={160} className={C.accent} size={11} bold>
        {d('= 6 GDL', '= 6 DOF')}
      </Label>

      <line x1={270} y1={10} x2={270} y2={160} className={C.ghost} stroke="currentColor" strokeWidth={1} />

      {/* 3-D */}
      <Label x={336} y={14} className={C.solid} size={11} bold>
        {d('3D · tetraedro', '3-D · tetrahedron')}
      </Label>
      <g className={C.solid} stroke="currentColor" strokeWidth={1.6} fill="none">
        <line x1={tet[0][0]} y1={tet[0][1]} x2={tet[2][0]} y2={tet[2][1]} />
        <line x1={tet[2][0]} y1={tet[2][1]} x2={tet[1][0]} y2={tet[1][1]} />
        <line x1={tet[0][0]} y1={tet[0][1]} x2={tet[3][0]} y2={tet[3][1]} />
        <line x1={tet[1][0]} y1={tet[1][1]} x2={tet[3][0]} y2={tet[3][1]} />
        <line x1={tet[2][0]} y1={tet[2][1]} x2={tet[3][0]} y2={tet[3][1]} />
        {/* Hidden back edge */}
        <line x1={tet[0][0]} y1={tet[0][1]} x2={tet[1][0]} y2={tet[1][1]} strokeDasharray="4 3" strokeWidth={1} />
      </g>
      {tet.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {dof(x, y, ['x', 'y', 'z'])}
          <Node x={x} y={y} />
        </g>
      ))}
      <Label x={336} y={146} className={C.muted} size={10}>
        {d('4 nodos × 3', '4 nodes × 3')}
      </Label>
      <Label x={336} y={160} className={C.accent} size={11} bold>
        {d('= 12 GDL', '= 12 DOF')}
      </Label>
    </Svg>
  )
}

/** A six-node, four-triangle mesh with node and element numbers, for a connectivity table. */
function Connectivity() {
  const d = useDgText()
  const n: Record<number, [number, number]> = {
    1: [60, 150],
    2: [180, 150],
    3: [300, 150],
    4: [60, 40],
    5: [180, 40],
    6: [300, 40],
  }
  const elements: [string, number[]][] = [
    ['e1', [1, 2, 5]],
    ['e2', [1, 5, 4]],
    ['e3', [2, 3, 6]],
    ['e4', [2, 6, 5]],
  ]
  const offset: Record<number, [number, number]> = {
    1: [-10, 12],
    2: [0, 14],
    3: [10, 12],
    4: [-10, -10],
    5: [0, -12],
    6: [10, -10],
  }
  return (
    <Svg
      width={404}
      height={178}
      title={d(
        'Malla de 6 nodos y 4 elementos triangulares, con números de nodo y de elemento',
        'Mesh of 6 nodes and 4 triangular elements, with node and element numbers',
      )}
    >
      <FixedSupport x={60} y={95} width={120} vertical />
      {elements.map(([name, ids]) => {
        const pts = ids.map((i) => n[i])
        const cx = pts.reduce((s, p) => s + p[0], 0) / 3
        const cy = pts.reduce((s, p) => s + p[1], 0) / 3
        return (
          <g key={name}>
            <path d={polyline([...pts, pts[0]])} className={C.accent} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.4} />
            <Label x={cx} y={cy} className={C.muted} size={11} italic bold>
              {name}
            </Label>
          </g>
        )
      })}
      {Object.entries(n).map(([id, [x, y]]) => (
        <g key={id}>
          <Node x={x} y={y} r={4} />
          <Label x={x + offset[Number(id)][0]} y={y + offset[Number(id)][1]} className={C.accent} size={12} bold>
            {id}
          </Label>
        </g>
      ))}
      <g>
        <Label x={322} y={60} anchor="start" className={C.solid} size={11} bold>
          {d('6 nodos', '6 nodes')}
        </Label>
        <Label x={322} y={78} anchor="start" className={C.solid} size={11} bold>
          {d('4 elementos', '4 elements')}
        </Label>
        <Label x={322} y={96} anchor="start" className={C.muted} size={10}>
          {d('2 GDL por nodo', '2 DOF per node')}
        </Label>
        <Label x={322} y={114} anchor="start" className={C.accent} size={11} bold>
          {d('12 GDL', '12 DOF')}
        </Label>
        <Label x={322} y={132} anchor="start" className={C.fixed} size={10}>
          {d('4 fijos → 8 libres', '4 fixed → 8 free')}
        </Label>
      </g>
    </Svg>
  )
}

/** Linear interpolation inside a two-node element, with its two shape functions. */
function LinearInterp() {
  const d = useDgText()
  const xa = 80
  const xb = 330
  // Displacement scale: u (mm) → y (px).
  const uy = (u: number) => 100 - (u - 0.18) * 1800
  const ya = uy(0.2)
  const yb = uy(0.23)
  const xp = xa + 0.4 * (xb - xa)
  const yp = uy(0.212)
  return (
    <Svg
      width={404}
      height={214}
      title={d(
        'Interpolación lineal del desplazamiento dentro de un elemento de dos nodos y sus funciones de forma',
        'Linear interpolation of displacement inside a two-node element, and its shape functions',
      )}
    >
      {/* Upper plot: u(x) */}
      <line x1={40} y1={100} x2={380} y2={100} className={C.muted} stroke="currentColor" strokeWidth={1} />
      <Label x={388} y={100} anchor="start" className={C.muted} size={10} italic>
        x
      </Label>
      <path
        d={plot((t) => [xa + t * (xb - xa), ya + (yb - ya) * t + 10 * Math.sin(Math.PI * t)], 0, 1, 50)}
        className={C.muted}
        stroke="currentColor"
        strokeWidth={1.3}
        strokeDasharray="4 3"
        fill="none"
      />
      <line x1={xa} y1={ya} x2={xb} y2={yb} className={C.accent} stroke="currentColor" strokeWidth={2} />
      <line x1={xa} y1={ya} x2={xa} y2={100} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="2 3" />
      <line x1={xb} y1={yb} x2={xb} y2={100} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="2 3" />
      <line x1={xp} y1={yp} x2={xp} y2={100} className={C.warm} stroke="currentColor" strokeWidth={1} strokeDasharray="2 3" />
      <Node x={xa} y={ya} r={4} />
      <Node x={xb} y={yb} r={4} />
      <Node x={xp} y={yp} r={3.5} className={C.warm} />
      <Label x={xa + 6} y={ya + 14} anchor="start" className={C.accent} size={10} bold>
        u₁ = 0.20 mm
      </Label>
      <Label x={xb + 8} y={yb + 2} anchor="start" className={C.accent} size={10} bold>
        u₂ = 0.23
      </Label>
      <Label x={xp + 6} y={yp - 16} anchor="end" className={C.warm} size={10} bold>
        u(120) = 0.212 mm
      </Label>
      <Label x={xa} y={112} className={C.muted} size={10}>
        x₁ = 100
      </Label>
      <Label x={xp} y={112} className={C.warm} size={10}>
        120
      </Label>
      <Label x={xb} y={112} className={C.muted} size={10}>
        x₂ = 150 mm
      </Label>
      <Label x={262} y={50} anchor="start" className={C.muted} size={9}>
        {d('real (desconocida)', 'true (unknown)')}
      </Label>
      <Label x={40} y={10} anchor="start" className={C.accent} size={10} bold>
        {d('u(x): interpolación lineal entre nodos', 'u(x): linear interpolation between nodes')}
      </Label>

      {/* Lower plot: shape functions */}
      <line x1={40} y1={196} x2={380} y2={196} className={C.muted} stroke="currentColor" strokeWidth={1} />
      <line x1={xa} y1={146} x2={xb} y2={196} className={C.solid} stroke="currentColor" strokeWidth={1.8} />
      <line x1={xa} y1={196} x2={xb} y2={146} className={C.load} stroke="currentColor" strokeWidth={1.8} strokeDasharray="6 3" />
      <Label x={xa - 8} y={146} anchor="end" className={C.solid} size={11} bold>
        N₁
      </Label>
      <Label x={xb + 8} y={146} anchor="start" className={C.load} size={11} bold>
        N₂
      </Label>
      <Label x={36} y={146} anchor="end" className={C.muted} size={9}>
        1
      </Label>
      <Label x={36} y={196} anchor="end" className={C.muted} size={9}>
        0
      </Label>
      <line x1={xp} y1={140} x2={xp} y2={196} className={C.warm} stroke="currentColor" strokeWidth={1} strokeDasharray="2 3" />
      <Label x={xp + 6} y={160} anchor="start" className={C.solid} size={9}>
        N₁ = 0.6
      </Label>
      <Label x={xp + 6} y={184} anchor="start" className={C.load} size={9}>
        N₂ = 0.4
      </Label>
    </Svg>
  )
}

export const courseADiagrams: DiagramRegistry = {
  'c1-cae-process': CaeProcess,
  'c1-tapered-bar': TaperedBar,
  'c1-two-supports': TwoSupports,
  'c2-cantilever-fbd': CantileverFbd,
  'c2-pure-bending': PureBending,
  'c3-dof-count': DofCount,
  'c3-connectivity': Connectivity,
  'c3-linear-interp': LinearInterp,
}
