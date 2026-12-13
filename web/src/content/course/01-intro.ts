import type { Module, VideoRef } from '../types'

/**
 * Course module 1 — Introduction to the Finite Element Method.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'PgoWwp-NSIQ',
  title: 'El método de elementos finitos explicado FÁCIL con un ejemplo',
  channel: 'Ingenieria Avanzada Ecuador',
  lang: 'es',
  summary: {
    es: 'Mientras lo ves, identifica las tres ideas que recorren todo el curso: dividir un problema continuo en **elementos**, describirlo con valores en los **nodos** y resolver un sistema $[K]\\{u\\}=\\{F\\}$. Pregúntate en qué paso entra una aproximación.',
    en: 'As you watch, pick out the three ideas that run through the whole course: splitting a continuous problem into **elements**, describing it with values at the **nodes**, and solving a system $[K]\\{u\\}=\\{F\\}$. Ask yourself at which step an approximation creeps in.',
  },
}

export const intro: Module = {
  id: 'intro',
  track: 'course',
  number: 1,
  title: { es: 'Introducción al Método de Elementos Finitos', en: 'Introduction to the Finite Element Method' },
  summary: {
    es: 'Casos de ingeniería, el proceso CAE, qué aproxima el MEF y dónde deja de ser válido. Por qué resolver no equivale a validar.',
    en: 'Engineering cases, the CAE process, what FEM approximates and where it stops being valid. Why solving is not the same as validating.',
  },
  icon: 'foundations',
  competencies: ['C1'],
  criterion: {
    es: 'Explicas por qué **resolver no equivale a validar**: dos resultados visualmente plausibles pueden ser muy distintos, y solo la verificación dice cuál merece confianza.',
    en: 'You can explain why **solving is not validating**: two visually plausible results can differ widely, and only verification tells you which one deserves trust.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Casos de ingeniería, el proceso CAE, qué aproxima el MEF y dónde deja de ser válido. Por qué resolver no equivale a validar.',
        en: 'Engineering cases, the CAE process, what FEM approximates and where it stops being valid. Why solving is not the same as validating.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Casos de ingeniería, el proceso CAE, qué aproxima el MEF y dónde deja de ser válido. Por qué resolver no equivale a validar.',
            en: 'Engineering cases, the CAE process, what FEM approximates and where it stops being valid. Why solving is not the same as validating.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Explicas por qué **resolver no equivale a validar**: dos resultados visualmente plausibles pueden ser muy distintos, y solo la verificación dice cuál merece confianza.',
            en: 'You can explain why **solving is not validating**: two visually plausible results can differ widely, and only verification tells you which one deserves trust.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'Qué es la simulación y dónde se usa en ingeniería', en: 'What simulation is and where engineering uses it' },
            { es: 'El proceso CAE: pre-proceso, solución y post-proceso', en: 'The CAE process: pre-processing, solution and post-processing' },
            { es: 'Qué aproxima el MEF y cuáles son sus límites', en: 'What FEM approximates and where its limits are' },
            { es: 'Resolver no es validar: comparar dos resultados plausibles', en: 'Solving is not validating: comparing two plausible results' },
          ],
        },
      ],
    },
  ],
}
