/**
 * Boundary conditions on a beam: 4 Euler–Bernoulli beam-column elements
 * (5 nodes × [u, v, θ] = 15 DOF), uniform downward load w over the full length.
 * The student chooses the support at the left end, the middle and the right
 * end. We report the rank of K, the rigid-body modes left (mechanisms), the
 * degree of static indeterminacy, and - when the system is solvable - the
 * deflection and reactions.
 *
 * Element (length ℓ): axial EA/ℓ·[1 −1; −1 1] on u; bending
 * EI/ℓ³·[12 6ℓ −12 6ℓ; 6ℓ 4ℓ² −6ℓ 2ℓ²; −12 −6ℓ 12 −6ℓ; 6ℓ 2ℓ² −6ℓ 4ℓ²] on (v, θ).
 * Consistent load for downward w: [−wℓ/2, −wℓ²/12, −wℓ/2, +wℓ²/12].
 */
import type { Localized } from '@/content/types'
import { type Issue, type Outcome, outcome, requireFinite } from './common'
import { matVec, nullVector, rank, solve, submatrix, zeros } from './linalg'

export type BeamSupport = 'free' | 'roller' | 'pin' | 'fixed'
export const BEAM_SUPPORTS: BeamSupport[] = ['free', 'roller', 'pin', 'fixed']

export const BEAM_PROBLEM = {
  L: 2000, // mm
  E: 200_000, // MPa
  A: 1000, // mm²
  I: 1.0e6, // mm⁴
  elements: 4,
} as const

/** Support positions: node index (0, 2, 4) for left, middle, right. */
export const BEAM_SUPPORT_NODES = { left: 0, mid: 2, right: 4 } as const
export type SupportPosition = keyof typeof BEAM_SUPPORT_NODES

export interface BeamSupportsInput {
  left: BeamSupport
  mid: BeamSupport
  right: BeamSupport
  /** Downward distributed load, N/mm. */
  w: number
}

export interface BeamCounts {
  dofs: number
  rankFull: number
  rigidBodyFull: number
  restraints: number
  freeDofs: number
  rankReduced: number
  mechanisms: number
  /** Degree of static indeterminacy r − 3 + mechanisms (0 = determinate). */
  indeterminacy: number
}

export type MechanismKind = 'slide' | 'vertical' | 'rotation'

export interface BeamReaction {
  position: SupportPosition
  node: number
  support: BeamSupport
  Rx: number // N
  Ry: number // N, + upward
  M: number // N·mm, + counter-clockwise
}

export type BeamResult =
  | { status: 'mechanism'; counts: BeamCounts; mode: number[]; kind: MechanismKind }
  | {
      status: 'solved'
      counts: BeamCounts
      u: number[]
      reactions: BeamReaction[]
      /** Vertical deflection at mid-span (node 3), mm, + upward. */
      midDeflection: number
      /** Largest |v| along the beam and where it occurs. */
      maxDeflection: { x: number; v: number }
      /** Deflection curve samples [x, v]. */
      curve: [number, number][]
      /** ΣFy (N) and ΣM about the left end (N·mm) including the load: both should be ≈ 0. */
      equilibrium: { Fy: number; M: number }
      totalLoad: number
    }

export function restrainedLocal(s: BeamSupport): number[] {
  if (s === 'roller') return [1]
  if (s === 'pin') return [0, 1]
  if (s === 'fixed') return [0, 1, 2]
  return []
}

export const SUPPORT_LABEL: Record<BeamSupport, Localized> = {
  free: { es: 'Libre', en: 'Free' },
  roller: { es: 'Rodillo', en: 'Roller' },
  pin: { es: 'Articulación', en: 'Pin' },
  fixed: { es: 'Empotramiento', en: 'Fixed' },
}

function hermite(xi: number, le: number): number[] {
  // xi ∈ [0, 1]
  return [
    1 - 3 * xi * xi + 2 * xi ** 3,
    le * (xi - 2 * xi * xi + xi ** 3),
    3 * xi * xi - 2 * xi ** 3,
    le * (-xi * xi + xi ** 3),
  ]
}

export function beamSupports(inp: BeamSupportsInput, p = BEAM_PROBLEM): Outcome<BeamResult> {
  const issues: Issue[] = []
  requireFinite(issues, 'w', '$w$', inp.w)
  for (const pos of ['left', 'mid', 'right'] as const) {
    if (!BEAM_SUPPORTS.includes(inp[pos])) {
      issues.push({
        level: 'error',
        code: 'bad-support',
        field: pos,
        text: { es: 'Tipo de apoyo desconocido.', en: 'Unknown support type.' },
      })
    }
  }
  return outcome(issues, (): BeamResult => {
    const ne = p.elements
    const nn = ne + 1
    const le = p.L / ne
    const ndof = 3 * nn
    const K = zeros(ndof)
    const f = new Array<number>(ndof).fill(0)
    const EA = (p.E * p.A) / le
    const EI = (p.E * p.I) / le ** 3
    const kb = [
      [12, 6 * le, -12, 6 * le],
      [6 * le, 4 * le * le, -6 * le, 2 * le * le],
      [-12, -6 * le, 12, -6 * le],
      [6 * le, 2 * le * le, -6 * le, 4 * le * le],
    ]
    const fe = [(-inp.w * le) / 2, (-inp.w * le * le) / 12, (-inp.w * le) / 2, (inp.w * le * le) / 12]
    for (let e = 0; e < ne; e++) {
      const a = 3 * e
      const b = 3 * (e + 1)
      K[a][a] += EA
      K[a][b] -= EA
      K[b][a] -= EA
      K[b][b] += EA
      const bd = [a + 1, a + 2, b + 1, b + 2]
      for (let i = 0; i < 4; i++) {
        f[bd[i]] += fe[i]
        for (let j = 0; j < 4; j++) K[bd[i]][bd[j]] += EI * kb[i][j]
      }
    }
    const fixed = new Set<number>()
    const supportsAt: { position: SupportPosition; node: number; support: BeamSupport }[] = []
    for (const pos of ['left', 'mid', 'right'] as const) {
      const node = BEAM_SUPPORT_NODES[pos]
      const s = inp[pos]
      if (s !== 'free') supportsAt.push({ position: pos, node, support: s })
      for (const l of restrainedLocal(s)) fixed.add(3 * node + l)
    }
    const free = [...Array(ndof).keys()].filter((d) => !fixed.has(d))
    const Kr = submatrix(K, free)
    const rankFull = rank(K)
    const rankReduced = rank(Kr)
    const mechanisms = free.length - rankReduced
    const counts: BeamCounts = {
      dofs: ndof,
      rankFull,
      rigidBodyFull: ndof - rankFull,
      restraints: fixed.size,
      freeDofs: free.length,
      rankReduced,
      mechanisms,
      indeterminacy: fixed.size - 3 + mechanisms,
    }

    if (mechanisms > 0) {
      const v = nullVector(Kr) ?? free.map(() => 0)
      const mode = new Array<number>(ndof).fill(0)
      free.forEach((d, i) => (mode[d] = v[i]))
      let maxV = 0
      let maxT = 0
      for (let n = 0; n < nn; n++) {
        maxV = Math.max(maxV, Math.abs(mode[3 * n + 1]))
        maxT = Math.max(maxT, Math.abs(mode[3 * n + 2]))
      }
      const kind: MechanismKind = maxV < 1e-9 && maxT < 1e-9 ? 'slide' : maxT < 1e-9 ? 'vertical' : 'rotation'
      issues.push({
        level: 'warning',
        code: 'mechanism',
        text: {
          es: `**$K$ reducida singular** (rango ${rankReduced} de ${free.length}): quedan ${mechanisms} modo(s) de cuerpo rígido. El solver no puede invertir $K$; en un programa comercial verás un aviso de inestabilidad o desplazamientos enormes.`,
          en: `**Reduced $K$ is singular** (rank ${rankReduced} of ${free.length}): ${mechanisms} rigid-body mode(s) remain. The solver cannot invert $K$; a commercial code will report an instability or huge displacements.`,
        },
      })
      return { status: 'mechanism', counts, mode, kind }
    }

    const sol = solve(Kr, free.map((d) => f[d]))
    const u = new Array<number>(ndof).fill(0)
    if (sol.ok) free.forEach((d, i) => (u[d] = sol.x[i]))
    const Ku = matVec(K, u)
    const reactions: BeamReaction[] = supportsAt.map(({ position, node, support }) => {
      const r = (l: number) => (fixed.has(3 * node + l) ? Ku[3 * node + l] - f[3 * node + l] : 0)
      return { position, node, support, Rx: r(0), Ry: r(1), M: r(2) }
    })
    const curve: [number, number][] = []
    let maxDeflection = { x: 0, v: 0 }
    const sub = 10
    for (let e = 0; e < ne; e++) {
      const d = [u[3 * e + 1], u[3 * e + 2], u[3 * e + 4], u[3 * e + 5]]
      for (let s = e === 0 ? 0 : 1; s <= sub; s++) {
        const xi = s / sub
        const N = hermite(xi, le)
        const v = N.reduce((acc, Ni, i) => acc + Ni * d[i], 0)
        const x = (e + xi) * le
        curve.push([x, v])
        if (Math.abs(v) > Math.abs(maxDeflection.v)) maxDeflection = { x, v }
      }
    }
    const totalLoad = inp.w * p.L
    let Fy = -totalLoad
    let M = -totalLoad * (p.L / 2)
    for (const r of reactions) {
      Fy += r.Ry
      M += r.Ry * r.node * le + r.M
    }
    if (counts.indeterminacy > 0) {
      issues.push({
        level: 'info',
        code: 'over-constrained',
        text: {
          es: `Grado de hiperestaticidad ${counts.indeterminacy}: hay más restricciones que las necesarias para impedir el movimiento de cuerpo rígido. Cada restricción extra **añade rigidez**; si el apoyo real no la tiene (holguras, pernos que deslizan, soportes que ceden), el modelo saldrá más rígido que la realidad y repartirá las cargas de otra manera.`,
          en: `Degree of static indeterminacy ${counts.indeterminacy}: there are more restraints than needed to stop rigid-body motion. Every extra restraint **adds stiffness**; if the real support does not provide it (play, slipping bolts, yielding brackets), the model will come out stiffer than reality and share the load differently.`,
        },
      })
    }
    const axialBoth = restrainedLocal(inp.left).includes(0) && restrainedLocal(inp.right).includes(0)
    if (axialBoth) {
      issues.push({
        level: 'info',
        code: 'axial-over-constraint',
        text: {
          es: 'Ambos extremos tienen el desplazamiento horizontal bloqueado. Con carga solo vertical y teoría lineal no aparece fuerza axial, pero un cambio de temperatura o deflexiones grandes sí la generarían: es una rigidez artificial típica de "fijar todo".',
          en: 'Both ends have horizontal displacement blocked. With vertical load only and linear theory no axial force appears, but a temperature change or large deflections would create one: this is the artificial stiffness typical of "fix everything".',
        },
      })
    }
    return {
      status: 'solved',
      counts,
      u,
      reactions,
      midDeflection: u[3 * BEAM_SUPPORT_NODES.mid + 1],
      maxDeflection,
      curve,
      equilibrium: { Fy, M },
      totalLoad,
    }
  })
}
