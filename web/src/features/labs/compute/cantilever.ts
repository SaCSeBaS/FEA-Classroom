/**
 * End-loaded cantilever, Euler–Bernoulli theory, rectangular section b × h.
 * I = bh³/12, δ = FL³/(3EI), σ_nom = M c / I at the root, v(x) = F x²(3L − x)/(6EI).
 */
import { type Issue, type Outcome, num, outcome, requireFinite, requirePositive } from './common'

export interface CantileverInput {
  F: number // N, transverse tip load
  L: number // mm
  b: number // mm, width
  h: number // mm, depth (in the bending plane)
  E: number // MPa
}

export interface CantileverResult {
  I: number // mm⁴
  delta: number // mm, tip deflection
  slope: number // rad, tip rotation FL²/2EI
  stress: number // MPa, nominal bending stress at the root fibre
  M: number // N·mm, root reaction moment
  R: number // N, root reaction force
  /** δ/L — the small-deflection check. */
  deltaOverL: number
  /** L/h — the slenderness check for shear deformation. */
  LoverH: number
  /** Estimated shear deflection / bending deflection (Timoshenko, ν = 0.3, κ = 5/6). */
  shearRatio: number
  /** Deflection curve, n+1 samples of [x mm, v mm]. */
  curve: [number, number][]
}

/** Poisson's ratio assumed for the shear-deformation estimate. */
export const CANTILEVER_NU = 0.3
/** Shear correction factor of a rectangular section. */
export const KAPPA_RECT = 5 / 6

export function cantileverDeflection(F: number, L: number, E: number, I: number, x: number): number {
  return (F * x * x * (3 * L - x)) / (6 * E * I)
}

export function cantilever(inp: CantileverInput, samples = 40): Outcome<CantileverResult> {
  const { F, L, b, h, E } = inp
  const issues: Issue[] = []
  requireFinite(issues, 'F', '$F$', F)
  requirePositive(issues, 'L', '$L$', L)
  requirePositive(issues, 'b', '$b$', b)
  requirePositive(issues, 'h', '$h$', h)
  requirePositive(issues, 'E', '$E$', E)

  return outcome(issues, () => {
    const I = (b * h ** 3) / 12
    const delta = (F * L ** 3) / (3 * E * I)
    const slope = (F * L ** 2) / (2 * E * I)
    const M = F * L
    const stress = (M * (h / 2)) / I
    const deltaOverL = Math.abs(delta) / L
    const LoverH = L / h
    const G = E / (2 * (1 + CANTILEVER_NU))
    // δ_shear = FL/(κGA); ratio to δ_bending = 3EI/(κ G A L²)
    const shearRatio = (3 * E * I) / (KAPPA_RECT * G * b * h * L * L)
    const curve: [number, number][] = []
    for (let i = 0; i <= samples; i++) {
      const x = (L * i) / samples
      curve.push([x, cantileverDeflection(F, L, E, I, x)])
    }

    if (deltaOverL > 0.1) {
      issues.push({
        level: 'warning',
        code: 'large-deflection',
        text: {
          es: `$\\delta/L = ${num(deltaOverL)}$: la deflexión ya no es pequeña frente a la luz. La teoría lineal de vigas (pequeñas deflexiones) es dudosa aquí; haría falta un análisis no lineal geométrico.`,
          en: `$\\delta/L = ${num(deltaOverL)}$: the deflection is no longer small compared with the span. Linear (small-deflection) beam theory is doubtful here; a geometrically nonlinear analysis would be needed.`,
        },
      })
    } else if (deltaOverL > 0.05) {
      issues.push({
        level: 'info',
        code: 'deflection-approaching-limit',
        text: {
          es: `$\\delta/L = ${num(deltaOverL)}$: te acercas al límite donde la hipótesis de pequeñas deflexiones empieza a fallar (del orden de $0.1$).`,
          en: `$\\delta/L = ${num(deltaOverL)}$: you are approaching the point where the small-deflection assumption starts to fail (around $0.1$).`,
        },
      })
    }
    if (LoverH < 10) {
      issues.push({
        level: 'warning',
        code: 'shear-deformation',
        field: 'h',
        text: {
          es: `$L/h = ${num(LoverH)}$ es una viga corta: la deformación por cortante, que Euler–Bernoulli ignora, añade aproximadamente un ${num(shearRatio * 100, 2)} % a la flecha (estimación de Timoshenko). Un modelo sólido 3D lo incluirá y dará algo más que la fórmula de viga.`,
          en: `$L/h = ${num(LoverH)}$ is a short beam: shear deformation, which Euler–Bernoulli ignores, adds roughly ${num(shearRatio * 100, 2)} % to the deflection (Timoshenko estimate). A 3D solid model will include it and give a bit more than the beam formula.`,
        },
      })
    }
    if (b > 5 * h) {
      issues.push({
        level: 'info',
        code: 'plate-like',
        field: 'b',
        text: {
          es: `$b/h = ${num(b / h)}$: la sección es más bien una placa. La teoría de vigas supone que el ancho no restringe la flexión; con $b \\gg h$ la rigidez real se acerca a la de placa, $E/(1-\\nu^2)$.`,
          en: `$b/h = ${num(b / h)}$: the section is more like a plate. Beam theory assumes the width does not restrain bending; with $b \\gg h$ the real stiffness approaches the plate value, $E/(1-\\nu^2)$.`,
        },
      })
    }
    return { I, delta, slope, stress, M, R: F, deltaOverL, LoverH, shearRatio, curve }
  })
}
