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
