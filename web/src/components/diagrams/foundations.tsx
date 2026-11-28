import { Arrow, Box, C, FixedSupport, Label, Node, Svg, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/** Bilinear interpolation inside a quadrilateral A-B-C-D (clockwise from top-left). */
function bilinear(
  [ax, ay]: [number, number],
  [bx, by]: [number, number],
  [cx, cy]: [number, number],
  [dx, dy]: [number, number],
  u: number,
  v: number,
): [number, number] {
  const top: [number, number] = [ax + (bx - ax) * u, ay + (by - ay) * u]
  const bot: [number, number] = [dx + (cx - dx) * u, dy + (cy - dy) * u]
  return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v]
}

/**
 * The central idea of FEM: replace a body with infinitely many points by a
 * finite set of elements joined at nodes.
 */
function Discretization() {
  const d = useDgText()

  const left: [[number, number], [number, number], [number, number], [number, number]] = [
    [24, 48],
    [158, 62],
    [158, 112],
    [24, 132],
  ]
  const right: [[number, number], [number, number], [number, number], [number, number]] = [
    [246, 48],
    [380, 62],
    [380, 112],
    [246, 132],
  ]

  const nx = 6
  const ny = 3
  const grid: [number, number][][] = []
  for (let j = 0; j <= ny; j++) {
    const row: [number, number][] = []
    for (let i = 0; i <= nx; i++) {
      row.push(bilinear(right[0], right[1], right[2], right[3], i / nx, j / ny))
    }
    grid.push(row)
  }

  const quad = (p: [number, number][]) =>
    `M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]} L${p[2][0]} ${p[2][1]} L${p[3][0]} ${p[3][1]} Z`

  return (
    <Svg
      width={404}
      height={182}
      title={d(
        'Un cuerpo continuo discretizado en elementos finitos unidos por nodos',
        'A continuous body discretised into finite elements joined at nodes',
      )}
    >
      {/* --- continuum --- */}
      <path d={quad(left)} className={C.solid} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.6} />
      {/* Scattered dots suggesting infinitely many material points. */}
      {[
        [55, 72], [90, 68], [124, 76], [45, 95], [80, 92], [115, 98], [140, 88],
        [62, 115], [100, 116], [134, 108], [36, 110], [148, 100],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.1} className={C.muted} fill="currentColor" />
      ))}
      <Label x={91} y={150} className={C.solid} size={12} bold>
        {d('Continuo', 'Continuum')}
      </Label>
      <Label x={91} y={166} className={C.muted} size={10}>
        {d('∞ puntos materiales', '∞ material points')}
      </Label>

      {/* --- arrow --- */}
      <Arrow x1={176} y1={90} x2={230} y2={90} className={C.accent} width={1.8} head={9} />
      <Label x={203} y={76} className={C.accent} size={10} bold>
        {d('discretizar', 'discretise')}
      </Label>

      {/* --- mesh --- */}
      {/* Element faces first, so the wireframe draws cleanly on top. */}
      {Array.from({ length: ny }, (_, j) =>
        Array.from({ length: nx }, (_, i) => (
          <path
            key={`${i}-${j}`}
            d={quad([grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]])}
            className={C.accent}
            fill="currentColor"
            fillOpacity={0.07}
          />
        )),
      )}
      {/* Quad edges + one diagonal each, i.e. a triangular mesh. */}
      <g className={C.accent} stroke="currentColor" strokeWidth={1} fill="none">
        {grid.map((row, j) => (
          <path key={`h${j}`} d={row.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')} />
        ))}
        {Array.from({ length: nx + 1 }, (_, i) => (
          <path
            key={`v${i}`}
            d={grid.map((row, j) => `${j ? 'L' : 'M'}${row[i][0]} ${row[i][1]}`).join(' ')}
          />
        ))}
        {Array.from({ length: ny }, (_, j) =>
          Array.from({ length: nx }, (_, i) => (
            <line
              key={`d${i}-${j}`}
              x1={grid[j][i][0]}
              y1={grid[j][i][1]}
              x2={grid[j + 1][i + 1][0]}
              y2={grid[j + 1][i + 1][1]}
              strokeOpacity={0.55}
            />
          )),
        )}
      </g>
      {grid.map((row, j) => row.map((p, i) => <Node key={`n${i}-${j}`} x={p[0]} y={p[1]} r={2.3} />))}

      <Label x={313} y={150} className={C.solid} size={12} bold>
        {d('Malla de elementos', 'Element mesh')}
      </Label>
      <Label x={313} y={166} className={C.muted} size={10}>
        {d('28 nodos · 36 elementos', '28 nodes · 36 elements')}
      </Label>
    </Svg>
  )
}

/** The three stages every FEA job passes through, plus the refinement loop. */
function FeaWorkflow() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={168}
      title={d(
        'Flujo de trabajo de un análisis por elementos finitos',
        'The finite element analysis workflow',
      )}
    >
      <Box
        x={8}
        y={34}
        w={116}
        h={62}
        label={d('Pre-proceso', 'Pre-processing')}
        className={C.solid}
      />
      <Label x={66} y={66} className={C.muted} size={9}>
        {d('geometría · material', 'geometry · material')}
      </Label>
      <Label x={66} y={79} className={C.muted} size={9}>
        {d('malla · cargas · apoyos', 'mesh · loads · supports')}
      </Label>

      <Box x={144} y={34} w={116} h={62} label={d('Solución', 'Solution')} className={C.accent} filled />
      <Label x={202} y={70} className={C.accent} size={13} italic>
        [K]&#123;u&#125; = &#123;F&#125;
      </Label>

      <Box
        x={280}
        y={34}
        w={116}
        h={62}
        label={d('Post-proceso', 'Post-processing')}
        className={C.solid}
      />
      <Label x={338} y={66} className={C.muted} size={9}>
        {d('desplazamientos', 'displacements')}
      </Label>
      <Label x={338} y={79} className={C.muted} size={9}>
        {d('esfuerzos · reacciones', 'stresses · reactions')}
      </Label>

      <Arrow x1={126} y1={65} x2={142} y2={65} className={C.muted} width={1.4} head={6} />
      <Arrow x1={262} y1={65} x2={278} y2={65} className={C.muted} width={1.4} head={6} />

      {/* Refinement loop back to the mesh. */}
      <path
        d="M338 100 L338 128 L66 128 L66 100"
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.3}
        strokeDasharray="5 3"
      />
      <Arrow x1={66} y1={110} x2={66} y2={99} className={C.warm} width={1.3} head={6} />
      <Label x={202} y={142} className={C.warm} size={10} bold>
        {d('¿converge? refinar la malla y repetir', 'converged? refine the mesh and repeat')}
      </Label>
    </Svg>
  )
}

/** Where simulation sits in the product design cycle. */
function CaeDesignCycle() {
  const d = useDgText()
  const cx = 202
  const cy = 92
  const r = 62

  const stages = [
    { a: -90, es: 'Concepto', en: 'Concept' },
    { a: -18, es: 'CAD', en: 'CAD' },
    { a: 54, es: 'Simulación', en: 'Simulation' },
    { a: 126, es: 'Prototipo', en: 'Prototype' },
    { a: 198, es: 'Ensayo', en: 'Testing' },
  ]

  return (
    <Svg
      width={404}
      height={190}
      title={d('La simulación dentro del ciclo de diseño', 'Simulation within the design cycle')}
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        className={C.ghost}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 4"
      />

      {/* Direction-of-travel arcs between stages. */}
      {stages.map((s, i) => {
        const next = stages[(i + 1) % stages.length]
        const mid = ((s.a + (next.a > s.a ? next.a : next.a + 360)) / 2) * (Math.PI / 180)
        const ax = cx + Math.cos(mid) * r
        const ay = cy + Math.sin(mid) * r
        const tangent = mid + Math.PI / 2
        return (
          <Arrow
            key={i}
            x1={ax - Math.cos(tangent) * 7}
            y1={ay - Math.sin(tangent) * 7}
            x2={ax + Math.cos(tangent) * 7}
            y2={ay + Math.sin(tangent) * 7}
            className={C.ghost}
            width={1.2}
            head={6}
          />
        )
      })}

      {stages.map((s, i) => {
        const rad = (s.a * Math.PI) / 180
        const x = cx + Math.cos(rad) * r
        const y = cy + Math.sin(rad) * r
        const isSim = s.en === 'Simulation'
        const lx = cx + Math.cos(rad) * (r + 26)
        const ly = cy + Math.sin(rad) * (r + 22)
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={isSim ? 11 : 8}
              className={isSim ? C.accent : C.line}
              fill="currentColor"
              fillOpacity={isSim ? 0.95 : 0.2}
              stroke="currentColor"
              strokeWidth={1.4}
            />
            <Label
              x={lx}
              y={ly}
              className={isSim ? C.accent : C.muted}
              size={11}
              bold={isSim}
              anchor={Math.abs(Math.cos(rad)) < 0.3 ? 'middle' : Math.cos(rad) > 0 ? 'start' : 'end'}
            >
              {d(s.es, s.en)}
            </Label>
          </g>
        )
      })}

      <Label x={cx} y={cy - 8} className={C.solid} size={11} bold>
        {d('Iterar barato', 'Iterate cheaply')}
      </Label>
      <Label x={cx} y={cy + 8} className={C.muted} size={9}>
        {d('antes de cortar metal', 'before cutting metal')}
      </Label>
    </Svg>
  )
}

/** What a degree of freedom actually is, at a single node. */
function DofElement() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={176}
      title={d(
        'Grados de libertad en un nodo: traslaciones y rotaciones',
        'Degrees of freedom at a node: translations and rotations',
      )}
    >
      {/* --- 2-D solid node: 2 DOF --- */}
      <Label x={96} y={20} className={C.solid} size={11} bold>
        {d('Nodo de sólido 2D', '2-D solid node')}
      </Label>
      <rect x={46} y={38} width={100} height={62} rx={3} className={C.line} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.3} />
      <Node x={96} y={69} r={4.5} />
      <Arrow x1={96} y1={69} x2={150} y2={69} className={C.accent} width={1.6} head={7} />
      <Arrow x1={96} y1={69} x2={96} y2={30} className={C.accent} width={1.6} head={7} />
      <Label x={156} y={69} className={C.accent} size={11} anchor="start" italic>
        u
      </Label>
      <Label x={96} y={22} className={C.accent} size={11} italic>
        v
      </Label>
      <Label x={96} y={116} className={C.muted} size={10}>
        {d('2 GDL por nodo', '2 DOF per node')}
      </Label>
      <Label x={96} y={132} className={C.muted} size={9} italic>
        u, v
      </Label>

      {/* --- 3-D shell node: 6 DOF --- */}
      <Label x={300} y={20} className={C.solid} size={11} bold>
        {d('Nodo de cáscara 3D', '3-D shell node')}
      </Label>
      <path
        d="M246 56 L340 38 L370 62 L276 82 Z"
        className={C.line}
        fill="currentColor"
        fillOpacity={0.08}
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <Node x={308} y={60} r={4.5} />
      {/* Three translations. */}
      <Arrow x1={308} y1={60} x2={356} y2={70} className={C.accent} width={1.5} head={6} />
      <Arrow x1={308} y1={60} x2={262} y2={48} className={C.accent} width={1.5} head={6} />
      <Arrow x1={308} y1={60} x2={308} y2={24} className={C.accent} width={1.5} head={6} />
      {/* Rotations, drawn as curved double arrows. */}
      <g className={C.warm} stroke="currentColor" strokeWidth={1.3} fill="none">
        <path d="M322 74 a12 12 0 1 1 -14 -10" />
        <path d="M288 72 a10 10 0 1 0 12 -12" strokeDasharray="3 2" />
      </g>
      <Label x={300} y={116} className={C.muted} size={10}>
        {d('6 GDL por nodo', '6 DOF per node')}
      </Label>
      <Label x={300} y={132} className={C.muted} size={9} italic>
        u, v, w, θx, θy, θz
      </Label>

      <Label x={202} y={160} className={C.accent} size={10} bold>
        {d(
          'Los GDL son las incógnitas que el solver calcula',
          'DOF are the unknowns the solver actually computes',
        )}
      </Label>
    </Svg>
  )
}

/** A cantilever: the canonical first FEA problem. */
function CantileverIntro() {
  const d = useDgText()
  return (
    <Svg width={404} height={150} title={d('Viga en voladizo con carga en el extremo', 'Cantilever beam with an end load')}>
      <FixedSupport x={40} y={70} width={62} vertical />
      <rect x={40} y={58} width={288} height={24} className={C.solid} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.5} />
      <Arrow x1={328} y1={30} x2={328} y2={56} className={C.load} width={1.8} head={8} />
      <Label x={340} y={38} className={C.load} size={12} anchor="start" italic bold>
        P
      </Label>
      {/* Deflected shape. */}
      <path
        d="M40 70 Q190 72 328 112"
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="5 3"
      />
      <Label x={250} y={126} className={C.warm} size={10}>
        {d('forma deformada', 'deflected shape')}
      </Label>
      <Label x={184} y={100} className={C.muted} size={10} italic>
        L
      </Label>
      <line x1={40} y1={94} x2={328} y2={94} className={C.ghost} stroke="currentColor" strokeWidth={0.8} />
    </Svg>
  )
}

export const foundationsDiagrams: DiagramRegistry = {
  discretization: Discretization,
  'fea-workflow': FeaWorkflow,
  'cae-design-cycle': CaeDesignCycle,
  'dof-element': DofElement,
  'cantilever-intro': CantileverIntro,
}
