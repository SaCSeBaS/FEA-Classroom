import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { END_CONDITIONS, buckling, johnsonStress, sectionProps, type SectionMode } from '../compute/buckling'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import LineChart, { type ChartSeries } from '../ui/LineChart'
import { Choice, NumberField, fieldError } from '../ui/fields'
import { fmt } from '../ui/format'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, FigLegend, LOAD, DEFORMED, PinSupport, RollerSupport } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'

const DEFAULTS = {
  L: 2000,
  E: 200_000,
  K: 1,
  sy: 250,
  // Direct mode: start from the solid circle d = 50 mm, unless a preset gives I.
  I: 306_796.2,
  A: 1000,
  b: 40,
  h: 20,
  d: 50,
}

/** Which of the four classic end conditions is closest to K (for the schematic). */
function nearestCase(K: number): number {
  if (!Number.isFinite(K)) return 2
  let best = 0
  END_CONDITIONS.forEach((c, i) => {
    if (Math.abs(c.K - K) < Math.abs(END_CONDITIONS[best].K - K)) best = i
  })
  return best
}

/** Buckled mode shape w(s), s ∈ [0, 1] from the bottom, normalised to max |w| = 1. */
function modeShape(caseIndex: number, s: number): number {
  const K = END_CONDITIONS[caseIndex].K
  if (K === 0.5) return (1 - Math.cos(2 * Math.PI * s)) / 2
  if (K === 1) return Math.sin(Math.PI * s)
  if (K === 2) return 1 - Math.cos((Math.PI * s) / 2)
  // Fixed at the bottom, pinned at the top: tan βL = βL → βL = 4.4934.
  const bl = 4.493409
  const w = (x: number) => Math.sin(bl * x) - bl * Math.cos(bl * x) - bl * x + bl
  // max of w on [0,1] (sampled once)
  let m = 0
  for (let i = 0; i <= 200; i++) m = Math.max(m, Math.abs(w(i / 200)))
  return w(s) / m
}

/** Clamp drawn as a horizontal hatched plate; `up` = hatch above the line. */
function Clamp({ x, y, up }: { x: number; y: number; up: boolean }) {
  const lines = []
  for (let xx = x - 22; xx <= x + 22; xx += 7) {
    lines.push(<line key={xx} x1={xx} y1={y} x2={xx + 6} y2={up ? y - 7 : y + 7} stroke="currentColor" strokeWidth={1} />)
  }
  return (
    <g>
      <line x1={x - 26} y1={y} x2={x + 26} y2={y} stroke="currentColor" strokeWidth={2.5} />
      {lines}
    </g>
  )
}

export default function EulerBucklingLab({ mode, preset, caption }: LabProps) {
  const { t, L: Lz, lang } = useI18n()
  const initialMode: SectionMode = preset && typeof preset.I === 'number' && Number.isFinite(preset.I) ? 'direct' : 'circle'
  const inp = useLabInputs(DEFAULTS, preset)
  const [section, setSection] = useState<SectionMode>(initialMode)
  const n = inp.num
  const out = buckling({ L: n.L, E: n.E, K: n.K, sy: n.sy, section, I: n.I, A: n.A, b: n.b, h: n.h, d: n.d })
  const r = out.ok ? out.result : null
  const err = (f: string) => fieldError(out.issues, f, lang)

  const switchSection = (s: SectionMode) => {
    if (s === section) return
    if (s === 'direct') {
      // Carry the current section over, so switching modes does not change the answer.
      const p = sectionProps({ L: n.L, E: n.E, K: n.K, sy: n.sy, section, b: n.b, h: n.h, d: n.d })
      if (Number.isFinite(p.I) && p.I > 0 && Number.isFinite(p.A) && p.A > 0) {
        inp.set('I', String(Number(p.I.toPrecision(7))))
        inp.set('A', String(Number(p.A.toPrecision(7))))
      }
    }
    setSection(s)
  }

  const caseIdx = nearestCase(n.K)
  const sectionLabel: Record<SectionMode, string> = {
    direct: Lz({ es: 'I y A directos', en: 'I and A directly' }),
    rect: Lz({ es: 'Rectángulo b × h', en: 'Rectangle b × h' }),
    circle: Lz({ es: 'Círculo macizo', en: 'Solid circle' }),
  }

  // --- inputs ---------------------------------------------------------------
  const inputRows: ResultRow[] = [
    { key: 'section', label: Lz({ es: 'Sección', en: 'Section' }), value: sectionLabel[section] },
    ...(section === 'direct'
      ? [
          { key: 'I', label: Lz({ es: 'Momento de inercia', en: 'Second moment of area' }), sym: 'I', value: n.I, unit: 'mm⁴' },
          { key: 'A', label: Lz({ es: 'Área', en: 'Area' }), sym: 'A', value: n.A, unit: 'mm²' },
        ]
      : section === 'rect'
        ? [
            { key: 'b', label: Lz({ es: 'Ancho', en: 'Width' }), sym: 'b', value: n.b, unit: 'mm' },
            { key: 'h', label: Lz({ es: 'Alto', en: 'Depth' }), sym: 'h', value: n.h, unit: 'mm' },
          ]
        : [{ key: 'd', label: Lz({ es: 'Diámetro', en: 'Diameter' }), sym: 'd', value: n.d, unit: 'mm' }]),
    { key: 'L', label: Lz({ es: 'Longitud', en: 'Length' }), sym: 'L', value: n.L, unit: 'mm' },
    { key: 'E', label: Lz({ es: 'Módulo de Young', en: "Young's modulus" }), sym: 'E', value: n.E, unit: 'MPa' },
    { key: 'K', label: Lz({ es: 'Factor de longitud efectiva', en: 'Effective-length factor' }), sym: 'K', value: n.K, unit: '-' },
    { key: 'sy', label: Lz({ es: 'Límite de fluencia', en: 'Yield strength' }), sym: '\\sigma_y', value: n.sy, unit: 'MPa' },
  ]

  const inputs = (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Choice
          legend={Lz({ es: 'Sección transversal', en: 'Cross-section' })}
          value={section}
          onChange={switchSection}
          compact
          options={(['circle', 'rect', 'direct'] as SectionMode[]).map((s) => ({ value: s, label: sectionLabel[s] }))}
        />
      </div>
      {section === 'circle' && (
        <div className="sm:col-span-2">
          <NumberField label={Lz({ es: 'Diámetro', en: 'Diameter' })} sym="d" unit="mm" value={inp.raw.d} onChange={(v) => inp.set('d', v)} error={err('d')} slider={{ min: 5, max: 200, step: 1 }} />
        </div>
      )}
      {section === 'rect' && (
        <>
          <NumberField label={Lz({ es: 'Ancho', en: 'Width' })} sym="b" unit="mm" value={inp.raw.b} onChange={(v) => inp.set('b', v)} error={err('b')} />
          <NumberField label={Lz({ es: 'Alto', en: 'Depth' })} sym="h" unit="mm" value={inp.raw.h} onChange={(v) => inp.set('h', v)} error={err('h')} />
          <p className="text-xs text-ink-500 sm:col-span-2 dark:text-ink-400">
            <InlineText
              text={Lz({
                es: 'La columna pandea alrededor del eje débil: se usa la dimensión menor como canto, $I = b_{\\max}\\,t_{\\min}^3/12$.',
                en: 'The column buckles about its weak axis: the smaller dimension is the depth, $I = b_{\\max}\\,t_{\\min}^3/12$.',
              })}
            />
          </p>
        </>
      )}
      {section === 'direct' && (
        <>
          <NumberField label={Lz({ es: 'Momento de inercia', en: 'Second moment of area' })} sym="I" unit="mm⁴" value={inp.raw.I} onChange={(v) => inp.set('I', v)} error={err('I')} hint={Lz({ es: 'El menor de la sección (eje débil).', en: 'The smaller one of the section (weak axis).' })} />
          <NumberField
            label={Lz({ es: 'Área', en: 'Area' })}
            sym="A"
            unit="mm²"
            value={inp.raw.A}
            onChange={(v) => inp.set('A', v)}
            error={err('A')}
            hint={Lz({
              es: 'Hace falta para el radio de giro $r = \\sqrt{I/A}$, la esbeltez y el esfuerzo crítico.',
              en: 'Needed for the radius of gyration $r = \\sqrt{I/A}$, the slenderness and the critical stress.',
            })}
          />
        </>
      )}
      <NumberField label={Lz({ es: 'Longitud', en: 'Length' })} sym="L" unit="mm" value={inp.raw.L} onChange={(v) => inp.set('L', v)} error={err('L')} slider={{ min: 100, max: 6000, step: 50 }} />
      <NumberField label={Lz({ es: 'Módulo de Young', en: "Young's modulus" })} sym="E" unit="MPa" value={inp.raw.E} onChange={(v) => inp.set('E', v)} error={err('E')} />
      <div className="sm:col-span-2">
        <NumberField
          label={Lz({ es: 'Factor de longitud efectiva', en: 'Effective-length factor' })}
          sym="K"
          value={inp.raw.K}
          onChange={(v) => inp.set('K', v)}
          error={err('K')}
          slider={{ min: 0.5, max: 2.1, step: 0.05 }}
        />
        <div role="group" aria-label={Lz({ es: 'Condiciones de extremo', en: 'End conditions' })} className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {END_CONDITIONS.map((c) => {
            const pressed = n.K === c.K
            return (
              <button
                key={c.K}
                type="button"
                aria-pressed={pressed}
                onClick={() => inp.set('K', String(c.K))}
                className={[
                  'rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors',
                  pressed
                    ? 'border-accent-600 bg-accent-50 font-semibold text-accent-900 dark:border-accent-400 dark:bg-accent-900/50 dark:text-accent-200'
                    : 'border-ink-300 text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800',
                ].join(' ')}
              >
                <span className="flex items-center gap-1">
                  {pressed && <Icon name="check" size={13} aria-hidden="true" />}
                  {Lz(c.label)}
                </span>
                <span className="block font-normal text-ink-500 dark:text-ink-400">
                  K = {c.K} · {Lz({ es: 'diseño', en: 'design' })} {c.recommended.toFixed(2)}
                </span>
              </button>
            )
          })}
        </div>
        <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">
          {Lz({
            es: 'El primer valor es el teórico; el de diseño (AISC) es algo mayor porque un empotramiento real nunca es perfectamente rígido.',
            en: 'The first value is theoretical; the design value (AISC) is somewhat larger because a real clamp is never perfectly rigid.',
          })}
        </p>
      </div>
      <div className="sm:col-span-2">
        <NumberField label={Lz({ es: 'Límite de fluencia', en: 'Yield strength' })} sym="\sigma_y" unit="MPa" value={inp.raw.sy} onChange={(v) => inp.set('sy', v)} error={err('sy')} hint={Lz({ es: 'Acero estructural A36: 250 MPa.', en: 'A36 structural steel: 250 MPa.' })} />
      </div>
    </div>
  )

  // --- results --------------------------------------------------------------
  const resultRows: ResultRow[] = r
    ? [
        { key: 'I', label: Lz({ es: 'Momento de inercia', en: 'Second moment of area' }), sym: 'I', value: r.I, unit: 'mm⁴', sig: 6 },
        { key: 'A', label: Lz({ es: 'Área', en: 'Area' }), sym: 'A', value: r.A, unit: 'mm²' },
        { key: 'r', label: Lz({ es: 'Radio de giro', en: 'Radius of gyration' }), sym: 'r = \\sqrt{I/A}', value: r.r, unit: 'mm' },
        { key: 'lambda', label: Lz({ es: 'Esbeltez', en: 'Slenderness' }), sym: '\\lambda = KL/r', value: r.lambda, unit: '-', strong: true },
        { key: 'lambdaC', label: Lz({ es: 'Esbeltez de transición', en: 'Transition slenderness' }), sym: '\\lambda_c', value: r.lambdaC, unit: '-' },
        {
          key: 'Pcr',
          label: Lz({ es: 'Carga crítica de Euler', en: 'Euler critical load' }),
          sym: 'P_{cr}',
          value: r.Pcr,
          unit: 'N',
          strong: !r.inelastic,
          note: r.inelastic ? Lz({ es: 'no aplicable: λ < λc', en: 'not applicable: λ < λc' }) : undefined,
        },
        { key: 'sigmaCr', label: Lz({ es: 'Esfuerzo crítico de Euler', en: 'Euler critical stress' }), sym: '\\sigma_{cr}', value: r.sigmaCr, unit: 'MPa' },
        ...(r.inelastic
          ? [
              { key: 'sJ', label: Lz({ es: 'Esfuerzo crítico de Johnson', en: 'Johnson critical stress' }), sym: '\\sigma_J', value: r.sigmaJohnson, unit: 'MPa' },
              { key: 'PJ', label: Lz({ es: 'Carga crítica de Johnson', en: 'Johnson critical load' }), sym: 'P_J', value: r.PJohnson, unit: 'N', strong: true },
            ]
          : []),
        {
          key: 'Pgov',
          label: Lz({ es: 'Estimación que gobierna', en: 'Governing estimate' }),
          sym: 'P_{crit}',
          value: r.Pgov,
          unit: 'N',
          note: r.inelastic ? 'Johnson' : 'Euler',
        },
        { key: 'Py', label: Lz({ es: 'Carga de aplastamiento', en: 'Squash load' }), sym: 'P_y = \\sigma_y A', value: r.Py, unit: 'N' },
      ]
    : []

  // --- figure ---------------------------------------------------------------
  const W = 300
  const H = 280
  const cx = 130
  const yTop = 80
  const yBot = 248
  const amp = 34
  const shape: string[] = []
  for (let i = 0; i <= 48; i++) {
    const s = i / 48
    shape.push(`${cx + amp * modeShape(caseIdx, s)},${yBot - s * (yBot - yTop)}`)
  }
  const K = END_CONDITIONS[caseIdx].K
  const bottomFixed = K !== 1
  const topType: 'pin' | 'fixed' | 'free' = K === 0.5 ? 'fixed' : K === 2 ? 'free' : 'pin'
  const topX = cx + amp * modeShape(caseIdx, 1)
  const caseName = Lz(END_CONDITIONS[caseIdx].label)
  const figure = (
    <>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto h-auto w-full max-w-xs"
        role="img"
        aria-label={Lz({
          es: `Columna ${caseName.toLowerCase()} bajo carga axial P; en línea discontinua, la forma pandeada (modo 1), esquemática y no a escala.`,
          en: `${caseName} column under axial load P; dashed, the buckled shape (mode 1), schematic and not to scale.`,
        })}
      >
        {/* straight column */}
        <line x1={cx} y1={yTop} x2={cx} y2={yBot} stroke="currentColor" strokeWidth={4} strokeOpacity={0.35} />
        {/* buckled shape */}
        <g className={DEFORMED}>
          <polyline points={shape.join(' ')} fill="none" stroke="currentColor" strokeWidth={2.5} strokeDasharray="6 4" />
        </g>
        {/* bottom support */}
        {bottomFixed ? <Clamp x={cx} y={yBot} up={false} /> : <PinSupport x={cx} y={yBot} />}
        {/* top support */}
        {topType === 'fixed' && <Clamp x={cx} y={yTop} up />}
        {topType === 'pin' && <RollerSupport x={cx} y={yTop} rotate={180} size={10} />}
        {/* load */}
        <Arrow
          className={LOAD}
          x1={topType === 'free' ? topX : cx}
          y1={topType === 'free' ? yTop - 48 : yTop - 72}
          x2={topType === 'free' ? topX : cx}
          y2={topType === 'free' ? yTop - 4 : yTop - 26}
        />
        <text x={(topType === 'free' ? topX : cx) + 8} y={yTop - 50} className={`fill-current text-[12px] font-semibold ${LOAD}`}>
          P
        </text>
        {/* effective length note */}
        <text x={cx + 52} y={(yTop + yBot) / 2} className="fill-current text-[12px]">
          K = {K}
        </text>
        <text x={cx + 52} y={(yTop + yBot) / 2 + 16} className="fill-current text-[11px]">
          L = {fmt(n.L)} mm
        </text>
      </svg>
      <FigLegend
        items={[
          { label: Lz({ es: 'Columna recta', en: 'Straight column' }) },
          { label: Lz({ es: 'Forma pandeada (modo 1)', en: 'Buckled shape (mode 1)' }), dashed: true, className: DEFORMED },
          { label: Lz({ es: 'Carga axial P', en: 'Axial load P' }), className: LOAD },
        ]}
      />
      <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">
        {t('labs.notToScale')}.{' '}
        {END_CONDITIONS.some((c) => c.K === n.K)
          ? ''
          : Lz({
              es: `El dibujo muestra el caso clásico más cercano a K = ${fmt(n.K, 3)}.`,
              en: `The drawing shows the classic case closest to K = ${fmt(n.K, 3)}.`,
            })}
      </p>
    </>
  )

  // --- chart ----------------------------------------------------------------
  let more = null
  if (r) {
    const E = n.E
    const sy = n.sy
    const lMax = Math.max(250, r.lambda * 1.25, r.lambdaC * 1.4)
    const lMin = Math.PI * Math.sqrt(E / (1.15 * sy))
    const euler = (l: number) => (Math.PI ** 2 * E) / (l * l)
    const sample = (a: number, b: number, k: number) => Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k)
    const eulerInvalid: [number, number][] = lMin < r.lambdaC ? sample(lMin, r.lambdaC, 30).map((l) => [l, euler(l)]) : []
    const eulerValid: [number, number][] = sample(Math.max(r.lambdaC, lMin), lMax, 40).map((l) => [l, euler(l)])
    const johnson: [number, number][] = sample(0, r.lambdaC, 10).map((l) => [l, johnsonStress(l, E, sy)])
    const series: ChartSeries[] = [
      { id: 'euler', label: Lz({ es: 'Euler (λ ≥ λc)', en: 'Euler (λ ≥ λc)' }), tone: 0, lines: [eulerValid] },
      { id: 'eulerX', label: Lz({ es: 'Euler fuera de su dominio (λ < λc)', en: 'Euler outside its domain (λ < λc)' }), tone: 0, lines: [eulerInvalid], dashed: true },
      { id: 'johnson', label: Lz({ es: 'Parábola de Johnson', en: 'Johnson parabola' }), tone: 1, lines: [johnson], marker: 'triangle' },
      { id: 'sy', label: Lz({ es: 'Límite de fluencia σy', en: 'Yield strength σy' }), tone: 'ref', lines: [[[0, sy], [lMax, sy]]], dashed: true, marker: 'square' },
    ]
    more = (
      <MoreCard mode={mode} title={Lz({ es: 'Curva de pandeo: esfuerzo crítico frente a esbeltez', en: 'Buckling curve: critical stress versus slenderness' })}>
        <LineChart
          title={Lz({
            es: `Esfuerzo crítico frente a esbeltez: hipérbola de Euler, parábola de Johnson y límite de fluencia; tu columna en λ = ${fmt(r.lambda, 3)}, σ = ${fmt(r.sigmaGov, 3)} MPa.`,
            en: `Critical stress versus slenderness: Euler hyperbola, Johnson parabola and yield strength; your column at λ = ${fmt(r.lambda, 3)}, σ = ${fmt(r.sigmaGov, 3)} MPa.`,
          })}
          series={series}
          xLabel={Lz({ es: 'Esbeltez λ = KL/r', en: 'Slenderness λ = KL/r' })}
          yLabel={Lz({ es: 'σcr (MPa)', en: 'σcr (MPa)' })}
          includeX={[0]}
          includeY={[0]}
          vline={{ x: r.lambdaC, label: `λc = ${fmt(r.lambdaC, 3)}` }}
          highlight={{ x: r.lambda, y: r.sigmaGov, label: Lz({ es: 'Tu columna', en: 'Your column' }) }}
        />
        <p className="mt-2 text-sm text-ink-700 dark:text-ink-300">
          <InlineText
            text={Lz({
              es: 'A la derecha de $\\lambda_c$ la columna es **esbelta** y Euler describe bien el pandeo elástico. A la izquierda la hipérbola de Euler sube por encima de $\\sigma_y/2$ e incluso de $\\sigma_y$: el material fluiría antes, así que la curva de Euler deja de ser válida y se usa la parábola de Johnson, tangente a Euler en $\\lambda_c$.',
              en: 'To the right of $\\lambda_c$ the column is **slender** and Euler describes elastic buckling well. To the left the Euler hyperbola climbs above $\\sigma_y/2$ and even $\\sigma_y$: the material would yield first, so the Euler curve stops being valid and the Johnson parabola, tangent to Euler at $\\lambda_c$, is used instead.',
            })}
          />
        </p>
      </MoreCard>
    )
  }

  return (
    <LabFrame
      id="euler-buckling"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={r ? <ResultTable rows={resultRows} /> : null}
      issues={out.issues}
      more={more ?? undefined}
      onReset={() => {
        inp.reset()
        setSection(initialMode)
      }}
      exportRows={() => [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]}
      params={section === 'direct' ? { L: n.L, E: n.E, I: n.I, K: n.K } : { L: n.L, E: n.E, K: n.K }}
      theory={{
        equations: [
          {
            label: { es: 'Euler (pandeo elástico)', en: 'Euler (elastic buckling)' },
            tex: 'P_{cr} = \\frac{\\pi^2 E I}{(KL)^2},\\qquad r = \\sqrt{\\frac{I}{A}},\\qquad \\lambda = \\frac{KL}{r},\\qquad \\sigma_{cr} = \\frac{P_{cr}}{A} = \\frac{\\pi^2 E}{\\lambda^2}',
          },
          {
            label: { es: 'Transición y parábola de Johnson (pandeo inelástico, $\\lambda < \\lambda_c$)', en: 'Transition and Johnson parabola (inelastic buckling, $\\lambda < \\lambda_c$)' },
            tex: '\\lambda_c = \\sqrt{\\frac{2\\pi^2 E}{\\sigma_y}},\\qquad \\sigma_J = \\sigma_y - \\frac{1}{E}\\left(\\frac{\\sigma_y\\,\\lambda}{2\\pi}\\right)^2',
          },
        ],
        assumptions: [
          { es: 'Columna perfectamente recta y carga exactamente centrada sobre el eje.', en: 'Perfectly straight column with the load exactly on its axis.' },
          { es: 'Material elástico lineal hasta el pandeo (Euler); Johnson aproxima la zona inelástica.', en: 'Linear elastic material up to buckling (Euler); Johnson approximates the inelastic range.' },
          { es: 'Condiciones de extremo ideales, resumidas en $K$; pandeo en el plano del eje débil.', en: 'Ideal end conditions, summarised by $K$; buckling about the weak axis.' },
          { es: 'Una columna real tiene imperfecciones y excentricidades: pandea **por debajo** de $P_{cr}$. Por eso las normas de diseño usan curvas más bajas y factores de longitud efectiva mayores.', en: 'A real column has imperfections and eccentricities: it buckles **below** $P_{cr}$. That is why design codes use lower curves and larger effective-length factors.' },
          { es: 'No incluye pandeo local, torsional ni lateral-torsional.', en: 'Local, torsional and lateral-torsional buckling are not included.' },
        ],
        domain: [
          { es: '$L, E, I, A, K, \\sigma_y > 0$.', en: '$L, E, I, A, K, \\sigma_y > 0$.' },
          { es: 'Euler: $\\lambda \\ge \\lambda_c$. Johnson: $\\lambda < \\lambda_c$.', en: 'Euler: $\\lambda \\ge \\lambda_c$. Johnson: $\\lambda < \\lambda_c$.' },
          { es: 'Con $\\lambda$ muy baja (poste corto) manda el aplastamiento $P_y = \\sigma_y A$, no el pandeo.', en: 'At very low $\\lambda$ (short post) crushing $P_y = \\sigma_y A$ governs, not buckling.' },
        ],
        sources: [
          { es: 'L. Euler, *Methodus inveniendi lineas curvas…*, apéndice *De curvis elasticis* (1744).', en: 'L. Euler, *Methodus inveniendi lineas curvas…*, appendix *De curvis elasticis* (1744).' },
          { es: 'Parábola de J. B. Johnson y esbeltez de transición: R. G. Budynas y J. K. Nisbett, *Diseño en ingeniería mecánica de Shigley*, McGraw-Hill, cap. 4 (columnas).', en: 'J. B. Johnson parabola and transition slenderness: R. G. Budynas and J. K. Nisbett, *Shigley’s Mechanical Engineering Design*, McGraw-Hill, ch. 4 (columns).' },
          { es: 'Valores de $K$ recomendados para diseño (0.65, 0.80, 1.0, 2.1): AISC, *Commentary on the Specification for Structural Steel Buildings*, Apéndice 7, Tabla C-A-7.1.', en: 'Recommended design $K$ values (0.65, 0.80, 1.0, 2.1): AISC, *Commentary on the Specification for Structural Steel Buildings*, Appendix 7, Table C-A-7.1.' },
        ],
      }}
    />
  )
}
