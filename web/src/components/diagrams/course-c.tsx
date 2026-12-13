import { Arrow, Box, C, DimArrow, FixedSupport, Label, Svg, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * Figures for course group C (module 6, first simulation in SOLIDWORKS).
 * Ids are declared in `src/content/course/diagram-ids/c.ts`.
 */

/** The page-9 practice: cantilever, fixed root face, 100 N on the end face. */
function CantileverSetup() {
  const d = useDgText()
  // Scale: 1.4 px per mm along the beam, 2.4 px per mm through the depth.
  const x0 = 62
  const x1 = x0 + 200 * 1.4
  const yTop = 78
  const yBot = yTop + 24
  return (
    <Svg
      width={460}
      height={212}
      title={d(
        'Viga en voladizo de 200 mm con sección de 20 por 10 mm, empotrada en la cara izquierda y con una fuerza de 100 N hacia abajo en la cara del extremo libre',
        'Cantilever 200 mm long with a 20 by 10 mm section, fixed at the left face, with a 100 N downward force on the free end face',
      )}
    >
      <FixedSupport x={x0} y={(yTop + yBot) / 2} width={64} vertical />
      <rect x={x0} y={yTop} width={x1 - x0} height={yBot - yTop} className={C.solid} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.5} />
      {/* Fixed face and loaded face, drawn heavy in their semantic colours. */}
      <line x1={x0} y1={yTop} x2={x0} y2={yBot} className={C.fixed} stroke="currentColor" strokeWidth={4} />
      <line x1={x1} y1={yTop} x2={x1} y2={yBot} className={C.load} stroke="currentColor" strokeWidth={4} />
      <Label x={x0 + 6} y={yTop - 12} className={C.fixed} size={10} anchor="start">
        {d('cara empotrada: geometría fija', 'root face: fixed geometry')}
      </Label>

      <Arrow x1={x1} y1={26} x2={x1} y2={yTop - 3} className={C.load} width={2} head={8} />
      <Label x={x1 - 8} y={34} className={C.load} size={12} anchor="end" bold>
        F = 100 N
      </Label>
      <Label x={x1 - 8} y={49} className={C.load} size={10} anchor="end">
        {d('total, sobre la cara extrema', 'total, on the end face')}
      </Label>

      {/* Exaggerated deflected shape. */}
      <path
        d={`M${x0} ${(yTop + yBot) / 2} Q${(x0 + x1) / 2 + 30} ${(yTop + yBot) / 2 + 2} ${x1} ${(yTop + yBot) / 2 + 34}`}
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="5 3"
      />
      <Label x={x1 - 4} y={yBot + 40} className={C.warm} size={10} anchor="end">
        {d('δ = 0.800 mm (deformada amplificada)', 'δ = 0.800 mm (exaggerated)')}
      </Label>

      <DimArrow x1={x0} y1={168} x2={x1} y2={168} />
      <Label x={(x0 + x1) / 2} y={182} className={C.muted} size={11} italic>
        L = 200 mm
      </Label>

      {/* Cross-section inset. */}
      <g>
        <rect x={378} y={70} width={48} height={24} className={C.solid} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.5} />
        <DimArrow x1={378} y1={104} x2={426} y2={104} />
        <Label x={402} y={117} className={C.muted} size={10} italic>
          b = 20 mm
        </Label>
        <DimArrow x1={436} y1={70} x2={436} y2={94} />
        <Label x={440} y={60} className={C.muted} size={10} italic anchor="end">
          h = 10 mm
        </Label>
        <Label x={402} y={136} className={C.muted} size={10}>
          {d('sección', 'section')}
        </Label>
      </g>

      {/* Axes as used in the lesson: x along the beam, y up. */}
      <Arrow x1={22} y1={200} x2={50} y2={200} className={C.muted} width={1.2} head={5} />
      <Arrow x1={22} y1={200} x2={22} y2={172} className={C.muted} width={1.2} head={5} />
      <Label x={56} y={200} className={C.muted} size={10} italic anchor="start">
        x
      </Label>
      <Label x={22} y={164} className={C.muted} size={10} italic>
        y
      </Label>
      <Label x={300} y={202} className={C.muted} size={10}>
        E = 200 000 MPa · ν = 0.30
      </Label>
    </Svg>
  )
}

/** The report's 8-stage protocol for a tutorial or practice, as a snake. */
function Protocol() {
  const d = useDgText()
  const w = 120
  const h = 50
  const xs = [6, 134, 262, 390]
  const y1 = 18
  const y2 = 118
  const row1: [string, string][] = [
    [d('1 · Problema', '1 · Problem'), d('magnitud de interés', 'quantity of interest')],
    [d('2 · Modelo físico', '2 · Physical model'), d('DCL e hipótesis', 'FBD, assumptions')],
    [d('3 · Preproceso', '3 · Pre-processing'), d('CAD, material, malla', 'CAD, material, mesh')],
    [d('4 · Proceso', '4 · Solving'), d('estudio y solver', 'study and solver')],
  ]
  const row2: [string, string][] = [
    [d('8 · Reto', '8 · Challenge'), d('predice y comprueba', 'predict, then check')],
    [d('7 · Interpretación', '7 · Interpretation'), d('límites y decisión', 'limits and decision')],
    [d('6 · Verificación', '6 · Verification'), d('equilibrio, referencia', 'equilibrium, reference')],
    [d('5 · Postproceso', '5 · Post-processing'), d('unidades, escala, sondeo', 'units, scale, probe')],
  ]
  return (
    <Svg
      width={516}
      height={186}
      title={d(
        'Protocolo de ocho etapas: problema, modelo físico, preproceso, proceso, postproceso, verificación, interpretación y reto autónomo, con un lazo de refinamiento entre verificación y preproceso',
        'Eight-stage protocol: problem, physical model, pre-processing, solving, post-processing, verification, interpretation and self-directed challenge, with a refinement loop from verification back to pre-processing',
      )}
    >
      {row1.map(([a, b], i) => (
        <g key={`r1${i}`}>
          <BoxSmall x={xs[i]} y={y1} w={w} h={h} label={a} sub={b} accent={i === 2 || i === 3} />
          {i < 3 && <Arrow x1={xs[i] + w + 2} y1={y1 + h / 2} x2={xs[i + 1] - 2} y2={y1 + h / 2} className={C.line} />}
        </g>
      ))}
      {row2.map(([a, b], i) => (
        <g key={`r2${i}`}>
          <BoxSmall x={xs[i]} y={y2} w={w} h={h} label={a} sub={b} accent={i === 2} />
          {i > 0 && <Arrow x1={xs[i] - 2} y1={y2 + h / 2} x2={xs[i - 1] + w + 2} y2={y2 + h / 2} className={C.line} />}
        </g>
      ))}
      {/* 4 → 5 */}
      <Arrow x1={xs[3] + w / 2} y1={y1 + h + 2} x2={xs[3] + w / 2} y2={y2 - 2} className={C.line} />
      {/* 6 → 3: refinement loop */}
      <Arrow x1={xs[2] + w / 2} y1={y2 - 2} x2={xs[2] + w / 2} y2={y1 + h + 2} className={C.warm} dashed />
      <Label x={xs[2] + w / 2 - 6} y={(y1 + h + y2) / 2} className={C.warm} size={10} anchor="end" italic>
        {d('refina y repite', 'refine and repeat')}
      </Label>
    </Svg>
  )
}

function BoxSmall({ x, y, w, h, label, sub, accent }: { x: number; y: number; w: number; h: number; label: string; sub: string; accent?: boolean }) {
  const cls = accent ? C.accent : C.solid
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} className={cls} fill="currentColor" fillOpacity={accent ? 0.1 : 0.04} stroke="currentColor" strokeWidth={1.4} />
      <Label x={x + w / 2} y={y + h / 2 - 8} className={cls} size={10} bold>
        {label}
      </Label>
      <Label x={x + w / 2} y={y + h / 2 + 9} className={C.muted} size={9}>
        {sub}
      </Label>
    </g>
  )
}

/** Licence tiers as nested capability sets, plus the separate add-ins. */
function Tiers() {
  const d = useDgText()
  const tiers = [
    { x: 8, y: 8, w: 444, h: 176, name: 'Simulation Premium', add: d('+ no lineal y dinámica', '+ nonlinear and dynamics') },
    { x: 22, y: 40, w: 416, h: 136, name: 'Simulation Professional', add: d('+ frecuencia, pandeo, térmico…', '+ frequency, buckling, thermal…') },
    { x: 36, y: 72, w: 388, h: 96, name: 'Simulation Standard', add: d('estático lineal: empieza aquí', 'linear static: start here') },
  ]
  return (
    <Svg
      width={460}
      height={252}
      title={d(
        'Niveles de licencia como conjuntos anidados: SimulationXpress dentro de Simulation Standard, dentro de Professional, dentro de Premium; Flow Simulation y Motion son herramientas aparte',
        'Licence tiers as nested sets: SimulationXpress inside Simulation Standard, inside Professional, inside Premium; Flow Simulation and Motion are separate tools',
      )}
    >
      {tiers.map((t, i) => (
        <g key={t.name}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} rx={10} className={i === 2 ? C.accent : C.solid} fill="currentColor" fillOpacity={0.04 + i * 0.02} stroke="currentColor" strokeWidth={1.3} />
          <Label x={t.x + 10} y={t.y + 15} className={i === 2 ? C.accent : C.solid} size={11} bold anchor="start">
            {t.name}
          </Label>
          <Label x={t.x + t.w - 10} y={t.y + 15} className={C.muted} size={10} anchor="end">
            {t.add}
          </Label>
        </g>
      ))}
      <rect x={52} y={102} width={356} height={56} rx={8} className={C.warm} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.3} strokeDasharray="4 3" />
      <Label x={230} y={120} className={C.warm} size={11} bold>
        SimulationXpress
      </Label>
      <Label x={230} y={138} className={C.muted} size={10}>
        {d('asistente incluido con SOLIDWORKS: un sólido, estático lineal', 'wizard included with SOLIDWORKS: one solid, linear static')}
      </Label>

      <Box x={8} y={198} w={214} h={44} label="Flow Simulation" sublabel={d('CFD: fluidos y calor', 'CFD: fluids and heat')} className={C.line} />
      <Box x={238} y={198} w={214} h={44} label="SOLIDWORKS Motion" sublabel={d('movimiento de mecanismos', 'mechanism motion')} className={C.line} />
    </Svg>
  )
}

/** Force on the end face (finite) versus force on one vertex (singular). */
function LoadApplication() {
  const d = useDgText()
  const s = 5.5 // px per mm on the 20 × 10 end face
  const fw = 20 * s
  const fh = 10 * s
  const ax = 46
  const bx = 290
  const y = 62
  return (
    <Svg
      width={460}
      height={188}
      title={d(
        'Vista de la cara extrema de 20 por 10 mm. A la izquierda, la fuerza repartida sobre toda la cara; a la derecha, la misma fuerza aplicada en un vértice, que crea una singularidad',
        'View of the 20 by 10 mm end face. Left: the force spread over the whole face. Right: the same force on a single vertex, which creates a singularity',
      )}
    >
      <Label x={ax + fw / 2} y={16} className={C.solid} size={11} bold>
        {d('a) En la cara', 'a) On the face')}
      </Label>
      <rect x={ax} y={y} width={fw} height={fh} className={C.load} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={2} />
      {Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 2 }, (_, j) => {
          const cx = ax + (i + 0.5) * (fw / 5)
          const cy = y + (j + 0.5) * (fh / 2)
          return <Arrow key={`${i}-${j}`} x1={cx} y1={cy - 10} x2={cx} y2={cy + 8} className={C.load} width={1.2} head={5} />
        }),
      )}
      <Label x={ax + fw / 2} y={y - 18} className={C.load} size={10}>
        {d('100 N en total → 0.5 MPa medios', '100 N in total → 0.5 MPa average')}
      </Label>
      <Label x={ax + fw / 2} y={y + fh + 20} className={C.fixed} size={10} bold>
        {d('tensión finita: converge', 'finite stress: converges')}
      </Label>
      <Label x={ax + fw / 2} y={y + fh + 36} className={C.muted} size={9.5}>
        {d('resultante igual a la de la teoría de vigas', 'same resultant as beam theory')}
      </Label>

      <Label x={bx + fw / 2} y={16} className={C.solid} size={11} bold>
        {d('b) En un vértice', 'b) On a vertex')}
      </Label>
      <rect x={bx} y={y} width={fw} height={fh} className={C.solid} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.5} />
      <Arrow x1={bx + fw} y1={y - 38} x2={bx + fw} y2={y - 2} className={C.load} width={2} head={8} />
      <Label x={bx + fw - 8} y={y - 24} className={C.load} size={10} anchor="end">
        100 N
      </Label>
      {/* Hot spot at the loaded corner. */}
      {[10, 6, 3].map((r, i) => (
        <circle key={r} cx={bx + fw} cy={y} r={r} className={C.warm} fill="currentColor" fillOpacity={0.15 + i * 0.25} />
      ))}
      <Label x={bx + fw / 2} y={y + fh + 20} className={C.load} size={10} bold>
        {d('tensión local → ∞ al refinar', 'local stress → ∞ as you refine')}
      </Label>
      <Label x={bx + fw / 2} y={y + fh + 36} className={C.muted} size={9.5}>
        {d('singularidad: el máximo no significa nada', 'singularity: the peak means nothing')}
      </Label>
    </Svg>
  )
}

/** Where to read the stress: nominal σ(x) along the top fibre vs. the singular peak at the root edge. */
function StressSections() {
  const d = useDgText()
  const x0 = 64
  const sx = 1.6 // px per mm
  const X = (mm: number) => x0 + mm * sx
  const yAxis = 246
  const sy = 2 // px per MPa
  const Y = (mpa: number) => yAxis - mpa * sy
  return (
    <Svg
      width={460}
      height={272}
      title={d(
        'Tensión de flexión en la fibra superior a lo largo de la viga: 60 MPa en el empotramiento según la teoría, 45 MPa a 50 mm y 30 MPa a 100 mm; junto al borde empotrado el modelo sólido muestra un pico singular que crece al refinar',
        'Bending stress on the top fibre along the beam: 60 MPa at the root by theory, 45 MPa at 50 mm and 30 MPa at 100 mm; next to the fixed edge the solid model shows a singular peak that grows as you refine',
      )}
    >
      {/* Beam strip on top. */}
      <FixedSupport x={x0} y={36} width={30} vertical />
      <rect x={x0} y={28} width={200 * sx} height={16} className={C.solid} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.3} />
      <Arrow x1={X(200)} y1={4} x2={X(200)} y2={26} className={C.load} width={1.6} head={6} />

      {/* Singular zone. */}
      <rect x={x0} y={48} width={12 * sx} height={yAxis - 48} className={C.warm} fill="currentColor" fillOpacity={0.1} />
      <path d={`M${X(12)} ${Y(56)} Q${X(3)} ${Y(64)} ${X(0.6)} ${Y(88)}`} fill="none" className={C.warm} stroke="currentColor" strokeWidth={1.6} strokeDasharray="4 3" />
      <Label x={X(6)} y={Y(88)} className={C.warm} size={10} anchor="start">
        {d('pico en el borde empotrado: crece al refinar (singular)', 'peak at the fixed edge: grows as you refine (singular)')}
      </Label>

      {/* Axes. */}
      <Arrow x1={x0} y1={yAxis} x2={X(212)} y2={yAxis} className={C.muted} width={1.2} head={6} />
      <Arrow x1={x0} y1={yAxis} x2={x0} y2={Y(78)} className={C.muted} width={1.2} head={6} />
      <Label x={x0 - 6} y={Y(80)} className={C.muted} size={10} anchor="end" italic>
        σx
      </Label>
      <Label x={X(212)} y={yAxis - 10} className={C.muted} size={10} anchor="end" italic>
        x (mm)
      </Label>
      {[0, 50, 100, 150, 200].map((mm) => (
        <g key={mm}>
          <line x1={X(mm)} y1={yAxis} x2={X(mm)} y2={yAxis + 4} className={C.muted} stroke="currentColor" />
          <Label x={X(mm)} y={yAxis + 14} className={C.muted} size={9.5}>
            {mm}
          </Label>
        </g>
      ))}
      {[30, 60].map((mpa) => (
        <Label key={mpa} x={x0 - 6} y={Y(mpa)} className={C.muted} size={9.5} anchor="end">
          {mpa}
        </Label>
      ))}

      {/* Beam theory: σ = F(L − x)c/I on the top fibre. */}
      <line x1={X(0)} y1={Y(60)} x2={X(200)} y2={Y(0)} className={C.accent} stroke="currentColor" strokeWidth={2} />
      <Label x={X(150)} y={Y(28)} className={C.accent} size={10} anchor="start">
        {d('teoría de vigas', 'beam theory')}
      </Label>

      {/* Probe stations. */}
      {[
        { mm: 50, mpa: 45 },
        { mm: 100, mpa: 30 },
      ].map((p) => (
        <g key={p.mm}>
          <line x1={X(p.mm)} y1={44} x2={X(p.mm)} y2={yAxis} className={C.ghost} stroke="currentColor" strokeDasharray="3 3" />
          <circle cx={X(p.mm)} cy={Y(p.mpa)} r={4} className={C.accent} fill="currentColor" />
          <Label x={X(p.mm) + 7} y={Y(p.mpa) - 8} className={C.accent} size={10} anchor="start" bold>
            {p.mpa} MPa
          </Label>
        </g>
      ))}
      <Label x={X(100) + 4} y={56} className={C.muted} size={9.5} anchor="start">
        {d('secciones de sondeo', 'probe sections')}
      </Label>
      <circle cx={X(0)} cy={Y(60)} r={4} className={C.accent} fill="none" stroke="currentColor" strokeWidth={1.5} />
    </Svg>
  )
}

export const courseCDiagrams: DiagramRegistry = {
  'c6-cantilever-setup': CantileverSetup,
  'c6-protocol': Protocol,
  'c6-tiers': Tiers,
  'c6-load-application': LoadApplication,
  'c6-stress-sections': StressSections,
}
