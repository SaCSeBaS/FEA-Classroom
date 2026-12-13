import type { Module, VideoRef } from '../types'

/**
 * Course module 5 — Matrix assembly.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'NcC2c00Zrdo',
  title: '5 Ejemplo ensamble elemento resorte',
  channel: 'Juan F. Botero - Universidad Nacional de Colombia',
  lang: 'es',
  summary: {
    es: 'El ejemplo ensambla elementos resorte. Fíjate en **dónde cae cada término** de las matrices elementales dentro de la matriz global según la numeración de nodos, y en cómo se imponen los apoyos antes de resolver.',
    en: 'The example assembles spring elements. Pay attention to **where each term** of the element matrices lands in the global matrix according to the node numbering, and to how supports are imposed before solving.',
  },
}

export const assembly: Module = {
  id: 'assembly',
  track: 'course',
  number: 5,
  title: { es: 'Ensamblaje de matrices', en: 'Matrix assembly' },
  summary: {
    es: 'De las matrices de cada elemento a la matriz global: restricciones, reacciones y reticulados, con balance de cargas y compatibilidad.',
    en: 'From each element’s matrix to the global matrix: constraints, reactions and trusses, with load balance and compatibility.',
  },
  icon: 'math',
  competencies: ['C1', 'C4'],
  criterion: {
    es: 'Verificas el **balance de cargas** (reacciones = cargas aplicadas) y la **compatibilidad** de desplazamientos en un sistema ensamblado.',
    en: 'You can verify the **load balance** (reactions = applied loads) and the **compatibility** of displacements in an assembled system.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'De las matrices de cada elemento a la matriz global: restricciones, reacciones y reticulados, con balance de cargas y compatibilidad.',
        en: 'From each element’s matrix to the global matrix: constraints, reactions and trusses, with load balance and compatibility.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'De las matrices de cada elemento a la matriz global: restricciones, reacciones y reticulados, con balance de cargas y compatibilidad.',
            en: 'From each element’s matrix to the global matrix: constraints, reactions and trusses, with load balance and compatibility.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Verificas el **balance de cargas** (reacciones = cargas aplicadas) y la **compatibilidad** de desplazamientos en un sistema ensamblado.',
            en: 'You can verify the **load balance** (reactions = applied loads) and the **compatibility** of displacements in an assembled system.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'Numeración de nodos y conectividad', en: 'Node numbering and connectivity' },
            { es: 'Ensamblaje de la matriz global', en: 'Assembling the global matrix' },
            { es: 'Condiciones de apoyo y reacciones', en: 'Support conditions and reactions' },
            { es: 'Reticulados planos y balance de cargas', en: 'Plane trusses and load balance' },
          ],
        },
      ],
    },
  ],
}
