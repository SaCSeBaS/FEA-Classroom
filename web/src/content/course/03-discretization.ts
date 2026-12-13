import type { Module, VideoRef } from '../types'

/**
 * Course module 3 — Discretization and meshing.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'nGMTSc0wMb8',
  title: 'Discretización utilizando el Método de Elemento Finito',
  channel: 'Romer Daniel Oyola Guzmán',
  lang: 'es',
  summary: {
    es: 'Observa cómo se reemplaza un dominio continuo por un número finito de **nodos** y **elementos**. Cuenta los grados de libertad del ejemplo y piensa qué pasaría con la precisión y el costo si duplicaras el número de elementos.',
    en: 'Watch how a continuous domain is replaced by a finite number of **nodes** and **elements**. Count the degrees of freedom in the example and think about what would happen to accuracy and cost if you doubled the number of elements.',
  },
}

export const discretization: Module = {
  id: 'discretization',
  track: 'course',
  number: 3,
  title: { es: 'Discretización y mallado', en: 'Discretization and meshing' },
  summary: {
    es: 'Nodos, elementos, grados de libertad, interpolación y malla: cómo un problema continuo se convierte en un sistema finito de ecuaciones.',
    en: 'Nodes, elements, degrees of freedom, interpolation and mesh: how a continuous problem becomes a finite system of equations.',
  },
  icon: 'mesh',
  competencies: ['C1', 'C2'],
  criterion: {
    es: 'Identificas las **variables nodales** y la **conectividad** de un modelo: qué nodos tiene cada elemento y cuántos grados de libertad tiene el problema.',
    en: 'You can identify a model’s **nodal variables** and **connectivity**: which nodes each element has and how many degrees of freedom the problem has.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Nodos, elementos, grados de libertad, interpolación y malla: cómo un problema continuo se convierte en un sistema finito de ecuaciones.',
        en: 'Nodes, elements, degrees of freedom, interpolation and mesh: how a continuous problem becomes a finite system of equations.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Nodos, elementos, grados de libertad, interpolación y malla: cómo un problema continuo se convierte en un sistema finito de ecuaciones.',
            en: 'Nodes, elements, degrees of freedom, interpolation and mesh: how a continuous problem becomes a finite system of equations.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Identificas las **variables nodales** y la **conectividad** de un modelo: qué nodos tiene cada elemento y cuántos grados de libertad tiene el problema.',
            en: 'You can identify a model’s **nodal variables** and **connectivity**: which nodes each element has and how many degrees of freedom the problem has.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'Nodos, elementos y conectividad', en: 'Nodes, elements and connectivity' },
            { es: 'Grados de libertad', en: 'Degrees of freedom' },
            { es: 'Interpolación dentro del elemento', en: 'Interpolation inside the element' },
            { es: 'La malla: tamaño, forma y costo', en: 'The mesh: size, shape and cost' },
          ],
        },
      ],
    },
  ],
}
