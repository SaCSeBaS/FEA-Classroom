import { Arrow, C, Label, Node, Svg, plot, polyline, useDgText } from './primitives'
import type { DiagramRegistry } from './Diagram'

/** Bilinear Q4 map: returns the real-space image of a natural coordinate pair. */
function q4map(
  nodes: [number, number][],
  xi: number,
  eta: number,
): [number, number] {
  const n = [
    0.25 * (1 - xi) * (1 - eta),
    0.25 * (1 + xi) * (1 - eta),
    0.25 * (1 + xi) * (1 + eta),
    0.25 * (1 - xi) * (1 + eta),
  ]
  let x = 0
  let y = 0
  for (let i = 0; i < 4; i++) {
    x += n[i] * nodes[i][0]
    y += n[i] * nodes[i][1]
  }
  return [x, y]
}

/**
 * Strong versus weak form. The point of the figure is the bottom row: the weak
 * form only ever integrates the first derivative, so a derivative that jumps at
 * the nodes is perfectly admissible — which is exactly what FEM needs.
 */
function StrongWeakForm() {
  const d = useDgText()

  // Reference field u(t) = t(2 - t) on t ∈ [0, 1], drawn twice.
  const u = (t: number) => t * (2 - t)
  const uy = (v: number) => 116 - 58 * v
  const du = (t: number) => 2 - 2 * t
  const dy = (s: number) => 206 - 22 * s

  const ts = [0, 1 / 3, 2 / 3, 1]
  const nodePts: [number, number][] = ts.map((t) => [240 + 140 * t, uy(u(t))])

  // Piecewise-constant derivative of the polyline: one step per element.
  const steps: [number, number, number][] = []
  for (let i = 0; i < 3; i++) {
    const s = (u(ts[i + 1]) - u(ts[i])) / (ts[i + 1] - ts[i])
    steps.push([240 + 140 * ts[i], 240 + 140 * ts[i + 1], dy(s)])
  }

  return (
    <Svg
      width={404}
      height={236}
      title={d(
        'Comparación entre la forma fuerte y la forma débil de un problema de contorno',
        'Comparison between the strong and the weak form of a boundary value problem',
      )}
    >
      {/* --- titles --- */}
      <Label x={94} y={18} className={C.solid} size={12} bold>
        {d('Forma fuerte', 'Strong form')}
      </Label>
      <Label x={94} y={33} className={C.muted} size={9}>
        {d('se cumple en cada punto', 'holds at every point')}
      </Label>
      <Label x={310} y={18} className={C.accent} size={12} bold>
        {d('Forma débil', 'Weak form')}
      </Label>
      <Label x={310} y={33} className={C.muted} size={9}>
        {d('se cumple en promedio ponderado', 'holds in a weighted average')}
      </Label>

      {/* --- transformation arrow --- */}
      <Arrow x1={176} y1={92} x2={230} y2={92} className={C.accent} width={1.7} head={8} />
      <Label x={203} y={76} className={C.accent} size={9} bold>
        {d('× w, ∫', '× w, ∫')}
      </Label>
      <Label x={203} y={108} className={C.accent} size={9}>
        {d('por partes', 'by parts')}
      </Label>

      {/* --- row 1: the field u --- */}
      <line x1={24} y1={116} x2={164} y2={116} className={C.ghost} stroke="currentColor" strokeWidth={0.9} />
      <path d={plot((t) => [24 + 140 * t, uy(u(t))], 0, 1)} fill="none" className={C.solid} stroke="currentColor" strokeWidth={1.8} />
      <Label x={18} y={70} className={C.muted} size={10} anchor="end" italic>
        u
      </Label>

      <line x1={240} y1={116} x2={380} y2={116} className={C.ghost} stroke="currentColor" strokeWidth={0.9} />
      <path d={plot((t) => [240 + 140 * t, uy(u(t))], 0, 1)} fill="none" className={C.ghost} stroke="currentColor" strokeWidth={1.2} strokeDasharray="3 3" />
      <path d={polyline(nodePts)} fill="none" className={C.accent} stroke="currentColor" strokeWidth={1.8} />
      {nodePts.map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={2.8} />
      ))}
      <Label x={287} y={48} className={C.muted} size={9}>
        {d('picos en los nodos', 'kinks at the nodes')}
      </Label>

      {/* --- row 2: the derivative --- */}
      <line x1={24} y1={206} x2={164} y2={206} className={C.ghost} stroke="currentColor" strokeWidth={0.9} />
      <line x1={24} y1={dy(du(0))} x2={164} y2={dy(du(1))} className={C.warm} stroke="currentColor" strokeWidth={1.6} />
      <Label x={18} y={178} className={C.muted} size={10} anchor="end" italic>
        u′
      </Label>
      <Label x={94} y={226} className={C.muted} size={9}>
        {d('u′ continua ⇒ existe u″', 'u′ continuous ⇒ u″ exists')}
      </Label>

      <line x1={240} y1={206} x2={380} y2={206} className={C.ghost} stroke="currentColor" strokeWidth={0.9} />
      <g className={C.warm} stroke="currentColor" strokeWidth={1.6} fill="none">
        {steps.map(([x1, x2, y], i) => (
          <line key={`s${i}`} x1={x1} y1={y} x2={x2} y2={y} />
        ))}
        {steps.slice(1).map(([x1, , y], i) => (
          <line key={`j${i}`} x1={x1} y1={steps[i][2]} x2={x1} y2={y} strokeDasharray="2 2" />
        ))}
      </g>
      <Label x={310} y={226} className={C.muted} size={9}>
        {d('u′ a saltos, pero integrable', 'u′ jumps, but stays integrable')}
      </Label>
    </Svg>
  )
}

/** The 1-D shape function families: two straight lines, then three parabolas. */
function ShapeFunctions1D() {
  const d = useDgText()
  const X = (xi: number) => 202 + 140 * xi

  const base1 = 120
  const base2 = 250
  const unit = 56

  const n1 = (xi: number) => 0.5 * xi * (xi - 1)
  const n2 = (xi: number) => 1 - xi * xi
  const n3 = (xi: number) => 0.5 * xi * (xi + 1)

  const axis = (y: number) => (
    <>
      <line x1={48} y1={y} x2={360} y2={y} className={C.line} stroke="currentColor" strokeWidth={1} />
      <line
        x1={48}
        y1={y - unit}
        x2={360}
        y2={y - unit}
        className={C.ghost}
        stroke="currentColor"
        strokeWidth={0.8}
        strokeDasharray="4 3"
      />
      <Label x={42} y={y - unit} className={C.muted} size={9} anchor="end">
        1
      </Label>
      <Label x={42} y={y} className={C.muted} size={9} anchor="end">
        0
      </Label>
    </>
  )

  return (
    <Svg
      width={404}
      height={292}
      title={d(
        'Funciones de forma lineales y cuadráticas en coordenada natural',
        'Linear and quadratic shape functions in the natural coordinate',
      )}
    >
      {/* ---------------- linear element ---------------- */}
      <Label x={202} y={16} className={C.solid} size={11} bold>
        {d('Elemento lineal — 2 nodos', 'Linear element — 2 nodes')}
      </Label>
      {axis(base1)}
      <line x1={X(-1)} y1={base1 - unit} x2={X(1)} y2={base1} className={C.accent} stroke="currentColor" strokeWidth={2} />
      <line x1={X(-1)} y1={base1} x2={X(1)} y2={base1 - unit} className={C.warm} stroke="currentColor" strokeWidth={2} />
      <Label x={X(-0.72)} y={base1 - unit - 10} className={C.accent} size={11} bold>
        N₁
      </Label>
      <Label x={X(0.72)} y={base1 - unit - 10} className={C.warm} size={11} bold>
        N₂
      </Label>
      <Node x={X(-1)} y={base1} r={3} />
      <Node x={X(1)} y={base1} r={3} />
      <Label x={X(-1)} y={base1 + 16} className={C.muted} size={9}>
        ξ = −1
      </Label>
      <Label x={X(1)} y={base1 + 16} className={C.muted} size={9}>
        ξ = +1
      </Label>

      {/* ---------------- quadratic element ---------------- */}
      <Label x={202} y={158} className={C.solid} size={11} bold>
        {d('Elemento cuadrático — 3 nodos', 'Quadratic element — 3 nodes')}
      </Label>
      {axis(base2)}
      <path
        d={plot((t) => [X(t), base2 - unit * n1(t)], -1, 1)}
        fill="none"
        className={C.accent}
        stroke="currentColor"
        strokeWidth={2}
      />
      <path
        d={plot((t) => [X(t), base2 - unit * n2(t)], -1, 1)}
        fill="none"
        className={C.fixed}
        stroke="currentColor"
        strokeWidth={2}
      />
      <path
        d={plot((t) => [X(t), base2 - unit * n3(t)], -1, 1)}
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={2}
      />
      <Label x={X(-0.93)} y={base2 - unit - 10} className={C.accent} size={11} bold>
        N₁
      </Label>
      <Label x={X(0)} y={base2 - unit - 10} className={C.fixed} size={11} bold>
        N₂
      </Label>
      <Label x={X(0.93)} y={base2 - unit - 10} className={C.warm} size={11} bold>
        N₃
      </Label>
      <Node x={X(-1)} y={base2} r={3} />
      <Node x={X(0)} y={base2} r={3} />
      <Node x={X(1)} y={base2} r={3} />
      <Label x={X(0.55)} y={base2 + 17} className={C.muted} size={9}>
        {d('N₁ < 0 aquí', 'N₁ < 0 here')}
      </Label>

      <Label x={202} y={284} className={C.muted} size={9}>
        {d(
          'Nᵢ = 1 en su nodo, 0 en los demás  ·  Σ Nᵢ = 1 en todo punto',
          'Nᵢ = 1 at its own node, 0 at the others  ·  Σ Nᵢ = 1 everywhere',
        )}
      </Label>
    </Svg>
  )
}

/** Three bar elements dropping into the global matrix, overlapping at shared DOF. */
function GlobalAssembly() {
  const d = useDgText()
  const nodes = [70, 158, 246, 334]
  const cell = 40
  const gx = 130
  const gy = 100

  const blocks = [
    { i: 0, className: C.accent, label: '(1)' },
    { i: 1, className: C.warm, label: '(2)' },
    { i: 2, className: C.fixed, label: '(3)' },
  ]

  return (
    <Svg
      width={404}
      height={286}
      title={d(
        'Ensamblaje de tres matrices elementales en la matriz de rigidez global',
        'Assembly of three element matrices into the global stiffness matrix',
      )}
    >
      {/* --- the little structure --- */}
      <line x1={nodes[0]} y1={46} x2={nodes[3]} y2={46} className={C.line} stroke="currentColor" strokeWidth={5} strokeLinecap="round" />
      {nodes.map((x, i) => (
        <g key={i}>
          <Node x={x} y={46} r={4} />
          <Label x={x} y={30} className={C.muted} size={10}>
            {String(i + 1)}
          </Label>
        </g>
      ))}
      {blocks.map((b) => (
        <Label
          key={b.label}
          x={(nodes[b.i] + nodes[b.i + 1]) / 2}
          y={64}
          className={b.className}
          size={10}
          bold
        >
          {b.label}
        </Label>
      ))}

      {/* --- the global matrix grid --- */}
      {[0, 1, 2, 3].map((c) => (
        <Label key={`c${c}`} x={gx + cell * (c + 0.5)} y={gy - 10} className={C.muted} size={9}>
          {`u${c + 1}`}
        </Label>
      ))}
      {[0, 1, 2, 3].map((r) => (
        <Label key={`r${r}`} x={gx - 10} y={gy + cell * (r + 0.5)} className={C.muted} size={9} anchor="end">
          {`u${r + 1}`}
        </Label>
      ))}

      {/* element blocks, drawn translucent so overlaps read darker */}
      {blocks.map((b) => (
        <rect
          key={`b${b.i}`}
          x={gx + b.i * cell}
          y={gy + b.i * cell}
          width={cell * 2}
          height={cell * 2}
          className={b.className}
          fill="currentColor"
          fillOpacity={0.3}
          stroke="currentColor"
          strokeWidth={1.4}
        />
      ))}

      <g className={C.line} stroke="currentColor" strokeWidth={0.8}>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`gv${i}`} x1={gx + i * cell} y1={gy} x2={gx + i * cell} y2={gy + 4 * cell} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`gh${i}`} x1={gx} y1={gy + i * cell} x2={gx + 4 * cell} y2={gy + i * cell} />
        ))}
      </g>

      {/* the two shared DOF */}
      {[1, 2].map((i) => (
        <Label key={`p${i}`} x={gx + cell * (i + 0.5)} y={gy + cell * (i + 0.5)} className={C.load} size={16} bold>
          +
        </Label>
      ))}

      <Arrow x1={352} y1={132} x2={gx + cell * 2 + 4} y2={gy + cell * 1.5} className={C.load} width={1.2} head={6} />
      <Label x={372} y={126} className={C.load} size={9} anchor="end" bold>
        {d('GDL compartido', 'shared DOF')}
      </Label>

      <Label x={202} y={278} className={C.muted} size={9}>
        {d(
          'cada elemento suma en las filas y columnas de sus nodos: K₂₂ = k⁽¹⁾ + k⁽²⁾',
          'each element adds into its nodes’ rows and columns: K₂₂ = k⁽¹⁾ + k⁽²⁾',
        )}
      </Label>
    </Svg>
  )
}

/** Two-point Gauss: two unit-width rectangles whose area equals the exact integral. */
function GaussQuadrature() {
  const d = useDgText()
  const X = (xi: number) => 210 + 140 * xi
  const base = 190
  const f = (xi: number) => 1.6 + 0.7 * xi + 0.5 * xi * xi
  const Y = (v: number) => base - 46 * v

  const g = 1 / Math.sqrt(3)

  return (
    <Svg
      width={404}
      height={244}
      title={d(
        'Cuadratura de Gauss de dos puntos sobre el intervalo natural',
        'Two-point Gauss quadrature over the natural interval',
      )}
    >
      <Label x={202} y={18} className={C.solid} size={12} bold>
        {d('Regla de Gauss de 2 puntos', 'Two-point Gauss rule')}
      </Label>

      {/* the two quadrature rectangles: width 1 each (the weights) */}
      <rect x={X(-1)} y={Y(f(-g))} width={140} height={base - Y(f(-g))} className={C.accent} fill="currentColor" fillOpacity={0.16} stroke="currentColor" strokeWidth={1.2} />
      <rect x={X(0)} y={Y(f(g))} width={140} height={base - Y(f(g))} className={C.accent} fill="currentColor" fillOpacity={0.16} stroke="currentColor" strokeWidth={1.2} />

      {/* the integrand */}
      <path d={plot((t) => [X(t), Y(f(t))], -1, 1)} fill="none" className={C.warm} stroke="currentColor" strokeWidth={2} />
      <Label x={X(1) + 8} y={Y(f(1))} className={C.warm} size={11} anchor="start" italic>
        f(ξ)
      </Label>

      {/* axis */}
      <line x1={X(-1) - 14} y1={base} x2={X(1) + 14} y2={base} className={C.line} stroke="currentColor" strokeWidth={1.2} />
      {[-1, -g, 0, g, 1].map((xi, i) => (
        <line key={i} x1={X(xi)} y1={base} x2={X(xi)} y2={base + 5} className={C.line} stroke="currentColor" strokeWidth={1} />
      ))}
      <Label x={X(-1)} y={base + 16} className={C.muted} size={9}>
        −1
      </Label>
      <Label x={X(0)} y={base + 16} className={C.muted} size={9}>
        0
      </Label>
      <Label x={X(1)} y={base + 16} className={C.muted} size={9}>
        +1
      </Label>

      {/* the Gauss points themselves */}
      {[-g, g].map((xi, i) => (
        <g key={i}>
          <line
            x1={X(xi)}
            y1={base}
            x2={X(xi)}
            y2={Y(f(xi))}
            className={C.load}
            stroke="currentColor"
            strokeWidth={1.2}
            strokeDasharray="4 3"
          />
          <Node x={X(xi)} y={Y(f(xi))} r={4} className={C.load} />
        </g>
      ))}
      <Label x={X(-g)} y={base + 30} className={C.load} size={9} bold>
        ξ₁ = −0.5774
      </Label>
      <Label x={X(g)} y={base + 30} className={C.load} size={9} bold>
        ξ₂ = +0.5774
      </Label>
      <Label x={X(-0.5)} y={Y(f(-g)) + 22} className={C.accent} size={10} bold>
        w₁ = 1
      </Label>
      <Label x={X(0.5)} y={Y(f(g)) + 22} className={C.accent} size={10} bold>
        w₂ = 1
      </Label>

      <Label x={202} y={234} className={C.muted} size={9}>
        {d(
          'área de los dos rectángulos = ∫ f dξ, exacta para grado ≤ 2n − 1 = 3',
          'area of the two rectangles = ∫ f dξ, exact for degree ≤ 2n − 1 = 3',
        )}
      </Label>
    </Svg>
  )
}

/** Parent square mapped onto a distorted real element by the shape functions. */
function IsoparametricMapping() {
  const d = useDgText()

  const half = 54
  const cx = 88
  const cy = 118
  // Parent nodes in drawing order 1,2,3,4 = (−1,−1), (1,−1), (1,1), (−1,1).
  const parent: [number, number][] = [
    [cx - half, cy + half],
    [cx + half, cy + half],
    [cx + half, cy - half],
    [cx - half, cy - half],
  ]
  const real: [number, number][] = [
    [238, 186],
    [356, 166],
    [382, 74],
    [256, 56],
  ]

  const g = 1 / Math.sqrt(3)
  const gps: [number, number][] = [
    [-g, -g],
    [g, -g],
    [g, g],
    [-g, g],
  ]

  const quad = (p: [number, number][]) =>
    `M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]} L${p[2][0]} ${p[2][1]} L${p[3][0]} ${p[3][1]} Z`

  // Parent natural coords map linearly onto the parent square drawing.
  const parentPt = (xi: number, eta: number): [number, number] => [cx + half * xi, cy - half * eta]
  const realPt = (xi: number, eta: number): [number, number] => q4map(real, xi, eta)

  return (
    <Svg
      width={404}
      height={248}
      title={d(
        'Mapeo isoparamétrico del elemento padre al elemento real distorsionado',
        'Isoparametric mapping from the parent element to the distorted real element',
      )}
    >
      {/* --- parent element --- */}
      <path d={quad(parent)} className={C.line} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.6} />
      <Arrow x1={cx} y1={cy} x2={cx + half + 18} y2={cy} className={C.muted} width={1} head={5} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={cy - half - 18} className={C.muted} width={1} head={5} />
      <Label x={cx + half + 26} y={cy} className={C.muted} size={10} italic>
        ξ
      </Label>
      <Label x={cx - 9} y={cy - half - 24} className={C.muted} size={10} italic>
        η
      </Label>
      {parent.map(([x, y], i) => (
        <g key={i}>
          <Node x={x} y={y} r={3.4} />
          <Label
            x={x + (i === 0 || i === 3 ? -11 : 11)}
            y={y + (i < 2 ? 11 : -11)}
            className={C.muted}
            size={9}
          >
            {String(i + 1)}
          </Label>
        </g>
      ))}
      {gps.map(([xi, eta], i) => {
        const [x, y] = parentPt(xi, eta)
        return <Node key={`gp${i}`} x={x} y={y} r={2.6} className={C.load} />
      })}
      <Label x={cx} y={214} className={C.solid} size={11} bold>
        {d('Elemento padre', 'Parent element')}
      </Label>
      <Label x={cx} y={230} className={C.muted} size={9}>
        ξ, η ∈ [−1, 1]
      </Label>

      {/* --- the map --- */}
      <Arrow x1={176} y1={116} x2={226} y2={116} className={C.accent} width={1.7} head={8} />
      <Label x={201} y={100} className={C.accent} size={10} bold>
        x = Σ Nᵢ xᵢ
      </Label>
      <Label x={201} y={134} className={C.muted} size={9}>
        J = ∂x/∂ξ
      </Label>

      {/* --- real element --- */}
      <path d={quad(real)} className={C.accent} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.8} />
      {real.map(([x, y], i) => (
        <g key={`r${i}`}>
          <Node x={x} y={y} r={3.4} />
          <Label
            x={x + (i === 0 || i === 3 ? -11 : 11)}
            y={y + (i < 2 ? 11 : -11)}
            className={C.muted}
            size={9}
          >
            {String(i + 1)}
          </Label>
        </g>
      ))}
      {gps.map(([xi, eta], i) => {
        const [x, y] = realPt(xi, eta)
        return <Node key={`rgp${i}`} x={x} y={y} r={2.6} className={C.load} />
      })}
      <Label x={316} y={124} className={C.load} size={9} bold>
        det J &gt; 0
      </Label>
      <Label x={316} y={214} className={C.solid} size={11} bold>
        {d('Elemento real', 'Real element')}
      </Label>
      <Label x={316} y={230} className={C.muted} size={9}>
        {d('x, y — distorsionado', 'x, y — distorted')}
      </Label>

      <Label x={201} y={20} className={C.muted} size={9}>
        {d(
          'los puntos rojos son los 4 puntos de Gauss, mapeados con las mismas Nᵢ',
          'the red dots are the 4 Gauss points, mapped with the same Nᵢ',
        )}
      </Label>
    </Svg>
  )
}

export const formulationDiagrams: DiagramRegistry = {
  'strong-weak-form': StrongWeakForm,
  'shape-functions-1d': ShapeFunctions1D,
  'global-assembly': GlobalAssembly,
  'gauss-quadrature': GaussQuadrature,
  'isoparametric-mapping': IsoparametricMapping,
}
