import type { GlossaryEntry } from '../types'

/**
 * Glossary entries introduced by course modules 1–3 (intro, review, discretization).
 * Reuse existing entries (see the other files in this folder) before adding new ones.
 */
export const courseAGlossary: GlossaryEntry[] = [
  {
    id: 'relative-error',
    moduleId: 'intro',
    term: { es: 'Error relativo', en: 'Relative error' },
    definition: {
      es: 'Diferencia entre un resultado y una referencia no nula, dividida por la referencia: $e = 100\\,|q - q_{\\text{ref}}|/|q_{\\text{ref}}|$ en %. Si la referencia es casi cero, se usa la diferencia absoluta.',
      en: 'The difference between a result and a non-zero reference, divided by the reference: $e = 100\\,|q - q_{\\text{ref}}|/|q_{\\text{ref}}|$ in %. If the reference is close to zero, the absolute difference is used instead.',
    },
    see: ['verification', 'mesh-convergence'],
  },
  {
    id: 'free-body-diagram',
    moduleId: 'review',
    term: { es: 'Diagrama de cuerpo libre', en: 'Free-body diagram' },
    definition: {
      es: 'Dibujo de una pieza aislada de su entorno en el que cada apoyo se sustituye por las fuerzas y momentos que ejerce. Es el punto de partida para escribir el equilibrio y calcular reacciones.',
      en: 'A sketch of a part isolated from its surroundings, in which every support is replaced by the forces and moments it exerts. It is the starting point for writing equilibrium and computing reactions.',
    },
    see: ['reaction-force', 'boundary-condition'],
  },
  {
    id: 'consistent-units',
    moduleId: 'review',
    term: { es: 'Unidades consistentes', en: 'Consistent units' },
    definition: {
      es: 'Conjunto de unidades en el que las ecuaciones se cumplen sin factores de conversión. En estática: N, mm y MPa ($1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$). En dinámica con mm: masa en toneladas (t) y tiempo en s.',
      en: 'A set of units in which the equations hold without conversion factors. In statics: N, mm and MPa ($1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$). In dynamics with mm: mass in tonnes (t) and time in s.',
    },
  },
  {
    id: 'second-moment-of-area',
    moduleId: 'review',
    term: { es: 'Momento de inercia de área', en: 'Second moment of area' },
    definition: {
      es: 'Propiedad de la sección que mide su resistencia a flexionarse, $I = \\int y^2\\,dA$. Para un rectángulo, $I = bh^3/12$: duplicar la altura multiplica $I$ por 8. Unidades: mm⁴.',
      en: 'A section property measuring its resistance to bending, $I = \\int y^2\\,dA$. For a rectangle, $I = bh^3/12$: doubling the depth multiplies $I$ by 8. Units: mm⁴.',
    },
    see: ['neutral-axis', 'euler-bernoulli-beam'],
  },
  {
    id: 'neutral-axis',
    moduleId: 'review',
    term: { es: 'Eje neutro', en: 'Neutral axis' },
    definition: {
      es: 'Línea de la sección de una viga en flexión donde la tensión normal es cero. A un lado las fibras se comprimen y al otro se traccionan; en una sección simétrica pasa por el centroide.',
      en: 'The line in a bent beam’s section where the normal stress is zero. Fibres on one side are compressed and on the other side stretched; in a symmetric section it passes through the centroid.',
    },
    see: ['second-moment-of-area', 'pure-bending'],
  },
  {
    id: 'pure-bending',
    moduleId: 'review',
    term: { es: 'Flexión pura', en: 'Pure bending' },
    definition: {
      es: 'Tramo de viga con momento flector constante y sin fuerza cortante, como el centro de una viga en flexión de cuatro puntos. Allí $\\sigma = Mc/I$ es exacta en la teoría de vigas y la curvatura vale $M/(EI)$.',
      en: 'A beam segment with constant bending moment and no shear force, such as the middle of a four-point bending beam. There $\\sigma = Mc/I$ is exact in beam theory and the curvature equals $M/(EI)$.',
    },
    see: ['neutral-axis', 'euler-bernoulli-beam'],
  },
  {
    id: 'singular-matrix',
    moduleId: 'review',
    term: { es: 'Matriz singular', en: 'Singular matrix' },
    definition: {
      es: 'Matriz cuadrada con determinante cero: el sistema $[K]\\{u\\}=\\{F\\}$ no tiene solución única. En el MEF suele significar que faltan apoyos y la pieza puede moverse como cuerpo rígido, o que hay partes sin conectar.',
      en: 'A square matrix with zero determinant: the system $[K]\\{u\\}=\\{F\\}$ has no unique solution. In FEM it usually means supports are missing and the part can move as a rigid body, or that some parts are not connected.',
    },
    see: ['stiffness-matrix', 'rigid-body-motion'],
  },
  {
    id: 'nodal-variable',
    moduleId: 'discretization',
    term: { es: 'Variable nodal', en: 'Nodal variable' },
    definition: {
      es: 'Incógnita que el MEF calcula en cada nodo: en estructuras, desplazamientos (y giros en vigas y láminas); en térmico, temperatura. Todo lo demás se obtiene a partir de ellas por interpolación.',
      en: 'An unknown FEM computes at each node: in structures, displacements (and rotations in beams and shells); in thermal analysis, temperature. Everything else is derived from them by interpolation.',
    },
    see: ['degree-of-freedom', 'node', 'shape-function'],
  },
  {
    id: 'connectivity',
    moduleId: 'discretization',
    term: { es: 'Conectividad', en: 'Connectivity' },
    definition: {
      es: 'Lista que indica qué nodos forman cada elemento. Dos elementos están unidos solo si comparten nodos; la conectividad decide dónde se suma la rigidez de cada elemento en la matriz global.',
      en: 'The list stating which nodes make up each element. Two elements are joined only if they share nodes; connectivity decides where each element’s stiffness is added in the global matrix.',
    },
    see: ['node', 'mesh', 'assembly'],
  },
]
