import type { ReactNode } from 'react'
import {
  Arrow,
  Axes,
  C,
  DimArrow,
  FixedSupport,
  Label,
  Node,
  PinSupport,
  RollerSupport,
  Svg,
  polyline,
  useDgText,
} from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * Figures for course group B: module 4 (bar-1d) and module 5 (assembly).
 * Ids are declared in `src/content/course/diagram-ids/b.ts`.
 */

/** A horizontal zig-zag spring between x1 and x2 at height y. */
function springPath(x1: number, x2: number, y: number, coils = 6, amp = 7): string {
  const lead = Math.min(12, (x2 - x1) * 0.15)
  const a = x1 + lead
  const b = x2 - lead
  const pts: [number, number][] = [
    [x1, y],
    [a, y],
  ]
  const n = coils * 2
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * (i + 0.5)) / n
    pts.push([x, y + (i % 2 === 0 ? -amp : amp)])
  }
  pts.push([b, y], [x2, y])
  return polyline(pts)
}

function Spring({ x1, x2, y, className = C.solid }: { x1: number; x2: number; y: number; className?: string }) {
  return (
    <path
      d={springPath(x1, x2, y)}
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  )
}

/** A wall on the right-hand side (hatching to the right). */
function RightWall({ x, y, width = 40, className = C.fixed }: { x: number; y: number; width?: number; className?: string }) {
  const ticks = 6
  const step = width / ticks
  return (
    <g className={className} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
      <line x1={x} y1={y - width / 2} x2={x} y2={y + width / 2} />
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const yy = y - width / 2 + i * step
        return <line key={i} x1={x} y1={yy} x2={x + 7} y2={yy + 6} strokeWidth={1} />
      })}
    </g>
  )
}

/** A symbol with a subscript, e.g. K_ff, drawn as one text element. */
function Sub({
  x,
  y,
  main,
  sub,
  className = C.solid,
  size = 13,
  anchor = 'middle',
}: {
  x: number
  y: number
  main: string
  sub: string
  className?: string
  size?: number
  anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="middle"
      fontSize={size}
      fontStyle="italic"
      fill="currentColor"
      className={className}
    >
      {main}
      <tspan fontSize={size * 0.7} dy={size * 0.3}>
        {sub}
      </tspan>
    </text>
  )
}

/**
 * A text line where `X_ab` renders `ab` as a subscript of `X`, e.g.
 * "K_ff · u_f = F_f".
 */
function SubText({
  x,
  y,
  text,
  className = C.solid,
  size = 11,
  bold = false,
}: {
  x: number
  y: number
  text: string
  className?: string
  size?: number
  bold?: boolean
}) {
  const parts = text.split(/(_[a-z]+)/)
  const drop = size * 0.3
  let lowered = false
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={size}
      fontWeight={bold ? 600 : 400}
      fill="currentColor"
      className={className}
    >
      {parts.map((p, i) => {
        if (p.startsWith('_')) {
          lowered = true
          return (
            <tspan key={i} fontSize={size * 0.72} dy={drop}>
              {p.slice(1)}
            </tspan>
          )
        }
        const dy = lowered ? -drop : undefined
        lowered = false
        return (
          <tspan key={i} dy={dy}>
            {p}
          </tspan>
        )
      })}
    </text>
  )
}

// ---------------------------------------------------------------------------
// Module 4 - bar-1d
// ---------------------------------------------------------------------------

/** A bar under axial load behaves exactly like a spring of stiffness EA/L. */
function SpringAnalogy() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={214}
      title={d(
        'Una barra con carga axial equivale a un resorte de rigidez k = EA/L',
        'A bar under axial load is equivalent to a spring of stiffness k = EA/L',
      )}
    >
      <Label x={20} y={22} anchor="start" size={11} bold className={C.muted}>
        {d('Barra real', 'Real bar')}
      </Label>
      <FixedSupport x={40} y={62} width={46} vertical />
      <rect x={40} y={50} width={260} height={24} className={C.accent} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.5} />
      <Label x={170} y={62} size={12} italic className={C.accent}>
        E, A
      </Label>
      <Node x={300} y={62} />
      <Arrow x1={304} y1={62} x2={362} y2={62} className={C.load} width={2} />
      <Label x={374} y={62} className={C.load} bold italic anchor="start">
        F
      </Label>
      <DimArrow x1={40} y1={90} x2={300} y2={90} />
      <Label x={170} y={102} size={11} italic className={C.muted}>
        L
      </Label>

      <Label x={202} y={124} size={16} bold className={C.muted}>
        ≡
      </Label>

      <Label x={20} y={140} anchor="start" size={11} bold className={C.muted}>
        {d('Resorte equivalente', 'Equivalent spring')}
      </Label>
      <FixedSupport x={40} y={176} width={36} vertical />
      <Spring x1={40} x2={300} y={176} />
      <Node x={300} y={176} />
      <Arrow x1={304} y1={176} x2={362} y2={176} className={C.load} width={2} />
      <Label x={374} y={176} className={C.load} bold italic anchor="start">
        F
      </Label>
      <Label x={170} y={200} size={12} bold className={C.accent}>
        k = EA / L
      </Label>
    </Svg>
  )
}

/** The two-node bar element and the two unit states that give the columns of [k]. */
function BarElement() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={266}
      title={d(
        'Elemento barra de dos nodos con sus desplazamientos y fuerzas nodales, y los dos estados unitarios que dan las columnas de la matriz',
        'Two-node bar element with its nodal displacements and forces, and the two unit states that give the matrix columns',
      )}
    >
      {/* the element */}
      <line x1={100} y1={62} x2={300} y2={62} className={C.line} stroke="currentColor" strokeWidth={6} strokeLinecap="round" />
      <Node x={100} y={62} r={5} />
      <Node x={300} y={62} r={5} />
      <Label x={100} y={82} size={11} className={C.muted}>
        {d('nodo 1', 'node 1')}
      </Label>
      <Label x={300} y={82} size={11} className={C.muted}>
        {d('nodo 2', 'node 2')}
      </Label>
      <Label x={200} y={48} size={11} className={C.muted}>
        k = EA/L
      </Label>
      <Arrow x1={100} y1={30} x2={140} y2={30} className={C.accent} />
      <Sub x={152} y={28} main="u" sub="1" className={C.accent} anchor="start" />
      <Arrow x1={300} y1={30} x2={340} y2={30} className={C.accent} />
      <Sub x={352} y={28} main="u" sub="2" className={C.accent} anchor="start" />
      <Arrow x1={100} y1={100} x2={140} y2={100} className={C.load} />
      <Sub x={152} y={98} main="f" sub="1" className={C.load} anchor="start" />
      <Arrow x1={300} y1={100} x2={340} y2={100} className={C.load} />
      <Sub x={352} y={98} main="f" sub="2" className={C.load} anchor="start" />
      <Arrow x1={20} y1={62} x2={58} y2={62} className={C.muted} width={1.2} head={6} />
      <Label x={40} y={52} size={11} italic className={C.muted}>
        x
      </Label>

      <line x1={10} y1={124} x2={394} y2={124} className={C.ghost} stroke="currentColor" strokeWidth={1} />

      {/* state A: u1 = 1, u2 = 0 */}
      <Label x={115} y={142} size={11} bold className={C.solid}>
        {d('Estado A: u₁ = 1, u₂ = 0', 'State A: u₁ = 1, u₂ = 0')}
      </Label>
      <line x1={60} y1={180} x2={72} y2={180} className={C.ghost} stroke="currentColor" strokeWidth={5} strokeDasharray="3 2" />
      <line x1={72} y1={180} x2={170} y2={180} className={C.line} stroke="currentColor" strokeWidth={5} strokeLinecap="round" />
      <Node x={60} y={180} r={3} hollow className={C.muted} />
      <Node x={72} y={180} r={4.5} />
      <Node x={170} y={180} r={4.5} />
      <Arrow x1={60} y1={164} x2={74} y2={164} className={C.accent} width={1.2} head={5} />
      <Arrow x1={72} y1={204} x2={104} y2={204} className={C.load} />
      <Label x={88} y={220} size={11} className={C.load}>
        f₁ = +k
      </Label>
      <Arrow x1={170} y1={204} x2={138} y2={204} className={C.load} />
      <Label x={154} y={220} size={11} className={C.load}>
        f₂ = −k
      </Label>

      {/* state B: u1 = 0, u2 = 1 */}
      <Label x={300} y={142} size={11} bold className={C.solid}>
        {d('Estado B: u₁ = 0, u₂ = 1', 'State B: u₁ = 0, u₂ = 1')}
      </Label>
      <line x1={240} y1={180} x2={338} y2={180} className={C.line} stroke="currentColor" strokeWidth={5} strokeLinecap="round" />
      <line x1={338} y1={180} x2={350} y2={180} className={C.ghost} stroke="currentColor" strokeWidth={5} strokeDasharray="3 2" />
      <Node x={240} y={180} r={4.5} />
      <Node x={338} y={180} r={3} hollow className={C.muted} />
      <Node x={350} y={180} r={4.5} />
      <Arrow x1={338} y1={164} x2={352} y2={164} className={C.accent} width={1.2} head={5} />
      <Arrow x1={240} y1={204} x2={208} y2={204} className={C.load} />
      <Label x={224} y={220} size={11} className={C.load}>
        f₁ = −k
      </Label>
      <Arrow x1={350} y1={204} x2={382} y2={204} className={C.load} />
      <Label x={366} y={220} size={11} className={C.load}>
        f₂ = +k
      </Label>

      <Label x={202} y={242} size={11} className={C.muted}>
        {d('cada estado unitario da una columna de [k];', 'each unit state gives one column of [k];')}
      </Label>
      <Label x={202} y={256} size={11} className={C.muted}>
        {d('en cada columna las fuerzas suman cero', 'in each column the forces sum to zero')}
      </Label>
    </Svg>
  )
}

/** The stepped bar of lesson bar-1d/stepped-bar, with its axial-force diagram. */
function SteppedBar() {
  const d = useDgText()
  const x1 = 36
  const x2 = 180
  const x3 = 252
  const x4 = 342
  const y = 92
  const n0 = 236
  return (
    <Svg
      width={404}
      height={290}
      title={d(
        'Barra escalonada de tres tramos empotrada a la izquierda, con 30 kN hacia la izquierda en el nodo 3 y 12 kN hacia la derecha en el nodo 4, y su diagrama de fuerza axial',
        'Three-segment stepped bar fixed on the left, with 30 kN to the left at node 3 and 12 kN to the right at node 4, and its axial-force diagram',
      )}
    >
      <FixedSupport x={x1} y={y} width={56} vertical />
      <rect x={x1} y={y - 20} width={x2 - x1} height={40} className={C.accent} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.5} />
      <rect x={x2} y={y - 11} width={x3 - x2} height={22} className={C.accent} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.5} />
      <rect x={x3} y={y - 11} width={x4 - x3} height={22} className={C.warm} fill="currentColor" fillOpacity={0.22} stroke="currentColor" strokeWidth={1.5} strokeDasharray="5 2" />

      {[x1, x2, x3, x4].map((x, i) => (
        <g key={i}>
          <Node x={x} y={y} r={4} />
          <Label x={x} y={44} size={11} bold className={C.muted}>
            {String(i + 1)}
          </Label>
        </g>
      ))}
      <Label x={(x1 + x2) / 2} y={58} size={10} className={C.accent}>
        {d('(1) acero', '(1) steel')}
      </Label>
      <Label x={(x2 + x3) / 2} y={58} size={10} className={C.accent}>
        {d('(2) acero', '(2) steel')}
      </Label>
      <Label x={(x3 + x4) / 2} y={58} size={10} className={C.warm}>
        {d('(3) aluminio', '(3) aluminium')}
      </Label>
      <Label x={(x1 + x2) / 2} y={y} size={10} className={C.muted}>
        A = 500 mm²
      </Label>
      <Label x={(x2 + x3) / 2} y={y + 26} size={10} className={C.muted}>
        A = 200
      </Label>
      <Label x={(x3 + x4) / 2} y={y + 26} size={10} className={C.muted}>
        A = 200
      </Label>

      <Arrow x1={x3} y1={y} x2={x3 - 44} y2={y} className={C.load} width={2.2} />
      <Label x={x3 - 24} y={y - 20} size={10} bold className={C.load}>
        30 kN
      </Label>
      <Arrow x1={x4} y1={y} x2={x4 + 48} y2={y} className={C.load} width={2.2} />
      <Label x={x4 + 30} y={y - 20} size={10} bold className={C.load}>
        12 kN
      </Label>

      <DimArrow x1={x1} y1={150} x2={x2} y2={150} />
      <DimArrow x1={x2} y1={150} x2={x3} y2={150} />
      <DimArrow x1={x3} y1={150} x2={x4} y2={150} />
      <Label x={(x1 + x2) / 2} y={162} size={10} className={C.muted}>
        400 mm
      </Label>
      <Label x={(x2 + x3) / 2} y={162} size={10} className={C.muted}>
        200 mm
      </Label>
      <Label x={(x3 + x4) / 2} y={162} size={10} className={C.muted}>
        250 mm
      </Label>

      {/* axial-force diagram */}
      <Label x={10} y={n0 - 46} size={11} bold anchor="start" className={C.solid}>
        {d('Fuerza axial N(x)', 'Axial force N(x)')}
      </Label>
      <rect x={x1} y={n0} width={x3 - x1} height={30} className={C.load} fill="currentColor" fillOpacity={0.15} stroke="currentColor" strokeWidth={1.2} />
      <rect x={x3} y={n0 - 20} width={x4 - x3} height={20} className={C.accent} fill="currentColor" fillOpacity={0.18} stroke="currentColor" strokeWidth={1.2} />
      <line x1={x1 - 6} y1={n0} x2={x4 + 10} y2={n0} className={C.solid} stroke="currentColor" strokeWidth={1.2} />
      <Label x={(x1 + x3) / 2} y={n0 + 15} size={11} bold className={C.load}>
        {d('−18 kN (compresión)', '−18 kN (compression)')}
      </Label>
      <Label x={(x3 + x4) / 2} y={n0 - 28} size={11} bold className={C.accent}>
        {d('+12 kN (tracción)', '+12 kN (tension)')}
      </Label>
      <Label x={202} y={282} size={10} className={C.muted}>
        {d('E acero = 200 000 MPa · E aluminio = 70 000 MPa', 'E steel = 200 000 MPa · E aluminium = 70 000 MPa')}
      </Label>
    </Svg>
  )
}

/** Uniform axial load: exact linear stress versus piecewise-constant FEM stress. */
function DistributedLoad() {
  const d = useDgText()
  const X = (mm: number) => 40 + (mm / 1000) * 300
  const Y = (mpa: number) => 264 - mpa * 1.4
  const stairs = (vals: number[]) => {
    const w = 1000 / vals.length
    const pts: [number, number][] = []
    vals.forEach((v, i) => {
      pts.push([X(i * w), Y(v)], [X((i + 1) * w), Y(v)])
    })
    return polyline(pts)
  }
  return (
    <Svg
      width={404}
      height={308}
      title={d(
        'Barra con carga axial uniforme q: el esfuerzo exacto decrece linealmente y el MEF con elementos lineales da un esfuerzo constante por elemento',
        'Bar under a uniform axial load q: the exact stress decreases linearly and FEM with linear elements gives one constant stress per element',
      )}
    >
      <FixedSupport x={40} y={52} width={34} vertical />
      <rect x={40} y={44} width={300} height={16} className={C.accent} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 52 + i * 32
        return <Arrow key={i} x1={x} y1={32} x2={x + 18} y2={32} className={C.load} width={1.2} head={5} />
      })}
      <Label x={190} y={16} size={11} bold className={C.load}>
        q = 20 N/mm
      </Label>
      <DimArrow x1={40} y1={76} x2={340} y2={76} />
      <Label x={190} y={88} size={10} className={C.muted}>
        L = 1000 mm · A = 200 mm²
      </Label>

      <Axes ox={40} oy={264} len={320} height={160} xLabel="x" yLabel="" />
      <Label x={48} y={100} size={11} italic anchor="start" className={C.muted}>
        σ (MPa)
      </Label>
      {[100, 50].map((v) => (
        <g key={v}>
          <line x1={36} y1={Y(v)} x2={44} y2={Y(v)} className={C.muted} stroke="currentColor" strokeWidth={1} />
          <Label x={32} y={Y(v)} size={9} anchor="end" className={C.muted}>
            {String(v)}
          </Label>
        </g>
      ))}
      <path d={polyline([[X(0), Y(100)], [X(1000), Y(0)]])} fill="none" className={C.warm} stroke="currentColor" strokeWidth={2.2} />
      <path d={stairs([75, 25])} fill="none" className={C.accent} stroke="currentColor" strokeWidth={2} />
      <path d={stairs([87.5, 62.5, 37.5, 12.5])} fill="none" className={C.solid} stroke="currentColor" strokeWidth={1.4} strokeDasharray="5 3" />

      {/* legend: line style + text, never colour alone */}
      <g>
        <line x1={232} y1={128} x2={256} y2={128} className={C.warm} stroke="currentColor" strokeWidth={2.2} />
        <Label x={262} y={128} size={10} anchor="start" className={C.solid}>
          {d('exacto: σ = q(L − x)/A', 'exact: σ = q(L − x)/A')}
        </Label>
        <line x1={232} y1={146} x2={256} y2={146} className={C.accent} stroke="currentColor" strokeWidth={2} />
        <Label x={262} y={146} size={10} anchor="start" className={C.solid}>
          {d('MEF, 2 elementos', 'FEM, 2 elements')}
        </Label>
        <line x1={232} y1={164} x2={256} y2={164} className={C.solid} stroke="currentColor" strokeWidth={1.4} strokeDasharray="5 3" />
        <Label x={262} y={164} size={10} anchor="start" className={C.solid}>
          {d('MEF, 4 elementos', 'FEM, 4 elements')}
        </Label>
      </g>
      <Label x={X(400)} y={Y(75) - 8} size={10} bold className={C.accent}>
        75
      </Label>
      <Label x={X(900)} y={Y(25) - 8} size={10} bold className={C.accent}>
        25
      </Label>
      <Label x={202} y={284} size={10} className={C.muted}>
        {d('cada escalón acierta en el centro de su elemento;', 'each step is right at its element’s midpoint;')}
      </Label>
      <Label x={202} y={298} size={10} className={C.muted}>
        {d('el error máximo está en el empotramiento', 'the largest error sits at the fixed end')}
      </Label>
    </Svg>
  )
}

/** A solid bar in SOLIDWORKS: where to read the nominal stress. */
function SolidBarCheck() {
  const d = useDgText()
  return (
    <Svg
      width={404}
      height={206}
      title={d(
        'Barra sólida de 20 × 20 × 200 mm fija en una cara y traccionada en la otra: zonas perturbadas cerca de los extremos y zona nominal al centro',
        'Solid 20 × 20 × 200 mm bar fixed on one face and pulled on the other: disturbed zones near the ends and the nominal zone in the middle',
      )}
    >
      <FixedSupport x={50} y={86} width={52} vertical />
      <rect x={50} y={70} width={30} height={32} className={C.warm} fill="currentColor" fillOpacity={0.25} />
      <rect x={320} y={70} width={30} height={32} className={C.warm} fill="currentColor" fillOpacity={0.25} />
      <rect x={80} y={70} width={240} height={32} className={C.accent} fill="currentColor" fillOpacity={0.1} />
      <rect x={50} y={70} width={300} height={32} className={C.solid} fill="none" stroke="currentColor" strokeWidth={1.6} />
      {[74, 86, 98].map((yy) => (
        <Arrow key={yy} x1={352} y1={yy} x2={388} y2={yy} className={C.load} width={1.6} head={6} />
      ))}
      <Label x={372} y={56} size={11} bold className={C.load}>
        F = 20 kN
      </Label>
      <Node x={200} y={86} r={4} className={C.accent} />
      <Label x={200} y={56} size={11} bold className={C.accent}>
        σ ≈ F/A = 50 MPa
      </Label>
      <Label x={65} y={118} size={9} className={C.warm}>
        {d('perturbada', 'disturbed')}
      </Label>
      <Label x={335} y={118} size={9} className={C.warm}>
        {d('perturbada', 'disturbed')}
      </Label>
      <Label x={200} y={118} size={10} className={C.accent}>
        {d('zona de lectura (nominal)', 'reading zone (nominal)')}
      </Label>
      <DimArrow x1={50} y1={142} x2={350} y2={142} />
      <Label x={200} y={154} size={10} className={C.muted}>
        L = 200 mm · {d('sección', 'section')} 20 × 20 mm
      </Label>
      <Label x={202} y={184} size={10} className={C.muted}>
        {d(
          'lee σ lejos de los extremos (Saint-Venant) y δ en la cara cargada',
          'read σ away from the ends (Saint-Venant) and δ on the loaded face',
        )}
      </Label>
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// Module 5 - assembly
// ---------------------------------------------------------------------------

/** Three springs between two walls, with deliberately non-sequential node numbers. */
function SpringNetwork() {
  const d = useDgText()
  const y = 80
  const xs = [30, 140, 250, 360]
  const nodeNames = ['1', '3', '4', '2']
  const els = [
    { a: 0, b: 1, label: '(1) k₁ = 200' },
    { a: 1, b: 2, label: '(2) k₂ = 100' },
    { a: 2, b: 3, label: '(3) k₃ = 200' },
  ]
  return (
    <Svg
      width={404}
      height={150}
      title={d(
        'Tres resortes entre dos paredes; los nodos de las paredes son 1 y 2 y los interiores 3 y 4; una fuerza de 800 N actúa en el nodo 4',
        'Three springs between two walls; the wall nodes are 1 and 2 and the inner nodes 3 and 4; an 800 N force acts at node 4',
      )}
    >
      <FixedSupport x={xs[0]} y={y} width={40} vertical />
      <RightWall x={xs[3]} y={y} />
      {els.map((e) => (
        <g key={e.label}>
          <Spring x1={xs[e.a]} x2={xs[e.b]} y={y} />
          <Label x={(xs[e.a] + xs[e.b]) / 2} y={y + 24} size={10} className={C.muted}>
            {e.label}
          </Label>
        </g>
      ))}
      {xs.map((x, i) => (
        <g key={i}>
          <Node x={x} y={y} r={4.5} />
          <circle cx={x} cy={y - 28} r={9} className={C.accent} fill="none" stroke="currentColor" strokeWidth={1.2} />
          <Label x={x} y={y - 28} size={11} bold className={C.accent}>
            {nodeNames[i]}
          </Label>
        </g>
      ))}
      <line x1={xs[2]} y1={y - 5} x2={xs[2]} y2={y - 18} className={C.load} stroke="currentColor" strokeWidth={1} strokeDasharray="2 2" />
      <Arrow x1={xs[2] + 12} y1={y - 28} x2={xs[2] + 58} y2={y - 28} className={C.load} width={2} />
      <Label x={xs[2] + 62} y={y - 42} size={11} bold className={C.load} anchor="middle">
        F = 800 N
      </Label>
      <Label x={202} y={136} size={10} className={C.muted}>
        {d('rigideces en N/mm · nodos 1 y 2 fijos', 'stiffnesses in N/mm · nodes 1 and 2 fixed')}
      </Label>
    </Svg>
  )
}

/** Where each element's terms land in the 4×4 global matrix. */
function AssemblyMap() {
  const d = useDgText()
  const gx = 140
  const gy = 64
  const cell = 56
  const el = [C.accent, C.warm, C.fixed]
  // [row, col] -> parts [{ text, element }]
  type Part = { t: string; e: number }
  const cells: Record<string, Part[]> = {
    '0,0': [{ t: 'k₁', e: 0 }],
    '0,2': [{ t: '−k₁', e: 0 }],
    '2,0': [{ t: '−k₁', e: 0 }],
    '2,2': [
      { t: 'k₁', e: 0 },
      { t: '+k₂', e: 1 },
    ],
    '2,3': [{ t: '−k₂', e: 1 }],
    '3,2': [{ t: '−k₂', e: 1 }],
    '3,3': [
      { t: 'k₂', e: 1 },
      { t: '+k₃', e: 2 },
    ],
    '1,1': [{ t: 'k₃', e: 2 }],
    '1,3': [{ t: '−k₃', e: 2 }],
    '3,1': [{ t: '−k₃', e: 2 }],
  }
  const conn: [string, string][] = [
    ['(1)', '1 – 3'],
    ['(2)', '3 – 4'],
    ['(3)', '4 – 2'],
  ]
  return (
    <Svg
      width={404}
      height={330}
      title={d(
        'Mapa de ensamblaje: los términos de cada resorte caen en las filas y columnas de sus nodos en la matriz global 4 × 4',
        'Assembly map: each spring’s terms land in the rows and columns of its nodes in the 4 × 4 global matrix',
      )}
    >
      <Label x={58} y={64} size={11} bold className={C.solid}>
        {d('Conectividad', 'Connectivity')}
      </Label>
      <Label x={36} y={84} size={10} className={C.muted}>
        {d('elem.', 'elem.')}
      </Label>
      <Label x={84} y={84} size={10} className={C.muted}>
        {d('nodos', 'nodes')}
      </Label>
      {conn.map(([e, n], i) => (
        <g key={e}>
          <Label x={36} y={106 + i * 22} size={11} bold className={el[i]}>
            {e}
          </Label>
          <Label x={84} y={106 + i * 22} size={11} className={el[i]}>
            {n}
          </Label>
        </g>
      ))}

      {[0, 1, 2, 3].map((c) => (
        <Sub key={`c${c}`} x={gx + cell * (c + 0.5)} y={gy - 14} main="u" sub={String(c + 1)} className={C.muted} size={11} />
      ))}
      {[0, 1, 2, 3].map((r) => (
        <Sub key={`r${r}`} x={gx - 12} y={gy + cell * (r + 0.5)} main="u" sub={String(r + 1)} className={C.muted} size={11} anchor="end" />
      ))}

      {[0, 1, 2, 3].flatMap((r) =>
        [0, 1, 2, 3].map((c) => {
          const parts = cells[`${r},${c}`]
          const x = gx + c * cell
          const yy = gy + r * cell
          const single = parts && parts.length === 1 ? el[parts[0].e] : undefined
          return (
            <g key={`${r}-${c}`}>
              {single && (
                <rect x={x} y={yy} width={cell} height={cell} className={single} fill="currentColor" fillOpacity={0.14} />
              )}
              {parts && parts.length > 1 && (
                <>
                  <rect x={x} y={yy} width={cell / 2} height={cell} className={el[parts[0].e]} fill="currentColor" fillOpacity={0.14} />
                  <rect x={x + cell / 2} y={yy} width={cell / 2} height={cell} className={el[parts[1].e]} fill="currentColor" fillOpacity={0.14} />
                </>
              )}
              <text x={x + cell / 2} y={yy + cell / 2} textAnchor="middle" dominantBaseline="middle" fontSize={12} fill="currentColor" className={parts ? C.solid : C.ghost}>
                {parts
                  ? parts.map((p, i) => (
                      <tspan key={i} className={el[p.e]} fill="currentColor" fontWeight={600}>
                        {p.t}
                      </tspan>
                    ))
                  : '0'}
              </text>
            </g>
          )
        }),
      )}
      <g className={C.line} stroke="currentColor" strokeWidth={0.8}>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`v${i}`} x1={gx + i * cell} y1={gy} x2={gx + i * cell} y2={gy + 4 * cell} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`h${i}`} x1={gx} y1={gy + i * cell} x2={gx + 4 * cell} y2={gy + i * cell} />
        ))}
      </g>
      <Label x={202} y={306} size={10} className={C.muted}>
        {d(
          'el elemento (1) une los nodos 1 y 3: escribe en las filas y columnas 1 y 3',
          'element (1) joins nodes 1 and 3: it writes into rows and columns 1 and 3',
        )}
      </Label>
      <Label x={202} y={322} size={10} className={C.muted}>
        {d('donde dos elementos comparten un nodo, sus términos se suman', 'where two elements share a node, their terms add up')}
      </Label>
    </Svg>
  )
}

/** Partitioning the system into free and restrained DOFs. */
function Partition() {
  const d = useDgText()
  const mx = 84
  const my = 36
  const w = 70
  const h = 62
  return (
    <Svg
      width={404}
      height={236}
      title={d(
        'Sistema particionado en grados de libertad libres y restringidos: primero se resuelven los libres, luego se recuperan las reacciones',
        'System partitioned into free and restrained degrees of freedom: solve the free ones first, then recover the reactions',
      )}
    >
      <Label x={mx - 8} y={my + h / 2} size={10} anchor="end" className={C.accent}>
        {d('libres', 'free')}
      </Label>
      <Label x={mx - 8} y={my + h * 1.5} size={10} anchor="end" className={C.fixed}>
        {d('restringidos', 'restrained')}
      </Label>
      <rect x={mx} y={my} width={w} height={h} className={C.accent} fill="currentColor" fillOpacity={0.16} stroke="currentColor" strokeWidth={1.4} />
      <rect x={mx + w} y={my} width={w} height={h} className={C.line} fill="none" stroke="currentColor" strokeWidth={1.4} />
      <rect x={mx} y={my + h} width={w} height={h} className={C.line} fill="none" stroke="currentColor" strokeWidth={1.4} />
      <rect x={mx + w} y={my + h} width={w} height={h} className={C.fixed} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
      <Sub x={mx + w / 2} y={my + h / 2} main="K" sub="ff" className={C.accent} />
      <Sub x={mx + w * 1.5} y={my + h / 2} main="K" sub="fr" />
      <Sub x={mx + w / 2} y={my + h * 1.5} main="K" sub="rf" />
      <Sub x={mx + w * 1.5} y={my + h * 1.5} main="K" sub="rr" className={C.fixed} />

      {/* displacement vector */}
      <rect x={238} y={my} width={36} height={h} className={C.accent} fill="currentColor" fillOpacity={0.16} stroke="currentColor" strokeWidth={1.4} />
      <rect x={238} y={my + h} width={36} height={h} className={C.fixed} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
      <Sub x={256} y={my + h / 2 - 8} main="u" sub="f" className={C.accent} />
      <Label x={256} y={my + h / 2 + 14} size={10} bold className={C.accent}>
        ?
      </Label>
      <Sub x={256} y={my + h * 1.5 - 8} main="u" sub="r" className={C.fixed} />
      <Label x={256} y={my + h * 1.5 + 14} size={9} className={C.fixed}>
        {d('dato', 'known')}
      </Label>

      <Label x={287} y={my + h} size={16} bold className={C.solid}>
        =
      </Label>

      {/* force vector */}
      <rect x={300} y={my} width={84} height={h} className={C.accent} fill="currentColor" fillOpacity={0.16} stroke="currentColor" strokeWidth={1.4} />
      <rect x={300} y={my + h} width={84} height={h} className={C.fixed} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.4} />
      <Sub x={342} y={my + h / 2 - 8} main="F" sub="f" className={C.accent} />
      <Label x={342} y={my + h / 2 + 14} size={9} className={C.accent}>
        {d('dato', 'known')}
      </Label>
      <SubText x={342} y={my + h * 1.5 - 8} size={13} className={C.fixed} text="F_r + R" />
      <Label x={342} y={my + h * 1.5 + 14} size={10} bold className={C.fixed}>
        {d('R ?', 'R ?')}
      </Label>

      <SubText
        x={202}
        y={my + 2 * h + 28}
        bold
        className={C.accent}
        text={d('① Resuelve: K_ff · u_f = F_f − K_fr · u_r', '① Solve: K_ff · u_f = F_f − K_fr · u_r')}
      />
      <SubText
        x={202}
        y={my + 2 * h + 50}
        bold
        className={C.fixed}
        text={d('② Recupera: R = K_rf · u_f + K_rr · u_r − F_r', '② Recover: R = K_rf · u_f + K_rr · u_r − F_r')}
      />
    </Svg>
  )
}

/** A pin hanging from a ceiling: triangle pointing down onto the node. */
function CeilingPin({ x, y, className = C.fixed }: { x: number; y: number; className?: string }) {
  const top = y - 14
  return (
    <g className={className}>
      <path
        d={`M${x} ${y} L${x - 9} ${top} L${x + 9} ${top} Z`}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <g stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
        <line x1={x - 14} y1={top} x2={x + 14} y2={top} />
        {Array.from({ length: 6 }, (_, i) => {
          const xx = x - 12 + i * 5
          return <line key={i} x1={xx} y1={top} x2={xx + 5} y2={top - 6} strokeWidth={1} />
        })}
      </g>
    </g>
  )
}

/** The hanging two-bar truss solved by hand in assembly/plane-trusses. */
function TrussTwoBar() {
  const d = useDgText()
  const s = 0.16
  const ox = 52
  const oy = 56
  const P = (x: number, y: number): [number, number] => [ox + x * s, oy - y * s]
  const [n1x, n1y] = P(0, 0)
  const [n2x, n2y] = P(1875, 0)
  const [n3x, n3y] = P(1200, -900)
  return (
    <Svg
      width={404}
      height={262}
      title={d(
        'Reticulado de dos barras colgado del techo: nodos 1 y 2 articulados arriba, nodo 3 libre abajo con una carga de 10 kN hacia abajo',
        'Two-bar truss hanging from the ceiling: nodes 1 and 2 pinned at the top, node 3 free below with a 10 kN downward load',
      )}
    >
      <Label x={202} y={14} size={9} className={C.muted}>
        {d('nodos: 1 (0, 0) · 2 (1875, 0) · 3 (1200, −900) mm', 'nodes: 1 (0, 0) · 2 (1875, 0) · 3 (1200, −900) mm')}
      </Label>
      <line x1={n1x} y1={n1y} x2={n3x} y2={n3y} className={C.accent} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
      <line x1={n2x} y1={n2y} x2={n3x} y2={n3y} className={C.warm} stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeDasharray="10 3" />
      <CeilingPin x={n1x} y={n1y} />
      <CeilingPin x={n2x} y={n2y} />
      <Node x={n1x} y={n1y} r={4.5} className={C.solid} />
      <Node x={n2x} y={n2y} r={4.5} className={C.solid} />
      <Node x={n3x} y={n3y} r={4.5} className={C.solid} />
      <Label x={n1x - 16} y={n1y + 4} size={11} bold className={C.muted}>
        1
      </Label>
      <Label x={n2x + 16} y={n2y + 4} size={11} bold className={C.muted}>
        2
      </Label>
      <Label x={n3x - 14} y={n3y + 4} size={11} bold className={C.muted}>
        3
      </Label>
      <Arrow x1={n3x} y1={n3y + 6} x2={n3x} y2={n3y + 48} className={C.load} width={2.2} />
      <Label x={n3x + 8} y={n3y + 38} size={11} bold anchor="start" className={C.load}>
        P = 10 kN
      </Label>

      <Label x={134} y={146} size={10} bold anchor="end" className={C.accent}>
        (1) L = 1500 mm
      </Label>
      <Label x={134} y={160} size={9} anchor="end" className={C.accent}>
        c = 0.8 · s = −0.6
      </Label>
      <Label x={304} y={146} size={10} bold anchor="start" className={C.warm}>
        (2) L = 1125 mm
      </Label>
      <Label x={304} y={160} size={9} anchor="start" className={C.warm}>
        c = −0.6 · s = −0.8
      </Label>

      <Axes ox={22} oy={252} len={26} height={26} />
    </Svg>
  )
}

/** Local versus global axes of an inclined bar: c = cos θ, s = sin θ. */
function TrussTransform() {
  const d = useDgText()
  const ix = 80
  const iy = 180
  const jx = 280
  const jy = 70
  const L = Math.hypot(jx - ix, jy - iy)
  const ex = (jx - ix) / L
  const ey = (jy - iy) / L
  const ux = 44
  const uy = 30
  const proj = ex * ux + ey * -uy
  const fx = jx + ex * proj
  const fy = jy + ey * proj
  const theta = Math.atan2(iy - jy, jx - ix)
  const r = 44
  return (
    <Svg
      width={404}
      height={232}
      title={d(
        'Barra inclinada un ángulo θ: el desplazamiento global del nodo se proyecta sobre el eje de la barra con c = cos θ y s = sen θ',
        'Bar inclined at an angle θ: the node’s global displacement is projected onto the bar axis with c = cos θ and s = sin θ',
      )}
    >
      <line x1={ix} y1={iy} x2={jx} y2={jy} className={C.solid} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
      <line x1={jx} y1={jy} x2={jx + ex * 90} y2={jy + ey * 90} className={C.muted} stroke="currentColor" strokeWidth={1} strokeDasharray="5 4" />
      <Label x={jx + ex * 98} y={jy + ey * 98} size={12} italic className={C.muted}>
        x′
      </Label>
      <line x1={ix} y1={iy} x2={ix + 120} y2={iy} className={C.muted} stroke="currentColor" strokeWidth={1} strokeDasharray="5 4" />
      <path
        d={`M${ix + r} ${iy} A${r} ${r} 0 0 0 ${ix + r * Math.cos(theta)} ${iy - r * Math.sin(theta)}`}
        fill="none"
        className={C.accent}
        stroke="currentColor"
        strokeWidth={1.4}
      />
      <Label x={ix + r + 12} y={iy - 12} size={12} italic className={C.accent}>
        θ
      </Label>
      <Node x={ix} y={iy} r={4.5} className={C.solid} />
      <Node x={jx} y={jy} r={4.5} className={C.solid} />
      <Label x={ix - 12} y={iy + 4} size={12} bold className={C.muted}>
        i
      </Label>
      <Label x={jx - 14} y={jy - 12} size={12} bold className={C.muted}>
        j
      </Label>

      <Arrow x1={jx} y1={jy} x2={jx + ux} y2={jy} className={C.warm} width={1.6} />
      <Sub x={jx + ux + 6} y={jy + 2} main="u" sub="x" className={C.warm} size={12} anchor="start" />
      <Arrow x1={jx} y1={jy} x2={jx} y2={jy - uy} className={C.warm} width={1.6} />
      <Sub x={jx - 6} y={jy - uy - 2} main="u" sub="y" className={C.warm} size={12} anchor="end" />
      <line x1={jx + ux} y1={jy - uy} x2={fx} y2={fy} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" />
      <Arrow x1={jx} y1={jy} x2={fx} y2={fy} className={C.accent} width={2.2} />
      <SubText x={330} y={104} bold className={C.accent} text="u′ = c·u_x + s·u_y" />

      <Axes ox={24} oy={222} len={34} height={34} />
      <Label x={230} y={208} size={11} className={C.muted}>
        {d('c = cos θ = Δx/L · s = sen θ = Δy/L', 'c = cos θ = Δx/L · s = sin θ = Δy/L')}
      </Label>
    </Svg>
  )
}

/** Three classic mechanisms: each leaves the global stiffness matrix singular. */
function Mechanisms() {
  const d = useDgText()
  const panel = (x: number, title: string, body: ReactNode) => (
    <g>
      <Label x={x + 64} y={22} size={10} bold className={C.solid}>
        {title}
      </Label>
      {body}
      <Label x={x + 64} y={168} size={10} bold className={C.load}>
        {d('K singular', 'singular K')}
      </Label>
    </g>
  )
  const a = 6
  const b = 140
  const c = 274
  return (
    <Svg
      width={404}
      height={180}
      title={d(
        'Tres mecanismos: una barra apoyada solo en rodillos, un marco cuadrado articulado sin diagonal y dos barras alineadas cargadas transversalmente',
        'Three mechanisms: a bar resting only on rollers, a pinned square frame with no diagonal, and two aligned bars loaded transversely',
      )}
    >
      {panel(
        a,
        d('(a) solo rodillos', '(a) rollers only'),
        <g>
          <line x1={a + 16} y1={84} x2={a + 112} y2={84} className={C.solid} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
          <RollerSupport x={a + 22} y={86} />
          <RollerSupport x={a + 106} y={86} />
          <Arrow x1={a + 40} y1={60} x2={a + 92} y2={60} className={C.load} width={1.4} dashed />
          <Label x={a + 64} y={46} size={9} className={C.muted}>
            {d('se traslada libre', 'slides freely')}
          </Label>
        </g>,
      )}
      {panel(
        b,
        d('(b) sin diagonal', '(b) no diagonal'),
        <g>
          <path d={polyline([[b + 28, 120], [b + 46, 52], [b + 116, 52], [b + 98, 120]])} fill="none" className={C.ghost} stroke="currentColor" strokeWidth={1.4} strokeDasharray="4 3" />
          <path d={polyline([[b + 28, 120], [b + 28, 52], [b + 98, 52], [b + 98, 120]])} fill="none" className={C.solid} stroke="currentColor" strokeWidth={3} strokeLinejoin="round" />
          {[
            [b + 28, 120],
            [b + 28, 52],
            [b + 98, 52],
            [b + 98, 120],
          ].map(([x, y], i) => (
            <Node key={i} x={x} y={y} r={3.5} hollow className={C.solid} />
          ))}
          <PinSupport x={b + 28} y={124} />
          <PinSupport x={b + 98} y={124} />
          <Arrow x1={b + 2} y1={52} x2={b + 22} y2={52} className={C.load} width={1.8} />
        </g>,
      )}
      {panel(
        c,
        d('(c) barras alineadas', '(c) aligned bars'),
        <g>
          <path d={polyline([[c + 14, 84], [c + 64, 104], [c + 114, 84]])} fill="none" className={C.ghost} stroke="currentColor" strokeWidth={1.4} strokeDasharray="4 3" />
          <line x1={c + 14} y1={84} x2={c + 114} y2={84} className={C.solid} stroke="currentColor" strokeWidth={3} strokeLinecap="round" />
          <Node x={c + 64} y={84} r={3.5} hollow className={C.solid} />
          <PinSupport x={c + 14} y={84} />
          <PinSupport x={c + 114} y={84} />
          <Arrow x1={c + 64} y1={40} x2={c + 64} y2={78} className={C.load} width={1.8} />
        </g>,
      )}
    </Svg>
  )
}

export const courseBDiagrams: DiagramRegistry = {
  'c4-spring-analogy': SpringAnalogy,
  'c4-bar-element': BarElement,
  'c4-stepped-bar': SteppedBar,
  'c4-distributed-load': DistributedLoad,
  'c4-solid-bar-check': SolidBarCheck,
  'c5-spring-network': SpringNetwork,
  'c5-assembly-map': AssemblyMap,
  'c5-partition': Partition,
  'c5-truss-two-bar': TrussTwoBar,
  'c5-truss-transform': TrussTransform,
  'c5-mechanisms': Mechanisms,
}
