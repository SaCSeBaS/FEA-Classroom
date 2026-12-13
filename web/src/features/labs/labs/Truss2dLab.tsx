import { useState } from 'react'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import type { Localized } from '@/content/types'
import {
  TRUSS_GEOMETRIES,
  getTrussGeometry,
  truss,
  type TrussCounts,
  type TrussGeometry,
  type TrussSupport,
} from '../compute/truss'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import { Choice, NumberField, SelectField, fieldError } from '../ui/fields'
import { fmt, fmtTrim } from '../ui/format'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, DEFORMED, LOAD, PinSupport, RollerSupport, niceScale } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'

type GeometryId = TrussGeometry['id']

const DEFAULTS = { E: 200_000, A: 100, P: 10_000, angle: -90 }

/** Member colours: tension solid cyan, compression dashed violet, zero-force grey. */
const TENSION = 'text-[#0891b2] dark:text-[#0aa5c0]'
const COMPRESSION = 'text-[#7c3aed] dark:text-[#8b5cf6]'
const ZERO = 'text-ink-400 dark:text-ink-500'
const COMP_DASH = '8 4'
const DEFORMED_DASH = '2 3'

const SUPPORT_TEXT: Record<TrussSupport, Localized> = {
  pin: { es: 'Articulación (fija x e y)', en: 'Pin (fixes x and y)' },
  'roller-h': { es: 'Rodillo sobre superficie horizontal (fija y)', en: 'Roller on a horizontal surface (fixes y)' },
  'roller-v': { es: 'Rodillo sobre superficie vertical (fija x)', en: 'Roller on a vertical surface (fixes x)' },
  free: { es: 'Libre (sin apoyo)', en: 'Free (no support)' },
}
const SUPPORT_SHORT: Record<TrussSupport, Localized> = {
  pin: { es: 'articulación', en: 'pin' },
  'roller-h': { es: 'rodillo (fija y)', en: 'roller (fixes y)' },
  'roller-v': { es: 'rodillo (fija x)', en: 'roller (fixes x)' },
  free: { es: 'libre', en: 'free' },
}

type MemberKind = 'T' | 'C' | '0'

/** True when the mode stretches no pair of nodes at all: a rigid-body motion rather than an internal mechanism. */
function isRigidBodyMode(g: TrussGeometry, mode: number[]): boolean {
  const n = g.nodes.length
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const dx = g.nodes[j][0] - g.nodes[i][0]
      const dy = g.nodes[j][1] - g.nodes[i][1]
      const L = Math.hypot(dx, dy)
      const e = ((mode[2 * j] - mode[2 * i]) * dx + (mode[2 * j + 1] - mode[2 * i + 1]) * dy) / L
      if (Math.abs(e) > 1e-6) return false
    }
  return true
}

export default function Truss2dLab({ mode, preset, caption }: LabProps) {
  const { t, L: Lz, lang } = useI18n()
  const inp = useLabInputs(DEFAULTS, preset)
  const [geoId, setGeoId] = useState<GeometryId>('bracket')
  const g = getTrussGeometry(geoId)!
  const [loadNode, setLoadNode] = useState<number>(g.loadNodes[0])
  const [supports, setSupports] = useState<Record<number, TrussSupport>>({ ...g.supports })

  const changeGeometry = (id: GeometryId) => {
    const ng = getTrussGeometry(id)!
    setGeoId(id)
    setLoadNode(ng.loadNodes[0])
    setSupports({ ...ng.supports })
  }

  const out = truss({ geometry: geoId, E: inp.num.E, A: inp.num.A, P: inp.num.P, angle: inp.num.angle, loadNode, supports })
  const r = out.ok ? out.result : null
  const solved = r && r.status === 'solved' ? r : null
  const mech = r && r.status === 'mechanism' ? r : null
  const err = (f: string) => fieldError(out.issues, f, lang)
  const P = inp.num.P
  const zeroTol = Math.max(Math.abs(P) * 1e-9, 1e-9)

  const kindOf = (N: number): MemberKind => (Math.abs(N) <= zeroTol ? '0' : N > 0 ? 'T' : 'C')
  const kindText = (k: MemberKind) =>
    k === 'T' ? Lz({ es: 'tracción', en: 'tension' }) : k === 'C' ? Lz({ es: 'compresión', en: 'compression' }) : Lz({ es: 'fuerza nula', en: 'zero force' })

  // --- input / result rows ------------------------------------------------------
  const inputRows: ResultRow[] = [
    { key: 'geo', label: Lz({ es: 'Geometría', en: 'Geometry' }), value: Lz(g.name) },
    { key: 'E', label: Lz({ es: 'Módulo de Young', en: "Young's modulus" }), sym: 'E', value: inp.num.E, unit: 'MPa' },
    { key: 'A', label: Lz({ es: 'Área de cada barra', en: 'Area of each member' }), sym: 'A', value: inp.num.A, unit: 'mm²' },
    { key: 'P', label: Lz({ es: 'Carga', en: 'Load' }), sym: 'P', value: P, unit: 'N' },
    { key: 'angle', label: Lz({ es: 'Ángulo de la carga', en: 'Load angle' }), sym: '\\theta', value: inp.num.angle, unit: '°' },
    { key: 'node', label: Lz({ es: 'Nodo cargado', en: 'Loaded node' }), value: String(loadNode + 1) },
    ...Object.keys(g.supports).map(Number).map((n) => ({
      key: `s${n}`,
      label: Lz({ es: `Apoyo en el nodo ${n + 1}`, en: `Support at node ${n + 1}` }),
      value: Lz(SUPPORT_SHORT[supports[n]]),
    })),
  ]

  const countRows = (c: TrussCounts): ResultRow[] => [
    { key: 'j', label: Lz({ es: 'Nudos', en: 'Joints' }), sym: 'j', value: String(c.joints) },
    { key: 'm', label: Lz({ es: 'Barras', en: 'Members' }), sym: 'm', value: String(c.members) },
    { key: 'r', label: Lz({ es: 'Componentes de reacción', en: 'Reaction components' }), sym: 'r', value: String(c.restraints) },
    {
      key: 'idx',
      label: Lz({ es: 'Conteo', en: 'Count' }),
      sym: 'm + r - 2j',
      value: String(c.countIndex),
      note:
        c.countIndex < 0
          ? Lz({ es: 'faltan barras o apoyos', en: 'too few members or supports' })
          : c.countIndex === 0
            ? Lz({ es: 'isostática si es estable', en: 'determinate if stable' })
            : Lz({ es: 'hiperestática si es estable', en: 'indeterminate if stable' }),
    },
    { key: 'dof', label: Lz({ es: 'Grados de libertad', en: 'Degrees of freedom' }), sym: '2j', value: String(c.dofs) },
    { key: 'free', label: Lz({ es: 'GDL libres', en: 'Free DOF' }), value: String(c.freeDofs) },
    {
      key: 'rankFull',
      label: Lz({ es: 'Rango de K sin apoyos', en: 'Rank of K without supports' }),
      value: `${c.rankFull} / ${c.dofs}`,
      note: Lz({ es: `${c.dofs - c.rankFull} modos de cuerpo rígido`, en: `${c.dofs - c.rankFull} rigid-body modes` }),
    },
    {
      key: 'rankRed',
      label: Lz({ es: 'Rango de K reducida', en: 'Rank of reduced K' }),
      value: `${c.rankReduced} / ${c.freeDofs}`,
      strong: true,
      note:
        c.mechanisms > 0
          ? Lz({ es: `singular: ${c.mechanisms} mecanismo(s)`, en: `singular: ${c.mechanisms} mechanism(s)` })
          : Lz({ es: 'rango completo: solución única', en: 'full rank: unique solution' }),
    },
  ]

  const memberRows: ResultRow[] = solved
    ? solved.members.map((m, i) => ({
        key: `N${i}`,
        label: Lz({ es: `Barra ${i + 1} (${m.nodes[0] + 1}–${m.nodes[1] + 1})`, en: `Member ${i + 1} (${m.nodes[0] + 1}–${m.nodes[1] + 1})` }),
        sym: `N_{${i + 1}}`,
        value: m.force,
        unit: 'N',
        note: kindText(kindOf(m.force)),
      }))
    : []
  const reactionRows: ResultRow[] = solved
    ? solved.reactions.flatMap((rc) => [
        { key: `Rx${rc.node}`, label: Lz({ es: `Reacción x, nodo ${rc.node + 1}`, en: `Reaction x, node ${rc.node + 1}` }), sym: `R_{${rc.node + 1}x}`, value: rc.Rx, unit: 'N' },
        { key: `Ry${rc.node}`, label: Lz({ es: `Reacción y, nodo ${rc.node + 1}`, en: `Reaction y, node ${rc.node + 1}` }), sym: `R_{${rc.node + 1}y}`, value: rc.Ry, unit: 'N' },
      ])
    : []
  const eqOk = (v: number, scale: number) => Math.abs(v) <= Math.max(scale, 1) * 1e-6
  const span = Math.max(...g.nodes.map((n) => Math.hypot(n[0], n[1])))
  const eqRows: ResultRow[] = solved
    ? [
        { key: 'sFx', label: Lz({ es: 'Suma de fuerzas en x', en: 'Sum of forces in x' }), sym: '\\Sigma F_x', value: solved.equilibrium.Fx, unit: 'N', note: eqOk(solved.equilibrium.Fx, Math.abs(P)) ? Lz({ es: '≈ 0: cumple', en: '≈ 0: satisfied' }) : Lz({ es: 'no se anula', en: 'not zero' }) },
        { key: 'sFy', label: Lz({ es: 'Suma de fuerzas en y', en: 'Sum of forces in y' }), sym: '\\Sigma F_y', value: solved.equilibrium.Fy, unit: 'N', note: eqOk(solved.equilibrium.Fy, Math.abs(P)) ? Lz({ es: '≈ 0: cumple', en: '≈ 0: satisfied' }) : Lz({ es: 'no se anula', en: 'not zero' }) },
        { key: 'sM', label: Lz({ es: 'Suma de momentos respecto al nodo 1', en: 'Sum of moments about node 1' }), sym: '\\Sigma M_1', value: solved.equilibrium.M, unit: 'N·mm', note: eqOk(solved.equilibrium.M, Math.abs(P) * span) ? Lz({ es: '≈ 0: cumple', en: '≈ 0: satisfied' }) : Lz({ es: 'no se anula', en: 'not zero' }) },
      ]
    : []
  const summaryRows: ResultRow[] = solved
    ? [
        { key: 'ux', label: Lz({ es: `Desplazamiento x del nodo ${loadNode + 1}`, en: `x displacement of node ${loadNode + 1}` }), sym: `u_{${loadNode + 1}}`, value: solved.u[2 * loadNode], unit: 'mm' },
        { key: 'uy', label: Lz({ es: `Desplazamiento y del nodo ${loadNode + 1}`, en: `y displacement of node ${loadNode + 1}` }), sym: `v_{${loadNode + 1}}`, value: solved.u[2 * loadNode + 1], unit: 'mm', strong: true },
        { key: 'umax', label: Lz({ es: 'Desplazamiento máximo', en: 'Largest displacement' }), sym: '|u|_{max}', value: solved.maxDisp, unit: 'mm' },
      ]
    : []

  // --- figure -------------------------------------------------------------
  const xs = g.nodes.map((n) => n[0])
  const ys = g.nodes.map((n) => n[1])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const VW = 480
  const pad = { l: 75, r: 75, t: 75, b: 75 }
  const pxPerMm = Math.min((VW - pad.l - pad.r) / Math.max(maxX - minX, 1), 200 / Math.max(maxY - minY, 1))
  const VH = Math.round((maxY - minY) * pxPerMm + pad.t + pad.b)
  const offX = pad.l + ((VW - pad.l - pad.r) - (maxX - minX) * pxPerMm) / 2
  const sx = (x: number) => offX + (x - minX) * pxPerMm
  const sy = (y: number) => pad.t + (maxY - y) * pxPerMm
  const scale = solved ? niceScale(solved.maxDisp, pxPerMm, 28) : 1
  const defPos = (n: number): [number, number] =>
    solved ? [sx(g.nodes[n][0]) + solved.u[2 * n] * pxPerMm * scale, sy(g.nodes[n][1]) - solved.u[2 * n + 1] * pxPerMm * scale] : [0, 0]
  const modeAmp = 26
  const modePos = (n: number): [number, number] =>
    mech ? [sx(g.nodes[n][0]) + mech.mode[2 * n] * modeAmp, sy(g.nodes[n][1]) - mech.mode[2 * n + 1] * modeAmp] : [0, 0]

  // Load arrow (points along the load, tip at the node)
  const ang = ((Number.isFinite(inp.num.angle) ? inp.num.angle : -90) * Math.PI) / 180
  const sgn = Number.isFinite(P) && P < 0 ? -1 : 1
  const dirX = sgn * Math.cos(ang)
  const dirY = -sgn * Math.sin(ang)
  const [lx, ly] = [sx(g.nodes[loadNode][0]), sy(g.nodes[loadNode][1])]
  const showLoad = Number.isFinite(P) && P !== 0

  const supportGlyph = (n: number) => {
    const s = supports[n]
    const x = sx(g.nodes[n][0])
    const y = sy(g.nodes[n][1])
    // Supports on the left edge (the bracket's wall) are drawn against a vertical wall.
    const onWall = geoId === 'bracket'
    if (s === 'pin') return <PinSupport key={n} x={x} y={y} rotate={onWall ? 90 : 0} />
    if (s === 'roller-h') return <RollerSupport key={n} x={x} y={y} rotate={0} />
    if (s === 'roller-v') return <RollerSupport key={n} x={x} y={y} rotate={90} />
    return null
  }

  const figLabel = Lz({
    es: `${Lz(g.name)} con ${g.nodes.length} nudos y ${g.members.length} barras; carga de ${fmt(Math.abs(P))} N en el nodo ${loadNode + 1}. ${
      solved
        ? `Barras en tracción en línea continua, en compresión en línea discontinua; deformada punteada, amplificada ×${fmtTrim(scale)}.`
        : mech
          ? 'La estructura es un mecanismo: en línea discontinua, la forma en que puede moverse sin deformarse.'
          : ''
    }`,
    en: `${Lz(g.name)} with ${g.nodes.length} joints and ${g.members.length} members; ${fmt(Math.abs(P))} N load at node ${loadNode + 1}. ${
      solved
        ? `Members in tension drawn solid, in compression dashed; deformed shape dotted, magnified ×${fmtTrim(scale)}.`
        : mech
          ? 'The structure is a mechanism: dashed, the way it can move without deforming.'
          : ''
    }`,
  })

  const figure = (
    <>
      <svg viewBox={`0 0 ${VW} ${VH}`} className="h-auto w-full" role="img" aria-label={figLabel}>
        {/* supports first so members sit on top */}
        <g className="text-ink-600 dark:text-ink-400">{Object.keys(g.supports).map(Number).map(supportGlyph)}</g>
        {/* members */}
        {g.members.map(([a, b], i) => {
          const k: MemberKind | null = solved ? kindOf(solved.members[i].force) : null
          const cls = k === 'T' ? TENSION : k === 'C' ? COMPRESSION : k === '0' ? ZERO : 'text-ink-700 dark:text-ink-300'
          const x1 = sx(g.nodes[a][0])
          const y1 = sy(g.nodes[a][1])
          const x2 = sx(g.nodes[b][0])
          const y2 = sy(g.nodes[b][1])
          const mx = (x1 + x2) / 2
          const my = (y1 + y2) / 2
          // offset the label perpendicular to the member
          const len = Math.hypot(x2 - x1, y2 - y1) || 1
          const nx = -(y2 - y1) / len
          const ny = (x2 - x1) / len
          return (
            <g key={i} className={cls}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={3} strokeDasharray={k === 'C' ? COMP_DASH : undefined} strokeLinecap="round" />
              <text x={mx + nx * 12} y={my + ny * 12 + 4} textAnchor="middle" className="fill-current text-[11px] font-semibold">
                {k ? `${i + 1}·${k}` : `${i + 1}`}
              </text>
            </g>
          )
        })}
        {/* deformed shape */}
        {solved && (
          <g className={DEFORMED}>
            {g.members.map(([a, b], i) => {
              const [x1, y1] = defPos(a)
              const [x2, y2] = defPos(b)
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={1.5} strokeDasharray={DEFORMED_DASH} />
            })}
          </g>
        )}
        {/* mechanism mode */}
        {mech && (
          <g className={LOAD}>
            {g.members.map(([a, b], i) => {
              const [x1, y1] = modePos(a)
              const [x2, y2] = modePos(b)
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={2} strokeDasharray="6 4" />
            })}
            {g.nodes.map((_, n) => {
              const [x, y] = modePos(n)
              return <circle key={n} cx={x} cy={y} r={3} fill="currentColor" />
            })}
          </g>
        )}
        {/* nodes */}
        {g.nodes.map(([x, y], n) => (
          <g key={n}>
            <circle cx={sx(x)} cy={sy(y)} r={5} className="fill-white stroke-current text-ink-800 dark:fill-ink-900 dark:text-ink-200" strokeWidth={1.5} />
            <text x={sx(x) + 14} y={sy(y) + 17} textAnchor="start" className="fill-current text-[11px] font-semibold text-ink-700 dark:text-ink-300">
              {n + 1}
            </text>
          </g>
        ))}
        {showLoad && (
          <g>
            <Arrow className={LOAD} x1={lx - dirX * 56} y1={ly - dirY * 56} x2={lx - dirX * 7} y2={ly - dirY * 7} />
            <text x={lx - dirX * 64} y={ly - dirY * 64 + 4} textAnchor="middle" className={`fill-current text-[12px] font-semibold ${LOAD}`}>
              P
            </text>
          </g>
        )}
      </svg>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-700 dark:text-ink-300">
        {solved ? (
          <>
            <LegendItem cls={TENSION} label={Lz({ es: 'T: tracción', en: 'T: tension' })} width={3} />
            <LegendItem cls={COMPRESSION} dash={COMP_DASH} label={Lz({ es: 'C: compresión', en: 'C: compression' })} width={3} />
            <LegendItem cls={DEFORMED} dash={DEFORMED_DASH} label={t('labs.scale', { s: fmtTrim(scale) })} />
          </>
        ) : mech ? (
          <LegendItem cls={LOAD} dash="6 4" label={Lz({ es: 'Modo de mecanismo (amplitud arbitraria)', en: 'Mechanism mode (arbitrary amplitude)' })} />
        ) : null}
        <LegendItem cls={LOAD} label={Lz({ es: 'Carga P', en: 'Load P' })} />
        <li className="text-ink-500 dark:text-ink-400">
          {Lz({ es: 'Etiquetas: número de barra · T/C', en: 'Labels: member number · T/C' })}
        </li>
      </ul>
    </>
  )

  // --- inputs -------------------------------------------------------------
  const supportNodes = Object.keys(g.supports).map(Number)
  const inputs = (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Choice
          legend={Lz({ es: 'Geometría', en: 'Geometry' })}
          value={geoId}
          onChange={changeGeometry}
          compact
          options={TRUSS_GEOMETRIES.map((x) => ({ value: x.id, label: Lz(x.name) }))}
        />
      </div>
      <NumberField label={Lz({ es: 'Módulo de Young', en: "Young's modulus" })} sym="E" unit="MPa" value={inp.raw.E} onChange={(v) => inp.set('E', v)} error={err('E')} />
      <NumberField
        label={Lz({ es: 'Área de cada barra', en: 'Area of each member' })}
        sym="A"
        unit="mm²"
        value={inp.raw.A}
        onChange={(v) => inp.set('A', v)}
        error={err('A')}
        slider={{ min: 10, max: 1000, step: 10 }}
      />
      <NumberField
        label={Lz({ es: 'Magnitud de la carga', en: 'Load magnitude' })}
        sym="P"
        unit="N"
        value={inp.raw.P}
        onChange={(v) => inp.set('P', v)}
        error={err('P')}
        slider={{ min: 0, max: 50_000, step: 500 }}
      />
      <NumberField
        label={Lz({ es: 'Ángulo de la carga', en: 'Load angle' })}
        sym="\theta"
        unit="°"
        value={inp.raw.angle}
        onChange={(v) => inp.set('angle', v)}
        error={err('angle')}
        slider={{ min: -180, max: 180, step: 5 }}
        hint={Lz({ es: 'Medido desde $+x$, antihorario: $-90°$ apunta hacia abajo.', en: 'Measured from $+x$, counter-clockwise: $-90°$ points down.' })}
      />
      {g.loadNodes.length > 1 && (
        <SelectField
          label={Lz({ es: 'Nodo cargado', en: 'Loaded node' })}
          value={String(loadNode)}
          onChange={(v) => setLoadNode(Number(v))}
          options={g.loadNodes.map((n) => ({ value: String(n), label: Lz({ es: `Nodo ${n + 1}`, en: `Node ${n + 1}` }) }))}
        />
      )}
      {supportNodes.map((n) => (
        <SelectField
          key={`${geoId}-${n}`}
          label={Lz({ es: `Apoyo en el nodo ${n + 1}`, en: `Support at node ${n + 1}` })}
          value={supports[n]}
          onChange={(v) => setSupports((s) => ({ ...s, [n]: v }))}
          options={(['pin', 'roller-h', 'roller-v', 'free'] as TrussSupport[]).map((s) => ({ value: s, label: Lz(SUPPORT_TEXT[s]) }))}
        />
      ))}
    </div>
  )

  // --- results ------------------------------------------------------------
  const memberTable = solved && (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[20rem] text-sm">
        <caption className="mb-2 text-left text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
          {Lz({ es: 'Fuerzas en las barras', en: 'Member forces' })}
        </caption>
        <thead>
          <tr className="border-b border-ink-200 text-left text-xs text-ink-500 dark:border-ink-700 dark:text-ink-400">
            <th scope="col" className="py-1 pr-2 font-medium">{Lz({ es: 'Barra', en: 'Member' })}</th>
            <th scope="col" className="py-1 pr-2 text-right font-medium">L (mm)</th>
            <th scope="col" className="py-1 pr-2 text-right font-medium">N (N)</th>
            <th scope="col" className="py-1 pr-2 text-right font-medium">σ (MPa)</th>
            <th scope="col" className="py-1 font-medium">{Lz({ es: 'Estado', en: 'State' })}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
          {solved.members.map((m, i) => {
            const k = kindOf(m.force)
            return (
              <tr key={i}>
                <th scope="row" className="py-1 pr-2 text-left font-normal">
                  {i + 1} <span className="text-xs text-ink-500 dark:text-ink-400">({m.nodes[0] + 1}–{m.nodes[1] + 1})</span>
                </th>
                <td className="py-1 pr-2 text-right font-mono tabular-nums">{fmt(m.length)}</td>
                <td className="py-1 pr-2 text-right font-mono tabular-nums">{fmt(m.force)}</td>
                <td className="py-1 pr-2 text-right font-mono tabular-nums">{fmt(m.stress)}</td>
                <td className="py-1">
                  <span className={`font-semibold ${k === 'T' ? TENSION : k === 'C' ? COMPRESSION : ZERO}`}>{k}</span>{' '}
                  <span className="text-xs text-ink-600 dark:text-ink-400">{kindText(k)}</span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )

  const mechText = (() => {
    if (!mech) return null
    const rigid = isRigidBodyMode(g, mech.mode)
    const c = mech.counts
    const lines: Localized[] = [
      rigid
        ? {
            es: '**Modo de cuerpo rígido.** Los apoyos no impiden que la armadura entera se desplace o gire como un bloque: ninguna barra se estira, así que esa forma no cuesta energía y $K$ no tiene inversa.',
            en: '**Rigid-body mode.** The supports do not stop the whole truss from translating or rotating as a block: no member stretches, so that motion costs no energy and $K$ has no inverse.',
          }
        : {
            es: '**Mecanismo interno.** Una parte de la armadura puede moverse respecto a otra sin estirar ninguna barra (por ejemplo, un panel sin diagonal o un apoyo que deja deslizar un nudo). Esa forma no cuesta energía y $K$ no tiene inversa.',
            en: '**Internal mechanism.** Part of the truss can move relative to another without stretching any member (for example a panel without a diagonal, or a support that lets a joint slide). That motion costs no energy and $K$ has no inverse.',
          },
      c.countIndex < 0
        ? {
            es: `El conteo ya lo anunciaba: $m + r - 2j = ${c.countIndex} < 0$, faltan barras o reacciones.`,
            en: `The count already warned you: $m + r - 2j = ${c.countIndex} < 0$, there are too few members or reactions.`,
          }
        : {
            es: `Ojo: el conteo da $m + r - 2j = ${c.countIndex} \\ge 0$ y aun así es inestable. La regla de conteo es **necesaria pero no suficiente**: también importa cómo están dispuestas las barras y los apoyos (reacciones paralelas o concurrentes no sirven).`,
            en: `Note: the count gives $m + r - 2j = ${c.countIndex} \\ge 0$ and it is still unstable. The counting rule is **necessary but not sufficient**: the arrangement of members and supports matters too (parallel or concurrent reactions do not work).`,
          },
      {
        es: '**Cómo arreglarlo:** mira la forma discontinua y restringe esa dirección: cambia un rodillo por una articulación, o elige un rodillo cuya superficie no sea paralela a la del otro apoyo.',
        en: '**How to fix it:** look at the dashed shape and restrain that direction: change a roller to a pin, or pick a roller whose surface is not parallel to the other support’s.',
      },
    ]
    return (
      <div className="space-y-2 rounded-lg border border-dashed border-ink-300 p-3 text-sm leading-6 text-ink-700 dark:border-ink-700 dark:text-ink-300">
        {lines.map((x, i) => (
          <p key={i}>
            <InlineText text={Lz(x)} />
          </p>
        ))}
      </div>
    )
  })()

  const results = solved ? (
    <div className="space-y-4">
      <ResultTable rows={summaryRows} />
      {memberTable}
      <ResultTable rows={reactionRows} caption={Lz({ es: 'Reacciones', en: 'Reactions' })} />
      <ResultTable rows={eqRows} caption={Lz({ es: 'Comprobación de equilibrio', en: 'Equilibrium check' })} />
    </div>
  ) : mech ? (
    <div className="space-y-4">
      {mechText}
      <ResultTable rows={countRows(mech.counts)} caption={Lz({ es: 'Conteo y rango', en: 'Count and rank' })} />
    </div>
  ) : null

  // --- more: counts + global K --------------------------------------------
  const K = solved?.K ?? mech?.K
  const counts = solved?.counts ?? mech?.counts
  const fixedDofs = new Set<number>()
  for (const n of supportNodes) {
    const s = supports[n]
    if (s === 'pin' || s === 'roller-v') fixedDofs.add(2 * n)
    if (s === 'pin' || s === 'roller-h') fixedDofs.add(2 * n + 1)
  }
  const dofName = (d: number) => `${d % 2 === 0 ? 'u' : 'v'}${Math.floor(d / 2) + 1}`
  const more =
    K && counts ? (
      <>
        {solved && (
          <MoreCard mode={mode} title={Lz({ es: 'Conteo y rango de K', en: 'Count and rank of K' })}>
            <ResultTable rows={countRows(counts)} />
            <p className="mt-2 text-sm text-ink-700 dark:text-ink-300">
              <InlineText
                text={Lz({
                  es: 'Sin apoyos, $K$ de una armadura plana conectada tiene rango $2j - 3$: le faltan exactamente los tres movimientos de cuerpo rígido del plano (dos traslaciones y un giro). Los apoyos deben eliminar esos tres, y nada más hace falta para que sea isostática.',
                  en: 'Without supports, $K$ of a connected plane truss has rank $2j - 3$: exactly the three rigid-body motions of the plane are missing (two translations and one rotation). The supports must remove those three; nothing more is needed for it to be determinate.',
                })}
              />
            </p>
          </MoreCard>
        )}
        <MoreCard mode={mode} title={Lz({ es: 'Matriz de rigidez global ensamblada (N/mm)', en: 'Assembled global stiffness matrix (N/mm)' })}>
          <p className="mb-2 text-xs text-ink-600 dark:text-ink-400">
            <InlineText
              text={Lz({
                es: 'Antes de aplicar apoyos. Los GDL marcados con * están restringidos: sus filas y columnas se eliminan para obtener la $K$ reducida.',
                en: 'Before supports are applied. DOFs marked * are restrained: their rows and columns are removed to get the reduced $K$.',
              })}
            />
          </p>
          <div className="max-w-full overflow-x-auto">
            <table className="text-xs">
              <thead>
                <tr>
                  <th scope="col" className="px-1.5 py-1" />
                  {K.map((_, j) => (
                    <th key={j} scope="col" className="px-1.5 py-1 text-right font-mono font-semibold">
                      {dofName(j)}
                      {fixedDofs.has(j) ? '*' : ''}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {K.map((row, i) => (
                  <tr key={i} className={fixedDofs.has(i) ? 'bg-ink-100/70 dark:bg-ink-800/60' : ''}>
                    <th scope="row" className="px-1.5 py-1 text-left font-mono font-semibold">
                      {dofName(i)}
                      {fixedDofs.has(i) ? '*' : ''}
                    </th>
                    {row.map((v, j) => (
                      <td key={j} className={`whitespace-nowrap px-1.5 py-1 text-right font-mono tabular-nums ${Math.abs(v) < 1e-9 ? 'text-ink-400 dark:text-ink-600' : ''}`}>
                        {Math.abs(v) < 1e-9 ? '0' : fmt(v, 3)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MoreCard>
      </>
    ) : undefined

  const exportRows = () => {
    const rows = [...toCsvRows(t('labs.csvInput'), inputRows)]
    const res = t('labs.csvResult')
    if (solved) {
      rows.push(...toCsvRows(res, summaryRows))
      rows.push(
        ...toCsvRows(res, memberRows),
        ...solved.members.map((m, i) => ({ section: res, name: `${Lz({ es: 'Barra', en: 'Member' })} ${i + 1}`, symbol: `sigma_${i + 1}`, value: m.stress, unit: 'MPa' })),
      )
      rows.push(...toCsvRows(res, reactionRows), ...toCsvRows(res, eqRows), ...toCsvRows(res, countRows(solved.counts)))
    } else if (mech) {
      rows.push(...toCsvRows(res, countRows(mech.counts)))
    }
    return rows
  }

  return (
    <LabFrame
      id="truss-2d"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={results}
      issues={out.issues}
      more={more}
      onReset={() => {
        inp.reset()
        changeGeometry('bracket')
      }}
      exportRows={exportRows}
      params={{ E: inp.num.E, A: inp.num.A, P: inp.num.P }}
      theory={{
        equations: [
          {
            label: { es: 'Rigidez de una barra en ejes globales ($c = \\cos\\theta$, $s = \\sin\\theta$):', en: 'Member stiffness in global axes ($c = \\cos\\theta$, $s = \\sin\\theta$):' },
            tex: '\\mathbf{k}_e = \\frac{EA}{L}\\begin{bmatrix} c^2 & cs & -c^2 & -cs\\\\ cs & s^2 & -cs & -s^2\\\\ -c^2 & -cs & c^2 & cs\\\\ -cs & -s^2 & cs & s^2 \\end{bmatrix}',
          },
          { label: { es: 'Ensamblaje, apoyos y solución:', en: 'Assembly, supports and solution:' }, tex: '\\mathbf{K} = \\sum_e \\mathbf{k}_e,\\qquad \\mathbf{K}_r\\,\\mathbf{u}_r = \\mathbf{F}_r,\\qquad \\mathbf{R} = \\mathbf{K}\\mathbf{u} - \\mathbf{F}' },
          { label: { es: 'Fuerza axial (tracción positiva):', en: 'Axial force (tension positive):' }, tex: 'N = \\frac{EA}{L}\\left[c\\,(u_2 - u_1) + s\\,(v_2 - v_1)\\right],\\qquad \\sigma = \\frac{N}{A}' },
          { label: { es: 'Conteo de estabilidad (necesario, no suficiente):', en: 'Stability count (necessary, not sufficient):' }, tex: 'm + r - 2j \\;\\begin{cases} < 0 & \\text{inestable / unstable}\\\\ = 0 & \\text{isostática / determinate}\\\\ > 0 & \\text{hiperestática / indeterminate}\\end{cases}' },
        ],
        assumptions: [
          { es: 'Nudos articulados sin fricción: las barras solo transmiten fuerza axial.', en: 'Frictionless pinned joints: members carry axial force only.' },
          { es: 'Cargas aplicadas solo en los nudos; se desprecia el peso propio.', en: 'Loads applied at the joints only; self-weight is neglected.' },
          { es: 'Material elástico lineal, todas las barras con el mismo $E$ y $A$.', en: 'Linear elastic material, every member with the same $E$ and $A$.' },
          { es: 'Pequeños desplazamientos: el equilibrio se plantea en la geometría sin deformar.', en: 'Small displacements: equilibrium is written on the undeformed geometry.' },
          { es: 'No se revisa el pandeo de las barras comprimidas: compara cada $N$ de compresión con su carga crítica (laboratorio de pandeo de Euler).', en: 'Buckling of compression members is not checked: compare each compressive $N$ with its critical load (Euler buckling lab).' },
        ],
        domain: [
          { es: '$E > 0$, $A > 0$; $P$ y $\\theta$ cualesquiera (finitos).', en: '$E > 0$, $A > 0$; any (finite) $P$ and $\\theta$.' },
          { es: 'Si $\\mathbf{K}_r$ es singular no hay solución única: el laboratorio lo detecta por el rango y muestra el modo.', en: 'If $\\mathbf{K}_r$ is singular there is no unique solution: the lab detects it from the rank and shows the mode.' },
          { es: 'Coordenadas de los nudos en mm (geometrías predefinidas e ilustrativas).', en: 'Joint coordinates in mm (predefined, illustrative geometries).' },
        ],
        sources: [
          { es: 'Método de rigidez directa para armaduras: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, cap. 3.', en: 'Direct stiffness method for trusses: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, ch. 3.' },
          { es: 'Método de nudos, determinación y estabilidad: R. C. Hibbeler, *Análisis estructural*, Pearson, cap. 3.', en: 'Method of joints, determinacy and stability: R. C. Hibbeler, *Structural Analysis*, Pearson, ch. 3.' },
        ],
      }}
    />
  )
}

function LegendItem({ cls, label, dash, width = 2 }: { cls: string; label: string; dash?: string; width?: number }) {
  return (
    <li className="flex items-center gap-1.5">
      <svg width="28" height="10" viewBox="0 0 28 10" aria-hidden="true" className={cls}>
        <line x1="1" x2="27" y1="5" y2="5" stroke="currentColor" strokeWidth={width} strokeDasharray={dash} />
      </svg>
      {label}
    </li>
  )
}
