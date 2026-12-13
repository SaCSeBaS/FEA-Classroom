import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import { MESH_MAX_N, MESH_PROBLEM, meshArea, meshConvergence, meshExact } from '../compute/meshConvergence'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import { Choice, NumberField, fieldError } from '../ui/fields'
import { fmt, fmtPct, texNum } from '../ui/format'
import LineChart from '../ui/LineChart'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { DEFORMED, Dim, FigLegend, LOAD, Wall } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'

const DEFAULTS = { n: 4, order: 1 }
const P = MESH_PROBLEM

export default function MeshConvergenceLab({ mode, preset, caption }: LabProps) {
  const { t, L, lang } = useI18n()
  const inp = useLabInputs(DEFAULTS, preset)
  const out = meshConvergence({ n: inp.num.n, order: inp.num.order })
  const r = out.ok ? out.result : null
  const err = (f: string) => fieldError(out.issues, f, lang)
  const c = r?.current
  const orderName = (o: number) => (o === 2 ? L({ es: 'cuadrático', en: 'quadratic' }) : L({ es: 'lineal', en: 'linear' }))

  const inputRows: ResultRow[] = [
    { key: 'n', label: L({ es: 'Número de elementos', en: 'Number of elements' }), sym: 'n', value: inp.num.n },
    { key: 'order', label: L({ es: 'Orden del elemento', en: 'Element order' }), sym: 'p', value: inp.num.order },
  ]
  const resultRows: ResultRow[] =
    r && c
      ? [
          { key: 'dof', label: L({ es: 'Grados de libertad (total / libres)', en: 'Degrees of freedom (total / free)' }), sym: 'N_{dof}', value: `${c.dofs} / ${c.freeDofs}` },
          { key: 'u', label: L({ es: 'Desplazamiento en la punta (MEF)', en: 'Tip displacement (FEM)' }), sym: 'u_h(L)', value: c.tipDisp, unit: 'mm', sig: 6, strong: true },
          { key: 'uex', label: L({ es: 'Desplazamiento exacto', en: 'Exact displacement' }), sym: 'u(L)', value: r.exact.tipDisp, unit: 'mm', sig: 6 },
          { key: 'eu', label: L({ es: 'Error en desplazamiento', en: 'Displacement error' }), sym: 'e_u', value: fmtPct(c.tipError) },
          { key: 's', label: L({ es: 'Esfuerzo en la raíz (MEF)', en: 'Root stress (FEM)' }), sym: '\\sigma_h(0)', value: c.rootStress, unit: 'MPa', sig: 5, strong: true },
          { key: 'sex', label: L({ es: 'Esfuerzo exacto', en: 'Exact stress' }), sym: '\\sigma(0)', value: r.exact.rootStress, unit: 'MPa', sig: 5 },
          { key: 'es', label: L({ es: 'Error en esfuerzo', en: 'Stress error' }), sym: 'e_\\sigma', value: fmtPct(c.rootStressError) },
          { key: 'pu', label: L({ es: 'Orden observado, desplazamiento', en: 'Observed order, displacement' }), sym: 'e_u \\propto h^{p}', value: r.rateDisp, sig: 3 },
          { key: 'ps', label: L({ es: 'Orden observado, esfuerzo', en: 'Observed order, stress' }), sym: 'e_\\sigma \\propto h^{p}', value: r.rateStress, sig: 3 },
        ]
      : []

  // --- figure: tapered bar with the mesh -------------------------------------
  const W = 460
  const x0 = 40
  const len = 380
  const yc = 60
  const hPx = (x: number) => (meshArea(x) / P.A0) * 44
  const n = c?.n ?? 0
  const order = c?.order ?? 1
  const figure = (
    <>
      <svg
        viewBox={`0 0 ${W} 140`}
        className="h-auto w-full"
        role="img"
        aria-label={L({
          es: `Barra cónica empotrada a la izquierda, con carga axial distribuida, dividida en ${n} elementos ${orderName(order)}es.`,
          en: `Tapered bar fixed on the left, with a distributed axial load, divided into ${n} ${orderName(order)} elements.`,
        })}
      >
        <Wall x={x0} y={yc} h={70} side="right" />
        <path
          d={`M${x0} ${yc - hPx(0) / 2}L${x0 + len} ${yc - hPx(P.L) / 2}L${x0 + len} ${yc + hPx(P.L) / 2}L${x0} ${yc + hPx(0) / 2}Z`}
          fill="currentColor"
          fillOpacity={0.08}
          stroke="currentColor"
          strokeWidth={1.5}
        />
        {/* distributed load q, drawn as small arrows along the axis */}
        <g className={LOAD}>
          {Array.from({ length: 9 }, (_, i) => {
            const x = x0 + 20 + (i * (len - 30)) / 8
            return (
              <g key={i}>
                <line x1={x - 12} y1={yc} x2={x} y2={yc} stroke="currentColor" strokeWidth={1.2} />
                <path d={`M${x + 3} ${yc}L${x - 3} ${yc - 3}L${x - 3} ${yc + 3}Z`} fill="currentColor" />
              </g>
            )
          })}
          <text x={x0 + len - 4} y={yc - hPx(P.L) / 2 - 8} textAnchor="end" className="fill-current text-[11px] font-semibold">
            q = {P.q} N/mm
          </text>
        </g>
        {c && (
          <g className={DEFORMED}>
            {Array.from({ length: n + 1 }, (_, e) => {
              const x = (e * P.L) / n
              const px = x0 + (x / P.L) * len
              return <line key={`b${e}`} x1={px} x2={px} y1={yc - hPx(x) / 2 - 4} y2={yc + hPx(x) / 2 + 4} stroke="currentColor" strokeWidth={1.5} />
            })}
            {n <= 32 &&
              c.x.map((x, i) => (
                <circle
                  key={`n${i}`}
                  cx={x0 + (x / P.L) * len}
                  cy={yc + 30}
                  r={n > 16 ? 2 : 3}
                  fill={order === 2 && i % 2 === 1 ? 'none' : 'currentColor'}
                  stroke="currentColor"
                />
              ))}
          </g>
        )}
        <Dim x1={x0} x2={x0 + len} y={122} label={`L = ${P.L} mm`} />
        <text x={x0 + 4} y={yc - hPx(0) / 2 - 6} className="fill-current text-[10px]">
          A₀ = {P.A0} mm²
        </text>
      </svg>
      <FigLegend
        items={[
          { label: L({ es: 'Barra (área decreciente)', en: 'Bar (decreasing area)' }) },
          { label: L({ es: 'Límites de elemento y nodos (huecos: nodos intermedios)', en: 'Element boundaries and nodes (hollow: mid-side nodes)' }), className: DEFORMED },
          { label: L({ es: 'Carga distribuida', en: 'Distributed load' }), className: LOAD },
        ]}
      />
    </>
  )

  const inputs = (
    <div className="space-y-4">
      <NumberField
        label={L({ es: 'Número de elementos', en: 'Number of elements' })}
        sym="n"
        value={inp.raw.n}
        onChange={(v) => inp.set('n', v)}
        error={err('n')}
        slider={{ min: 1, max: MESH_MAX_N, step: 1 }}
        hint={L({ es: `Entero de 1 a ${MESH_MAX_N}.`, en: `Whole number from 1 to ${MESH_MAX_N}.` })}
      />
      <Choice
        legend={L({ es: 'Orden del elemento', en: 'Element order' })}
        value={inp.raw.order === '2' ? '2' : '1'}
        options={[
          { value: '1', label: L({ es: 'Lineal (2 nodos)', en: 'Linear (2 nodes)' }) },
          { value: '2', label: L({ es: 'Cuadrático (3 nodos)', en: 'Quadratic (3 nodes)' }) },
        ]}
        onChange={(v) => inp.set('order', v)}
      />
      <div className="rounded-lg bg-ink-50 p-3 text-xs leading-5 text-ink-600 dark:bg-ink-800/50 dark:text-ink-400">
        <InlineText
          text={L({
            es: `Problema fijo (valores ilustrativos): $E = ${texNum(P.E)}$ MPa, $L = ${P.L}$ mm, $A$ varía linealmente de $${P.A0}$ a $${P.A1}$ mm², carga $q = ${P.q}$ N/mm.`,
            en: `Fixed problem (illustrative values): $E = ${texNum(P.E)}$ MPa, $L = ${P.L}$ mm, $A$ varies linearly from $${P.A0}$ to $${P.A1}$ mm², load $q = ${P.q}$ N/mm.`,
          })}
        />
      </div>
    </div>
  )

  const ex = meshExact()
  const exactStress: [number, number][] = Array.from({ length: 41 }, (_, i) => {
    const x = (i * P.L) / 40
    return [x, ex.stress(x)]
  })
  const more = r && c && (
    <>
      <MoreCard mode={mode} title={L({ es: 'Error frente al número de elementos', en: 'Error versus number of elements' })}>
        <LineChart
          title={L({
            es: `Error relativo del desplazamiento en la punta y del esfuerzo en la raíz frente a n, elementos ${orderName(c.order)}es, escala logarítmica`,
            en: `Relative error of tip displacement and root stress versus n, ${orderName(c.order)} elements, logarithmic scale`,
          })}
          logX
          logY
          xLabel={L({ es: 'Número de elementos n', en: 'Number of elements n' })}
          yLabel={L({ es: 'Error relativo', en: 'Relative error' })}
          series={[
            { id: 'u', label: L({ es: 'Desplazamiento en la punta', en: 'Tip displacement' }), tone: 0, marker: 'circle', lines: [r.sweep.map((s) => [s.n, Math.max(s.tipError, 1e-12)])] },
            { id: 's', label: L({ es: 'Esfuerzo en la raíz', en: 'Root stress' }), tone: 1, marker: 'square', dashed: true, lines: [r.sweep.map((s) => [s.n, Math.max(s.rootStressError, 1e-12)])] },
          ]}
          highlight={{ x: c.n, y: Math.max(c.rootStressError, 1e-12), label: `n = ${c.n}` }}
        />
        <p className="mt-3 text-sm leading-6 text-ink-700 dark:text-ink-300">
          <InlineText
            text={L({
              es: `Pendientes observadas: desplazamiento $\\approx h^{${texNum(r.rateDisp, 2)}}$, esfuerzo $\\approx h^{${texNum(r.rateStress, 2)}}$. El esfuerzo sale de **derivar** el desplazamiento ($\\sigma = E\\,du/dx$), y derivar cuesta un orden de precisión: por eso el desplazamiento converge más rápido que el esfuerzo.`,
              en: `Observed slopes: displacement $\\approx h^{${texNum(r.rateDisp, 2)}}$, stress $\\approx h^{${texNum(r.rateStress, 2)}}$. Stress comes from **differentiating** the displacement ($\\sigma = E\\,du/dx$), and differentiating costs one order of accuracy: that is why displacement converges faster than stress.`,
            })}
          />
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-200 text-right dark:border-ink-700">
                <th scope="col" className="py-1.5 pr-2 text-left font-semibold">n</th>
                <th scope="col" className="py-1.5 pr-2 font-semibold">DOF</th>
                <th scope="col" className="py-1.5 pr-2 font-semibold">u(L) mm</th>
                <th scope="col" className="py-1.5 pr-2 font-semibold">{L({ es: 'Cambio vs. malla anterior', en: 'Change vs. previous mesh' })}</th>
                <th scope="col" className="py-1.5 pr-2 font-semibold">e_u</th>
                <th scope="col" className="py-1.5 font-semibold">e_σ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 font-mono tabular-nums dark:divide-ink-800">
              {r.sweep.map((s, i) => (
                <tr key={s.n} className={s.n === c.n ? 'font-semibold' : undefined}>
                  <th scope="row" className="py-1 pr-2 text-left font-sans">
                    {s.n}
                    {s.n === c.n && <span className="ml-1 text-xs font-normal">({L({ es: 'actual', en: 'current' })})</span>}
                  </th>
                  <td className="py-1 pr-2 text-right">{s.dofs}</td>
                  <td className="py-1 pr-2 text-right">{fmt(s.tipDisp, 6)}</td>
                  <td className="py-1 pr-2 text-right">{i === 0 ? '-' : fmtPct(Math.abs(s.tipDisp - r.sweep[i - 1].tipDisp) / Math.abs(s.tipDisp), 2)}</td>
                  <td className="py-1 pr-2 text-right">{fmtPct(s.tipError, 2)}</td>
                  <td className="py-1 text-right">{fmtPct(s.rootStressError, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs leading-5 text-ink-500 dark:text-ink-400">
          <InlineText
            text={L({
              es: 'En un modelo real no conoces la solución exacta: usas la columna **cambio vs. malla anterior**. Una tolerancia docente inicial es que la magnitud de interés cambie menos de 2 % entre dos refinamientos sucesivos; no es un criterio universal de diseño.',
              en: 'In a real model you do not know the exact solution: you use the **change vs. previous mesh** column. A starting teaching tolerance is that the quantity of interest changes by less than 2 % between two successive refinements; it is not a universal design criterion.',
            })}
          />
        </p>
      </MoreCard>
      <MoreCard mode={mode} title={L({ es: 'Esfuerzo a lo largo de la barra', en: 'Stress along the bar' })}>
        <LineChart
          title={L({ es: 'Esfuerzo exacto y esfuerzo MEF a lo largo de la barra', en: 'Exact and FEM stress along the bar' })}
          xLabel={L({ es: 'Posición x (mm)', en: 'Position x (mm)' })}
          yLabel={L({ es: 'Esfuerzo σ (MPa)', en: 'Stress σ (MPa)' })}
          includeY={[0]}
          series={[
            { id: 'ex', label: L({ es: 'Exacto', en: 'Exact' }), tone: 'ref', dashed: true, lines: [exactStress] },
            { id: 'fe', label: L({ es: `MEF, ${c.n} elementos ${orderName(c.order)}es`, en: `FEM, ${c.n} ${orderName(c.order)} elements` }), tone: 0, lines: c.stressCurve },
          ]}
          sig={4}
        />
        <p className="mt-2 text-sm leading-6 text-ink-700 dark:text-ink-300">
          <InlineText
            text={L({
              es: 'Fíjate en los **saltos** entre elementos: el desplazamiento es continuo, pero su derivada no. Los programas comerciales promedian esos saltos en los nodos para dibujar mapas suaves, lo que puede ocultar que la malla aún es gruesa.',
              en: 'Notice the **jumps** between elements: displacement is continuous, but its derivative is not. Commercial codes average those jumps at the nodes to draw smooth plots, which can hide that the mesh is still coarse.',
            })}
          />
        </p>
      </MoreCard>
    </>
  )

  return (
    <LabFrame
      id="mesh-convergence"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={r ? <ResultTable rows={resultRows} /> : null}
      issues={out.issues}
      more={more || undefined}
      onReset={inp.reset}
      exportRows={() => {
        const rows = [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]
        if (r)
          for (const s of r.sweep) {
            rows.push({ section: 'sweep', name: `n=${s.n} u(L)`, value: s.tipDisp, unit: 'mm' })
            rows.push({ section: 'sweep', name: `n=${s.n} sigma(0)`, value: s.rootStress, unit: 'MPa' })
          }
        return rows
      }}
      params={{ n: inp.num.n, order: inp.num.order }}
      theory={{
        equations: [
          { tex: 'A(x) = A_0\\left(1 - c\\,\\frac{x}{L}\\right),\\quad c = 1 - \\frac{A_1}{A_0},\\qquad N(x) = q\\,(L - x)' },
          { tex: 'u(L) = \\frac{qL^2}{EA_0}\\left[\\frac{1}{c} + \\left(1 - \\frac{1}{c}\\right)\\frac{-\\ln(1-c)}{c}\\right],\\qquad \\sigma(0) = \\frac{qL}{A_0}' },
          { tex: 'k^e_{ij} = \\int_e E\\,A(x)\\,N_i\'\\,N_j\'\\,dx,\\qquad f^e_i = \\int_e q\\,N_i\\,dx,\\qquad \\sigma_h = E\\,\\frac{du_h}{dx}' },
        ],
        assumptions: [
          { es: 'Barra elástica lineal en tracción, empotrada en $x = 0$ y libre en $x = L$.', en: 'Linear elastic bar in tension, fixed at $x = 0$ and free at $x = L$.' },
          { es: 'El área varía linealmente; se integra con 3 puntos de Gauss (exacto para este integrando).', en: 'The area varies linearly; integration uses 3 Gauss points (exact for this integrand).' },
          { es: 'Cargas nodales consistentes; esfuerzo evaluado en $x = 0$ dentro del primer elemento.', en: 'Consistent nodal loads; stress evaluated at $x = 0$ inside the first element.' },
          { es: 'Se usa una barra cónica a propósito: con área constante, los elementos lineales en 1D dan desplazamientos nodales exactos y no se vería la convergencia.', en: 'A tapered bar is used on purpose: with constant area, 1D linear elements give exact nodal displacements and no convergence would be visible.' },
        ],
        domain: [
          { es: '$n$ entero entre 1 y 64; orden 1 (lineal) o 2 (cuadrático).', en: '$n$ a whole number between 1 and 64; order 1 (linear) or 2 (quadratic).' },
        ],
        sources: [
          { es: 'Solución exacta derivada por integración directa de $du/dx = N(x)/(E A(x))$ y comprobada en `check:labs`.', en: 'Exact solution derived by direct integration of $du/dx = N(x)/(E A(x))$ and checked in `check:labs`.' },
          { es: 'Orden de convergencia de elementos de Lagrange: T. J. R. Hughes, *The Finite Element Method*, Dover, cap. 1; D. L. Logan, *A First Course in the Finite Element Method*, Cengage.', en: 'Convergence order of Lagrange elements: T. J. R. Hughes, *The Finite Element Method*, Dover, ch. 1; D. L. Logan, *A First Course in the Finite Element Method*, Cengage.' },
          { es: 'Tolerancia docente de 2 % entre refinamientos: informe de mejora del Aula FEA, protocolo de aceptación de resultados.', en: '2 % teaching tolerance between refinements: Aula FEA improvement report, result acceptance protocol.' },
        ],
      }}
    />
  )
}
