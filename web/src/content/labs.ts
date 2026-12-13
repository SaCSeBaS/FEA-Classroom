/**
 * Interactive labs (report §12). The ids are fixed here so lesson content can
 * embed a lab (`{ kind: 'lab', lab: 'cantilever' }`) independently of the lab
 * implementations in `src/features/labs`, and so `check:content` can validate
 * them at runtime.
 */
export const LAB_IDS = [
  'axial-bar', //          E, A, L, F → δ = FL/EA, σ = F/A
  'cantilever', //         F, L, b, h, E → δ = FL³/3EI, σ = Mc/I  (base case 0.800 mm)
  'spring-system', //      springs in series/parallel → assemble K, solve, reactions
  'truss-2d', //           geometry, supports, loads → assembly, reactions, member forces
  'mesh-convergence', //   n elements, order → convergence vs exact, cost
  'plate-hole', //         hole radius, width, load → Kt, net-section stress
  'boundary-conditions', // support type/position → rigid-body modes, singular K, over-constraint
  'euler-buckling', //     L, E, I, end conditions → Pcr = π²EI/(KL)², slenderness
  'thermal-1d', //         layered wall / bar → conduction, thermal stress
] as const

export type LabId = (typeof LAB_IDS)[number]

/**
 * Input names each lab accepts in a lesson's `preset`, with the unit the value
 * is given in. The labs must honour exactly these keys; `check:content`
 * rejects any other key. Units are the course's consistent N–mm–MPa system.
 */
export const LAB_PRESET_KEYS = {
  'axial-bar': { E: 'MPa', A: 'mm²', L: 'mm', F: 'N' },
  cantilever: { F: 'N', L: 'mm', b: 'mm', h: 'mm', E: 'MPa' },
  'spring-system': { n: 'springs (1–5)', k1: 'N/mm', k2: 'N/mm', k3: 'N/mm', k4: 'N/mm', k5: 'N/mm', F: 'N' },
  'truss-2d': { E: 'MPa', A: 'mm²', P: 'N' },
  'mesh-convergence': { n: 'elements', order: '1 = linear, 2 = quadratic' },
  'plate-hole': { W: 'mm', d: 'mm', t: 'mm', F: 'N' },
  'boundary-conditions': {},
  'euler-buckling': { L: 'mm', E: 'MPa', I: 'mm⁴', K: 'effective-length factor' },
  'thermal-1d': {},
} as const satisfies Record<LabId, Record<string, string>>
