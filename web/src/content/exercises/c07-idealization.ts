import type { Exercise } from '../types'

/** Exercises for course module 7 (`idealization`). Ids are global — prefix them `c7-`. */
export const idealizationExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c7-shear-slenderness',
    moduleId: 'idealization',
    lessonId: 'element-choice',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 15,
    title: { es: '¿Viga o sólido? Una ménsula corta', en: 'Beam or solid? A short bracket' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una ménsula maciza de acero, de sección rectangular, sobresale 60 mm de una placa base y soporta 5 kN en su extremo. Antes de modelarla, decide si la teoría de vigas de Euler–Bernoulli es una idealización aceptable para la flecha y para la tensión.',
          en: 'A solid rectangular steel bracket sticks out 60 mm from a base plate and carries 5 kN at its tip. Before modelling it, decide whether Euler–Bernoulli beam theory is an acceptable idealization for the deflection and for the stress.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '60\\,\\text{mm}', desc: { es: 'Voladizo', en: 'Overhang' } },
      { sym: 'b \\times h', value: '30 \\times 20\\,\\text{mm}', desc: { es: 'Sección (h en la dirección de la carga)', en: 'Section (h along the load)' } },
      { sym: 'F', value: '5000\\,\\text{N}', desc: { es: 'Carga en la punta', en: 'Tip load' } },
      { sym: 'E,\\ \\nu', value: '200\\,000\\,\\text{MPa},\\ 0.3', desc: { es: 'Acero', en: 'Steel' } },
    ],
    find: {
      es: 'La flecha de flexión, la de cortante, su cociente, la tensión nominal y una recomendación de idealización.',
      en: 'The bending deflection, the shear deflection, their ratio, the nominal stress and an idealization recommendation.',
    },
    steps: [
      {
        title: { es: 'Propiedades de la sección', en: 'Section properties' },
        text: {
          es: 'Momento de inercia, área y módulo de corte.',
          en: 'Second moment of area, area and shear modulus.',
        },
        tex: 'I = \\frac{30 \\times 20^3}{12} = 20\\,000\\ \\mathrm{mm^4}, \\quad A = 600\\ \\mathrm{mm^2}, \\quad G = \\frac{200\\,000}{2(1.3)} = 76\\,923\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Flecha de flexión', en: 'Bending deflection' },
        text: { es: 'Euler–Bernoulli:', en: 'Euler–Bernoulli:' },
        tex: '\\delta_b = \\frac{5000 \\times 60^3}{3 \\times 200\\,000 \\times 20\\,000} = 0.0900\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Flecha de cortante', en: 'Shear deflection' },
        text: { es: 'Con $\\kappa = 5/6$:', en: 'With $\\kappa = 5/6$:' },
        tex: '\\delta_s = \\frac{5000 \\times 60}{(5/6)\\times 76\\,923 \\times 600} = 0.0078\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Cociente y comprobación con la fórmula rápida', en: 'Ratio and check with the quick formula' },
        text: {
          es: 'El cortante añade casi un 9 % a la flecha. La fórmula de la lección da lo mismo: $0.78(h/L)^2 = 0.78 \\times (1/3)^2 = 0.087$.',
          en: 'Shear adds almost 9 % to the deflection. The lesson’s formula agrees: $0.78(h/L)^2 = 0.78 \\times (1/3)^2 = 0.087$.',
        },
        tex: '\\frac{\\delta_s}{\\delta_b} = \\frac{0.0078}{0.0900} = 8.7\\,\\%',
      },
      {
        title: { es: 'Tensión nominal', en: 'Nominal stress' },
        text: {
          es: 'En la raíz, $M = FL = 300\\,000$ N·mm. Es una tensión **nominal**: la esquina entre ménsula y placa base tendrá una concentración que la viga no ve.',
          en: 'At the root, $M = FL = 300,000$ N·mm. This is a **nominal** stress: the corner between bracket and base plate will have a concentration the beam cannot see.',
        },
        tex: '\\sigma = \\frac{M\\,(h/2)}{I} = \\frac{300\\,000 \\times 10}{20\\,000} = 150\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Recomendación', en: 'Recommendation' },
        text: {
          es: 'Con $L/h = 3$ la pieza no es esbelta. Euler–Bernoulli subestima la flecha en ~9 % y no dice nada sobre el pico en el acuerdo con la placa base. Para la flecha, Timoshenko ($\\delta \\approx 0.098$ mm) es razonable; para la tensión en la raíz, un **modelo sólido** con el radio real del acuerdo. Úsalo y compara su flecha con 0.098 mm como verificación.',
          en: 'With $L/h = 3$ the part is not slender. Euler–Bernoulli underestimates the deflection by ~9 % and says nothing about the peak at the fillet with the base plate. For deflection, Timoshenko ($\\delta \\approx 0.098$ mm) is reasonable; for the stress at the root, a **solid model** with the real fillet radius. Use it, and compare its deflection with 0.098 mm as a check.',
        },
      },
    ],
    answer: {
      es: '$\\delta_b = 0.090$ mm, $\\delta_s = 0.0078$ mm (8.7 %), $\\sigma_{\\text{nom}} = 150$ MPa. Pieza corta: modelo sólido para la tensión; Timoshenko como referencia de flecha (≈ 0.098 mm).',
      en: '$\\delta_b = 0.090$ mm, $\\delta_s = 0.0078$ mm (8.7 %), $\\sigma_{\\text{nom}} = 150$ MPa. Short part: solid model for the stress; Timoshenko as the deflection reference (≈ 0.098 mm).',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c7-quarter-plate',
    moduleId: 'idealization',
    lessonId: 'symmetry-simplification',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Cuarto de modelo de una platina con agujero', en: 'Quarter model of a flat bar with a hole' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una platina de unión con un agujero central se tracciona con una fuerza total de 18 kN. Quieres modelar solo un cuarto usando los dos planos de simetría. Determina qué carga aplicar, qué condiciones poner en los cortes y qué reacción esperar, y prepara la referencia a mano para verificar.',
          en: 'A connecting flat bar with a central hole is pulled with a total force of 18 kN. You want to model just one quarter using both symmetry planes. Determine which load to apply, which conditions to put on the cuts and which reaction to expect, and prepare the hand reference to verify.',
        },
      },
      {
        kind: 'figure',
        diagram: 'c7-symmetry',
        caption: { es: 'Esquema de la idealización por simetría.', en: 'Sketch of the symmetry idealization.' },
      },
    ],
    given: [
      { sym: 'W', value: '120\\,\\text{mm}', desc: { es: 'Ancho de la platina', en: 'Bar width' } },
      { sym: 'd', value: '30\\,\\text{mm}', desc: { es: 'Diámetro del agujero', en: 'Hole diameter' } },
      { sym: 't', value: '6\\,\\text{mm}', desc: { es: 'Espesor', en: 'Thickness' } },
      { sym: 'F', value: '18\\,000\\,\\text{N}', desc: { es: 'Fuerza total de tracción', en: 'Total tensile force' } },
    ],
    find: {
      es: 'La fuerza (o presión) en el cuarto de modelo, las condiciones de contorno, la reacción esperada y la tensión nominal en la sección neta.',
      en: 'The force (or pressure) on the quarter model, the boundary conditions, the expected reaction and the nominal net-section stress.',
    },
    steps: [
      {
        title: { es: 'Comprueba que la simetría es válida', en: 'Check that symmetry is valid' },
        text: {
          es: 'Geometría simétrica respecto a los dos ejes, acero homogéneo, tracción centrada en ambos extremos. Las cuatro simetrías se cumplen. (Si la platina estuviera tomada por un perno excéntrico, no.)',
          en: 'Geometry symmetric about both axes, homogeneous steel, centred tension at both ends. All four symmetries hold. (If the bar were held by an off-centre bolt, they would not.)',
        },
      },
      {
        title: { es: 'Referencia a mano', en: 'Hand reference' },
        text: {
          es: 'Tensión nominal lejos del agujero (sección bruta) y en la sección neta:',
          en: 'Nominal stress far from the hole (gross section) and on the net section:',
        },
        tex: '\\sigma_{\\text{gross}} = \\frac{18\\,000}{120 \\times 6} = 25.0\\ \\mathrm{MPa}, \\qquad \\sigma_{\\text{net}} = \\frac{18\\,000}{(120-30)\\times 6} = 33.3\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Carga del cuarto', en: 'The quarter’s load' },
        text: {
          es: 'El corte longitudinal parte el extremo cargado en dos mitades de 60 mm: el cuarto lleva $F/2 = 9000$ N. Alternativa equivalente: aplicar en su extremo una presión de tracción de 25 MPa sobre $60 \\times 6 = 360$ mm², que da los mismos 9000 N.',
          en: 'The longitudinal cut splits the loaded end into two 60 mm halves: the quarter carries $F/2 = 9000$ N. Equivalent alternative: apply a 25 MPa tensile pressure on its end, over $60 \\times 6 = 360$ mm², which gives the same 9000 N.',
        },
      },
      {
        title: { es: 'Condiciones de contorno', en: 'Boundary conditions' },
        text: {
          es: 'Cara del corte transversal (perpendicular a la carga): simetría, desplazamiento en la dirección de la carga nulo. Cara del corte longitudinal: simetría, desplazamiento transversal nulo. Ninguna otra sujeción es necesaria en el plano; en 3D, bloquea además el movimiento en el espesor en un punto (o usa simetría también en el plano medio del espesor).',
          en: 'Transverse cut face (perpendicular to the load): symmetry, zero displacement along the load. Longitudinal cut face: symmetry, zero transverse displacement. No other in-plane fixture is needed; in 3D, also stop through-thickness motion at one point (or use symmetry on the mid-thickness plane too).',
        },
      },
      {
        title: { es: 'Verificación esperada', en: 'Expected verification' },
        text: {
          es: 'La reacción en la cara de simetría transversal debe sumar 9000 N, y la tensión media en la sección neta del cuarto debe ser $9000/(45 \\times 6) = 33.3$ MPa, igual que en el modelo completo. El pico en el borde del agujero será mayor (concentración finita, porque el agujero tiene radio real).',
          en: 'The reaction on the transverse symmetry face must add up to 9000 N, and the average stress on the quarter’s net section must be $9000/(45 \\times 6) = 33.3$ MPa, the same as the full model. The peak at the hole edge will be higher (a finite concentration, because the hole has a real radius).',
        },
      },
    ],
    answer: {
      es: 'Cuarto con $F/2 = 9000$ N (o 25 MPa en su extremo), simetría en los dos cortes, reacción esperada 9000 N, $\\sigma_{\\text{net}} = 33.3$ MPa.',
      en: 'Quarter with $F/2 = 9000$ N (or 25 MPa on its end), symmetry on both cuts, expected reaction 9000 N, $\\sigma_{\\text{net}} = 33.3$ MPa.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c7-choose-idealization',
    moduleId: 'idealization',
    lessonId: 'element-choice',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 15,
    title: { es: 'Elige y justifica la idealización', en: 'Choose and justify the idealization' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada componente, elige barra, viga, lámina o sólido y justifícalo en una frase que mencione la geometría y la pregunta. Indica también un resultado que tu idealización **no** podrá darte.',
          en: 'For each component, choose bar, beam, shell or solid and justify it in one sentence that mentions the geometry and the question. Also state one result your idealization will **not** be able to give.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Cercha de un invernadero con ángulos de 40 × 40 × 4 mm empernados en placas; pregunta: fuerzas en los miembros por viento.',
            en: 'A greenhouse truss of 40 × 40 × 4 mm angles bolted to gusset plates; question: member forces under wind.',
          },
          {
            es: 'Pared de una tolva de plancha de 4 mm y 1.2 m de lado; pregunta: flecha bajo la presión del grano.',
            en: 'The wall of a hopper in 4 mm sheet, 1.2 m across; question: deflection under grain pressure.',
          },
          {
            es: 'Soporte de rodamiento de hierro fundido (chumacera), pieza maciza; pregunta: tensión en la base de los pernos.',
            en: 'A cast-iron bearing housing (pillow block), a chunky part; question: stress at the bolt bosses.',
          },
          {
            es: 'Viga de 6 m de un entrepiso, perfil I de 200 mm de canto; pregunta: flecha y reacciones.',
            en: 'A 6 m mezzanine beam, I-section 200 mm deep; question: deflection and reactions.',
          },
        ],
      },
    ],
    find: {
      es: 'La idealización de cada componente, su justificación y un resultado que no podrá dar.',
      en: 'The idealization for each component, its justification, and one result it cannot give.',
    },
    hints: [
      {
        es: 'Calcula una relación de aspecto para cada pieza: $L/h$ para miembros, $t/L$ para paredes.',
        en: 'Compute an aspect ratio for each part: $L/h$ for members, $t/L$ for walls.',
      },
      {
        es: 'En la cercha, pregúntate si las uniones transmiten momento. Con placas y varios pernos, algo sí; ¿cambia eso las fuerzas axiales de forma importante si los miembros son esbeltos?',
        en: 'For the truss, ask whether the joints carry moment. With gussets and several bolts, somewhat; does that change the axial forces much if the members are slender?',
      },
      {
        es: 'La tolva tiene $t/L = 4/1200 \\approx 0.003$. La chumacera tiene sus tres dimensiones comparables y la pregunta es local.',
        en: 'The hopper has $t/L = 4/1200 \\approx 0.003$. The housing has all three dimensions comparable and the question is local.',
      },
    ],
    answer: {
      es: '(1) Barra (o viga si quieres los pequeños momentos de nudo): fuerzas axiales; no da tensiones en pernos ni placas. (2) Lámina ($t/L \\approx 0.003$): flecha y tensión de membrana/flexión; no da detalle de soldaduras. (3) Sólido: pieza maciza y pregunta local; costo mayor. (4) Viga ($L/h = 30$): flecha y reacciones; no da pandeo local del alma ni tensiones en las conexiones.',
      en: '(1) Bar (or beam if you want the small joint moments): axial forces; gives no stresses in bolts or gussets. (2) Shell ($t/L \\approx 0.003$): deflection and membrane/bending stress; no weld detail. (3) Solid: chunky part and a local question; higher cost. (4) Beam ($L/h = 30$): deflection and reactions; no local web buckling and no connection stresses.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c7-plane-stress-strain',
    moduleId: 'idealization',
    lessonId: 'plane-models',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 12,
    title: { es: 'Tensión plana o deformación plana', en: 'Plane stress or plane strain' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'En un punto de un componente de aluminio, el análisis 2D da $\\sigma_x = 80$ MPa y $\\sigma_y = -20$ MPa, sin cortante. (a) Si el componente es una placa de 3 mm cargada en su plano, ¿cuánto vale $\\varepsilon_z$? (b) Si es la sección central de un perfil extruido de 3 m con extremos impedidos de alargarse, ¿cuánto vale $\\sigma_z$? (c) Clasifica: muro de un canal de riego de 200 m; cartela de 8 mm; eje de 40 mm.',
          en: 'At a point of an aluminium component, the 2D analysis gives $\\sigma_x = 80$ MPa and $\\sigma_y = -20$ MPa, no shear. (a) If the component is a 3 mm plate loaded in its plane, what is $\\varepsilon_z$? (b) If it is the middle section of a 3 m extrusion whose ends are prevented from stretching, what is $\\sigma_z$? (c) Classify: wall of a 200 m irrigation channel; 8 mm gusset plate; 40 mm shaft.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '70\\,000\\,\\text{MPa}', desc: { es: 'Aluminio', en: 'Aluminium' } },
      { sym: '\\nu', value: '0.33', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' } },
    ],
    find: {
      es: '$\\varepsilon_z$ en tensión plana, $\\sigma_z$ en deformación plana y la clasificación de los tres casos.',
      en: '$\\varepsilon_z$ in plane stress, $\\sigma_z$ in plane strain and the classification of the three cases.',
    },
    hints: [
      { es: 'Tensión plana: $\\varepsilon_z = -\\nu(\\sigma_x+\\sigma_y)/E$. Cuida el signo de $\\sigma_y$.', en: 'Plane stress: $\\varepsilon_z = -\\nu(\\sigma_x+\\sigma_y)/E$. Watch the sign of $\\sigma_y$.' },
      { es: 'Deformación plana: $\\sigma_z = \\nu(\\sigma_x+\\sigma_y)$.', en: 'Plane strain: $\\sigma_z = \\nu(\\sigma_x+\\sigma_y)$.' },
      {
        es: 'Para clasificar, pregúntate si la dimensión en $z$ es pequeña con caras libres, grande y uniforme, o ninguna de las dos. Un eje cargado a flexión y torsión no es un problema plano.',
        en: 'To classify, ask whether the $z$ dimension is small with free faces, long and uniform, or neither. A shaft in bending and torsion is not a plane problem.',
      },
    ],
    answer: {
      es: '(a) $\\varepsilon_z = -0.33 \\times 60/70\\,000 = -2.83\\times10^{-4}$. (b) $\\sigma_z = 0.33 \\times 60 = 19.8$ MPa. (c) Muro del canal: deformación plana; cartela: tensión plana; eje: ninguno, modelo 3D (o viga).',
      en: '(a) $\\varepsilon_z = -0.33 \\times 60/70,000 = -2.83\\times10^{-4}$. (b) $\\sigma_z = 0.33 \\times 60 = 19.8$ MPa. (c) Channel wall: plane strain; gusset: plane stress; shaft: neither, 3D model (or beam).',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c7-shell-dof-count',
    moduleId: 'idealization',
    lessonId: 'thin-walls-shells',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 12,
    title: { es: 'Costo de una lámina frente a un sólido', en: 'Cost of a shell versus a solid' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una bandeja plana de acero inoxidable de 400 × 300 mm y 2 mm de espesor. Estima el número de grados de libertad (a) con láminas cuadráticas de 5 mm y (b) con sólidos cuadráticos de 1 mm (dos capas en el espesor). Usa una rejilla regular como aproximación y da el cociente.',
          en: 'A flat stainless steel tray, 400 × 300 mm and 2 mm thick. Estimate the number of degrees of freedom (a) with 5 mm quadratic shells and (b) with 1 mm quadratic solids (two layers through the thickness). Use a regular grid as an approximation and give the ratio.',
        },
      },
    ],
    find: {
      es: 'GDL aproximados de cada modelo y su cociente.',
      en: 'Approximate DOF of each model and their ratio.',
    },
    hints: [
      {
        es: 'Con elementos cuadráticos, una rejilla de $n_x \\times n_y$ elementos tiene $(2n_x+1)(2n_y+1)$ nodos.',
        en: 'With quadratic elements, an $n_x \\times n_y$ element grid has $(2n_x+1)(2n_y+1)$ nodes.',
      },
      { es: 'Nodo de lámina: 6 GDL. Nodo de sólido: 3 GDL.', en: 'Shell node: 6 DOF. Solid node: 3 DOF.' },
      { es: 'Sólido: $(2 \\cdot 400+1)(2 \\cdot 300+1)(2 \\cdot 2+1)$ nodos.', en: 'Solid: $(2 \\cdot 400+1)(2 \\cdot 300+1)(2 \\cdot 2+1)$ nodes.' },
    ],
    answer: {
      es: '(a) $161 \\times 121 = 19\\,481$ nodos → ≈ 117 000 GDL. (b) $801 \\times 601 \\times 5 = 2\\,407\\,005$ nodos → ≈ 7.2 millones de GDL. Cociente ≈ 60.',
      en: '(a) $161 \\times 121 = 19,481$ nodes → ≈ 117,000 DOF. (b) $801 \\times 601 \\times 5 = 2,407,005$ nodes → ≈ 7.2 million DOF. Ratio ≈ 60.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c7-wide-plate',
    moduleId: 'idealization',
    lessonId: 'thin-walls-shells',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Placa ancha: viga o lámina', en: 'Wide plate: beam or shell' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una placa de aluminio en voladizo, empotrada a lo largo de un borde de 300 mm, sobresale 150 mm y lleva 50 N repartidos en el borde libre. Calcula la flecha como viga y como placa con contracción lateral impedida. ¿A cuál de los dos límites esperas que se acerque un modelo de lámina, y por qué?',
          en: 'An aluminium cantilever plate, clamped along a 300 mm edge, sticks out 150 mm and carries 50 N spread along its free edge. Calculate the deflection as a beam and as a plate with lateral contraction prevented. Which of the two bounds do you expect a shell model to approach, and why?',
        },
      },
    ],
    given: [
      { sym: 'L', value: '150\\,\\text{mm}', desc: { es: 'Voladizo', en: 'Overhang' } },
      { sym: 'b', value: '300\\,\\text{mm}', desc: { es: 'Ancho (borde empotrado)', en: 'Width (clamped edge)' } },
      { sym: 't', value: '3\\,\\text{mm}', desc: { es: 'Espesor', en: 'Thickness' } },
      { sym: 'F', value: '50\\,\\text{N}', desc: { es: 'Carga total en el borde libre', en: 'Total load on the free edge' } },
      { sym: 'E,\\ \\nu', value: '69\\,000\\,\\text{MPa},\\ 0.33', desc: { es: 'Aluminio', en: 'Aluminium' } },
    ],
    find: {
      es: 'Las dos flechas límite y el límite al que se acercará la lámina.',
      en: 'The two bounding deflections and which bound the shell will approach.',
    },
    hints: [
      { es: '$I = bt^3/12$ con todo el ancho.', en: '$I = bt^3/12$ using the full width.' },
      { es: 'El factor de placa es $1-\\nu^2$; con $\\nu = 0.33$ vale 0.891.', en: 'The plate factor is $1-\\nu^2$; with $\\nu = 0.33$ it is 0.891.' },
      {
        es: 'Compara el ancho con el voladizo: $b/L = 2$. ¿En qué parte de la placa domina la restricción del empotramiento?',
        en: 'Compare the width with the overhang: $b/L = 2$. Over how much of the plate does the clamp’s restraint dominate?',
      },
    ],
    answer: {
      es: '$I = 675$ mm⁴; viga: $\\delta = 1.208$ mm; placa: $\\delta = 0.891 \\times 1.208 = 1.076$ mm. Con $b/L = 2$ la placa es ancha y el empotramiento impide la contracción lateral en buena parte de ella: la lámina dará un valor más cercano a 1.08 mm que a 1.21 mm.',
      en: '$I = 675$ mm⁴; beam: $\\delta = 1.208$ mm; plate: $\\delta = 0.891 \\times 1.208 = 1.076$ mm. With $b/L = 2$ the plate is wide and the clamp prevents lateral contraction over much of it: the shell will give a value closer to 1.08 mm than to 1.21 mm.',
    },
  },
]
