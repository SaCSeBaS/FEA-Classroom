import type { Module, VideoRef } from '../types'

/**
 * Course module 4 — One-dimensional (1D) bar analysis.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'OqKnsJwuek4',
  title: 'Elemento de barra unidimensional - Método de rigidez',
  channel: 'marcelo pardo',
  lang: 'es',
  summary: {
    es: 'Sigue la construcción de la matriz $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ con $k=EA/L$. Antes de que el video llegue al resultado, intenta predecir el desplazamiento del extremo con $\\delta = FL/EA$ y compáralo.',
    en: 'Follow how the matrix $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ with $k=EA/L$ is built. Before the video reaches the result, try predicting the end displacement with $\\delta = FL/EA$ and compare.',
  },
}

export const bar1d: Module = {
  id: 'bar-1d',
  track: 'course',
  number: 4,
  title: { es: 'Análisis de barra unidimensional (1D)', en: 'One-dimensional (1D) bar analysis' },
  summary: {
    es: 'La rigidez axial EA/L, la matriz del elemento barra, desplazamientos, fuerzas y esfuerzos: el primer cálculo MEF completo, a mano y comprobado.',
    en: 'Axial stiffness EA/L, the bar element matrix, displacements, forces and stresses: the first complete FEM calculation, by hand and checked.',
  },
  icon: 'static',
  competencies: ['C1', 'C4'],
  criterion: {
    es: '**Ensamblas y resuelves correctamente una barra**: matriz de rigidez, desplazamientos nodales, reacciones y esfuerzos, con comprobación de equilibrio.',
    en: 'You can **assemble and solve a bar correctly**: stiffness matrix, nodal displacements, reactions and stresses, with an equilibrium check.',
  },
  video,
  lessons: [
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'La rigidez axial EA/L, la matriz del elemento barra, desplazamientos, fuerzas y esfuerzos: el primer cálculo MEF completo, a mano y comprobado.',
        en: 'Axial stiffness EA/L, the bar element matrix, displacements, forces and stresses: the first complete FEM calculation, by hand and checked.',
      },
      minutes: 10,
      objectives: [
        { es: 'Conocer los temas y el criterio de logro del módulo.', en: 'Know the module’s topics and its achievement criterion.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La rigidez axial EA/L, la matriz del elemento barra, desplazamientos, fuerzas y esfuerzos: el primer cálculo MEF completo, a mano y comprobado.',
            en: 'Axial stiffness EA/L, the bar element matrix, displacements, forces and stresses: the first complete FEM calculation, by hand and checked.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Ensamblas y resuelves correctamente una barra**: matriz de rigidez, desplazamientos nodales, reacciones y esfuerzos, con comprobación de equilibrio.',
            en: 'You can **assemble and solve a bar correctly**: stiffness matrix, nodal displacements, reactions and stresses, with an equilibrium check.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: 'La rigidez axial k = EA/L', en: 'Axial stiffness k = EA/L' },
            { es: 'La matriz de rigidez del elemento barra', en: 'The bar element stiffness matrix' },
            { es: 'Desplazamientos, reacciones y esfuerzos', en: 'Displacements, reactions and stresses' },
            { es: 'Comprobación con el cálculo manual', en: 'Checking against the hand calculation' },
          ],
        },
      ],
    },
  ],
}
