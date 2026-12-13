/**
 * Lab metadata — pure data, no React, so search and the tutor can index it
 * without pulling in lab code. `registry.ts` adds the components.
 */
import type { LabId, Localized } from '@/content/types'

export type LabKind = 'analytical' | 'fem'

export interface LabMeta {
  id: LabId
  title: Localized
  summary: Localized
  /** Analytical calculator vs. a real (small) finite element solve in the browser. */
  kind: LabKind
  /** Course-track module ids where the lab is relevant, in course order. */
  modules: string[]
  /** Reference-track module ids for going deeper. */
  reference: string[]
  /** Date the compute module was last verified against `npm run check:labs`. */
  verified: string
  /** Search keywords (both languages). */
  keywords: string[]
}

const VERIFIED = '2026-12-13'

export const labMeta: LabMeta[] = [
  {
    id: 'axial-bar',
    title: { es: 'Barra axial', en: 'Axial bar' },
    summary: {
      es: 'Alargamiento, deformación unitaria, esfuerzo y rigidez $k = EA/L$ de una barra a tracción o compresión, con la trampa de unidades GPa/MPa.',
      en: 'Elongation, strain, stress and stiffness $k = EA/L$ of a bar in tension or compression, with the GPa/MPa unit trap.',
    },
    kind: 'analytical',
    modules: ['review', 'bar-1d', 'materials-loads'],
    reference: ['mechanics', 'elements'],
    verified: VERIFIED,
    keywords: ['barra', 'bar', 'axial', 'rigidez', 'stiffness', 'unidades', 'units', 'GPa', 'MPa', 'Hooke'],
  },
  {
    id: 'cantilever',
    title: { es: 'Viga en voladizo', en: 'Cantilever beam' },
    summary: {
      es: 'Flecha, esfuerzo nominal y reacciones de la viga de referencia del curso (0.800 mm), con avisos de deflexión grande y de deformación por cortante.',
      en: "Deflection, nominal stress and reactions of the course's reference beam (0.800 mm), with warnings for large deflection and shear deformation.",
    },
    kind: 'analytical',
    modules: ['review', 'first-simulation', 'idealization'],
    reference: ['mechanics', 'statics', 'validation'],
    verified: VERIFIED,
    keywords: ['viga', 'beam', 'voladizo', 'cantilever', 'flecha', 'deflection', 'Euler-Bernoulli', 'inercia', 'inertia'],
  },
  {
    id: 'spring-system',
    title: { es: 'Sistema de resortes', en: 'Spring system' },
    summary: {
      es: 'Ensambla la matriz de rigidez global de hasta cinco resortes en serie, viendo qué aporta cada elemento, y resuelve desplazamientos y reacción.',
      en: 'Assemble the global stiffness matrix of up to five springs in series, seeing what each element contributes, then solve displacements and the reaction.',
    },
    kind: 'fem',
    modules: ['intro', 'bar-1d', 'assembly'],
    reference: ['formulation', 'elements'],
    verified: VERIFIED,
    keywords: ['resorte', 'spring', 'ensamblaje', 'assembly', 'matriz', 'matrix', 'rigidez', 'stiffness', 'serie', 'series'],
  },
  {
    id: 'truss-2d',
    title: { es: 'Armadura 2D', en: '2D truss' },
    summary: {
      es: 'Rigidez directa en tres armaduras: fuerzas en barras (tracción o compresión), reacciones, equilibrio, deformada y detección de mecanismos.',
      en: 'Direct stiffness on three trusses: member forces (tension or compression), reactions, equilibrium, deformed shape and mechanism detection.',
    },
    kind: 'fem',
    modules: ['assembly', 'idealization'],
    reference: ['elements', 'statics'],
    verified: VERIFIED,
    keywords: ['armadura', 'reticulado', 'truss', 'barras', 'members', 'reacciones', 'reactions', 'mecanismo', 'mechanism', 'nudos', 'joints'],
  },
  {
    id: 'mesh-convergence',
    title: { es: 'Convergencia de malla', en: 'Mesh convergence' },
    summary: {
      es: 'Refina una barra cónica con elementos lineales o cuadráticos y compara con la solución exacta: el desplazamiento converge más rápido que el esfuerzo.',
      en: 'Refine a tapered bar with linear or quadratic elements and compare with the exact solution: displacement converges faster than stress.',
    },
    kind: 'fem',
    modules: ['discretization', 'bar-1d'],
    reference: ['meshing', 'validation'],
    verified: VERIFIED,
    keywords: ['convergencia', 'convergence', 'malla', 'mesh', 'refinamiento', 'refinement', 'error', 'orden', 'order', 'grados de libertad', 'DOF'],
  },
  {
    id: 'plate-hole',
    title: { es: 'Placa con agujero', en: 'Plate with a hole' },
    summary: {
      es: 'Factor de concentración $K_t$ (Heywood) y esfuerzo máximo en una placa de ancho finito con agujero central; concentración frente a singularidad.',
      en: 'Stress concentration factor $K_t$ (Heywood) and peak stress in a finite-width plate with a central hole; concentration versus singularity.',
    },
    kind: 'analytical',
    modules: ['discretization', 'first-simulation', 'materials-loads'],
    reference: ['meshing', 'fatigue', 'validation'],
    verified: VERIFIED,
    keywords: ['placa', 'plate', 'agujero', 'hole', 'concentración', 'concentration', 'Kt', 'singularidad', 'singularity', 'Heywood'],
  },
  {
    id: 'boundary-conditions',
    title: { es: 'Condiciones de contorno', en: 'Boundary conditions' },
    summary: {
      es: 'Elige los apoyos de una viga y mira el rango de $K$, los modos de cuerpo rígido, la hiperestaticidad, la flecha y las reacciones.',
      en: 'Choose the supports of a beam and see the rank of $K$, the rigid-body modes, the static indeterminacy, the deflection and the reactions.',
    },
    kind: 'fem',
    modules: ['assembly', 'first-simulation', 'idealization'],
    reference: ['statics', 'validation'],
    verified: VERIFIED,
    keywords: ['apoyos', 'supports', 'restricciones', 'fixtures', 'cuerpo rígido', 'rigid body', 'singular', 'hiperestático', 'indeterminate', 'empotramiento'],
  },
  {
    id: 'euler-buckling',
    title: { es: 'Pandeo de Euler', en: 'Euler buckling' },
    summary: {
      es: 'Carga crítica $P_{cr} = \\pi^2EI/(KL)^2$, esbeltez y condiciones de extremo, con la parábola de Johnson cuando el pandeo es inelástico.',
      en: 'Critical load $P_{cr} = \\pi^2EI/(KL)^2$, slenderness and end conditions, with the Johnson parabola when buckling is inelastic.',
    },
    kind: 'analytical',
    modules: ['review', 'materials-loads'],
    reference: ['buckling'],
    verified: VERIFIED,
    keywords: ['pandeo', 'buckling', 'columna', 'column', 'Euler', 'Johnson', 'esbeltez', 'slenderness', 'longitud efectiva', 'effective length'],
  },
  {
    id: 'thermal-1d',
    title: { es: 'Térmico y criterios de falla', en: 'Thermal and failure criteria' },
    summary: {
      es: 'Conducción en una pared de 1 a 3 capas, esfuerzo térmico en una barra restringida y comparación de von Mises, Tresca y esfuerzo normal máximo.',
      en: 'Conduction through a 1–3 layer wall, thermal stress in a restrained bar, and a comparison of von Mises, Tresca and maximum normal stress.',
    },
    kind: 'analytical',
    modules: ['materials-loads'],
    reference: ['thermal', 'mechanics', 'fatigue'],
    verified: VERIFIED,
    keywords: ['térmico', 'thermal', 'conducción', 'conduction', 'pared', 'wall', 'von Mises', 'Tresca', 'falla', 'failure', 'criterio', 'criterion'],
  },
]

export function getLabMeta(id: string | undefined): LabMeta | undefined {
  return labMeta.find((l) => l.id === id)
}

export function labHref(id: string, params?: Record<string, number | string>): string {
  const q = params
    ? Object.entries(params)
        .filter(([, v]) => v !== '' && v !== undefined && !(typeof v === 'number' && !Number.isFinite(v)))
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join('&')
    : ''
  return `/labs/${id}${q ? `?${q}` : ''}`
}
