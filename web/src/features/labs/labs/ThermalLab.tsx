import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import InlineText from '@/components/content/InlineText'
import { useI18n } from '@/features/i18n'
import type { Localized } from '@/content/types'
import { CRITERION_NAME, failure, restrainedBar, wall, type MaterialKind, type WallLayer } from '../compute/thermal'
import LabFrame, { MoreCard, type LabProps } from '../ui/LabFrame'
import type { TheoryContent } from '../ui/results'
import { Choice, NumberField, fieldError } from '../ui/fields'
import { fmt, fmtPct, fmtTrim } from '../ui/format'
import { ResultTable, toCsvRows, type ResultRow } from '../ui/results'
import { Arrow, DEFORMED, FigLegend, LOAD, Wall, niceScale } from '../ui/svg'
import { useLabInputs } from '../ui/useLabInputs'
import type { CsvRow } from '../ui/csv'

type Tab = 'wall' | 'bar' | 'failure'
const TABS: Tab[] = ['wall', 'bar', 'failure']

const WALL_DEFAULTS = { k1: 0.72, t1: 200, k2: 0.035, t2: 50, k3: 0.22, t3: 15, Ti: 22, To: 2, hi: 10, ho: 25 }
const BAR_DEFAULTS = { E: 200_000, alpha: 12e-6, dT: 50, L: 1000, sy: 250 }
const FAIL_DEFAULTS = { sx: 80, sy: -40, txy: 30, Sy: 250, Sut: 200, Suc: 700 }

const TAB_LABEL: Record<Tab, Localized> = {
  wall: { es: 'Pared plana', en: 'Plane wall' },
  bar: { es: 'Barra restringida', en: 'Restrained bar' },
  failure: { es: 'Criterio de falla', en: 'Failure criterion' },
}

/** Simple "nice" linear ticks. */
function ticks(min: number, max: number, target = 5): number[] {
  if (min === max) {
    min -= 1
    max += 1
  }
  const raw = (max - min) / target
  const mag = 10 ** Math.floor(Math.log10(raw))
  const r = raw / mag
  const step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag
  const out: number[] = []
  for (let v = Math.floor(min / step) * step; v <= max + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v)
  return out
}

export default function ThermalLab({ mode, caption }: LabProps) {
  const { t, L: Lz, lang } = useI18n()
  const [tab, setTab] = useState<Tab>('wall')
  const baseId = useId()
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ wall: null, bar: null, failure: null })

  // --- state per tab ----------------------------------------------------------
  const w = useLabInputs(WALL_DEFAULTS)
  const [nLayers, setNLayers] = useState(3)
  const [convIn, setConvIn] = useState(true)
  const [convOut, setConvOut] = useState(true)
  const b = useLabInputs(BAR_DEFAULTS)
  const f = useLabInputs(FAIL_DEFAULTS)
  const [material, setMaterial] = useState<MaterialKind>('ductile')

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.indexOf(tab)
    let next: Tab | null = null
    if (e.key === 'ArrowRight') next = TABS[(i + 1) % TABS.length]
    else if (e.key === 'ArrowLeft') next = TABS[(i + TABS.length - 1) % TABS.length]
    else if (e.key === 'Home') next = TABS[0]
    else if (e.key === 'End') next = TABS[TABS.length - 1]
    if (next) {
      e.preventDefault()
      setTab(next)
      tabRefs.current[next]?.focus()
    }
  }

  const tablist = (
    <div role="tablist" aria-label={Lz({ es: 'Parte del laboratorio', en: 'Part of the lab' })} className="flex flex-wrap gap-1 border-b border-ink-200 dark:border-ink-800">
      {TABS.map((id) => {
        const selected = id === tab
        return (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[id] = el
            }}
            id={`${baseId}-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${baseId}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => setTab(id)}
            onKeyDown={onTabKey}
            className={[
              '-mb-px rounded-t-lg border-b-2 px-3 py-1.5 text-sm transition-colors',
              selected
                ? 'border-accent-600 font-semibold text-accent-800 dark:border-accent-400 dark:text-accent-300'
                : 'border-transparent text-ink-600 hover:text-ink-900 dark:text-ink-400 dark:hover:text-ink-100',
            ].join(' ')}
          >
            {Lz(TAB_LABEL[id])}
          </button>
        )
      })}
    </div>
  )

  let panel: ReactNode = null
  let figure: ReactNode = null
  let results: ReactNode | null = null
  let issues = [] as ReturnType<typeof wall>['issues']
  let more: ReactNode = undefined
  let exportRows: () => CsvRow[] = () => []
  let theory: TheoryContent

  if (tab === 'wall') {
    // ======================================================================
    // Tab 1 — layered plane wall
    // ======================================================================
    const layers: WallLayer[] = [1, 2, 3].slice(0, nLayers).map((i) => ({
      k: w.num[`k${i}` as 'k1'],
      t: w.num[`t${i}` as 't1'],
    }))
    const out = wall({ layers, Ti: w.num.Ti, To: w.num.To, hi: convIn ? w.num.hi : null, ho: convOut ? w.num.ho : null })
    const r = out.ok ? out.result : null
    issues = out.issues
    const err = (k: string) => fieldError(out.issues, k, lang)
    const layerName = (i: number) => Lz({ es: `Capa ${i}`, en: `Layer ${i}` })

    panel = (
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Choice
            legend={Lz({ es: 'Número de capas', en: 'Number of layers' })}
            value={String(nLayers) as '1' | '2' | '3'}
            onChange={(v) => setNLayers(Number(v))}
            compact
            options={(['1', '2', '3'] as const).map((v) => ({ value: v, label: v }))}
          />
        </div>
        {[1, 2, 3].slice(0, nLayers).map((i) => (
          <fieldset key={i} className="grid min-w-0 grid-cols-2 gap-3 rounded-lg border border-ink-200 p-3 sm:col-span-2 dark:border-ink-800">
            <legend className="px-1 text-sm font-medium text-ink-800 dark:text-ink-200">{layerName(i)}</legend>
            <NumberField
              label={Lz({ es: 'Conductividad', en: 'Conductivity' })}
              sym={`k_${i}`}
              unit="W/(m·K)"
              value={w.raw[`k${i}` as 'k1']}
              onChange={(v) => w.set(`k${i}` as 'k1', v)}
              error={err(`k${i}`)}
            />
            <NumberField
              label={Lz({ es: 'Espesor', en: 'Thickness' })}
              sym={`t_${i}`}
              unit="mm"
              value={w.raw[`t${i}` as 't1']}
              onChange={(v) => w.set(`t${i}` as 't1', v)}
              error={err(`t${i}`)}
            />
          </fieldset>
        ))}
        <NumberField label={Lz({ es: 'Temperatura interior', en: 'Inside temperature' })} sym="T_i" unit="°C" value={w.raw.Ti} onChange={(v) => w.set('Ti', v)} error={err('Ti')} />
        <NumberField label={Lz({ es: 'Temperatura exterior', en: 'Outside temperature' })} sym="T_o" unit="°C" value={w.raw.To} onChange={(v) => w.set('To', v)} error={err('To')} />
        <div className="min-w-0 space-y-2">
          <label className="flex items-center gap-2 text-sm text-ink-800 dark:text-ink-200">
            <input type="checkbox" className="h-4 w-4 accent-accent-600" checked={convIn} onChange={(e) => setConvIn(e.target.checked)} />
            {Lz({ es: 'Convección interior', en: 'Inside convection' })}
          </label>
          {convIn && <NumberField label={Lz({ es: 'Coeficiente interior', en: 'Inside coefficient' })} sym="h_i" unit="W/(m²·K)" value={w.raw.hi} onChange={(v) => w.set('hi', v)} error={err('hi')} />}
        </div>
        <div className="min-w-0 space-y-2">
          <label className="flex items-center gap-2 text-sm text-ink-800 dark:text-ink-200">
            <input type="checkbox" className="h-4 w-4 accent-accent-600" checked={convOut} onChange={(e) => setConvOut(e.target.checked)} />
            {Lz({ es: 'Convección exterior', en: 'Outside convection' })}
          </label>
          {convOut && <NumberField label={Lz({ es: 'Coeficiente exterior', en: 'Outside coefficient' })} sym="h_o" unit="W/(m²·K)" value={w.raw.ho} onChange={(v) => w.set('ho', v)} error={err('ho')} />}
        </div>
        <p className="text-xs text-ink-500 sm:col-span-2 dark:text-ink-400">
          <InlineText
            text={Lz({
              es: 'Sin convección, $T_i$ y $T_o$ son las temperaturas de las superficies. Con convección son las del aire a cada lado.',
              en: 'Without convection, $T_i$ and $T_o$ are the surface temperatures. With convection they are the air temperatures on each side.',
            })}
          />
        </p>
      </div>
    )

    const inputRows: ResultRow[] = [
      ...layers.flatMap((l, i) => [
        { key: `k${i + 1}`, label: `${layerName(i + 1)}: ${Lz({ es: 'conductividad', en: 'conductivity' })}`, sym: `k_${i + 1}`, value: l.k, unit: 'W/(m·K)' },
        { key: `t${i + 1}`, label: `${layerName(i + 1)}: ${Lz({ es: 'espesor', en: 'thickness' })}`, sym: `t_${i + 1}`, value: l.t, unit: 'mm' },
      ]),
      { key: 'Ti', label: Lz({ es: 'Temperatura interior', en: 'Inside temperature' }), sym: 'T_i', value: w.num.Ti, unit: '°C' },
      { key: 'To', label: Lz({ es: 'Temperatura exterior', en: 'Outside temperature' }), sym: 'T_o', value: w.num.To, unit: '°C' },
      { key: 'hi', label: Lz({ es: 'Coeficiente interior', en: 'Inside coefficient' }), sym: 'h_i', value: convIn ? w.num.hi : '—', unit: 'W/(m²·K)' },
      { key: 'ho', label: Lz({ es: 'Coeficiente exterior', en: 'Outside coefficient' }), sym: 'h_o', value: convOut ? w.num.ho : '—', unit: 'W/(m²·K)' },
    ]
    const resultRows: ResultRow[] = r
      ? [
          { key: 'R', label: Lz({ es: 'Resistencia total', en: 'Total resistance' }), sym: 'R_{tot}', value: r.Rtotal, unit: 'm²·K/W' },
          { key: 'U', label: Lz({ es: 'Transmitancia', en: 'Transmittance' }), sym: 'U = 1/R_{tot}', value: 1 / r.Rtotal, unit: 'W/(m²·K)' },
          { key: 'q', label: Lz({ es: 'Flujo de calor', en: 'Heat flux' }), sym: 'q', value: r.q, unit: 'W/m²', strong: true },
          ...r.interfaces.map((T, i) => ({
            key: `T${i}`,
            label:
              i === 0
                ? Lz({ es: 'Superficie interior', en: 'Inside surface' })
                : i === r.interfaces.length - 1
                  ? Lz({ es: 'Superficie exterior', en: 'Outside surface' })
                  : Lz({ es: `Interfaz ${i}–${i + 1}`, en: `Interface ${i}–${i + 1}` }),
            sym: `T_{${i}}`,
            value: T,
            unit: '°C',
          })),
          ...r.dropShare.map((s, i) => ({
            key: `share${i}`,
            label: Lz({ es: `Caída en la capa ${i + 1}`, en: `Drop across layer ${i + 1}` }),
            sym: `\\Delta T_${i + 1}/\\Delta T`,
            value: fmtPct(s),
          })),
        ]
      : []
    results = r ? <ResultTable rows={resultRows} /> : null
    exportRows = () => [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]

    // --- T(x) figure ---------------------------------------------------------
    const FW = 520
    const FH = 250
    const m = { l: 48, r: 14, t: 32, b: 40 }
    const film = 44
    const plotW = FW - m.l - m.r - 2 * film
    if (r) {
      const tot = layers.reduce((s, l) => s + l.t, 0)
      const minW = 30
      // Widths proportional to thickness, with a minimum so thin layers stay readable.
      const raw = layers.map((l) => (l.t / tot) * plotW)
      const extra = raw.reduce((s, v) => s + Math.max(0, minW - v), 0)
      const big = raw.reduce((s, v) => s + (v > minW ? v : 0), 0)
      const widths = raw.map((v) => (v < minW ? minW : v - (extra * v) / (big || 1)))
      const xs = [m.l + film]
      for (const wd of widths) xs.push(xs[xs.length - 1] + wd)
      const temps = [w.num.Ti, ...r.interfaces, w.num.To]
      const tt = ticks(Math.min(...temps), Math.max(...temps))
      const tLo = tt[0]
      const tHi = tt[tt.length - 1]
      const sy = (T: number) => FH - m.b - ((T - tLo) / (tHi - tLo || 1)) * (FH - m.t - m.b)
      const xL = m.l
      const xR = xs[xs.length - 1] + film
      const solid = r.interfaces.map((T, i) => `${xs[i]},${sy(T)}`).join(' ')
      figure = (
        <>
          <svg
            viewBox={`0 0 ${FW} ${FH}`}
            className="h-auto w-full"
            role="img"
            aria-label={Lz({
              es: `Perfil de temperatura a través de la pared: de ${fmt(w.num.Ti, 3)} °C dentro a ${fmt(w.num.To, 3)} °C fuera, lineal en cada capa, con saltos en las películas de convección.`,
              en: `Temperature profile through the wall: from ${fmt(w.num.Ti, 3)} °C inside to ${fmt(w.num.To, 3)} °C outside, linear in each layer, with drops across the convection films.`,
            })}
          >
            {/* layer bands */}
            {widths.map((wd, i) => (
              <g key={i}>
                <rect x={xs[i]} y={m.t} width={wd} height={FH - m.t - m.b} fill="currentColor" fillOpacity={0.04 + 0.05 * i} stroke="currentColor" strokeOpacity={0.4} />
                <text x={xs[i] + wd / 2} y={m.t + 12} textAnchor="middle" className="fill-current text-[11px] font-semibold">
                  {i + 1}
                </text>
              </g>
            ))}
            {/* axis */}
            <g className="text-ink-400 dark:text-ink-600">
              {tt.map((T) => (
                <line key={T} x1={xL} x2={xR} y1={sy(T)} y2={sy(T)} stroke="currentColor" strokeOpacity={0.3} strokeWidth={0.75} />
              ))}
              <line x1={xL} x2={xL} y1={m.t} y2={FH - m.b} stroke="currentColor" />
            </g>
            <g className="fill-ink-600 text-[11px] dark:fill-ink-400">
              {tt.map((T) => (
                <text key={T} x={xL - 6} y={sy(T) + 4} textAnchor="end">
                  {fmt(T, 3)}
                </text>
              ))}
              <text transform={`translate(12 ${(m.t + FH - m.b) / 2}) rotate(-90)`} textAnchor="middle" className="fill-ink-700 text-[12px] dark:fill-ink-300">
                T (°C)
              </text>
              <text x={xL + film / 2} y={FH - m.b + 16} textAnchor="middle">
                {Lz({ es: 'interior', en: 'inside' })}
              </text>
              <text x={xR - film / 2} y={FH - m.b + 16} textAnchor="middle">
                {Lz({ es: 'exterior', en: 'outside' })}
              </text>
              <text x={(xs[0] + xs[xs.length - 1]) / 2} y={FH - 6} textAnchor="middle" className="fill-ink-700 text-[12px] dark:fill-ink-300">
                {Lz({ es: `espesor total ${fmt(tot, 3)} mm`, en: `total thickness ${fmt(tot, 3)} mm` })}
              </text>
            </g>
            {/* film drops (dashed) */}
            <g className={DEFORMED}>
              {convIn && (
                <polyline points={`${xL},${sy(w.num.Ti)} ${xs[0] - film / 2},${sy(w.num.Ti)} ${xs[0]},${sy(r.interfaces[0])}`} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="5 4" />
              )}
              {convOut && (
                <polyline
                  points={`${xs[xs.length - 1]},${sy(r.interfaces[r.interfaces.length - 1])} ${xs[xs.length - 1] + film / 2},${sy(w.num.To)} ${xR},${sy(w.num.To)}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />
              )}
              <polyline points={solid} fill="none" stroke="currentColor" strokeWidth={2.5} />
              {r.interfaces.map((T, i) => (
                <g key={i}>
                  <circle cx={xs[i]} cy={sy(T)} r={4} fill="currentColor" />
                  <text x={xs[i] + (i === r.interfaces.length - 1 ? -5 : 5)} y={sy(T) + (i % 2 === 0 ? -8 : 15)} textAnchor={i === r.interfaces.length - 1 ? 'end' : 'start'} className="fill-ink-800 text-[11px] font-semibold dark:fill-ink-100">
                    {fmt(T, 3)}
                  </text>
                </g>
              ))}
            </g>
          </svg>
          <FigLegend
            items={[
              { label: Lz({ es: 'T(x) en el sólido (lineal por capa)', en: 'T(x) in the solid (linear per layer)' }), className: DEFORMED },
              { label: Lz({ es: 'Salto en la película de convección', en: 'Drop across the convection film' }), dashed: true, className: DEFORMED },
              { label: Lz({ es: 'Bandas 1–3: capas', en: 'Bands 1–3: layers' }) },
            ]}
          />
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">
            {Lz({
              es: 'Anchos proporcionales al espesor, con un mínimo para que las capas delgadas se lean. Pendiente más fuerte = capa más aislante.',
              en: 'Widths proportional to thickness, with a minimum so thin layers stay readable. Steeper slope = more insulating layer.',
            })}
          </p>
        </>
      )
    } else {
      figure = <p className="text-sm text-ink-500">{t('labs.fixInputs')}</p>
    }

    theory = {
      equations: [
        { tex: 'R_{tot} = \\frac{1}{h_i} + \\sum_j \\frac{t_j}{k_j} + \\frac{1}{h_o},\\qquad q = \\frac{T_i - T_o}{R_{tot}}' },
        { label: { es: 'Temperatura después de cada resistencia', en: 'Temperature after each resistance' }, tex: 'T_{j} = T_{j-1} - q\\,R_j' },
      ],
      assumptions: [
        { es: 'Conducción unidimensional y estacionaria (pared plana muy ancha frente a su espesor).', en: 'One-dimensional, steady conduction (a plane wall wide compared with its thickness).' },
        { es: 'Conductividad constante en cada capa; sin generación interna de calor.', en: 'Constant conductivity in each layer; no internal heat generation.' },
        { es: 'Contacto perfecto entre capas (sin resistencia de contacto) y sin radiación.', en: 'Perfect contact between layers (no contact resistance) and no radiation.' },
        { es: 'Resultados por unidad de área ($\\text{W/m}^2$); los espesores se convierten de mm a m.', en: 'Results per unit area ($\\text{W/m}^2$); thicknesses are converted from mm to m.' },
      ],
      domain: [
        { es: '$k_j > 0$, $t_j > 0$, $h > 0$; de 1 a 3 capas.', en: '$k_j > 0$, $t_j > 0$, $h > 0$; 1 to 3 layers.' },
        { es: 'Temperaturas por encima del cero absoluto.', en: 'Temperatures above absolute zero.' },
      ],
      sources: [
        { es: 'Pared plana y resistencias térmicas en serie: F. P. Incropera, D. P. DeWitt et al., *Fundamentos de transferencia de calor*, cap. 3.', en: 'Plane wall and thermal resistances in series: F. P. Incropera, D. P. DeWitt et al., *Fundamentals of Heat and Mass Transfer*, ch. 3.' },
      ],
    }
  } else if (tab === 'bar') {
    // ======================================================================
    // Tab 2 — fully restrained bar
    // ======================================================================
    const out = restrainedBar({ E: b.num.E, alpha: b.num.alpha, dT: b.num.dT, L: b.num.L, sy: b.num.sy })
    const r = out.ok ? out.result : null
    issues = out.issues
    const err = (k: string) => fieldError(out.issues, k, lang)
    panel = (
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label={Lz({ es: 'Módulo de Young', en: "Young's modulus" })} sym="E" unit="MPa" value={b.raw.E} onChange={(v) => b.set('E', v)} error={err('E')} />
        <NumberField
          label={Lz({ es: 'Coeficiente de dilatación', en: 'Expansion coefficient' })}
          sym="\alpha"
          unit="1/K"
          value={b.raw.alpha}
          onChange={(v) => b.set('alpha', v)}
          error={err('alpha')}
          hint={Lz({ es: 'Acero: escribe `12e-6`.', en: 'Steel: type `12e-6`.' })}
        />
        <NumberField label={Lz({ es: 'Cambio de temperatura', en: 'Temperature change' })} sym="\Delta T" unit="K" value={b.raw.dT} onChange={(v) => b.set('dT', v)} error={err('dT')} slider={{ min: -100, max: 200, step: 5 }} hint={Lz({ es: 'Positivo = calentar.', en: 'Positive = heating.' })} />
        <NumberField label={Lz({ es: 'Longitud', en: 'Length' })} sym="L" unit="mm" value={b.raw.L} onChange={(v) => b.set('L', v)} error={err('L')} />
        <div className="sm:col-span-2">
          <NumberField label={Lz({ es: 'Límite de fluencia (para comparar)', en: 'Yield strength (for comparison)' })} sym="\sigma_y" unit="MPa" value={b.raw.sy} onChange={(v) => b.set('sy', v)} error={err('sy')} />
        </div>
      </div>
    )
    const inputRows: ResultRow[] = [
      { key: 'E', label: Lz({ es: 'Módulo de Young', en: "Young's modulus" }), sym: 'E', value: b.num.E, unit: 'MPa' },
      { key: 'alpha', label: Lz({ es: 'Coeficiente de dilatación', en: 'Expansion coefficient' }), sym: '\\alpha', value: b.num.alpha, unit: '1/K' },
      { key: 'dT', label: Lz({ es: 'Cambio de temperatura', en: 'Temperature change' }), sym: '\\Delta T', value: b.num.dT, unit: 'K' },
      { key: 'L', label: Lz({ es: 'Longitud', en: 'Length' }), sym: 'L', value: b.num.L, unit: 'mm' },
      { key: 'sy', label: Lz({ es: 'Límite de fluencia', en: 'Yield strength' }), sym: '\\sigma_y', value: b.num.sy, unit: 'MPa' },
    ]
    const resultRows: ResultRow[] = r
      ? [
          { key: 'eps', label: Lz({ es: 'Deformación térmica libre', en: 'Free thermal strain' }), sym: '\\alpha\\,\\Delta T', value: r.strain, unit: '—' },
          { key: 'free', label: Lz({ es: 'Alargamiento libre que impiden los muros', en: 'Free elongation the walls prevent' }), sym: '\\alpha\\,\\Delta T\\,L', value: r.freeExpansion, unit: 'mm' },
          {
            key: 'sigma',
            label: Lz({ es: 'Esfuerzo térmico', en: 'Thermal stress' }),
            sym: '\\sigma = -E\\alpha\\Delta T',
            value: r.stress,
            unit: 'MPa',
            strong: true,
            note: r.stress < 0 ? Lz({ es: 'compresión', en: 'compression' }) : r.stress > 0 ? Lz({ es: 'tracción', en: 'tension' }) : undefined,
          },
          { key: 'ratio', label: Lz({ es: 'Relación con la fluencia', en: 'Ratio to yield' }), sym: '|\\sigma|/\\sigma_y', value: r.ratio, unit: '—' },
        ]
      : []
    results = r ? (
      <>
        <ResultTable rows={resultRows} />
        <p className="mt-3 text-sm text-ink-700 dark:text-ink-300">
          <InlineText
            text={Lz({
              es: 'Fíjate en que $L$ no aparece en $\\sigma$: una barra corta y una larga, totalmente restringidas, sufren el mismo esfuerzo. La longitud solo cambia cuánto se habría alargado libremente.',
              en: 'Notice that $L$ does not appear in $\\sigma$: a short bar and a long one, fully restrained, see the same stress. Length only changes how much it would have grown freely.',
            })}
          />
        </p>
      </>
    ) : null
    exportRows = () => [...toCsvRows(t('labs.csvInput'), inputRows), ...toCsvRows(t('labs.csvResult'), resultRows)]

    const x0 = 50
    const len = 300
    const heat = Number.isFinite(b.num.dT) && b.num.dT >= 0
    const scale = r ? niceScale(Math.abs(r.freeExpansion), len / (b.num.L || 1), 40) : 1
    const dPx = r ? Math.max(-len * 0.3, Math.min(60, r.freeExpansion * (len / b.num.L) * scale)) : 0
    figure = (
      <>
        <svg
          viewBox="0 0 420 190"
          className="h-auto w-full"
          role="img"
          aria-label={Lz({
            es: `Arriba, la barra libre ${heat ? 'se alargaría' : 'se acortaría'} con el cambio de temperatura (amplificado ×${fmtTrim(scale)}). Abajo, entre dos muros rígidos no puede hacerlo y queda en ${heat ? 'compresión' : 'tracción'}.`,
            en: `Top, the free bar would ${heat ? 'grow' : 'shrink'} with the temperature change (magnified ×${fmtTrim(scale)}). Bottom, between two rigid walls it cannot, so it ends up in ${heat ? 'compression' : 'tension'}.`,
          })}
        >
          {/* free bar */}
          <text x={x0} y={20} className="fill-current text-[11px]">
            {Lz({ es: 'Libre', en: 'Free' })}
          </text>
          <Wall x={x0} y={45} h={36} side="right" />
          <rect x={x0} y={37} width={len} height={16} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.5} />
          {r && (
            <g className={DEFORMED}>
              <rect x={x0} y={34} width={len + dPx} height={22} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="6 4" />
            </g>
          )}
          {/* restrained bar */}
          <text x={x0} y={105} className="fill-current text-[11px]">
            {Lz({ es: 'Restringida', en: 'Restrained' })}
          </text>
          <Wall x={x0} y={135} h={40} side="right" />
          <Wall x={x0 + len} y={135} h={40} side="left" />
          <rect x={x0} y={127} width={len} height={16} fill="currentColor" fillOpacity={0.15} stroke="currentColor" strokeWidth={1.5} />
          {r && r.stress !== 0 && (
            <g className={LOAD}>
              {heat ? (
                <>
                  <Arrow x1={x0 + 70} y1={135} x2={x0 + 20} y2={135} />
                  <Arrow x1={x0 + len - 70} y1={135} x2={x0 + len - 20} y2={135} />
                </>
              ) : (
                <>
                  <Arrow x1={x0 + 20} y1={135} x2={x0 + 70} y2={135} />
                  <Arrow x1={x0 + len - 20} y1={135} x2={x0 + len - 70} y2={135} />
                </>
              )}
            </g>
          )}
          <text x={x0 + len / 2} y={170} textAnchor="middle" className="fill-current text-[12px] font-semibold">
            {r ? `σ = ${fmt(r.stress, 3)} MPa` : ''}
          </text>
        </svg>
        <FigLegend
          items={[
            { label: Lz({ es: 'Barra a la temperatura inicial', en: 'Bar at the initial temperature' }) },
            { label: t('labs.scale', { s: fmtTrim(scale) }), dashed: true, className: DEFORMED },
            { label: Lz({ es: 'Empuje de la barra sobre los muros', en: 'Bar pushing on the walls' }), className: LOAD },
          ]}
        />
      </>
    )
    theory = {
      equations: [{ tex: '\\varepsilon_{th} = \\alpha\\,\\Delta T,\\qquad \\varepsilon = \\varepsilon_{mec} + \\varepsilon_{th} = 0 \\;\\Rightarrow\\; \\sigma = E\\,\\varepsilon_{mec} = -E\\,\\alpha\\,\\Delta T' }],
      assumptions: [
        { es: 'Muros perfectamente rígidos: la longitud total no puede cambiar.', en: 'Perfectly rigid walls: the total length cannot change.' },
        { es: 'Temperatura uniforme en toda la barra; $E$ y $\\alpha$ constantes en el rango de temperatura.', en: 'Uniform temperature along the bar; $E$ and $\\alpha$ constant over the temperature range.' },
        { es: 'Material elástico lineal; sin pandeo.', en: 'Linear elastic material; no buckling.' },
      ],
      domain: [
        { es: '$E, \\alpha, L, \\sigma_y > 0$; $\\Delta T$ de cualquier signo.', en: '$E, \\alpha, L, \\sigma_y > 0$; $\\Delta T$ of either sign.' },
        { es: 'Válido mientras $|\\sigma| < \\sigma_y$; en compresión, revisa además el pandeo.', en: 'Valid while $|\\sigma| < \\sigma_y$; in compression, also check buckling.' },
        { es: 'Un apoyo real cede un poco: el esfuerzo real es menor. Fijar ambos extremos en un modelo MEF reproduce este caso extremo.', en: 'A real support gives a little: the real stress is lower. Fixing both ends in an FE model reproduces this extreme case.' },
      ],
      sources: [
        { es: 'Efectos térmicos en barras: J. M. Gere y B. J. Goodno, *Mecánica de materiales*, Cengage, cap. 2.', en: 'Thermal effects in bars: J. M. Gere and B. J. Goodno, *Mechanics of Materials*, Cengage, ch. 2.' },
      ],
    }
  } else {
    // ======================================================================
    // Tab 3 — failure criteria
    // ======================================================================
    const out = failure({ sx: f.num.sx, sy: f.num.sy, txy: f.num.txy, material, Sy: f.num.Sy, Sut: f.num.Sut, Suc: f.num.Suc })
    const r = out.ok ? out.result : null
    issues = out.issues
    const err = (k: string) => fieldError(out.issues, k, lang)
    const matLabel: Record<MaterialKind, string> = {
      ductile: Lz({ es: 'Dúctil', en: 'Ductile' }),
      brittle: Lz({ es: 'Frágil', en: 'Brittle' }),
    }
    panel = (
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label={Lz({ es: 'Normal x', en: 'Normal x' })} sym="\sigma_x" unit="MPa" value={f.raw.sx} onChange={(v) => f.set('sx', v)} error={err('sx')} />
        <NumberField label={Lz({ es: 'Normal y', en: 'Normal y' })} sym="\sigma_y" unit="MPa" value={f.raw.sy} onChange={(v) => f.set('sy', v)} error={err('sy')} />
        <NumberField label={Lz({ es: 'Cortante', en: 'Shear' })} sym="\tau_{xy}" unit="MPa" value={f.raw.txy} onChange={(v) => f.set('txy', v)} error={err('txy')} />
        <div className="sm:col-span-3">
          <Choice
            legend={Lz({ es: 'Comportamiento del material', en: 'Material behaviour' })}
            value={material}
            onChange={setMaterial}
            options={[
              { value: 'ductile', label: matLabel.ductile, detail: Lz({ es: 'aceros, aluminio', en: 'steels, aluminium' }) },
              { value: 'brittle', label: matLabel.brittle, detail: Lz({ es: 'fundición gris, cerámicos', en: 'grey cast iron, ceramics' }) },
            ]}
          />
        </div>
        {material === 'ductile' ? (
          <div className="sm:col-span-3">
            <NumberField label={Lz({ es: 'Límite de fluencia', en: 'Yield strength' })} sym="S_y" unit="MPa" value={f.raw.Sy} onChange={(v) => f.set('Sy', v)} error={err('Sy')} />
          </div>
        ) : (
          <>
            <div className="sm:col-span-3 grid gap-4 sm:grid-cols-2">
              <NumberField label={Lz({ es: 'Resistencia última a tracción', en: 'Ultimate tensile strength' })} sym="S_{ut}" unit="MPa" value={f.raw.Sut} onChange={(v) => f.set('Sut', v)} error={err('Sut')} />
              <NumberField label={Lz({ es: 'Resistencia última a compresión', en: 'Ultimate compressive strength' })} sym="S_{uc}" unit="MPa" value={f.raw.Suc} onChange={(v) => f.set('Suc', v)} error={err('Suc')} hint={Lz({ es: 'Valor positivo.', en: 'Positive value.' })} />
            </div>
          </>
        )}
        <p className="text-xs text-ink-500 sm:col-span-3 dark:text-ink-400">
          <InlineText text={Lz({ es: 'Estado plano de esfuerzos: $\\sigma_z = \\tau_{xz} = \\tau_{yz} = 0$.', en: 'Plane stress: $\\sigma_z = \\tau_{xz} = \\tau_{yz} = 0$.' })} />
        </p>
      </div>
    )
    const inputRows: ResultRow[] = [
      { key: 'sx', label: Lz({ es: 'Esfuerzo normal x', en: 'Normal stress x' }), sym: '\\sigma_x', value: f.num.sx, unit: 'MPa' },
      { key: 'sy', label: Lz({ es: 'Esfuerzo normal y', en: 'Normal stress y' }), sym: '\\sigma_y', value: f.num.sy, unit: 'MPa' },
      { key: 'txy', label: Lz({ es: 'Esfuerzo cortante', en: 'Shear stress' }), sym: '\\tau_{xy}', value: f.num.txy, unit: 'MPa' },
      { key: 'mat', label: Lz({ es: 'Material', en: 'Material' }), value: matLabel[material] },
      ...(material === 'ductile'
        ? [{ key: 'Sy', label: Lz({ es: 'Límite de fluencia', en: 'Yield strength' }), sym: 'S_y', value: f.num.Sy, unit: 'MPa' }]
        : [
            { key: 'Sut', label: Lz({ es: 'Resistencia a tracción', en: 'Tensile strength' }), sym: 'S_{ut}', value: f.num.Sut, unit: 'MPa' },
            { key: 'Suc', label: Lz({ es: 'Resistencia a compresión', en: 'Compressive strength' }), sym: 'S_{uc}', value: f.num.Suc, unit: 'MPa' },
          ]),
    ]
    const principalRows: ResultRow[] = r
      ? [
          { key: 's1', label: Lz({ es: 'Principal mayor', en: 'Major principal' }), sym: '\\sigma_1', value: r.s1, unit: 'MPa' },
          { key: 's2', label: Lz({ es: 'Principal intermedio', en: 'Intermediate principal' }), sym: '\\sigma_2', value: r.s2, unit: 'MPa' },
          { key: 's3', label: Lz({ es: 'Principal menor', en: 'Minor principal' }), sym: '\\sigma_3', value: r.s3, unit: 'MPa' },
          { key: 'tmax', label: Lz({ es: 'Cortante máximo', en: 'Maximum shear' }), sym: '\\tau_{max}', value: r.tauMax, unit: 'MPa' },
        ]
      : []
    const critRows: ResultRow[] = r
      ? r.criteria.flatMap((c) => [
          { key: `${c.id}-eq`, label: `${Lz(CRITERION_NAME[c.id])}: ${Lz({ es: 'esfuerzo equivalente', en: 'equivalent stress' })}`, sym: '\\sigma_{eq}', value: c.equivalent, unit: 'MPa' },
          { key: `${c.id}-S`, label: `${Lz(CRITERION_NAME[c.id])}: ${Lz({ es: 'resistencia', en: 'strength' })}`, sym: 'S', value: c.strength, unit: 'MPa' },
          { key: `${c.id}-n`, label: `${Lz(CRITERION_NAME[c.id])}: n`, sym: 'n', value: c.factor, unit: '—' },
          { key: `${c.id}-m`, label: `${Lz(CRITERION_NAME[c.id])}: ${Lz({ es: 'margen', en: 'margin' })}`, sym: 'n-1', value: c.margin, unit: '—' },
        ])
      : []
    results = r ? (
      <div className="space-y-4">
        <ResultTable rows={principalRows} />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[18rem] text-sm">
            <caption className="mb-2 text-left text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
              {Lz({ es: 'Comparación de criterios', en: 'Criteria compared' })}
            </caption>
            <thead>
              <tr className="border-b border-ink-200 text-left text-xs text-ink-500 dark:border-ink-700 dark:text-ink-400">
                <th scope="col" className="py-1 pr-2 font-medium">{Lz({ es: 'Criterio', en: 'Criterion' })}</th>
                <th scope="col" className="py-1 pr-2 text-right font-medium">σ<sub>eq</sub> (MPa)</th>
                <th scope="col" className="py-1 pr-2 text-right font-medium">S (MPa)</th>
                <th scope="col" className="py-1 pr-2 text-right font-medium">n</th>
                <th scope="col" className="py-1 text-right font-medium">n − 1</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
              {r.criteria.map((c) => (
                <tr key={c.id}>
                  <th scope="row" className="py-1.5 pr-2 text-left font-normal text-ink-700 dark:text-ink-300">
                    {Lz(CRITERION_NAME[c.id])}
                    {c.suited && (
                      <span className="chip ml-1 border border-ink-300 text-ink-700 dark:border-ink-600 dark:text-ink-300">
                        {Lz({ es: 'uso habitual para este material', en: 'usual choice for this material' })}
                      </span>
                    )}
                  </th>
                  <td className="py-1.5 pr-2 text-right font-mono tabular-nums">{fmt(c.equivalent)}</td>
                  <td className="py-1.5 pr-2 text-right font-mono tabular-nums">{fmt(c.strength)}</td>
                  <td className={`py-1.5 pr-2 text-right font-mono tabular-nums ${c.suited ? 'font-semibold' : ''}`}>{fmt(c.factor, 3)}</td>
                  <td className="py-1.5 text-right font-mono tabular-nums">{fmt(c.margin, 3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-600 dark:text-ink-400">
          <InlineText
            text={Lz({
              es: '$n = S/\\sigma_{eq}$: cuántas veces cabe el esfuerzo equivalente en la resistencia según cada criterio; $n - 1$ es lo que falta (si es negativo, el esfuerzo equivalente supera la resistencia según ese criterio). Son magnitudes para comparar, no un veredicto: el factor exigido lo fija la norma o el proyecto, y faltan cargas, fatiga, concentraciones y la incertidumbre de los datos.',
              en: '$n = S/\\sigma_{eq}$: how many times the equivalent stress fits into the strength under each criterion; $n - 1$ is what is left (if negative, the equivalent stress exceeds the strength under that criterion). These are quantities to compare, not a verdict: the required factor comes from the code or the project, and loads, fatigue, concentrations and data uncertainty are not included here.',
            })}
          />
        </p>
      </div>
    ) : null
    exportRows = () => [
      ...toCsvRows(t('labs.csvInput'), inputRows),
      ...toCsvRows(t('labs.csvResult'), principalRows),
      ...toCsvRows(t('labs.csvResult'), critRows),
    ]

    // --- Mohr's circle ---------------------------------------------------------
    if (r) {
      const MW = 360
      const MH = 230
      const cxm = MW / 2
      const cym = 112
      const span = Math.max(Math.abs(r.s1), Math.abs(r.s3), r.tauMax, 1)
      const k = 140 / span / 1.15
      const X = (s: number) => cxm + s * k
      const Y = (tau: number) => cym - tau * k
      const c = (f.num.sx + f.num.sy) / 2
      const R = Math.hypot((f.num.sx - f.num.sy) / 2, f.num.txy)
      const pts = [r.s1, r.s2, r.s3]
      figure = (
        <>
          <svg
            viewBox={`0 0 ${MW} ${MH}`}
            className="mx-auto h-auto w-full max-w-md"
            role="img"
            aria-label={Lz({
              es: `Círculo de Mohr: centro ${fmt(c, 3)} MPa, radio ${fmt(R, 3)} MPa; principales σ1 = ${fmt(r.s1, 3)}, σ2 = ${fmt(r.s2, 3)}, σ3 = ${fmt(r.s3, 3)} MPa.`,
              en: `Mohr's circle: centre ${fmt(c, 3)} MPa, radius ${fmt(R, 3)} MPa; principal σ1 = ${fmt(r.s1, 3)}, σ2 = ${fmt(r.s2, 3)}, σ3 = ${fmt(r.s3, 3)} MPa.`,
            })}
          >
            <g className="text-ink-400 dark:text-ink-600">
              <line x1={10} x2={MW - 10} y1={cym} y2={cym} stroke="currentColor" />
              <line x1={X(0)} x2={X(0)} y1={8} y2={MH - 30} stroke="currentColor" />
            </g>
            <g className="fill-ink-600 text-[11px] dark:fill-ink-400">
              <text x={MW - 12} y={cym - 6} textAnchor="end">σ</text>
              <text x={X(0) + 6} y={16}>τ</text>
            </g>
            {/* 3D circles through σ3 = 0 (thin) */}
            {[
              [r.s1, r.s3],
              [r.s1, r.s2],
              [r.s2, r.s3],
            ].map(([a, bb], i) => (
              <circle key={i} cx={X((a + bb) / 2)} cy={cym} r={(Math.abs(a - bb) / 2) * k} fill="none" stroke="currentColor" strokeOpacity={0.45} strokeWidth={1} strokeDasharray="3 3" />
            ))}
            {/* in-plane circle */}
            <g className={DEFORMED}>
              <circle cx={X(c)} cy={cym} r={R * k} fill="none" stroke="currentColor" strokeWidth={2.5} />
              <line x1={X(f.num.sx)} y1={Y(f.num.txy)} x2={X(f.num.sy)} y2={Y(-f.num.txy)} stroke="currentColor" strokeWidth={1.5} />
              <circle cx={X(f.num.sx)} cy={Y(f.num.txy)} r={4} fill="currentColor" />
              <circle cx={X(f.num.sy)} cy={Y(-f.num.txy)} r={4} fill="currentColor" />
            </g>
            <g className="fill-ink-800 text-[11px] font-semibold dark:fill-ink-100">
              <text x={X(f.num.sx) + 6} y={Y(f.num.txy) - 6}>x</text>
              <text x={X(f.num.sy) + 6} y={Y(-f.num.txy) + 14}>y</text>
              {pts.map((s, i) => (
                <g key={i}>
                  <circle cx={X(s)} cy={cym} r={3} fill="currentColor" />
                  <text x={X(s)} y={cym + 16 + (i === 1 ? 12 : 0)} textAnchor="middle">
                    σ{['₁', '₂', '₃'][i]}
                  </text>
                </g>
              ))}
            </g>
          </svg>
          <FigLegend
            items={[
              { label: Lz({ es: 'Círculo del plano x–y', en: 'In-plane (x–y) circle' }), className: DEFORMED },
              { label: Lz({ es: 'Círculos con σ₃ = 0 (esfuerzo plano)', en: 'Circles with σ₃ = 0 (plane stress)' }), dashed: true },
            ]}
          />
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">
            {Lz({
              es: 'Puntos x = (σx, τxy) e y = (σy, −τxy); τ positivo hacia arriba. Los principales se ordenan σ₁ ≥ σ₂ ≥ σ₃ incluyendo el cero de esfuerzo plano.',
              en: 'Points x = (σx, τxy) and y = (σy, −τxy); positive τ upwards. Principals are ordered σ₁ ≥ σ₂ ≥ σ₃ including the plane-stress zero.',
            })}
          </p>
        </>
      )
    } else {
      figure = <p className="text-sm text-ink-500">{t('labs.fixInputs')}</p>
    }

    more = (
      <MoreCard mode={mode} title={Lz({ es: '¿Qué criterio corresponde a qué material?', en: 'Which criterion fits which material?' })}>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink-700 dark:text-ink-300">
          {[
            {
              es: '**Metales dúctiles e isótropos** (aceros, aluminio): la fluencia la gobierna el cortante. **Von Mises** es la elección habitual y **Tresca** es algo más conservador (hasta ~15 % en cortante puro).',
              en: '**Ductile isotropic metals** (steels, aluminium): yielding is governed by shear. **Von Mises** is the usual choice and **Tresca** is somewhat more conservative (up to ~15 % in pure shear).',
            },
            {
              es: '**Materiales frágiles** (fundición gris, cerámicos, vidrio, concreto): fallan por fractura y resisten mucho más en compresión que en tracción. Usa el **esfuerzo normal máximo** o, mejor, **Coulomb–Mohr / Mohr modificado**, que separan $S_{ut}$ y $S_{uc}$.',
              en: '**Brittle materials** (grey cast iron, ceramics, glass, concrete): they fail by fracture and are much stronger in compression than in tension. Use **maximum normal stress** or, better, **Coulomb–Mohr / modified Mohr**, which separate $S_{ut}$ and $S_{uc}$.',
            },
            {
              es: '**Compuestos y materiales anisótropos**: necesitan criterios propios (Tsai–Hill, Tsai–Wu, Hashin…) con resistencias por dirección.',
              en: '**Composites and anisotropic materials**: they need their own criteria (Tsai–Hill, Tsai–Wu, Hashin…) with strengths per direction.',
            },
            {
              es: '**Von Mises no es universal.** El gráfico de "von Mises" que muestra SOLIDWORKS por defecto solo tiene sentido para materiales dúctiles; en una pieza frágil puede ocultar una tracción principal peligrosa.',
              en: '**Von Mises is not universal.** The default "von Mises" plot in SOLIDWORKS only makes sense for ductile materials; in a brittle part it can hide a critical principal tension.',
            },
          ].map((x, i) => (
            <li key={i}>
              <InlineText text={Lz(x)} />
            </li>
          ))}
        </ul>
      </MoreCard>
    )

    theory = {
      equations: [
        { label: { es: 'Esfuerzos principales (plano)', en: 'Principal stresses (plane)' }, tex: '\\sigma_{1,2} = \\frac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2},\\qquad \\sigma_3 = 0' },
        { label: { es: 'Von Mises', en: 'Von Mises' }, tex: '\\sigma_{vm} = \\sqrt{\\sigma_x^2 - \\sigma_x\\sigma_y + \\sigma_y^2 + 3\\tau_{xy}^2}' },
        { label: { es: 'Tresca', en: 'Tresca' }, tex: '\\sigma_{Tr} = \\sigma_1 - \\sigma_3 = 2\\,\\tau_{max}' },
        { label: { es: 'Esfuerzo normal máximo (frágil)', en: 'Maximum normal stress (brittle)' }, tex: '\\sigma_1 \\le S_{ut},\\qquad -\\sigma_3 \\le S_{uc}' },
        { label: { es: 'Factor y margen', en: 'Factor and margin' }, tex: 'n = \\frac{S}{\\sigma_{eq}},\\qquad \\text{margen} = n - 1' },
      ],
      assumptions: [
        { es: 'Estado plano de esfuerzos en un punto; material homogéneo e isótropo.', en: 'Plane stress at a point; homogeneous, isotropic material.' },
        { es: 'Carga estática; no considera fatiga, impacto, temperatura ni concentraciones.', en: 'Static loading; fatigue, impact, temperature and concentrations are not considered.' },
        { es: 'Para dúctiles se compara con $S_y$; para frágiles, con $S_{ut}$ y $S_{uc}$.', en: 'Ductile: compared with $S_y$; brittle: with $S_{ut}$ and $S_{uc}$.' },
      ],
      domain: [
        { es: 'Cualquier $\\sigma_x, \\sigma_y, \\tau_{xy}$ finitos; resistencias positivas.', en: 'Any finite $\\sigma_x, \\sigma_y, \\tau_{xy}$; positive strengths.' },
        { es: 'Von Mises y Tresca describen la **fluencia** de dúctiles; no predicen la fractura de frágiles ni de compuestos.', en: 'Von Mises and Tresca describe **yielding** of ductile materials; they do not predict fracture of brittle materials or composites.' },
      ],
      sources: [
        { es: 'Teorías de falla estática: R. G. Budynas y J. K. Nisbett, *Diseño en ingeniería mecánica de Shigley*, McGraw-Hill, cap. 5.', en: 'Static failure theories: R. G. Budynas and J. K. Nisbett, *Shigley’s Mechanical Engineering Design*, McGraw-Hill, ch. 5.' },
      ],
    }
  }

  const inputs = (
    <div className="space-y-4">
      {tablist}
      <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${tab}`}>
        {panel}
      </div>
    </div>
  )

  return (
    <LabFrame
      id="thermal-1d"
      mode={mode}
      caption={caption}
      inputs={inputs}
      figure={figure}
      results={results}
      issues={issues}
      more={more}
      onReset={() => {
        w.reset()
        b.reset()
        f.reset()
        setNLayers(3)
        setConvIn(true)
        setConvOut(true)
        setMaterial('ductile')
      }}
      exportRows={exportRows}
      theory={theory!}
    />
  )
}
