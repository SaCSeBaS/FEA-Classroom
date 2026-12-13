import type { Benchmark } from './types'

/**
 * The course's own reference problems (report §06, page 8 list).
 *
 * Every number in `results` was computed with python3 from the inputs and
 * cross-checked by an independent route (a 1D finite element solve, numerical
 * integration of the curvature, virtual work, the stiffness method, or the
 * governing differential equation). Units: N, mm, MPa unless stated.
 *
 * These are teaching examples written for Aula FEA, not manufacturer
 * verification problems or standards benchmarks; those live in `standards.ts`.
 */

const gere: Benchmark['sources'][number] = {
  text: {
    es: 'Gere, J. M. y Goodno, B. J. *Mecánica de materiales*. Cengage (cualquier edición reciente): carga axial, torsión y flexión de vigas.',
    en: 'Gere, J. M. and Goodno, B. J. *Mechanics of Materials*. Cengage (any recent edition): axial load, torsion and beam bending.',
  },
}

const ownExample: Benchmark['sources'][number] = {
  text: {
    es: 'Ejemplo propio de Aula FEA; datos y valores calculados por el equipo del curso (no proceden de un estudio ejecutado en SOLIDWORKS).',
    en: 'Aula FEA’s own example; data and values computed by the course team (not taken from a study run in SOLIDWORKS).',
  },
}

export const referenceProblems: Benchmark[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ref-axial-bar',
    origin: 'course',
    title: { es: 'Barra axial: tensión y desplazamiento', en: 'Axial bar: stress and displacement' },
    summary: {
      es: 'Barra prismática empotrada en un extremo y traccionada en el otro; tensión uniforme y alargamiento.',
      en: 'Prismatic bar fixed at one end and pulled at the other; uniform stress and elongation.',
    },
    statement: {
      es: 'Una barra de acero de sección cuadrada $10 \\times 10$ mm y longitud $L = 500$ mm está empotrada en un extremo. En la cara libre se aplica una fuerza axial de tracción $F = 10$ kN repartida sobre toda la cara. Calcula la tensión normal y el alargamiento.',
      en: 'A steel bar with a $10 \\times 10$ mm square section and length $L = 500$ mm is fixed at one end. A tensile axial force $F = 10$ kN is applied on the free face, spread over the whole face. Find the normal stress and the elongation.',
    },
    figure: 'axial-bar',
    figureAlt: {
      es: 'Barra horizontal empotrada a la izquierda con una fuerza axial F hacia la derecha en el extremo libre; cota de longitud L.',
      en: 'Horizontal bar fixed on the left with an axial force F pulling to the right at the free end; length dimension L.',
    },
    inputs: [
      { sym: 'L', label: { es: 'Longitud', en: 'Length' }, value: '500', unit: 'mm' },
      { sym: 'A', label: { es: 'Área (10 × 10)', en: 'Area (10 × 10)' }, value: '100', unit: 'mm²' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
      { sym: 'F', label: { es: 'Fuerza axial', en: 'Axial force' }, value: '10 000', unit: 'N' },
    ],
    solution: ['\\sigma = \\dfrac{F}{A}', '\\delta = \\dfrac{F L}{E A}'],
    results: [
      { sym: '\\sigma', label: { es: 'Tensión normal', en: 'Normal stress' }, value: '100', unit: 'MPa' },
      { sym: '\\delta', label: { es: 'Alargamiento del extremo libre', en: 'Free-end elongation' }, value: '0.250', unit: 'mm' },
      { sym: 'R', label: { es: 'Reacción axial', en: 'Axial reaction' }, value: '10 000', unit: 'N' },
    ],
    assumptions: [
      {
        es: 'Material lineal elástico, homogéneo e isótropo; pequeños desplazamientos.',
        en: 'Linear elastic, homogeneous, isotropic material; small displacements.',
      },
      {
        es: 'Carga repartida uniformemente en la cara (principio de Saint-Venant): la teoría 1D vale lejos de los extremos.',
        en: 'Load spread uniformly over the face (Saint-Venant’s principle): the 1D theory holds away from the ends.',
      },
      { es: 'Peso propio despreciado.', en: 'Self-weight neglected.' },
    ],
    compare: [
      {
        es: '**Tensión normal en dirección axial** en la sección a media longitud ($x = 250$ mm): sondea varios puntos de la sección; deben dar casi lo mismo.',
        en: '**Normal stress in the axial direction** at the mid-length section ($x = 250$ mm): probe several points across the section; they should agree closely.',
      },
      {
        es: '**Desplazamiento axial** promedio de la cara cargada.',
        en: 'Average **axial displacement** of the loaded face.',
      },
      {
        es: '**Fuerza de reacción** en la cara fija: debe sumar 10 000 N.',
        en: '**Reaction force** at the fixed face: it must add up to 10 000 N.',
      },
    ],
    avoid: {
      es: 'No compares la tensión en la cara empotrada: la sujeción fija también impide la contracción de Poisson allí y crea picos locales en las aristas. Es un efecto de la sujeción, no la tensión de la barra.',
      en: 'Don’t compare the stress at the fixed face: the fixed restraint also prevents the Poisson contraction there and creates local peaks at the edges. It is an effect of the restraint, not the bar’s stress.',
    },
    tolerance: {
      value: '≤ 1 %',
      why: {
        es: 'El estado de tensión es uniforme y cualquier elemento lo reproduce casi exactamente; solo la cara empotrada se aparta de la teoría 1D. Una diferencia mayor suele indicar un error de datos (unidades, área, fuerza).',
        en: 'The stress state is uniform and any element reproduces it almost exactly; only the fixed face departs from the 1D theory. A bigger difference usually points to an input error (units, area, force).',
      },
    },
    courseModule: 'bar-1d',
    referenceModule: 'statics',
    lab: 'axial-bar',
    sources: [ownExample, gere],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-cantilever',
    origin: 'course',
    title: { es: 'Viga en voladizo: deflexión y tensión nominal', en: 'Cantilever beam: deflection and nominal stress' },
    summary: {
      es: 'La práctica modelo del curso: voladizo de 200 mm con 100 N en el extremo, δ = 0.800 mm y 60 MPa nominales.',
      en: 'The course’s model practice: a 200 mm cantilever with 100 N at the tip, δ = 0.800 mm and 60 MPa nominal.',
    },
    statement: {
      es: 'Una viga de acero de sección rectangular $b \\times h = 20 \\times 10$ mm y longitud $L = 200$ mm está empotrada en un extremo. En el extremo libre actúa una fuerza transversal $F = 100$ N en la dirección de la altura $h$. Calcula la deflexión del extremo, la tensión nominal de flexión y las reacciones.',
      en: 'A steel beam with a $b \\times h = 20 \\times 10$ mm rectangular section and length $L = 200$ mm is fixed at one end. A transverse force $F = 100$ N acts at the free end, along the depth $h$. Find the tip deflection, the nominal bending stress and the reactions.',
    },
    figure: 'cantilever',
    figureAlt: {
      es: 'Voladizo empotrado a la izquierda con una fuerza de 100 N hacia abajo en el extremo libre y la deformada esquemática en línea discontinua.',
      en: 'Cantilever fixed on the left with a 100 N downward force at the free end and the schematic deflected shape dashed.',
    },
    inputs: [
      { sym: 'L', label: { es: 'Longitud', en: 'Length' }, value: '200', unit: 'mm' },
      { sym: 'b', label: { es: 'Ancho', en: 'Width' }, value: '20', unit: 'mm' },
      { sym: 'h', label: { es: 'Altura', en: 'Depth' }, value: '10', unit: 'mm' },
      { sym: 'F', label: { es: 'Fuerza en el extremo', en: 'Tip force' }, value: '100', unit: 'N' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
      { sym: '\\nu', label: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, value: '0.30', unit: '' },
    ],
    solution: [
      'I = \\dfrac{b h^3}{12}',
      '\\delta = \\dfrac{F L^3}{3 E I}',
      '\\sigma(x) = \\dfrac{F\\,(L - x)\\,(h/2)}{I}',
    ],
    results: [
      { sym: 'I', label: { es: 'Momento de inercia', en: 'Second moment of area' }, value: '1 666.67', unit: 'mm⁴' },
      { sym: '\\delta', label: { es: 'Deflexión del extremo', en: 'Tip deflection' }, value: '0.800', unit: 'mm' },
      { sym: '\\sigma_{nom}', label: { es: 'Tensión nominal en el empotramiento ($x = 0$)', en: 'Nominal stress at the root ($x = 0$)' }, value: '60.0', unit: 'MPa' },
      { sym: '\\sigma(50)', label: { es: 'Tensión de flexión a $x = 50$ mm del empotramiento', en: 'Bending stress at $x = 50$ mm from the root' }, value: '45.0', unit: 'MPa' },
      { sym: '\\sigma(100)', label: { es: 'Tensión de flexión a $x = 100$ mm (media luz)', en: 'Bending stress at $x = 100$ mm (mid-length)' }, value: '30.0', unit: 'MPa' },
      { sym: 'R', label: { es: 'Reacción vertical', en: 'Vertical reaction' }, value: '100', unit: 'N' },
      { sym: 'M_R', label: { es: 'Momento de reacción', en: 'Reaction moment' }, value: '20 000', unit: 'N·mm' },
    ],
    assumptions: [
      {
        es: 'Teoría de Euler–Bernoulli: secciones planas, deformación por cortante despreciada. Con Timoshenko, el cortante añade unos 0.0016 mm (≈ 0.2 % de δ) a esta esbeltez.',
        en: 'Euler–Bernoulli theory: plane sections, shear deformation neglected. With Timoshenko, shear adds about 0.0016 mm (≈ 0.2 % of δ) at this slenderness.',
      },
      {
        es: 'Empotramiento ideal y material lineal elástico; pequeños desplazamientos.',
        en: 'Ideal clamp and linear elastic material; small displacements.',
      },
      {
        es: 'Ejemplo didáctico tomado del informe de mejora (pág. 9); no procede de un estudio ejecutado en SOLIDWORKS.',
        en: 'Teaching example taken from the improvement report (p. 9); it does not come from a study run in SOLIDWORKS.',
      },
    ],
    compare: [
      {
        es: '**Desplazamiento vertical** del extremo libre (promedio de la cara o en la línea media).',
        en: '**Vertical displacement** of the free end (face average or along the centre line).',
      },
      {
        es: '**Tensión normal en dirección axial** en la fibra superior o inferior a $x = 50$ mm y $x = 100$ mm del empotramiento: 45 y 30 MPa.',
        en: '**Normal stress in the axial direction** at the top or bottom fibre at $x = 50$ mm and $x = 100$ mm from the root: 45 and 30 MPa.',
      },
      {
        es: '**Reacciones** en la cara fija: 100 N verticales y un momento de 20 000 N·mm.',
        en: '**Reactions** at the fixed face: 100 N vertical and a 20 000 N·mm moment.',
      },
    ],
    avoid: {
      es: 'No compares el máximo en la arista del empotramiento con los 60 MPa: es una singularidad (sujeción rígida en una arista viva) y crece al refinar. Los 60 MPa son la tensión nominal de la teoría de vigas; compruébalos con la tendencia de las secciones alejadas.',
      en: 'Don’t compare the maximum at the edge of the fixed face with 60 MPa: it is a singularity (rigid restraint at a sharp edge) and it grows as you refine. The 60 MPa is beam theory’s nominal stress; check it through the trend of sections further away.',
    },
    tolerance: {
      value: '≤ 2 %',
      why: {
        es: 'El modelo sólido 3D y la teoría de vigas no son idénticos: el cortante (≈ 0.2 %) y la flexibilidad local del empotramiento explican diferencias pequeñas. Más del 2 % con una malla convergida indica un error de modelado.',
        en: 'The 3D solid model and beam theory are not identical: shear (≈ 0.2 %) and the local flexibility of the clamp explain small differences. More than 2 % with a converged mesh points to a modelling error.',
      },
    },
    courseModule: 'first-simulation',
    referenceModule: 'statics',
    lab: 'cantilever',
    sources: [
      {
        text: {
          es: 'Informe de mejora de Aula FEA (28.11.2026), pág. 9: práctica modelo de viga en voladizo.',
          en: 'Aula FEA improvement report (28.11.2026), p. 9: model practice, cantilever beam.',
        },
      },
      gere,
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-simply-supported-beam',
    origin: 'course',
    title: { es: 'Viga biapoyada: reacciones y flecha central', en: 'Simply supported beam: reactions and mid-span deflection' },
    summary: {
      es: 'Viga de 1 m con carga uniforme; reacciones exactas por equilibrio y flecha 5qL⁴/384EI.',
      en: '1 m beam under a uniform load; reactions exact from equilibrium and deflection 5qL⁴/384EI.',
    },
    statement: {
      es: 'Una viga de acero de sección $b \\times h = 20 \\times 40$ mm (40 mm en vertical) salva una luz $L = 1000$ mm entre un apoyo fijo y uno deslizante. Soporta una carga uniforme $q = 2$ N/mm (2000 N en total), aplicada como presión de 0.1 MPa sobre la cara superior. Calcula reacciones, flecha y tensión en el centro.',
      en: 'A steel beam with a $b \\times h = 20 \\times 40$ mm section (40 mm vertical) spans $L = 1000$ mm between a pinned and a sliding support. It carries a uniform load $q = 2$ N/mm (2000 N in total), applied as a 0.1 MPa pressure on the top face. Find the reactions, and the deflection and stress at mid-span.',
    },
    figure: 'ss-beam',
    figureAlt: {
      es: 'Viga sobre un apoyo fijo a la izquierda y uno deslizante a la derecha, con carga distribuida uniforme q en toda la luz L.',
      en: 'Beam on a pinned support on the left and a sliding support on the right, with a uniform distributed load q along the span L.',
    },
    inputs: [
      { sym: 'L', label: { es: 'Luz', en: 'Span' }, value: '1000', unit: 'mm' },
      { sym: 'b', label: { es: 'Ancho', en: 'Width' }, value: '20', unit: 'mm' },
      { sym: 'h', label: { es: 'Altura', en: 'Depth' }, value: '40', unit: 'mm' },
      { sym: 'q', label: { es: 'Carga por unidad de longitud', en: 'Load per unit length' }, value: '2', unit: 'N/mm' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
    ],
    solution: [
      'R_A = R_B = \\dfrac{q L}{2}',
      'M_{max} = \\dfrac{q L^2}{8}, \\qquad \\sigma_{max} = \\dfrac{M_{max}\\,(h/2)}{I}, \\qquad I = \\dfrac{b h^3}{12}',
      '\\delta_{max} = \\dfrac{5 q L^4}{384 E I}',
    ],
    results: [
      { sym: 'R_A = R_B', label: { es: 'Reacción en cada apoyo', en: 'Reaction at each support' }, value: '1000', unit: 'N' },
      { sym: 'I', label: { es: 'Momento de inercia', en: 'Second moment of area' }, value: '106 666.7', unit: 'mm⁴' },
      { sym: 'M_{max}', label: { es: 'Momento máximo (centro)', en: 'Maximum moment (mid-span)' }, value: '250 000', unit: 'N·mm' },
      { sym: '\\sigma_{max}', label: { es: 'Tensión de flexión en el centro (fibras extremas)', en: 'Bending stress at mid-span (extreme fibres)' }, value: '46.9', unit: 'MPa' },
      { sym: '\\delta_{max}', label: { es: 'Flecha en el centro', en: 'Mid-span deflection' }, value: '1.221', unit: 'mm' },
    ],
    assumptions: [
      {
        es: 'Euler–Bernoulli; el cortante añade ≈ 0.005 mm (0.4 %) a la flecha con $L/h = 25$.',
        en: 'Euler–Bernoulli; shear adds ≈ 0.005 mm (0.4 %) to the deflection at $L/h = 25$.',
      },
      {
        es: 'Un apoyo impide el desplazamiento vertical y el axial; el otro solo el vertical, de modo que la viga puede alargarse libremente.',
        en: 'One support prevents vertical and axial displacement; the other only vertical, so the beam is free to lengthen.',
      },
      {
        es: 'Estáticamente determinada: las reacciones salen del equilibrio y no dependen de la malla ni del material.',
        en: 'Statically determinate: the reactions follow from equilibrium alone and depend on neither the mesh nor the material.',
      },
    ],
    compare: [
      {
        es: '**Reacción vertical** en cada apoyo: 1000 N. Es la primera comprobación porque es exacta.',
        en: '**Vertical reaction** at each support: 1000 N. Check it first because it is exact.',
      },
      {
        es: '**Desplazamiento vertical** en el centro de la luz, en la línea media de la cara inferior.',
        en: '**Vertical displacement** at mid-span, on the centre line of the bottom face.',
      },
      {
        es: '**Tensión normal en dirección axial** en las fibras superior (compresión) e inferior (tracción) del centro de la luz: ±46.9 MPa.',
        en: '**Normal stress in the axial direction** at the top (compression) and bottom (tension) fibres at mid-span: ±46.9 MPa.',
      },
      {
        es: 'Representa los apoyos con restricciones de línea en las aristas inferiores de los extremos, bloqueando solo las direcciones que bloquea el apoyo real, más un punto contra el desplazamiento lateral.',
        en: 'Represent the supports with line restraints on the bottom edges at the ends, blocking only the directions the real support blocks, plus one point against sideways movement.',
      },
    ],
    avoid: {
      es: 'No uses sujeción fija en ambos extremos: impide el alargamiento de la fibra inferior, convierte la viga en biempotrada y la flecha cae a una fracción del valor esperado. Tampoco compares tensiones junto a las líneas de apoyo, que son singulares.',
      en: 'Don’t use a fixed restraint at both ends: it prevents the bottom fibre from lengthening, turns the beam into a clamped–clamped one and the deflection drops to a fraction of the expected value. Don’t compare stresses next to the support lines either; they are singular.',
    },
    tolerance: {
      value: '≤ 1 % (R) · ≤ 2 % (δ, σ)',
      why: {
        es: 'Las reacciones son exactas por equilibrio, así que cualquier diferencia apreciable delata un error de carga o de apoyo. Flecha y tensión incluyen el cortante (0.4 %) y la flexibilidad local de los apoyos.',
        en: 'The reactions are exact from equilibrium, so any noticeable difference reveals a load or support error. Deflection and stress include shear (0.4 %) and the local flexibility at the supports.',
      },
    },
    courseModule: 'idealization',
    referenceModule: 'statics',
    lab: 'boundary-conditions',
    sources: [ownExample, gere],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-torsion-shaft',
    origin: 'course',
    title: { es: 'Eje circular a torsión: giro y tensión cortante', en: 'Circular shaft in torsion: angle of twist and shear stress' },
    summary: {
      es: 'Eje macizo de 20 mm con 50 N·m de par; tensión cortante máxima y ángulo de giro.',
      en: 'Solid 20 mm shaft under a 50 N·m torque; maximum shear stress and angle of twist.',
    },
    statement: {
      es: 'Un eje macizo de acero de diámetro $d = 20$ mm y longitud $L = 300$ mm está empotrado en un extremo. En el otro se aplica un par torsor $T = 50$ N·m. Calcula la tensión cortante máxima y el ángulo de giro.',
      en: 'A solid steel shaft of diameter $d = 20$ mm and length $L = 300$ mm is fixed at one end. A torque $T = 50$ N·m is applied at the other. Find the maximum shear stress and the angle of twist.',
    },
    figure: 'torsion-shaft',
    figureAlt: {
      es: 'Eje cilíndrico empotrado a la izquierda con un par torsor T en el extremo derecho y el ángulo de giro φ.',
      en: 'Cylindrical shaft fixed on the left with a torque T at the right end and the angle of twist φ.',
    },
    inputs: [
      { sym: 'd', label: { es: 'Diámetro', en: 'Diameter' }, value: '20', unit: 'mm' },
      { sym: 'L', label: { es: 'Longitud', en: 'Length' }, value: '300', unit: 'mm' },
      { sym: 'T', label: { es: 'Par torsor', en: 'Torque' }, value: '50 000', unit: 'N·mm' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
      { sym: '\\nu', label: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, value: '0.30', unit: '' },
    ],
    solution: [
      'G = \\dfrac{E}{2(1+\\nu)}, \\qquad J = \\dfrac{\\pi d^4}{32}',
      '\\tau_{max} = \\dfrac{T\\,(d/2)}{J} = \\dfrac{16\\,T}{\\pi d^3}',
      '\\varphi = \\dfrac{T L}{G J}',
    ],
    results: [
      { sym: 'G', label: { es: 'Módulo de cortante', en: 'Shear modulus' }, value: '76 923', unit: 'MPa' },
      { sym: 'J', label: { es: 'Momento polar de inercia', en: 'Polar second moment of area' }, value: '15 708', unit: 'mm⁴' },
      { sym: '\\tau_{max}', label: { es: 'Tensión cortante en la superficie', en: 'Shear stress at the surface' }, value: '31.83', unit: 'MPa' },
      { sym: '\\sigma_{VM}', label: { es: 'Von Mises en la superficie ($\\sqrt{3}\\,\\tau$)', en: 'Von Mises at the surface ($\\sqrt{3}\\,\\tau$)' }, value: '55.13', unit: 'MPa' },
      { sym: '\\varphi', label: { es: 'Ángulo de giro total', en: 'Total angle of twist' }, value: '0.012414 rad (0.711°)', unit: '' },
      { sym: '\\Delta\\varphi_{100\\text{–}200}', label: { es: 'Giro relativo entre $x = 100$ y $x = 200$ mm', en: 'Relative twist between $x = 100$ and $x = 200$ mm' }, value: '0.004138', unit: 'rad' },
    ],
    assumptions: [
      {
        es: 'Sección circular: las secciones planas permanecen planas (sin alabeo). No vale para secciones no circulares.',
        en: 'Circular section: plane sections remain plane (no warping). It does not hold for non-circular sections.',
      },
      { es: 'Material lineal elástico; giros pequeños.', en: 'Linear elastic material; small rotations.' },
      {
        es: 'Lejos de los extremos (Saint-Venant): cerca de la cara fija y de la cara cargada el reparto real difiere.',
        en: 'Away from the ends (Saint-Venant): near the fixed face and the loaded face the real distribution differs.',
      },
    ],
    compare: [
      {
        es: '**Tensión cortante** en un sistema de coordenadas alineado con el eje (componente tangencial) en la superficie, a media longitud: 31.8 MPa. Von Mises allí debe ser $\\sqrt{3}$ veces mayor.',
        en: '**Shear stress** in a coordinate system aligned with the axis (tangential component) on the surface at mid-length: 31.8 MPa. Von Mises there must be $\\sqrt{3}$ times larger.',
      },
      {
        es: '**Giro relativo** entre dos secciones alejadas de los extremos, por ejemplo $x = 100$ y $x = 200$ mm: desplazamiento tangencial en la superficie dividido por el radio (10 mm).',
        en: '**Relative twist** between two sections away from the ends, e.g. $x = 100$ and $x = 200$ mm: tangential displacement on the surface divided by the radius (10 mm).',
      },
      {
        es: '**Momento de reacción** en la cara fija alrededor del eje: 50 000 N·mm.',
        en: '**Reaction moment** at the fixed face about the axis: 50 000 N·mm.',
      },
    ],
    avoid: {
      es: 'No compares en las aristas de las caras fija o cargada: la forma en que se aplica el par y la sujeción alteran localmente las tensiones.',
      en: 'Don’t compare at the edges of the fixed or loaded faces: how the torque is applied and the restraint change the stresses locally.',
    },
    tolerance: {
      value: '≤ 2 %',
      why: {
        es: 'La superficie curva se aproxima con caras de elementos: hacen falta suficientes elementos en la circunferencia. Con malla refinada la diferencia debe caer bajo el 2 %.',
        en: 'The curved surface is approximated by element faces, so you need enough elements around the circumference. With a refined mesh the difference should drop below 2 %.',
      },
    },
    courseModule: 'review',
    referenceModule: 'mechanics',
    sources: [ownExample, gere],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-plane-truss',
    origin: 'course',
    title: { es: 'Reticulado plano: fuerzas en barras y desplazamiento nodal', en: 'Plane truss: member forces and nodal displacement' },
    summary: {
      es: 'Reticulado triangular 3-4-5 con 10 kN en el vértice; fuerzas axiales y desplazamiento del nudo cargado.',
      en: 'A 3-4-5 triangular truss with 10 kN at the apex; axial forces and the loaded node’s displacement.',
    },
    statement: {
      es: 'Tres barras de acero articuladas forman un triángulo: nudo 1 en $(0, 0)$ con apoyo fijo, nudo 2 en $(800, 0)$ mm con apoyo deslizante horizontal y nudo 3 en $(400, 300)$ mm. Todas tienen $A = 100$ mm². En el nudo 3 actúa una carga vertical $P = 10$ kN hacia abajo. Calcula fuerzas axiales, reacciones y desplazamientos.',
      en: 'Three pin-jointed steel bars form a triangle: node 1 at $(0, 0)$ with a pinned support, node 2 at $(800, 0)$ mm on a horizontal roller and node 3 at $(400, 300)$ mm. All have $A = 100$ mm². A vertical load $P = 10$ kN acts downward at node 3. Find the axial forces, the reactions and the displacements.',
    },
    figure: 'plane-truss',
    figureAlt: {
      es: 'Reticulado triangular con apoyo fijo en el nudo 1, apoyo deslizante en el nudo 2 y carga P hacia abajo en el nudo 3 superior.',
      en: 'Triangular truss with a pinned support at node 1, a roller at node 2 and a downward load P at the top node 3.',
    },
    inputs: [
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
      { sym: 'A', label: { es: 'Área de cada barra', en: 'Area of each bar' }, value: '100', unit: 'mm²' },
      { sym: 'P', label: { es: 'Carga en el nudo 3', en: 'Load at node 3' }, value: '10 000', unit: 'N' },
      { sym: 'L_{13} = L_{23}', label: { es: 'Barras inclinadas', en: 'Inclined bars' }, value: '500', unit: 'mm' },
      { sym: 'L_{12}', label: { es: 'Barra inferior', en: 'Bottom bar' }, value: '800', unit: 'mm' },
    ],
    solution: [
      'N_{13} = N_{23} = -\\dfrac{P}{2 \\sin\\alpha}, \\quad \\sin\\alpha = \\tfrac{3}{5}',
      'N_{12} = -N_{13}\\cos\\alpha, \\quad \\cos\\alpha = \\tfrac{4}{5}',
      '\\delta_{3,y} = \\sum_i \\dfrac{N_i\\, n_i\\, L_i}{E A}, \\quad n_i = N_i / P',
    ],
    results: [
      { sym: 'N_{13} = N_{23}', label: { es: 'Barras inclinadas (compresión)', en: 'Inclined bars (compression)' }, value: '−8 333.3', unit: 'N' },
      { sym: 'N_{12}', label: { es: 'Barra inferior (tracción)', en: 'Bottom bar (tension)' }, value: '+6 666.7', unit: 'N' },
      { sym: 'R_{1y} = R_{2y}', label: { es: 'Reacciones verticales', en: 'Vertical reactions' }, value: '5 000', unit: 'N' },
      { sym: 'v_3', label: { es: 'Desplazamiento vertical del nudo 3 (hacia abajo)', en: 'Vertical displacement of node 3 (downward)' }, value: '0.525', unit: 'mm' },
      { sym: 'u_2', label: { es: 'Desplazamiento horizontal del nudo 2', en: 'Horizontal displacement of node 2' }, value: '0.267', unit: 'mm' },
    ],
    assumptions: [
      {
        es: 'Uniones articuladas ideales y cargas solo en los nudos: cada barra trabaja únicamente a fuerza axial.',
        en: 'Ideal pin joints and loads only at the nodes: each bar carries axial force only.',
      },
      {
        es: 'Sin pandeo de las barras comprimidas (compruébalo aparte con Euler).',
        en: 'No buckling of the compressed bars (check it separately with Euler).',
      },
      {
        es: 'Para este modelo, el método de rigidez con elementos barra es exacto: los valores se confirmaron con el método de rigidez y con trabajo virtual.',
        en: 'For this model the stiffness method with bar elements is exact: the values were confirmed with the stiffness method and with virtual work.',
      },
    ],
    compare: [
      {
        es: '**Fuerza axial** de cada miembro, con su signo (tracción/compresión), si modelas las barras como elementos viga o barra.',
        en: '**Axial force** in each member, with its sign (tension/compression), if you model the bars as beam or truss elements.',
      },
      {
        es: '**Desplazamiento vertical** del nudo 3 y horizontal del nudo 2.',
        en: '**Vertical displacement** of node 3 and horizontal displacement of node 2.',
      },
      {
        es: '**Reacciones** verticales en los nudos 1 y 2 (5 000 N cada una) y horizontal nula en el nudo 1.',
        en: 'Vertical **reactions** at nodes 1 and 2 (5 000 N each) and zero horizontal reaction at node 1.',
      },
    ],
    avoid: {
      es: 'Si modelas las barras como sólidos soldados, no compares las tensiones en los nudos: ahí aparecen flexión local y concentraciones que el modelo de reticulado no tiene.',
      en: 'If you model the bars as welded solids, don’t compare the stresses at the joints: local bending and concentrations appear there that the truss model doesn’t have.',
    },
    tolerance: {
      value: '≤ 0.5 %',
      why: {
        es: 'Con elementos barra la solución es exacta salvo redondeo. Con elementos viga y nudos rígidos aparecen momentos pequeños, pero las fuerzas axiales casi no cambian. Una diferencia mayor indica un error de geometría, área o apoyo.',
        en: 'With truss elements the solution is exact up to round-off. With beam elements and rigid joints small moments appear, but the axial forces barely change. A bigger difference points to a geometry, area or support error.',
      },
    },
    courseModule: 'assembly',
    referenceModule: 'statics',
    lab: 'truss-2d',
    sources: [
      ownExample,
      {
        text: {
          es: 'Logan, D. L. *A First Course in the Finite Element Method*. Cengage: elemento barra en el plano y ensamblaje.',
          en: 'Logan, D. L. *A First Course in the Finite Element Method*. Cengage: plane truss element and assembly.',
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-thick-cylinder',
    origin: 'course',
    title: { es: 'Cilindro de pared gruesa: solución de Lamé', en: 'Thick-walled cylinder: Lamé solution' },
    summary: {
      es: 'Tubo con presión interna de 100 MPa; tensiones radial y circunferencial y desplazamiento radial de Lamé.',
      en: 'Tube under 100 MPa internal pressure; Lamé’s radial and hoop stresses and radial displacement.',
    },
    statement: {
      es: 'Un tubo de acero de radio interior $r_i = 50$ mm y exterior $r_o = 100$ mm está sometido a una presión interna $p = 100$ MPa. Los extremos son abiertos (sin carga axial, $\\sigma_z = 0$). Calcula las tensiones radial y circunferencial en las superficies y el desplazamiento radial.',
      en: 'A steel tube with inner radius $r_i = 50$ mm and outer radius $r_o = 100$ mm carries an internal pressure $p = 100$ MPa. The ends are open (no axial load, $\\sigma_z = 0$). Find the radial and hoop stresses at the surfaces and the radial displacement.',
    },
    figure: 'thick-cylinder',
    figureAlt: {
      es: 'Corte transversal de un tubo con radios interior y exterior, presión interna p y la distribución de tensión circunferencial que decrece hacia afuera.',
      en: 'Cross-section of a tube with inner and outer radii, internal pressure p and the hoop-stress distribution decreasing outward.',
    },
    inputs: [
      { sym: 'r_i', label: { es: 'Radio interior', en: 'Inner radius' }, value: '50', unit: 'mm' },
      { sym: 'r_o', label: { es: 'Radio exterior', en: 'Outer radius' }, value: '100', unit: 'mm' },
      { sym: 'p', label: { es: 'Presión interna', en: 'Internal pressure' }, value: '100', unit: 'MPa' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
      { sym: '\\nu', label: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, value: '0.30', unit: '' },
    ],
    solution: [
      '\\sigma_{r,\\theta}(r) = \\dfrac{p\\, r_i^2}{r_o^2 - r_i^2}\\left(1 \\mp \\dfrac{r_o^2}{r^2}\\right)',
      'u(r) = \\dfrac{r}{E}\\left(\\sigma_\\theta - \\nu\\, \\sigma_r\\right) \\quad (\\sigma_z = 0)',
    ],
    results: [
      { sym: '\\sigma_\\theta(r_i)', label: { es: 'Tensión circunferencial, cara interior', en: 'Hoop stress, inner surface' }, value: '166.7', unit: 'MPa' },
      { sym: '\\sigma_r(r_i)', label: { es: 'Tensión radial, cara interior', en: 'Radial stress, inner surface' }, value: '−100.0', unit: 'MPa' },
      { sym: '\\sigma_\\theta(75)', label: { es: 'Tensión circunferencial a $r = 75$ mm', en: 'Hoop stress at $r = 75$ mm' }, value: '92.6', unit: 'MPa' },
      { sym: '\\sigma_\\theta(r_o)', label: { es: 'Tensión circunferencial, cara exterior', en: 'Hoop stress, outer surface' }, value: '66.7', unit: 'MPa' },
      { sym: 'u(r_i)', label: { es: 'Desplazamiento radial interior', en: 'Inner radial displacement' }, value: '0.04917', unit: 'mm' },
      { sym: 'u(r_o)', label: { es: 'Desplazamiento radial exterior', en: 'Outer radial displacement' }, value: '0.03333', unit: 'mm' },
    ],
    assumptions: [
      {
        es: 'Extremos abiertos: $\\sigma_z = 0$ y deformación axial uniforme. Con extremos cerrados o deformación plana, $\\sigma_\\theta$ y $\\sigma_r$ no cambian, pero sí $u$.',
        en: 'Open ends: $\\sigma_z = 0$ and uniform axial strain. With closed ends or plane strain, $\\sigma_\\theta$ and $\\sigma_r$ stay the same but $u$ changes.',
      },
      {
        es: 'Material lineal elástico; tubo perfectamente circular y concéntrico.',
        en: 'Linear elastic material; perfectly circular, concentric tube.',
      },
      {
        es: 'Se verificó que la solución cumple el equilibrio radial y la compatibilidad.',
        en: 'The solution was checked to satisfy radial equilibrium and compatibility.',
      },
    ],
    compare: [
      {
        es: 'Modela un sector de 90° de un anillo (por ejemplo, 20 mm de largo) con restricciones de **simetría** en las dos caras de corte y en una cara extrema; la otra cara extrema queda libre.',
        en: 'Model a 90° sector of a ring (say 20 mm long) with **symmetry** restraints on the two cut faces and on one end face; leave the other end face free.',
      },
      {
        es: 'Lee las tensiones en un **sistema de coordenadas cilíndrico** (eje del tubo como referencia): componente circunferencial en las caras interior y exterior.',
        en: 'Read the stresses in a **cylindrical coordinate system** (tube axis as reference): hoop component at the inner and outer surfaces.',
      },
      {
        es: '**Desplazamiento radial** de la cara interior.',
        en: '**Radial displacement** of the inner surface.',
      },
    ],
    avoid: {
      es: 'No hay singularidades, pero el gradiente de tensión a través de la pared es fuerte: con uno o dos elementos en el espesor, el pico interior sale bajo. Usa varios elementos de segundo orden a través de la pared.',
      en: 'There are no singularities, but the stress gradient through the wall is steep: with one or two elements through the thickness, the inner peak comes out low. Use several second-order elements through the wall.',
    },
    tolerance: {
      value: '≤ 1 %',
      why: {
        es: 'Es una solución exacta de la elasticidad bajo sus hipótesis y el campo es suave; con malla refinada en el espesor el acuerdo debe ser muy estrecho.',
        en: 'It is an exact elasticity solution under its assumptions and the field is smooth; with a mesh refined through the wall the agreement should be very close.',
      },
    },
    courseModule: 'idealization',
    referenceModule: 'mechanics',
    sources: [
      ownExample,
      {
        text: {
          es: 'Timoshenko, S. P. y Goodier, J. N. *Theory of Elasticity*. McGraw-Hill: cilindro de pared gruesa (Lamé).',
          en: 'Timoshenko, S. P. and Goodier, J. N. *Theory of Elasticity*. McGraw-Hill: thick-walled cylinder (Lamé).',
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-plate-hole',
    origin: 'course',
    title: { es: 'Placa con agujero: concentración de tensiones', en: 'Plate with a hole: stress concentration' },
    summary: {
      es: 'Placa de ancho finito con agujero central a tracción; Kt referido a la sección neta según Peterson.',
      en: 'Finite-width plate with a central hole in tension; Kt based on the net section, after Peterson.',
    },
    statement: {
      es: 'Una placa de acero de ancho $W = 100$ mm, espesor $t = 5$ mm y largo 400 mm tiene un agujero central de diámetro $d = 20$ mm. Se tracciona con $F = 10$ kN repartida en los extremos. Calcula la tensión nominal neta y la tensión máxima en el borde del agujero.',
      en: 'A steel plate of width $W = 100$ mm, thickness $t = 5$ mm and length 400 mm has a central hole of diameter $d = 20$ mm. It is pulled with $F = 10$ kN spread over its ends. Find the net nominal stress and the peak stress at the edge of the hole.',
    },
    figure: 'plate-hole',
    figureAlt: {
      es: 'Placa rectangular con agujero central traccionada por F en ambos extremos; se marca el punto de tensión máxima en el borde del agujero sobre la sección neta.',
      en: 'Rectangular plate with a central hole pulled by F at both ends; the peak-stress point at the edge of the hole on the net section is marked.',
    },
    inputs: [
      { sym: 'W', label: { es: 'Ancho', en: 'Width' }, value: '100', unit: 'mm' },
      { sym: 'd', label: { es: 'Diámetro del agujero', en: 'Hole diameter' }, value: '20', unit: 'mm' },
      { sym: 't', label: { es: 'Espesor', en: 'Thickness' }, value: '5', unit: 'mm' },
      { sym: 'F', label: { es: 'Fuerza de tracción', en: 'Tensile force' }, value: '10 000', unit: 'N' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
    ],
    solution: [
      '\\sigma_{net} = \\dfrac{F}{(W - d)\\,t}',
      'K_{t,n} = 3.000 - 3.140\\left(\\tfrac{d}{W}\\right) + 3.667\\left(\\tfrac{d}{W}\\right)^2 - 1.527\\left(\\tfrac{d}{W}\\right)^3',
      '\\sigma_{max} = K_{t,n}\\, \\sigma_{net}',
    ],
    results: [
      { sym: '\\sigma_{gross}', label: { es: 'Tensión lejos del agujero', en: 'Stress far from the hole' }, value: '20.0', unit: 'MPa' },
      { sym: '\\sigma_{net}', label: { es: 'Tensión nominal neta', en: 'Net nominal stress' }, value: '25.0', unit: 'MPa' },
      { sym: 'K_{t,n}', label: { es: 'Factor de concentración (sección neta), $d/W = 0.2$', en: 'Concentration factor (net section), $d/W = 0.2$' }, value: '2.506', unit: '' },
      { sym: '\\sigma_{max}', label: { es: 'Tensión máxima en el borde del agujero', en: 'Peak stress at the edge of the hole' }, value: '62.7', unit: 'MPa' },
    ],
    assumptions: [
      {
        es: 'Placa delgada en tensión plana, agujero centrado, material lineal elástico.',
        en: 'Thin plate in plane stress, centred hole, linear elastic material.',
      },
      {
        es: 'El agujero está lejos de los extremos cargados (aquí 2 W desde el centro del agujero hasta cada extremo), de modo que la tracción llega uniforme.',
        en: 'The hole is far from the loaded ends (here 2 W from the hole centre to each end), so the tension arrives uniform.',
      },
      {
        es: 'La fórmula es un ajuste de curva válido para $0 \\le d/W \\le 1$. La fórmula de Heywood, $K_{t,n} = 2 + (1 - d/W)^3$, da 2.512 (0.2 % de diferencia).',
        en: 'The formula is a curve fit valid for $0 \\le d/W \\le 1$. Heywood’s formula, $K_{t,n} = 2 + (1 - d/W)^3$, gives 2.512 (0.2 % apart).',
      },
    ],
    compare: [
      {
        es: '**Tensión normal en la dirección de la carga** en el borde del agujero, sobre la sección neta (arriba y abajo del agujero). Refina con un control de malla en el agujero.',
        en: '**Normal stress in the load direction** at the edge of the hole, on the net section (above and below the hole). Refine with a mesh control on the hole.',
      },
      {
        es: '**Tensión lejos del agujero** (a unos 1.5 W del centro del agujero): 20 MPa. Es un control rápido de carga y unidades.',
        en: '**Stress far from the hole** (about 1.5 W from the hole centre): 20 MPa. It is a quick check of load and units.',
      },
      {
        es: 'Puedes usar un cuarto de placa con restricciones de simetría; recuerda aplicar entonces la mitad de la fuerza en el extremo.',
        en: 'You can use a quarter plate with symmetry restraints; then remember to apply half the force at the end.',
      },
    ],
    avoid: {
      es: 'Esto es una **concentración**, no una singularidad: el máximo debe converger al refinar. Si sigue subiendo sin estabilizarse, revisa la geometría (¿hay una esquina viva?) antes que la malla.',
      en: 'This is a **concentration**, not a singularity: the maximum must converge as you refine. If it keeps rising without settling, check the geometry (is there a sharp corner?) before the mesh.',
    },
    tolerance: {
      value: '≤ 3 %',
      why: {
        es: 'La referencia es un ajuste de curva sobre una solución de elasticidad (dos ajustes conocidos difieren un 0.2 %), y el borde curvo exige malla fina. Un 3 % cubre ambas cosas sin ocultar un error real, como un $d/W$ equivocado.',
        en: 'The reference is a curve fit to an elasticity solution (two common fits differ by 0.2 %), and the curved edge needs a fine mesh. 3 % covers both without hiding a real error such as a wrong $d/W$.',
      },
    },
    courseModule: 'discretization',
    referenceModule: 'meshing',
    lab: 'plate-hole',
    sources: [
      ownExample,
      {
        text: {
          es: 'Pilkey, W. D. y Pilkey, D. F. *Peterson’s Stress Concentration Factors*, 3.ª ed. Wiley, 2008: Chart 4.1, placa de ancho finito con agujero circular central a tracción (ajuste a partir de Howland), $K_t$ sobre la sección neta.',
          en: 'Pilkey, W. D. and Pilkey, D. F. *Peterson’s Stress Concentration Factors*, 3rd ed. Wiley, 2008: Chart 4.1, finite-width plate with a central circular hole in tension (fit after Howland), $K_t$ based on the net section.',
        },
      },
      {
        text: {
          es: 'Heywood, R. B. *Designing by Photoelasticity*. Chapman & Hall, 1952: fórmula aproximada $K_{t,n} = 2 + (1 - d/W)^3$.',
          en: 'Heywood, R. B. *Designing by Photoelasticity*. Chapman & Hall, 1952: approximate formula $K_{t,n} = 2 + (1 - d/W)^3$.',
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-euler-column',
    origin: 'course',
    title: { es: 'Columna de Euler: carga crítica de pandeo', en: 'Euler column: critical buckling load' },
    summary: {
      es: 'Columna biarticulada de 1 m y 20 mm de diámetro; carga crítica de Euler, válida solo si es esbelta.',
      en: '1 m pinned–pinned column, 20 mm diameter; Euler critical load, valid only because it is slender.',
    },
    statement: {
      es: 'Una barra maciza de acero de diámetro $d = 20$ mm y longitud $L = 1000$ mm está articulada en ambos extremos y recibe una carga axial de compresión. Calcula la carga crítica de Euler y comprueba si la hipótesis elástica es válida (límite de fluencia supuesto $\\sigma_y = 250$ MPa).',
      en: 'A solid steel bar of diameter $d = 20$ mm and length $L = 1000$ mm is pinned at both ends and loaded in axial compression. Find the Euler critical load and check whether the elastic assumption holds (assumed yield strength $\\sigma_y = 250$ MPa).',
    },
    figure: 'euler-column',
    figureAlt: {
      es: 'Columna vertical articulada abajo y con apoyo deslizante arriba, cargada con P en compresión; en línea discontinua el primer modo de pandeo en media onda senoidal.',
      en: 'Vertical column pinned at the bottom and on a sliding support at the top, loaded by P in compression; the first buckling mode, a half sine wave, dashed.',
    },
    inputs: [
      { sym: 'd', label: { es: 'Diámetro', en: 'Diameter' }, value: '20', unit: 'mm' },
      { sym: 'L', label: { es: 'Longitud', en: 'Length' }, value: '1000', unit: 'mm' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '200 000', unit: 'MPa' },
      { sym: 'K', label: { es: 'Factor de longitud efectiva (articulada–articulada)', en: 'Effective-length factor (pinned–pinned)' }, value: '1.0', unit: '' },
      { sym: '\\sigma_y', label: { es: 'Fluencia supuesta (solo para validez)', en: 'Assumed yield (validity check only)' }, value: '250', unit: 'MPa' },
    ],
    solution: [
      'P_{cr} = \\dfrac{\\pi^2 E I}{(K L)^2}, \\qquad I = \\dfrac{\\pi d^4}{64}',
      '\\lambda = \\dfrac{K L}{r}, \\quad r = \\sqrt{I/A}, \\qquad \\lambda_{lim} = \\pi \\sqrt{E/\\sigma_y}',
    ],
    results: [
      { sym: 'I', label: { es: 'Momento de inercia', en: 'Second moment of area' }, value: '7 854', unit: 'mm⁴' },
      { sym: 'P_{cr}', label: { es: 'Carga crítica de Euler', en: 'Euler critical load' }, value: '15 503', unit: 'N' },
      { sym: '\\lambda', label: { es: 'Esbeltez', en: 'Slenderness' }, value: '200', unit: '' },
      { sym: '\\lambda_{lim}', label: { es: 'Esbeltez límite con $\\sigma_y = 250$ MPa', en: 'Limit slenderness with $\\sigma_y = 250$ MPa' }, value: '88.9', unit: '' },
      { sym: '\\sigma_{cr}', label: { es: 'Tensión crítica', en: 'Critical stress' }, value: '49.3', unit: 'MPa' },
      { sym: 'BLF', label: { es: 'Factor de carga de pandeo con 1 000 N aplicados', en: 'Buckling load factor with 1 000 N applied' }, value: '15.50', unit: '' },
    ],
    assumptions: [
      {
        es: 'Columna perfectamente recta, carga centrada, material lineal elástico y articulaciones ideales.',
        en: 'Perfectly straight column, centred load, linear elastic material and ideal pins.',
      },
      {
        es: 'Válida solo si $\\lambda > \\lambda_{lim}$ (aquí 200 > 88.9) y $\\sigma_{cr} < \\sigma_y$. Para columnas cortas Euler sobrestima la carga.',
        en: 'Valid only if $\\lambda > \\lambda_{lim}$ (here 200 > 88.9) and $\\sigma_{cr} < \\sigma_y$. For short columns Euler overestimates the load.',
      },
      {
        es: 'Euler es un límite superior: las columnas reales, con imperfecciones, fallan antes. Acordar con Euler es verificación, no validación.',
        en: 'Euler is an upper bound: real columns, with imperfections, fail earlier. Agreeing with Euler is verification, not validation.',
      },
    ],
    compare: [
      {
        es: 'En un **estudio de pandeo** (disponible según licencia, normalmente desde Simulation Professional), aplica 1 000 N de compresión y compara el **factor de carga del modo 1**: 15.50. Multiplicado por la carga aplicada da $P_{cr}$.',
        en: 'In a **buckling study** (available depending on licence, usually from Simulation Professional upward), apply 1 000 N of compression and compare the **load factor of mode 1**: 15.50. Times the applied load it gives $P_{cr}$.',
      },
      {
        es: 'La **forma del modo 1** debe ser media onda senoidal. Representa las articulaciones con restricciones que dejen girar los extremos; con elementos viga es lo más limpio.',
        en: 'The **shape of mode 1** must be a half sine wave. Represent the pins with restraints that let the ends rotate; beam elements are the cleanest way.',
      },
    ],
    avoid: {
      es: 'No compares tensiones ni desplazamientos de un estudio de pandeo: las formas modales están normalizadas y su amplitud es arbitraria.',
      en: 'Don’t compare stresses or displacements from a buckling study: mode shapes are normalised and their amplitude is arbitrary.',
    },
    tolerance: {
      value: '≤ 2 %',
      why: {
        es: 'El primer modo converge rápido; la diferencia restante viene de cómo se representan las articulaciones en un modelo 3D. Ojo: si apoyas con sujeciones fijas, el factor se multiplica (con $K = 0.5$ sería 4 veces mayor).',
        en: 'The first mode converges quickly; the remaining difference comes from how the pins are represented in a 3D model. Beware: fixed restraints multiply the factor (with $K = 0.5$ it would be 4 times higher).',
      },
    },
    courseModule: 'idealization',
    referenceModule: 'buckling',
    lab: 'euler-buckling',
    sources: [
      ownExample,
      {
        text: {
          es: 'Timoshenko, S. P. y Gere, J. M. *Theory of Elastic Stability*. McGraw-Hill: pandeo de Euler.',
          en: 'Timoshenko, S. P. and Gere, J. M. *Theory of Elastic Stability*. McGraw-Hill: Euler buckling.',
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-conduction-1d',
    origin: 'course',
    title: { es: 'Conducción 1D estacionaria', en: '1D steady conduction' },
    summary: {
      es: 'Barra aislada lateralmente con 100 °C y 20 °C en los extremos; perfil lineal y flujo de Fourier.',
      en: 'Laterally insulated bar at 100 °C and 20 °C at the ends; linear profile and Fourier heat flux.',
    },
    statement: {
      es: 'Una barra de acero de $10 \\times 10$ mm de sección y $L = 100$ mm de largo tiene la cara izquierda a $T_1 = 100$ °C y la derecha a $T_2 = 20$ °C. Las caras laterales están aisladas. Calcula el perfil de temperatura, el flujo de calor y la potencia transmitida.',
      en: 'A steel bar with a $10 \\times 10$ mm section and length $L = 100$ mm has its left face at $T_1 = 100$ °C and its right face at $T_2 = 20$ °C. The side faces are insulated. Find the temperature profile, the heat flux and the heat power transmitted.',
    },
    figure: 'conduction-1d',
    figureAlt: {
      es: 'Barra con temperatura T1 a la izquierda y T2 a la derecha, laterales aislados y un gráfico de temperatura lineal a lo largo de x.',
      en: 'Bar with temperature T1 on the left and T2 on the right, insulated sides, and a linear temperature plot along x.',
    },
    inputs: [
      { sym: 'L', label: { es: 'Longitud', en: 'Length' }, value: '100', unit: 'mm' },
      { sym: 'A', label: { es: 'Área', en: 'Area' }, value: '100', unit: 'mm²' },
      { sym: 'k', label: { es: 'Conductividad', en: 'Conductivity' }, value: '50', unit: 'W/(m·K)' },
      { sym: 'T_1', label: { es: 'Temperatura izquierda', en: 'Left temperature' }, value: '100', unit: '°C' },
      { sym: 'T_2', label: { es: 'Temperatura derecha', en: 'Right temperature' }, value: '20', unit: '°C' },
    ],
    solution: [
      'T(x) = T_1 - (T_1 - T_2)\\,\\dfrac{x}{L}',
      "q'' = k\\,\\dfrac{T_1 - T_2}{L}, \\qquad Q = q''\\,A",
    ],
    results: [
      { sym: 'T(50\\ \\text{mm})', label: { es: 'Temperatura a media longitud', en: 'Temperature at mid-length' }, value: '60.0', unit: '°C' },
      { sym: "q''", label: { es: 'Flujo de calor', en: 'Heat flux' }, value: '40 000', unit: 'W/m²' },
      { sym: 'Q', label: { es: 'Potencia transmitida', en: 'Heat power transmitted' }, value: '4.00', unit: 'W' },
    ],
    assumptions: [
      { es: 'Régimen estacionario, sin generación interna de calor.', en: 'Steady state, no internal heat generation.' },
      { es: 'Conductividad constante (independiente de la temperatura).', en: 'Constant conductivity (independent of temperature).' },
      {
        es: 'Caras laterales adiabáticas: sin convección ni radiación. Cuidado con las unidades: $k$ en W/(m·K) con longitudes en m.',
        en: 'Adiabatic side faces: no convection or radiation. Mind the units: $k$ in W/(m·K) with lengths in m.',
      },
    ],
    compare: [
      {
        es: 'En un **estudio térmico** (disponible según licencia, normalmente desde Simulation Professional), impón las temperaturas en las caras extremas y no apliques nada en las laterales.',
        en: 'In a **thermal study** (available depending on licence, usually from Simulation Professional upward), prescribe the temperatures on the end faces and apply nothing on the side faces.',
      },
      {
        es: '**Temperatura** a media longitud (60 °C) y en cualquier otra sección: debe ser lineal.',
        en: '**Temperature** at mid-length (60 °C) and at any other section: it must be linear.',
      },
      {
        es: '**Flujo de calor** en dirección axial en cualquier punto interior: 40 000 W/m², uniforme.',
        en: 'Axial **heat flux** at any interior point: 40 000 W/m², uniform.',
      },
    ],
    tolerance: {
      value: '≤ 0.5 %',
      why: {
        es: 'La solución exacta es lineal y hasta los elementos lineales la representan exactamente. Una diferencia apreciable indica un error de datos: unidades de $k$, temperaturas o una convección añadida sin querer.',
        en: 'The exact solution is linear, and even linear elements represent it exactly. A noticeable difference indicates an input error: units of $k$, the temperatures, or a convection added by accident.',
      },
    },
    courseModule: 'bar-1d',
    referenceModule: 'thermal',
    lab: 'thermal-1d',
    sources: [
      ownExample,
      {
        text: {
          es: 'Incropera, F. P. et al. *Fundamentals of Heat and Mass Transfer*. Wiley: pared plana, ley de Fourier.',
          en: 'Incropera, F. P. et al. *Fundamentals of Heat and Mass Transfer*. Wiley: plane wall, Fourier’s law.',
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'ref-mass-spring',
    origin: 'course',
    title: { es: 'Masa–resorte: frecuencia natural', en: 'Mass–spring: natural frequency' },
    summary: {
      es: 'Una masa de 2 kg sobre el voladizo del curso como resorte; frecuencia de 1 GDL, corrección de Rayleigh y modos del voladizo.',
      en: 'A 2 kg mass on the course cantilever used as a spring; single-DOF frequency, Rayleigh correction and the cantilever’s modes.',
    },
    statement: {
      es: 'El voladizo de la práctica modelo (200 × 20 × 10 mm, acero, $\\rho = 7850$ kg/m³) actúa como resorte de rigidez $k = 3EI/L^3$ para una masa $m = 2$ kg fijada en su extremo. (a) Calcula la frecuencia natural despreciando la masa de la viga. (b) Corrígela con la masa efectiva de Rayleigh. (c) Calcula las dos primeras frecuencias del voladizo **sin** masa añadida.',
      en: 'The model-practice cantilever (200 × 20 × 10 mm, steel, $\\rho = 7850$ kg/m³) acts as a spring of stiffness $k = 3EI/L^3$ for a mass $m = 2$ kg attached at its tip. (a) Find the natural frequency neglecting the beam’s mass. (b) Correct it with Rayleigh’s effective mass. (c) Find the first two frequencies of the cantilever **without** the added mass.',
    },
    figure: 'mass-spring',
    figureAlt: {
      es: 'A la izquierda, una masa m sobre un resorte k anclado al suelo; a la derecha, el voladizo con una masa en el extremo, que equivale al mismo sistema.',
      en: 'On the left, a mass m on a spring k anchored to the ground; on the right, the cantilever with a mass at the tip, equivalent to the same system.',
    },
    inputs: [
      { sym: 'k', label: { es: 'Rigidez del voladizo, $3EI/L^3$', en: 'Cantilever stiffness, $3EI/L^3$' }, value: '125', unit: 'N/mm' },
      { sym: 'm', label: { es: 'Masa en el extremo', en: 'Tip mass' }, value: '2', unit: 'kg' },
      { sym: '\\rho', label: { es: 'Densidad del acero', en: 'Steel density' }, value: '7 850', unit: 'kg/m³' },
      { sym: 'm_b', label: { es: 'Masa de la viga', en: 'Beam mass' }, value: '0.314', unit: 'kg' },
    ],
    solution: [
      'f_n = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}',
      'm_{ef} = m + \\tfrac{33}{140}\\, m_b',
      'f_1 = \\dfrac{(\\beta_1 L)^2}{2\\pi}\\sqrt{\\dfrac{E I}{\\rho A L^4}}, \\qquad \\beta_1 L = 1.8751',
    ],
    results: [
      { sym: '\\omega_n', label: { es: '(a) Frecuencia angular, 1 GDL', en: '(a) Angular frequency, single DOF' }, value: '250', unit: 'rad/s' },
      { sym: 'f_n', label: { es: '(a) Frecuencia natural, 1 GDL', en: '(a) Natural frequency, single DOF' }, value: '39.79', unit: 'Hz' },
      { sym: 'f_{Rayleigh}', label: { es: '(b) Con masa efectiva de Rayleigh ($m_{ef}$ = 2.074 kg)', en: '(b) With Rayleigh effective mass ($m_{ef}$ = 2.074 kg)' }, value: '39.07', unit: 'Hz' },
      { sym: 'f_1', label: { es: '(c) Voladizo solo, modo 1 (flexión en la dirección de 10 mm)', en: '(c) Bare cantilever, mode 1 (bending along the 10 mm direction)' }, value: '203.8', unit: 'Hz' },
      { sym: 'f_2', label: { es: '(c) Voladizo solo, modo 2 (flexión en la dirección de 20 mm)', en: '(c) Bare cantilever, mode 2 (bending along the 20 mm direction)' }, value: '407.7', unit: 'Hz' },
    ],
    assumptions: [
      {
        es: '(a) trata la viga como un resorte sin masa; (b) añade la fracción 33/140 de su masa, que es la aproximación de Rayleigh con la deformada estática. Unidades coherentes: $k$ = 125 N/mm = 125 000 N/m con $m$ en kg.',
        en: '(a) treats the beam as a massless spring; (b) adds the 33/140 fraction of its mass, Rayleigh’s approximation with the static deflected shape. Consistent units: $k$ = 125 N/mm = 125 000 N/m with $m$ in kg.',
      },
      {
        es: '(c) es la solución exacta de Euler–Bernoulli. Rayleigh aplicado a la viga sola daría 206.8 Hz, 1.5 % por encima: un error de aproximación, no de malla.',
        en: '(c) is the exact Euler–Bernoulli solution. Rayleigh applied to the bare beam would give 206.8 Hz, 1.5 % high: an approximation error, not a mesh error.',
      },
      {
        es: 'Las frecuencias no dependen de la carga: solo de rigidez, masa y sujeciones.',
        en: 'Frequencies do not depend on the load: only on stiffness, mass and restraints.',
      },
    ],
    compare: [
      {
        es: 'En un **estudio de frecuencia** (disponible según licencia, normalmente desde Simulation Professional) del voladizo solo, con la densidad definida (7 850 kg/m³): **modo 1 ≈ 203.8 Hz** y **modo 2 ≈ 407.7 Hz**. La razón 2 aparece porque la frecuencia es proporcional a la dimensión en la dirección de flexión.',
        en: 'In a **frequency study** (available depending on licence, usually from Simulation Professional upward) of the bare cantilever, with the density defined (7 850 kg/m³): **mode 1 ≈ 203.8 Hz** and **mode 2 ≈ 407.7 Hz**. The ratio of 2 appears because frequency is proportional to the dimension in the bending direction.',
      },
      {
        es: 'Comprueba la **forma** de cada modo: flexión en el plano esperado, extremo fijo quieto.',
        en: 'Check the **shape** of each mode: bending in the expected plane, fixed end still.',
      },
      {
        es: 'Los casos (a) y (b) se verifican a mano. Si tu licencia ofrece una forma de añadir una masa concentrada en el extremo, puedes contrastar (b); si no, déjalo como cálculo manual.',
        en: 'Cases (a) and (b) are checked by hand. If your licence offers a way to add a lumped mass at the tip, you can check (b); if not, keep it as a hand calculation.',
      },
    ],
    avoid: {
      es: 'No interpretes los desplazamientos ni las tensiones de un estudio de frecuencia: las formas modales están normalizadas. Y no olvides la densidad: sin ella no hay masa.',
      en: 'Don’t interpret displacements or stresses from a frequency study: mode shapes are normalised. And don’t forget the density: without it there is no mass.',
    },
    tolerance: {
      value: '≤ 2 %',
      why: {
        es: 'Euler–Bernoulli desprecia el cortante y la inercia rotacional, pequeños con $L/h = 20$; el sólido 3D y el empotramiento añaden diferencias menores. Más del 2 % suele indicar densidad o módulo mal ingresados.',
        en: 'Euler–Bernoulli neglects shear and rotary inertia, small at $L/h = 20$; the 3D solid and the clamp add minor differences. More than 2 % usually means a wrong density or modulus.',
      },
    },
    courseModule: 'assembly',
    referenceModule: 'dynamics',
    lab: 'spring-system',
    sources: [
      ownExample,
      {
        text: {
          es: 'Blevins, R. D. *Formulas for Natural Frequency and Mode Shape*. Van Nostrand Reinhold: viga en voladizo, $\\beta_1 L = 1.87510$.',
          en: 'Blevins, R. D. *Formulas for Natural Frequency and Mode Shape*. Van Nostrand Reinhold: cantilever beam, $\\beta_1 L = 1.87510$.',
        },
      },
      {
        text: {
          es: 'Rao, S. S. *Mechanical Vibrations*. Pearson: método de Rayleigh y masa efectiva de un resorte con masa.',
          en: 'Rao, S. S. *Mechanical Vibrations*. Pearson: Rayleigh’s method and the effective mass of a spring with mass.',
        },
      },
    ],
  },
]
