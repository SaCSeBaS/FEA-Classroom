import { Arrow, Box, C, Label, Node, Svg, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * A control volume in a flowing fluid, with the five terms of the momentum
 * equation named on the faces where they physically act.
 */
function NavierStokesControlVolume() {
  const d = useDgText()

  const chips: { sym: string; es: string; en: string; hot?: boolean }[] = [
    { sym: '∂(ρu)/∂t', es: 'transitorio', en: 'transient' },
    { sym: 'ρ(u·∇)u', es: 'convectivo · NO LINEAL', en: 'convective · NONLINEAR', hot: true },
    { sym: '−∇p', es: 'presión', en: 'pressure' },
    { sym: 'μ∇²u', es: 'viscoso', en: 'viscous' },
    { sym: 'ρg', es: 'fuerza másica', en: 'body force' },
  ]

  return (
    <Svg
      width={420}
      height={240}
      title={d(
        'Volumen de control en un fluido y los cinco términos de la ecuación de cantidad de movimiento',
        'A control volume in a fluid and the five terms of the momentum equation',
      )}
    >
      {/* Background streamlines. */}
      <g className={C.ghost} stroke="currentColor" strokeWidth={1} fill="none">
        <path d="M8 56 C 100 44, 300 44, 412 54" />
        <path d="M8 86 C 100 80, 300 80, 412 88" />
        <path d="M8 116 C 100 118, 300 118, 412 120" />
      </g>

      {/* Control volume. */}
      <rect
        x={150}
        y={40}
        width={120}
        height={90}
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.07}
        stroke="currentColor"
        strokeWidth={1.6}
      />
      <Label x={158} y={50} className={C.muted} size={9} anchor="start">
        {d('dV', 'dV')}
      </Label>

      {/* Mass / momentum flux through the vertical faces — the convective term. */}
      <Arrow x1={104} y1={74} x2={147} y2={74} className={C.accent} width={1.8} head={8} />
      <Arrow x1={273} y1={74} x2={320} y2={74} className={C.accent} width={1.8} head={8} />
      <Label x={104} y={63} className={C.accent} size={10} anchor="start" bold>
        ρu
      </Label>
      <Label x={320} y={63} className={C.accent} size={10} anchor="end" bold>
        ρu + d(ρu)
      </Label>
      {/* Vertical flux, to make clear the balance is over every face. */}
      <Arrow x1={200} y1={18} x2={200} y2={37} className={C.accent} width={1.2} head={6} />
      <Arrow x1={200} y1={133} x2={200} y2={152} className={C.accent} width={1.2} head={6} />
      <Label x={208} y={22} className={C.accent} size={9} anchor="start">
        ρv
      </Label>

      {/* Pressure pushing on the faces. */}
      <Arrow x1={136} y1={108} x2={152} y2={108} className={C.load} width={1.5} head={6} />
      <Arrow x1={284} y1={108} x2={268} y2={108} className={C.load} width={1.5} head={6} />
      <Label x={132} y={108} className={C.load} size={10} anchor="end" italic>
        p
      </Label>
      <Label x={288} y={108} className={C.load} size={10} anchor="start" italic>
        p + dp
      </Label>

      {/* Viscous shear on the horizontal faces. */}
      <Arrow x1={222} y1={34} x2={262} y2={34} className={C.warm} width={1.4} head={6} />
      <Arrow x1={198} y1={136} x2={158} y2={136} className={C.warm} width={1.4} head={6} />
      <Label x={266} y={34} className={C.warm} size={10} anchor="start" italic>
        τ
      </Label>
      <Label x={154} y={136} className={C.warm} size={10} anchor="end" italic>
        τ
      </Label>

      {/* Body force. */}
      <Arrow x1={210} y1={78} x2={210} y2={112} className={C.fixed} width={1.5} head={7} />
      <Label x={218} y={98} className={C.fixed} size={10} anchor="start" bold>
        ρg
      </Label>

      {/* Term strip. */}
      {chips.map((c, i) => {
        const x = 10 + i * 81
        return (
          <g key={c.sym}>
            <rect
              x={x}
              y={170}
              width={76}
              height={38}
              rx={6}
              className={c.hot ? C.accent : C.line}
              fill="currentColor"
              fillOpacity={c.hot ? 0.14 : 0.05}
              stroke="currentColor"
              strokeWidth={c.hot ? 1.5 : 1}
            />
            <Label x={x + 38} y={184} className={c.hot ? C.accent : C.solid} size={11} bold>
              {c.sym}
            </Label>
            <Label x={x + 38} y={198} className={c.hot ? C.accent : C.muted} size={7.5}>
              {d(c.es, c.en)}
            </Label>
          </g>
        )
      })}
      <Label x={210} y={158} className={C.muted} size={9}>
        {d(
          'ρ Du/Dt  =  −∇p + μ∇²u + ρg     (balance sobre el volumen de control)',
          'ρ Du/Dt  =  −∇p + μ∇²u + ρg     (balance over the control volume)',
        )}
      </Label>
      <Label x={210} y={226} className={C.accent} size={10} bold>
        {d(
          'Sólo el segundo término es no lineal — y en él está toda la dificultad del CFD',
          'Only the second term is nonlinear — and all of CFD’s difficulty lives in it',
        )}
      </Label>
    </Svg>
  )
}

/** Where the unknown lives, and what each method conserves. */
function FvmVsFem() {
  const d = useDgText()

  const cells = (ox: number, w: number) => {
    const lines: string[] = []
    for (let i = 0; i <= 3; i++) lines.push(`M${ox + i * w} 50 L${ox + i * w} 130`)
    for (let j = 0; j <= 2; j++) lines.push(`M${ox} ${50 + j * 40} L${ox + 3 * w} ${50 + j * 40}`)
    return lines
  }

  return (
    <Svg
      width={420}
      height={236}
      title={d(
        'Volúmenes finitos frente a elementos finitos: dónde vive la incógnita',
        'Finite volumes versus finite elements: where the unknown lives',
      )}
    >
      <line x1={210} y1={22} x2={210} y2={200} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="4 4" />

      {/* ---------------- FVM ---------------- */}
      <Label x={104} y={26} className={C.solid} size={12} bold>
        {d('Volúmenes finitos (MVF)', 'Finite volumes (FVM)')}
      </Label>
      {/* The two cells that share the highlighted face. */}
      <rect x={24} y={50} width={56} height={40} className={C.accent} fill="currentColor" fillOpacity={0.12} />
      <rect x={80} y={50} width={56} height={40} className={C.warm} fill="currentColor" fillOpacity={0.12} />
      <g className={C.line} stroke="currentColor" strokeWidth={1.1} fill="none">
        {cells(24, 56).map((p, i) => (
          <path key={i} d={p} />
        ))}
      </g>
      {/* The shared face, drawn strongly. */}
      <line x1={80} y1={50} x2={80} y2={90} className={C.solid} stroke="currentColor" strokeWidth={2.4} />
      {/* Unknowns at the centroids. */}
      {[52, 108, 164].map((x) =>
        [70, 110].map((y) => <Node key={`${x}-${y}`} x={x} y={y} r={3} className={C.solid} />),
      )}
      <Label x={46} y={84} className={C.accent} size={10} anchor="end" bold>
        A
      </Label>
      <Label x={114} y={84} className={C.warm} size={10} anchor="start" bold>
        B
      </Label>
      <Arrow x1={62} y1={70} x2={98} y2={70} className={C.load} width={2} head={8} />
      <Label x={80} y={40} className={C.load} size={10} bold>
        F
      </Label>
      <Label x={104} y={150} className={C.solid} size={10} bold>
        {d('Incógnita en el centroide', 'Unknown at the cell centroid')}
      </Label>
      <Label x={104} y={166} className={C.muted} size={9}>
        {d('lo que sale de A entra en B', 'what leaves A enters B')}
      </Label>
      <Label x={104} y={180} className={C.accent} size={9.5} bold>
        {d('conservación exacta, celda a celda', 'exact conservation, cell by cell')}
      </Label>

      {/* ---------------- FEM ---------------- */}
      <Label x={316} y={26} className={C.solid} size={12} bold>
        {d('Elementos finitos (MEF)', 'Finite elements (FEM)')}
      </Label>
      <rect x={244} y={50} width={50} height={40} className={C.accent} fill="currentColor" fillOpacity={0.12} />
      <g className={C.line} stroke="currentColor" strokeWidth={1.1} fill="none">
        {cells(244, 50).map((p, i) => (
          <path key={i} d={p} />
        ))}
      </g>
      {/* Unknowns at the nodes. */}
      {[244, 294, 344, 394].map((x) =>
        [50, 90, 130].map((y) => <Node key={`${x}-${y}`} x={x} y={y} r={3} />),
      )}
      {/* The interpolation inside one element. */}
      <path
        d={polyline([
          [244, 78],
          [262, 70],
          [280, 64],
          [294, 62],
        ])}
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="4 3"
      />
      <Label x={269} y={104} className={C.warm} size={9.5} italic>
        u ≈ Σ Nᵢ uᵢ
      </Label>
      <Label x={316} y={150} className={C.solid} size={10} bold>
        {d('Incógnita en los nodos', 'Unknown at the nodes')}
      </Label>
      <Label x={316} y={166} className={C.muted} size={9}>
        {d('interpolada dentro del elemento', 'interpolated inside the element')}
      </Label>
      <Label x={316} y={180} className={C.accent} size={9.5} bold>
        {d('conservación sólo en sentido integral', 'conservation only in an integral sense')}
      </Label>

      <Label x={210} y={212} className={C.muted} size={10}>
        {d(
          'Por eso el MVF domina en CFD y el MEF en sólidos.',
          'That is why FVM dominates CFD and FEM dominates solids.',
        )}
      </Label>
    </Svg>
  )
}

/** What each turbulence family resolves, and what it costs. */
function TurbulenceModels() {
  const d = useDgText()

  const eddies: [number, number, number][] = [
    [22, 20, 13], [62, 16, 9], [98, 24, 11], [18, 52, 10], [50, 46, 14],
    [88, 52, 8], [112, 44, 6], [30, 80, 8], [66, 76, 11], [100, 78, 9],
    [44, 66, 5], [76, 34, 5], [14, 34, 4], [110, 66, 5], [36, 34, 4],
    [80, 60, 4], [56, 62, 3], [92, 36, 3], [24, 66, 3], [104, 56, 3],
  ]
  const large = eddies.filter(([, , r]) => r >= 8)
  const small = eddies.filter(([, , r]) => r < 8)

  const panels = [
    { ox: 10, title: 'RANS', es: 'todo modelado', en: 'everything modelled' },
    { ox: 147, title: 'LES', es: 'grandes resueltas', en: 'large eddies resolved' },
    { ox: 284, title: 'DNS', es: 'todas las escalas', en: 'all scales resolved' },
  ]

  return (
    <Svg
      width={420}
      height={242}
      title={d(
        'RANS, LES y DNS: qué escalas resuelve cada familia y a qué costo',
        'RANS, LES and DNS: which scales each family resolves and at what cost',
      )}
    >
      {panels.map((p) => (
        <g key={p.title}>
          <rect
            x={p.ox}
            y={48}
            width={126}
            height={94}
            rx={5}
            className={C.line}
            fill="currentColor"
            fillOpacity={0.04}
            stroke="currentColor"
            strokeWidth={1.1}
          />
          <Label x={p.ox + 63} y={34} className={C.solid} size={13} bold>
            {p.title}
          </Label>
          <Label x={p.ox + 63} y={158} className={C.muted} size={9}>
            {d(p.es, p.en)}
          </Label>
        </g>
      ))}

      {/* RANS — only the smooth mean flow survives. */}
      <g className={C.accent} stroke="currentColor" strokeWidth={1.4} fill="none">
        {[66, 82, 98, 114].map((y) => (
          <path key={y} d={`M20 ${y} L120 ${y}`} />
        ))}
      </g>
      {[66, 82, 98, 114].map((y) => (
        <Arrow key={y} x1={100} y1={y} x2={124} y2={y} className={C.accent} width={1.4} head={6} />
      ))}
      <Label x={73} y={58} className={C.muted} size={8}>
        {d('flujo medio', 'mean flow')}
      </Label>

      {/* LES — large eddies drawn, subgrid as faint texture. */}
      <g transform="translate(147 48)">
        {small.map(([x, y, r], i) => (
          <circle key={`s${i}`} cx={x} cy={y} r={r} className={C.ghost} fill="currentColor" fillOpacity={0.5} />
        ))}
        {large.map(([x, y, r], i) => (
          <circle
            key={`l${i}`}
            cx={x}
            cy={y}
            r={r}
            className={C.accent}
            fill="currentColor"
            fillOpacity={0.14}
            stroke="currentColor"
            strokeWidth={1.3}
          />
        ))}
      </g>
      <Label x={210} y={136} className={C.muted} size={8}>
        {d('subescala modelada', 'subgrid modelled')}
      </Label>

      {/* DNS — every scale drawn. */}
      <g transform="translate(284 48)">
        {eddies.map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            className={C.accent}
            fill="currentColor"
            fillOpacity={0.12}
            stroke="currentColor"
            strokeWidth={1.1}
          />
        ))}
      </g>

      {/* Cost axis. */}
      <Arrow x1={20} y1={192} x2={404} y2={192} className={C.muted} width={1.3} head={7} />
      {[
        { x: 73, label: '≈ 1×' },
        { x: 210, label: '≈ 10³×' },
        { x: 347, label: '≈ 10⁶×' },
      ].map((t) => (
        <g key={t.label}>
          <line x1={t.x} y1={186} x2={t.x} y2={198} className={C.muted} stroke="currentColor" strokeWidth={1.2} />
          <Label x={t.x} y={178} className={C.warm} size={10} bold>
            {t.label}
          </Label>
        </g>
      ))}
      <Label x={210} y={210} className={C.muted} size={9}>
        {d('costo computacional →', 'computational cost →')}
      </Label>
      <Label x={210} y={230} className={C.load} size={10} bold>
        {d(
          'DNS necesita N ∝ Re⁹ᐟ⁴ celdas: inalcanzable en ingeniería industrial',
          'DNS needs N ∝ Re⁹ᐟ⁴ cells: out of reach for industrial engineering',
        )}
      </Label>
    </Svg>
  )
}

/** The law of the wall, the forbidden buffer layer, and the two valid meshes. */
function BoundaryLayerYplus() {
  const d = useDgText()

  const x0 = 58
  const x1 = 348
  const yBase = 172
  const yTop = 38
  const upMax = 32

  const X = (yp: number) => x0 + (Math.log10(yp) / 4) * (x1 - x0)
  const Y = (up: number) => yBase - (up / upMax) * (yBase - yTop)

  const sub: [number, number][] = []
  for (let i = 0; i <= 20; i++) {
    const yp = 1 + (8 - 1) * (i / 20)
    sub.push([X(yp), Y(yp)])
  }
  const log: [number, number][] = []
  for (let i = 0; i <= 40; i++) {
    const yp = 15 * Math.pow(10000 / 15, i / 40)
    log.push([X(yp), Y((1 / 0.41) * Math.log(yp) + 5)])
  }

  return (
    <Svg
      width={420}
      height={262}
      title={d(
        'Estructura de la capa límite en variables de pared y las dos estrategias de mallado',
        'Boundary layer structure in wall units and the two valid meshing strategies',
      )}
    >
      {/* Buffer-layer band: the gap you must never land in. */}
      <rect
        x={X(5)}
        y={yTop}
        width={X(30) - X(5)}
        height={yBase - yTop}
        className={C.load}
        fill="currentColor"
        fillOpacity={0.12}
      />
      <Label x={(X(5) + X(30)) / 2} y={yTop - 10} className={C.load} size={9} bold>
        {d('5 < y⁺ < 30', '5 < y⁺ < 30')}
      </Label>

      {/* Axes. */}
      <line x1={x0} y1={yBase} x2={x1 + 6} y2={yBase} className={C.muted} stroke="currentColor" strokeWidth={1.2} />
      <line x1={x0} y1={yBase} x2={x0} y2={yTop - 4} className={C.muted} stroke="currentColor" strokeWidth={1.2} />
      {[1, 10, 100, 1000, 10000].map((t) => (
        <g key={t}>
          <line x1={X(t)} y1={yBase} x2={X(t)} y2={yBase + 5} className={C.muted} stroke="currentColor" strokeWidth={1} />
          <Label x={X(t)} y={yBase + 14} className={C.muted} size={9}>
            {t === 1 ? '1' : `10${['', '¹', '²', '³', '⁴'][Math.round(Math.log10(t))]}`}
          </Label>
        </g>
      ))}
      {[0, 10, 20, 30].map((u) => (
        <g key={u}>
          <line x1={x0 - 5} y1={Y(u)} x2={x0} y2={Y(u)} className={C.muted} stroke="currentColor" strokeWidth={1} />
          <Label x={x0 - 9} y={Y(u)} className={C.muted} size={9} anchor="end">
            {String(u)}
          </Label>
        </g>
      ))}
      <Label x={x1 + 12} y={yBase} className={C.muted} size={10} anchor="start" italic>
        y⁺
      </Label>
      <Label x={x0 - 6} y={yTop - 14} className={C.muted} size={10} anchor="end" italic>
        u⁺
      </Label>

      {/* Viscous sublayer: u+ = y+. */}
      <path d={polyline(sub)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={2} />
      <Label x={X(1.6)} y={Y(13)} className={C.accent} size={9} anchor="start" bold>
        {d('subcapa viscosa', 'viscous sublayer')}
      </Label>
      <Label x={X(1.6)} y={Y(10)} className={C.accent} size={9} anchor="start" italic>
        u⁺ = y⁺
      </Label>

      {/* Log layer. */}
      <path d={polyline(log)} fill="none" className={C.warm} stroke="currentColor" strokeWidth={2} />
      <Label x={X(900)} y={Y(13)} className={C.warm} size={9} bold>
        {d('capa logarítmica', 'log layer')}
      </Label>
      <Label x={X(900)} y={Y(10)} className={C.warm} size={9} italic>
        u⁺ = (1/κ) ln y⁺ + B
      </Label>

      {/* The two valid landing zones for the first cell. */}
      <Node x={X(1)} y={Y(1)} r={4.5} className={C.fixed} />
      <Label x={X(1) + 8} y={Y(3.4)} className={C.fixed} size={9} anchor="start" bold>
        {d('A · y⁺ ≈ 1', 'A · y⁺ ≈ 1')}
      </Label>
      <line
        x1={X(30)}
        y1={yBase - 6}
        x2={X(300)}
        y2={yBase - 6}
        className={C.fixed}
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Label x={(X(30) + X(300)) / 2} y={yBase - 16} className={C.fixed} size={9} bold>
        {d('B · 30 – 300', 'B · 30 – 300')}
      </Label>

      {/* The two meshes. */}
      {[
        { ox: 36, n: 9, h0: 2.2, g: 1.35, es: 'A · resolver la pared', en: 'A · resolve the wall' },
        { ox: 236, n: 4, h0: 9, g: 1.2, es: 'B · funciones de pared', en: 'B · wall functions' },
      ].map((m) => {
        let y = 236
        const rows: number[] = []
        for (let i = 0; i < m.n; i++) {
          rows.push(y)
          y -= m.h0 * Math.pow(m.g, i)
        }
        return (
          <g key={m.es}>
            <line x1={m.ox} y1={236} x2={m.ox + 148} y2={236} className={C.solid} stroke="currentColor" strokeWidth={2.2} />
            {rows.map((ry, i) => (
              <line
                key={i}
                x1={m.ox}
                y1={ry}
                x2={m.ox + 148}
                y2={ry}
                className={C.accent}
                stroke="currentColor"
                strokeWidth={0.9}
              />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={`v${i}`}
                x1={m.ox + i * 37}
                y1={236}
                x2={m.ox + i * 37}
                y2={rows[rows.length - 1]}
                className={C.accent}
                stroke="currentColor"
                strokeWidth={0.9}
              />
            ))}
            <Label x={m.ox + 74} y={248} className={C.fixed} size={9.5} bold>
              {d(m.es, m.en)}
            </Label>
          </g>
        )
      })}

      <Label x={210} y={206} className={C.load} size={9.5} bold>
        {d(
          'Nunca dejes el primer nodo en la zona roja: allí no vale ninguna de las dos leyes.',
          'Never leave the first node in the red zone: neither law holds there.',
        )}
      </Label>
    </Svg>
  )
}

/** One-way versus two-way coupling, and what crosses the interface. */
function FsiCoupling() {
  const d = useDgText()
  return (
    <Svg
      width={420}
      height={248}
      title={d(
        'Acoplamiento fluido-estructura unidireccional y bidireccional',
        'One-way and two-way fluid–structure coupling',
      )}
    >
      {/* ---- one-way ---- */}
      <Label x={210} y={18} className={C.solid} size={12} bold>
        {d('Unidireccional (one-way)', 'One-way coupling')}
      </Label>
      <Box x={30} y={32} w={120} h={42} label={d('CFD', 'CFD')} sublabel={d('fluido', 'fluid')} className={C.accent} filled />
      <Box x={270} y={32} w={120} h={42} label={d('FEA', 'FEA')} sublabel={d('estructura', 'structure')} className={C.solid} />
      <Arrow x1={154} y1={53} x2={266} y2={53} className={C.load} width={1.8} head={8} />
      <Label x={210} y={42} className={C.load} size={9} bold>
        {d('p, τ  →  fuerzas', 'p, τ  →  forces')}
      </Label>
      <Label x={210} y={66} className={C.muted} size={8.5}>
        {d('el sólido no devuelve nada', 'the solid sends nothing back')}
      </Label>
      <Label x={210} y={88} className={C.fixed} size={9}>
        {d(
          'válido si la deformación no cambia el campo de flujo',
          'valid when the deflection does not change the flow field',
        )}
      </Label>

      {/* ---- two-way ---- */}
      <line x1={14} y1={104} x2={406} y2={104} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="4 4" />
      <Label x={210} y={122} className={C.solid} size={12} bold>
        {d('Bidireccional (two-way)', 'Two-way coupling')}
      </Label>
      <Box x={30} y={138} w={120} h={42} label={d('CFD', 'CFD')} sublabel={d('malla móvil', 'moving mesh')} className={C.accent} filled />
      <Box x={270} y={138} w={120} h={42} label={d('FEA', 'FEA')} sublabel={d('gran desplazamiento', 'large displacement')} className={C.solid} />
      <Arrow x1={154} y1={148} x2={266} y2={148} className={C.load} width={1.8} head={8} />
      <Arrow x1={266} y1={172} x2={154} y2={172} className={C.warm} width={1.8} head={8} />
      <Label x={210} y={140} className={C.load} size={9} bold>
        {d('p, τ  →  F', 'p, τ  →  F')}
      </Label>
      <Label x={210} y={183} className={C.warm} size={9} bold>
        {d('u, u̇  →  mueve la malla', 'u, u̇  →  moves the mesh')}
      </Label>
      <Label x={210} y={161} className={C.muted} size={8}>
        {d('iterar hasta converger', 'iterate to convergence')}
      </Label>
      {/* The sub-iteration loop within one time step. */}
      <path
        d="M196 155 a14 14 0 1 0 28 0"
        fill="none"
        className={C.muted}
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="3 2"
      />

      {/* ---- added mass warning ---- */}
      <rect
        x={20}
        y={202}
        width={380}
        height={36}
        rx={7}
        className={C.load}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="5 3"
      />
      <Label x={210} y={214} className={C.load} size={10} bold>
        {d('Inestabilidad por masa añadida', 'Added-mass instability')}
      </Label>
      <Label x={210} y={228} className={C.load} size={9}>
        {d(
          'si ρfluido / ρsólido ≳ 1, el esquema particionado explícito diverge — usa sub-iteraciones o monolítico',
          'if ρfluid / ρsolid ≳ 1 the explicit partitioned scheme diverges — use sub-iterations or a monolithic solver',
        )}
      </Label>
    </Svg>
  )
}

export const fluidDiagrams: DiagramRegistry = {
  'navier-stokes-control-volume': NavierStokesControlVolume,
  'fvm-vs-fem': FvmVsFem,
  'turbulence-models': TurbulenceModels,
  'boundary-layer-yplus': BoundaryLayerYplus,
  'fsi-coupling': FsiCoupling,
}
