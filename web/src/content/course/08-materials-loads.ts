import type { Module, VideoRef } from '../types'

/**
 * Course module 8 — Materials and loads.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: '8HeA8G-GjOQ',
  title: 'Como simular las cargas que puede soportar una pieza en SolidWorks | INNOVATECH',
  channel: 'INNOVATECH',
  lang: 'es',
  summary: {
    es: 'Observa cómo se asigna el material y cómo se aplican las cargas. Para cada decisión, pregúntate: ¿la carga real está concentrada o distribuida?, ¿el apoyo real es tan rígido como el modelado?, ¿las unidades del material son las correctas?',
    en: 'Watch how the material is assigned and how loads are applied. For each decision, ask: is the real load concentrated or distributed? Is the real support as stiff as the modelled one? Are the material’s units right?',
  },
}

export const materialsLoads: Module = {
  id: 'materials-loads',
  track: 'course',
  number: 8,
  title: { es: 'Materiales y cargas', en: 'Materials and loads' },
  summary: {
    es: 'Elasticidad, isotropía y anisotropía; cargas puntuales, distribuidas y de presión; apoyos reales y sensibilidad del resultado a cada decisión.',
    en: 'Elasticity, isotropy and anisotropy; point, distributed and pressure loads; real supports and how sensitive the result is to each decision.',
  },
  icon: 'load',
  competencies: ['C2', 'C4', 'C5'],
  criterion: {
    es: '**Comparas dos idealizaciones** de material, carga o apoyo y explicas por qué sus resultados difieren.',
    en: 'You can **compare two idealizations** of material, load or support and explain why their results differ.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Elasticidad, isotropía y anisotropía; cargas puntuales, distribuidas y de presión; apoyos reales y sensibilidad del resultado a cada decisión.',
        en: 'Elasticity, isotropy and anisotropy; point, distributed and pressure loads; real supports and how sensitive the result is to each decision.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Elasticidad, isotropía y anisotropía; cargas puntuales, distribuidas y de presión; apoyos reales y sensibilidad del resultado a cada decisión.',
            en: 'Elasticity, isotropy and anisotropy; point, distributed and pressure loads; real supports and how sensitive the result is to each decision.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Comparas dos idealizaciones** de material, carga o apoyo y explicas por qué sus resultados difieren.',
            en: 'You can **compare two idealizations** of material, load or support and explain why their results differ.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'Propiedades elásticas: E, ν e isotropía', en: 'Elastic properties: E, ν and isotropy' },
            { es: 'Materiales anisótropos y ortótropos', en: 'Anisotropic and orthotropic materials' },
            { es: 'Cargas puntuales, distribuidas y de presión', en: 'Point, distributed and pressure loads' },
            { es: 'Apoyos reales y análisis de sensibilidad', en: 'Real supports and sensitivity analysis' },
          ],
        },
      ],
    },
  ],
}
