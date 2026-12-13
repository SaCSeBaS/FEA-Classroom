import type { InlineString, Localized } from '@/content/types'

/**
 * Content of the evaluation page: the end-of-course milestone checklist
 * (report §03 "hito formativo", structured on the 8-stage practice protocol of
 * §10) and the project rubric (§13). Ids are persisted in localStorage, so
 * never rename one; add new ids instead.
 */

export interface MilestoneItem {
  id: string
  text: Localized<InlineString>
  /**
   * Essential verification evidence (report §13, technical pass rule): without
   * it the deliverable must be corrected, however good the presentation.
   */
  essential?: boolean
}

export interface MilestoneStage {
  id: string
  title: Localized
  /** What the stage is for, one line. */
  purpose: Localized<InlineString>
  items: MilestoneItem[]
}

export const milestoneStages: MilestoneStage[] = [
  {
    id: 'problem',
    title: { es: 'Problema', en: 'Problem' },
    purpose: {
      es: 'Qué quieres saber y para qué decisión.',
      en: 'What you want to know, and for which decision.',
    },
    items: [
      {
        id: 'problem-statement',
        text: {
          es: 'Enunciado y objetivo: qué pieza analizas, qué la carga y qué decisión apoyará el resultado.',
          en: 'Statement and objective: which part you analyse, what loads it and which decision the result will support.',
        },
      },
      {
        id: 'problem-figure',
        text: {
          es: 'Figura acotada con todas las dimensiones y sus unidades.',
          en: 'Dimensioned figure with every dimension and its unit.',
        },
      },
      {
        id: 'problem-quantity',
        text: {
          es: 'Magnitud de interés definida (por ejemplo, desplazamiento en un punto, reacción o tensión en una sección), con su unidad.',
          en: 'Quantity of interest defined (for example, displacement at a point, a reaction or the stress at a section), with its unit.',
        },
      },
    ],
  },
  {
    id: 'model',
    title: { es: 'Modelo físico', en: 'Physical model' },
    purpose: {
      es: 'Cómo idealizas la realidad antes de abrir el software.',
      en: 'How you idealise reality before opening the software.',
    },
    items: [
      {
        id: 'model-fbd',
        text: {
          es: 'Diagrama de cuerpo libre con apoyos, cargas y reacciones incógnitas.',
          en: 'Free-body diagram with supports, loads and unknown reactions.',
        },
      },
      {
        id: 'model-assumptions',
        text: {
          es: 'Lista de hipótesis (material elástico lineal, pequeños desplazamientos, simetría, etc.) y sus límites.',
          en: 'List of assumptions (linear elastic material, small displacements, symmetry, etc.) and their limits.',
        },
      },
      {
        id: 'model-supports',
        text: {
          es: 'Condiciones de apoyo justificadas: qué movimientos impide cada sujeción y por qué representa el apoyo real.',
          en: 'Support conditions justified: which motions each fixture prevents and why it represents the real support.',
        },
      },
    ],
  },
  {
    id: 'pre',
    title: { es: 'Preprocesamiento', en: 'Pre-processing' },
    purpose: {
      es: 'Todo lo que entra al estudio, con su origen.',
      en: 'Everything that goes into the study, with its source.',
    },
    items: [
      {
        id: 'pre-file',
        text: {
          es: '**Archivo de trabajo** entregado (pieza o ensamblaje con el estudio) y que se abre sin errores.',
          en: '**Working file** handed in (part or assembly with the study) and it opens without errors.',
        },
      },
      {
        id: 'pre-material',
        text: {
          es: 'Material con su fuente (biblioteca de SOLIDWORKS, catálogo o norma) y las propiedades usadas: $E$, $\\nu$ y límite elástico.',
          en: 'Material with its source (SOLIDWORKS library, catalogue or standard) and the properties used: $E$, $\\nu$ and yield strength.',
        },
      },
      {
        id: 'pre-units',
        text: {
          es: '**Descripción de unidades**: sistema de unidades del estudio y unidad de cada dato y resultado (por ejemplo N, mm, MPa).',
          en: '**Description of units**: the study’s unit system and the unit of every input and result (for example N, mm, MPa).',
        },
      },
      {
        id: 'pre-mesh',
        text: {
          es: 'Tipo de elemento (sólido, viga o lámina) y malla (tamaño, calidad, controles) con una justificación breve.',
          en: 'Element type (solid, beam or shell) and mesh (size, quality, controls) with a short justification.',
        },
      },
    ],
  },
  {
    id: 'solve',
    title: { es: 'Procesamiento', en: 'Processing' },
    purpose: {
      es: 'Con qué y cómo se resolvió, para que otra persona pueda repetirlo.',
      en: 'What solved it and how, so someone else can repeat it.',
    },
    items: [
      {
        id: 'solve-version',
        text: {
          es: 'Versión de SOLIDWORKS y nivel de licencia, tipo de estudio (estático lineal) y solver usado.',
          en: 'SOLIDWORKS version and licence tier, study type (linear static) and solver used.',
        },
      },
      {
        id: 'solve-warnings',
        text: {
          es: 'Advertencias del solver anotadas y explicadas (o constancia de que no hubo ninguna).',
          en: 'Solver warnings recorded and explained (or a note that there were none).',
        },
      },
    ],
  },
  {
    id: 'post',
    title: { es: 'Postprocesamiento', en: 'Post-processing' },
    purpose: {
      es: 'Resultados legibles y trazables.',
      en: 'Results that are readable and traceable.',
    },
    items: [
      {
        id: 'post-plots',
        text: {
          es: 'Gráficos con leyenda, unidades y escala de deformación indicada.',
          en: 'Plots with legend, units and the deformation scale stated.',
        },
      },
      {
        id: 'post-location',
        text: {
          es: 'Ubicación exacta donde lees cada valor (sonda en un nodo o una sección) y si es tensión nodal o por elemento.',
          en: 'Exact location where you read each value (probe at a node or a section) and whether it is a nodal or element stress.',
        },
      },
    ],
  },
  {
    id: 'verify',
    title: { es: 'Verificación', en: 'Verification' },
    purpose: {
      es: 'La prueba de que el número es fiable. Sin ella, la entrega se corrige.',
      en: 'The proof that the number can be trusted. Without it, the deliverable goes back for correction.',
    },
    items: [
      {
        id: 'verify-hand',
        essential: true,
        text: {
          es: '**Cálculo independiente** (a mano o con un modelo más simple) comparado con el resultado FEA, con el error relativo en %.',
          en: '**Independent calculation** (by hand or with a simpler model) compared with the FEA result, with the relative error in %.',
        },
      },
      {
        id: 'verify-reactions',
        essential: true,
        text: {
          es: '**Reacciones** del modelo listadas y comparadas con las cargas aplicadas: la suma de fuerzas cierra (equilibrio).',
          en: '**Reactions** from the model listed and compared with the applied loads: the force sum closes (equilibrium).',
        },
      },
      {
        id: 'verify-convergence',
        essential: true,
        text: {
          es: '**Convergencia**: la magnitud de interés con al menos tres mallas (la inicial y dos refinamientos), en tabla o gráfico.',
          en: '**Convergence**: the quantity of interest on at least three meshes (the initial one and two refinements), as a table or plot.',
        },
      },
      {
        id: 'verify-tolerance',
        text: {
          es: 'Tolerancia de aceptación declarada y discusión de cualquier discrepancia.',
          en: 'Acceptance tolerance stated and any discrepancy discussed.',
        },
      },
    ],
  },
  {
    id: 'interpret',
    title: { es: 'Interpretación', en: 'Interpretation' },
    purpose: {
      es: 'Qué significa el resultado y hasta dónde vale.',
      en: 'What the result means and how far it holds.',
    },
    items: [
      {
        id: 'interpret-answer',
        text: {
          es: 'Respuesta al objetivo con valores y unidades, y su significado ingenieril.',
          en: 'Answer to the objective with values and units, and its engineering meaning.',
        },
      },
      {
        id: 'interpret-assumptions',
        text: {
          es: '**Discusión de hipótesis**: cuáles influyen más en el resultado y qué cambiaría si no se cumplieran.',
          en: '**Discussion of assumptions**: which ones affect the result most and what would change if they did not hold.',
        },
      },
      {
        id: 'interpret-limits',
        text: {
          es: 'Limitaciones del modelo y mejoras o decisiones que propones.',
          en: 'Limitations of the model and the improvements or decisions you propose.',
        },
      },
    ],
  },
  {
    id: 'challenge',
    title: { es: 'Reto autónomo', en: 'Self-directed challenge' },
    purpose: {
      es: 'Predecir antes de simular, y corregirte con evidencia.',
      en: 'Predict before you simulate, and correct yourself with evidence.',
    },
    items: [
      {
        id: 'challenge-prediction',
        text: {
          es: 'Una variación de carga, material o geometría con tu **predicción escrita antes** de simularla.',
          en: 'A change of load, material or geometry with your **prediction written before** you simulate it.',
        },
      },
      {
        id: 'challenge-check',
        text: {
          es: 'Comparación entre predicción y resultado, y autocorrección razonada si no coinciden.',
          en: 'Prediction compared with the result, and a reasoned self-correction if they disagree.',
        },
      },
    ],
  },
]

export const milestoneItemIds: string[] = milestoneStages.flatMap((s) => s.items.map((i) => i.id))
export const essentialItemIds: string[] = milestoneStages.flatMap((s) =>
  s.items.filter((i) => i.essential).map((i) => i.id),
)

// ---------------------------------------------------------------------------
// Rubric (report §13) - a proposal the teacher can adjust
// ---------------------------------------------------------------------------

export interface RubricCriterion {
  id: string
  title: Localized
  /** Percentage weight; all weights add up to 100. */
  weight: number
  /** What earns full marks. */
  full: Localized<InlineString>
}

export const rubricCriteria: RubricCriterion[] = [
  {
    id: 'definition',
    title: { es: 'Definición del problema', en: 'Problem definition' },
    weight: 10,
    full: {
      es: 'Objetivo, magnitud de interés y figura acotada con unidades; queda claro qué decisión apoya la simulación.',
      en: 'Objective, quantity of interest and a dimensioned figure with units; it is clear which decision the simulation supports.',
    },
  },
  {
    id: 'fundamentals',
    title: { es: 'Fundamentos y referencia independiente', en: 'Fundamentals and independent reference' },
    weight: 10,
    full: {
      es: 'Explica la teoría que aplica (por ejemplo $\\delta = FL/EA$ o la flexión de vigas) y presenta un cálculo independiente con sus datos.',
      en: 'Explains the theory that applies (for example $\\delta = FL/EA$ or beam bending) and presents an independent calculation with its data.',
    },
  },
  {
    id: 'assumptions',
    title: { es: 'Hipótesis e idealización', en: 'Assumptions and idealization' },
    weight: 10,
    full: {
      es: 'Enumera las hipótesis y justifica la idealización elegida (sólido, viga o lámina) y sus límites.',
      en: 'Lists the assumptions and justifies the chosen idealization (solid, beam or shell) and its limits.',
    },
  },
  {
    id: 'inputs',
    title: { es: 'Materiales, cargas y restricciones', en: 'Materials, loads and restraints' },
    weight: 15,
    full: {
      es: 'Material con fuente y unidades; cargas y sujeciones que representan el apoyo real, sin restringir de más ni dejar movimientos de sólido rígido, justificadas con el DCL.',
      en: 'Material with source and units; loads and fixtures that represent the real support, neither over-restrained nor leaving rigid-body motion, justified with the free-body diagram.',
    },
  },
  {
    id: 'mesh',
    title: { es: 'Elementos y malla', en: 'Elements and mesh' },
    weight: 10,
    full: {
      es: 'Tipo de elemento y tamaño de malla justificados, calidad revisada y refinamiento donde se lee la magnitud de interés.',
      en: 'Element type and mesh size justified, quality checked and refinement where the quantity of interest is read.',
    },
  },
  {
    id: 'verification',
    title: { es: 'Verificación y convergencia', en: 'Verification and convergence' },
    weight: 20,
    full: {
      es: 'Reacciones que equilibran las cargas, la magnitud de interés convergiendo en al menos tres mallas y comparación cuantitativa con la referencia independiente, con las discrepancias discutidas.',
      en: 'Reactions that balance the loads, the quantity of interest converging over at least three meshes and a quantitative comparison with the independent reference, with discrepancies discussed.',
    },
  },
  {
    id: 'interpretation',
    title: { es: 'Interpretación y límites', en: 'Interpretation and limits' },
    weight: 15,
    full: {
      es: 'Responde al objetivo con valores y unidades, distingue una singularidad de una tensión real, declara el dominio de validez y propone mejoras.',
      en: 'Answers the objective with values and units, tells a singularity from a real stress, states the range of validity and proposes improvements.',
    },
  },
  {
    id: 'report',
    title: { es: 'Reproducibilidad e informe', en: 'Reproducibility and report' },
    weight: 10,
    full: {
      es: 'Archivo, versión del software, unidades y parámetros suficientes para que otra persona repita el resultado; informe claro con figuras legibles.',
      en: 'File, software version, units and parameters enough for someone else to repeat the result; a clear report with readable figures.',
    },
  },
]

/** Self-assessment levels, 0–5. */
export const rubricLevels = [0, 1, 2, 3, 4, 5] as const
export type RubricLevel = (typeof rubricLevels)[number]

export const rubricLevelLabels: Record<RubricLevel, Localized> = {
  0: { es: 'Ausente', en: 'Missing' },
  1: { es: 'Muy incompleto', en: 'Very incomplete' },
  2: { es: 'Insuficiente', en: 'Insufficient' },
  3: { es: 'Aceptable', en: 'Acceptable' },
  4: { es: 'Bueno', en: 'Good' },
  5: { es: 'Completo', en: 'Complete' },
}

/** Weighted total out of 100: Σ weight × level / 5. */
export function rubricTotal(levels: Record<string, number>): number {
  return rubricCriteria.reduce((sum, c) => sum + (c.weight * (levels[c.id] ?? 0)) / 5, 0)
}

// ---------------------------------------------------------------------------
// Optional two-part project (report §13)
// ---------------------------------------------------------------------------

export const projectParts: { id: string; title: Localized; items: Localized<InlineString>[] }[] = [
  {
    id: 'part-a',
    title: { es: 'Parte A: reproducir un benchmark', en: 'Part A: reproduce a benchmark' },
    items: [
      {
        es: 'Elige un problema publicado o un benchmark con solución conocida.',
        en: 'Pick a published problem or a benchmark with a known solution.',
      },
      {
        es: 'Documenta la trazabilidad: fuente de los datos, condiciones de contorno y archivo de trabajo.',
        en: 'Document traceability: source of the data, boundary conditions and working file.',
      },
      {
        es: 'Compara cuantitativamente tu resultado con la referencia (error relativo y convergencia).',
        en: 'Compare your result quantitatively with the reference (relative error and convergence).',
      },
    ],
  },
  {
    id: 'part-b',
    title: { es: 'Parte B: cambiar una variable de diseño', en: 'Part B: change a design variable' },
    items: [
      {
        es: 'Modifica una variable de diseño o el material y justifica el nuevo modelo.',
        en: 'Change a design variable or the material and justify the new model.',
      },
      {
        es: 'Evalúa la sensibilidad: cuánto cambia la magnitud de interés por cada cambio de la variable.',
        en: 'Assess sensitivity: how much the quantity of interest changes for each change of the variable.',
      },
      {
        es: 'Formula una conclusión limitada al dominio que estudiaste, sin extrapolar.',
        en: 'State a conclusion limited to the range you studied, without extrapolating.',
      },
    ],
  },
]
