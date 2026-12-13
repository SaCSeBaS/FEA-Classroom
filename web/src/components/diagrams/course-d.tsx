import {
  Arrow,
  C,
  DimArrow,
  DistributedLoad,
  FixedSupport,
  Label,
  Node,
  PinSupport,
  RollerSupport,
  Svg,
  plot,
  polyline,
  useDgText,
} from './primitives'
import type { DiagramRegistry } from './Diagram'

/**
 * Figures for course group D (modules 7–8: idealization, materials and loads).
 * Ids are declared in `src/content/course/diagram-ids/d.ts`.
 */

/** Text with a subscript, e.g. `<Sub base="u" sub="x" rest=" = 0" />`. */
function Sub({ base, sub, rest = '' }: { base: string; sub: string; rest?: string }) {
  return (
    <>
      {base}
      <tspan dy={3} fontSize="0.75em">
        {sub}
      </tspan>
      <tspan dy={-3}>{rest}</tspan>
    </>
  )
}

/** Faint rounded frame separating the cells of a comparison figure. */
function Cell({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={8}
      fill="none"
      className={C.ghost}
      stroke="currentColor"
      strokeWidth={1}
    />
  )
}

// ---------------------------------------------------------------------------
// c7-idealization-ladder
// ---------------------------------------------------------------------------

/** The same structural question answered with a bar, a beam, a shell and a solid. */
function IdealizationLadder() {
  const d = useDgText()
  const xs = [6, 105, 204, 303]
  const w = 95
  const top = 8
  const cy = 86

  const lines = (x: number, rows: [string, string][], strong: [string, string]) => (
    <g>
      <Label x={x + w / 2} y={top + 128} className={C.solid} size={9} bold>
        {d(strong[0], strong[1])}
      </Label>
      {rows.map(([es, en], i) => (
        <Label key={i} x={x + w / 2} y={top + 146 + i * 15} className={C.muted} size={8.5}>
          {d(es, en)}
        </Label>
      ))}
    </g>
  )

  // Solid: a small isometric box with a mesh drawn on its front face.
  const sx = xs[3] + 14
  const sy = cy - 16
  const bw = 50
  const bh = 34
  const ox = 18
  const oy = -14

  return (
    <Svg
      width={404}
      height={212}
      title={d(
        'La misma pieza idealizada como barra, viga, lámina y sólido, con lo que cada modelo puede transmitir',
        'The same part idealized as a bar, a beam, a shell and a solid, with what each model can carry',
      )}
    >
      {xs.map((x) => (
        <Cell key={x} x={x} y={top} w={w} h={196} />
      ))}

      {/* ---- bar ---- */}
      <Label x={xs[0] + w / 2} y={top + 16} className={C.solid} size={10} bold>
        {d('Barra', 'Bar')}
      </Label>
      <line x1={xs[0] + 12} y1={cy} x2={xs[0] + 66} y2={cy} className={C.accent} stroke="currentColor" strokeWidth={3} />
      <Node x={xs[0] + 12} y={cy} />
      <Node x={xs[0] + 66} y={cy} />
      <Arrow x1={xs[0] + 68} y1={cy} x2={xs[0] + 88} y2={cy} className={C.load} width={1.6} head={6} />
      <Label x={xs[0] + 39} y={cy + 16} className={C.muted} size={9} italic>
        EA/L
      </Label>
      {lines(
        xs[0],
        [
          ['3 GDL/nodo (u)', '3 DOF/node (u)'],
          ['reticulados', 'pin-jointed trusses'],
          ['1D', '1D'],
        ],
        ['solo axial', 'axial only'],
      )}

      {/* ---- beam ---- */}
      <Label x={xs[1] + w / 2} y={top + 16} className={C.solid} size={10} bold>
        {d('Viga', 'Beam')}
      </Label>
      <line x1={xs[1] + 14} y1={cy} x2={xs[1] + 78} y2={cy} className={C.accent} stroke="currentColor" strokeWidth={3} />
      <Node x={xs[1] + 14} y={cy} />
      <Node x={xs[1] + 78} y={cy} />
      <Arrow x1={xs[1] + 78} y1={cy - 30} x2={xs[1] + 78} y2={cy - 5} className={C.load} width={1.6} head={6} />
      <path
        d={`M${xs[1] + 4} ${cy - 6} A 11 11 0 1 1 ${xs[1] + 12} ${cy + 11}`}
        fill="none"
        className={C.warm}
        stroke="currentColor"
        strokeWidth={1.3}
      />
      <Label x={xs[1] + 46} y={cy + 16} className={C.muted} size={9} italic>
        EI
      </Label>
      {lines(
        xs[1],
        [
          ['6 GDL/nodo (u, θ)', '6 DOF/node (u, θ)'],
          ['esbelta: L/h ≳ 10', 'slender: L/h ≳ 10'],
          ['1D + sección', '1D + section'],
        ],
        ['axial + flexión', 'axial + bending'],
      )}

      {/* ---- shell ---- */}
      <Label x={xs[2] + w / 2} y={top + 16} className={C.solid} size={10} bold>
        {d('Lámina', 'Shell')}
      </Label>
      {(() => {
        const p1: [number, number] = [xs[2] + 10, cy + 20]
        const p2: [number, number] = [xs[2] + 62, cy + 20]
        const p3: [number, number] = [xs[2] + 86, cy - 14]
        const p4: [number, number] = [xs[2] + 34, cy - 14]
        const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t,
        ]
        return (
          <g>
            <path
              d={polyline([p1, p2, p3, p4, p1])}
              className={C.accent}
              fill="currentColor"
              fillOpacity={0.1}
              stroke="currentColor"
              strokeWidth={1.5}
            />
            <g className={C.accent} stroke="currentColor" strokeWidth={0.8}>
              {[1 / 3, 2 / 3].map((t) => {
                const a = lerp(p1, p2, t)
                const b = lerp(p4, p3, t)
                return <line key={`u${t}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
              })}
              {(() => {
                const a = lerp(p1, p4, 0.5)
                const b = lerp(p2, p3, 0.5)
                return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
              })()}
            </g>
          </g>
        )
      })()}
      <Label x={xs[2] + 18} y={cy - 10} className={C.muted} size={9} italic>
        + t
      </Label>
      {lines(
        xs[2],
        [
          ['6 GDL/nodo (u, θ)', '6 DOF/node (u, θ)'],
          ['pared delgada: t/L ≲ 1/10', 'thin wall: t/L ≲ 1/10'],
          ['2D + espesor', '2D + thickness'],
        ],
        ['membrana + flexión', 'membrane + bending'],
      )}

      {/* ---- solid ---- */}
      <Label x={xs[3] + w / 2} y={top + 16} className={C.solid} size={10} bold>
        {d('Sólido', 'Solid')}
      </Label>
      <g className={C.accent} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round">
        <path
          d={polyline([
            [sx, sy],
            [sx + ox, sy + oy],
            [sx + bw + ox, sy + oy],
            [sx + bw, sy],
            [sx, sy],
          ])}
          fill="currentColor"
          fillOpacity={0.16}
        />
        <path
          d={polyline([
            [sx + bw, sy],
            [sx + bw + ox, sy + oy],
            [sx + bw + ox, sy + bh + oy],
            [sx + bw, sy + bh],
            [sx + bw, sy],
          ])}
          fill="currentColor"
          fillOpacity={0.22}
        />
        <rect x={sx} y={sy} width={bw} height={bh} fill="currentColor" fillOpacity={0.08} />
      </g>
      <g className={C.accent} stroke="currentColor" strokeWidth={0.7}>
        {[1, 2, 3].map((i) => (
          <line key={`v${i}`} x1={sx + (bw * i) / 4} y1={sy} x2={sx + (bw * i) / 4} y2={sy + bh} />
        ))}
        <line x1={sx} y1={sy + bh / 2} x2={sx + bw} y2={sy + bh / 2} />
      </g>
      {lines(
        xs[3],
        [
          ['3 GDL/nodo (u)', '3 DOF/node (u)'],
          ['macizo, uniones, detalle', 'chunky, joints, detail'],
          ['3D', '3D'],
        ],
        ['estado 3D completo', 'full 3D state'],
      )}
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// c7-midsurface
// ---------------------------------------------------------------------------

/** A thin channel: the real solid wall and its shell idealization on the mid-surface. */
function Midsurface() {
  const d = useDgText()
  const wall = (dx: number) =>
    polyline([
      [40 + dx, 46],
      [50 + dx, 46],
      [50 + dx, 126],
      [150 + dx, 126],
      [150 + dx, 46],
      [160 + dx, 46],
      [160 + dx, 136],
      [40 + dx, 136],
      [40 + dx, 46],
    ])
  const dx = 222
  const mid: [number, number][] = [
    [45 + dx, 46],
    [45 + dx, 131],
    [155 + dx, 131],
    [155 + dx, 46],
  ]
  const nodes: [number, number][] = [
    [45 + dx, 46],
    [45 + dx, 74],
    [45 + dx, 102],
    [45 + dx, 131],
    [82 + dx, 131],
    [118 + dx, 131],
    [155 + dx, 131],
    [155 + dx, 102],
    [155 + dx, 74],
    [155 + dx, 46],
  ]

  return (
    <Svg
      width={404}
      height={186}
      title={d(
        'Un perfil de pared delgada modelado como sólido y como lámina sobre su superficie media con espesor t',
        'A thin-walled channel modelled as a solid and as a shell on its mid-surface with thickness t',
      )}
    >
      <Label x={100} y={20} className={C.solid} size={11} bold>
        {d('Pieza real (sólido)', 'Real part (solid)')}
      </Label>
      <path d={wall(0)} className={C.solid} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1.5} />
      {/* A few through-thickness element divisions hint at the solid mesh. */}
      <g className={C.solid} stroke="currentColor" strokeWidth={0.6} strokeOpacity={0.7}>
        {[62, 78, 94, 110].map((y) => (
          <line key={`l${y}`} x1={40} y1={y} x2={50} y2={y} />
        ))}
        {[62, 78, 94, 110].map((y) => (
          <line key={`r${y}`} x1={150} y1={y} x2={160} y2={y} />
        ))}
        {[70, 90, 110, 130].map((x) => (
          <line key={`b${x}`} x1={x} y1={126} x2={x} y2={136} />
        ))}
        <line x1={45} y1={46} x2={45} y2={131} />
        <line x1={155} y1={46} x2={155} y2={131} />
        <line x1={45} y1={131} x2={155} y2={131} />
      </g>
      <Label x={100} y={156} className={C.muted} size={9.5}>
        {d('2 o más elementos en el espesor', '2 or more elements through the thickness')}
      </Label>
      <Label x={100} y={170} className={C.muted} size={9.5}>
        {d('→ muchos nodos pequeños', '→ many small nodes')}
      </Label>

      <Arrow x1={178} y1={92} x2={226} y2={92} className={C.accent} width={1.8} head={8} />
      <Label x={202} y={80} className={C.accent} size={9.5} bold>
        {d('idealizar', 'idealize')}
      </Label>

      <Label x={100 + dx} y={20} className={C.solid} size={11} bold>
        {d('Modelo de lámina', 'Shell model')}
      </Label>
      <path d={wall(dx)} className={C.ghost} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={1} />
      <path d={polyline(mid)} className={C.accent} fill="none" stroke="currentColor" strokeWidth={2.2} />
      {nodes.map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={3} />
      ))}
      <DimArrow x1={150 + dx} y1={38} x2={160 + dx} y2={38} className={C.warm} />
      <Label x={155 + dx} y={28} className={C.warm} size={11} italic bold>
        t
      </Label>
      <Label x={100 + dx} y={156} className={C.accent} size={9.5} bold>
        {d('superficie media + espesor t', 'mid-surface + thickness t')}
      </Label>
      <Label x={100 + dx} y={170} className={C.muted} size={9.5}>
        {d('el espesor es un dato, no geometría', 'thickness is data, not geometry')}
      </Label>
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// c7-symmetry
// ---------------------------------------------------------------------------

/** A plate with a central hole in tension and its quarter-symmetry model. */
function Symmetry() {
  const d = useDgText()
  // Quarter model: the top-right quarter of the full plate, drawn at the same scale.
  const qx = 250
  const qy = 66
  const qw = 80
  const qh = 40
  const r = 18
  const quarter =
    `M${qx + r} ${qy + qh} L${qx + qw} ${qy + qh} L${qx + qw} ${qy} L${qx} ${qy} L${qx} ${qy + qh - r} ` +
    `A ${r} ${r} 0 0 1 ${qx + r} ${qy + qh} Z`

  return (
    <Svg
      width={404}
      height={196}
      title={d(
        'Placa con agujero central a tracción y su modelo de un cuarto con condiciones de simetría',
        'A plate with a central hole in tension and its quarter model with symmetry conditions',
      )}
    >
      <Label x={100} y={18} className={C.solid} size={11} bold>
        {d('Modelo completo', 'Full model')}
      </Label>
      <path
        d={`M24 66 H176 V146 H24 Z M${100 - r} 106 A ${r} ${r} 0 1 0 ${100 + r} 106 A ${r} ${r} 0 1 0 ${100 - r} 106 Z`}
        fillRule="evenodd"
        className={C.solid}
        fill="currentColor"
        fillOpacity={0.1}
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <g className={C.accent} stroke="currentColor" strokeWidth={1.1} strokeDasharray="5 3">
        <line x1={100} y1={44} x2={100} y2={160} />
        <line x1={14} y1={106} x2={186} y2={106} />
      </g>
      {[80, 106, 132].map((y) => (
        <g key={y}>
          <Arrow x1={24} y1={y} x2={6} y2={y} className={C.load} width={1.4} head={5} />
          <Arrow x1={176} y1={y} x2={194} y2={y} className={C.load} width={1.4} head={5} />
        </g>
      ))}
      <Label x={14} y={56} className={C.load} size={11} bold>
        F
      </Label>
      <Label x={186} y={56} className={C.load} size={11} bold>
        F
      </Label>
      <Label x={100} y={174} className={C.accent} size={9.5}>
        {d('2 planos de simetría', '2 symmetry planes')}
      </Label>

      <Label x={300} y={18} className={C.solid} size={11} bold>
        {d('Cuarto de modelo', 'Quarter model')}
      </Label>
      <path d={quarter} className={C.solid} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={1.5} />
      {/* Roller symbols: the cut faces may slide in their plane but not move through it. */}
      <g className={C.fixed} stroke="currentColor" strokeWidth={1.2} fill="none">
        <line x1={qx - 10} y1={qy} x2={qx - 10} y2={qy + qh - r} />
        {[qy + 6, qy + 16].map((y) => (
          <circle key={y} cx={qx - 5} cy={y} r={3.5} />
        ))}
        <line x1={qx + r} y1={qy + qh + 10} x2={qx + qw} y2={qy + qh + 10} />
        {[qx + 32, qx + 50, qx + 68].map((x) => (
          <circle key={x} cx={x} cy={qy + qh + 5} r={3.5} />
        ))}
      </g>
      <Label x={qx - 16} y={qy + 10} className={C.fixed} size={9.5} anchor="end" italic>
        <Sub base="u" sub="x" rest=" = 0" />
      </Label>
      <Label x={qx + 50} y={qy + qh + 24} className={C.fixed} size={9.5} italic>
        <Sub base="u" sub="y" rest=" = 0" />
      </Label>
      {[qy + 10, qy + 30].map((y) => (
        <Arrow key={y} x1={qx + qw} y1={y} x2={qx + qw + 18} y2={y} className={C.load} width={1.4} head={5} />
      ))}
      <Label x={qx + qw + 20} y={qy - 10} className={C.load} size={11} bold>
        F/2
      </Label>
      <Label x={300} y={158} className={C.muted} size={9.5}>
        {d('¼ de los elementos; el borde cargado', '¼ of the elements; the loaded edge')}
      </Label>
      <Label x={300} y={172} className={C.muted} size={9.5}>
        {d('es la mitad del ancho → lleva F/2', 'is half the width → it carries F/2')}
      </Label>
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// c8-load-distribution
// ---------------------------------------------------------------------------

/** Same resultant, different distribution: point load versus uniform load on a simply supported beam. */
function LoadDistribution() {
  const d = useDgText()
  const x1 = 24
  const x2 = 196
  const mx1 = 232
  const mx2 = 392
  const mMid = (mx1 + mx2) / 2
  const rows = [
    { y: 62, mBase: 50, depth: 36 },
    { y: 172, mBase: 160, depth: 18 },
  ]

  return (
    <Svg
      width={404}
      height={236}
      title={d(
        'Una viga simplemente apoyada con la misma carga total W puntual y repartida, con sus diagramas de momento flector',
        'A simply supported beam with the same total load W as a point load and as a uniform load, with their bending moment diagrams',
      )}
    >
      <Label x={110} y={10} className={C.solid} size={10} bold>
        {d('Misma resultante W', 'Same resultant W')}
      </Label>
      <Label x={mMid} y={10} className={C.solid} size={10} bold>
        {d('Momento flector', 'Bending moment')}
      </Label>

      {rows.map(({ y }, i) => (
        <g key={y}>
          <line x1={x1} y1={y} x2={x2} y2={y} className={C.solid} stroke="currentColor" strokeWidth={3} />
          <PinSupport x={x1} y={y + 2} />
          <RollerSupport x={x2} y={y + 2} />
          <Label x={x1} y={y + 34} className={C.muted} size={9}>
            W/2
          </Label>
          <Label x={x2} y={y + 34} className={C.muted} size={9}>
            W/2
          </Label>
          {i === 0 ? (
            <>
              <Arrow x1={110} y1={y - 34} x2={110} y2={y - 3} className={C.load} width={2} head={7} />
              <Label x={122} y={y - 28} className={C.load} size={11} bold anchor="start">
                W
              </Label>
            </>
          ) : (
            <DistributedLoad x1={x1 + 4} x2={x2 - 4} y={y - 3} count={9} length={16} label={d('w = W/L', 'w = W/L')} />
          )}
        </g>
      ))}

      {/* Moment diagrams, drawn on the tension side. */}
      {rows.map(({ mBase, depth }, i) => {
        const shape =
          i === 0
            ? polyline([
                [mx1, mBase],
                [mMid, mBase + depth],
                [mx2, mBase],
              ])
            : plot((t) => [mx1 + (mx2 - mx1) * t, mBase + 4 * depth * t * (1 - t)], 0, 1, 40)
        return (
          <g key={mBase}>
            <path d={`${shape} Z`} className={C.accent} fill="currentColor" fillOpacity={0.15} stroke="currentColor" strokeWidth={1.4} />
            <line x1={mx1} y1={mBase} x2={mx2} y2={mBase} className={C.line} stroke="currentColor" strokeWidth={1} />
          </g>
        )
      })}
      <Label x={mMid} y={rows[0].mBase + rows[0].depth + 14} className={C.accent} size={10} bold>
        <Sub base="M" sub={d('máx', 'max')} rest=" = WL/4" />
      </Label>
      <Label x={mMid} y={rows[0].mBase + rows[0].depth + 28} className={C.warm} size={10}>
        {'δ = WL³/48EI'}
      </Label>
      <Label x={mMid} y={rows[1].mBase + rows[1].depth + 14} className={C.accent} size={10} bold>
        <Sub base="M" sub={d('máx', 'max')} rest=" = WL/8" />
      </Label>
      <Label x={mMid} y={rows[1].mBase + rows[1].depth + 28} className={C.warm} size={10}>
        {'δ = 5WL³/384EI'}
      </Label>
      <Label x={202} y={228} className={C.muted} size={9}>
        {d(
          'Reacciones iguales; momento máximo ×2 y flecha ×1.6 con la carga concentrada',
          'Same reactions; peak moment ×2 and deflection ×1.6 with the concentrated load',
        )}
      </Label>
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// c8-support-bounds
// ---------------------------------------------------------------------------

/** Pinned, fixed and real (elastic) end supports bound the answer from both sides. */
function SupportBounds() {
  const d = useDgText()
  const x1 = 78
  const x2 = 326
  const xm = (x1 + x2) / 2
  const amp = 16
  // Normalised deflected shapes for a central point load (ξ ≤ ½, mirrored).
  const pinned = (xi: number) => {
    const s = xi <= 0.5 ? xi : 1 - xi
    return s * (3 - 4 * s * s)
  }
  const fixed = (xi: number) => {
    const s = xi <= 0.5 ? xi : 1 - xi
    return 4 * s * s * (3 - 4 * s)
  }
  const rows = [
    { y: 48, shape: (xi: number) => pinned(xi), scale: 1 },
    { y: 132, shape: (xi: number) => fixed(xi), scale: 0.25 },
    { y: 216, shape: (xi: number) => 0.5 * pinned(xi) + 0.5 * fixed(xi), scale: 0.62 },
  ]

  const rightWall = (x: number, y: number) => (
    <g className={C.fixed} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
      <line x1={x} y1={y - 18} x2={x} y2={y + 18} />
      {Array.from({ length: 7 }, (_, i) => {
        const yy = y - 18 + i * 6
        return <line key={i} x1={x} y1={yy} x2={x + 7} y2={yy + 6} strokeWidth={1} />
      })}
    </g>
  )

  const spring = (x: number, y: number) => (
    <path
      d={`M${x} ${y} m -9 0 a 9 9 0 1 1 9 9 a 6 6 0 1 1 -6 -6 a 3 3 0 1 1 3 3`}
      className={C.fixed}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
    />
  )

  return (
    <Svg
      width={404}
      height={262}
      title={d(
        'Viga con carga central sobre apoyos articulados, empotrados y elásticos: el apoyo real queda entre los dos límites ideales',
        'A beam with a central load on pinned, fixed and elastic supports: the real support lies between the two ideal limits',
      )}
    >
      {rows.map(({ y, shape, scale }, i) => (
        <g key={y}>
          <line x1={x1} y1={y} x2={x2} y2={y} className={C.ghost} stroke="currentColor" strokeWidth={3} />
          <path
            d={plot((t) => [x1 + (x2 - x1) * t, y + amp * scale * shape(t)], 0, 1, 60)}
            className={C.warm}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeDasharray="5 3"
          />
          <Arrow x1={xm} y1={y - 30} x2={xm} y2={y - 4} className={C.load} width={1.8} head={6} />
          <Label x={xm + 8} y={y - 26} className={C.load} size={10} bold anchor="start">
            P
          </Label>
          {i === 0 && (
            <>
              <PinSupport x={x1} y={y + 2} />
              <RollerSupport x={x2} y={y + 2} />
            </>
          )}
          {i === 1 && (
            <>
              <FixedSupport x={x1} y={y} width={36} vertical />
              {rightWall(x2, y)}
            </>
          )}
          {i === 2 && (
            <>
              <PinSupport x={x1} y={y + 2} />
              <RollerSupport x={x2} y={y + 2} />
              {spring(x1 - 20, y - 8)}
              {spring(x2 + 20, y - 8)}
            </>
          )}
        </g>
      ))}
      <Label x={8} y={20} className={C.solid} size={10} bold anchor="start">
        {d('Articulado (límite flexible)', 'Pinned (flexible limit)')}
      </Label>
      <Label x={xm} y={84} className={C.warm} size={10}>
        <Sub base="δ = PL³/48EI · M" sub={d('máx', 'max')} rest=" = PL/4" />
      </Label>
      <Label x={8} y={104} className={C.solid} size={10} bold anchor="start">
        {d('Empotrado (límite rígido)', 'Fixed (stiff limit)')}
      </Label>
      <Label x={xm} y={164} className={C.warm} size={10}>
        <Sub base="δ = PL³/192EI · M" sub={d('máx', 'max')} rest=" = PL/8" />
      </Label>
      <Label x={8} y={188} className={C.solid} size={10} bold anchor="start">
        {d('Real: apoyo con rigidez finita', 'Real: support with finite stiffness')}
      </Label>
      <Label x={xm} y={252} className={C.warm} size={10}>
        {d('entre ambos límites', 'somewhere between both limits')}
      </Label>
    </Svg>
  )
}

// ---------------------------------------------------------------------------
// c8-orthotropy
// ---------------------------------------------------------------------------

/** A unidirectional lamina and a 3D-printed part: stiffness depends on direction. */
function Orthotropy() {
  const d = useDgText()
  const layers = Array.from({ length: 8 }, (_, i) => 52 + i * 11)
  return (
    <Svg
      width={404}
      height={200}
      title={d(
        'Material ortótropo: una lámina de fibras unidireccionales y una pieza impresa en 3D por capas',
        'Orthotropic material: a unidirectional fibre lamina and a layer-by-layer 3D-printed part',
      )}
    >
      <Label x={100} y={16} className={C.solid} size={11} bold>
        {d('Lámina de fibras', 'Fibre lamina')}
      </Label>
      <rect x={24} y={40} width={152} height={90} className={C.solid} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeWidth={1.5} />
      <g className={C.accent} stroke="currentColor" strokeWidth={1}>
        {Array.from({ length: 10 }, (_, i) => (
          <line key={i} x1={26} y1={46 + i * 8.6} x2={174} y2={46 + i * 8.6} />
        ))}
      </g>
      <Arrow x1={34} y1={146} x2={84} y2={146} className={C.solid} width={1.4} head={6} />
      <Label x={90} y={146} className={C.solid} size={10} anchor="start" bold>
        {d('1 (fibra)', '1 (fibre)')}
      </Label>
      <Arrow x1={190} y1={130} x2={190} y2={84} className={C.solid} width={1.4} head={6} />
      <Label x={190} y={74} className={C.solid} size={10} bold>
        2
      </Label>
      <Label x={100} y={168} className={C.accent} size={9.5} bold>
        {'E₁ ≈ 38 GPa  ·  E₂ ≈ 6.7 GPa'}
      </Label>
      <Label x={100} y={184} className={C.muted} size={8.5}>
        {d('vidrio/epoxi, Vf = 0.5 (ilustrativo)', 'glass/epoxy, Vf = 0.5 (illustrative)')}
      </Label>

      <Label x={306} y={16} className={C.solid} size={11} bold>
        {d('Pieza impresa en 3D', '3D-printed part')}
      </Label>
      {layers.map((y) => (
        <rect key={y} x={240} y={y} width={132} height={9} rx={4.5} className={C.warm} fill="currentColor" fillOpacity={0.14} stroke="currentColor" strokeWidth={1} />
      ))}
      <Arrow x1={226} y1={140} x2={226} y2={46} className={C.solid} width={1.4} head={6} />
      <Label x={226} y={36} className={C.solid} size={10} bold>
        Z
      </Label>
      <Arrow x1={240} y1={148} x2={300} y2={148} className={C.solid} width={1.4} head={6} />
      <Label x={306} y={148} className={C.solid} size={10} anchor="start" bold>
        X–Y
      </Label>
      <Label x={306} y={168} className={C.warm} size={9.5} bold>
        {d('Z: uniones entre capas', 'Z: bonds between layers')}
      </Label>
      <Label x={306} y={184} className={C.muted} size={8.5}>
        {d('menor resistencia; depende del proceso', 'lower strength; process-dependent')}
      </Label>
    </Svg>
  )
}

export const courseDDiagrams: DiagramRegistry = {
  'c7-idealization-ladder': IdealizationLadder,
  'c7-midsurface': Midsurface,
  'c7-symmetry': Symmetry,
  'c8-load-distribution': LoadDistribution,
  'c8-support-bounds': SupportBounds,
  'c8-orthotropy': Orthotropy,
}
