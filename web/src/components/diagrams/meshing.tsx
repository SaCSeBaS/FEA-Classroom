import { Arrow, Axes, C, Label, Node, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/** A faint rounded frame used to separate the sub-panels of a comparison figure. */
function Panel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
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

/** Closed polygon helper. */
function poly(pts: [number, number][]): string {
  return `${polyline(pts)} Z`
}

/**
 * The four shape metrics every mesher reports, each shown as an acceptable
 * element next to a rejected one, with the numeric threshold underneath.
 */
function MeshQuality() {
  const d = useDgText()

  const good = C.fixed
  const bad = C.load

  return (
    <Svg
      width={404}
      height={298}
      title={d(
        'Métricas de calidad de malla: relación de aspecto, asimetría, jacobiano y alabeo',
        'Mesh quality metrics: aspect ratio, skewness, Jacobian and warpage',
      )}
    >
      {/* ---------------- aspect ratio ---------------- */}
      <Panel x={10} y={24} w={186} h={112} />
      <Label x={103} y={38} className={C.solid} size={11} bold>
        {d('Relación de aspecto', 'Aspect ratio')}
      </Label>
      <rect x={32} y={56} width={36} height={36} className={good} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} />
      <Label x={50} y={104} className={good} size={10}>
        AR = 1 ✓
      </Label>
      <rect x={96} y={68} width={84} height={12} className={bad} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} />
      <Label x={138} y={104} className={bad} size={10}>
        AR = 7 ✗
      </Label>
      <Label x={103} y={122} className={C.muted} size={9}>
        {d('bien < 5 · revisar 5–10 · rechazar > 10', 'good < 5 · review 5–10 · reject > 10')}
      </Label>

      {/* ---------------- skewness ---------------- */}
      <Panel x={208} y={24} w={186} h={112} />
      <Label x={301} y={38} className={C.solid} size={11} bold>
        {d('Asimetría (skewness)', 'Skewness')}
      </Label>
      <path d={poly([[246, 92], [286, 92], [266, 58]])} className={good} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      <Label x={266} y={104} className={good} size={10}>
        0.02 ✓
      </Label>
      <path d={poly([[306, 92], [382, 92], [368, 76]])} className={bad} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      <Label x={344} y={104} className={bad} size={10}>
        0.93 ✗
      </Label>
      <Label x={301} y={122} className={C.muted} size={9}>
        {d('hex/quad < 0.85 · tet/tri < 0.95', 'hex/quad < 0.85 · tet/tri < 0.95')}
      </Label>

      {/* ---------------- Jacobian ---------------- */}
      <Panel x={10} y={148} w={186} h={112} />
      <Label x={103} y={162} className={C.solid} size={11} bold>
        {d('Razón de jacobiano', 'Jacobian ratio')}
      </Label>
      <path d={poly([[32, 184], [72, 180], [76, 220], [30, 216]])} className={good} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      {[[32, 184], [72, 180], [76, 220], [30, 216]].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={2.2} className={good} />
      ))}
      <Label x={53} y={234} className={good} size={10}>
        J = 0.94 ✓
      </Label>
      <path d={poly([[112, 184], [152, 180], [126, 200], [110, 218]])} className={bad} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      {[[112, 184], [152, 180], [126, 200], [110, 218]].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={2.2} className={bad} />
      ))}
      <Label x={146} y={210} className={bad} size={9} anchor="start">
        {d('cóncavo', 'concave')}
      </Label>
      <Label x={128} y={234} className={bad} size={10}>
        J &lt; 0 ✗
      </Label>
      <Label x={103} y={250} className={C.muted} size={9}>
        {d('J < 0 ⇒ elemento invertido: el solver aborta', 'J < 0 ⇒ inverted element: the solver aborts')}
      </Label>

      {/* ---------------- warpage & taper ---------------- */}
      <Panel x={208} y={148} w={186} h={112} />
      <Label x={301} y={162} className={C.solid} size={11} bold>
        {d('Alabeo y conicidad', 'Warpage and taper')}
      </Label>
      <path d={poly([[230, 214], [286, 214], [300, 192], [244, 192]])} className={C.ghost} fill="none" stroke="currentColor" strokeWidth={1.2} strokeDasharray="4 3" />
      <path d={poly([[230, 214], [286, 214], [300, 192], [244, 176]])} className={C.warm} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      <Label x={264} y={234} className={C.warm} size={10}>
        {d('alabeo 14°', 'warpage 14°')}
      </Label>
      <path d={poly([[322, 182], [384, 196], [380, 212], [324, 216]])} className={C.warm} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
      <Label x={352} y={234} className={C.warm} size={10}>
        {d('conicidad 0.42', 'taper 0.42')}
      </Label>
      <Label x={301} y={250} className={C.muted} size={9}>
        {d('alabeo < 10° · conicidad < 0.5', 'warpage < 10° · taper < 0.5')}
      </Label>

      <Label x={202} y={282} className={C.accent} size={10} bold>
        {d(
          'Un elemento malo en la zona de interés arruina el resultado; cien lejos, no.',
          'One bad element in the zone of interest ruins the result; a hundred far away do not.',
        )}
      </Label>
    </Svg>
  )
}

/**
 * The convergence study: a monotonically rising curve approaching the
 * extrapolated value from below, plus the two ways of refining.
 */
function MeshConvergence() {
  const d = useDgText()

  const ox = 62
  const oy = 184
  const yInf = 64

  const curve = (t: number): [number, number] => [82 + t * 268, yInf + 56 * Math.exp(-2.7 * t)]
  const marks = [0, 0.16, 0.36, 0.62, 1].map(curve)

  return (
    <Svg
      width={404}
      height={300}
      title={d(
        'Estudio de convergencia de malla y los dos tipos de refinamiento',
        'Mesh convergence study and the two kinds of refinement',
      )}
    >
      {/* tolerance band around the converged value */}
      <rect x={70} y={yInf - 7} width={304} height={14} className={C.accent} fill="currentColor" fillOpacity={0.09} />
      <line x1={70} y1={yInf} x2={374} y2={yInf} className={C.accent} stroke="currentColor" strokeWidth={1.3} strokeDasharray="6 3" />
      <Label x={374} y={yInf - 14} className={C.accent} size={9.5} anchor="end" bold>
        {d('valor extrapolado (Richardson)', 'extrapolated value (Richardson)')}
      </Label>
      <Label x={374} y={yInf + 15} className={C.accent} size={9} anchor="end">
        ± 3 %
      </Label>

      <Axes
        ox={ox}
        oy={oy}
        len={318}
        height={148}
        xLabel=""
        yLabel=""
      />
      <Label x={226} y={200} className={C.muted} size={10}>
        {d('grados de libertad  →  malla más fina', 'degrees of freedom  →  finer mesh')}
      </Label>
      <Label x={50} y={48} className={C.muted} size={10} anchor="end">
        σ
      </Label>
      <Label x={50} y={62} className={C.muted} size={8.5} anchor="end">
        max
      </Label>

      <path d={plot(curve, 0, 1, 90)} fill="none" className={C.solid} stroke="currentColor" strokeWidth={2} />
      {marks.map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={3.4} />
      ))}

      <Arrow x1={118} y1={168} x2={104} y2={128} className={C.warm} width={1.3} head={6} />
      <Label x={124} y={176} className={C.warm} size={9.5} anchor="start" bold>
        {d('la malla gruesa es demasiado rígida:', 'the coarse mesh is too stiff:')}
      </Label>
      <Label x={124} y={188} className={C.warm} size={9.5} anchor="start">
        {d('se converge desde abajo', 'convergence comes from below')}
      </Label>

      {/* --------- h- versus p-refinement --------- */}
      <line x1={14} y1={216} x2={390} y2={216} className={C.ghost} stroke="currentColor" strokeWidth={1} />

      <rect x={30} y={232} width={46} height={46} className={C.line} fill="currentColor" fillOpacity={0.07} stroke="currentColor" strokeWidth={1.3} />
      {[[30, 232], [76, 232], [76, 278], [30, 278]].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={2.6} />
      ))}
      <Arrow x1={86} y1={255} x2={106} y2={255} className={C.muted} width={1.2} head={6} />
      <rect x={116} y={232} width={46} height={46} className={C.line} fill="currentColor" fillOpacity={0.07} stroke="currentColor" strokeWidth={1.3} />
      <line x1={139} y1={232} x2={139} y2={278} className={C.line} stroke="currentColor" strokeWidth={1.1} />
      <line x1={116} y1={255} x2={162} y2={255} className={C.line} stroke="currentColor" strokeWidth={1.1} />
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [116 + c * 23, 232 + r * 23])).map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={2.4} />
      ))}
      <Label x={96} y={294} className={C.solid} size={10} bold>
        {d('refinamiento h', 'h-refinement')}
      </Label>

      <rect x={236} y={232} width={46} height={46} className={C.line} fill="currentColor" fillOpacity={0.07} stroke="currentColor" strokeWidth={1.3} />
      {[[236, 232], [282, 232], [282, 278], [236, 278]].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={2.6} />
      ))}
      <Arrow x1={292} y1={255} x2={312} y2={255} className={C.muted} width={1.2} head={6} />
      <rect x={322} y={232} width={46} height={46} className={C.line} fill="currentColor" fillOpacity={0.07} stroke="currentColor" strokeWidth={1.3} />
      {[[322, 232], [368, 232], [368, 278], [322, 278]].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={2.6} />
      ))}
      {[[345, 232], [368, 255], [345, 278], [322, 255]].map(([x, y], i) => (
        <Node key={`m${i}`} x={x} y={y} r={2.6} className={C.warm} />
      ))}
      <Label x={302} y={294} className={C.solid} size={10} bold>
        {d('refinamiento p', 'p-refinement')}
      </Label>
    </Svg>
  )
}

/**
 * Quarter model of a plate with a hole, meshed with a graded O-grid: tiny
 * elements where the gradient is steep, big ones where it is not.
 */
function LocalRefinement() {
  const d = useDgText()

  const cx = 52
  const cy = 196
  const R = 52
  const xR = 352
  const yT = 46

  const inner = (s: number): [number, number] => {
    const a = (s * Math.PI) / 2
    return [cx + R * Math.cos(a), cy - R * Math.sin(a)]
  }
  const outer = (s: number): [number, number] => {
    const t = s * 450
    return t <= 150 ? [xR, cy - t] : [xR - (t - 150), yT]
  }

  const nR = 6
  const nS = 10
  const q = 1.5
  const grid: [number, number][][] = []
  for (let j = 0; j <= nR; j++) {
    const t = (Math.pow(q, j) - 1) / (Math.pow(q, nR) - 1)
    const row: [number, number][] = []
    for (let i = 0; i <= nS; i++) {
      const [ix, iy] = inner(i / nS)
      const [ox, oy] = outer(i / nS)
      row.push([ix + (ox - ix) * t, iy + (oy - iy) * t])
    }
    grid.push(row)
  }

  return (
    <Svg
      width={404}
      height={252}
      title={d(
        'Refinamiento local alrededor de un agujero en un cuarto de placa',
        'Local refinement around a hole in a quarter plate model',
      )}
    >
      {/* the two innermost bands, highlighted as "the zone of interest" */}
      {[0, 1].map((j) => (
        <path
          key={j}
          d={`${polyline(grid[j])} ${polyline([...grid[j + 1]].reverse()).replace('M', 'L')} Z`}
          className={C.accent}
          fill="currentColor"
          fillOpacity={0.14}
          stroke="none"
        />
      ))}

      {/* mesh wireframe */}
      <g className={C.line} stroke="currentColor" strokeWidth={0.9} fill="none">
        {grid.map((row, j) => (
          <path key={`r${j}`} d={polyline(row)} />
        ))}
        {Array.from({ length: nS + 1 }, (_, i) => (
          <path key={`c${i}`} d={polyline(grid.map((row) => row[i]))} />
        ))}
      </g>

      {/* hole edge and symmetry edges */}
      <path d={polyline(grid[0])} className={C.solid} fill="none" stroke="currentColor" strokeWidth={2} />
      <line x1={cx} y1={cy} x2={xR} y2={cy} className={C.fixed} stroke="currentColor" strokeWidth={1.4} strokeDasharray="7 4" />
      <line x1={cx} y1={yT} x2={cx} y2={cy} className={C.fixed} stroke="currentColor" strokeWidth={1.4} strokeDasharray="7 4" />
      <Label x={230} y={212} className={C.fixed} size={9}>
        {d('simetría', 'symmetry')}
      </Label>
      <Label x={44} y={110} className={C.fixed} size={9} anchor="end">
        {d('simetría', 'symmetry')}
      </Label>

      {/* far-field tension */}
      {[70, 110, 150, 190].map((y, i) => (
        <Arrow key={i} x1={xR} y1={y} x2={xR + 26} y2={y} className={C.load} width={1.2} head={5} />
      ))}
      <Label x={388} y={52} className={C.load} size={10} anchor="end" bold>
        σ₀
      </Label>

      {/* the hot spot */}
      <Node x={cx} y={cy - R} r={4} className={C.load} />
      <Arrow x1={140} y1={66} x2={62} y2={138} className={C.load} width={1.2} head={6} />
      <Label x={146} y={60} className={C.load} size={10} anchor="start" bold>
        {d('σ = 3σ₀ aquí', 'σ = 3σ₀ here')}
      </Label>
      <Label x={146} y={73} className={C.load} size={9} anchor="start">
        {d('gradiente muy alto', 'very steep gradient')}
      </Label>

      <Label x={290} y={110} className={C.muted} size={9}>
        {d('σ ≈ σ₀', 'σ ≈ σ₀')}
      </Label>
      <Label x={290} y={124} className={C.muted} size={9}>
        {d('campo uniforme', 'uniform field')}
      </Label>

      <Label x={202} y={238} className={C.accent} size={10} bold>
        {d(
          'Crecimiento geométrico ≈ 1.5 por capa: del elemento fino al grueso sin saltos bruscos.',
          'Geometric growth ≈ 1.5 per layer: fine to coarse with no abrupt jump.',
        )}
      </Label>
    </Svg>
  )
}

/** The L-bracket outline used on both sides of the defeaturing figure. */
function bracketPath(ox: number, oy: number): string {
  return (
    `M${ox} ${oy} L${ox + 150} ${oy} L${ox + 150} ${oy + 120} L${ox + 100} ${oy + 120} ` +
    `L${ox + 100} ${oy + 64} A 14 14 0 0 0 ${ox + 86} ${oy + 50} L${ox} ${oy + 50} Z`
  )
}

/** What to delete from the CAD model, and what never to delete. */
function Defeaturing() {
  const d = useDgText()
  const oyA = 36
  const oxA = 18
  const oxB = 236

  return (
    <Svg
      width={404}
      height={282}
      title={d(
        'Simplificación de geometría: qué detalles se eliminan y cuál se conserva',
        'Geometry defeaturing: which details are deleted and which one is kept',
      )}
    >
      <defs>
        <clipPath id="dg-defeat-a">
          <path d={bracketPath(oxA, oyA)} />
        </clipPath>
        <clipPath id="dg-defeat-b">
          <path d={bracketPath(oxB, oyA)} />
        </clipPath>
      </defs>

      <Label x={oxA + 75} y={22} className={C.solid} size={11} bold>
        {d('CAD de fabricación', 'Manufacturing CAD')}
      </Label>
      <Label x={oxB + 75} y={22} className={C.solid} size={11} bold>
        {d('Modelo de análisis', 'Analysis model')}
      </Label>

      {/* ---- left: busy geometry with a fine mesh ---- */}
      <path d={bracketPath(oxA, oyA)} className={C.line} fill="currentColor" fillOpacity={0.07} stroke="currentColor" strokeWidth={1.5} />
      <g clipPath="url(#dg-defeat-a)" className={C.line} stroke="currentColor" strokeWidth={0.5} strokeOpacity={0.8}>
        {Array.from({ length: 30 }, (_, i) => (
          <line key={`v${i}`} x1={oxA + i * 6} y1={oyA} x2={oxA + i * 6} y2={oyA + 120} />
        ))}
        {Array.from({ length: 22 }, (_, i) => (
          <line key={`h${i}`} x1={oxA} y1={oyA + i * 6} x2={oxA + 150} y2={oyA + i * 6} />
        ))}
      </g>
      {/* small features */}
      {[[oxA + 124, oyA + 20], [oxA + 124, oyA + 68], [oxA + 124, oyA + 104]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={11} className={C.load} fill="none" stroke="currentColor" strokeWidth={0.6} strokeOpacity={0.5} />
          <circle cx={x} cy={y} r={7} className={C.load} fill="none" stroke="currentColor" strokeWidth={0.6} strokeOpacity={0.6} />
          <circle cx={x} cy={y} r={3.5} className={C.load} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={1} />
        </g>
      ))}
      <circle cx={oxA + 34} cy={oyA + 25} r={13} className={C.solid} fill="none" stroke="currentColor" strokeWidth={1.4} />
      <circle cx={oxA + 68} cy={oyA + 26} r={6} className={C.load} fill="none" stroke="currentColor" strokeWidth={1.2} />
      <Label x={oxA + 68} y={oyA + 26} className={C.load} size={6}>
        M4
      </Label>
      <Label x={oxA + 50} y={oyA + 108} className={C.load} size={8} italic>
        LOGO
      </Label>
      <path d={`M${oxA + 100} ${oyA + 64} A 14 14 0 0 0 ${oxA + 86} ${oyA + 50}`} className={C.accent} fill="none" stroke="currentColor" strokeWidth={2.4} />
      <Label x={oxA + 75} y={172} className={C.load} size={10} bold>
        {d('84 000 elementos', '84,000 elements')}
      </Label>

      {/* ---- right: defeatured ---- */}
      <path d={bracketPath(oxB, oyA)} className={C.line} fill="currentColor" fillOpacity={0.07} stroke="currentColor" strokeWidth={1.5} />
      <g clipPath="url(#dg-defeat-b)" className={C.line} stroke="currentColor" strokeWidth={0.7}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={oxB + i * 14} y1={oyA} x2={oxB + i * 14} y2={oyA + 120} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`h${i}`} x1={oxB} y1={oyA + i * 14} x2={oxB + 150} y2={oyA + i * 14} />
        ))}
      </g>
      <circle cx={oxB + 34} cy={oyA + 25} r={13} className={C.solid} fill="none" stroke="currentColor" strokeWidth={1.4} />
      <path d={`M${oxB + 100} ${oyA + 64} A 14 14 0 0 0 ${oxB + 86} ${oyA + 50}`} className={C.accent} fill="none" stroke="currentColor" strokeWidth={2.4} />
      <Arrow x1={oxB + 128} y1={oyA + 92} x2={oxB + 100} y2={oyA + 64} className={C.accent} width={1.2} head={6} />
      <Label x={oxB + 132} y={oyA + 98} className={C.accent} size={9} anchor="start" bold>
        {d('se conserva', 'kept')}
      </Label>
      <Label x={oxB + 75} y={172} className={C.fixed} size={10} bold>
        {d('9 200 elementos', '9,200 elements')}
      </Label>

      <Arrow x1={192} y1={96} x2={230} y2={96} className={C.accent} width={1.8} head={9} />
      <Label x={211} y={82} className={C.accent} size={9} bold>
        {d('idealizar', 'idealise')}
      </Label>

      <line x1={14} y1={190} x2={390} y2={190} className={C.ghost} stroke="currentColor" strokeWidth={1} />
      <Label x={202} y={206} className={C.solid} size={10} bold>
        {d(
          '¿El detalle está en el camino de carga y cerca del máximo?',
          'Is the detail on the load path and near the peak?',
        )}
      </Label>
      {[
        { c: C.fixed, es: 'Redondeo en la raíz cargada → CONSERVAR', en: 'Fillet at the loaded root → KEEP' },
        { c: C.load, es: 'Agujeros roscados lejos de la zona → QUITAR', en: 'Threaded holes far from the zone → DELETE' },
        { c: C.load, es: 'Grabados, logos, marcas de molde → QUITAR', en: 'Engravings, logos, mould marks → DELETE' },
        { c: C.load, es: 'Chaflanes de 0.5 mm en caras libres → QUITAR', en: '0.5 mm chamfers on free faces → DELETE' },
      ].map((row, i) => (
        <g key={i}>
          <circle cx={78} cy={224 + i * 16} r={2.6} className={row.c} fill="currentColor" />
          <Label x={90} y={224 + i * 16} className={row.c} size={9.5} anchor="start">
            {d(row.es, row.en)}
          </Label>
        </g>
      ))}
    </Svg>
  )
}

export const meshingDiagrams: DiagramRegistry = {
  'mesh-quality': MeshQuality,
  'mesh-convergence': MeshConvergence,
  'local-refinement': LocalRefinement,
  defeaturing: Defeaturing,
}
