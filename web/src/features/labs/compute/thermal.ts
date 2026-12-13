/**
 * Thermal lab: (1) steady conduction through a layered plane wall with optional
 * convection, (2) thermal stress in a fully restrained bar, (3) failure
 * criteria for a plane stress state.
 *
 * Wall (per unit area): R = 1/h_i + Σ t_j/k_j + 1/h_o,  q = (T_i − T_o)/R.
 * Restrained bar: σ = −E α ΔT (compression when heated).
 * Criteria (plane stress, σ₃ = 0): von Mises, Tresca, maximum normal stress.
 */
import type { Localized } from '@/content/types'
import { type Issue, type Outcome, num, outcome, requireFinite, requirePositive } from './common'

// ---------------------------------------------------------------------------
// 1. Layered wall
// ---------------------------------------------------------------------------

export interface WallLayer {
  /** Thermal conductivity, W/(m·K). */
  k: number
  /** Thickness, mm. */
  t: number
}

export interface WallInput {
  layers: WallLayer[]
  /** Fluid (or surface) temperatures, °C. */
  Ti: number
  To: number
  /** Convection coefficients, W/(m²·K); `null` = no film (surface held at T). */
  hi: number | null
  ho: number | null
}

export interface WallResult {
  /** Resistances per unit area, m²·K/W: [inner film?, layers…, outer film?]. */
  Rlayers: number[]
  Rin: number
  Rout: number
  Rtotal: number
  /** Heat flux, W/m² (+ from inside to outside). */
  q: number
  /** Surface and interface temperatures from inside to outside, °C (length = layers + 1). */
  interfaces: number[]
  /** Temperature profile through the solid, [x mm, T °C]. */
  profile: [number, number][]
  /** Fraction of the total temperature drop taken by each layer. */
  dropShare: number[]
}

export function wall(inp: WallInput): Outcome<WallResult> {
  const issues: Issue[] = []
  if (inp.layers.length < 1 || inp.layers.length > 3) {
    issues.push({
      level: 'error',
      code: 'bad-layer-count',
      text: { es: 'Usa entre 1 y 3 capas.', en: 'Use between 1 and 3 layers.' },
    })
  }
  inp.layers.forEach((l, i) => {
    requirePositive(issues, `k${i + 1}`, `$k_${i + 1}$`, l.k)
    requirePositive(issues, `t${i + 1}`, `$t_${i + 1}$`, l.t)
  })
  requireFinite(issues, 'Ti', '$T_i$', inp.Ti)
  requireFinite(issues, 'To', '$T_o$', inp.To)
  if (inp.hi !== null) requirePositive(issues, 'hi', '$h_i$', inp.hi)
  if (inp.ho !== null) requirePositive(issues, 'ho', '$h_o$', inp.ho)
  if (Number.isFinite(inp.Ti) && inp.Ti < -273.15) {
    issues.push({ level: 'error', code: 'below-absolute-zero', field: 'Ti', text: { es: 'Temperatura por debajo del cero absoluto.', en: 'Temperature below absolute zero.' } })
  }
  if (Number.isFinite(inp.To) && inp.To < -273.15) {
    issues.push({ level: 'error', code: 'below-absolute-zero', field: 'To', text: { es: 'Temperatura por debajo del cero absoluto.', en: 'Temperature below absolute zero.' } })
  }
  return outcome(issues, () => {
    const Rlayers = inp.layers.map((l) => l.t / 1000 / l.k)
    const Rin = inp.hi === null ? 0 : 1 / inp.hi
    const Rout = inp.ho === null ? 0 : 1 / inp.ho
    const Rtotal = Rin + Rout + Rlayers.reduce((s, r) => s + r, 0)
    const q = (inp.Ti - inp.To) / Rtotal
    const interfaces = [inp.Ti - q * Rin]
    for (const R of Rlayers) interfaces.push(interfaces[interfaces.length - 1] - q * R)
    const profile: [number, number][] = []
    let x = 0
    profile.push([0, interfaces[0]])
    inp.layers.forEach((l, i) => {
      x += l.t
      profile.push([x, interfaces[i + 1]])
    })
    const dT = inp.Ti - inp.To
    const dropShare = Rlayers.map((R) => (dT === 0 ? 0 : (q * R) / dT))
    if (dT === 0) {
      issues.push({
        level: 'info',
        code: 'no-gradient',
        text: { es: 'Sin diferencia de temperatura no hay flujo de calor.', en: 'With no temperature difference there is no heat flow.' },
      })
    }
    return { Rlayers, Rin, Rout, Rtotal, q, interfaces, profile, dropShare }
  })
}

// ---------------------------------------------------------------------------
// 2. Fully restrained bar
// ---------------------------------------------------------------------------

export interface RestrainedBarInput {
  E: number // MPa
  /** Coefficient of thermal expansion, 1/K (enter e.g. 12e-6). */
  alpha: number
  /** Temperature change, K (°C difference). */
  dT: number
  L: number // mm
  /** Yield strength for comparison, MPa. */
  sy: number
}

export interface RestrainedBarResult {
  /** Free thermal strain α ΔT. */
  strain: number
  /** Free expansion the walls prevent, mm. */
  freeExpansion: number
  /** Stress, MPa (− compression). */
  stress: number
  /** |σ| / σ_y. */
  ratio: number
}

export function restrainedBar(inp: RestrainedBarInput): Outcome<RestrainedBarResult> {
  const issues: Issue[] = []
  requirePositive(issues, 'E', '$E$', inp.E)
  requirePositive(issues, 'alpha', '$\\alpha$', inp.alpha)
  requireFinite(issues, 'dT', '$\\Delta T$', inp.dT)
  requirePositive(issues, 'L', '$L$', inp.L)
  requirePositive(issues, 'sy', '$\\sigma_y$', inp.sy)
  return outcome(issues, () => {
    const strain = inp.alpha * inp.dT
    const stress = -inp.E * strain
    const ratio = Math.abs(stress) / inp.sy
    if (inp.alpha > 1e-3) {
      issues.push({
        level: 'warning',
        code: 'alpha-units',
        field: 'alpha',
        text: {
          es: `$\\alpha = ${num(inp.alpha)}$ 1/K es enorme: los metales están entre $10^{-5}$ y $2.5\\times10^{-5}$ 1/K. ¿Escribiste "12" en vez de "12e-6"?`,
          en: `$\\alpha = ${num(inp.alpha)}$ 1/K is huge: metals lie between $10^{-5}$ and $2.5\\times10^{-5}$ 1/K. Did you type "12" instead of "12e-6"?`,
        },
      })
    }
    if (ratio > 1) {
      issues.push({
        level: 'warning',
        code: 'beyond-yield',
        text: {
          es: `$|\\sigma|$ supera $\\sigma_y$ (${num(ratio)} veces). Más allá de la fluencia la fórmula elástica ya no describe el material: el valor real quedaría limitado por la plasticidad.`,
          en: `$|\\sigma|$ exceeds $\\sigma_y$ (${num(ratio)} times). Beyond yield the elastic formula no longer describes the material: the real value would be capped by plasticity.`,
        },
      })
    }
    if (stress < 0) {
      issues.push({
        level: 'info',
        code: 'thermal-buckling',
        text: {
          es: 'Calentar una barra restringida la comprime: si es esbelta, puede pandear antes de fluir. Compáralo con el laboratorio de pandeo de Euler.',
          en: 'Heating a restrained bar puts it in compression: if it is slender it may buckle before it yields. Compare with the Euler buckling lab.',
        },
      })
    }
    return { strain, freeExpansion: strain * inp.L, stress, ratio }
  })
}

// ---------------------------------------------------------------------------
// 3. Failure criteria
// ---------------------------------------------------------------------------

export type MaterialKind = 'ductile' | 'brittle'
export type CriterionId = 'vonMises' | 'tresca' | 'maxNormal'

export interface FailureInput {
  sx: number // MPa
  sy: number // MPa
  txy: number // MPa
  material: MaterialKind
  /** Ductile: yield strength, MPa. */
  Sy: number
  /** Brittle: ultimate tensile and compressive strengths, MPa (both positive). */
  Sut: number
  Suc: number
}

export interface CriterionResult {
  id: CriterionId
  /** Equivalent stress compared with the strength, MPa. */
  equivalent: number
  /** Strength it is compared against, MPa. */
  strength: number
  /** n = strength / equivalent (Infinity when unloaded). */
  factor: number
  /** n − 1: how far the stress state is from the criterion's limit, as a fraction. */
  margin: number
  /** Whether the criterion is the usual choice for the selected material. */
  suited: boolean
}

export interface FailureResult {
  s1: number
  s2: number
  s3: number
  tauMax: number
  criteria: CriterionResult[]
}

export const CRITERION_NAME: Record<CriterionId, Localized> = {
  vonMises: { es: 'Von Mises (energía de distorsión)', en: 'Von Mises (distortion energy)' },
  tresca: { es: 'Tresca (cortante máximo)', en: 'Tresca (maximum shear)' },
  maxNormal: { es: 'Esfuerzo normal máximo (Rankine)', en: 'Maximum normal stress (Rankine)' },
}

export function failure(inp: FailureInput): Outcome<FailureResult> {
  const issues: Issue[] = []
  requireFinite(issues, 'sx', '$\\sigma_x$', inp.sx)
  requireFinite(issues, 'sy', '$\\sigma_y$', inp.sy)
  requireFinite(issues, 'txy', '$\\tau_{xy}$', inp.txy)
  if (inp.material === 'ductile') {
    requirePositive(issues, 'Sy', '$S_y$', inp.Sy)
  } else {
    requirePositive(issues, 'Sut', '$S_{ut}$', inp.Sut)
    requirePositive(issues, 'Suc', '$S_{uc}$', inp.Suc)
  }
  return outcome(issues, () => {
    const { sx, sy, txy } = inp
    const c = (sx + sy) / 2
    const R = Math.hypot((sx - sy) / 2, txy)
    const p = [c + R, c - R, 0].sort((a, b) => b - a)
    const [s1, s2, s3] = p
    const vm = Math.sqrt(sx * sx - sx * sy + sy * sy + 3 * txy * txy)
    const tr = s1 - s3 // = 2 τ_max including σ₃ = 0
    const ductile = inp.material === 'ductile'
    const crit: CriterionResult[] = []
    const mk = (id: CriterionId, equivalent: number, strength: number, suited: boolean): CriterionResult => {
      const factor = equivalent === 0 ? Infinity : strength / equivalent
      return { id, equivalent, strength, factor, margin: factor - 1, suited }
    }
    if (ductile) {
      crit.push(mk('vonMises', vm, inp.Sy, true))
      crit.push(mk('tresca', tr, inp.Sy, true))
      crit.push(mk('maxNormal', Math.max(Math.abs(s1), Math.abs(s3)), inp.Sy, false))
    } else {
      // For a brittle material the strengths differ in tension and compression:
      // the governing ratio of the max-normal-stress criterion picks the worse side.
      const tension = Math.max(s1, 0) / inp.Sut
      const compression = Math.max(-s3, 0) / inp.Suc
      const governing = tension >= compression ? { eq: Math.max(s1, 0), S: inp.Sut } : { eq: -s3, S: inp.Suc }
      crit.push(mk('vonMises', vm, inp.Sut, false))
      crit.push(mk('tresca', tr, inp.Sut, false))
      crit.push(mk('maxNormal', governing.eq, governing.S, true))
      if (Number.isFinite(inp.Suc) && Number.isFinite(inp.Sut) && inp.Suc < inp.Sut) {
        issues.push({
          level: 'warning',
          code: 'brittle-strengths',
          field: 'Suc',
          text: {
            es: 'En materiales frágiles la resistencia a compresión suele ser varias veces mayor que la de tracción. Revisa los datos.',
            en: 'In brittle materials the compressive strength is usually several times the tensile strength. Check the data.',
          },
        })
      }
    }
    return { s1, s2, s3, tauMax: tr / 2, criteria: crit }
  })
}
