import type { AcceptanceCheck, ConvergenceRow, PracticeStage, VvConcept } from './types'

/**
 * Verification, validation and their neighbours (report §06, page 8): the
 * question each one answers and the evidence that answers it.
 */
export const vvConcepts: VvConcept[] = [
  {
    id: 'vv-code-verification',
    name: { es: 'Verificación de código', en: 'Code verification' },
    question: {
      es: '¿El programa resuelve **correctamente** las ecuaciones que dice resolver?',
      en: 'Does the program solve the equations it claims to solve **correctly**?',
    },
    evidence: {
      es: 'Benchmarks publicados, soluciones exactas y la documentación de verificación del fabricante.',
      en: 'Published benchmarks, exact solutions and the manufacturer’s verification documentation.',
    },
  },
  {
    id: 'vv-solution-verification',
    name: { es: 'Verificación de solución', en: 'Solution verification' },
    question: {
      es: '¿El error numérico de **este** cálculo es aceptable para lo que necesito?',
      en: 'Is the numerical error of **this** calculation acceptable for what I need?',
    },
    evidence: {
      es: 'Convergencia de malla, equilibrio de reacciones, tolerancias explícitas y controles independientes (cálculo manual, otro modelo).',
      en: 'Mesh convergence, reaction balance, explicit tolerances and independent checks (hand calculation, another model).',
    },
  },
  {
    id: 'vv-validation',
    name: { es: 'Validación', en: 'Validation' },
    question: {
      es: '¿El modelo representa adecuadamente la **realidad** para el uso previsto?',
      en: 'Does the model represent **reality** adequately for its intended use?',
    },
    evidence: {
      es: 'Ensayos, mediciones (por ejemplo, galgas extensométricas), comparación con datos experimentales y análisis de incertidumbre.',
      en: 'Tests, measurements (strain gauges, for instance), comparison with experimental data and uncertainty analysis.',
    },
  },
  {
    id: 'vv-calibration',
    name: { es: 'Calibración', en: 'Calibration' },
    question: {
      es: '¿Qué parámetros se ajustan usando datos medidos?',
      en: 'Which parameters are adjusted using measured data?',
    },
    evidence: {
      es: 'Identificación documentada de cada parámetro ajustado y validación posterior con datos **independientes** (no los mismos usados para ajustar).',
      en: 'Documented identification of each adjusted parameter, then validation against **independent** data (not the data used to adjust it).',
    },
  },
  {
    id: 'vv-sensitivity',
    name: { es: 'Sensibilidad', en: 'Sensitivity' },
    question: {
      es: '¿Qué entradas influyen más en la respuesta?',
      en: 'Which inputs influence the response most?',
    },
    evidence: {
      es: 'Variaciones justificadas de carga, material, contacto y geometría, con su efecto sobre la magnitud de interés.',
      en: 'Justified variations of load, material, contact and geometry, with their effect on the quantity of interest.',
    },
  },
]

/** Result-acceptance protocol (report §08, page 10). */
export const acceptanceChecks: AcceptanceCheck[] = [
  {
    id: 'acc-equilibrium',
    title: { es: 'Equilibrio de fuerzas y momentos', en: 'Force and moment equilibrium' },
    how: {
      es: 'Lista las fuerzas de reacción de todas las sujeciones y compáralas con las cargas aplicadas (fuerzas y momentos respecto de un punto). En un estudio estático lineal deben equilibrarse.',
      en: 'List the reaction forces at every fixture and compare them with the applied loads (forces and moments about a point). In a linear static study they must balance.',
    },
    evidence: {
      es: 'Tabla de reacciones vs. cargas con el desbalance en %. Convención del curso: $\\le 1\\,\\%$.',
      en: 'Table of reactions vs. loads with the imbalance in %. Course convention: $\\le 1\\,\\%$.',
    },
  },
  {
    id: 'acc-deformed-shape',
    title: { es: 'Deformada razonable y su escala', en: 'Sensible deformed shape and scale' },
    how: {
      es: 'Mira la deformada con escala exagerada **y** con escala real (1:1). ¿Se mueve hacia donde empuja la carga? ¿Las zonas fijas quedan quietas? ¿El orden de magnitud del desplazamiento es creíble?',
      en: 'Look at the deformed shape with an exaggerated scale **and** at true scale (1:1). Does it move the way the load pushes? Do the fixed regions stay put? Is the displacement’s order of magnitude believable?',
    },
    evidence: {
      es: 'Captura de la deformada indicando el factor de escala y el desplazamiento máximo con unidades.',
      en: 'Screenshot of the deformed shape stating the scale factor and the maximum displacement with units.',
    },
  },
  {
    id: 'acc-restraints',
    title: { es: 'Reacciones y restricciones', en: 'Reactions and restraints' },
    how: {
      es: 'Comprueba que cada sujeción representa un apoyo físico real y que no hay movimientos de cuerpo rígido libres ni grados de libertad bloqueados de más.',
      en: 'Check that every fixture stands for a real physical support, and that no rigid-body motion is left free and no degree of freedom is over-blocked.',
    },
    evidence: {
      es: 'Justificación escrita de cada sujeción (qué apoyo real representa) y signo/dirección de sus reacciones.',
      en: 'A written justification of each fixture (which real support it represents) and the sign/direction of its reactions.',
    },
  },
  {
    id: 'acc-mesh-quality',
    title: { es: 'Calidad de malla', en: 'Mesh quality' },
    how: {
      es: 'Revisa tipo y orden de elemento, número de elementos y nodos, y los indicadores de calidad que ofrece el programa (relación de aspecto, jacobiano). Asegúrate de tener varios elementos a través de los espesores y en los radios donde mides.',
      en: 'Check element type and order, number of elements and nodes, and the quality indicators the program offers (aspect ratio, Jacobian). Make sure there are several elements through thicknesses and around the radii where you measure.',
    },
    evidence: {
      es: 'Datos de la malla (tamaño, elementos, nodos, grados de libertad) y advertencias del mallador.',
      en: 'Mesh details (size, elements, nodes, degrees of freedom) and any mesher warnings.',
    },
  },
  {
    id: 'acc-refinement',
    title: { es: 'Cambio entre dos refinamientos sucesivos', en: 'Change between two successive refinements' },
    how: {
      es: 'Refina la malla al menos dos veces manteniendo **iguales** geometría, cargas y sujeciones, y mide la misma magnitud en el mismo lugar. Usa la calculadora de convergencia de esta página.',
      en: 'Refine the mesh at least twice keeping geometry, loads and fixtures **identical**, and measure the same quantity at the same place. Use the convergence calculator on this page.',
    },
    evidence: {
      es: 'Tabla de tres o más refinamientos y el cambio en %. Convención del curso: $\\le 2\\,\\%$ entre los dos últimos.',
      en: 'Table of three or more refinements and the change in %. Course convention: $\\le 2\\,\\%$ between the last two.',
    },
  },
  {
    id: 'acc-independent',
    title: { es: 'Comparación independiente', en: 'Independent comparison' },
    how: {
      es: 'Compara con algo que no salga del mismo modelo: un cálculo manual, un problema de referencia de esta biblioteca, otro tipo de elemento o una medición.',
      en: 'Compare with something that does not come from the same model: a hand calculation, a reference problem from this library, another element type or a measurement.',
    },
    evidence: {
      es: 'Cálculo de referencia con sus hipótesis y el error relativo $e$ con su tolerancia justificada.',
      en: 'The reference calculation with its assumptions, and the relative error $e$ with its justified tolerance.',
    },
  },
  {
    id: 'acc-location-stability',
    title: { es: 'Estabilidad del resultado en la ubicación elegida', en: 'Stability of the result at the chosen location' },
    how: {
      es: 'Mide con una sonda en un punto o sección **definidos antes de resolver**, no “donde sale el máximo”. Si el valor en ese lugar sigue cambiando mucho con cada refinamiento, todavía no es un resultado.',
      en: 'Probe at a point or section **defined before solving**, not “wherever the maximum shows up”. If the value at that place keeps changing a lot with every refinement, it is not a result yet.',
    },
    evidence: {
      es: 'Coordenadas o descripción de la ubicación y el valor en cada malla.',
      en: 'Coordinates or a description of the location, and the value on every mesh.',
    },
  },
  {
    id: 'acc-singular-zones',
    title: { es: 'Tratamiento de zonas singulares', en: 'Handling singular zones' },
    how: {
      es: 'En esquinas entrantes vivas, aristas de empotramiento y cargas puntuales la tensión teórica es infinita: el máximo crece sin límite al refinar. Allí usa la tensión nominal en una sección alejada, una trayectoria o un promedio físicamente justificado, y documenta que excluyes ese máximo.',
      en: 'At sharp re-entrant corners, fixed edges and point loads the theoretical stress is infinite: the maximum grows without bound as you refine. Use the nominal stress at a section away from it, a path, or a physically justified average, and document that you exclude that maximum.',
    },
    evidence: {
      es: 'Nota de exclusión: qué máximo no converge, por qué es singular y qué magnitud usas en su lugar.',
      en: 'An exclusion note: which maximum does not converge, why it is singular and which quantity you use instead.',
    },
  },
]

/** Practice documentation protocol (report §10, page 12): stage and required evidence. */
export const practiceStages: PracticeStage[] = [
  {
    id: 'doc-problem',
    title: { es: 'Problema', en: 'Problem' },
    evidence: {
      es: 'Enunciado, objetivo, figura acotada, magnitud de interés y dificultad.',
      en: 'Statement, objective, dimensioned figure, quantity of interest and difficulty.',
    },
  },
  {
    id: 'doc-physical-model',
    title: { es: 'Modelo físico', en: 'Physical model' },
    evidence: {
      es: 'Diagrama de cuerpo libre, hipótesis, límites de validez, condiciones de apoyo y cargas.',
      en: 'Free-body diagram, assumptions, limits of validity, support conditions and loads.',
    },
  },
  {
    id: 'doc-preprocessing',
    title: { es: 'Preprocesamiento', en: 'Pre-processing' },
    evidence: {
      es: 'Modelo CAD, material **con su fuente**, sistema de unidades, tipo de elemento, contactos, malla y su justificación.',
      en: 'CAD model, material **with its source**, unit system, element type, contacts, mesh and its justification.',
    },
  },
  {
    id: 'doc-processing',
    title: { es: 'Procesamiento', en: 'Processing' },
    evidence: {
      es: 'Versión del software, tipo de estudio, solver, advertencias, configuración y registro de ejecución.',
      en: 'Software version, study type, solver, warnings, settings and run log.',
    },
  },
  {
    id: 'doc-postprocessing',
    title: { es: 'Postprocesamiento', en: 'Post-processing' },
    evidence: {
      es: 'Leyendas con unidades, escala de deformación, ubicaciones de evaluación y tensión nodal o elemental cuando sea relevante.',
      en: 'Legends with units, deformation scale, evaluation locations, and nodal or element stress where relevant.',
    },
  },
  {
    id: 'doc-verification',
    title: { es: 'Verificación', en: 'Verification' },
    evidence: {
      es: 'Equilibrio, solución de referencia, refinamientos, tolerancias y discusión de las discrepancias.',
      en: 'Equilibrium, reference solution, refinements, tolerances and a discussion of discrepancies.',
    },
  },
  {
    id: 'doc-interpretation',
    title: { es: 'Interpretación', en: 'Interpretation' },
    evidence: {
      es: 'Significado ingenieril, limitaciones, decisiones y respuesta explícita al objetivo.',
      en: 'Engineering meaning, limitations, decisions and an explicit answer to the objective.',
    },
  },
  {
    id: 'doc-challenge',
    title: { es: 'Reto autónomo', en: 'Self-directed challenge' },
    evidence: {
      es: 'Variación de carga, material o geometría; una pregunta de predicción y una pauta de autocorrección.',
      en: 'A variation of load, material or geometry; a prediction question and a self-marking guide.',
    },
  },
]

/**
 * Report §08 (page 10) convergence table for the cantilever (reference
 * δ = 0.800 mm). **Hypothetical teaching data, not solver output.**
 */
export const exampleConvergence: { reference: number; rows: ConvergenceRow[] } = {
  reference: 0.8,
  rows: [
    { h: 20, elements: 120, q: 0.7 },
    { h: 10, elements: 540, q: 0.77 },
    { h: 5, elements: 3200, q: 0.792 },
    { h: 2.5, elements: 18500, q: 0.799 },
  ],
}
