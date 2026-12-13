/**
 * Finite-width plate with a central circular hole under remote tension.
 *
 * Heywood's fit (R. B. Heywood, *Designing by Photoelasticity*, Chapman & Hall,
 * 1952), based on the **net** section:
 *   σ_nom = F / ((W − d) t),   K_t = 2 + (1 − d/W)³,   σ_max = K_t σ_nom.
 *
 * Cross-check: Pilkey, *Formulas for Stress, Strain, and Structural Matrices*,
 * 2nd ed. (Wiley, 2005) gives the net-section polynomial
 *   K_t = 3.000 − 3.140(d/W) + 3.667(d/W)² − 1.527(d/W)³,  0 ≤ d/W ≤ 1.
 * The two agree within 2.5 % for 0 ≤ d/W ≤ 0.9 (checked in `check:labs`).
 *
 * Infinite-plate limit (Kirsch, 1898): K_t → 3 on the gross section as d/W → 0.
 */
import { type Issue, type Outcome, num, outcome, requirePositive } from './common'

export interface PlateHoleInput {
  W: number // mm, plate width
  d: number // mm, hole diameter
  t: number // mm, thickness
  F: number // N, axial tension
}

export interface PlateHoleResult {
  ratio: number // d/W
  netArea: number // mm²
  sigmaNet: number // MPa
  sigmaGross: number // MPa
  Kt: number // net-section, Heywood
  KtGross: number // = Kt / (1 − d/W)
  KtPilkey: number // cross-check
  sigmaMax: number // MPa
}

/** Upper end of the d/W range this lab treats as covered by the fit. */
export const PLATE_HOLE_MAX_RATIO = 0.9

export function heywoodKt(r: number): number {
  return 2 + (1 - r) ** 3
}

export function pilkeyKt(r: number): number {
  return 3 - 3.14 * r + 3.667 * r * r - 1.527 * r ** 3
}

export function plateHole(inp: PlateHoleInput): Outcome<PlateHoleResult> {
  const { W, d, t, F } = inp
  const issues: Issue[] = []
  const okW = requirePositive(issues, 'W', '$W$', W)
  const okd = requirePositive(issues, 'd', '$d$', d)
  requirePositive(issues, 't', '$t$', t)
  requirePositive(issues, 'F', '$F$', F)
  if (okW && okd && d >= W) {
    issues.push({
      level: 'error',
      code: 'hole-wider-than-plate',
      field: 'd',
      text: {
        es: `El agujero ($d = ${num(d)}$ mm) no cabe en la placa ($W = ${num(W)}$ mm): no queda sección neta.`,
        en: `The hole ($d = ${num(d)}$ mm) does not fit in the plate ($W = ${num(W)}$ mm): there is no net section left.`,
      },
    })
  }
  return outcome(issues, () => {
    const ratio = d / W
    const netArea = (W - d) * t
    const sigmaNet = F / netArea
    const sigmaGross = F / (W * t)
    const Kt = heywoodKt(ratio)
    const KtGross = Kt / (1 - ratio)
    if (ratio > PLATE_HOLE_MAX_RATIO) {
      issues.push({
        level: 'warning',
        code: 'ratio-out-of-range',
        field: 'd',
        text: {
          es: `$d/W = ${num(ratio)}$ está fuera del rango en que este laboratorio usa la fórmula ($d/W \\le ${PLATE_HOLE_MAX_RATIO}$). Con ligamentos tan delgados manda la fluencia de la sección neta, no el pico local; consulta las cartas de Peterson.`,
          en: `$d/W = ${num(ratio)}$ is outside the range in which this lab uses the formula ($d/W \\le ${PLATE_HOLE_MAX_RATIO}$). With ligaments this thin, net-section yielding governs rather than the local peak; consult Peterson's charts.`,
        },
      })
    } else if (ratio > 0.5) {
      issues.push({
        level: 'info',
        code: 'large-hole',
        field: 'd',
        text: {
          es: `Con $d/W = ${num(ratio)}$ el factor neto casi no cambia (tiende a 2), pero la tensión neta crece rápido porque queda poco material. Mira las dos cosas, no solo $K_t$.`,
          en: `At $d/W = ${num(ratio)}$ the net factor barely changes (it tends to 2), but the net stress rises fast because little material is left. Watch both, not just $K_t$.`,
        },
      })
    }
    if (t > d) {
      issues.push({
        level: 'info',
        code: 'thick-plate',
        field: 't',
        text: {
          es: `$t > d$: la placa ya no es delgada frente al agujero. $K_t$ viene de soluciones en tensión plana; en placas gruesas el pico varía a lo largo del espesor (efecto 3D) y suele ser algo mayor en el plano medio.`,
          en: `$t > d$: the plate is no longer thin compared with the hole. $K_t$ comes from plane-stress solutions; in thick plates the peak varies through the thickness (a 3D effect) and is usually somewhat higher at mid-plane.`,
        },
      })
    }
    return {
      ratio,
      netArea,
      sigmaNet,
      sigmaGross,
      Kt,
      KtGross,
      KtPilkey: pilkeyKt(ratio),
      sigmaMax: Kt * sigmaNet,
    }
  })
}
