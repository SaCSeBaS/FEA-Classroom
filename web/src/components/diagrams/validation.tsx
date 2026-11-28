import { Arrow, Box, C, Label, Node, Svg, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * The ASME V&V picture: verification closes the loop between the mathematical
 * model and the computed solution; validation closes it between reality and
 * the computed solution.
 */
function VerificationValidation() {
  const d = useDgText()
  return (
    <Svg
      width={420}
      height={244}
      title={d(
        'Verificación y validación: las dos preguntas distintas que responden',
        'Verification and validation: the two different questions they answer',
      )}
    >
      <Box
        x={16}
        y={44}
        w={118}
        h={50}
        label={d('Realidad', 'Reality')}
        sublabel={d('el componente físico', 'the physical component')}
        className={C.solid}
      />
      <Box
        x={151}
        y={44}
        w={118}
        h={50}
        label={d('Modelo matemático', 'Mathematical model')}
        sublabel={d('EDP + hipótesis', 'PDE + assumptions')}
        className={C.accent}
        filled
      />
      <Box
        x={286}
        y={44}
        w={118}
        h={50}
        label={d('Solución calculada', 'Computed solution')}
        sublabel={d('malla + solver', 'mesh + solver')}
        className={C.solid}
      />

      <Arrow x1={138} y1={69} x2={147} y2={69} className={C.muted} width={1.4} head={6} />
      <Arrow x1={273} y1={69} x2={282} y2={69} className={C.muted} width={1.4} head={6} />
      <Label x={142} y={30} className={C.muted} size={8.5}>
        {d('idealizar', 'idealise')}
      </Label>
      <Label x={277} y={30} className={C.muted} size={8.5}>
        {d('discretizar', 'discretise')}
      </Label>

      {/* Verification arc: mathematical model ↔ computed solution. */}
      <path
        d="M210 98 C 210 134, 345 134, 345 100"
        fill="none"
        className={C.accent}
        stroke="currentColor"
        strokeWidth={1.6}
      />
      <Arrow x1={330} y1={120} x2={345} y2={102} className={C.accent} width={1.6} head={7} />
      <Label x={277} y={146} className={C.accent} size={10.5} bold>
        {d('VERIFICACIÓN', 'VERIFICATION')}
      </Label>
      <Label x={277} y={159} className={C.accent} size={9}>
        {d('¿resuelvo BIEN las ecuaciones?', 'am I solving the equations RIGHT?')}
      </Label>
      <Label x={277} y={171} className={C.muted} size={8}>
        {d('malla, orden, tolerancias · ASME V&V 10', 'mesh, order, tolerances · ASME V&V 10')}
      </Label>

      {/* Validation arc: reality ↔ computed solution. */}
      <path
        d="M75 98 C 75 212, 345 212, 345 102"
        fill="none"
        className={C.load}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="6 3"
      />
      <Arrow x1={92} y1={190} x2={75} y2={104} className={C.load} width={1.6} head={7} />
      <Label x={210} y={224} className={C.load} size={10.5} bold>
        {d('VALIDACIÓN', 'VALIDATION')}
      </Label>
      <Label x={210} y={237} className={C.load} size={9}>
        {d(
          '¿resuelvo las ecuaciones CORRECTAS? — sólo la responde un ensayo · ASME V&V 20',
          'am I solving the RIGHT equations? — only a test answers it · ASME V&V 20',
        )}
      </Label>

      <Node x={75} y={122} r={3} className={C.load} />
      <Label x={75} y={136} className={C.load} size={8.5}>
        {d('ensayo instrumentado', 'instrumented test')}
      </Label>
    </Svg>
  )
}

/** The error stack between the real part and the number in the report. */
function ErrorSources() {
  const d = useDgText()

  const stages = [
    { y: 20, es: 'Realidad', en: 'Reality', sub: ['el componente físico', 'the physical component'] },
    { y: 76, es: 'Modelo', en: 'Model', sub: ['EDP + hipótesis', 'PDE + assumptions'] },
    { y: 132, es: 'Malla', en: 'Mesh', sub: ['modelo discreto', 'discrete model'] },
    { y: 188, es: 'Resultado', en: 'Result', sub: ['el número del informe', 'the number in the report'] },
  ]

  const errors = [
    {
      y: 60,
      es: 'Error de idealización (modelado)',
      en: 'Idealisation (modelling) error',
      subEs: 'reducible: mejor física, menos hipótesis',
      subEn: 'reducible: better physics, fewer assumptions',
      cls: C.load,
    },
    {
      y: 116,
      es: 'Error de discretización',
      en: 'Discretisation error',
      subEs: 'reducible: refinar y extrapolar (Richardson)',
      subEn: 'reducible: refine and extrapolate (Richardson)',
      cls: C.accent,
    },
    {
      y: 172,
      es: 'Error numérico y de redondeo',
      en: 'Numerical and round-off error',
      subEs: 'controlable: tolerancias, doble precisión',
      subEn: 'controllable: tolerances, double precision',
      cls: C.warm,
    },
  ]

  return (
    <Svg
      width={420}
      height={272}
      title={d(
        'Las cuatro fuentes de error entre la pieza real y el número del informe',
        'The four error sources between the real part and the number in the report',
      )}
    >
      {stages.map((s, i) => (
        <g key={s.en}>
          <Box
            x={24}
            y={s.y}
            w={140}
            h={34}
            label={d(s.es, s.en)}
            sublabel={d(s.sub[0], s.sub[1])}
            className={i === 3 ? C.accent : C.solid}
            filled={i === 3}
          />
          {i < 3 && <Arrow x1={94} y1={s.y + 36} x2={94} y2={s.y + 54} className={C.muted} width={1.4} head={6} />}
        </g>
      ))}

      {errors.map((e) => (
        <g key={e.en}>
          <Arrow x1={178} y1={e.y} x2={100} y2={e.y - 1} className={e.cls} width={1.3} head={6} dashed />
          <Label x={186} y={e.y - 6} className={e.cls} size={10} anchor="start" bold>
            {d(e.es, e.en)}
          </Label>
          <Label x={186} y={e.y + 7} className={C.muted} size={8.5} anchor="start">
            {d(e.subEs, e.subEn)}
          </Label>
        </g>
      ))}

      {/* Input uncertainty runs through every stage. */}
      <rect
        x={24}
        y={234}
        width={372}
        height={32}
        rx={7}
        className={C.load}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="5 3"
      />
      <Label x={210} y={245} className={C.load} size={10} bold>
        {d(
          'Incertidumbre de entrada: cargas, E, fricción, espesores reales',
          'Input uncertainty: loads, E, friction, as-built thicknesses',
        )}
      </Label>
      <Label x={210} y={258} className={C.load} size={9}>
        {d(
          'atraviesa todas las etapas · NO se reduce refinando: sólo se acota',
          'runs through every stage · refining will not reduce it: you can only bound it',
        )}
      </Label>
    </Svg>
  )
}

/** The DOE → metamodel → optimiser → verify loop. */
function OptimizationLoop() {
  const d = useDgText()

  const boxes = [
    { x: 10, y: 26, es: 'Definir', en: 'Define', se: 'variables · objetivo · restricciones', sn: 'variables · objective · constraints' },
    { x: 122, y: 26, es: 'DOE', en: 'DOE', se: 'plan de puntos', sn: 'sampling plan' },
    { x: 222, y: 26, es: 'Simular', en: 'Simulate', se: 'n corridas FEA/CFD', sn: 'n FEA/CFD runs' },
    { x: 222, y: 104, es: 'Metamodelo', en: 'Metamodel', se: 'superficie de respuesta', sn: 'response surface' },
    { x: 122, y: 104, es: 'Optimizar', en: 'Optimise', se: 'sobre el metamodelo', sn: 'on the metamodel' },
    { x: 10, y: 104, es: 'Verificar', en: 'Verify', se: 'simular el óptimo real', sn: 'simulate the true optimum' },
  ]

  return (
    <Svg
      width={420}
      height={204}
      title={d(
        'El lazo de optimización: plan de experimentos, metamodelo, optimizador y verificación',
        'The optimisation loop: design of experiments, metamodel, optimiser and verification',
      )}
    >
      {boxes.map((b, i) => (
        <Box
          key={b.en}
          x={b.x}
          y={b.y}
          w={i === 0 ? 98 : i === 1 || i === 4 ? 86 : i === 2 || i === 3 ? 78 : 98}
          h={36}
          label={d(b.es, b.en)}
          sublabel={d(b.se, b.sn)}
          className={i === 5 ? C.fixed : i === 3 ? C.accent : C.solid}
          filled={i === 3}
        />
      ))}

      <Arrow x1={110} y1={44} x2={119} y2={44} className={C.muted} width={1.4} head={6} />
      <Arrow x1={210} y1={44} x2={219} y2={44} className={C.muted} width={1.4} head={6} />
      <Arrow x1={261} y1={64} x2={261} y2={102} className={C.muted} width={1.4} head={6} />
      <Arrow x1={220} y1={122} x2={211} y2={122} className={C.muted} width={1.4} head={6} />
      <Arrow x1={120} y1={122} x2={111} y2={122} className={C.muted} width={1.4} head={6} />
      {/* Back to the start — optimisation is never one pass. */}
      <Arrow x1={59} y1={102} x2={59} y2={64} className={C.warm} width={1.4} head={6} dashed />
      <Label x={66} y={84} className={C.warm} size={8.5} anchor="start">
        {d('iterar', 'iterate')}
      </Label>

      <line x1={312} y1={20} x2={312} y2={160} className={C.ghost} stroke="currentColor" strokeWidth={1} strokeDasharray="4 4" />

      {/* Response-surface inset. */}
      {[1, 2, 3, 4].map((k) => (
        <ellipse
          key={k}
          cx={366}
          cy={76}
          rx={k * 11}
          ry={k * 8}
          transform="rotate(-24 366 76)"
          fill="none"
          className={C.accent}
          stroke="currentColor"
          strokeWidth={1}
          strokeOpacity={1 - k * 0.14}
        />
      ))}
      <path d="M326 124 L408 44" className={C.load} stroke="currentColor" strokeWidth={1.6} fill="none" />
      <Label x={330} y={134} className={C.load} size={8.5} anchor="start">
        {d('restricción g ≤ 0', 'constraint g ≤ 0')}
      </Label>
      <Node x={352} y={89} r={4} className={C.fixed} />
      <Label x={344} y={102} className={C.fixed} size={8.5} anchor="end">
        {d('óptimo', 'optimum')}
      </Label>
      <Label x={366} y={30} className={C.muted} size={9}>
        {d('superficie de respuesta', 'response surface')}
      </Label>

      <Label x={210} y={178} className={C.muted} size={9.5}>
        {d(
          'El metamodelo es una aproximación: el óptimo SIEMPRE se verifica con una simulación completa.',
          'The metamodel is an approximation: the optimum is ALWAYS verified with a full simulation.',
        )}
      </Label>
      <Label x={210} y={194} className={C.load} size={9} bold>
        {d(
          'Un análisis de sensibilidad barato te dice qué variables merecen entrar en el DOE.',
          'A cheap sensitivity study tells you which variables deserve a place in the DOE.',
        )}
      </Label>
    </Svg>
  )
}

export const validationDiagrams: DiagramRegistry = {
  'verification-validation': VerificationValidation,
  'error-sources': ErrorSources,
  'optimization-loop': OptimizationLoop,
}
