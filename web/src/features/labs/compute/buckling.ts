/**
 * Euler column buckling with the Johnson parabola for the inelastic range.
 *
 *   P_cr = π²EI/(KL)²,  r = √(I/A),  λ = KL/r,  σ_cr = P_cr/A = π²E/λ².
 *   Transition slenderness (tangent point): λ_c = √(2π²E/σ_y), where σ_cr = σ_y/2.
 *   Johnson (λ < λ_c): σ_cr = σ_y − (σ_y λ/(2π))²/E.
 * Source of the Johnson form: J. B. Johnson (1890s), as given in Budynas &
 * Nisbett, *Shigley's Mechanical Engineering Design*, chapter on columns.
 */
import type { Localized } from '@/content/types'
import { type Issue, type Outcome, num, outcome, requirePositive } from './common'

export type SectionMode = 'direct' | 'rect' | 'circle'

export interface BucklingInput {
  L: number // mm
  E: number // MPa
  K: number // effective-length factor
  /** Yield strength, MPa. */
  sy: number
  section: SectionMode
  /** Direct mode: I (mm⁴) and A (mm²). */
  I?: number
  A?: number
  /** Rectangular: b × h (mm); buckling about the weak axis. */
  b?: number
  h?: number
  /** Solid circle: diameter (mm). */
  d?: number
}

export const END_CONDITIONS: { K: number; recommended: number; label: Localized }[] = [
  { K: 0.5, recommended: 0.65, label: { es: 'Empotrada–empotrada', en: 'Fixed–fixed' } },
  { K: 0.7, recommended: 0.8, label: { es: 'Empotrada–articulada', en: 'Fixed–pinned' } },
  { K: 1, recommended: 1.0, label: { es: 'Articulada–articulada', en: 'Pinned–pinned' } },
  { K: 2, recommended: 2.1, label: { es: 'Empotrada–libre (voladizo)', en: 'Fixed–free (cantilever)' } },
]

export interface BucklingResult {
  I: number
  A: number
  r: number
  lambda: number
  lambdaC: number
  Pcr: number // N, Euler
  sigmaCr: number // MPa, Euler
  /** Johnson critical stress/load, only meaningful when λ < λ_c. */
  sigmaJohnson: number
  PJohnson: number
  inelastic: boolean
  /** The governing estimate: Euler if λ ≥ λ_c, Johnson otherwise. */
  Pgov: number
  sigmaGov: number
  /** Load at which the mean stress reaches σ_y (squash load), N. */
  Py: number
}

export function sectionProps(inp: BucklingInput): { I: number; A: number } {
  if (inp.section === 'rect') {
    const b = inp.b ?? NaN
    const h = inp.h ?? NaN
    // Weak axis: the smaller dimension is the bending depth.
    const t = Math.min(b, h)
    const w = Math.max(b, h)
    return { I: (w * t ** 3) / 12, A: b * h }
  }
  if (inp.section === 'circle') {
    const d = inp.d ?? NaN
    return { I: (Math.PI * d ** 4) / 64, A: (Math.PI * d * d) / 4 }
  }
  return { I: inp.I ?? NaN, A: inp.A ?? NaN }
}

export function johnsonStress(lambda: number, E: number, sy: number): number {
  return sy - (sy * lambda / (2 * Math.PI)) ** 2 / E
}

export function buckling(inp: BucklingInput): Outcome<BucklingResult> {
  const issues: Issue[] = []
  requirePositive(issues, 'L', '$L$', inp.L)
  requirePositive(issues, 'E', '$E$', inp.E)
  requirePositive(issues, 'K', '$K$', inp.K)
  requirePositive(issues, 'sy', '$\\sigma_y$', inp.sy)
  if (inp.section === 'rect') {
    requirePositive(issues, 'b', '$b$', inp.b ?? NaN)
    requirePositive(issues, 'h', '$h$', inp.h ?? NaN)
  } else if (inp.section === 'circle') {
    requirePositive(issues, 'd', '$d$', inp.d ?? NaN)
  } else {
    requirePositive(issues, 'I', '$I$', inp.I ?? NaN)
    requirePositive(issues, 'A', '$A$', inp.A ?? NaN)
  }
  return outcome(issues, () => {
    const { E, L, K, sy } = inp
    const { I, A } = sectionProps(inp)
    const r = Math.sqrt(I / A)
    const lambda = (K * L) / r
    const Pcr = (Math.PI ** 2 * E * I) / (K * L) ** 2
    const sigmaCr = Pcr / A
    const lambdaC = Math.sqrt((2 * Math.PI ** 2 * E) / sy)
    const inelastic = lambda < lambdaC
    const sigmaJohnson = johnsonStress(lambda, E, sy)
    const PJohnson = sigmaJohnson * A
    if (inp.K < 0.5 || inp.K > 2.1) {
      issues.push({
        level: 'warning',
        code: 'unusual-K',
        field: 'K',
        text: {
          es: `$K = ${num(inp.K)}$ está fuera de los casos clásicos (0.5 a 2). Revisa las condiciones de extremo: un $K$ menor que 0.5 supone apoyos más rígidos que un empotramiento perfecto.`,
          en: `$K = ${num(inp.K)}$ is outside the classic cases (0.5 to 2). Check the end conditions: $K$ below 0.5 implies supports stiffer than a perfect clamp.`,
        },
      })
    }
    if (inelastic) {
      issues.push({
        level: 'warning',
        code: 'inelastic',
        text: {
          es: `$\\lambda = ${num(lambda)} < \\lambda_c = ${num(lambdaC)}$: la columna es intermedia. Euler supone material elástico hasta el pandeo, pero aquí $\\sigma_{cr}$ de Euler (${num(sigmaCr)} MPa) supera $\\sigma_y/2$ y el pandeo sería inelástico. Usa la parábola de Johnson: $\\sigma_{cr} \\approx ${num(sigmaJohnson)}$ MPa.`,
          en: `$\\lambda = ${num(lambda)} < \\lambda_c = ${num(lambdaC)}$: this is an intermediate column. Euler assumes the material stays elastic until buckling, but here Euler's $\\sigma_{cr}$ (${num(sigmaCr)} MPa) exceeds $\\sigma_y/2$ and buckling would be inelastic. Use the Johnson parabola: $\\sigma_{cr} \\approx ${num(sigmaJohnson)}$ MPa.`,
        },
      })
    }
    if (lambda < 20) {
      issues.push({
        level: 'info',
        code: 'short-column',
        text: {
          es: `Con $\\lambda = ${num(lambda)}$ la pieza es un poste corto: lo que manda es la compresión directa (aplastamiento/fluencia), no el pandeo.`,
          en: `At $\\lambda = ${num(lambda)}$ this is a short post: direct compression (crushing/yield) governs, not buckling.`,
        },
      })
    }
    return {
      I,
      A,
      r,
      lambda,
      lambdaC,
      Pcr,
      sigmaCr,
      sigmaJohnson,
      PJohnson,
      inelastic,
      Pgov: inelastic ? PJohnson : Pcr,
      sigmaGov: inelastic ? sigmaJohnson : sigmaCr,
      Py: sy * A,
    }
  })
}
