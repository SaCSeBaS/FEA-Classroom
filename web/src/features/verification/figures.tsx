import type { ReactNode } from 'react'
import {
  Arrow,
  C,
  DimArrow,
  DistributedLoad,
  FixedSupport,
  Label,
  Node,
  PinSupport,
  RollerSupport,
  Svg,
  useDgText,
} from '@/components/diagrams/primitives'
import type { VerificationFigureId } from '@/content/verification'

/**
 * Figures for the reference problems. Same drawing language as the lesson
 * diagrams (`components/diagrams/primitives`): `currentColor` strokes with the
 * semantic colour classes, so they follow the light/dark theme.
 * Each figure is schematic: proportions are indicative, the dimensions are in
 * the labels.
 */

const bodyProps = {
  className: C.line,
  fill: 'currentColor',
  fillOpacity: 0.12,
  stroke: 'currentColor',
  strokeWidth: 1.4,
} as const

function Body({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={1.5} {...bodyProps} />
}

function AxialBar({ title }: { title: string }) {
  const d = useDgText()
  return (
    <Svg width={340} height={120} title={title}>
      <FixedSupport x={40} y={60} width={46} vertical />
      <Body x={40} y={48} w={220} h={24} />
      <Arrow x1={262} y1={60} x2={310} y2={60} className={C.load} width={2} />
      <Label x={316} y={60} className={C.load} anchor="start" bold>
        F
      </Label>
      <DimArrow x1={40} y1={96} x2={260} y2={96} />
      <Label x={150} y={108} className={C.muted} size={11}>
        L = 500 mm
      </Label>
      <Label x={150} y={30} className={C.muted} size={11}>
        {d('sección 10 × 10 mm', 'section 10 × 10 mm')}
      </Label>
    </Svg>
  )
}

function Cantilever({ title }: { title: string }) {
  const d = useDgText()
  return (
    <Svg width={340} height={140} title={title}>
      <FixedSupport x={40} y={60} width={50} vertical />
      <Body x={40} y={52} w={240} h={16} />
      <path
        d="M40 60 Q 180 64 280 84"
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeDasharray="5 4"
      />
      <Arrow x1={280} y1={14} x2={280} y2={50} className={C.load} width={2} />
      <Label x={288} y={22} className={C.load} anchor="start" bold>
        F = 100 N
      </Label>
      <Label x={292} y={84} className={C.warm} anchor="start" size={11}>
        δ
      </Label>
      <DimArrow x1={40} y1={112} x2={280} y2={112} />
      <Label x={160} y={126} className={C.muted} size={11}>
        {d('L = 200 mm · sección 20 × 10 mm', 'L = 200 mm · section 20 × 10 mm')}
      </Label>
    </Svg>
  )
}

function SimplySupportedBeam({ title }: { title: string }) {
  return (
    <Svg width={340} height={140} title={title}>
      <DistributedLoad x1={40} x2={300} y={56} count={11} label="q = 2 N/mm" />
      <Body x={34} y={58} w={272} h={16} />
      <PinSupport x={40} y={74} />
      <RollerSupport x={300} y={74} />
      <Label x={40} y={116} className={C.fixed} size={11}>
        A
      </Label>
      <Label x={300} y={116} className={C.fixed} size={11}>
        B
      </Label>
      <DimArrow x1={40} y1={128} x2={300} y2={128} />
      <Label x={170} y={118} className={C.muted} size={11}>
        L = 1000 mm
      </Label>
    </Svg>
  )
}

function TorsionShaft({ title }: { title: string }) {
  const d = useDgText()
  return (
    <Svg width={340} height={130} title={title}>
      <FixedSupport x={40} y={62} width={56} vertical />
      <rect x={40} y={44} width={230} height={36} {...bodyProps} />
      <ellipse cx={270} cy={62} rx={8} ry={18} {...bodyProps} />
      {/* torque: a curved arrow around the axis */}
      <path
        d="M 296 40 A 12 24 0 1 1 296 84"
        fill="none"
        className={C.load}
        stroke="currentColor"
        strokeWidth={2}
      />
      <Arrow x1={300} y1={88} x2={292} y2={84} className={C.load} width={2} />
      <Label x={316} y={62} className={C.load} anchor="start" bold>
        T
      </Label>
      <line x1={20} y1={62} x2={330} y2={62} className={C.ghost} stroke="currentColor" strokeDasharray="6 3 2 3" />
      <DimArrow x1={40} y1={104} x2={270} y2={104} />
      <Label x={155} y={118} className={C.muted} size={11}>
        {d('L = 300 mm · d = 20 mm', 'L = 300 mm · d = 20 mm')}
      </Label>
      <Label x={155} y={32} className={C.warm} size={11}>
        {d('giro φ entre secciones', 'twist φ between sections')}
      </Label>
    </Svg>
  )
}

function PlaneTruss({ title }: { title: string }) {
  // 800 × 300 mm scaled by 0.3, origin at (50, 130).
  const p = (x: number, y: number) => [50 + x * 0.3, 130 - y * 0.3] as const
  const [x1, y1] = p(0, 0)
  const [x2, y2] = p(800, 0)
  const [x3, y3] = p(400, 300)
  const bar = (ax: number, ay: number, bx: number, by: number) => (
    <line x1={ax} y1={ay} x2={bx} y2={by} className={C.solid} stroke="currentColor" strokeWidth={3} strokeLinecap="round" />
  )
  return (
    <Svg width={340} height={170} title={title}>
      {bar(x1, y1, x3, y3)}
      {bar(x2, y2, x3, y3)}
      {bar(x1, y1, x2, y2)}
      <Node x={x1} y={y1} />
      <Node x={x2} y={y2} />
      <Node x={x3} y={y3} />
      <PinSupport x={x1} y={y1 + 4} />
      <RollerSupport x={x2} y={y2 + 4} />
      <Arrow x1={x3} y1={y3 - 34} x2={x3} y2={y3 - 6} className={C.load} width={2} />
      <Label x={x3 + 8} y={y3 - 28} className={C.load} anchor="start" bold>
        P = 10 kN
      </Label>
      <Label x={x1 - 8} y={y1 - 10} anchor="end" size={11}>
        1
      </Label>
      <Label x={x2 + 8} y={y2 - 10} anchor="start" size={11}>
        2
      </Label>
      <Label x={x3 - 10} y={y3 - 6} anchor="end" size={11}>
        3
      </Label>
      <Label x={(x1 + x3) / 2 - 10} y={(y1 + y3) / 2} className={C.muted} anchor="end" size={10}>
        500
      </Label>
      <Label x={(x1 + x2) / 2} y={y1 + 12} className={C.muted} size={10}>
        800 mm
      </Label>
      <Label x={(x2 + x3) / 2 + 10} y={(y2 + y3) / 2} className={C.muted} anchor="start" size={10}>
        500
      </Label>
    </Svg>
  )
}

function ThickCylinder({ title }: { title: string }) {
  const d = useDgText()
  const cx = 110
  const cy = 90
  const ro = 70
  const ri = 35
  // hoop-stress profile: σθ(r) ∝ 1 + ro²/r², drawn to the right
  const pts = Array.from({ length: 21 }, (_, i) => {
    const r = 50 + (50 * i) / 20
    const s = (2500 / 7500) * 100 * (1 + 10000 / (r * r))
    return [220 + (r - 50) * 2, 150 - s * 0.7] as const
  })
  return (
    <Svg width={340} height={180} title={title}>
      {/* annulus: two circles with the even-odd rule leave the bore empty */}
      <path
        d={`M${cx - ro} ${cy} a${ro} ${ro} 0 1 0 ${2 * ro} 0 a${ro} ${ro} 0 1 0 ${-2 * ro} 0 Z M${cx - ri} ${cy} a${ri} ${ri} 0 1 0 ${2 * ri} 0 a${ri} ${ri} 0 1 0 ${-2 * ri} 0 Z`}
        fillRule="evenodd"
        {...bodyProps}
      />
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4
        return (
          <Arrow
            key={k}
            x1={cx + Math.cos(a) * 12}
            y1={cy + Math.sin(a) * 12}
            x2={cx + Math.cos(a) * (ri - 2)}
            y2={cy + Math.sin(a) * (ri - 2)}
            className={C.load}
            width={1.3}
            head={5}
          />
        )
      })}
      <Label x={cx} y={cy} className={C.load} bold size={11}>
        p
      </Label>
      <Label x={cx} y={cy + ro + 12} className={C.muted} size={10}>
        {d('rᵢ = 50 · rₒ = 100 mm', 'rᵢ = 50 · rₒ = 100 mm')}
      </Label>
      {/* plot */}
      <line x1={220} y1={150} x2={330} y2={150} className={C.muted} stroke="currentColor" />
      <line x1={220} y1={150} x2={220} y2={20} className={C.muted} stroke="currentColor" />
      <polyline
        points={pts.map(([x, y]) => `${x},${y}`).join(' ')}
        fill="none"
        className={C.accent}
        stroke="currentColor"
        strokeWidth={2}
      />
      <Label x={226} y={28} className={C.accent} anchor="start" size={10}>
        σθ(rᵢ) = 166.7 MPa
      </Label>
      <Label x={322} y={120} className={C.accent} anchor="end" size={10}>
        66.7
      </Label>
      <Label x={220} y={162} className={C.muted} size={10}>
        rᵢ
      </Label>
      <Label x={320} y={162} className={C.muted} size={10}>
        rₒ
      </Label>
    </Svg>
  )
}

function PlateHole({ title }: { title: string }) {
  return (
    <Svg width={340} height={140} title={title}>
      <rect x={50} y={30} width={240} height={70} rx={1.5} {...bodyProps} />
      <circle cx={170} cy={65} r={14} className={C.line} fill="none" stroke="currentColor" strokeWidth={1.4} />
      {[40, 65, 90].map((y) => (
        <Arrow key={`l${y}`} x1={48} y1={y} x2={20} y2={y} className={C.load} width={1.6} head={6} />
      ))}
      {[40, 65, 90].map((y) => (
        <Arrow key={`r${y}`} x1={292} y1={y} x2={320} y2={y} className={C.load} width={1.6} head={6} />
      ))}
      <Label x={12} y={20} className={C.load} anchor="start" bold>
        F
      </Label>
      <Label x={328} y={20} className={C.load} anchor="end" bold>
        F
      </Label>
      <Node x={170} y={51} r={4} className={C.warm} />
      <Label x={180} y={44} className={C.warm} anchor="start" size={11}>
        σmax
      </Label>
      <DimArrow x1={302} y1={30} x2={302} y2={100} />
      <Label x={312} y={112} className={C.muted} size={10}>
        W = 100
      </Label>
      <Label x={170} y={120} className={C.muted} size={10}>
        d = 20 mm · t = 5 mm
      </Label>
    </Svg>
  )
}

function EulerColumn({ title }: { title: string }) {
  const d = useDgText()
  return (
    <Svg width={340} height={200} title={title}>
      <PinSupport x={170} y={170} />
      <line x1={170} y1={40} x2={170} y2={170} className={C.solid} stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
      <path
        d="M170 40 Q 214 105 170 170"
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="5 4"
      />
      {/* top guide: lateral restraint */}
      <line x1={150} y1={40} x2={158} y2={40} className={C.fixed} stroke="currentColor" strokeWidth={2} />
      <line x1={182} y1={40} x2={190} y2={40} className={C.fixed} stroke="currentColor" strokeWidth={2} />
      <Arrow x1={170} y1={6} x2={170} y2={36} className={C.load} width={2} />
      <Label x={178} y={14} className={C.load} anchor="start" bold>
        P
      </Label>
      <DimArrow x1={110} y1={40} x2={110} y2={170} />
      <Label x={102} y={105} className={C.muted} anchor="end" size={11}>
        L = 1000 mm
      </Label>
      <Label x={222} y={105} className={C.warm} anchor="start" size={11}>
        {d('modo 1', 'mode 1')}
      </Label>
      <Label x={222} y={121} className={C.muted} anchor="start" size={10}>
        d = 20 mm
      </Label>
    </Svg>
  )
}

function Conduction1D({ title }: { title: string }) {
  const d = useDgText()
  return (
    <Svg width={340} height={170} title={title}>
      <rect x={60} y={20} width={200} height={34} rx={1.5} {...bodyProps} />
      <rect x={52} y={20} width={8} height={34} className={C.load} fill="currentColor" fillOpacity={0.5} />
      <rect x={260} y={20} width={8} height={34} className={C.accent} fill="currentColor" fillOpacity={0.5} />
      <Label x={46} y={37} className={C.load} anchor="end" bold size={11}>
        T₁
      </Label>
      <Label x={274} y={37} className={C.accent} anchor="start" bold size={11}>
        T₂
      </Label>
      <Label x={160} y={12} className={C.muted} size={10}>
        {d('laterales aislados', 'insulated sides')}
      </Label>
      {/* T(x) plot */}
      <line x1={60} y1={150} x2={270} y2={150} className={C.muted} stroke="currentColor" />
      <line x1={60} y1={150} x2={60} y2={68} className={C.muted} stroke="currentColor" />
      <line x1={60} y1={74} x2={260} y2={134} className={C.accent} stroke="currentColor" strokeWidth={2} />
      <Label x={56} y={74} className={C.muted} anchor="end" size={10}>
        100 °C
      </Label>
      <Label x={264} y={128} className={C.muted} anchor="start" size={10}>
        20 °C
      </Label>
      <Node x={160} y={104} r={4} className={C.warm} />
      <Label x={168} y={96} className={C.warm} anchor="start" size={10}>
        60 °C
      </Label>
      <Label x={160} y={162} className={C.muted} size={10}>
        x · L = 100 mm
      </Label>
    </Svg>
  )
}

function MassSpring({ title }: { title: string }) {
  const d = useDgText()
  const coil = Array.from({ length: 9 }, (_, i) => `${i % 2 === 0 ? 62 : 78},${112 - i * 7}`).join(' ')
  return (
    <Svg width={340} height={150} title={title}>
      <FixedSupport x={70} y={130} width={50} />
      <polyline points={`70,130 70,118 ${coil} 70,52 70,46`} fill="none" className={C.solid} stroke="currentColor" strokeWidth={1.5} />
      <rect x={48} y={22} width={44} height={24} rx={2} className={C.accent} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={1.5} />
      <Label x={70} y={34} className={C.accent} bold size={11}>
        m
      </Label>
      <Label x={88} y={88} className={C.solid} anchor="start" size={11}>
        k
      </Label>
      <Label x={130} y={80} className={C.muted} size={14}>
        ≡
      </Label>
      <FixedSupport x={170} y={80} width={40} vertical />
      <rect x={170} y={74} width={130} height={12} rx={1.5} {...bodyProps} />
      <rect x={292} y={62} width={22} height={22} rx={2} className={C.accent} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={1.5} />
      <Label x={303} y={74} className={C.accent} bold size={10}>
        m
      </Label>
      <Arrow x1={330} y1={58} x2={330} y2={90} className={C.warm} width={1.4} head={5} />
      <Arrow x1={330} y1={90} x2={330} y2={58} className={C.warm} width={1.4} head={5} />
      <Label x={235} y={110} className={C.muted} size={10}>
        k = 3EI/L³ = 125 N/mm
      </Label>
      <Label x={235} y={126} className={C.muted} size={10}>
        {d('m = 2 kg en el extremo', 'm = 2 kg at the tip')}
      </Label>
    </Svg>
  )
}

/** Quarter elliptic ring used by both NAFEMS figures (plan view). */
function quarterRing(ox: number, oy: number, s: number) {
  const pt = (a: number, b: number, t: number) => [ox + a * s * Math.cos(t), oy - b * s * Math.sin(t)] as const
  const n = 24
  const outer = Array.from({ length: n + 1 }, (_, i) => pt(3.25, 2.75, (i / n) * (Math.PI / 2)))
  const inner = Array.from({ length: n + 1 }, (_, i) => pt(2, 1, (1 - i / n) * (Math.PI / 2)))
  const path = [...outer, ...inner].map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z'
  return { path, outer, pt }
}

function SymmetryMarks({ ox, oy, s }: { ox: number; oy: number; s: number }) {
  const ticks: ReactNode[] = []
  for (let i = 0; i < 4; i++) {
    const x = ox + (2 + (1.25 * (i + 0.5)) / 4) * s
    ticks.push(<RollerSupport key={`x${i}`} x={x} y={oy} />)
  }
  return <g>{ticks}</g>
}

function NafemsLE1({ title }: { title: string }) {
  const ox = 40
  const oy = 160
  const s = 42
  const { path, outer, pt } = quarterRing(ox, oy, s)
  const [dx, dy] = pt(2, 1, 0)
  return (
    <Svg width={340} height={200} title={title}>
      <path d={path} {...bodyProps} />
      {outer.filter((_, i) => i % 4 === 2).map(([x, y], i) => {
        const vx = x - ox
        const vy = y - oy
        const len = Math.hypot(vx, vy)
        return (
          <Arrow key={i} x1={x} y1={y} x2={x + (vx / len) * 20} y2={y + (vy / len) * 20} className={C.load} width={1.5} head={5} />
        )
      })}
      <SymmetryMarks ox={ox} oy={oy} s={s} />
      {/* symmetry on the y axis: rollers drawn as short wall ticks */}
      {[0, 1, 2, 3].map((i) => {
        const y = oy - (1 + (1.75 * (i + 0.5)) / 4) * s
        return <FixedSupport key={i} x={ox} y={y} width={12} vertical />
      })}
      <Node x={dx} y={dy} r={4} className={C.warm} />
      <Label x={dx - 4} y={dy - 12} className={C.warm} bold size={11}>
        D
      </Label>
      <Label x={250} y={40} className={C.load} anchor="start" size={11}>
        p = 10 MPa
      </Label>
      <Label x={ox + 6} y={20} className={C.muted} anchor="start" size={10}>
        y
      </Label>
      <Label x={330} y={oy} className={C.muted} anchor="end" size={10}>
        x
      </Label>
    </Svg>
  )
}

function NafemsLE10({ title }: { title: string }) {
  const d = useDgText()
  // Oblique projection: plan scaled, thickness drawn as a vertical offset.
  const ox = 40
  const oy = 150
  const s = 38
  const th = 24
  const { path, pt } = quarterRing(ox, oy, s)
  const top = quarterRing(ox, oy - th, s)
  const [dx, dy] = top.pt(2, 1, 0)
  const [ax, ay] = pt(3.25, 2.75, 0)
  return (
    <Svg width={340} height={190} title={title}>
      <path d={path} className={C.ghost} fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="3 3" />
      <line x1={ax} y1={ay} x2={ax} y2={ay - th} className={C.line} stroke="currentColor" strokeWidth={1.2} />
      <path d={top.path} {...bodyProps} />
      {Array.from({ length: 6 }, (_, i) => {
        const [x, y] = top.pt(2.6, 1.9, ((i + 0.5) / 6) * (Math.PI / 2))
        return <Arrow key={i} x1={x} y1={y - 22} x2={x} y2={y - 2} className={C.load} width={1.3} head={5} />
      })}
      <Node x={dx} y={dy} r={4} className={C.warm} />
      <Label x={dx - 2} y={dy + 13} className={C.warm} bold size={11}>
        D
      </Label>
      <Label x={250} y={24} className={C.load} anchor="start" size={11}>
        p = 1 MPa
      </Label>
      <Label x={250} y={180} className={C.muted} anchor="start" size={10}>
        {d('espesor 0.6 m', 'thickness 0.6 m')}
      </Label>
    </Svg>
  )
}

const registry: Record<VerificationFigureId, (p: { title: string }) => JSX.Element> = {
  'axial-bar': AxialBar,
  cantilever: Cantilever,
  'ss-beam': SimplySupportedBeam,
  'torsion-shaft': TorsionShaft,
  'plane-truss': PlaneTruss,
  'thick-cylinder': ThickCylinder,
  'plate-hole': PlateHole,
  'euler-column': EulerColumn,
  'conduction-1d': Conduction1D,
  'mass-spring': MassSpring,
  'nafems-le1': NafemsLE1,
  'nafems-le10': NafemsLE10,
}

export function VerificationFigure({ id, title }: { id: VerificationFigureId; title: string }) {
  const Figure = registry[id]
  return <Figure title={title} />
}
