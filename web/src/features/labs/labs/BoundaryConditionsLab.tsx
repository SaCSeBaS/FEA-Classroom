import { useState, type ReactNode } from 'react'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import type { Localized } from '@/content/types'
import {
  BEAM_PROBLEM,
  BEAM_SUPPORTS,
  BEAM_SUPPORT_NODES,
  SUPPORT_LABEL,
  beamSupports,
  type BeamCounts,
  type BeamReaction,
  type BeamSupport,
  type MechanismKind,
  type SupportPosition,
} from '../compute/beamSupports'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import { Choice, NumberField, fieldError } from '../ui/fields'
import { fmt, fmtPct, texNum, fmtTrim } from '../ui/format'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, DEFORMED, LOAD, PinSupport, RollerSupport, Wall, niceScale } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'

const DEFAULTS = { w: 5 }
type Supports = Record<SupportPosition, BeamSupport>
const DEFAULT_SUPPORTS: Supports = { left: 'pin', mid: 'free', right: 'roller' }
const POSITIONS: SupportPosition[] = ['left', 'mid', 'right']
const MAX_COMPARE = 6

const POSITION_LABEL: Record<SupportPosition, Localized> = {
  left: { es: 'Extremo izquierdo', en: 'Left end' },
  mid: { es: 'Centro', en: 'Middle' },
  right: { es: 'Extremo derecho', en: 'Right end' },
}
const POSITION_SHORT: Record<SupportPosition, Localized> = {
  left: { es: 'izq.', en: 'left' },
  mid: { es: 'centro', en: 'mid' },
  right: { es: 'der.', en: 'right' },
}
const SUPPORT_DETAIL: Record<BeamSupport, Localized> = {
  free: { es: 'nada fijo', en: 'nothing fixed' },
  roller: { es: 'fija v', en: 'fixes v' },
  pin: { es: 'fija u, v', en: 'fixes u, v' },
  fixed: { es: 'fija u, v, θ', en: 'fixes u, v, θ' },
}

const MECH_TEXT: Record<MechanismKind, Localized> = {
  slide: {
    es: '**Deslizamiento axial.** Ningún apoyo impide el movimiento horizontal: la viga puede correrse a lo largo de su eje como un cajón. Con carga solo vertical parece inofensivo, pero el solver necesita una solución única y la mínima componente horizontal (o el redondeo) la movería sin límite. Arreglo: cambia un rodillo por una articulación.',
    en: '**Axial sliding.** No support stops horizontal motion: the beam can slide along its axis like a drawer. With vertical load only it looks harmless, but the solver needs a unique solution and the slightest horizontal component (or round-off) would move it without limit. Fix: change one roller to a pin.',
  },
  vertical: {
    es: '**Traslación vertical.** Nada impide que la viga entera suba o baje. Arreglo: agrega al menos un apoyo que fije $v$.',
    en: '**Vertical translation.** Nothing stops the whole beam moving up or down. Fix: add at least one support that fixes $v$.',
  },
  rotation: {
    es: '**Giro de cuerpo rígido.** Hay un punto que no se traslada, pero nada impide que la viga gire alrededor de él (un solo apoyo puntual). Arreglo: agrega un segundo apoyo alejado del primero, o convierte uno en empotramiento.',
    en: '**Rigid rotation.** One point cannot translate, but nothing stops the beam rotating about it (a single point support). Fix: add a second support away from the first, or make one of them fixed.',
  },
}

interface ClassicCase {
  name: Localized
  /** Closed-form mid-span deflection, mm (+ up). */
  mid: number
  tex: string
  /** Optional closed-form reaction to compare, N. */
  reaction?: { position: SupportPosition; value: number; tex: string; label: Localized }
}

/** Recognises the textbook cases among the solvable configurations. */
function classicCase(s: Supports, w: number): ClassicCase | null {
  const { L, E, I } = BEAM_PROBLEM
  const EI = E * I
  const simple = (x: BeamSupport) => x === 'pin' || x === 'roller'
  const q = w * L ** 4 / (384 * EI)
  if (s.mid === 'free') {
    if (simple(s.left) && simple(s.right))
      return { name: { es: 'Simplemente apoyada', en: 'Simply supported' }, mid: -5 * q, tex: '\\delta_{mid} = \\frac{5wL^4}{384EI}' }
    if (s.left === 'fixed' && s.right === 'fixed')
      return { name: { es: 'Empotrada en ambos extremos', en: 'Fixed at both ends' }, mid: -q, tex: '\\delta_{mid} = \\frac{wL^4}{384EI}' }
    if ((s.left === 'fixed' && s.right === 'free') || (s.left === 'free' && s.right === 'fixed'))
      return { name: { es: 'Voladizo (a media luz)', en: 'Cantilever (at mid-span)' }, mid: -17 * q, tex: '\\delta(L/2) = \\frac{17wL^4}{384EI}' }
    if ((s.left === 'fixed' && simple(s.right)) || (simple(s.left) && s.right === 'fixed'))
      return { name: { es: 'Voladizo apuntalado', en: 'Propped cantilever' }, mid: -2 * q, tex: '\\delta(L/2) = \\frac{wL^4}{192EI}' }
  }
  if (simple(s.mid) && simple(s.left) && simple(s.right))
    return {
      name: { es: 'Dos tramos iguales', en: 'Two equal spans' },
      mid: 0,
      tex: '\\delta_{mid} = 0',
      reaction: {
        position: 'mid',
        value: (5 / 8) * w * L,
        tex: 'R_{mid} = \\tfrac{5}{8}wL',
        label: { es: 'Reacción del apoyo central', en: 'Middle support reaction' },
      },
    }
  return null
}

interface Snapshot {
  supports: Supports
  w: number
  status: 'solved' | 'mechanism'
  mid: number
  reactions: BeamReaction[]
  indeterminacy: number
  mechanisms: number
}

export default function BoundaryConditionsLab({ mode, preset, caption }: LabProps) {
  const { t, L: Lz, lang } = useI18n()
  const inp = useLabInputs(DEFAULTS, preset)
  const [supports, setSupports] = useState<Supports>(DEFAULT_SUPPORTS)
  const [compare, setCompare] = useState<Snapshot[]>([])
  const out = beamSupports({ ...supports, w: inp.num.w })
  const r = out.ok ? out.result : null
  const solved = r && r.status === 'solved' ? r : null
  const mech = r && r.status === 'mechanism' ? r : null
  const counts = r?.counts
  const err = (f: string) => fieldError(out.issues, f, lang)
  const { L: span, E, A, I, elements } = BEAM_PROBLEM
  const le = span / elements

  const supportName = (s: BeamSupport) => Lz(SUPPORT_LABEL[s])
  const configText = (s: Supports) => POSITIONS.map((p) => `${Lz(POSITION_SHORT[p])}: ${supportName(s[p]).toLowerCase()}`).join(' · ')

  // --- rows -------------------------------------------------------------------
  const inputRows: ResultRow[] = [
    ...POSITIONS.map((p) => ({ key: p, label: Lz(POSITION_LABEL[p]), value: supportName(supports[p]) })),
    { key: 'w', label: Lz({ es: 'Carga distribuida (hacia abajo)', en: 'Distributed load (downward)' }), sym: 'w', value: inp.num.w, unit: 'N/mm' },
    { key: 'L', label: Lz({ es: 'Longitud', en: 'Length' }), sym: 'L', value: span, unit: 'mm' },
    { key: 'E', label: Lz({ es: 'Módulo de Young', en: "Young's modulus" }), sym: 'E', value: E, unit: 'MPa' },
    { key: 'A', label: Lz({ es: 'Área', en: 'Area' }), sym: 'A', value: A, unit: 'mm²' },
    { key: 'I', label: Lz({ es: 'Momento de inercia', en: 'Second moment of area' }), sym: 'I', value: I, unit: 'mm⁴' },
  ]

  const countRows = (c: BeamCounts): ResultRow[] => [
    {
      key: 'rankFull',
      label: Lz({ es: 'Rango de K sin apoyos', en: 'Rank of K without supports' }),
      value: `${c.rankFull} / ${c.dofs}`,
      note: Lz({ es: `${c.rigidBodyFull} modos de cuerpo rígido (2 traslaciones + 1 giro)`, en: `${c.rigidBodyFull} rigid-body modes (2 translations + 1 rotation)` }),
    },
    { key: 'r', label: Lz({ es: 'Restricciones (componentes de reacción)', en: 'Restraints (reaction components)' }), sym: 'r', value: String(c.restraints) },
    { key: 'free', label: Lz({ es: 'GDL libres', en: 'Free DOF' }), value: String(c.freeDofs) },
    {
      key: 'rankRed',
      label: Lz({ es: 'Rango de K reducida', en: 'Rank of reduced K' }),
      value: `${c.rankReduced} / ${c.freeDofs}`,
      strong: true,
      note: c.mechanisms > 0 ? Lz({ es: 'singular', en: 'singular' }) : Lz({ es: 'rango completo: invertible', en: 'full rank: invertible' }),
    },
    {
      key: 'mech',
      label: Lz({ es: 'Modos de cuerpo rígido restantes', en: 'Rigid-body modes left' }),
      sym: 'm',
      value: String(c.mechanisms),
      note: c.mechanisms > 0 ? Lz({ es: 'mecanismo', en: 'mechanism' }) : Lz({ es: 'estable', en: 'stable' }),
    },
    {
      key: 'dsi',
      label: Lz({ es: 'Grado de hiperestaticidad', en: 'Degree of static indeterminacy' }),
      sym: 'r - 3 + m',
      value: c.mechanisms > 0 ? '—' : String(c.indeterminacy),
      note:
        c.mechanisms > 0
          ? Lz({ es: 'no aplica: la viga es inestable', en: 'not applicable: the beam is unstable' })
          : c.indeterminacy === 0
            ? Lz({ es: 'isostática', en: 'statically determinate' })
            : Lz({ es: 'hiperestática', en: 'statically indeterminate' }),
    },
  ]

  const reactionRows: ResultRow[] = solved
    ? solved.reactions.flatMap((rc) => {
        const pos = Lz(POSITION_LABEL[rc.position])
        const rows: ResultRow[] = []
        if (rc.support !== 'roller') rows.push({ key: `Rx-${rc.position}`, label: `${pos}: Rx`, sym: `R_x`, value: rc.Rx, unit: 'N' })
        rows.push({ key: `Ry-${rc.position}`, label: `${pos}: Ry`, sym: `R_y`, value: rc.Ry, unit: 'N', note: Lz({ es: '+ hacia arriba', en: '+ upward' }) })
        if (rc.support === 'fixed') rows.push({ key: `M-${rc.position}`, label: `${pos}: M`, sym: 'M', value: rc.M, unit: 'N·mm', note: Lz({ es: '+ antihorario', en: '+ counter-clockwise' }) })
        return rows
      })
    : []

  const summaryRows: ResultRow[] = solved
    ? [
        { key: 'mid', label: Lz({ es: 'Flecha a media luz', en: 'Mid-span deflection' }), sym: 'v(L/2)', value: solved.midDeflection, unit: 'mm', strong: true, note: Lz({ es: '+ hacia arriba', en: '+ upward' }) },
        {
          key: 'max',
          label: Lz({ es: 'Flecha máxima', en: 'Largest deflection' }),
          sym: 'v_{max}',
          value: solved.maxDeflection.v,
          unit: 'mm',
          note: Lz({ es: `en x = ${fmt(solved.maxDeflection.x)} mm`, en: `at x = ${fmt(solved.maxDeflection.x)} mm` }),
        },
        { key: 'W', label: Lz({ es: 'Carga total', en: 'Total load' }), sym: 'wL', value: solved.totalLoad, unit: 'N' },
      ]
    : []

  const eqRows: ResultRow[] = solved
    ? [
        {
          key: 'sFy',
          label: Lz({ es: 'Suma de fuerzas verticales', en: 'Sum of vertical forces' }),
          sym: '\\Sigma F_y',
          value: solved.equilibrium.Fy,
          unit: 'N',
          note: Math.abs(solved.equilibrium.Fy) <= Math.max(Math.abs(solved.totalLoad), 1) * 1e-6 ? Lz({ es: '≈ 0: cumple', en: '≈ 0: satisfied' }) : Lz({ es: 'no se anula', en: 'not zero' }),
        },
        {
          key: 'sM',
          label: Lz({ es: 'Suma de momentos respecto al extremo izquierdo', en: 'Sum of moments about the left end' }),
          sym: '\\Sigma M_0',
          value: solved.equilibrium.M,
          unit: 'N·mm',
          note: Math.abs(solved.equilibrium.M) <= Math.max(Math.abs(solved.totalLoad) * span, 1) * 1e-6 ? Lz({ es: '≈ 0: cumple', en: '≈ 0: satisfied' }) : Lz({ es: 'no se anula', en: 'not zero' }),
        },
      ]
    : []

  const classic = solved ? classicCase(supports, inp.num.w) : null
  const classicRows: ResultRow[] = []
  if (solved && classic) {
    const diff = classic.mid === 0 ? Math.abs(solved.midDeflection) : Math.abs((solved.midDeflection - classic.mid) / classic.mid)
    classicRows.push(
      { key: 'fe', label: Lz({ es: 'MEF (4 elementos)', en: 'FEM (4 elements)' }), sym: 'v(L/2)', value: solved.midDeflection, unit: 'mm' },
      { key: 'cf', label: Lz({ es: 'Fórmula cerrada', en: 'Closed form' }), sym: classic.tex, value: classic.mid, unit: 'mm' },
      {
        key: 'diff',
        label: Lz({ es: 'Diferencia', en: 'Difference' }),
        value: classic.mid === 0 ? `${fmt(diff)} mm` : fmtPct(diff),
      },
    )
    if (classic.reaction) {
      const fe = solved.reactions.find((x) => x.position === classic.reaction!.position)?.Ry ?? NaN
      classicRows.push(
        { key: 'rfe', label: `${Lz(classic.reaction.label)} — ${Lz({ es: 'MEF', en: 'FEM' })}`, sym: 'R_{mid}', value: fe, unit: 'N' },
        { key: 'rcf', label: `${Lz(classic.reaction.label)} — ${Lz({ es: 'fórmula', en: 'formula' })}`, sym: classic.reaction.tex, value: classic.reaction.value, unit: 'N' },
      )
    }
  }

  // --- figure -----------------------------------------------------------------
  const VW = 480
  const x0 = 50
  const bl = 380
  const yb = 95
  const pxPerMm = bl / span
  const nodeX = (n: number) => x0 + n * le * pxPerMm
  const vmax = solved ? Math.max(...solved.curve.map(([, v]) => Math.abs(v))) : 0
  const scale = solved ? niceScale(vmax, pxPerMm, 40) : 1
  const wNum = inp.num.w
  const loadDown = !(Number.isFinite(wNum) && wNum < 0)
  const supportGlyph = (pos: SupportPosition) => {
    const s = supports[pos]
    const n = BEAM_SUPPORT_NODES[pos]
    const x = nodeX(n)
    const label = (
      <text key={`t-${pos}`} x={x} y={yb + 46} textAnchor="middle" className="fill-current text-[10px] text-ink-600 dark:text-ink-400">
        {s === 'free' ? '' : supportName(s)}
      </text>
    )
    let glyph: ReactNode = null
    if (s === 'pin') glyph = <PinSupport x={x} y={yb + 3} />
    else if (s === 'roller') glyph = <RollerSupport x={x} y={yb + 3} />
    else if (s === 'fixed') {
      if (pos === 'left') glyph = <Wall x={x} y={yb} h={48} side="right" />
      else if (pos === 'right') glyph = <Wall x={x} y={yb} h={48} side="left" />
      else
        glyph = (
          <g>
            <rect x={x - 7} y={yb - 12} width={14} height={24} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={1.5} />
            <line x1={x - 14} x2={x + 14} y1={yb + 26} y2={yb + 26} stroke="currentColor" strokeWidth={1.5} />
            <line x1={x} x2={x} y1={yb + 12} y2={yb + 26} stroke="currentColor" strokeWidth={1.5} />
          </g>
        )
    }
    return (
      <g key={pos}>
        {glyph}
        {label}
      </g>
    )
  }

  // Mechanism mode drawing: nodes shifted by the (normalised) mode.
  let modePath = ''
  if (mech) {
    const amp = 30
    const pts: string[] = []
    for (let n = 0; n <= elements; n++) {
      const u = mech.mode[3 * n]
      const v = mech.mode[3 * n + 1]
      pts.push(`${nodeX(n) + u * amp},${yb - v * amp}`)
    }
    modePath = pts.join(' ')
  }

  const figLabel = Lz({
    es: `Viga de ${fmt(span)} mm con 4 elementos y carga distribuida; apoyos: ${configText(supports)}. ${
      solved ? `Deformada en línea discontinua, amplificada ×${fmtTrim(scale)}.` : mech ? 'Es un mecanismo: en línea discontinua, el modo de cuerpo rígido.' : ''
    }`,
    en: `${fmt(span)} mm beam with 4 elements and a distributed load; supports: ${configText(supports)}. ${
      solved ? `Deformed shape dashed, magnified ×${fmtTrim(scale)}.` : mech ? 'It is a mechanism: dashed, the rigid-body mode.' : ''
    }`,
  })

  const figure = (
    <>
      <svg viewBox={`0 0 ${VW} 160`} className="h-auto w-full" role="img" aria-label={figLabel}>
        {/* distributed load */}
        {Number.isFinite(wNum) && wNum !== 0 && (
          <g className={LOAD}>
            <line x1={x0} x2={x0 + bl} y1={loadDown ? 40 : yb + 55} y2={loadDown ? 40 : yb + 55} stroke="currentColor" strokeWidth={1.5} />
            {Array.from({ length: 11 }, (_, i) => {
              const x = x0 + (bl * i) / 10
              return loadDown ? (
                <Arrow key={i} x1={x} y1={40} x2={x} y2={yb - 6} head={6} width={1.25} />
              ) : (
                <Arrow key={i} x1={x} y1={yb + 55} x2={x} y2={yb + 6} head={6} width={1.25} />
              )
            })}
            <text x={x0 + bl} y={loadDown ? 32 : yb + 68} textAnchor="end" className="fill-current text-[11px] font-semibold">
              {`w = ${fmt(Math.abs(wNum))} N/mm`}
            </text>
          </g>
        )}
        <g className="text-ink-600 dark:text-ink-400">{POSITIONS.map(supportGlyph)}</g>
        {/* beam */}
        <line x1={x0} x2={x0 + bl} y1={yb} y2={yb} stroke="currentColor" strokeWidth={4} className="text-ink-700 dark:text-ink-300" />
        {Array.from({ length: elements + 1 }, (_, n) => (
          <g key={n}>
            <circle cx={nodeX(n)} cy={yb} r={3.5} className="fill-white stroke-current text-ink-800 dark:fill-ink-900 dark:text-ink-200" strokeWidth={1.5} />
            <text x={nodeX(n) + 6} y={yb - 8} className="fill-current text-[10px] text-ink-500 dark:text-ink-400">
              {n + 1}
            </text>
          </g>
        ))}
        {solved && (
          <g className={DEFORMED}>
            <polyline
              points={solved.curve.map(([x, v]) => `${x0 + x * pxPerMm},${yb - v * pxPerMm * scale}`).join(' ')}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeDasharray="6 4"
            />
          </g>
        )}
        {mech && (
          <g className={DEFORMED}>
            <polyline points={modePath} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="6 4" />
          </g>
        )}
      </svg>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-700 dark:text-ink-300">
        <LegendItem cls="text-ink-700 dark:text-ink-300" width={3.5} label={Lz({ es: 'Viga sin deformar (nodos 1–5)', en: 'Undeformed beam (nodes 1–5)' })} />
        {solved && <LegendItem cls={DEFORMED} dash="6 4" label={t('labs.scale', { s: fmtTrim(scale) })} />}
        {mech && <LegendItem cls={DEFORMED} dash="6 4" label={Lz({ es: 'Modo de cuerpo rígido (amplitud arbitraria)', en: 'Rigid-body mode (arbitrary amplitude)' })} />}
        <LegendItem cls={LOAD} label={Lz({ es: 'Carga distribuida w', en: 'Distributed load w' })} />
      </ul>
    </>
  )

  // --- inputs -----------------------------------------------------------------
  const inputs = (
    <div className="space-y-4">
      {POSITIONS.map((p) => (
        <Choice
          key={p}
          legend={Lz(POSITION_LABEL[p])}
          value={supports[p]}
          compact
          onChange={(v) => setSupports((s) => ({ ...s, [p]: v }))}
          options={BEAM_SUPPORTS.map((s) => ({ value: s, label: supportName(s), detail: Lz(SUPPORT_DETAIL[s]) }))}
        />
      ))}
      <NumberField
        label={Lz({ es: 'Carga distribuida (hacia abajo)', en: 'Distributed load (downward)' })}
        sym="w"
        unit="N/mm"
        value={inp.raw.w}
        onChange={(v) => inp.set('w', v)}
        error={err('w')}
        slider={{ min: 0, max: 20, step: 0.5 }}
      />
      <p className="text-xs leading-5 text-ink-600 dark:text-ink-400">
        <InlineText
          text={Lz({
            es: `Datos fijos (ilustrativos): $L = ${texNum(span)}$ mm, $E = ${texNum(E)}$ MPa, $A = ${texNum(A)}$ mm², $I = 1.0\\times10^{6}$ mm⁴; ${elements} elementos viga de Euler–Bernoulli con GDL $(u, v, \\theta)$ por nodo.`,
            en: `Fixed data (illustrative): $L = ${texNum(span)}$ mm, $E = ${texNum(E)}$ MPa, $A = ${texNum(A)}$ mm², $I = 1.0\\times10^{6}$ mm⁴; ${elements} Euler–Bernoulli beam elements with $(u, v, \\theta)$ DOF per node.`,
          })}
        />
      </p>
    </div>
  )

  // --- results ----------------------------------------------------------------
  const mechBlock = mech && (
    <div className="space-y-2 rounded-lg border border-dashed border-ink-300 p-3 text-sm leading-6 text-ink-700 dark:border-ink-700 dark:text-ink-300">
      <p>
        <InlineText text={Lz(MECH_TEXT[mech.kind])} />
      </p>
      <p>
        <InlineText
          text={Lz({
            es: 'Un modo de cuerpo rígido es un vector $\\mathbf{u} \\neq 0$ con $\\mathbf{K}_r\\mathbf{u} = 0$: la estructura se mueve sin deformarse, sin energía. Por eso $\\det \\mathbf{K}_r = 0$ y no existe solución única. SOLIDWORKS Simulation ofrece en las opciones del estudio estabilizar con resortes blandos, pero eso solo esconde el problema: lo correcto es restringir bien.',
            en: 'A rigid-body mode is a vector $\\mathbf{u} \\neq 0$ with $\\mathbf{K}_r\\mathbf{u} = 0$: the structure moves without deforming, at no energy. That is why $\\det \\mathbf{K}_r = 0$ and there is no unique solution. SOLIDWORKS Simulation offers a study option to stabilise the model with soft springs, but that only hides the problem: the right fix is to restrain it properly.',
          })}
        />
      </p>
    </div>
  )

  const reactionTable = solved && (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[20rem] text-sm">
        <caption className="mb-2 text-left text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
          {Lz({ es: 'Reacciones', en: 'Reactions' })}
        </caption>
        <thead>
          <tr className="border-b border-ink-200 text-left text-xs text-ink-500 dark:border-ink-700 dark:text-ink-400">
            <th scope="col" className="py-1 pr-2 font-medium">{Lz({ es: 'Apoyo', en: 'Support' })}</th>
            <th scope="col" className="py-1 pr-2 text-right font-medium">Rx (N)</th>
            <th scope="col" className="py-1 pr-2 text-right font-medium">Ry (N)</th>
            <th scope="col" className="py-1 text-right font-medium">M (N·mm)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
          {solved.reactions.map((rc) => (
            <tr key={rc.position}>
              <th scope="row" className="py-1 pr-2 text-left font-normal">
                {Lz(POSITION_LABEL[rc.position])}
                <span className="block text-xs text-ink-500 dark:text-ink-400">{supportName(rc.support)}</span>
              </th>
              <td className="py-1 pr-2 text-right font-mono tabular-nums">{rc.support === 'roller' ? '—' : fmt(rc.Rx)}</td>
              <td className="py-1 pr-2 text-right font-mono tabular-nums">{fmt(rc.Ry)}</td>
              <td className="py-1 text-right font-mono tabular-nums">{rc.support === 'fixed' ? fmt(rc.M) : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">
        {Lz({ es: '— = esa componente no está restringida. Ry + hacia arriba; M + antihorario.', en: '— = that component is not restrained. Ry + upward; M + counter-clockwise.' })}
      </p>
    </div>
  )

  const results = solved ? (
    <div className="space-y-4">
      <ResultTable rows={summaryRows} />
      {reactionTable}
      <ResultTable rows={eqRows} caption={Lz({ es: 'Comprobación de equilibrio', en: 'Equilibrium check' })} />
      <ResultTable rows={countRows(solved.counts)} caption={Lz({ es: 'Rango y restricciones', en: 'Rank and restraints' })} />
    </div>
  ) : mech ? (
    <div className="space-y-4">
      {mechBlock}
      <ResultTable rows={countRows(mech.counts)} caption={Lz({ es: 'Rango y restricciones', en: 'Rank and restraints' })} />
    </div>
  ) : null

  // --- comparison ---------------------------------------------------------------
  const addSnapshot = () => {
    if (!r || !Number.isFinite(inp.num.w)) return
    const snap: Snapshot = {
      supports: { ...supports },
      w: inp.num.w,
      status: r.status,
      mid: solved ? solved.midDeflection : NaN,
      reactions: solved ? solved.reactions : [],
      indeterminacy: r.counts.indeterminacy,
      mechanisms: r.counts.mechanisms,
    }
    setCompare((c) => [...c, snap].slice(-MAX_COMPARE))
  }
  const reactionSummary = (s: Snapshot) =>
    s.reactions
      .map((rc) => {
        const parts = [`Ry ${fmt(rc.Ry)} N`]
        if (rc.support === 'fixed') parts.push(`M ${fmt(rc.M)} N·mm`)
        return `${Lz(POSITION_SHORT[rc.position])}: ${parts.join(', ')}`
      })
      .join('; ')

  const comparison = (
    <MoreCard mode={mode} title={Lz({ es: 'Compara configuraciones', en: 'Compare configurations' })}>
      <p className="mb-2 text-sm text-ink-700 dark:text-ink-300">
        {Lz({
          es: `Agrega la configuración actual y cambia los apoyos: verás cómo cambian la flecha, las reacciones y la hiperestaticidad (hasta ${MAX_COMPARE} filas).`,
          en: `Add the current configuration and change the supports: you will see how the deflection, reactions and indeterminacy change (up to ${MAX_COMPARE} rows).`,
        })}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-secondary px-3 py-1.5" onClick={addSnapshot} disabled={!r}>
          {Lz({ es: 'Agregar a la comparación', en: 'Add to comparison' })}
        </button>
        <button type="button" className="btn-ghost px-3 py-1.5" onClick={() => setCompare([])} disabled={compare.length === 0}>
          {Lz({ es: 'Vaciar', en: 'Clear' })}
        </button>
      </div>
      {compare.length > 0 && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-sm">
            <thead>
              <tr className="border-b border-ink-200 text-left text-xs text-ink-500 dark:border-ink-700 dark:text-ink-400">
                <th scope="col" className="py-1 pr-2 font-medium">{Lz({ es: 'Apoyos', en: 'Supports' })}</th>
                <th scope="col" className="py-1 pr-2 text-right font-medium">w (N/mm)</th>
                <th scope="col" className="py-1 pr-2 text-right font-medium">v(L/2) (mm)</th>
                <th scope="col" className="py-1 pr-2 font-medium">{Lz({ es: 'Reacciones', en: 'Reactions' })}</th>
                <th scope="col" className="py-1 font-medium">{Lz({ es: 'Estado', en: 'State' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
              {compare.map((s, i) => (
                <tr key={i} className="align-top">
                  <th scope="row" className="py-1 pr-2 text-left text-xs font-normal">
                    {configText(s.supports)}
                  </th>
                  <td className="py-1 pr-2 text-right font-mono tabular-nums">{fmt(s.w)}</td>
                  <td className="py-1 pr-2 text-right font-mono tabular-nums">{s.status === 'solved' ? fmt(s.mid) : '—'}</td>
                  <td className="py-1 pr-2 text-xs">{s.status === 'solved' ? reactionSummary(s) : '—'}</td>
                  <td className="py-1 text-xs">
                    {s.status === 'mechanism'
                      ? Lz({ es: `mecanismo (${s.mechanisms} modo/s)`, en: `mechanism (${s.mechanisms} mode/s)` })
                      : s.indeterminacy === 0
                        ? Lz({ es: 'isostática', en: 'determinate' })
                        : Lz({ es: `hiperestática, grado ${s.indeterminacy}`, en: `indeterminate, degree ${s.indeterminacy}` })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </MoreCard>
  )

  const more = (
    <>
      {classic && (
        <MoreCard mode={mode} title={Lz({ es: `Caso clásico: ${Lz(classic.name)}`, en: `Classic case: ${Lz(classic.name)}` })}>
          <ResultTable rows={classicRows} />
          <p className="mt-2 text-sm text-ink-700 dark:text-ink-300">
            <InlineText
              text={Lz({
                es: 'Con carga uniforme y cargas nodales consistentes, los elementos viga cúbicos (Hermite) reproducen la flecha exacta en los nodos: la diferencia es solo redondeo. Entre nodos y en los momentos internos sí hay error de discretización.',
                en: 'With a uniform load and consistent nodal loads, cubic (Hermite) beam elements reproduce the exact deflection at the nodes: the difference is only round-off. Between nodes and in the internal moments there is discretisation error.',
              })}
            />
          </p>
        </MoreCard>
      )}
      {comparison}
    </>
  )

  const exportRows = () => {
    const res = t('labs.csvResult')
    const rows = [...toCsvRows(t('labs.csvInput'), inputRows)]
    if (counts) rows.push(...toCsvRows(res, countRows(counts)))
    if (solved) rows.push(...toCsvRows(res, summaryRows), ...toCsvRows(res, reactionRows), ...toCsvRows(res, eqRows), ...toCsvRows(res, classicRows))
    if (mech) rows.push({ section: res, name: Lz({ es: 'Tipo de mecanismo', en: 'Mechanism type' }), value: mech.kind })
    return rows
  }

  return (
    <LabFrame
      id="boundary-conditions"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={results}
      issues={out.issues}
      more={more}
      onReset={() => {
        inp.reset()
        setSupports(DEFAULT_SUPPORTS)
        setCompare([])
      }}
      exportRows={exportRows}
      params={{ w: inp.num.w }}
      theory={{
        equations: [
          {
            label: { es: 'Elemento viga-columna (axial + flexión), longitud $\\ell$:', en: 'Beam-column element (axial + bending), length $\\ell$:' },
            tex: '\\mathbf{k}_{axial} = \\frac{EA}{\\ell}\\begin{bmatrix}1 & -1\\\\-1 & 1\\end{bmatrix},\\quad \\mathbf{k}_{flex} = \\frac{EI}{\\ell^3}\\begin{bmatrix}12 & 6\\ell & -12 & 6\\ell\\\\ 6\\ell & 4\\ell^2 & -6\\ell & 2\\ell^2\\\\ -12 & -6\\ell & 12 & -6\\ell\\\\ 6\\ell & 2\\ell^2 & -6\\ell & 4\\ell^2\\end{bmatrix}',
          },
          { label: { es: 'Cargas nodales consistentes para $w$ hacia abajo:', en: 'Consistent nodal loads for downward $w$:' }, tex: '\\mathbf{f}_e = -w\\left[\\tfrac{\\ell}{2},\\ \\tfrac{\\ell^2}{12},\\ \\tfrac{\\ell}{2},\\ -\\tfrac{\\ell^2}{12}\\right]^{\\mathsf T}' },
          { label: { es: 'Mecanismos e hiperestaticidad:', en: 'Mechanisms and indeterminacy:' }, tex: 'm = n_{libres} - \\operatorname{rango}(\\mathbf{K}_r),\\qquad \\text{GH} = r - 3 + m' },
        ],
        assumptions: [
          { es: 'Teoría de Euler–Bernoulli: secciones planas y perpendiculares al eje; se desprecia la deformación por cortante.', en: 'Euler–Bernoulli theory: plane sections stay perpendicular to the axis; shear deformation is neglected.' },
          { es: 'Material elástico lineal y pequeños desplazamientos (la fuerza axial no cambia la rigidez a flexión).', en: 'Linear elastic material and small displacements (axial force does not change the bending stiffness).' },
          { es: 'Apoyos ideales y puntuales: totalmente rígidos en las direcciones que restringen y totalmente libres en las demás.', en: 'Ideal point supports: fully rigid in the directions they restrain and fully free in the others.' },
          { es: 'Carga uniforme sobre toda la longitud; $E$, $A$ e $I$ constantes.', en: 'Uniform load over the full length; constant $E$, $A$ and $I$.' },
        ],
        domain: [
          { es: '$w$ finito de cualquier signo (negativo = hacia arriba).', en: 'Finite $w$ of either sign (negative = upward).' },
          { es: 'Apoyos solo en los nodos 1, 3 y 5; 4 elementos de igual longitud.', en: 'Supports at nodes 1, 3 and 5 only; 4 equal elements.' },
          { es: 'Rango calculado numéricamente con tolerancia relativa $10^{-10}$.', en: 'Rank computed numerically with relative tolerance $10^{-10}$.' },
        ],
        sources: [
          { es: 'Elemento viga y ensamblaje: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, cap. 4.', en: 'Beam element and assembly: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, ch. 4.' },
          { es: 'Determinación y estabilidad: R. C. Hibbeler, *Análisis estructural*, Pearson, cap. 2.', en: 'Determinacy and stability: R. C. Hibbeler, *Structural Analysis*, Pearson, ch. 2.' },
          { es: 'Flechas de casos clásicos: J. M. Gere y B. J. Goodno, *Mecánica de materiales*, Cengage, apéndice de deflexiones de vigas.', en: 'Classic-case deflections: J. M. Gere and B. J. Goodno, *Mechanics of Materials*, Cengage, beam-deflection appendix.' },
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
