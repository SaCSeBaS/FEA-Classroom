/** Axial bar: δ = FL/EA, ε = δ/L, σ = F/A, k = EA/L. Units N, mm, MPa. */
import { type Issue, type Outcome, num, outcome, requireFinite, requirePositive } from './common'

export interface AxialBarInput {
  /** Young's modulus, MPa (= N/mm²). */
  E: number
  /** Cross-section area, mm². */
  A: number
  /** Length, mm. */
  L: number
  /** Axial force, N (positive = tension). */
  F: number
}

export interface AxialBarResult {
  /** Elongation, mm. */
  delta: number
  /** Strain, dimensionless. */
  strain: number
  /** Normal stress, MPa. */
  stress: number
  /** Axial stiffness k = EA/L, N/mm. */
  k: number
  /** What δ would be if E were entered 1000 times too small (the GPa-in-an-MPa-field trap). */
  deltaIfGpaTypedAsMpa: number
}

export function axialBar(inp: AxialBarInput): Outcome<AxialBarResult> {
  const { E, A, L, F } = inp
  const issues: Issue[] = []
  requirePositive(issues, 'E', '$E$', E)
  requirePositive(issues, 'A', '$A$', A)
  requirePositive(issues, 'L', '$L$', L)
  requireFinite(issues, 'F', '$F$', F)

  return outcome(issues, () => {
    const k = (E * A) / L
    const delta = F / k
    const stress = F / A
    const strain = stress / E

    if (E < 1000) {
      issues.push({
        level: 'warning',
        code: 'E-suspiciously-low',
        field: 'E',
        text: {
          es: `$E = ${num(E)}$ MPa es propio de gomas o polímeros blandos, no de metales. Si pensabas en GPa, el acero es $200\\,\\text{GPa} = 200\\,000\\,\\text{MPa}$: con el número equivocado la barra resulta mil veces más flexible.`,
          en: `$E = ${num(E)}$ MPa is typical of rubbers or soft polymers, not metals. If you were thinking in GPa, steel is $200\\,\\text{GPa} = 200\\,000\\,\\text{MPa}$: with the wrong number the bar comes out a thousand times too flexible.`,
        },
      })
    }
    if (E > 1.2e6) {
      issues.push({
        level: 'warning',
        code: 'E-suspiciously-high',
        field: 'E',
        text: {
          es: `$E = ${num(E)}$ MPa supera al diamante (~1 200 GPa). Revisa las unidades: ¿lo escribiste en kPa o en Pa?`,
          en: `$E = ${num(E)}$ MPa exceeds diamond (~1,200 GPa). Check the units: did you type it in kPa or Pa?`,
        },
      })
    }
    if (Math.abs(strain) > 0.01) {
      issues.push({
        level: 'warning',
        code: 'large-strain',
        text: {
          es: `La deformación unitaria es ${num(strain * 100)} %. Por encima de ~1 % la hipótesis de pequeñas deformaciones deja de ser fiable y casi cualquier metal ya habría fluido: este cálculo lineal no lo representa.`,
          en: `The strain is ${num(strain * 100)} %. Above ~1 % the small-strain assumption is no longer reliable and almost any metal would already have yielded: this linear calculation does not capture that.`,
        },
      })
    } else if (Math.abs(strain) > 0.002) {
      issues.push({
        level: 'info',
        code: 'strain-near-yield',
        text: {
          es: `$\\varepsilon = ${num(strain)}$: en aceros estructurales la fluencia ocurre hacia $\\varepsilon_y \\approx 0.001$–$0.002$. Compara $\\sigma$ con el límite de fluencia de **tu** material antes de confiar en la respuesta lineal.`,
          en: `$\\varepsilon = ${num(strain)}$: structural steels yield around $\\varepsilon_y \\approx 0.001$–$0.002$. Compare $\\sigma$ with the yield strength of **your** material before trusting the linear answer.`,
        },
      })
    }
    if (F < 0) {
      issues.push({
        level: 'info',
        code: 'compression-buckling',
        text: {
          es: 'La fuerza es de compresión. Esta fórmula no ve el pandeo: si la barra es esbelta, revisa también la carga crítica en el laboratorio de pandeo de Euler.',
          en: 'The force is compressive. This formula cannot see buckling: if the bar is slender, also check the critical load in the Euler buckling lab.',
        },
      })
    }
    return { delta, strain, stress, k, deltaIfGpaTypedAsMpa: delta * 1000 }
  })
}
