import { Arrow, C, Label, Node, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/** Light decade grid for a log-log plot. */
function LogGrid({
  x,
  y,
  w,
  h,
  cols,
  rows,
}: {
  x: number
  y: number
  w: number
  h: number
  cols: number
  rows: number
}) {
  return (
    <g className={C.ghost} stroke="currentColor" strokeWidth={0.7}>
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`c${i}`} x1={x + (w * i) / cols} y1={y} x2={x + (w * i) / cols} y2={y + h} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`r${i}`} x1={x} y1={y + (h * i) / rows} x2={x + w} y2={y + (h * i) / rows} />
      ))}
    </g>
  )
}

/** The Wöhler curve: steel with a knee, aluminium without one. */
function SnCurve() {
  const d = useDgText()

  const ox = 50
  const oy = 182
  const w = 318
  const h = 140

  // x: log N from 3 to 8 · y: log S from 2 (100 MPa) to 3 (1000 MPa)
  const X = (logN: number) => ox + ((logN - 3) / 5) * w
  const Y = (logS: number) => oy - (logS - 2) * h

  const steelKnee: [number, number] = [X(6), Y(Math.log10(208))]

  return (
    <Svg
      width={404}
      height={236}
      title={d(
        'Curva S-N de un acero con límite de fatiga y de un aluminio sin él',
        'S-N curve of a steel with an endurance limit and of an aluminium without one',
      )}
    >
      <Label x={202} y={13} className={C.solid} size={11} bold>
        {d('Curva S-N (Wöhler) — ejes logarítmicos', 'S-N (Wöhler) curve — logarithmic axes')}
      </Label>

      <LogGrid x={ox} y={oy - h} w={w} h={h} cols={5} rows={5} />
      <Arrow x1={ox} y1={oy} x2={ox + w + 16} y2={oy} className={C.muted} width={1.2} head={6} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={oy - h - 14} className={C.muted} width={1.2} head={6} />

      {/* Decade labels on N. */}
      {[3, 4, 5, 6, 7, 8].map((e) => (
        <Label key={e} x={X(e)} y={oy + 13} className={C.muted} size={9}>
          {`10${['³', '⁴', '⁵', '⁶', '⁷', '⁸'][e - 3]}`}
        </Label>
      ))}
      <Label x={ox + w + 20} y={oy + 14} className={C.muted} size={9.5} anchor="end" italic>
        N
      </Label>
      {[100, 200, 400, 700].map((s) => (
        <Label key={s} x={ox - 6} y={Y(Math.log10(s))} className={C.muted} size={9} anchor="end">
          {s}
        </Label>
      ))}
      <Label x={ox - 4} y={oy - h - 20} className={C.muted} size={9.5} anchor="middle">
        σa [MPa]
      </Label>

      {/* Steel: Basquin line down to the knee, then flat. */}
      <path
        d={polyline([
          [X(3), Y(Math.log10(630))],
          steelKnee,
          [X(8), Y(Math.log10(208))],
        ])}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <Node x={steelKnee[0]} y={steelKnee[1]} r={3.6} className={C.accent} />
      <Label x={steelKnee[0] + 8} y={steelKnee[1] - 12} className={C.accent} size={9} anchor="start" bold>
        {d('rodilla · Se', 'knee · Se')}
      </Label>
      <Label x={X(4.1)} y={Y(Math.log10(430))} className={C.accent} size={9} anchor="start" bold>
        {d('acero', 'steel')}
      </Label>

      {/* Aluminium: no knee, the line keeps falling. */}
      <path
        d={polyline([
          [X(3), Y(Math.log10(300))],
          [X(8), Y(Math.log10(110))],
        ])}
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeDasharray="7 4"
      />
      <Label x={X(7.0)} y={Y(Math.log10(108)) + 12} className={C.warm} size={9} anchor="end" bold>
        {d('aluminio — sin rodilla', 'aluminium — no knee')}
      </Label>

      {/* Regimes. */}
      <line
        x1={X(4)}
        y1={oy - h}
        x2={X(4)}
        y2={oy}
        className={C.load}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <Label x={X(3.5)} y={oy - h - 6} className={C.load} size={9} bold>
        LCF
      </Label>
      <Label x={X(6)} y={oy - h - 6} className={C.muted} size={9} bold>
        HCF
      </Label>

      <Label x={202} y={212} className={C.muted} size={9}>
        {d(
          'En la zona recta: σa = a·N^b, con b ≈ −0.085 ⟹ N ∝ σa⁻¹²',
          'On the straight part: σa = a·N^b, with b ≈ −0.085 ⟹ N ∝ σa⁻¹²',
        )}
      </Label>
      <Label x={202} y={227} className={C.muted} size={9}>
        {d(
          'bajar un 10 % el esfuerzo multiplica la vida por 3.5',
          'a 10 % stress cut multiplies life by 3.5',
        )}
      </Label>
    </Svg>
  )
}

/** Coffin–Manson: elastic and plastic branches, and the transition life. */
function StrainLife() {
  const d = useDgText()

  const ox = 52
  const oy = 184
  const w = 312
  const h = 142

  // x: log(2N) from 1 to 7 · y: log(εa) from −4 to −1
  const X = (l: number) => ox + ((l - 1) / 6) * w
  const Y = (le: number) => oy - ((le + 4) / 3) * h

  // SAE 1045: σf′/E = 4.74e−3, b = −0.092 · εf′ = 0.26, c = −0.445
  const logEl = (l: number) => Math.log10(4.74e-3) - 0.092 * l
  const logPl = (l: number) => Math.log10(0.26) - 0.445 * l
  const logTot = (l: number) => Math.log10(10 ** logEl(l) + 10 ** logPl(l))

  const lt = (Math.log10(0.26) - Math.log10(4.74e-3)) / (0.445 - 0.092)

  return (
    <Svg
      width={404}
      height={238}
      title={d(
        'Curva deformación-vida de Coffin–Manson con sus componentes elástica y plástica',
        'Coffin–Manson strain-life curve with its elastic and plastic components',
      )}
    >
      <Label x={202} y={13} className={C.solid} size={11} bold>
        {d('Deformación-vida (Coffin–Manson)', 'Strain-life (Coffin–Manson)')}
      </Label>

      <LogGrid x={ox} y={oy - h} w={w} h={h} cols={6} rows={3} />
      <Arrow x1={ox} y1={oy} x2={ox + w + 16} y2={oy} className={C.muted} width={1.2} head={6} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={oy - h - 14} className={C.muted} width={1.2} head={6} />

      {[1, 2, 3, 4, 5, 6, 7].map((e) => (
        <Label key={e} x={X(e)} y={oy + 13} className={C.muted} size={9}>
          {`10${['¹', '²', '³', '⁴', '⁵', '⁶', '⁷'][e - 1]}`}
        </Label>
      ))}
      <Label x={ox + w + 20} y={oy + 14} className={C.muted} size={9.5} anchor="end" italic>
        2N
      </Label>
      {[-1, -2, -3, -4].map((e) => (
        <Label key={e} x={ox - 6} y={Y(e)} className={C.muted} size={9} anchor="end">
          {`10${e === -1 ? '⁻¹' : e === -2 ? '⁻²' : e === -3 ? '⁻³' : '⁻⁴'}`}
        </Label>
      ))}
      <Label x={ox + 8} y={oy - h - 20} className={C.muted} size={9.5} anchor="start">
        εa
      </Label>

      {/* Plastic branch — steep. */}
      <path
        d={plot((l) => [X(l), Y(logPl(l))], 1, 7, 40)}
        className={C.load}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="6 3"
      />
      {/* Elastic branch — nearly flat. */}
      <path
        d={plot((l) => [X(l), Y(logEl(l))], 1, 7, 40)}
        className={C.fixed}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="6 3"
      />
      {/* Total — what you actually use. */}
      <path
        d={plot((l) => [X(l), Y(logTot(l))], 1, 7, 90)}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
      />

      <Label x={X(1.6)} y={Y(logPl(1.6)) - 10} className={C.load} size={9} bold anchor="start">
        {d('plástica  εf′(2N)^c', 'plastic  εf′(2N)^c')}
      </Label>
      <Label x={X(6.3)} y={Y(logEl(6.3)) - 10} className={C.fixed} size={9} bold anchor="end">
        {d('elástica  (σf′/E)(2N)^b', 'elastic  (σf′/E)(2N)^b')}
      </Label>
      <Label x={X(3.0)} y={Y(logTot(3.0)) - 12} className={C.accent} size={9.5} bold anchor="start">
        {d('total', 'total')}
      </Label>

      {/* Transition life. */}
      <line
        x1={X(lt)}
        y1={oy}
        x2={X(lt)}
        y2={Y(logEl(lt))}
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="4 3"
      />
      <Node x={X(lt)} y={Y(logEl(lt))} r={3.2} className={C.warm} />
      <Label x={X(lt)} y={oy - 10} className={C.warm} size={9} bold anchor="middle">
        2Nt
      </Label>

      <Label x={X(2.2)} y={oy - h + 12} className={C.load} size={9} bold>
        {d('manda la ductilidad', 'ductility governs')}
      </Label>
      <Label x={X(6.0)} y={oy - h + 12} className={C.fixed} size={9} bold>
        {d('manda la resistencia', 'strength governs')}
      </Label>

      <Label x={202} y={228} className={C.muted} size={9}>
        {d(
          'para vidas cortas elige material dúctil; para largas, resistente',
          'for short lives pick a ductile material; for long ones, a strong one',
        )}
      </Label>
    </Svg>
  )
}

/** From an irregular history to counted cycles to damage: the few big cycles win. */
function MinerDamage() {
  const d = useDgText()

  // An irregular stress history with nested cycles.
  const trace: [number, number][] = [
    [28, 72], [42, 44], [52, 60], [62, 36], [74, 66], [86, 30], [98, 58],
    [110, 48], [122, 68], [134, 52], [146, 78], [158, 40], [172, 70],
    [186, 34], [200, 64], [214, 50], [228, 74], [242, 42], [256, 62],
    [270, 46], [284, 80], [298, 38], [312, 68], [326, 54], [340, 72],
    [354, 44], [368, 60],
  ]

  const blocks = [
    { amp: '320', cycles: '200', logN: 2.301, dmg: 0.383 },
    { amp: '250', cycles: '1 500', logN: 3.176, dmg: 0.617 },
    { amp: '180', cycles: '50 000', logN: 4.699, dmg: 0 },
  ]

  const base = 214
  const maxBar = 82

  return (
    <Svg
      width={404}
      height={248}
      title={d(
        'De la historia de carga al daño acumulado por bloques',
        'From the load history to accumulated damage per block',
      )}
    >
      <Label x={202} y={13} className={C.solid} size={11} bold>
        {d('De la historia de carga al daño', 'From load history to damage')}
      </Label>

      {/* --- the raw signal --- */}
      <line x1={24} y1={56} x2={380} y2={56} className={C.ghost} stroke="currentColor" strokeWidth={0.8} strokeDasharray="3 3" />
      <path d={polyline(trace)} className={C.accent} fill="none" stroke="currentColor" strokeWidth={1.4} />
      <Label x={24} y={30} className={C.muted} size={9} anchor="start" italic>
        σ(t)
      </Label>
      <Label x={380} y={30} className={C.warm} size={9} anchor="end" bold>
        {d('↓ conteo rainflow ↓', '↓ rainflow counting ↓')}
      </Label>

      <line x1={24} y1={98} x2={380} y2={98} className={C.ghost} stroke="currentColor" strokeWidth={1} />

      {/* --- two bar charts --- */}
      <Label x={108} y={116} className={C.solid} size={10} bold>
        {d('Ciclos contados  (escala log)', 'Counted cycles  (log scale)')}
      </Label>
      <Label x={300} y={116} className={C.solid} size={10} bold>
        {d('Daño aportado  nᵢ/Nᵢ', 'Damage contributed  nᵢ/Nᵢ')}
      </Label>

      {blocks.map((b, i) => {
        const xL = 54 + i * 54
        const xR = 246 + i * 54
        const hL = (b.logN / 5) * maxBar
        const hR = b.dmg * maxBar
        return (
          <g key={b.amp}>
            <rect
              x={xL - 16}
              y={base - hL}
              width={32}
              height={hL}
              className={C.muted}
              fill="currentColor"
              fillOpacity={0.3}
              stroke="currentColor"
              strokeWidth={1.2}
            />
            <Label x={xL} y={base - hL - 9} className={C.muted} size={8.5}>
              {b.cycles}
            </Label>

            <rect
              x={xR - 16}
              y={base - hR}
              width={32}
              height={Math.max(hR, 1)}
              className={b.dmg > 0 ? C.load : C.ghost}
              fill="currentColor"
              fillOpacity={b.dmg > 0 ? 0.35 : 0.2}
              stroke="currentColor"
              strokeWidth={1.2}
            />
            <Label x={xR} y={base - hR - 9} className={b.dmg > 0 ? C.load : C.muted} size={8.5} bold={b.dmg > 0}>
              {b.dmg > 0 ? `${Math.round(b.dmg * 100)} %` : '0 %'}
            </Label>

            <Label x={xL} y={base + 13} className={C.muted} size={8.5}>
              {`${b.amp}`}
            </Label>
            <Label x={xR} y={base + 13} className={C.muted} size={8.5}>
              {`${b.amp}`}
            </Label>
          </g>
        )
      })}

      <line x1={30} y1={base} x2={186} y2={base} className={C.line} stroke="currentColor" strokeWidth={1.2} />
      <line x1={222} y1={base} x2={378} y2={base} className={C.line} stroke="currentColor" strokeWidth={1.2} />
      <Label x={108} y={228} className={C.muted} size={8.5}>
        σa [MPa]
      </Label>
      <Label x={300} y={228} className={C.muted} size={8.5}>
        σa [MPa]
      </Label>

      <Label x={202} y={243} className={C.load} size={9.5} bold>
        {d(
          'el 97 % de los ciclos aporta el 0 % del daño',
          '97 % of the cycles contribute 0 % of the damage',
        )}
      </Label>
    </Svg>
  )
}

/** Haigh diagram: Goodman, Gerber, Soderberg and the Langer yield line. */
function MeanStressDiagram() {
  const d = useDgText()

  const ox = 54
  const oy = 190
  const w = 300
  const h = 160
  const SUT = 700
  const SY = 580
  const SE = 208
  const XMAX = 700
  const YMAX = 350

  const X = (s: number) => ox + (s / XMAX) * w
  const Y = (s: number) => oy - (s / YMAX) * h

  const sm = 150
  const sa = 90
  const nG = 1.546

  return (
    <Svg
      width={404}
      height={246}
      title={d(
        'Diagrama de Haigh con los criterios de Goodman, Gerber y Soderberg',
        'Haigh diagram with the Goodman, Gerber and Soderberg criteria',
      )}
    >
      <Label x={202} y={13} className={C.solid} size={11} bold>
        {d('Diagrama de Haigh — efecto del esfuerzo medio', 'Haigh diagram — the mean stress effect')}
      </Label>

      <Arrow x1={ox} y1={oy} x2={ox + w + 18} y2={oy} className={C.muted} width={1.2} head={6} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={oy - h - 14} className={C.muted} width={1.2} head={6} />
      <Label x={ox + w + 22} y={oy + 14} className={C.muted} size={9.5} anchor="end" italic>
        σm
      </Label>
      <Label x={ox + 6} y={oy - h - 20} className={C.muted} size={9.5} anchor="start" italic>
        σa
      </Label>

      {/* Gerber parabola. */}
      <path
        d={plot((t) => [X(t * SUT), Y(SE * (1 - t * t))], 0, 1, 60)}
        className={C.fixed}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      />
      {/* Goodman line. */}
      <path
        d={polyline([
          [X(0), Y(SE)],
          [X(SUT), Y(0)],
        ])}
        className={C.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
      />
      {/* Soderberg line. */}
      <path
        d={polyline([
          [X(0), Y(SE)],
          [X(SY), Y(0)],
        ])}
        className={C.load}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeDasharray="6 3"
      />
      {/* Langer first-cycle yield line, clipped to the plot. */}
      <path
        d={polyline([
          [X(SY - YMAX), Y(YMAX)],
          [X(SY), Y(0)],
        ])}
        className={C.warm}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeDasharray="3 3"
      />

      <Label x={X(SUT) - 4} y={Y(0) + 14} className={C.accent} size={9} anchor="middle" bold>
        Sut
      </Label>
      <Label x={X(SY)} y={Y(0) + 26} className={C.load} size={9} anchor="middle" bold>
        Sy
      </Label>
      <Label x={X(0) - 6} y={Y(SE)} className={C.accent} size={9} anchor="end" bold>
        Se
      </Label>

      <Label x={X(430)} y={Y(96)} className={C.fixed} size={9} bold anchor="start">
        Gerber
      </Label>
      <Label x={X(410)} y={Y(42)} className={C.accent} size={9} bold anchor="start">
        Goodman
      </Label>
      <Label x={X(300)} y={Y(18)} className={C.load} size={9} bold anchor="start">
        Soderberg
      </Label>
      <Label x={X(260)} y={Y(316)} className={C.warm} size={9} bold anchor="start">
        {d('Langer (fluencia)', 'Langer (yield)')}
      </Label>

      {/* Load line and the operating point. */}
      <path
        d={polyline([
          [X(0), Y(0)],
          [X(nG * sm), Y(nG * sa)],
        ])}
        className={C.muted}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeDasharray="3 2"
      />
      <Node x={X(sm)} y={Y(sa)} r={4} className={C.solid} />
      <Label x={X(sm) - 8} y={Y(sa) - 10} className={C.solid} size={9} anchor="end" bold>
        (150, 90)
      </Label>
      <Node x={X(nG * sm)} y={Y(nG * sa)} r={3} className={C.accent} hollow />

      <Label x={202} y={228} className={C.muted} size={9}>
        {d(
          'n = distancia al criterio / distancia al punto, sobre la recta de carga',
          'n = distance to the criterion / distance to the point, along the load line',
        )}
      </Label>
      <Label x={202} y={241} className={C.muted} size={9}>
        {d(
          'Soderberg 1.45  <  Goodman 1.55  <  Gerber 1.92',
          'Soderberg 1.45  <  Goodman 1.55  <  Gerber 1.92',
        )}
      </Label>
    </Svg>
  )
}

/** The three crack opening modes. */
function CrackModes() {
  const d = useDgText()

  const plateW = 92
  const plateH = 72
  const top = 50
  const centres = [70, 202, 334]

  const modes = [
    { es: 'Modo I — apertura', en: 'Mode I — opening' },
    { es: 'Modo II — cizalladura', en: 'Mode II — in-plane shear' },
    { es: 'Modo III — desgarro', en: 'Mode III — tearing' },
  ]

  return (
    <Svg
      width={404}
      height={200}
      title={d(
        'Los tres modos de apertura de grieta: apertura, cizalladura y desgarro',
        'The three crack opening modes: opening, in-plane shear and tearing',
      )}
    >
      <Label x={202} y={13} className={C.solid} size={11} bold>
        {d('Modos de apertura de grieta', 'Crack opening modes')}
      </Label>

      {centres.map((cx, i) => {
        const x0 = cx - plateW / 2
        const mid = top + plateH / 2
        const tip = cx + 10 // the crack runs from the left edge to here
        return (
          <g key={i}>
            {/* Plate, drawn as two halves separated by the crack line. */}
            <rect
              x={x0}
              y={top}
              width={plateW}
              height={plateH}
              className={C.line}
              fill="currentColor"
              fillOpacity={0.08}
              stroke="currentColor"
              strokeWidth={1.4}
            />
            {/* The crack itself. */}
            <path
              d={`M${x0} ${mid} L${tip} ${mid}`}
              className={C.load}
              fill="none"
              stroke="currentColor"
              strokeWidth={2.6}
            />
            <Node x={tip} y={mid} r={2.6} className={C.load} />
            <Label x={tip + 6} y={mid + 11} className={C.load} size={8} anchor="start" italic>
              {d('punta', 'tip')}
            </Label>

            {/* Mode-specific loading arrows. */}
            {i === 0 && (
              <>
                <Arrow x1={cx - 24} y1={top + 14} x2={cx - 24} y2={top - 14} className={C.accent} width={1.7} head={7} />
                <Arrow x1={cx - 24} y1={top + plateH - 14} x2={cx - 24} y2={top + plateH + 14} className={C.accent} width={1.7} head={7} />
                <Arrow x1={cx + 24} y1={top + 14} x2={cx + 24} y2={top - 14} className={C.accent} width={1.7} head={7} />
                <Arrow x1={cx + 24} y1={top + plateH - 14} x2={cx + 24} y2={top + plateH + 14} className={C.accent} width={1.7} head={7} />
              </>
            )}
            {i === 1 && (
              <>
                <Arrow x1={cx - 26} y1={top + 12} x2={cx + 26} y2={top + 12} className={C.accent} width={1.7} head={7} />
                <Arrow x1={cx + 26} y1={top + plateH - 12} x2={cx - 26} y2={top + plateH - 12} className={C.accent} width={1.7} head={7} />
              </>
            )}
            {i === 2 && (
              <>
                <Arrow x1={cx - 26} y1={top + 24} x2={cx + 16} y2={top + 4} className={C.accent} width={1.7} head={7} />
                <Arrow x1={cx + 26} y1={top + plateH - 24} x2={cx - 16} y2={top + plateH - 4} className={C.accent} width={1.7} head={7} />
                <circle cx={cx + 30} cy={top + 16} r={5} className={C.accent} fill="none" stroke="currentColor" strokeWidth={1.2} />
                <circle cx={cx + 30} cy={top + 16} r={1.6} className={C.accent} fill="currentColor" />
                <circle cx={cx - 30} cy={top + plateH - 16} r={5} className={C.accent} fill="none" stroke="currentColor" strokeWidth={1.2} />
                <path
                  d={`M${cx - 33.5} ${top + plateH - 19.5} L${cx - 26.5} ${top + plateH - 12.5} M${cx - 26.5} ${top + plateH - 19.5} L${cx - 33.5} ${top + plateH - 12.5}`}
                  className={C.accent}
                  stroke="currentColor"
                  strokeWidth={1.2}
                />
              </>
            )}

            <Label x={cx} y={152} className={i === 0 ? C.accent : C.solid} size={10} bold>
              {d(modes[i].es, modes[i].en)}
            </Label>
            <Label x={cx} y={168} className={C.muted} size={8.5}>
              {i === 0
                ? d('tracción normal al plano', 'tension normal to the plane')
                : i === 1
                  ? d('cortante en el plano', 'shear in the plane')
                  : d('cortante fuera del plano', 'shear out of the plane')}
            </Label>
          </g>
        )
      })}

      <Label x={202} y={192} className={C.accent} size={9.5} bold>
        {d(
          'El Modo I domina: es el único que separa las caras de la grieta',
          'Mode I governs: it is the only one that separates the crack faces',
        )}
      </Label>
    </Svg>
  )
}

export const fatigueDiagrams: DiagramRegistry = {
  'sn-curve': SnCurve,
  'strain-life': StrainLife,
  'miner-damage': MinerDamage,
  'mean-stress-diagram': MeanStressDiagram,
  'crack-modes': CrackModes,
}
