import { Arrow, Axes, C, DimArrow, FixedSupport, Label, Node, Svg, plot, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/** Faint rounded frame used to separate the cells of a catalogue figure. */
function Cell({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={8}
      fill="none"
      className={C.ghost}
      stroke="currentColor"
      strokeWidth={1}
    />
  )
}

/**
 * A catalogue of the loads and restraints a static model is built from, with
 * the honest note under each about what it really imposes.
 */
function BoundaryConditions() {
  const d = useDgText()
  const xs = [10, 109, 208, 307]
  const w = 87
  const r1 = 26
  const r2 = 176

  const body = (x: number, y: number, bw = 52, bh = 34) => (
    <rect
      x={x}
      y={y}
      width={bw}
      height={bh}
      rx={2}
      className={C.line}
      fill="currentColor"
      fillOpacity={0.1}
      stroke="currentColor"
      strokeWidth={1.3}
    />
  )

  const title = (x: number, y: number, es: string, en: string) => (
    <Label x={x + w / 2} y={y + 14} className={C.solid} size={9.5} bold>
      {d(es, en)}
    </Label>
  )

  const note = (x: number, y: number, es: string, en: string) => (
    <Label x={x + w / 2} y={y + 106} className={C.muted} size={8}>
      {d(es, en)}
    </Label>
  )

  // Bearing load: a cosine-distributed push on half of a hole.
  const bearing = Array.from({ length: 9 }, (_, k) => {
    const th = ((k - 4) * 20 * Math.PI) / 180
    const dx = Math.sin(th)
    const dy = Math.cos(th)
    const cxh = xs[2] + w / 2
    const cyh = r1 + 56
    const rh = 20
    const len = 15 * Math.cos(th)
    return {
      x1: cxh + (rh - len) * dx,
      y1: cyh + (rh - len) * dy,
      x2: cxh + rh * dx,
      y2: cyh + rh * dy,
    }
  })

  return (
    <Svg
      width={404}
      height={312}
      title={d(
        'Catálogo de cargas y restricciones en un análisis estático',
        'Catalogue of loads and restraints in a static analysis',
      )}
    >
      <Label x={10} y={14} className={C.load} size={10} anchor="start" bold>
        {d('CARGAS', 'LOADS')}
      </Label>
      <Label x={10} y={164} className={C.fixed} size={10} anchor="start" bold>
        {d('RESTRICCIONES', 'RESTRAINTS')}
      </Label>

      {/* ---- 1. force ---- */}
      <Cell x={xs[0]} y={r1} w={w} h={120} />
      {title(xs[0], r1, 'Fuerza', 'Force')}
      {body(xs[0] + 18, r1 + 46)}
      <Arrow x1={xs[0] + 44} y1={r1 + 20} x2={xs[0] + 44} y2={r1 + 44} className={C.load} width={1.8} head={7} />
      {note(xs[0], r1, 'N · cara, arista o nodo', 'N · face, edge or node')}

      {/* ---- 2. pressure ---- */}
      <Cell x={xs[1]} y={r1} w={w} h={120} />
      {title(xs[1], r1, 'Presión', 'Pressure')}
      {body(xs[1] + 18, r1 + 46)}
      {[0, 1, 2, 3, 4].map((i) => (
        <Arrow
          key={i}
          x1={xs[1] + 22 + i * 11}
          y1={r1 + 28}
          x2={xs[1] + 22 + i * 11}
          y2={r1 + 44}
          className={C.load}
          width={1.2}
          head={5}
        />
      ))}
      {note(xs[1], r1, 'Pa · siempre ⟂ a la cara', 'Pa · always ⟂ to the face')}

      {/* ---- 3. bearing ---- */}
      <Cell x={xs[2]} y={r1} w={w} h={120} />
      {title(xs[2], r1, 'Carga de apoyo', 'Bearing load')}
      <circle
        cx={xs[2] + w / 2}
        cy={r1 + 56}
        r={20}
        className={C.line}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
      />
      {bearing.map((a, i) => (
        <Arrow key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} className={C.load} width={1.1} head={4} />
      ))}
      {note(xs[2], r1, 'cos θ · medio agujero', 'cos θ · half the hole')}

      {/* ---- 4. remote load ---- */}
      <Cell x={xs[3]} y={r1} w={w} h={120} />
      {title(xs[3], r1, 'Carga remota', 'Remote load')}
      {body(xs[3] + 18, r1 + 46)}
      <g className={C.load} stroke="currentColor" strokeWidth={0.9} strokeDasharray="3 2">
        <line x1={xs[3] + 44} y1={r1 + 22} x2={xs[3] + 20} y2={r1 + 46} />
        <line x1={xs[3] + 44} y1={r1 + 22} x2={xs[3] + 44} y2={r1 + 46} />
        <line x1={xs[3] + 44} y1={r1 + 22} x2={xs[3] + 68} y2={r1 + 46} />
      </g>
      <Node x={xs[3] + 44} y={r1 + 22} r={3.4} className={C.load} />
      <Arrow x1={xs[3] + 44} y1={r1 + 22} x2={xs[3] + 74} y2={r1 + 14} className={C.load} width={1.4} head={6} />
      {note(xs[3], r1, 'fuerza + momento a distancia', 'force + moment at a distance')}

      {/* ---- 5. fixed face ---- */}
      <Cell x={xs[0]} y={r2} w={w} h={120} />
      {title(xs[0], r2, 'Cara empotrada', 'Fixed face')}
      {body(xs[0] + 26, r2 + 36, 50, 44)}
      <FixedSupport x={xs[0] + 26} y={r2 + 58} width={44} vertical />
      <Node x={xs[0] + 26} y={r2 + 36} r={3.4} className={C.load} />
      <Label x={xs[0] + 34} y={r2 + 26} className={C.load} size={8} anchor="start">
        {d('pico ficticio', 'fake peak')}
      </Label>
      {note(xs[0], r2, '6 GDL = 0 · casi nunca real', '6 DOF = 0 · almost never real')}

      {/* ---- 6. cylindrical support ---- */}
      <Cell x={xs[1]} y={r2} w={w} h={120} />
      {title(xs[1], r2, 'Soporte cilíndrico', 'Cylindrical support')}
      <circle
        cx={xs[1] + w / 2}
        cy={r2 + 58}
        r={20}
        className={C.line}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
      />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180
        const cxh = xs[1] + w / 2
        const cyh = r2 + 58
        return (
          <line
            key={i}
            x1={cxh + 20 * Math.cos(a)}
            y1={cyh + 20 * Math.sin(a)}
            x2={cxh + 27 * Math.cos(a)}
            y2={cyh + 27 * Math.sin(a)}
            className={C.fixed}
            stroke="currentColor"
            strokeWidth={1.3}
          />
        )
      })}
      <path
        d={`M${xs[1] + w / 2 - 9} ${r2 + 46} A 11 11 0 0 1 ${xs[1] + w / 2 + 9} ${r2 + 46}`}
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
      />
      {note(xs[1], r2, 'radial fijo · tangencial libre', 'radial fixed · tangential free')}

      {/* ---- 7. symmetry ---- */}
      <Cell x={xs[2]} y={r2} w={w} h={120} />
      {title(xs[2], r2, 'Simetría / sin fricción', 'Symmetry / frictionless')}
      {body(xs[2] + 14, r2 + 36, 46, 44)}
      <line
        x1={xs[2] + 60}
        y1={r2 + 26}
        x2={xs[2] + 60}
        y2={r2 + 90}
        className={C.fixed}
        stroke="currentColor"
        strokeWidth={1.4}
        strokeDasharray="6 3"
      />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={xs[2] + 64}
          cy={r2 + 44 + i * 16}
          r={3.4}
          className={C.fixed}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
        />
      ))}
      {note(xs[2], r2, 'u⟂ = 0 · tangencial libre', 'u⟂ = 0 · tangential free')}

      {/* ---- 8. 3-2-1 ---- */}
      <Cell x={xs[3]} y={r2} w={w} h={120} />
      {title(xs[3], r2, 'Método 3-2-1', '3-2-1 method')}
      {body(xs[3] + 16, r2 + 36, 56, 44)}
      {[0, 1, 2].map((i) => (
        <Node key={`a${i}`} x={xs[3] + 26 + i * 18} y={r2 + 80} r={3} className={C.fixed} />
      ))}
      {[0, 1].map((i) => (
        <Node key={`b${i}`} x={xs[3] + 16} y={r2 + 48 + i * 20} r={3} className={C.fixed} />
      ))}
      <Node x={xs[3] + 44} y={r2 + 36} r={3} className={C.fixed} />
      <Label x={xs[3] + 44} y={r2 + 90} className={C.fixed} size={8}>
        3
      </Label>
      <Label x={xs[3] + 8} y={r2 + 58} className={C.fixed} size={8}>
        2
      </Label>
      <Label x={xs[3] + 54} y={r2 + 30} className={C.fixed} size={8}>
        1
      </Label>
      {note(xs[3], r2, '6 MCR fuera · sin rigidez extra', '6 RBM removed · no extra stiffness')}

      <Label x={202} y={306} className={C.accent} size={9.5} bold>
        {d(
          'La restricción decide el camino de carga: equivócala y los esfuerzos no significan nada.',
          'The restraint sets the load path: get it wrong and the stresses mean nothing.',
        )}
      </Label>
    </Svg>
  )
}

/**
 * A re-entrant sharp corner against the same corner with a fillet, and what
 * each does to the peak stress as the mesh is refined.
 */
function StressSingularity() {
  const d = useDgText()

  const cx = 92
  const cy = 76
  const arc = (r: number) => `M${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx + r} ${cy}`

  const fillet = (t: number): [number, number] => [242 + t * 134, 146 + 62 * Math.exp(-3.2 * t)]

  return (
    <Svg
      width={404}
      height={284}
      title={d(
        'Singularidad en una esquina entrante viva frente a la misma esquina redondeada',
        'Singularity at a sharp re-entrant corner versus the same corner filleted',
      )}
    >
      {/* ---- sharp corner ---- */}
      <path
        d="M24 34 L158 34 L158 76 L92 76 L92 132 L24 132 Z"
        className={C.line}
        fill="currentColor"
        fillOpacity={0.09}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {[9, 15, 23, 33].map((r, i) => (
        <path
          key={r}
          d={arc(r)}
          className={C.load}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.3}
          strokeOpacity={0.9 - i * 0.18}
        />
      ))}
      <Node x={cx} y={cy} r={3.6} className={C.load} />
      <Arrow x1={140} y1={108} x2={99} y2={83} className={C.load} width={1.2} head={6} />
      <Label x={144} y={108} className={C.load} size={10} anchor="start" bold>
        σ → ∞
      </Label>
      <Label x={90} y={146} className={C.solid} size={9.5} bold>
        {d('esquina entrante viva (r = 0)', 'sharp re-entrant corner (r = 0)')}
      </Label>

      {/* ---- filleted corner ---- */}
      <path
        d="M24 170 L158 170 L158 212 L106 212 A 14 14 0 0 0 92 226 L92 268 L24 268 Z"
        className={C.line}
        fill="currentColor"
        fillOpacity={0.09}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d="M106 212 A 14 14 0 0 0 92 226"
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
      />
      <Node x={102} y={222} r={3.2} className={C.fixed} />
      <Arrow x1={146} y1={244} x2={107} y2={226} className={C.fixed} width={1.2} head={6} />
      <Label x={150} y={244} className={C.fixed} size={9.5} anchor="start" bold>
        σ = Kt·σnom
      </Label>
      <Label x={90} y={282} className={C.solid} size={9.5} bold>
        {d('con redondeo (r > 0)', 'with a fillet (r > 0)')}
      </Label>

      {/* ---- log-log convergence plot ---- */}
      <Axes ox={226} oy={240} len={158} height={200} xLabel="" yLabel="" />
      <Label x={218} y={38} className={C.muted} size={9} anchor="end">
        log σmax
      </Label>
      <Label x={312} y={256} className={C.muted} size={9}>
        {d('log (1/h)  →  refinar', 'log (1/h)  →  refine')}
      </Label>

      <line x1={242} y1={146} x2={382} y2={146} className={C.fixed} stroke="currentColor" strokeWidth={1.1} strokeDasharray="5 3" />
      <path d={plot(fillet, 0, 1, 60)} fill="none" className={C.fixed} stroke="currentColor" strokeWidth={2} />
      {[0, 0.3, 0.6, 1].map(fillet).map(([x, y], i) => (
        <Node key={`f${i}`} x={x} y={y} r={3} className={C.fixed} />
      ))}
      <Label x={382} y={160} className={C.fixed} size={9} anchor="end" bold>
        {d('converge', 'converges')}
      </Label>

      <line x1={242} y1={214} x2={380} y2={52} className={C.load} stroke="currentColor" strokeWidth={2} />
      {[0, 0.33, 0.66, 1].map((t) => [242 + t * 138, 214 - t * 162] as [number, number]).map(([x, y], i) => (
        <Node key={`s${i}`} x={x} y={y} r={3} className={C.load} />
      ))}
      <Label x={382} y={44} className={C.load} size={9} anchor="end" bold>
        {d('recta: no converge', 'straight: never converges')}
      </Label>

      <Label x={304} y={274} className={C.accent} size={9} bold>
        {d('refinar solo hace crecer el número', 'refining only makes the number grow')}
      </Label>
    </Svg>
  )
}

/** One contact pair, and the five behaviours a solver can give it. */
function ContactTypes() {
  const d = useDgText()

  const kinds: {
    es: string
    en: string
    sep: boolean
    slide: boolean
    lin: boolean
    mu?: boolean
  }[] = [
    { es: 'Unido', en: 'Bonded', sep: false, slide: false, lin: true },
    { es: 'Sin separación', en: 'No separation', sep: false, slide: true, lin: false },
    { es: 'Sin fricción', en: 'Frictionless', sep: true, slide: true, lin: false },
    { es: 'Rugoso', en: 'Rough', sep: true, slide: false, lin: false },
    { es: 'Con fricción', en: 'Frictional', sep: true, slide: true, lin: false, mu: true },
  ]

  return (
    <Svg
      width={404}
      height={300}
      title={d(
        'Par de contacto con penalización y los cinco tipos de comportamiento',
        'A penalty contact pair and the five contact behaviours',
      )}
    >
      {/* ---- the pair ---- */}
      <Arrow x1={185} y1={16} x2={185} y2={42} className={C.load} width={1.8} head={8} />
      <Label x={196} y={24} className={C.load} size={11} anchor="start" italic bold>
        F
      </Label>

      <rect x={100} y={46} width={170} height={40} rx={2} className={C.solid} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.5} />
      <Label x={185} y={66} className={C.solid} size={9}>
        {d('cuerpo de contacto', 'contact body')}
      </Label>

      <rect x={70} y={94} width={230} height={32} rx={2} className={C.fixed} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.5} />
      <Label x={185} y={110} className={C.fixed} size={9}>
        {d('cuerpo destino (target)', 'target body')}
      </Label>
      <FixedSupport x={185} y={126} width={190} />

      {/* penalty springs across the gap */}
      {[120, 165, 210, 255].map((x) => (
        <path
          key={x}
          d={`M${x} 86 L${x - 4} 88 L${x + 4} 90.7 L${x - 4} 93.3 L${x} 94`}
          className={C.accent}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
        />
      ))}
      <Label x={100} y={146} className={C.accent} size={8.5} anchor="start">
        {d('resortes de penalización', 'penalty springs')}
      </Label>

      <DimArrow x1={308} y1={86} x2={308} y2={94} />
      <Label x={314} y={90} className={C.muted} size={9} anchor="start" italic>
        δ
      </Label>

      <Label x={396} y={52} className={C.accent} size={9} anchor="end" bold>
        {d('penalización', 'penalty')}
      </Label>
      <Label x={396} y={66} className={C.accent} size={10} anchor="end" italic>
        Fn = kn · δ
      </Label>
      <Label x={396} y={80} className={C.muted} size={8} anchor="end">
        {d('kn ↑ ⇒ δ ↓, matriz peor', 'kn ↑ ⇒ δ ↓, worse matrix')}
      </Label>

      <line x1={14} y1={158} x2={390} y2={158} className={C.ghost} stroke="currentColor" strokeWidth={1} />

      {/* ---- the five behaviours ---- */}
      {kinds.map((k, i) => {
        const x = 8 + i * 80
        return (
          <g key={k.en}>
            <Cell x={x} y={168} w={68} h={116} />
            <rect x={x + 10} y={178} width={48} height={16} rx={1.5} className={C.solid} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.2} />
            <rect x={x + 10} y={202} width={48} height={16} rx={1.5} className={C.fixed} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.2} />
            {k.es === 'Unido' ? (
              <g className={C.fixed} stroke="currentColor" strokeWidth={1.2}>
                {[0, 1, 2, 3].map((j) => (
                  <line key={j} x1={x + 16 + j * 12} y1={194} x2={x + 22 + j * 12} y2={202} />
                ))}
              </g>
            ) : (
              <line
                x1={x + 10}
                y1={198}
                x2={x + 58}
                y2={198}
                className={C.muted}
                stroke="currentColor"
                strokeWidth={0.9}
                strokeDasharray="3 2"
              />
            )}
            <Label x={x + 34} y={234} className={k.sep ? C.fixed : C.load} size={9.5} bold>
              {`↕ ${k.sep ? '✓' : '✗'}`}
            </Label>
            <Label x={x + 34} y={248} className={k.slide ? C.fixed : C.load} size={9.5} bold>
              {`↔ ${k.slide ? '✓' : '✗'}`}
            </Label>
            <Label x={x + 34} y={264} className={C.solid} size={8.5} bold>
              {d(k.es, k.en)}
            </Label>
            <Label x={x + 34} y={277} className={k.lin ? C.fixed : C.load} size={8}>
              {k.lin ? d('lineal', 'linear') : k.mu ? d('no lineal · μ', 'nonlinear · μ') : d('no lineal', 'nonlinear')}
            </Label>
          </g>
        )
      })}
    </Svg>
  )
}

export const staticsDiagrams: DiagramRegistry = {
  'boundary-conditions': BoundaryConditions,
  'stress-singularity': StressSingularity,
  'contact-types': ContactTypes,
}
