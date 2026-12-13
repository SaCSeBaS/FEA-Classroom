/**
 * Springs in series, solved by the direct stiffness method.
 *
 * Node 1 is fixed. Spring e joins node e and node e+1 with stiffness k_e. A
 * force F acts at one free node (by default the last). This is a real FEM
 * solve: element matrices → assembled K → reduced system → u → reactions.
 */
import { type Issue, type Outcome, outcome, requireFinite, requireInteger, requirePositive } from './common'
import { type Matrix, matVec, solve, submatrix, zeros } from './linalg'

export interface SpringsInput {
  /** Number of springs, 1–5. */
  n: number
  /** Stiffnesses k1…kn, N/mm (extra entries are ignored). */
  k: number[]
  /** Force, N. */
  F: number
  /** 1-based node where F acts (2…n+1). Default: the last node. */
  loadNode?: number
}

export interface SpringsResult {
  nodes: number
  /** Element matrices, one 2×2 per spring. */
  elementK: Matrix[]
  /** Assembled global stiffness matrix, (n+1)×(n+1), before supports. */
  K: Matrix
  /**
   * For every cell of K, the 0-based indices of the elements that contribute to
   * it - used to highlight each element's footprint.
   */
  contributions: number[][][]
  /** Global load vector (with the unknown reaction shown as 0). */
  f: number[]
  /** Reduced system after deleting row/column 1 (the fixed DOF). */
  Kr: Matrix
  fr: number[]
  /** Nodal displacements, mm (u1 = 0). */
  u: number[]
  /** Reaction at node 1, N. */
  reaction: number
  /** Spring forces (tension +), N. */
  springForce: number[]
  /** Sum of external forces including the reaction - should be 0. */
  balance: number
  /** Equivalent series stiffness 1/Σ(1/k_i), N/mm. */
  kEq: number
  loadNode: number
}

export function springs(inp: SpringsInput): Outcome<SpringsResult> {
  const issues: Issue[] = []
  const nOk = requireInteger(issues, 'n', '$n$', inp.n, 1, 5)
  const n = nOk ? inp.n : 0
  for (let i = 0; i < n; i++) requirePositive(issues, `k${i + 1}`, `$k_${i + 1}$`, inp.k[i])
  requireFinite(issues, 'F', '$F$', inp.F)
  const loadNode = inp.loadNode ?? n + 1
  if (nOk && (!Number.isInteger(loadNode) || loadNode < 2 || loadNode > n + 1)) {
    issues.push({
      level: 'error',
      code: 'bad-load-node',
      field: 'loadNode',
      text: {
        es: `La carga debe aplicarse en un nodo libre (2 a ${n + 1}); el nodo 1 está empotrado.`,
        en: `The load must act on a free node (2 to ${n + 1}); node 1 is fixed.`,
      },
    })
  }

  return outcome(issues, () => {
    const nodes = n + 1
    const ks = inp.k.slice(0, n)
    const K = zeros(nodes)
    const contributions: number[][][] = Array.from({ length: nodes }, () =>
      Array.from({ length: nodes }, () => [] as number[]),
    )
    const elementK: Matrix[] = ks.map((k) => [
      [k, -k],
      [-k, k],
    ])
    elementK.forEach((ke, e) => {
      const dofs = [e, e + 1]
      for (let a = 0; a < 2; a++)
        for (let b = 0; b < 2; b++) {
          K[dofs[a]][dofs[b]] += ke[a][b]
          contributions[dofs[a]][dofs[b]].push(e)
        }
    })
    const f = new Array<number>(nodes).fill(0)
    f[loadNode - 1] = inp.F
    const free = [...Array(nodes).keys()].slice(1)
    const Kr = submatrix(K, free)
    const fr = free.map((i) => f[i])
    // Positive springs in series give a positive-definite Kr: never singular.
    const sol = solve(Kr, fr)
    const uFree = sol.ok ? sol.x : free.map(() => NaN)
    const u = [0, ...uFree]
    const Ku = matVec(K, u)
    const reaction = Ku[0] - f[0]
    const springForce = ks.map((k, e) => k * (u[e + 1] - u[e]))
    const balance = reaction + inp.F
    const kEq = 1 / ks.reduce((s, k) => s + 1 / k, 0)
    return { nodes, elementK, K, contributions, f, Kr, fr, u, reaction, springForce, balance, kEq, loadNode }
  })
}
