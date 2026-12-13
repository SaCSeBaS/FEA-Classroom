/**
 * Mesh convergence on a problem with a non-trivial exact solution.
 *
 * A tapered bar, fixed at x = 0, carries a uniform distributed axial load q
 * (like self-weight). The area falls linearly from A₀ at the root to A₁ at the
 * tip: A(x) = A₀(1 − c x/L), c = 1 − A₁/A₀.
 *
 * Exact solution: N(x) = q(L − x), σ(x) = N/A,
 *   u(L) = (qL²/EA₀)·[1/c + (1 − 1/c)(−ln(1 − c)/c)],  σ(0) = qL/A₀.
 *
 * With constant A, linear elements would give exact nodal displacements in 1D
 * (a well-known special case). The taper removes that coincidence, so the tip
 * displacement genuinely converges, which is what we want to show.
 *
 * Element stiffness integrals use 3-point Gauss quadrature, exact for the
 * linear A(x) with linear or quadratic elements. Loads are consistent.
 */
import { type Issue, type Outcome, outcome, requireInteger } from './common'
import { solve, zeros } from './linalg'

export const MESH_PROBLEM = {
  E: 200_000, // MPa
  L: 1000, // mm
  A0: 200, // mm², root
  A1: 100, // mm², tip
  q: 10, // N/mm
} as const

export type ElementOrder = 1 | 2

export const MESH_MAX_N = 64

export function meshArea(x: number, p = MESH_PROBLEM): number {
  const c = 1 - p.A1 / p.A0
  return p.A0 * (1 - (c * x) / p.L)
}

export function meshExact(p = MESH_PROBLEM) {
  const c = 1 - p.A1 / p.A0
  const factor = 1 / c + (1 - 1 / c) * (-Math.log(1 - c) / c)
  return {
    tipDisp: ((p.q * p.L * p.L) / (p.E * p.A0)) * factor,
    rootStress: (p.q * p.L) / p.A0,
    stress: (x: number) => (p.q * (p.L - x)) / meshArea(x, p),
    disp: (x: number) => {
      // u(x) = ∫₀ˣ q(L − s)/(E A₀ (1 − c s/L)) ds, closed form.
      const a = c / p.L
      const k = p.q / (p.E * p.A0)
      // (L − s)/(1 − a s) = 1/a + (L − 1/a)/(1 − a s)
      return k * (x / a + (p.L - 1 / a) * (-Math.log(1 - a * x) / a))
    },
  }
}

const GAUSS3: [number, number][] = [
  [-Math.sqrt(3 / 5), 5 / 9],
  [0, 8 / 9],
  [Math.sqrt(3 / 5), 5 / 9],
]

function shape(order: ElementOrder, xi: number): { N: number[]; dN: number[] } {
  if (order === 1) return { N: [(1 - xi) / 2, (1 + xi) / 2], dN: [-0.5, 0.5] }
  return {
    N: [(xi * (xi - 1)) / 2, 1 - xi * xi, (xi * (xi + 1)) / 2],
    dN: [xi - 0.5, -2 * xi, xi + 0.5],
  }
}

export interface MeshSolution {
  n: number
  order: ElementOrder
  /** Total nodal DOFs (one per node), and free DOFs after fixing the root. */
  dofs: number
  freeDofs: number
  /** Node positions and displacements. */
  x: number[]
  u: number[]
  tipDisp: number
  /** σ = E du/dx evaluated at x = 0 in the first element. */
  rootStress: number
  tipError: number // relative, ≥ 0
  rootStressError: number // relative, ≥ 0
  /** Stress samples along each element, for plotting: [x, σ]. */
  stressCurve: [number, number][][]
}

/** Solves the tapered bar with n elements of the given order. Assumes valid input. */
export function solveMesh(n: number, order: ElementOrder, p = MESH_PROBLEM): MeshSolution {
  const h = p.L / n
  const nn = order * n + 1
  const K = zeros(nn)
  const f = new Array<number>(nn).fill(0)
  const x = Array.from({ length: nn }, (_, i) => (i * h) / order)
  for (let e = 0; e < n; e++) {
    const x0 = e * h
    const dofs = Array.from({ length: order + 1 }, (_, i) => order * e + i)
    const J = h / 2
    for (const [xi, w] of GAUSS3) {
      const xg = x0 + ((xi + 1) / 2) * h
      const { N, dN } = shape(order, xi)
      const EA = p.E * meshArea(xg, p)
      for (let a = 0; a <= order; a++) {
        f[dofs[a]] += p.q * N[a] * w * J
        for (let b = 0; b <= order; b++) K[dofs[a]][dofs[b]] += (EA * dN[a] * dN[b] * w) / J
      }
    }
  }
  const Kr = K.slice(1).map((r) => r.slice(1))
  const sol = solve(Kr, f.slice(1))
  const u = [0, ...(sol.ok ? sol.x : new Array<number>(nn - 1).fill(NaN))]
  const stressAt = (e: number, xi: number) => {
    const { dN } = shape(order, xi)
    let s = 0
    for (let a = 0; a <= order; a++) s += dN[a] * u[order * e + a]
    return (p.E * s) / (h / 2)
  }
  const stressCurve: [number, number][][] = []
  for (let e = 0; e < n; e++) {
    const pts: [number, number][] = []
    const samples = order === 1 ? 1 : 4
    for (let i = 0; i <= samples; i++) {
      const xi = -1 + (2 * i) / samples
      pts.push([e * h + ((xi + 1) / 2) * h, stressAt(e, xi)])
    }
    stressCurve.push(pts)
  }
  const ex = meshExact(p)
  const tipDisp = u[nn - 1]
  const rootStress = stressAt(0, -1)
  return {
    n,
    order,
    dofs: nn,
    freeDofs: nn - 1,
    x,
    u,
    tipDisp,
    rootStress,
    tipError: Math.abs((tipDisp - ex.tipDisp) / ex.tipDisp),
    rootStressError: Math.abs((rootStress - ex.rootStress) / ex.rootStress),
    stressCurve,
  }
}

export interface MeshConvergenceResult {
  current: MeshSolution
  exact: { tipDisp: number; rootStress: number }
  /** The sweep n = 1, 2, 4, … 64 for the chosen order, plus the current n. */
  sweep: { n: number; dofs: number; tipDisp: number; rootStress: number; tipError: number; rootStressError: number }[]
  /** Observed orders of convergence from the last two sweep points (error ∝ hᵖ). */
  rateDisp: number
  rateStress: number
}

export function meshConvergence(inp: { n: number; order: number }): Outcome<MeshConvergenceResult> {
  const issues: Issue[] = []
  requireInteger(issues, 'n', '$n$', inp.n, 1, MESH_MAX_N)
  if (inp.order !== 1 && inp.order !== 2) {
    issues.push({
      level: 'error',
      code: 'bad-order',
      field: 'order',
      text: { es: 'El orden debe ser 1 (lineal) o 2 (cuadrático).', en: 'The order must be 1 (linear) or 2 (quadratic).' },
    })
  }
  return outcome(issues, () => {
    const order = inp.order as ElementOrder
    const current = solveMesh(inp.n, order)
    const ns = [1, 2, 4, 8, 16, 32, 64]
    const sweep = ns.map((n) => {
      const s = n === inp.n ? current : solveMesh(n, order)
      return { n, dofs: s.dofs, tipDisp: s.tipDisp, rootStress: s.rootStress, tipError: s.tipError, rootStressError: s.rootStressError }
    })
    const a = sweep[sweep.length - 2]
    const b = sweep[sweep.length - 1]
    const rate = (e1: number, e2: number) => Math.log(e1 / e2) / Math.log(b.n / a.n)
    const ex = meshExact()
    return {
      current,
      exact: { tipDisp: ex.tipDisp, rootStress: ex.rootStress },
      sweep,
      rateDisp: rate(a.tipError, b.tipError),
      rateStress: rate(a.rootStressError, b.rootStressError),
    }
  })
}
