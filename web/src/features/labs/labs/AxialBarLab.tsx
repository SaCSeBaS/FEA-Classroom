import { useState } from 'react'
import InlineText from '@/components/content/InlineText'
import { DisplayMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import { axialBar } from '../compute/axialBar'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import { NumberField, fieldError } from '../ui/fields'
import { fmtTrim, texNum } from '../ui/format'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, DEFORMED, Dim, FigLegend, LOAD, Wall, niceScale } from '../ui/svg'
import { parseInput, useLabInputs } from '../ui/useLabInputs'

type EUnit = 'MPa' | 'GPa'
const DEFAULTS = { E: 200_000, A: 100, L: 1000, F: 10_000 }

export default function AxialBarLab({ mode, preset, caption }: LabProps) {
  const { t, L: Lz, lang } = useI18n()
  const inp = useLabInputs(DEFAULTS, preset)
  const [eUnit, setEUnit] = useState<EUnit>('MPa')
  const E_MPa = eUnit === 'GPa' ? inp.num.E * 1000 : inp.num.E
  const out = axialBar({ E: E_MPa, A: inp.num.A, L: inp.num.L, F: inp.num.F })
  const r = out.ok ? out.result : null
  const err = (f: string) => fieldError(out.issues, f, lang)

  const switchUnit = (u: EUnit) => {
    if (u === eUnit) return
    const v = parseInput(inp.raw.E)
    if (Number.isFinite(v)) inp.set('E', String(Number((u === 'GPa' ? v / 1000 : v * 1000).toPrecision(12))))
    setEUnit(u)
  }

  const inputRows: ResultRow[] = [
    { key: 'E', label: Lz({ es: 'Módulo de Young', en: "Young's modulus" }), sym: 'E', value: E_MPa, unit: 'MPa' },
    { key: 'A', label: Lz({ es: 'Área', en: 'Area' }), sym: 'A', value: inp.num.A, unit: 'mm²' },
    { key: 'L', label: Lz({ es: 'Longitud', en: 'Length' }), sym: 'L', value: inp.num.L, unit: 'mm' },
    { key: 'F', label: Lz({ es: 'Fuerza axial', en: 'Axial force' }), sym: 'F', value: inp.num.F, unit: 'N' },
  ]
  const resultRows: ResultRow[] = r
    ? [
        { key: 'delta', label: Lz({ es: 'Alargamiento', en: 'Elongation' }), sym: '\\delta', value: r.delta, unit: 'mm', strong: true },
        { key: 'eps', label: Lz({ es: 'Deformación unitaria', en: 'Strain' }), sym: '\\varepsilon', value: r.strain, unit: '—' },
        {
          key: 'sigma',
          label: Lz({ es: 'Esfuerzo normal', en: 'Normal stress' }),
          sym: '\\sigma',
          value: r.stress,
          unit: 'MPa',
          strong: true,
          note: r.stress > 0 ? Lz({ es: 'tracción', en: 'tension' }) : r.stress < 0 ? Lz({ es: 'compresión', en: 'compression' }) : undefined,
        },
        { key: 'k', label: Lz({ es: 'Rigidez axial', en: 'Axial stiffness' }), sym: 'k = EA/L', value: r.k, unit: 'N/mm' },
      ]
    : []

  // --- figure -------------------------------------------------------------
  const W = 420
  const x0 = 40
  const len = 280
  const y = 70
  const hBar = Math.max(10, Math.min(40, Number.isFinite(inp.num.A) && inp.num.A > 0 ? 4 * Math.sqrt(inp.num.A) / 2 : 20))
  const pxPerMm = len / (Number.isFinite(inp.num.L) && inp.num.L > 0 ? inp.num.L : 1)
  const scale = r ? niceScale(Math.abs(r.delta), pxPerMm, 50) : 1
  const dPx = r ? Math.max(-len * 0.4, Math.min(80, r.delta * pxPerMm * scale)) : 0
  const Fsign = Number.isFinite(inp.num.F) && inp.num.F < 0 ? -1 : 1
  const figure = (
    <>
      <svg viewBox={`0 0 ${W} 140`} className="h-auto w-full" role="img" aria-label={Lz({
        es: `Barra empotrada a la izquierda, con fuerza axial ${Fsign > 0 ? 'de tracción' : 'de compresión'} en el extremo derecho; en línea discontinua, la barra deformada amplificada ×${fmtTrim(scale)}.`,
        en: `Bar fixed on the left with an axial ${Fsign > 0 ? 'tensile' : 'compressive'} force on the right end; dashed, the deformed bar magnified ×${fmtTrim(scale)}.`,
      })}>
        <Wall x={x0} y={y} h={70} side="right" />
        <rect x={x0} y={y - hBar / 2} width={len} height={hBar} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.5} />
        {r && (
          <g className={DEFORMED}>
            <rect x={x0} y={y - hBar / 2 - 3} width={len + dPx} height={hBar + 6} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="6 4" />
          </g>
        )}
        <Arrow
          className={LOAD}
          x1={Fsign > 0 ? x0 + len + Math.max(dPx, 0) + 6 : x0 + len + Math.max(dPx, 0) + 62}
          y1={y}
          x2={Fsign > 0 ? x0 + len + Math.max(dPx, 0) + 62 : x0 + len + Math.max(dPx, 0) + 6}
          y2={y}
        />
        <text x={x0 + len + 40} y={y - 12} textAnchor="middle" className={`fill-current text-[12px] font-semibold ${LOAD}`}>
          F
        </text>
        <Dim x1={x0} x2={x0 + len} y={y + hBar / 2 + 22} label={`L = ${fmtTrim(inp.num.L)} mm`} />
        <text x={x0 + len / 2} y={y + 4} textAnchor="middle" className="fill-current text-[11px]">
          E, A
        </text>
      </svg>
      <FigLegend
        items={[
          { label: Lz({ es: 'Barra sin deformar', en: 'Undeformed bar' }) },
          { label: t('labs.scale', { s: fmtTrim(scale) }), dashed: true, className: DEFORMED },
          { label: Lz({ es: 'Fuerza aplicada', en: 'Applied force' }), className: LOAD },
        ]}
      />
    </>
  )

  const unitSelect = (
    <select
      aria-label={Lz({ es: 'Unidad de E', en: 'Unit of E' })}
      className="select w-24 shrink-0"
      value={eUnit}
      onChange={(e) => switchUnit(e.target.value as EUnit)}
    >
      <option value="MPa">MPa</option>
      <option value="GPa">GPa</option>
    </select>
  )

  const inputs = (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <NumberField
          label={Lz({ es: 'Módulo de Young', en: "Young's modulus" })}
          sym="E"
          value={inp.raw.E}
          onChange={(v) => inp.set('E', v)}
          error={err('E')}
          unitSlot={unitSelect}
          hint={Lz({
            es: `El cálculo usa $E = ${texNum(E_MPa)}$ MPa $= ${texNum(E_MPa / 1000)}$ GPa.`,
            en: `The calculation uses $E = ${texNum(E_MPa)}$ MPa $= ${texNum(E_MPa / 1000)}$ GPa.`,
          })}
        />
      </div>
      <NumberField label={Lz({ es: 'Área', en: 'Area' })} sym="A" unit="mm²" value={inp.raw.A} onChange={(v) => inp.set('A', v)} error={err('A')} slider={{ min: 10, max: 2000, step: 10 }} />
      <NumberField label={Lz({ es: 'Longitud', en: 'Length' })} sym="L" unit="mm" value={inp.raw.L} onChange={(v) => inp.set('L', v)} error={err('L')} slider={{ min: 50, max: 5000, step: 50 }} />
      <div className="sm:col-span-2">
        <NumberField
          label={Lz({ es: 'Fuerza axial', en: 'Axial force' })}
          sym="F"
          unit="N"
          value={inp.raw.F}
          onChange={(v) => inp.set('F', v)}
          error={err('F')}
          slider={{ min: -50_000, max: 50_000, step: 500 }}
          hint={Lz({ es: 'Positiva = tracción, negativa = compresión.', en: 'Positive = tension, negative = compression.' })}
        />
      </div>
    </div>
  )

  const trap = r && (
    <div className="mt-3 rounded-lg border border-dashed border-ink-300 p-3 text-sm leading-6 text-ink-700 dark:border-ink-700 dark:text-ink-300">
      <InlineText
        text={Lz({
          es: `**La trampa de las unidades.** $${texNum(E_MPa)}$ MPa $= ${texNum(E_MPa / 1000)}$ GPa. Si el programa espera MPa y escribes $${texNum(E_MPa / 1000)}$ pensando en GPa, la barra queda mil veces más flexible: $\\delta = ${texNum(r.deltaIfGpaTypedAsMpa)}$ mm en vez de $${texNum(r.delta)}$ mm. Anota siempre la unidad y la fuente de cada propiedad.`,
          en: `**The unit trap.** $${texNum(E_MPa)}$ MPa $= ${texNum(E_MPa / 1000)}$ GPa. If the software expects MPa and you type $${texNum(E_MPa / 1000)}$ thinking in GPa, the bar becomes a thousand times too flexible: $\\delta = ${texNum(r.deltaIfGpaTypedAsMpa)}$ mm instead of $${texNum(r.delta)}$ mm. Always record the unit and source of every property.`,
        })}
      />
    </div>
  )

  const more = r && (
    <MoreCard mode={mode} title={Lz({ es: 'La barra como elemento finito', en: 'The bar as a finite element' })}>
      <p className="text-sm text-ink-700 dark:text-ink-300">
        <InlineText
          text={Lz({
            es: 'La misma barra es un elemento de dos nodos. Su matriz de rigidez usa $k = EA/L$:',
            en: 'The same bar is a two-node element. Its stiffness matrix uses $k = EA/L$:',
          })}
        />
      </p>
      <DisplayMath
        tex={`\\mathbf{k}_e = \\frac{EA}{L}\\begin{bmatrix}1 & -1\\\\-1 & 1\\end{bmatrix} = \\begin{bmatrix}${texNum(r.k)} & ${texNum(-r.k)}\\\\${texNum(-r.k)} & ${texNum(r.k)}\\end{bmatrix}\\ \\text{N/mm}`}
      />
      <p className="text-sm text-ink-700 dark:text-ink-300">
        <InlineText
          text={Lz({
            es: 'Con el nodo 1 fijo, $k\\,u_2 = F$ da $u_2 = F/k = \\delta$: el MEF reproduce la fórmula exacta para una barra prismática con carga en el extremo.',
            en: 'With node 1 fixed, $k\\,u_2 = F$ gives $u_2 = F/k = \\delta$: FEM reproduces the exact formula for a prismatic bar loaded at its end.',
          })}
        />
      </p>
    </MoreCard>
  )

  return (
    <LabFrame
      id="axial-bar"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={
        r ? (
          <>
            <ResultTable rows={resultRows} />
            {trap}
          </>
        ) : null
      }
      issues={out.issues}
      more={more || undefined}
      onReset={() => {
        inp.reset()
        setEUnit('MPa')
      }}
      exportRows={() => [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]}
      params={{ E: E_MPa, A: inp.num.A, L: inp.num.L, F: inp.num.F }}
      theory={{
        equations: [
          { tex: '\\delta = \\frac{FL}{EA},\\qquad \\varepsilon = \\frac{\\delta}{L} = \\frac{\\sigma}{E},\\qquad \\sigma = \\frac{F}{A},\\qquad k = \\frac{EA}{L}' },
        ],
        assumptions: [
          { es: 'Material elástico lineal, homogéneo e isótropo (ley de Hooke).', en: 'Linear elastic, homogeneous, isotropic material (Hooke’s law).' },
          { es: 'Barra prismática: $A$ y $E$ constantes en toda la longitud.', en: 'Prismatic bar: $A$ and $E$ constant along the length.' },
          { es: 'La fuerza actúa sobre el eje centroidal; no hay flexión.', en: 'The force acts along the centroidal axis; there is no bending.' },
          { es: 'Esfuerzo uniforme en la sección, lejos de los puntos de carga y de apoyo (principio de Saint-Venant).', en: 'Uniform stress over the section, away from load and support points (Saint-Venant’s principle).' },
          { es: 'Pequeñas deformaciones.', en: 'Small strains.' },
        ],
        domain: [
          { es: '$E > 0$, $A > 0$, $L > 0$; $F$ de cualquier signo.', en: '$E > 0$, $A > 0$, $L > 0$; $F$ of either sign.' },
          { es: 'Válido mientras $|\\sigma|$ no supere el límite de proporcionalidad del material (para aceros, $|\\varepsilon| \\lesssim 0.001$–$0.002$).', en: 'Valid while $|\\sigma|$ stays below the material’s proportional limit (for steels, $|\\varepsilon| \\lesssim 0.001$–$0.002$).' },
          { es: 'En compresión no considera el pandeo.', en: 'In compression it does not account for buckling.' },
        ],
        sources: [
          { es: 'Ley de Hooke y barra con carga axial: J. M. Gere y B. J. Goodno, *Mecánica de materiales*, Cengage, cap. 2.', en: 'Hooke’s law and axially loaded bars: J. M. Gere and B. J. Goodno, *Mechanics of Materials*, Cengage, ch. 2.' },
          { es: 'Elemento barra de dos nodos: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, cap. 3.', en: 'Two-node bar element: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, ch. 3.' },
        ],
      }}
    />
  )
}
