import type { Module, VideoRef } from '../types'

/**
 * Course module 2 — Fundamentals refresher.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'pMchggY_2o8',
  title: 'ESFUERZOS POR FLEXIÓN PURA + SIMULACIÓN EN SOLIDWORKS | Problema 4.11 BEER | Mecánica de Materiales',
  channel: 'IngStark',
  lang: 'es',
  summary: {
    es: 'El video resuelve un problema de flexión pura a mano y luego lo compara con una simulación. Fíjate en el orden: **primero el cálculo manual**, después el software. Anota qué magnitud se compara y con qué unidades.',
    en: 'The video solves a pure-bending problem by hand and then compares it with a simulation. Notice the order: **hand calculation first**, software second. Note which quantity is compared, and in what units.',
  },
}

export const review: Module = {
  id: 'review',
  track: 'course',
  number: 2,
  title: { es: 'Nivelación de conocimientos básicos', en: 'Fundamentals refresher' },
  summary: {
    es: 'Equilibrio, esfuerzo, deformación, elasticidad, unidades consistentes y matrices: lo que necesitas dominar sin software antes de simular.',
    en: 'Equilibrium, stress, strain, elasticity, consistent units and matrices: what you need to master without software before you simulate.',
  },
  icon: 'mechanics',
  competencies: ['C1'],
  criterion: {
    es: 'Resuelves **controles básicos sin software**: tracción, flexión, equilibrio de reacciones y un sistema de unidades consistente.',
    en: 'You can solve **basic checks without software**: tension, bending, reaction equilibrium and a consistent unit system.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Equilibrio, esfuerzo, deformación, elasticidad, unidades consistentes y matrices: lo que necesitas dominar sin software antes de simular.',
        en: 'Equilibrium, stress, strain, elasticity, consistent units and matrices: what you need to master without software before you simulate.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Equilibrio, esfuerzo, deformación, elasticidad, unidades consistentes y matrices: lo que necesitas dominar sin software antes de simular.',
            en: 'Equilibrium, stress, strain, elasticity, consistent units and matrices: what you need to master without software before you simulate.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Resuelves **controles básicos sin software**: tracción, flexión, equilibrio de reacciones y un sistema de unidades consistente.',
            en: 'You can solve **basic checks without software**: tension, bending, reaction equilibrium and a consistent unit system.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'Equilibrio estático y diagramas de cuerpo libre', en: 'Static equilibrium and free-body diagrams' },
            { es: 'Esfuerzo, deformación y ley de Hooke', en: 'Stress, strain and Hooke’s law' },
            { es: 'Tracción y flexión: fórmulas de control', en: 'Tension and bending: hand-check formulas' },
            { es: 'Unidades consistentes (N–mm–MPa) y matrices', en: 'Consistent units (N–mm–MPa) and matrices' },
          ],
        },
      ],
    },
  ],
}
