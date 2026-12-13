import type { GlossaryEntry } from '../types'

/**
 * Glossary entries introduced by course module 6 (first-simulation).
 * Reuse existing entries (see the other files in this folder) before adding new ones.
 */
export const courseCGlossary: GlossaryEntry[] = [
  {
    id: 'sw-simulationxpress',
    moduleId: 'first-simulation',
    term: { es: 'SimulationXpress', en: 'SimulationXpress' },
    definition: {
      es: 'Asistente de análisis incluido en SOLIDWORKS. Resuelve un **estudio estático lineal de un solo sólido** paso a paso (sujeciones, cargas, material, ejecutar, resultados). Sirve para una primera comprobación, no sustituye al complemento Simulation.',
      en: 'Analysis wizard included with SOLIDWORKS. It solves a **linear static study of a single solid body** step by step (fixtures, loads, material, run, results). Good for a first check; it does not replace the Simulation add-in.',
    },
    see: ['sw-study', 'linear-static-analysis'],
  },
  {
    id: 'sw-study',
    moduleId: 'first-simulation',
    term: { es: 'Estudio (de simulación)', en: 'Study (simulation)' },
    definition: {
      es: 'En SOLIDWORKS Simulation, el contenedor de un análisis: tipo de análisis (por ejemplo estático), materiales, sujeciones, cargas, malla y resultados. Una misma pieza puede tener varios estudios para comparar hipótesis.',
      en: 'In SOLIDWORKS Simulation, the container for one analysis: analysis type (static, for example), materials, fixtures, loads, mesh and results. One part can hold several studies to compare assumptions.',
    },
    see: ['sw-fixture', 'mesh', 'pre-processing'],
  },
  {
    id: 'sw-fixture',
    moduleId: 'first-simulation',
    term: { es: 'Sujeción (fixture)', en: 'Fixture' },
    definition: {
      es: 'Nombre que SOLIDWORKS da a una condición de contorno de desplazamiento. La **geometría fija** impide todo desplazamiento de las entidades elegidas: en sólidos equivale a un empotramiento idealizado, más rígido que cualquier unión real.',
      en: 'SOLIDWORKS’ name for a displacement boundary condition. **Fixed geometry** blocks every displacement of the selected entities: on solids it is an idealised built-in support, stiffer than any real joint.',
    },
    see: ['boundary-condition', 'rigid-body-motion', 'over-constraint'],
  },
  {
    id: 'sw-mesh-control',
    moduleId: 'first-simulation',
    term: { es: 'Control de malla', en: 'Mesh control' },
    definition: {
      es: 'Ajuste local del tamaño de elemento en caras, aristas o vértices elegidos, sin cambiar la malla global. Útil para refinar donde interesa; en una singularidad solo hace crecer el pico.',
      en: 'Local element-size setting on selected faces, edges or vertices, without changing the global mesh. Useful to refine where it matters; at a singularity it only makes the peak grow.',
    },
    see: ['h-refinement', 'mesh-convergence', 'stress-singularity'],
  },
  {
    id: 'beam-nominal-stress',
    moduleId: 'first-simulation',
    term: { es: 'Tensión nominal (de flexión)', en: 'Nominal (bending) stress' },
    definition: {
      es: 'Tensión que da la teoría de vigas en una sección, $\\sigma = M c / I$, sin efectos locales. Es la magnitud que se compara con el modelo sólido, leída en una sección alejada de apoyos y cargas.',
      en: 'The stress beam theory gives at a section, $\\sigma = M c / I$, without local effects. It is what you compare with the solid model, read at a section away from supports and loads.',
    },
    see: ['euler-bernoulli-beam', 'saint-venant-principle', 'stress-singularity'],
  },
  {
    id: 'relative-error-metric',
    moduleId: 'first-simulation',
    term: { es: 'Error relativo', en: 'Relative error' },
    definition: {
      es: '$e = 100\\,|q_{MEF} - q_{ref}| / |q_{ref}|$, en %. Solo tiene sentido con una referencia no nula; cerca de cero usa una diferencia absoluta o una escala justificada. Su tolerancia depende del propósito, no es universal.',
      en: '$e = 100\\,|q_{FE} - q_{ref}| / |q_{ref}|$, in %. It only makes sense against a non-zero reference; near zero use an absolute difference or a justified scale. Its tolerance depends on the purpose; it is not universal.',
    },
    see: ['solution-verification', 'mesh-convergence', 'benchmark'],
  },
]
