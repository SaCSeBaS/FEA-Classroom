import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { cantilever } from '../compute/cantilever'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import { NumberField, fieldError } from '../ui/fields'
import { fmt, fmtTrim } from '../ui/format'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, DEFORMED, Dim, FigLegend, LOAD, Wall, niceScale } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'

/** Report p. 9 reference beam. */
const DEFAULTS = { F: 100, L: 200, b: 20, h: 10, E: 200_000 }

export default function CantileverLab({ mode, preset, caption }: LabProps) {
  const { t, L: Lz, lang } = useI18n()
  const inp = useLabInputs(DEFAULTS, preset)
  const v = inp.num
  const out = cantilever(v)
  const r = out.ok ? out.result : null
  const err = (f: string) => fieldError(out.issues, f, lang)

  // What-if: the proportionalities δ ∝ F, L³, 1/h³.
  const whatIf = r
    ? [
        { key: '2F', label: Lz({ es: 'Doble fuerza ($2F$)', en: 'Double the force ($2F$)' }), res: cantilever({ ...v, F: 2 * v.F }), ratio: '2' },
        { key: '2L', label: Lz({ es: 'Doble longitud ($2L$)', en: 'Double the length ($2L$)' }), res: cantilever({ ...v, L: 2 * v.L }), ratio: '8' },
        { key: '2h', label: Lz({ es: 'Doble altura ($2h$)', en: 'Double the depth ($2h$)' }), res: cantilever({ ...v, h: 2 * v.h }), ratio: '1/8' },
        { key: '2b', label: Lz({ es: 'Doble ancho ($2b$)', en: 'Double the width ($2b$)' }), res: cantilever({ ...v, b: 2 * v.b }), ratio: '1/2' },
      ]
    : []

  const inputRows: ResultRow[] = [
    { key: 'F', label: Lz({ es: 'Fuerza en el extremo', en: 'Tip force' }), sym: 'F', value: v.F, unit: 'N' },
    { key: 'L', label: Lz({ es: 'Longitud', en: 'Length' }), sym: 'L', value: v.L, unit: 'mm' },
    { key: 'b', label: Lz({ es: 'Ancho', en: 'Width' }), sym: 'b', value: v.b, unit: 'mm' },
    { key: 'h', label: Lz({ es: 'Altura (canto)', en: 'Depth' }), sym: 'h', value: v.h, unit: 'mm' },
    { key: 'E', label: Lz({ es: 'Módulo de Young', en: "Young's modulus" }), sym: 'E', value: v.E, unit: 'MPa' },
  ]
  const resultRows: ResultRow[] = r
    ? [
        { key: 'I', label: Lz({ es: 'Momento de inercia', en: 'Second moment of area' }), sym: 'I = bh^3/12', value: r.I, unit: 'mm⁴', sig: 6 },
        { key: 'delta', label: Lz({ es: 'Flecha en el extremo', en: 'Tip deflection' }), sym: '\\delta', value: r.delta, unit: 'mm', strong: true },
        { key: 'theta', label: Lz({ es: 'Giro en el extremo', en: 'Tip rotation' }), sym: '\\theta', value: r.slope, unit: 'rad' },
        { key: 'sigma', label: Lz({ es: 'Esfuerzo nominal en el empotramiento', en: 'Nominal stress at the root' }), sym: '\\sigma_{nom}', value: r.stress, unit: 'MPa', strong: true },
        { key: 'R', label: Lz({ es: 'Reacción vertical (magnitud)', en: 'Vertical reaction (magnitude)' }), sym: 'R', value: Math.abs(r.R), unit: 'N' },
        { key: 'M', label: Lz({ es: 'Momento de reacción (magnitud)', en: 'Reaction moment (magnitude)' }), sym: 'M = FL', value: Math.abs(r.M), unit: 'N·mm' },
        { key: 'dL', label: Lz({ es: 'Deflexión relativa', en: 'Relative deflection' }), sym: '\\delta/L', value: r.deltaOverL, unit: '-', sig: 3 },
        { key: 'Lh', label: Lz({ es: 'Esbeltez', en: 'Slenderness' }), sym: 'L/h', value: r.LoverH, unit: '-', sig: 3 },
        {
          key: 'shear',
          label: Lz({ es: 'Aporte estimado del cortante', en: 'Estimated shear contribution' }),
          sym: '\\delta_s/\\delta_b',
          value: `${fmt(r.shearRatio * 100, 2)} %`,
        },
      ]
    : []

  // --- figure -------------------------------------------------------------
  const W = 480
  const x0 = 40
  const len = 300
  const y0 = 60
  const pxPerMm = len / (v.L > 0 ? v.L : 1)
  const scale = r ? niceScale(Math.abs(r.delta), pxPerMm, 55) : 1
  const hPx = Math.max(6, Math.min(24, v.h > 0 && v.L > 0 ? (v.h / v.L) * len : 10))
  const down = !(v.F < 0)
  const curvePts = r
    ? r.curve.map(([x, d]) => `${x0 + x * pxPerMm},${y0 + Math.max(-80, Math.min(80, d * pxPerMm * scale))}`).join(' ')
    : ''
  const tipY = r ? y0 + Math.max(-80, Math.min(80, r.delta * pxPerMm * scale)) : y0
  const figure = (
    <>
      <svg
        viewBox={`0 0 ${W} 170`}
        className="h-auto w-full"
        role="img"
        aria-label={Lz({
          es: `Viga en voladizo empotrada a la izquierda con una fuerza ${down ? 'hacia abajo' : 'hacia arriba'} en el extremo libre. En línea discontinua, la elástica amplificada ×${fmtTrim(scale)}.`,
          en: `Cantilever fixed on the left with a ${down ? 'downward' : 'upward'} force at the free end. Dashed, the deflected shape magnified ×${fmtTrim(scale)}.`,
        })}
      >
        <Wall x={x0} y={y0} h={70} side="right" />
        <rect x={x0} y={y0 - hPx / 2} width={len} height={hPx} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.5} />
        {r && (
          <g className={DEFORMED}>
            {/* Positive δ is drawn downward (in the direction of a positive F). */}
            <polyline points={curvePts} fill="none" stroke="currentColor" strokeWidth={2.5} strokeDasharray="6 4" />
          </g>
        )}
        <Arrow className={LOAD} x1={x0 + len} y1={down ? y0 - 50 : y0 + 50} x2={x0 + len} y2={down ? y0 - hPx / 2 - 2 : y0 + hPx / 2 + 2} />
        <text x={x0 + len + 8} y={down ? y0 - 38 : y0 + 48} className={`fill-current text-[12px] font-semibold ${LOAD}`}>
          F = {fmtTrim(Math.abs(v.F))} N
        </text>
        {r && (
          <g className={DEFORMED}>
            <text x={x0 + len + 8} y={tipY + 14} className="fill-current text-[11px]">
              δ = {fmt(r.delta, 3)} mm
            </text>
          </g>
        )}
        <Dim x1={x0} x2={x0 + len} y={150} label={`L = ${fmtTrim(v.L)} mm`} />
        {/* cross-section inset */}
        <g transform={`translate(${W - 50} ${down ? 40 : 130})`}>
          <rect x={-12} y={-8} width={24} height={16} fill="currentColor" fillOpacity={0.12} stroke="currentColor" />
          <text x={0} y={-12} textAnchor="middle" className="fill-current text-[10px]">
            b × h
          </text>
          <text x={0} y={22} textAnchor="middle" className="fill-current text-[10px]">
            {fmtTrim(v.b, 3)} × {fmtTrim(v.h, 3)}
          </text>
        </g>
      </svg>
      <FigLegend
        items={[
          { label: Lz({ es: 'Viga sin deformar', en: 'Undeformed beam' }) },
          { label: t('labs.scale', { s: fmtTrim(scale) }), dashed: true, className: DEFORMED },
          { label: Lz({ es: 'Carga', en: 'Load' }), className: LOAD },
        ]}
      />
    </>
  )

  const inputs = (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumberField label={Lz({ es: 'Fuerza en el extremo', en: 'Tip force' })} sym="F" unit="N" value={inp.raw.F} onChange={(x) => inp.set('F', x)} error={err('F')} slider={{ min: 0, max: 1000, step: 10 }} />
      <NumberField label={Lz({ es: 'Longitud', en: 'Length' })} sym="L" unit="mm" value={inp.raw.L} onChange={(x) => inp.set('L', x)} error={err('L')} slider={{ min: 20, max: 1000, step: 10 }} />
      <NumberField label={Lz({ es: 'Ancho', en: 'Width' })} sym="b" unit="mm" value={inp.raw.b} onChange={(x) => inp.set('b', x)} error={err('b')} slider={{ min: 2, max: 100, step: 1 }} />
      <NumberField label={Lz({ es: 'Altura (canto)', en: 'Depth' })} sym="h" unit="mm" value={inp.raw.h} onChange={(x) => inp.set('h', x)} error={err('h')} slider={{ min: 2, max: 100, step: 1 }} />
      <div className="sm:col-span-2">
        <NumberField
          label={Lz({ es: 'Módulo de Young', en: "Young's modulus" })}
          sym="E"
          unit="MPa"
          value={inp.raw.E}
          onChange={(x) => inp.set('E', x)}
          error={err('E')}
          hint={Lz({ es: 'Acero ≈ 200 000 MPa; aluminio ≈ 70 000 MPa.', en: 'Steel ≈ 200,000 MPa; aluminium ≈ 70,000 MPa.' })}
        />
      </div>
    </div>
  )

  const more = r && (
    <>
      <MoreCard mode={mode} title={Lz({ es: '¿Qué pasa si…? Proporcionalidades', en: 'What if…? Proportionalities' })}>
        <p className="text-sm text-ink-700 dark:text-ink-300">
          <InlineText
            text={Lz({
              es: 'Antes de mirar la tabla, predice el factor. $\\delta \\propto F$, $\\delta \\propto L^3$ y $\\delta \\propto 1/(b h^3)$: la altura pesa mucho más que el ancho.',
              en: 'Before you look at the table, predict the factor. $\\delta \\propto F$, $\\delta \\propto L^3$ and $\\delta \\propto 1/(b h^3)$: depth matters far more than width.',
            })}
          />
        </p>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full text-sm">
            <thead>
              <tr className="border-b border-ink-200 text-left dark:border-ink-700">
                <th scope="col" className="py-1.5 pr-3 font-semibold">{Lz({ es: 'Cambio', en: 'Change' })}</th>
                <th scope="col" className="py-1.5 pr-3 text-right font-semibold">δ (mm)</th>
                <th scope="col" className="py-1.5 text-right font-semibold">{Lz({ es: 'Factor', en: 'Factor' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
              {whatIf.map((w) => (
                <tr key={w.key}>
                  <th scope="row" className="py-1.5 pr-3 text-left font-normal">
                    <InlineText text={w.label} />
                  </th>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums">{w.res.ok ? fmt(w.res.result.delta) : '-'}</td>
                  <td className="py-1.5 text-right font-mono tabular-nums">×{w.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </MoreCard>
      <MoreCard mode={mode} title={Lz({ es: 'Al comparar con SOLIDWORKS', en: 'When you compare with SOLIDWORKS' })}>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-ink-700 dark:text-ink-300">
          {[
            {
              es: 'Compara la **flecha** en el extremo y la **reacción**: son magnitudes globales que convergen bien al refinar la malla.',
              en: 'Compare the tip **deflection** and the **reaction**: they are global quantities that converge well as you refine the mesh.',
            },
            {
              es: `No compares el máximo de esfuerzo en el borde del empotramiento con los ${fmt(r.stress)} MPa nominales: allí el modelo sólido tiene una singularidad y el pico crece con cada refinamiento. Lee el esfuerzo en una sección algo alejada del apoyo.`,
              en: `Do not compare the peak stress at the edge of the fixed face with the nominal ${fmt(r.stress)} MPa: the solid model has a singularity there and the peak keeps growing with each refinement. Read the stress at a section a little away from the support.`,
            },
            {
              es: 'Una diferencia pequeña en la flecha es normal: el sólido 3D incluye cortante y efectos locales del apoyo que la teoría de vigas ignora.',
              en: 'A small difference in deflection is normal: the 3D solid includes shear and local support effects that beam theory ignores.',
            },
          ].map((x, i) => (
            <li key={i}>
              <InlineText text={Lz(x)} />
            </li>
          ))}
        </ul>
      </MoreCard>
    </>
  )

  return (
    <LabFrame
      id="cantilever"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={r ? <ResultTable rows={resultRows} /> : null}
      issues={out.issues}
      more={more || undefined}
      onReset={inp.reset}
      exportRows={() => [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]}
      params={{ F: v.F, L: v.L, b: v.b, h: v.h, E: v.E }}
      theory={{
        equations: [
          { tex: 'I = \\frac{b h^3}{12},\\qquad \\delta = \\frac{F L^3}{3 E I},\\qquad \\theta = \\frac{F L^2}{2 E I}' },
          { tex: 'v(x) = \\frac{F x^2 (3L - x)}{6 E I},\\qquad M_{max} = F L,\\qquad \\sigma_{nom} = \\frac{M\\,(h/2)}{I}' },
          {
            label: { es: 'Estimación del cortante (Timoshenko, $\\nu = 0.3$, $\\kappa = 5/6$):', en: 'Shear estimate (Timoshenko, $\\nu = 0.3$, $\\kappa = 5/6$):' },
            tex: '\\frac{\\delta_s}{\\delta_b} = \\frac{3EI}{\\kappa G A L^2},\\qquad G = \\frac{E}{2(1+\\nu)}',
          },
        ],
        assumptions: [
          { es: 'Teoría de Euler–Bernoulli: las secciones planas siguen planas y perpendiculares al eje; se desprecia la deformación por cortante.', en: 'Euler–Bernoulli theory: plane sections stay plane and normal to the axis; shear deformation is neglected.' },
          { es: 'Material elástico lineal, homogéneo e isótropo; sección rectangular constante.', en: 'Linear elastic, homogeneous, isotropic material; constant rectangular section.' },
          { es: 'Empotramiento perfecto (giro y desplazamiento nulos) y carga puntual en el extremo, en el plano de la altura $h$.', en: 'Perfect clamp (zero rotation and displacement) and a point load at the tip, in the plane of the depth $h$.' },
          { es: 'Pequeñas deflexiones: la geometría no cambia de forma apreciable al cargar.', en: 'Small deflections: the geometry does not change appreciably under load.' },
        ],
        domain: [
          { es: 'Todas las dimensiones y $E$ positivas.', en: 'All dimensions and $E$ positive.' },
          { es: '$\\delta/L \\lesssim 0.1$ (pequeñas deflexiones) y $L/h \\gtrsim 10$ (cortante despreciable).', en: '$\\delta/L \\lesssim 0.1$ (small deflections) and $L/h \\gtrsim 10$ (negligible shear).' },
          { es: '$\\sigma_{nom}$ por debajo del límite de proporcionalidad del material.', en: '$\\sigma_{nom}$ below the material’s proportional limit.' },
        ],
        sources: [
          { es: 'Caso de referencia del curso: informe de mejora del Aula FEA, práctica modelo de viga en voladizo (I = 1 666.67 mm⁴, δ = 0.800 mm, σ = 60 MPa).', en: 'Course reference case: Aula FEA improvement report, model cantilever practice (I = 1,666.67 mm⁴, δ = 0.800 mm, σ = 60 MPa).' },
          { es: 'Fórmulas de vigas: J. M. Gere y B. J. Goodno, *Mecánica de materiales*, Cengage, cap. 9 (deflexiones).', en: 'Beam formulas: J. M. Gere and B. J. Goodno, *Mechanics of Materials*, Cengage, ch. 9 (deflections).' },
          { es: 'Corrección por cortante: S. P. Timoshenko y J. M. Gere, *Mechanics of Materials*; factor $\\kappa = 5/6$ para sección rectangular.', en: 'Shear correction: S. P. Timoshenko and J. M. Gere, *Mechanics of Materials*; $\\kappa = 5/6$ for a rectangular section.' },
        ],
      }}
    />
  )
}
