import type { GlossaryEntry } from '../types'

/**
 * Glossary entries introduced by course modules 7–8 (idealization, materials-loads).
 * Reuse existing entries (see the other files in this folder) before adding new ones.
 */
export const courseDGlossary: GlossaryEntry[] = [
  {
    id: 'idealization',
    moduleId: 'idealization',
    term: { es: 'Idealización', en: 'Idealization' },
    definition: {
      es: 'Decisión de representar la pieza real con un modelo más simple: barra, viga, lámina, sólido, 2D, simetría, apoyos ideales. Toda idealización elimina algo que el modelo ya no puede ver; justificarla es decir qué y por qué no importa para tu pregunta.',
      en: 'The decision to represent the real part with a simpler model: bar, beam, shell, solid, 2D, symmetry, ideal supports. Every idealization removes something the model can no longer see; justifying it means saying what, and why it does not matter for your question.',
    },
    see: ['modelling-error', 'beam-element', 'shell-element'],
  },
  {
    id: 'symmetry-condition',
    moduleId: 'idealization',
    term: { es: 'Condición de simetría', en: 'Symmetry condition' },
    definition: {
      es: 'Restricción aplicada en un plano de simetría: desplazamiento normal al plano nulo (y, en láminas y vigas, giros fuera del plano nulos). Solo es válida si geometría, material, cargas y apoyos son simétricos a la vez; la fuerza aplicada al modelo recortado debe ser la fracción que le corresponde.',
      en: 'A restraint applied on a symmetry plane: zero displacement normal to the plane (and, on shells and beams, zero out-of-plane rotations). Only valid if geometry, material, loads and supports are all symmetric; the force applied to the cut model must be its share of the total.',
    },
    see: ['constraint', 'reaction-force'],
  },
  {
    id: 'orthotropic-material',
    moduleId: 'materials-loads',
    term: { es: 'Material ortótropo', en: 'Orthotropic material' },
    definition: {
      es: 'Material cuyas propiedades dependen de la dirección, con tres direcciones principales perpendiculares (madera, laminados de fibra, piezas impresas en 3D). Lo opuesto es un material **isótropo**, con las mismas propiedades en todas las direcciones (la mayoría de metales a escala de pieza), que queda definido con solo $E$ y $\\nu$.',
      en: 'A material whose properties depend on direction, with three perpendicular principal directions (wood, fibre laminates, 3D-printed parts). The opposite is an **isotropic** material, with the same properties in every direction (most metals at part scale), fully defined by just $E$ and $\\nu$.',
    },
    see: ['hookes-law', 'constitutive-matrix'],
  },
  {
    id: 'elastic-support',
    moduleId: 'materials-loads',
    term: { es: 'Apoyo elástico', en: 'Elastic support' },
    definition: {
      es: 'Apoyo modelado con una rigidez finita (un resorte, en N/mm o N·mm/rad) en lugar de un desplazamiento nulo. Representa uniones, pernos, gomas o el terreno, y da resultados entre los dos límites ideales: articulado (más flexible) y empotrado (más rígido).',
      en: 'A support modelled with a finite stiffness (a spring, in N/mm or N·mm/rad) instead of zero displacement. It represents joints, bolts, rubber mounts or soil, and gives results between the two ideal limits: pinned (more flexible) and fixed (stiffer).',
    },
    see: ['constraint', 'over-constraint'],
  },
  {
    id: 'load-resultant',
    moduleId: 'materials-loads',
    term: { es: 'Resultante de carga', en: 'Load resultant' },
    definition: {
      es: 'Fuerza (y momento) total equivalente a una carga distribuida: la integral de la presión sobre el área, o $w \\cdot L$ para una carga lineal uniforme. Comprobar que la suma de reacciones iguala la resultante es la primera verificación de cualquier modelo estático.',
      en: 'The total force (and moment) equivalent to a distributed load: the integral of the pressure over the area, or $w \\cdot L$ for a uniform line load. Checking that the reactions add up to the resultant is the first verification of any static model.',
    },
    see: ['reaction-force', 'bearing-load', 'remote-load'],
  },
]
