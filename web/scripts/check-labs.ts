/**
 * Lab verification.
 *
 *   npm run check:labs
 *
 * Every compute module in `src/features/labs/compute` is checked against values
 * calculated independently by hand (method of joints, closed-form beam and
 * column formulas, series springs…), worked out in Python before being written
 * here. Limit cases and invalid inputs are covered too. Finally, every lab
 * component is rendered to static HTML in both modes and both languages, so a
 * runtime throw shows up here rather than in front of a student.
 */
import { axialBar } from '../src/features/labs/compute/axialBar.js'
import { cantilever } from '../src/features/labs/compute/cantilever.js'
import { springs } from '../src/features/labs/compute/springs.js'
import { truss } from '../src/features/labs/compute/truss.js'
import { meshConvergence, meshExact, solveMesh } from '../src/features/labs/compute/meshConvergence.js'
import { heywoodKt, pilkeyKt, plateHole } from '../src/features/labs/compute/plateHole.js'
import { beamSupports, type BeamSupport } from '../src/features/labs/compute/beamSupports.js'
import { buckling } from '../src/features/labs/compute/buckling.js'
import { failure, restrainedBar, wall } from '../src/features/labs/compute/thermal.js'
import { nullVector, rank, solve } from '../src/features/labs/compute/linalg.js'
import type { Outcome } from '../src/features/labs/compute/common.js'
import { createElement as h, type ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { I18nProvider } from '../src/features/i18n/index.js'
import { LAB_IDS, type LabId } from '../src/content/labs.js'
import { labMeta } from '../src/features/labs/meta.js'
import type { LabProps } from '../src/features/labs/ui/LabFrame.js'
import AxialBarLab from '../src/features/labs/labs/AxialBarLab.js'
import CantileverLab from '../src/features/labs/labs/CantileverLab.js'
import SpringSystemLab from '../src/features/labs/labs/SpringSystemLab.js'
import Truss2dLab from '../src/features/labs/labs/Truss2dLab.js'
import MeshConvergenceLab from '../src/features/labs/labs/MeshConvergenceLab.js'
import PlateHoleLab from '../src/features/labs/labs/PlateHoleLab.js'
import BoundaryConditionsLab from '../src/features/labs/labs/BoundaryConditionsLab.js'
import EulerBucklingLab from '../src/features/labs/labs/EulerBucklingLab.js'
import ThermalLab from '../src/features/labs/labs/ThermalLab.js'

let passed = 0
const failures: string[] = []

function check(name: string, cond: boolean, detail = '') {
  if (cond) passed++
  else failures.push(`${name}${detail ? ` - ${detail}` : ''}`)
}

/** Relative closeness (absolute near zero). */
function near(name: string, got: number, want: number, rel = 1e-6) {
  const tol = Math.max(Math.abs(want) * rel, rel * 1e-3)
  check(name, Math.abs(got - want) <= tol, `got ${got}, want ${want}`)
}

function ok<R>(name: string, o: Outcome<R>): R | null {
  if (!o.ok) {
    failures.push(`${name}: unexpected validation error - ${o.issues.map((i) => i.code).join(', ')}`)
    return null
  }
  return o.result
}

function rejects<R>(name: string, o: Outcome<R>, code: string, field?: string) {
  check(
    name,
    !o.ok && o.issues.some((i) => i.level === 'error' && i.code === code && (field === undefined || i.field === field)),
    `expected error ${code}${field ? ` on ${field}` : ''}, got ${o.ok ? 'ok' : o.issues.map((i) => `${i.code}@${i.field}`).join(', ')}`,
  )
}

function warns<R>(name: string, o: Outcome<R>, code: string, expected = true) {
  const has = o.issues.some((i) => i.code === code)
  check(name, has === expected, `${expected ? 'expected' : 'did not expect'} issue ${code}`)
}

// ---------------------------------------------------------------------------
// Linear algebra
// ---------------------------------------------------------------------------
{
  const s = solve(
    [
      [4, -2],
      [-2, 3],
    ],
    [2, 1],
  )
  // 4x − 2y = 2, −2x + 3y = 1 → x = 1, y = 1
  check('linalg solve', s.ok && Math.abs(s.x[0] - 1) < 1e-12 && Math.abs(s.x[1] - 1) < 1e-12)
  const sing = [
    [1, -1],
    [-1, 1],
  ]
  check('linalg singular detected', !solve(sing, [1, 0]).ok)
  check('linalg rank of free spring = 1', rank(sing) === 1)
  const nv = nullVector(sing)
  check('linalg null vector = rigid translation', !!nv && Math.abs(nv[0] - nv[1]) < 1e-12)
}

// ---------------------------------------------------------------------------
// 1. Axial bar - E 200 000 MPa, A 100 mm², L 1000 mm, F 10 kN
//    δ = FL/EA = 0.5 mm, σ = 100 MPa, ε = 5e-4, k = 20 000 N/mm
// ---------------------------------------------------------------------------
{
  const r = ok('axial base', axialBar({ E: 200_000, A: 100, L: 1000, F: 10_000 }))
  if (r) {
    near('axial δ', r.delta, 0.5)
    near('axial σ', r.stress, 100)
    near('axial ε', r.strain, 5e-4)
    near('axial k', r.k, 20_000)
    near('axial GPa trap ×1000', r.deltaIfGpaTypedAsMpa, 500)
  }
  warns('axial E=200 MPa flagged as unit trap', axialBar({ E: 200, A: 100, L: 1000, F: 10_000 }), 'E-suspiciously-low')
  warns('axial steel not flagged', axialBar({ E: 200_000, A: 100, L: 1000, F: 10_000 }), 'E-suspiciously-low', false)
  rejects('axial A=0 rejected', axialBar({ E: 200_000, A: 0, L: 1000, F: 1 }), 'not-positive', 'A')
  rejects('axial E=NaN rejected', axialBar({ E: NaN, A: 1, L: 1000, F: 1 }), 'not-a-number', 'E')
  rejects('axial L<0 rejected', axialBar({ E: 1, A: 1, L: -5, F: 1 }), 'not-positive', 'L')
  warns('axial compression notes buckling', axialBar({ E: 200_000, A: 100, L: 1000, F: -100 }), 'compression-buckling')
}

// ---------------------------------------------------------------------------
// 2. Cantilever - report p. 9: I = 1666.67 mm⁴, δ = 0.800 mm, σ = 60 MPa,
//    M = 20 000 N·mm, R = 100 N.
// ---------------------------------------------------------------------------
{
  const base = { F: 100, L: 200, b: 20, h: 10, E: 200_000 }
  const r = ok('cantilever base', cantilever(base))
  if (r) {
    near('cantilever I', r.I, 1666.6666667, 1e-9)
    near('cantilever δ = 0.800 mm', r.delta, 0.8)
    near('cantilever σ = 60 MPa', r.stress, 60)
    near('cantilever M = 20 000 N·mm', r.M, 20_000)
    near('cantilever R = 100 N', r.R, 100)
    near('cantilever curve tip = δ', r.curve[r.curve.length - 1][1], 0.8)
    near('cantilever curve root = 0', r.curve[0][1], 0)
    near('cantilever shear estimate L/h=20', r.shearRatio, 0.00195)
    const r2 = ok('cantilever 2F', cantilever({ ...base, F: 200 }))
    if (r2) near('cantilever doubling F doubles δ', r2.delta, 2 * r.delta)
    const rL = ok('cantilever 2L', cantilever({ ...base, L: 400 }))
    if (rL) near('cantilever δ ∝ L³', rL.delta, 8 * r.delta)
    const rh = ok('cantilever 2h', cantilever({ ...base, h: 20 }))
    if (rh) near('cantilever δ ∝ 1/h³', rh.delta, r.delta / 8)
  }
  warns('cantilever base: no large-deflection warning', cantilever(base), 'large-deflection', false)
  warns('cantilever base: no shear warning (L/h = 20)', cantilever(base), 'shear-deformation', false)
  warns('cantilever soft: δ/L > 0.1 flagged', cantilever({ ...base, E: 2000 }), 'large-deflection')
  warns('cantilever stubby: L/h = 4 flags shear', cantilever({ ...base, L: 40 }), 'shear-deformation')
  rejects('cantilever h=0 rejected', cantilever({ ...base, h: 0 }), 'not-positive', 'h')
}

// ---------------------------------------------------------------------------
// 3. Springs in series - k = 100, 200, 400 N/mm, F = 1000 N at the tip.
//    k_eq = 1/(1/100 + 1/200 + 1/400) = 57.142857 N/mm; u = 10, 15, 17.5 mm.
// ---------------------------------------------------------------------------
{
  const r = ok('springs base', springs({ n: 3, k: [100, 200, 400, 0, 0], F: 1000 }))
  if (r) {
    near('springs k_eq', r.kEq, 57.142857142857)
    near('springs u2', r.u[1], 10)
    near('springs u3', r.u[2], 15)
    near('springs u4 = F/k_eq', r.u[3], 1000 / r.kEq)
    near('springs reaction = −F', r.reaction, -1000)
    check('springs balance ≈ 0', Math.abs(r.balance) < 1e-9)
    check('springs every spring carries F', r.springForce.every((s) => Math.abs(s - 1000) < 1e-9))
    // K22 = k1 + k2 assembled from elements 1 and 2.
    near('springs K22 = k1 + k2', r.K[1][1], 300)
    check('springs K22 contributions = {1,2}', r.contributions[1][1].join(',') === '0,1')
    near('springs K12 = −k1', r.K[0][1], -100)
  }
  // Load at an interior node: springs beyond it carry nothing.
  const mid = ok('springs load at node 2', springs({ n: 3, k: [100, 200, 400], F: 1000, loadNode: 2 }))
  if (mid) {
    near('springs load at node 2: u2 = F/k1', mid.u[1], 10)
    near('springs load at node 2: u4 = u2', mid.u[3], 10)
  }
  rejects('springs k=0 rejected', springs({ n: 2, k: [100, 0], F: 1 }), 'not-positive', 'k2')
  rejects('springs n=6 rejected', springs({ n: 6, k: [1, 1, 1, 1, 1, 1], F: 1 }), 'out-of-range', 'n')
  rejects('springs n=2.5 rejected', springs({ n: 2.5, k: [1, 1, 1], F: 1 }), 'not-integer', 'n')
  rejects('springs load on fixed node rejected', springs({ n: 2, k: [1, 1], F: 1, loadNode: 1 }), 'bad-load-node')
}

// ---------------------------------------------------------------------------
// 4. Truss - method of joints by hand.
//   Bracket, P = 10 kN down at node 3: N13 = −4P/3 = −13 333.3 (C),
//   N23 = 5P/3 = 16 666.7 (T); virtual work δv = ΣNnL/EA = 2.625 mm.
//   Warren, P down at node 2: R1y = R3y = 5000, N12 = 3333.3, N14 = −6009.25,
//   N42 = N25 = 6009.25, N45 = −6666.7.
// ---------------------------------------------------------------------------
{
  const r = ok('truss bracket', truss({ geometry: 'bracket', E: 200_000, A: 100, P: 10_000, angle: -90 }))
  if (r && r.status === 'solved') {
    near('truss bracket N13', r.members[0].force, -13_333.333333)
    near('truss bracket N23', r.members[1].force, 16_666.666667)
    near('truss bracket δv (virtual work)', r.u[5], -2.625)
    check('truss bracket ΣFx ≈ 0', Math.abs(r.equilibrium.Fx) < 1e-6)
    check('truss bracket ΣFy ≈ 0', Math.abs(r.equilibrium.Fy) < 1e-6)
    check('truss bracket ΣM ≈ 0', Math.abs(r.equilibrium.M) < 1e-3)
    check('truss bracket determinate', r.counts.countIndex === 0)
  } else check('truss bracket solved', false)

  const w = ok('truss warren', truss({ geometry: 'warren', E: 200_000, A: 100, P: 10_000, angle: -90, loadNode: 1 }))
  if (w && w.status === 'solved') {
    const byNodes = (a: number, b: number) =>
      w.members.find((m) => (m.nodes[0] === a && m.nodes[1] === b) || (m.nodes[0] === b && m.nodes[1] === a))!.force
    near('truss warren N12', byNodes(0, 1), 3333.333333)
    near('truss warren N23', byNodes(1, 2), 3333.333333)
    near('truss warren N14', byNodes(0, 3), -6009.252126)
    near('truss warren N42', byNodes(3, 1), 6009.252126)
    near('truss warren N25', byNodes(1, 4), 6009.252126)
    near('truss warren N45', byNodes(3, 4), -6666.666667)
    near('truss warren R1y', w.reactions.find((x) => x.node === 0)!.Ry, 5000)
    near('truss warren R3y', w.reactions.find((x) => x.node === 2)!.Ry, 5000)
    check('truss warren m + r − 2j = 0', w.counts.countIndex === 0)
    check('truss warren rank of free K = 2j − 3', w.counts.rankFull === 7)
  } else check('truss warren solved', false)

  // Both triangle supports on rollers: horizontal rigid-body mode → singular K.
  const m = ok(
    'truss triangle two rollers',
    truss({ geometry: 'triangle', E: 200_000, A: 100, P: 10_000, angle: -90, supports: { 0: 'roller-h', 1: 'roller-h' } }),
  )
  check('truss two rollers → mechanism detected', !!m && m.status === 'mechanism')
  if (m && m.status === 'mechanism') {
    check('truss mechanism count = 1', m.counts.mechanisms === 1)
    // The mode is a horizontal translation: all ux equal, all uy zero.
    const ux = [0, 2, 4].map((d) => m.mode[d])
    const uy = [1, 3, 5].map((d) => m.mode[d])
    check('truss mechanism mode is a horizontal slide', ux.every((v) => Math.abs(v - ux[0]) < 1e-9) && uy.every((v) => Math.abs(v) < 1e-9))
  }
  // Bracket with the upper support on a vertical roller: node 2 slides → mechanism.
  const b2 = ok('truss bracket roller', truss({ geometry: 'bracket', E: 200_000, A: 100, P: 10_000, angle: -90, supports: { 1: 'roller-v' } }))
  check('truss bracket with roller → mechanism', !!b2 && b2.status === 'mechanism')
  // Triangle with two pins: one redundant reaction, still solvable.
  const t2 = ok('truss triangle two pins', truss({ geometry: 'triangle', E: 200_000, A: 100, P: 10_000, angle: -90, supports: { 1: 'pin' } }))
  check('truss two pins: indeterminate, solved', !!t2 && t2.status === 'solved' && t2.counts.countIndex === 1)
  rejects('truss A<0 rejected', truss({ geometry: 'bracket', E: 200_000, A: -1, P: 1, angle: 0 }), 'not-positive', 'A')
}

// ---------------------------------------------------------------------------
// 5. Mesh convergence - tapered bar, exact u(L) = 0.153426 mm, σ(0) = 50 MPa.
//    One linear element by hand: k = E·A_mid/L = 30 000 N/mm, tip load qL/2 =
//    5000 N → u = 0.166667 mm, σ = E u/L = 33.333 MPa.
//    Two linear elements: k1 = 70 000, k2 = 50 000; u2 = 7500/70 000,
//    u3 = u2 + 2500/50 000 = 0.157143 mm; σ1 = 42.857 MPa.
// ---------------------------------------------------------------------------
{
  const ex = meshExact()
  near('mesh exact tip', ex.tipDisp, 0.15342640972)
  near('mesh exact root stress', ex.rootStress, 50)
  near('mesh exact u(L) from closed-form u(x)', ex.disp(1000), ex.tipDisp, 1e-9)
  const s1 = solveMesh(1, 1)
  near('mesh n=1 linear tip', s1.tipDisp, 0.1666666667)
  near('mesh n=1 linear root σ', s1.rootStress, 33.333333333)
  const s2 = solveMesh(2, 1)
  near('mesh n=2 linear tip', s2.tipDisp, 0.1571428571)
  near('mesh n=2 linear root σ', s2.rootStress, 42.857142857)
  check('mesh DOF count linear n=8', solveMesh(8, 1).dofs === 9)
  check('mesh DOF count quadratic n=8', solveMesh(8, 2).dofs === 17)
  for (const order of [1, 2] as const) {
    const r = ok(`mesh order ${order}`, meshConvergence({ n: 8, order }))
    if (!r) continue
    const decreasing = (k: 'tipError' | 'rootStressError') =>
      r.sweep.every((p, i) => i === 0 || p[k] < r.sweep[i - 1][k])
    check(`mesh order ${order}: tip error decreases with n`, decreasing('tipError'))
    check(`mesh order ${order}: root stress error decreases with n`, decreasing('rootStressError'))
    check(`mesh order ${order}: displacement converges faster than stress`, r.rateDisp > r.rateStress + 0.5, `${r.rateDisp} vs ${r.rateStress}`)
  }
  const lin = meshConvergence({ n: 8, order: 1 })
  if (lin.ok) {
    check('mesh linear: displacement rate ≈ 2', Math.abs(lin.result.rateDisp - 2) < 0.1, String(lin.result.rateDisp))
    check('mesh linear: stress rate ≈ 1', Math.abs(lin.result.rateStress - 1) < 0.1, String(lin.result.rateStress))
  }
  rejects('mesh n=0 rejected', meshConvergence({ n: 0, order: 1 }), 'out-of-range', 'n')
  rejects('mesh order 3 rejected', meshConvergence({ n: 4, order: 3 }), 'bad-order', 'order')
}

// ---------------------------------------------------------------------------
// 6. Plate with hole - W 50, d 10, t 5, F 10 kN: σ_net = 50 MPa,
//    K_t = 2 + 0.8³ = 2.512, σ_max = 125.6 MPa, K_t,gross = 3.14.
// ---------------------------------------------------------------------------
{
  const r = ok('plate base', plateHole({ W: 50, d: 10, t: 5, F: 10_000 }))
  if (r) {
    near('plate σ_net', r.sigmaNet, 50)
    near('plate σ_gross', r.sigmaGross, 40)
    near('plate Kt (Heywood)', r.Kt, 2.512)
    near('plate σ_max', r.sigmaMax, 125.6)
    near('plate Kt gross', r.KtGross, 3.14)
  }
  near('plate infinite-plate limit Kt → 3', heywoodKt(1e-9), 3, 1e-6)
  near('plate gross Kt → 3 for tiny hole', plateHole({ W: 1e6, d: 1, t: 1, F: 1 }).ok ? (plateHole({ W: 1e6, d: 1, t: 1, F: 1 }) as { result: { KtGross: number } }).result.KtGross : NaN, 3, 1e-5)
  for (let i = 0; i <= 9; i++) {
    const x = i / 10
    check(`plate Heywood vs Pilkey within 2.5 % at d/W = ${x}`, Math.abs(heywoodKt(x) - pilkeyKt(x)) / pilkeyKt(x) < 0.025)
  }
  rejects('plate d ≥ W rejected', plateHole({ W: 20, d: 20, t: 5, F: 1 }), 'hole-wider-than-plate', 'd')
  warns('plate d/W = 0.95 outside range', plateHole({ W: 20, d: 19, t: 5, F: 1 }), 'ratio-out-of-range')
  warns('plate d/W = 0.2 in range', plateHole({ W: 50, d: 10, t: 5, F: 1 }), 'ratio-out-of-range', false)
}

// ---------------------------------------------------------------------------
// 7. Boundary conditions - w = 5 N/mm, L = 2000 mm, EI = 2e11 N·mm².
//    Closed forms: simply supported mid 5wL⁴/384EI = 5.2083 mm; fixed–fixed
//    wL⁴/384EI = 1.0417 mm; cantilever at L/2: 17wL⁴/384EI = 17.708 mm;
//    propped cantilever at L/2: wL⁴/192EI = 2.0833 mm, R = 5wL/8, 3wL/8,
//    M = wL²/8; two equal spans: ends 3/16 wL = 1875 N, middle 5/8 wL = 6250 N.
// ---------------------------------------------------------------------------
{
  const bc = (left: BeamSupport, mid: BeamSupport, right: BeamSupport) => beamSupports({ left, mid, right, w: 5 })
  const ss = ok('bc simply supported', bc('pin', 'free', 'roller'))
  if (ss && ss.status === 'solved') {
    near('bc simply supported mid', ss.midDeflection, -5.2083333333)
    near('bc simply supported R left', ss.reactions[0].Ry, 5000)
    check('bc simply supported determinate', ss.counts.indeterminacy === 0 && ss.counts.mechanisms === 0)
    check('bc ΣFy ≈ 0', Math.abs(ss.equilibrium.Fy) < 1e-6)
    check('bc ΣM ≈ 0', Math.abs(ss.equilibrium.M) < 1e-3)
    check('bc unrestrained K has 3 rigid-body modes', ss.counts.rigidBodyFull === 3 && ss.counts.rankFull === 12)
  } else check('bc simply supported solved', false)
  const ff = ok('bc fixed-fixed', bc('fixed', 'free', 'fixed'))
  if (ff && ff.status === 'solved') {
    near('bc fixed-fixed mid', ff.midDeflection, -1.0416666667)
    near('bc fixed-fixed end moment', Math.abs(ff.reactions[0].M), 1_666_666.6667)
    check('bc fixed-fixed indeterminacy 3', ff.counts.indeterminacy === 3)
  } else check('bc fixed-fixed solved', false)
  const cant = ok('bc cantilever', bc('fixed', 'free', 'free'))
  if (cant && cant.status === 'solved') {
    near('bc cantilever mid', cant.midDeflection, -17.7083333333)
    near('bc cantilever tip', cant.u[3 * 4 + 1], -50)
    near('bc cantilever root moment', cant.reactions[0].M, 10_000_000)
  } else check('bc cantilever solved', false)
  const pr = ok('bc propped', bc('fixed', 'free', 'roller'))
  if (pr && pr.status === 'solved') {
    near('bc propped mid', pr.midDeflection, -2.0833333333)
    near('bc propped R fixed', pr.reactions[0].Ry, 6250)
    near('bc propped R prop', pr.reactions[1].Ry, 3750)
    near('bc propped M', pr.reactions[0].M, 2_500_000)
    check('bc propped indeterminacy 1', pr.counts.indeterminacy === 1)
  } else check('bc propped solved', false)
  const two = ok('bc two spans', bc('pin', 'roller', 'roller'))
  if (two && two.status === 'solved') {
    near('bc two spans R end', two.reactions[0].Ry, 1875)
    near('bc two spans R middle', two.reactions[1].Ry, 6250)
    check('bc two spans mid deflection 0', Math.abs(two.midDeflection) < 1e-12)
  } else check('bc two spans solved', false)
  const rr = ok('bc roller-roller', bc('roller', 'free', 'roller'))
  check('bc roller–roller → mechanism (axial slide)', !!rr && rr.status === 'mechanism' && rr.kind === 'slide' && rr.counts.mechanisms === 1)
  const none = ok('bc no supports', bc('free', 'free', 'free'))
  check('bc no supports → 3 rigid-body modes', !!none && none.status === 'mechanism' && none.counts.mechanisms === 3)
  const pinOnly = ok('bc single pin', bc('pin', 'free', 'free'))
  check('bc single pin → rotation mechanism', !!pinOnly && pinOnly.status === 'mechanism' && pinOnly.kind === 'rotation')
  rejects('bc w NaN rejected', beamSupports({ left: 'pin', mid: 'free', right: 'roller', w: NaN }), 'not-a-number', 'w')
}

// ---------------------------------------------------------------------------
// 8. Euler buckling - solid circle d = 50 mm: I = 306 796.16 mm⁴,
//    A = 1963.50 mm², r = 12.5 mm; L = 2000, E = 200 000, σy = 250.
//    Pcr(K) = 605 591, 308 975, 151 398, 37 849 N for K = 0.5, 0.7, 1, 2.
//    λc = √(2π²E/σy) = 125.66. K = 0.5 → λ = 80 → Johnson σ = 199.339 MPa.
// ---------------------------------------------------------------------------
{
  const base = { L: 2000, E: 200_000, sy: 250, section: 'circle' as const, d: 50 }
  const want: [number, number, number][] = [
    [0.5, 605_591.3414, 80],
    [0.7, 308_975.1742, 112],
    [1, 151_397.8354, 160],
    [2, 37_849.45884, 320],
  ]
  for (const [K, P, lam] of want) {
    const r = ok(`euler K=${K}`, buckling({ ...base, K }))
    if (r) {
      near(`euler Pcr K=${K}`, r.Pcr, P)
      near(`euler λ K=${K}`, r.lambda, lam)
    }
  }
  const r = ok('euler K=1', buckling({ ...base, K: 1 }))
  if (r) {
    near('euler I circle', r.I, 306_796.1576)
    near('euler λc', r.lambdaC, 125.6637061)
    check('euler K=1 elastic (λ > λc)', !r.inelastic)
  }
  const j = buckling({ ...base, K: 0.5 })
  warns('euler K=0.5 flagged inelastic', j, 'inelastic')
  if (j.ok) {
    near('euler Johnson σ K=0.5', j.result.sigmaJohnson, 199.3394082)
    check('euler Johnson below Euler', j.result.sigmaJohnson < j.result.sigmaCr)
  }
  const direct = ok('euler direct I', buckling({ L: 1000, E: 200_000, K: 1, sy: 250, section: 'direct', I: 1000, A: 100 }))
  if (direct) near('euler direct Pcr = π²EI/L²', direct.Pcr, (Math.PI ** 2 * 200_000 * 1000) / 1e6)
  const rect = ok('euler rect weak axis', buckling({ L: 1000, E: 200_000, K: 1, sy: 250, section: 'rect', b: 40, h: 10 }))
  if (rect) near('euler rect uses weak axis I = 40·10³/12', rect.I, 40_000 / 12)
  rejects('euler K=0 rejected', buckling({ ...base, K: 0 }), 'not-positive', 'K')
  rejects('euler d=NaN rejected', buckling({ ...base, K: 1, d: NaN }), 'not-a-number', 'd')
}

// ---------------------------------------------------------------------------
// 9. Thermal
//   Wall: brick 0.72/200 mm, EPS 0.035/50 mm, plaster 0.22/15 mm, h_i 10,
//   h_o 25, 22 → 2 °C: R = 1.914531 m²K/W, q = 10.44642 W/m²,
//   surfaces 20.9554 / 2.41786 °C, interfaces 18.0536 / 3.13011 °C.
//   Restrained bar: −EαΔT = −200 000·12e-6·50 = −120 MPa.
//   Failure: σx 80, σy −40, τ 30 → σ1 87.082, σ2 −47.082, σvm 117.898,
//   Tresca 134.164.
// ---------------------------------------------------------------------------
{
  const r = ok(
    'thermal wall',
    wall({
      layers: [
        { k: 0.72, t: 200 },
        { k: 0.035, t: 50 },
        { k: 0.22, t: 15 },
      ],
      Ti: 22,
      To: 2,
      hi: 10,
      ho: 25,
    }),
  )
  if (r) {
    near('thermal R total', r.Rtotal, 1.914531024531)
    near('thermal q', r.q, 10.44642251483)
    near('thermal inner surface', r.interfaces[0], 20.95535774852)
    near('thermal interface 1', r.interfaces[1], 18.05357371662)
    near('thermal interface 2', r.interfaces[2], 3.130112981150)
    near('thermal outer surface', r.interfaces[3], 2.417856900593)
    near('thermal outer surface = To + q/ho', r.interfaces[3], 2 + r.q / 25)
  }
  const single = ok('thermal single layer no films', wall({ layers: [{ k: 50, t: 10 }], Ti: 100, To: 0, hi: null, ho: null }))
  if (single) near('thermal q = kΔT/t', single.q, (50 * 100) / 0.01)
  rejects('thermal k=0 rejected', wall({ layers: [{ k: 0, t: 10 }], Ti: 1, To: 0, hi: null, ho: null }), 'not-positive', 'k1')
  rejects('thermal 4 layers rejected', wall({ layers: [1, 2, 3, 4].map(() => ({ k: 1, t: 1 })), Ti: 1, To: 0, hi: null, ho: null }), 'bad-layer-count')

  const bar = ok('thermal bar', restrainedBar({ E: 200_000, alpha: 12e-6, dT: 50, L: 1000, sy: 250 }))
  if (bar) {
    near('thermal bar σ = −EαΔT', bar.stress, -120)
    near('thermal bar free expansion', bar.freeExpansion, 0.6)
  }
  warns('thermal α typed as 12 flagged', restrainedBar({ E: 200_000, alpha: 12, dT: 50, L: 1000, sy: 250 }), 'alpha-units')

  const f = ok('failure ductile', failure({ sx: 80, sy: -40, txy: 30, material: 'ductile', Sy: 250, Sut: 400, Suc: 1200 }))
  if (f) {
    near('failure σ1', f.s1, 87.08203932)
    near('failure σ3', f.s3, -47.08203932)
    const vm = f.criteria.find((c) => c.id === 'vonMises')!
    const tr = f.criteria.find((c) => c.id === 'tresca')!
    near('failure von Mises', vm.equivalent, 117.8982612)
    near('failure Tresca', tr.equivalent, 134.1640786)
    near('failure n von Mises', vm.factor, 2.120472324)
    check('failure Tresca more conservative than von Mises', tr.factor < vm.factor)
    check('failure ductile: von Mises suited', vm.suited)
  }
  // Pure shear τ: von Mises = √3 τ, Tresca = 2τ.
  const sh = ok('failure pure shear', failure({ sx: 0, sy: 0, txy: 50, material: 'ductile', Sy: 250, Sut: 1, Suc: 1 }))
  if (sh) {
    near('failure pure shear von Mises = √3τ', sh.criteria[0].equivalent, Math.sqrt(3) * 50)
    near('failure pure shear Tresca = 2τ', sh.criteria[1].equivalent, 100)
  }
  const br = ok('failure brittle', failure({ sx: -300, sy: 0, txy: 0, material: 'brittle', Sy: 1, Sut: 200, Suc: 600 }))
  if (br) {
    const mn = br.criteria.find((c) => c.id === 'maxNormal')!
    check('failure brittle: max normal suited', mn.suited)
    near('failure brittle compression uses Suc', mn.factor, 2)
  }
  rejects('failure Sy=0 rejected', failure({ sx: 1, sy: 0, txy: 0, material: 'ductile', Sy: 0, Sut: 1, Suc: 1 }), 'not-positive', 'Sy')
}

// ---------------------------------------------------------------------------
// Registry and rendering: every lab has metadata, and renders without
// throwing in both modes, with its default inputs and with a preset.
// ---------------------------------------------------------------------------
{
  const components: Record<LabId, ComponentType<LabProps>> = {
    'axial-bar': AxialBarLab,
    cantilever: CantileverLab,
    'spring-system': SpringSystemLab,
    'truss-2d': Truss2dLab,
    'mesh-convergence': MeshConvergenceLab,
    'plate-hole': PlateHoleLab,
    'boundary-conditions': BoundaryConditionsLab,
    'euler-buckling': EulerBucklingLab,
    'thermal-1d': ThermalLab,
  }
  const presets: Partial<Record<LabId, Record<string, number>>> = {
    'axial-bar': { E: 70_000, A: 50, L: 500, F: -2000 },
    cantilever: { F: 200, L: 200, b: 20, h: 10, E: 200_000 },
    'spring-system': { n: 4, k1: 100, k2: 200, k3: 300, k4: 400, F: 500 },
    'truss-2d': { E: 70_000, A: 200, P: 5000 },
    'mesh-convergence': { n: 16, order: 2 },
    'plate-hole': { W: 100, d: 30, t: 4, F: 20_000 },
    'euler-buckling': { L: 1500, E: 70_000, I: 50_000, K: 0.7 },
  }
  check('registry covers every LAB_ID', LAB_IDS.every((id) => labMeta.some((m) => m.id === id)) && labMeta.length === LAB_IDS.length)
  for (const id of LAB_IDS) {
    for (const mode of ['inline', 'page'] as const) {
      for (const preset of [undefined, presets[id]]) {
        const label = `render ${id} (${mode}${preset ? ', preset' : ''})`
        try {
          const html = renderToStaticMarkup(
            h(StaticRouter, { location: '/' }, h(I18nProvider, null, h(components[id], { mode, preset }))) as never,
          )
          check(label, html.length > 1500, `only ${html.length} chars`)
        } catch (err) {
          check(label, false, err instanceof Error ? err.message.split('\n')[0] : String(err))
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------

const total = passed + failures.length
if (failures.length) {
  console.error(`\n✗ check:labs - ${failures.length} of ${total} checks failed:\n`)
  for (const f of failures) console.error(`  • ${f}`)
  process.exit(1)
}
console.log(`✓ check:labs - ${passed} checks passed`)
