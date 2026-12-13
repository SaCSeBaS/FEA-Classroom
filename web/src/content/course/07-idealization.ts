import type { Module, VideoRef } from '../types'

/**
 * Course module 7 — Model idealization.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'rrBWvE_QnMA',
  title: 'Solidworks simulation | Linear static analysis of a shell model',
  channel: 'CAD & FEA Tutorials',
  lang: 'en',
  summary: {
    es: 'Video en inglés: activa los subtítulos si lo necesitas. Fíjate en **por qué** la pieza se modela como lámina en lugar de sólido, qué se gana (tamaño del modelo, precisión en flexión) y qué información hay que añadir (espesor, superficie media).',
    en: 'Notice **why** the part is modelled as a shell rather than a solid, what is gained (model size, bending accuracy), and what information has to be added (thickness, mid-surface).',
  },
}

export const idealization: Module = {
  id: 'idealization',
  track: 'course',
  number: 7,
  title: { es: 'Idealización de modelos', en: 'Model idealization' },
  summary: {
    es: 'Vigas, láminas y sólidos; tensión plana y deformación plana; simetría. Cómo elegir el modelo más simple que todavía responde la pregunta.',
    en: 'Beams, shells and solids; plane stress and plane strain; symmetry. How to choose the simplest model that still answers the question.',
  },
  icon: 'layers',
  competencies: ['C2', 'C5'],
  criterion: {
    es: '**Justificas el tipo de elemento** que eliges (viga, lámina o sólido) y explicas sus límites.',
    en: 'You can **justify the element type** you choose (beam, shell or solid) and explain its limits.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Vigas, láminas y sólidos; tensión plana y deformación plana; simetría. Cómo elegir el modelo más simple que todavía responde la pregunta.',
        en: 'Beams, shells and solids; plane stress and plane strain; symmetry. How to choose the simplest model that still answers the question.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Vigas, láminas y sólidos; tensión plana y deformación plana; simetría. Cómo elegir el modelo más simple que todavía responde la pregunta.',
            en: 'Beams, shells and solids; plane stress and plane strain; symmetry. How to choose the simplest model that still answers the question.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Justificas el tipo de elemento** que eliges (viga, lámina o sólido) y explicas sus límites.',
            en: 'You can **justify the element type** you choose (beam, shell or solid) and explain its limits.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'Viga, lámina o sólido: cuándo usar cada uno', en: 'Beam, shell or solid: when to use each' },
            { es: 'Tensión plana y deformación plana', en: 'Plane stress and plane strain' },
            { es: 'Simetría y simplificación de la geometría', en: 'Symmetry and geometry simplification' },
            { es: 'Límites de cada idealización', en: 'The limits of each idealization' },
          ],
        },
      ],
    },
  ],
}
