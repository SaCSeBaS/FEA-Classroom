import { useState } from 'react'
import InlineText from '@/components/content/InlineText'
import { DisplayMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import { springs } from '../compute/springs'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import { Choice, NumberField, SelectField, fieldError } from '../ui/fields'
import { fmt, texNum } from '../ui/format'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, DEFORMED, FigLegend, LOAD, Wall } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'

const DEFAULTS = { n: 3, k1: 100, k2: 200, k3: 400, k4: 300, k5: 150, F: 1000 }
const K_KEYS = ['k1', 'k2', 'k3', 'k4', 'k5'] as const

/** Zig-zag spring between x1 and x2 at height y. */
function Spring({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const lead = 8
  const coils = 6
  const span = x2 - x1 - 2 * lead
  const pts = [`${x1},${y}`, `${x1 + lead},${y}`]
  for (let i = 0; i < coils; i++) {
    pts.push(`${x1 + lead + (span * (i + 0.5)) / coils},${y + (i % 2 === 0 ? -8 : 8)}`)
  }
  pts.push(`${x2 - lead},${y}`, `${x2},${y}`)
  return <polyline points={pts.join(' ')} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
}

export default function SpringSystemLab({ mode, preset, caption }: LabProps) {
  const { t, L, lang } = useI18n()
  const inp = useLabInputs(DEFAULTS, preset)
  const nRaw = inp.num.n
  const n = Number.isInteger(nRaw) && nRaw >= 1 && nRaw <= 5 ? nRaw : 0
  const [loadNodeSel, setLoadNode] = useState<number | null>(null)
  const loadNode = loadNodeSel !== null && loadNodeSel <= n + 1 ? loadNodeSel : n + 1
  const [highlight, setHighlight] = useState('none')
  const ks = K_KEYS.map((k) => inp.num[k])
  const out = springs({ n: nRaw, k: ks, F: inp.num.F, loadNode })
  const r = out.ok ? out.result : null
  const err = (f: string) => fieldError(out.issues, f, lang)
  const hl = highlight === 'none' ? -1 : Number(highlight)

  const inputRows: ResultRow[] = [
    { key: 'n', label: L({ es: 'Número de resortes', en: 'Number of springs' }), sym: 'n', value: nRaw },
    ...K_KEYS.slice(0, n).map((k, i) => ({ key: k, label: L({ es: `Rigidez del resorte ${i + 1}`, en: `Stiffness of spring ${i + 1}` }), sym: `k_${i + 1}`, value: inp.num[k], unit: 'N/mm' })),
    { key: 'F', label: L({ es: 'Fuerza', en: 'Force' }), sym: 'F', value: inp.num.F, unit: 'N' },
    { key: 'node', label: L({ es: 'Nodo cargado', en: 'Loaded node' }), value: loadNode },
  ]
  const resultRows: ResultRow[] = r
    ? [
        ...r.u.slice(1).map((u, i) => ({
          key: `u${i + 2}`,
          label: L({ es: `Desplazamiento del nodo ${i + 2}`, en: `Displacement of node ${i + 2}` }),
          sym: `u_${i + 2}`,
          value: u,
          unit: 'mm',
          strong: i + 2 === r.nodes,
        })),
        ...r.springForce.map((f, i) => ({
          key: `f${i + 1}`,
          label: L({ es: `Fuerza en el resorte ${i + 1}`, en: `Force in spring ${i + 1}` }),
          sym: `f_${i + 1}`,
          value: f,
          unit: 'N',
          note: Math.abs(f) < 1e-9 ? L({ es: 'descargado', en: 'unloaded' }) : f > 0 ? L({ es: 'tracción', en: 'tension' }) : L({ es: 'compresión', en: 'compression' }),
        })),
        { key: 'R', label: L({ es: 'Reacción en el nodo 1', en: 'Reaction at node 1' }), sym: 'R_1', value: r.reaction, unit: 'N', strong: true },
        { key: 'bal', label: L({ es: 'Balance R₁ + F (debe ser 0)', en: 'Balance R₁ + F (should be 0)' }), sym: '\\Sigma F', value: Math.abs(r.balance) < 1e-9 * Math.max(1, Math.abs(inp.num.F)) ? 0 : r.balance, unit: 'N' },
        { key: 'keq', label: L({ es: 'Rigidez equivalente en serie', en: 'Equivalent series stiffness' }), sym: 'k_{eq} = 1/\\sum 1/k_i', value: r.kEq, unit: 'N/mm' },
      ]
    : []

  // --- figure -------------------------------------------------------------
  const W = 460
  const x0 = 30
  const usable = 340
  const step = n > 0 ? usable / n : usable
  const y = 50
  const nodeX = (i: number) => x0 + i * step
  const maxU = r ? Math.max(...r.u.map(Math.abs)) : 0
  // Arrow lengths are proportional to u, the largest drawn at 80 % of a spring.
  const uPx = (u: number) => (maxU > 0 ? (u / maxU) * Math.min(step * 0.8, 80) : 0)
  const figure = (
    <>
      <svg
        viewBox={`0 0 ${W} 130`}
        className="h-auto w-full"
        role="img"
        aria-label={L({
          es: `${n} resortes en serie; nodo 1 empotrado a la izquierda, fuerza en el nodo ${loadNode}. Debajo, flechas con el desplazamiento de cada nodo, amplificado.`,
          en: `${n} springs in series; node 1 fixed on the left, force at node ${loadNode}. Below, arrows with each node's displacement, magnified.`,
        })}
      >
        <Wall x={x0} y={y} h={50} side="right" />
        {Array.from({ length: n }, (_, e) => (
          <g key={e} className={hl === e ? 'text-accent-700 dark:text-accent-300' : undefined}>
            <Spring x1={nodeX(e)} x2={nodeX(e + 1)} y={y} />
            <text x={(nodeX(e) + nodeX(e + 1)) / 2} y={y - 14} textAnchor="middle" className={`fill-current text-[11px] ${hl === e ? 'font-bold' : ''}`}>
              k{e + 1}
            </text>
          </g>
        ))}
        {Array.from({ length: n + 1 }, (_, i) => (
          <g key={i}>
            <circle cx={nodeX(i)} cy={y} r={5} fill="var(--chart-surface, white)" stroke="currentColor" strokeWidth={1.5} className="[--chart-surface:white] dark:[--chart-surface:#0f172a]" />
            <text x={nodeX(i) + (i === 0 ? 10 : 0)} y={y + 20} textAnchor="middle" className="fill-current text-[11px]">
              {i + 1}
            </text>
          </g>
        ))}
        {n > 0 && Number.isFinite(inp.num.F) && inp.num.F !== 0 && (
          <Arrow
            className={LOAD}
            x1={nodeX(loadNode - 1) + (inp.num.F > 0 ? 0 : 34)}
            y1={y - 26}
            x2={nodeX(loadNode - 1) + (inp.num.F > 0 ? 34 : 0)}
            y2={y - 26}
          />
        )}
        {n > 0 && Number.isFinite(inp.num.F) && inp.num.F !== 0 && (
          <text x={nodeX(loadNode - 1) + 17} y={y - 32} textAnchor="middle" className={`fill-current text-[11px] font-semibold ${LOAD}`}>
            F
          </text>
        )}
        {r && (
          <g className={DEFORMED}>
            {r.u.map((u, i) =>
              i === 0 ? null : (
                <g key={i}>
                  <line x1={nodeX(i)} x2={nodeX(i)} y1={y + 28} y2={y + 52} stroke="currentColor" strokeWidth={1} strokeDasharray="2 2" />
                  {Math.abs(uPx(u)) > 2 && <Arrow x1={nodeX(i)} y1={y + 46} x2={nodeX(i) + uPx(u)} y2={y + 46} head={7} />}
                  <text x={nodeX(i)} y={y + 66} textAnchor="middle" className="fill-current text-[10px]">
                    u{i + 1} = {fmt(u, 3)}
                  </text>
                </g>
              ),
            )}
          </g>
        )}
      </svg>
      <FigLegend
        items={[
          { label: L({ es: 'Resortes y nodos', en: 'Springs and nodes' }) },
          { label: L({ es: 'Desplazamientos (flechas proporcionales a u)', en: 'Displacements (arrows proportional to u)' }), className: DEFORMED },
          { label: L({ es: 'Fuerza aplicada', en: 'Applied force' }), className: LOAD },
        ]}
      />
    </>
  )

  const nOptions = [1, 2, 3, 4, 5].map((i) => ({ value: String(i), label: String(i) }))
  const inputs = (
    <div className="space-y-4">
      <Choice
        legend={L({ es: 'Número de resortes n', en: 'Number of springs n' })}
        value={n ? String(n) : '3'}
        options={nOptions}
        onChange={(v) => inp.set('n', v)}
        compact
      />
      {err('n') && <p className="text-xs text-red-700 dark:text-red-400">{err('n')}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {K_KEYS.slice(0, n).map((k, i) => (
          <NumberField
            key={k}
            label={L({ es: `Resorte ${i + 1}`, en: `Spring ${i + 1}` })}
            sym={`k_${i + 1}`}
            unit="N/mm"
            value={inp.raw[k]}
            onChange={(v) => inp.set(k, v)}
            error={err(k)}
            slider={{ min: 10, max: 1000, step: 10 }}
          />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label={L({ es: 'Fuerza', en: 'Force' })} sym="F" unit="N" value={inp.raw.F} onChange={(v) => inp.set('F', v)} error={err('F')} />
        <SelectField
          label={L({ es: 'Nodo cargado', en: 'Loaded node' })}
          value={String(loadNode)}
          options={Array.from({ length: Math.max(n, 1) }, (_, i) => ({
            value: String(i + 2),
            label: i + 2 === n + 1 ? L({ es: `Nodo ${i + 2} (extremo)`, en: `Node ${i + 2} (end)` }) : L({ es: `Nodo ${i + 2}`, en: `Node ${i + 2}` }),
          }))}
          onChange={(v) => setLoadNode(Number(v))}
        />
      </div>
    </div>
  )

  // --- matrices -------------------------------------------------------------
  const symCell = (i: number, j: number) => {
    if (!r) return ''
    const c = r.contributions[i][j]
    if (c.length === 0) return '0'
    const sign = i === j ? '' : '−'
    return c.map((e) => `${sign}k${e + 1}`).join(' + ')
  }
  const more = r && (
    <>
      <MoreCard mode={mode} title={L({ es: '1. Matrices elementales', en: '1. Element matrices' })}>
        <p className="text-sm text-ink-700 dark:text-ink-300">
          <InlineText text={L({ es: 'Cada resorte $e$ une los nodos $e$ y $e+1$ con $\\mathbf{k}_e = k_e\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$:', en: 'Each spring $e$ joins nodes $e$ and $e+1$ with $\\mathbf{k}_e = k_e\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$:' })} />
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {r.elementK.map((ke, e) => (
            <DisplayMath
              key={e}
              tex={`\\mathbf{k}_{${e + 1}} = \\begin{bmatrix}${texNum(ke[0][0])} & ${texNum(ke[0][1])}\\\\${texNum(ke[1][0])} & ${texNum(ke[1][1])}\\end{bmatrix}\;\\scriptsize\\begin{matrix}u_{${e + 1}}\\\\u_{${e + 2}}\\end{matrix}`}
            />
          ))}
        </div>
      </MoreCard>
      <MoreCard mode={mode} title={L({ es: '2. Matriz global ensamblada K (N/mm)', en: '2. Assembled global matrix K (N/mm)' })}>
        <p className="text-sm text-ink-700 dark:text-ink-300">
          <InlineText
            text={L({
              es: 'Cada elemento suma sus cuatro términos en las filas y columnas de sus nodos. Elige un elemento para resaltar su huella; debajo de cada número ves qué rigideces se sumaron.',
              en: 'Each element adds its four terms into the rows and columns of its nodes. Pick an element to highlight its footprint; under each number you can see which stiffnesses were added.',
            })}
          />
        </p>
        <div className="mt-2">
          <Choice
            legend={L({ es: 'Resaltar el aporte de', en: 'Highlight the contribution of' })}
            value={highlight}
            options={[
              { value: 'none', label: L({ es: 'Ninguno', en: 'None' }) },
              ...r.elementK.map((_, e) => ({ value: String(e), label: L({ es: `Resorte ${e + 1}`, en: `Spring ${e + 1}` }) })),
            ]}
            onChange={setHighlight}
            compact
          />
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="border-collapse text-xs sm:text-sm">
            <caption className="sr-only">K</caption>
            <thead>
              <tr>
                <th scope="col" className="p-1" />
                {r.K.map((_, j) => (
                  <th key={j} scope="col" className="p-1 text-center font-semibold text-ink-500">
                    u{j + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {r.K.map((row, i) => (
                <tr key={i}>
                  <th scope="row" className="p-1 pr-2 text-right font-semibold text-ink-500">
                    {i + 1}
                  </th>
                  {row.map((v, j) => {
                    const on = hl >= 0 && r.contributions[i][j].includes(hl)
                    const fixedRow = i === 0 || j === 0
                    return (
                      <td
                        key={j}
                        className={[
                          'min-w-[4.5rem] border p-1.5 text-center align-top',
                          on
                            ? 'border-2 border-accent-600 bg-accent-100 font-semibold dark:border-accent-400 dark:bg-accent-900/50'
                            : 'border-ink-200 dark:border-ink-700',
                          fixedRow && !on ? 'bg-ink-50 text-ink-500 dark:bg-ink-800/60' : '',
                        ].join(' ')}
                      >
                        <span className="block font-mono tabular-nums">{fmt(v, 4)}</span>
                        <span className="block text-[10px] text-ink-500 dark:text-ink-400">
                          {on && <span aria-hidden="true">◆ </span>}
                          {symCell(i, j)}
                        </span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">
          {L({
            es: 'Celdas con ◆ y borde grueso: aporte del resorte elegido. Fila y columna 1 en gris: grado de libertad fijo (se eliminan al aplicar el apoyo). K es simétrica, en banda y, sin apoyos, singular.',
            en: 'Cells with ◆ and a thick border: contribution of the selected spring. Row and column 1 in grey: fixed degree of freedom (removed when the support is applied). K is symmetric, banded and, without supports, singular.',
          })}
        </p>
      </MoreCard>
      <MoreCard mode={mode} title={L({ es: '3. Sistema reducido y solución', en: '3. Reduced system and solution' })}>
        <p className="text-sm text-ink-700 dark:text-ink-300">
          <InlineText text={L({ es: 'Con $u_1 = 0$ se borran la fila y la columna 1 y queda $\\mathbf{K}_r\\,\\mathbf{u}_r = \\mathbf{f}_r$:', en: 'With $u_1 = 0$, row and column 1 are deleted, leaving $\\mathbf{K}_r\\,\\mathbf{u}_r = \\mathbf{f}_r$:' })} />
        </p>
        <DisplayMath
          tex={`\\begin{bmatrix}${r.Kr.map((row) => row.map((v) => texNum(v)).join(' & ')).join('\\\\')}\\end{bmatrix}\\begin{Bmatrix}${r.Kr.map((_, i) => `u_{${i + 2}}`).join('\\\\')}\\end{Bmatrix} = \\begin{Bmatrix}${r.fr.map((v) => texNum(v)).join('\\\\')}\\end{Bmatrix}`}
        />
        <DisplayMath tex={`\\Rightarrow\\ \\begin{Bmatrix}${r.u.slice(1).map((_, i) => `u_{${i + 2}}`).join('\\\\')}\\end{Bmatrix} = \\begin{Bmatrix}${r.u.slice(1).map((v) => texNum(v)).join('\\\\')}\\end{Bmatrix}\\ \\text{mm}`} />
        <p className="text-sm text-ink-700 dark:text-ink-300">
          <InlineText
            text={L({
              es: `Reacción: la fila 1 de $\\mathbf{K}\\mathbf{u}$ da $R_1 = ${texNum(r.reaction)}$ N. Equilibrio: $R_1 + F = ${texNum(Math.abs(r.balance) < 1e-9 ? 0 : r.balance)}$ N.${loadNode === r.nodes ? ` Con la carga en el extremo, $u_{${r.nodes}} = F/k_{eq} = ${texNum(inp.num.F / r.kEq)}$ mm.` : ''}`,
              en: `Reaction: row 1 of $\\mathbf{K}\\mathbf{u}$ gives $R_1 = ${texNum(r.reaction)}$ N. Equilibrium: $R_1 + F = ${texNum(Math.abs(r.balance) < 1e-9 ? 0 : r.balance)}$ N.${loadNode === r.nodes ? ` With the load at the end, $u_{${r.nodes}} = F/k_{eq} = ${texNum(inp.num.F / r.kEq)}$ mm.` : ''}`,
            })}
          />
        </p>
      </MoreCard>
    </>
  )

  return (
    <LabFrame
      id="spring-system"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={r ? <ResultTable rows={resultRows} /> : null}
      issues={out.issues}
      more={more || undefined}
      onReset={() => {
        inp.reset()
        setLoadNode(null)
        setHighlight('none')
      }}
      exportRows={() => {
        const rows = [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]
        if (r) r.K.forEach((row, i) => rows.push({ section: 'K', name: `row ${i + 1}`, value: row.join(' '), unit: 'N/mm' }))
        return rows
      }}
      params={{ n: nRaw, ...Object.fromEntries(K_KEYS.map((k) => [k, inp.num[k]])), F: inp.num.F }}
      theory={{
        equations: [
          { tex: '\\mathbf{k}_e = k_e\\begin{bmatrix}1 & -1\\\\ -1 & 1\\end{bmatrix},\\qquad \\mathbf{K} = \\sum_e \\mathbf{A}_e^{\\mathsf T}\\,\\mathbf{k}_e\\,\\mathbf{A}_e' },
          { tex: '\\mathbf{K}_r\\,\\mathbf{u}_r = \\mathbf{f}_r,\\qquad R_1 = \\sum_j K_{1j}\\,u_j,\\qquad f_e = k_e\\,(u_{e+1} - u_e)' },
          { tex: '\\frac{1}{k_{eq}} = \\sum_{i=1}^{n} \\frac{1}{k_i}\\quad\\text{(serie, carga en el extremo / series, end load)}' },
        ],
        assumptions: [
          { es: 'Resortes lineales ($f = k\\,\\Delta u$), sin masa, solo axiales.', en: 'Linear springs ($f = k\\,\\Delta u$), massless, axial only.' },
          { es: 'Un grado de libertad por nodo (desplazamiento horizontal); nodo 1 empotrado.', en: 'One degree of freedom per node (horizontal displacement); node 1 fixed.' },
          { es: 'Carga estática aplicada en un nodo.', en: 'Static load applied at a node.' },
        ],
        domain: [
          { es: '$1 \\le n \\le 5$ resortes, todos con $k_i > 0$; $F$ de cualquier signo.', en: '$1 \\le n \\le 5$ springs, all with $k_i > 0$; $F$ of either sign.' },
          { es: 'Con $k_i > 0$ y el nodo 1 fijo, $\\mathbf{K}_r$ es definida positiva: siempre hay solución única.', en: 'With $k_i > 0$ and node 1 fixed, $\\mathbf{K}_r$ is positive definite: there is always a unique solution.' },
        ],
        sources: [
          { es: 'Método de rigidez directa para resortes: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, cap. 2.', en: 'Direct stiffness method for springs: D. L. Logan, *A First Course in the Finite Element Method*, Cengage, ch. 2.' },
        ],
      }}
    />
  )
}
