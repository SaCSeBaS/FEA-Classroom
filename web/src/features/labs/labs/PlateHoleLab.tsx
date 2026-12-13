import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { PLATE_HOLE_MAX_RATIO, heywoodKt, pilkeyKt, plateHole } from '../compute/plateHole'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import { NumberField, fieldError } from '../ui/fields'
import { fmt, fmtPct, fmtTrim } from '../ui/format'
import LineChart from '../ui/LineChart'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, DEFORMED, FigLegend, LOAD } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'

const DEFAULTS = { W: 50, d: 10, t: 5, F: 10_000 }

export default function PlateHoleLab({ mode, preset, caption }: LabProps) {
  const { t, L, lang } = useI18n()
  const inp = useLabInputs(DEFAULTS, preset)
  const v = inp.num
  const out = plateHole(v)
  const r = out.ok ? out.result : null
  const err = (f: string) => fieldError(out.issues, f, lang)

  const inputRows: ResultRow[] = [
    { key: 'W', label: L({ es: 'Ancho de la placa', en: 'Plate width' }), sym: 'W', value: v.W, unit: 'mm' },
    { key: 'd', label: L({ es: 'Diámetro del agujero', en: 'Hole diameter' }), sym: 'd', value: v.d, unit: 'mm' },
    { key: 't', label: L({ es: 'Espesor', en: 'Thickness' }), sym: 't', value: v.t, unit: 'mm' },
    { key: 'F', label: L({ es: 'Fuerza de tracción', en: 'Tensile force' }), sym: 'F', value: v.F, unit: 'N' },
  ]
  const resultRows: ResultRow[] = r
    ? [
        { key: 'ratio', label: L({ es: 'Relación diámetro/ancho', en: 'Diameter/width ratio' }), sym: 'd/W', value: r.ratio, sig: 3 },
        { key: 'An', label: L({ es: 'Área neta', en: 'Net area' }), sym: '(W-d)\\,t', value: r.netArea, unit: 'mm²' },
        { key: 'sn', label: L({ es: 'Esfuerzo nominal neto', en: 'Net nominal stress' }), sym: '\\sigma_{nom}', value: r.sigmaNet, unit: 'MPa' },
        { key: 'sg', label: L({ es: 'Esfuerzo nominal bruto', en: 'Gross nominal stress' }), sym: '\\sigma_{g} = F/(Wt)', value: r.sigmaGross, unit: 'MPa' },
        { key: 'Kt', label: L({ es: 'Factor de concentración (neto, Heywood)', en: 'Concentration factor (net, Heywood)' }), sym: 'K_t', value: r.Kt, sig: 4, strong: true },
        { key: 'Ktg', label: L({ es: 'Factor referido a la sección bruta', en: 'Factor based on the gross section' }), sym: 'K_{t,g}', value: r.KtGross, sig: 4 },
        { key: 'smax', label: L({ es: 'Esfuerzo máximo en el borde del agujero', en: 'Peak stress at the hole edge' }), sym: '\\sigma_{max} = K_t\\,\\sigma_{nom}', value: r.sigmaMax, unit: 'MPa', strong: true },
        {
          key: 'check',
          label: L({ es: 'Contraste: polinomio de Pilkey', en: 'Cross-check: Pilkey polynomial' }),
          sym: 'K_t',
          value: r.KtPilkey,
          sig: 4,
          note: L({ es: `difiere ${fmtPct(Math.abs(r.Kt - r.KtPilkey) / r.KtPilkey, 2)}`, en: `differs by ${fmtPct(Math.abs(r.Kt - r.KtPilkey) / r.KtPilkey, 2)}` }),
        },
      ]
    : []

  // --- figure ---------------------------------------------------------------
  const Wv = 480
  const cx = 200
  const cy = 95
  const plateH = 130 // drawn width W
  const plateL = 260
  const ratio = r ? r.ratio : 0.2
  const rad = (Math.min(ratio, 0.95) * plateH) / 2
  // Schematic σx along the net section, from the hole edge (y = a) to the plate edge (y = W/2).
  // Kirsch infinite-plate shape, rescaled so the peak equals σ_max: qualitative only.
  const a = Math.max(rad, 1)
  const kirsch = (y: number) => 1 + (a * a) / (2 * y * y) + (3 * a ** 4) / (2 * y ** 4)
  const peakPx = 70
  const profile: string[] = []
  for (let i = 0; i <= 24; i++) {
    const y = a + ((plateH / 2 - a) * i) / 24
    const s = kirsch(y) / 3 // 1 at the hole edge
    profile.push(`${cx + 6 + s * peakPx},${cy - y}`)
  }
  const nomPx = r ? (r.sigmaNet / r.sigmaMax) * peakPx : 0
  const figure = (
    <>
      <svg
        viewBox={`0 0 ${Wv} 190`}
        className="h-auto w-full"
        role="img"
        aria-label={L({
          es: `Placa con agujero central bajo tracción. Sobre la sección neta, la distribución esquemática del esfuerzo: máxima en el borde del agujero (${r ? fmt(r.sigmaMax) : '—'} MPa) y menor hacia el borde de la placa.`,
          en: `Plate with a central hole under tension. Over the net section, the schematic stress distribution: highest at the hole edge (${r ? fmt(r.sigmaMax) : '—'} MPa) and lower towards the plate edge.`,
        })}
      >
        <rect x={cx - plateL / 2} y={cy - plateH / 2} width={plateL} height={plateH} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.5} />
        <circle cx={cx} cy={cy} r={rad} fill="var(--s, white)" stroke="currentColor" strokeWidth={1.5} className="[--s:white] dark:[--s:#0f172a]" />
        <line x1={cx} y1={cy - plateH / 2 - 6} x2={cx} y2={cy + plateH / 2 + 6} stroke="currentColor" strokeDasharray="3 3" strokeWidth={1} />
        {[-1, 0, 1].map((k) => (
          <g key={k} className={LOAD}>
            <Arrow x1={cx + plateL / 2 + 4} y1={cy + k * 40} x2={cx + plateL / 2 + 34} y2={cy + k * 40} />
            <Arrow x1={cx - plateL / 2 - 4} y1={cy + k * 40} x2={cx - plateL / 2 - 34} y2={cy + k * 40} />
          </g>
        ))}
        <g className={DEFORMED}>
          <polyline points={profile.join(' ')} fill="none" stroke="currentColor" strokeWidth={2.5} />
          <line x1={cx + 6} y1={cy - a} x2={cx + 6 + peakPx} y2={cy - a} stroke="currentColor" strokeWidth={1} />
          <text x={cx + 10 + peakPx} y={cy - a + 4} className="fill-current text-[11px] font-semibold">
            σmax {r ? `= ${fmtTrim(r.sigmaMax, 3)} MPa` : ''}
          </text>
        </g>
        {r && (
          <g className="text-ink-500 dark:text-ink-400">
            <line x1={cx + 6 + nomPx} y1={cy - a} x2={cx + 6 + nomPx} y2={cy - plateH / 2} stroke="currentColor" strokeDasharray="4 3" strokeWidth={1.5} />
            <text x={cx + 8 + nomPx} y={cy - plateH / 2 - 4} className="fill-current text-[10px]">
              σnom = {fmtTrim(r.sigmaNet, 3)} MPa
            </text>
          </g>
        )}
        <text x={cx - plateL / 2 + 6} y={cy + plateH / 2 - 6} className="fill-current text-[10px]">
          W = {fmtTrim(v.W)} mm, d = {fmtTrim(v.d)} mm
        </text>
      </svg>
      <FigLegend
        items={[
          { label: L({ es: 'σx en la sección neta (forma esquemática, MPa)', en: 'σx over the net section (schematic shape, MPa)' }), className: DEFORMED },
          { label: L({ es: 'Esfuerzo nominal neto', en: 'Net nominal stress' }), dashed: true, className: 'text-ink-500 dark:text-ink-400' },
          { label: L({ es: 'Carga', en: 'Load' }), className: LOAD },
        ]}
      />
      <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">{t('labs.notToScale')}</p>
    </>
  )

  const inputs = (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumberField label={L({ es: 'Ancho de la placa', en: 'Plate width' })} sym="W" unit="mm" value={inp.raw.W} onChange={(x) => inp.set('W', x)} error={err('W')} slider={{ min: 10, max: 200, step: 1 }} />
      <NumberField label={L({ es: 'Diámetro del agujero', en: 'Hole diameter' })} sym="d" unit="mm" value={inp.raw.d} onChange={(x) => inp.set('d', x)} error={err('d')} slider={{ min: 1, max: 150, step: 1 }} />
      <NumberField label={L({ es: 'Espesor', en: 'Thickness' })} sym="t" unit="mm" value={inp.raw.t} onChange={(x) => inp.set('t', x)} error={err('t')} slider={{ min: 1, max: 50, step: 1 }} />
      <NumberField label={L({ es: 'Fuerza de tracción', en: 'Tensile force' })} sym="F" unit="N" value={inp.raw.F} onChange={(x) => inp.set('F', x)} error={err('F')} slider={{ min: 1000, max: 100_000, step: 1000 }} />
    </div>
  )

  const curve = (f: (x: number) => number): [number, number][] =>
    Array.from({ length: 41 }, (_, i) => {
      const x = (i / 40) * 0.8
      return [x, f(x)]
    })
  const more = r && (
    <>
      <MoreCard mode={mode} title={L({ es: 'Kt frente a d/W', en: 'Kt versus d/W' })}>
        <LineChart
          title={L({ es: 'Factor de concentración frente a d/W, neto y bruto', en: 'Concentration factor versus d/W, net and gross' })}
          xLabel="d/W"
          yLabel="Kt"
          includeY={[0]}
          series={[
            { id: 'net', label: L({ es: 'Kt neto (Heywood)', en: 'Net Kt (Heywood)' }), tone: 0, lines: [curve(heywoodKt)] },
            { id: 'pk', label: L({ es: 'Kt neto (Pilkey, contraste)', en: 'Net Kt (Pilkey, cross-check)' }), tone: 2, dashed: true, lines: [curve(pilkeyKt)] },
            { id: 'gross', label: L({ es: 'Kt bruto = Kt neto/(1 − d/W)', en: 'Gross Kt = net Kt/(1 − d/W)' }), tone: 1, dashed: true, marker: 'none', lines: [curve((x) => heywoodKt(x) / (1 - x))] },
          ]}
          highlight={r.ratio <= 0.8 ? { x: r.ratio, y: r.Kt, label: L({ es: 'tu placa', en: 'your plate' }) } : undefined}
          sig={4}
        />
        <p className="mt-2 text-sm leading-6 text-ink-700 dark:text-ink-300">
          <InlineText
            text={L({
              es: 'Con un agujero muy pequeño ($d/W \\to 0$) ambos factores tienden a **3**, el valor de Kirsch para una placa infinita. El factor neto baja hacia 2 al crecer el agujero, pero el bruto sube: lo que crece es el esfuerzo nominal, porque queda menos material. Cuando leas un $K_t$ de una tabla, confirma siempre a qué sección está referido.',
              en: 'With a very small hole ($d/W \\to 0$) both factors tend to **3**, Kirsch’s value for an infinite plate. The net factor falls towards 2 as the hole grows, but the gross one rises: what grows is the nominal stress, because less material is left. When you read a $K_t$ from a table, always confirm which section it refers to.',
            })}
          />
        </p>
      </MoreCard>
      <MoreCard mode={mode} title={L({ es: 'En el modelo de elementos finitos', en: 'In the finite element model' })}>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink-700 dark:text-ink-300">
          {[
            {
              es: `El pico ocurre en una franja muy estrecha junto al agujero. Con una malla gruesa el MEF lo **subestima**: necesitas **refinamiento local** alrededor del agujero (por ejemplo, un control de malla en su arista) y repetir hasta que $\\sigma_{max}$ cambie menos de 2 % entre dos refinamientos. Aquí el valor de referencia es ${fmt(r.sigmaMax)} MPa.`,
              en: `The peak occurs in a very narrow band next to the hole. With a coarse mesh FEM **underestimates** it: you need **local refinement** around the hole (for example, a mesh control on its edge) and to repeat until $\\sigma_{max}$ changes by less than 2 % between two refinements. Here the reference value is ${fmt(r.sigmaMax)} MPa.`,
            },
            {
              es: '**Concentración ≠ singularidad.** Un agujero con radio real da un pico **finito**: al refinar, el MEF converge hacia $K_t\\,\\sigma_{nom}$. Una esquina entrante perfectamente aguda (radio cero) es una **singularidad**: la teoría elástica predice esfuerzo infinito y el pico del MEF sigue subiendo con cada refinamiento sin converger.',
              en: '**Concentration ≠ singularity.** A hole with a real radius gives a **finite** peak: as you refine, FEM converges to $K_t\\,\\sigma_{nom}$. A perfectly sharp re-entrant corner (zero radius) is a **singularity**: elastic theory predicts infinite stress and the FEM peak keeps rising with every refinement without converging.',
            },
            {
              es: 'Lejos del agujero (a más de un par de diámetros) el esfuerzo vuelve a $F/(Wt)$: es una buena comprobación de que cargas y apoyos están bien puestos.',
              en: 'Away from the hole (more than a couple of diameters) the stress returns to $F/(Wt)$: a good check that loads and supports are set correctly.',
            },
          ].map((x, i) => (
            <li key={i}>
              <InlineText text={L(x)} />
            </li>
          ))}
        </ul>
      </MoreCard>
    </>
  )

  return (
    <LabFrame
      id="plate-hole"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={r ? <ResultTable rows={resultRows} /> : null}
      issues={out.issues}
      more={more || undefined}
      onReset={inp.reset}
      exportRows={() => [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]}
      params={{ W: v.W, d: v.d, t: v.t, F: v.F }}
      theory={{
        equations: [
          { tex: '\\sigma_{nom} = \\frac{F}{(W-d)\\,t},\\qquad K_t = 2 + \\left(1 - \\frac{d}{W}\\right)^3,\\qquad \\sigma_{max} = K_t\\,\\sigma_{nom}' },
          { tex: 'K_{t,g} = \\frac{\\sigma_{max}}{F/(Wt)} = \\frac{K_t}{1 - d/W}\\ \\xrightarrow{\\ d/W \\to 0\\ }\\ 3' },
          {
            label: { es: 'Contraste independiente (Pilkey), también referido a la sección neta:', en: 'Independent cross-check (Pilkey), also based on the net section:' },
            tex: 'K_t = 3.000 - 3.140\\,\\tfrac{d}{W} + 3.667\\left(\\tfrac{d}{W}\\right)^2 - 1.527\\left(\\tfrac{d}{W}\\right)^3',
          },
        ],
        assumptions: [
          { es: 'Placa delgada en tensión plana, material elástico lineal e isótropo.', en: 'Thin plate in plane stress, linear elastic isotropic material.' },
          { es: 'Agujero circular centrado; tracción uniforme aplicada lejos del agujero.', en: 'Central circular hole; uniform tension applied far from the hole.' },
          { es: '$K_t$ es un factor **teórico** (elástico): no incluye plasticidad local ni sensibilidad a la entalla en fatiga.', en: '$K_t$ is a **theoretical** (elastic) factor: it does not include local plasticity or notch sensitivity in fatigue.' },
        ],
        domain: [
          { es: `$0 < d/W \\le ${PLATE_HOLE_MAX_RATIO}$: en ese rango Heywood y Pilkey coinciden dentro de 2.5 % (comprobado en \`check:labs\`).`, en: `$0 < d/W \\le ${PLATE_HOLE_MAX_RATIO}$: in that range Heywood and Pilkey agree within 2.5 % (checked in \`check:labs\`).` },
          { es: '$d < W$; todas las magnitudes positivas; $F$ de tracción.', en: '$d < W$; all quantities positive; $F$ tensile.' },
        ],
        sources: [
          { es: 'R. B. Heywood, *Designing by Photoelasticity*, Chapman & Hall, 1952 (fórmula de $K_t$ neto).', en: 'R. B. Heywood, *Designing by Photoelasticity*, Chapman & Hall, 1952 (net $K_t$ formula).' },
          { es: 'W. D. Pilkey, *Formulas for Stress, Strain, and Structural Matrices*, 2.ª ed., Wiley, 2005 (polinomio de contraste).', en: 'W. D. Pilkey, *Formulas for Stress, Strain, and Structural Matrices*, 2nd ed., Wiley, 2005 (cross-check polynomial).' },
          { es: 'G. Kirsch (1898), placa infinita con agujero circular: $K_t = 3$. Tablas completas en W. D. Pilkey y D. F. Pilkey, *Peterson’s Stress Concentration Factors*, Wiley.', en: 'G. Kirsch (1898), infinite plate with a circular hole: $K_t = 3$. Full charts in W. D. Pilkey and D. F. Pilkey, *Peterson’s Stress Concentration Factors*, Wiley.' },
        ],
      }}
    />
  )
}
