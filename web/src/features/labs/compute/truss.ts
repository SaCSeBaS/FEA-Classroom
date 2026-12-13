/**
 * 2D pin-jointed truss by the direct stiffness method (2 DOF per node).
 * Member stiffness in global axes: (EA/L)·[c² cs −c² −cs; …] with c = cos θ, s = sin θ.
 * Member force N = (EA/L)·[c (u₂−u₁) + s (v₂−v₁)], tension positive.
 */
import type { Localized } from '@/content/types'
import { type Issue, type Outcome, outcome, requireFinite, requirePositive } from './common'
import { type Matrix, matVec, nullVector, rank, solve, submatrix, zeros } from './linalg'

/** pin: ux = uy = 0 · roller-h: rolls on a horizontal surface (uy = 0) · roller-v: on a vertical surface (ux = 0). */
export type TrussSupport = 'pin' | 'roller-h' | 'roller-v' | 'free'

export interface TrussGeometry {
  id: 'bracket' | 'triangle' | 'warren'
  name: Localized
  /** Node coordinates, mm. */
  nodes: [number, number][]
  /** Members as 0-based node pairs. */
  members: [number, number][]
  /** Nodes that can carry a support, with the default support. */
  supports: Record<number, TrussSupport>
  /** Nodes the load can be applied to; the first is the default. */
  loadNodes: number[]
}

export const TRUSS_GEOMETRIES: TrussGeometry[] = [
  {
    id: 'bracket',
    name: { es: 'Ménsula de dos barras', en: 'Two-bar bracket' },
    nodes: [
      [0, 0],
      [0, 750],
      [1000, 0],
    ],
    members: [
      [0, 2],
      [1, 2],
    ],
    supports: { 0: 'pin', 1: 'pin' },
    loadNodes: [2],
  },
  {
    id: 'triangle',
    name: { es: 'Triángulo simple', en: 'Simple triangle' },
    nodes: [
      [0, 0],
      [2000, 0],
      [1000, 1500],
    ],
    members: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
    supports: { 0: 'pin', 1: 'roller-h' },
    loadNodes: [2],
  },
  {
    id: 'warren',
    name: { es: 'Armadura Warren pequeña', en: 'Small Warren truss' },
    nodes: [
      [0, 0],
      [2000, 0],
      [4000, 0],
      [1000, 1500],
      [3000, 1500],
    ],
    members: [
      [0, 1],
      [1, 2],
      [3, 4],
      [0, 3],
      [3, 1],
      [1, 4],
      [4, 2],
    ],
    supports: { 0: 'pin', 2: 'roller-h' },
    loadNodes: [1, 3, 4],
  },
]

export function getTrussGeometry(id: string): TrussGeometry | undefined {
  return TRUSS_GEOMETRIES.find((g) => g.id === id)
}

export interface TrussInput {
  geometry: TrussGeometry['id']
  E: number // MPa
  A: number // mm²
  P: number // N, load magnitude
  /** Load direction, degrees counter-clockwise from +x (−90 = straight down). */
  angle: number
  loadNode?: number
  /** Overrides for the geometry's default supports. */
  supports?: Record<number, TrussSupport>
}

export interface MemberResult {
  nodes: [number, number]
  length: number // mm
  force: number // N, tension +
  stress: number // MPa
}

export interface TrussCounts {
  joints: number
  members: number
  /** Number of restrained DOFs (reaction components). */
  restraints: number
  /** m + r − 2j: necessary (not sufficient) condition for stability is ≥ 0. */
  countIndex: number
  /** Total DOFs 2j, free DOFs, rank of the reduced K. */
  dofs: number
  freeDofs: number
  rankReduced: number
  /** Rank of the unrestrained K (2j − 3 for a connected planar truss). */
  rankFull: number
  /** Zero-energy modes left after the supports: freeDofs − rank. */
  mechanisms: number
}

export type TrussResult =
  | ({ status: 'solved' } & TrussSolved)
  | ({ status: 'mechanism'; counts: TrussCounts; mode: number[]; K: Matrix })

export interface TrussSolved {
  counts: TrussCounts
  K: Matrix
  u: number[] // mm, [ux1, uy1, ux2, …]
  members: MemberResult[]
  /** Reactions at supported nodes, N. */
  reactions: { node: number; Rx: number; Ry: number }[]
  load: { node: number; Fx: number; Fy: number }
  /** Global equilibrium residuals: ΣFx, ΣFy (N) and ΣM about node 1 (N·mm). */
  equilibrium: { Fx: number; Fy: number; M: number }
  maxDisp: number
}

function restrainedDofs(node: number, s: TrussSupport): number[] {
  if (s === 'pin') return [2 * node, 2 * node + 1]
  if (s === 'roller-h') return [2 * node + 1]
  if (s === 'roller-v') return [2 * node]
  return []
}

export function truss(inp: TrussInput): Outcome<TrussResult> {
  const issues: Issue[] = []
  const g = getTrussGeometry(inp.geometry)
  if (!g) {
    issues.push({
      level: 'error',
      code: 'unknown-geometry',
      text: { es: 'Geometría desconocida.', en: 'Unknown geometry.' },
    })
    return { ok: false, issues }
  }
  requirePositive(issues, 'E', '$E$', inp.E)
  requirePositive(issues, 'A', '$A$', inp.A)
  requireFinite(issues, 'P', '$P$', inp.P)
  requireFinite(issues, 'angle', '$\\theta$', inp.angle)
  const loadNode = inp.loadNode ?? g.loadNodes[0]
  if (!g.loadNodes.includes(loadNode)) {
    issues.push({
      level: 'error',
      code: 'bad-load-node',
      field: 'loadNode',
      text: { es: 'Ese nodo no admite carga en esta geometría.', en: 'That node cannot be loaded in this geometry.' },
    })
  }
  const supports: Record<number, TrussSupport> = { ...g.supports }
  for (const [k, v] of Object.entries(inp.supports ?? {})) {
    const node = Number(k)
    if (node in g.supports) supports[node] = v
  }

  return outcome(issues, (): TrussResult => {
    const { E, A } = inp
    const j = g.nodes.length
    const ndof = 2 * j
    const K = zeros(ndof)
    const geo = g.members.map(([a, b]) => {
      const dx = g.nodes[b][0] - g.nodes[a][0]
      const dy = g.nodes[b][1] - g.nodes[a][1]
      const L = Math.hypot(dx, dy)
      return { a, b, L, c: dx / L, s: dy / L }
    })
    for (const { a, b, L, c, s } of geo) {
      const k = (E * A) / L
      const t = [c * c, c * s, s * s]
      const ke = [
        [t[0], t[1], -t[0], -t[1]],
        [t[1], t[2], -t[1], -t[2]],
        [-t[0], -t[1], t[0], t[1]],
        [-t[1], -t[2], t[1], t[2]],
      ]
      const dofs = [2 * a, 2 * a + 1, 2 * b, 2 * b + 1]
      for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) K[dofs[p]][dofs[q]] += k * ke[p][q]
    }
    const fixed = new Set<number>()
    for (const [k, s] of Object.entries(supports)) for (const d of restrainedDofs(Number(k), s)) fixed.add(d)
    const free = [...Array(ndof).keys()].filter((d) => !fixed.has(d))
    const Kr = submatrix(K, free)
    const rankReduced = rank(Kr)
    const counts: TrussCounts = {
      joints: j,
      members: g.members.length,
      restraints: fixed.size,
      countIndex: g.members.length + fixed.size - 2 * j,
      dofs: ndof,
      freeDofs: free.length,
      rankReduced,
      rankFull: rank(K),
      mechanisms: free.length - rankReduced,
    }

    const rad = (inp.angle * Math.PI) / 180
    const Fx = inp.P * Math.cos(rad)
    const Fy = inp.P * Math.sin(rad)
    const f = new Array<number>(ndof).fill(0)
    f[2 * loadNode] = Fx
    f[2 * loadNode + 1] = Fy

    if (counts.mechanisms > 0) {
      const v = nullVector(Kr) ?? free.map(() => 0)
      const mode = new Array<number>(ndof).fill(0)
      free.forEach((d, i) => (mode[d] = v[i]))
      issues.push({
        level: 'warning',
        code: 'mechanism',
        text: {
          es: `La matriz de rigidez reducida es **singular** (rango ${rankReduced} de ${free.length}): queda ${counts.mechanisms === 1 ? 'un modo' : `${counts.mechanisms} modos`} en que la estructura se mueve sin deformar ninguna barra. No hay solución única: agrega o cambia un apoyo.`,
          en: `The reduced stiffness matrix is **singular** (rank ${rankReduced} of ${free.length}): ${counts.mechanisms === 1 ? 'one mode remains' : `${counts.mechanisms} modes remain`} in which the structure moves without stretching any bar. There is no unique solution: add or change a support.`,
        },
      })
      return { status: 'mechanism', counts, mode, K }
    }

    const sol = solve(Kr, free.map((d) => f[d]))
    const u = new Array<number>(ndof).fill(0)
    if (sol.ok) free.forEach((d, i) => (u[d] = sol.x[i]))
    const Ku = matVec(K, u)
    const R = Ku.map((v, d) => (fixed.has(d) ? v - f[d] : 0))
    const reactions = Object.keys(supports)
      .map(Number)
      .filter((n) => supports[n] !== 'free')
      .map((n) => ({ node: n, Rx: R[2 * n], Ry: R[2 * n + 1] }))
    const members: MemberResult[] = geo.map(({ a, b, L, c, s }) => {
      const N = ((E * A) / L) * (c * (u[2 * b] - u[2 * a]) + s * (u[2 * b + 1] - u[2 * a + 1]))
      return { nodes: [a, b], length: L, force: N, stress: N / A }
    })
    // Equilibrium of the whole truss: applied load + reactions.
    let sFx = Fx
    let sFy = Fy
    const [x0, y0] = g.nodes[0]
    let sM = (g.nodes[loadNode][0] - x0) * Fy - (g.nodes[loadNode][1] - y0) * Fx
    for (const r of reactions) {
      sFx += r.Rx
      sFy += r.Ry
      sM += (g.nodes[r.node][0] - x0) * r.Ry - (g.nodes[r.node][1] - y0) * r.Rx
    }
    let maxDisp = 0
    for (let n = 0; n < j; n++) maxDisp = Math.max(maxDisp, Math.hypot(u[2 * n], u[2 * n + 1]))
    if (counts.countIndex > 0) {
      issues.push({
        level: 'info',
        code: 'indeterminate',
        text: {
          es: `$m + r - 2j = ${counts.countIndex}$: la armadura es **hiperestática** (grado ${counts.countIndex}). Las fuerzas dependen de las rigideces relativas, no solo del equilibrio; el método de nudos no basta, pero la rigidez directa sí.`,
          en: `$m + r - 2j = ${counts.countIndex}$: the truss is **statically indeterminate** (degree ${counts.countIndex}). Forces depend on the relative stiffnesses, not only on equilibrium; the method of joints is not enough, but direct stiffness is.`,
        },
      })
    }
    return {
      status: 'solved',
      counts,
      K,
      u,
      members,
      reactions,
      load: { node: loadNode, Fx, Fy },
      equilibrium: { Fx: sFx, Fy: sFy, M: sM },
      maxDisp,
    }
  })
}
