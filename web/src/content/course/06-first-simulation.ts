import type { Module, VideoRef } from '../types'

/**
 * Course module 6 — First simulation in SOLIDWORKS.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'LquaqT7brHc',
  title: 'SOLIDWORKS TUTORIAL  ➤ Simulación Estática Perfecta | El Método Rápido y Profesional',
  channel: 'SolidServicios',
  lang: 'es',
  summary: {
    es: 'Observa la secuencia completa de un estudio estático: **material → sujeciones → cargas → malla → ejecutar → resultados**. Para cada paso, pregúntate qué hipótesis se está tomando y cómo la comprobarías después.',
    en: 'Watch the full sequence of a static study: **material → fixtures → loads → mesh → run → results**. For each step, ask yourself which assumption is being made and how you would check it afterwards.',
  },
}

export const firstSimulation: Module = {
  id: 'first-simulation',
  track: 'course',
  number: 6,
  title: { es: 'Primera simulación en SOLIDWORKS', en: 'First simulation in SOLIDWORKS' },
  summary: {
    es: 'Del CAD al resultado verificado: material, estudio estático, sujeciones, cargas, malla y resultados, comparados con una referencia analítica.',
    en: 'From CAD to a verified result: material, static study, fixtures, loads, mesh and results, compared against an analytical reference.',
  },
  icon: 'cad',
  competencies: ['C3', 'C4'],
  criterion: {
    es: '**Reproduces una barra o una viga con referencia**: tu resultado de SOLIDWORKS coincide con el cálculo manual dentro de una tolerancia que justificas.',
    en: 'You can **reproduce a bar or a beam against a reference**: your SOLIDWORKS result matches the hand calculation within a tolerance you can justify.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Del CAD al resultado verificado: material, estudio estático, sujeciones, cargas, malla y resultados, comparados con una referencia analítica.',
        en: 'From CAD to a verified result: material, static study, fixtures, loads, mesh and results, compared against an analytical reference.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Del CAD al resultado verificado: material, estudio estático, sujeciones, cargas, malla y resultados, comparados con una referencia analítica.',
            en: 'From CAD to a verified result: material, static study, fixtures, loads, mesh and results, compared against an analytical reference.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Reproduces una barra o una viga con referencia**: tu resultado de SOLIDWORKS coincide con el cálculo manual dentro de una tolerancia que justificas.',
            en: 'You can **reproduce a bar or a beam against a reference**: your SOLIDWORKS result matches the hand calculation within a tolerance you can justify.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'El estudio estático en SOLIDWORKS Simulation', en: 'The static study in SOLIDWORKS Simulation' },
            { es: 'Material, sujeciones y cargas', en: 'Material, fixtures and loads' },
            { es: 'Malla, ejecución y resultados', en: 'Mesh, run and results' },
            { es: 'Comparación con la referencia analítica', en: 'Comparison with the analytical reference' },
          ],
        },
      ],
    },
  ],
}
