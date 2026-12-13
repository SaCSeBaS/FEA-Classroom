import type { Exercise } from '../types'

/** Exercises for course module 8 (`materials-loads`). Ids are global — prefix them `c8-`. */
export const materialsLoadsExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c8-units-trap',
    moduleId: 'materials-loads',
    lessonId: 'material-data',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 12,
    title: { es: 'La trampa GPa/MPa en el voladizo', en: 'The GPa/MPa trap on the cantilever' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un compañero modela el voladizo de referencia del curso y obtiene una tensión de flexión de 60 MPa en el empotramiento (coincide con el cálculo a mano) y una flecha de 800 mm en la punta. Su material dice «E = 200». Diagnostica el problema, explica por qué la tensión no lo delató y propone una comprobación que lo habría detectado.',
          en: 'A classmate models the course’s reference cantilever and gets a bending stress of 60 MPa at the root (it matches the hand calculation) and a tip deflection of 800 mm. Their material says “E = 200”. Diagnose the problem, explain why the stress did not reveal it, and propose a check that would have caught it.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '200\\,\\text{mm}', desc: { es: 'Longitud', en: 'Length' } },
      { sym: 'b \\times h', value: '20 \\times 10\\,\\text{mm}', desc: { es: 'Sección', en: 'Section' } },
      { sym: 'F', value: '100\\,\\text{N}', desc: { es: 'Carga en la punta', en: 'Tip load' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Valor correcto del acero', en: 'Correct value for steel' } },
    ],
    find: {
      es: 'La causa de la flecha de 800 mm, por qué la tensión sale bien y cómo detectarlo.',
      en: 'The cause of the 800 mm deflection, why the stress comes out right, and how to detect it.',
    },
    steps: [
      {
        title: { es: 'Flecha correcta', en: 'Correct deflection' },
        text: { es: 'Con $I = 1666.67$ mm⁴ y $E = 200\\,000$ MPa:', en: 'With $I = 1666.67$ mm⁴ and $E = 200,000$ MPa:' },
        tex: '\\delta = \\frac{100 \\times 200^3}{3 \\times 200\\,000 \\times 1666.67} = 0.800\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Qué módulo da 800 mm', en: 'Which modulus gives 800 mm' },
        text: {
          es: 'La flecha es 1000 veces mayor, así que $E$ es 1000 veces menor: el modelo usa $E = 200$ MPa. Se leyó «200 GPa» y se escribió 200 en un campo en MPa (N/mm²).',
          en: 'The deflection is 1000 times larger, so $E$ is 1000 times smaller: the model uses $E = 200$ MPa. Someone read “200 GPa” and typed 200 into a field in MPa (N/mm²).',
        },
        tex: '\\frac{800}{0.800} = 1000 \\;\\Rightarrow\\; E_{\\mathrm{FEM}} = \\frac{200\\,000}{1000} = 200\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Por qué la tensión no cambió', en: 'Why the stress did not change' },
        text: {
          es: 'El voladizo es isostático: la reacción y el momento salen solo del equilibrio ($M = FL = 20\\,000$ N·mm), y $\\sigma = Mc/I = 60$ MPa no contiene $E$. El error de rigidez solo aparece en los desplazamientos.',
          en: 'The cantilever is statically determinate: the reaction and moment come from equilibrium alone ($M = FL = 20,000$ N·mm), and $\\sigma = Mc/I = 60$ MPa does not contain $E$. The stiffness error only shows up in the displacements.',
        },
      },
      {
        title: { es: 'Comprobación que lo detecta', en: 'The check that catches it' },
        text: {
          es: 'Compara el desplazamiento máximo con el tamaño de la pieza: $800/200 = 4$, la punta se movería cuatro veces la longitud de la viga. En un estudio de pequeños desplazamientos eso es imposible. Además, la deformación $\\varepsilon = \\sigma/E = 60/200 = 0.3$ (30 %) es absurda para un acero elástico, que fluye cerca de 0.1 %.',
          en: 'Compare the maximum displacement with the part size: $800/200 = 4$, the tip would move four times the beam length. In a small-displacement study that is impossible. Also, the strain $\\varepsilon = \\sigma/E = 60/200 = 0.3$ (30 %) is absurd for an elastic steel, which yields at about 0.1 %.',
        },
      },
    ],
    answer: {
      es: '$E$ introducido como 200 MPa en vez de 200 000 MPa. La tensión (60 MPa) no depende de $E$ en una pieza isostática; la flecha sí (×1000). Se detecta comparando $\\delta_{\\max}$ con $L$ o la deformación con la de fluencia.',
      en: '$E$ entered as 200 MPa instead of 200,000 MPa. The stress (60 MPa) does not depend on $E$ in a statically determinate part; the deflection does (×1000). It is caught by comparing $\\delta_{\\max}$ with $L$, or the strain with the yield strain.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c8-support-sensitivity',
    moduleId: 'materials-loads',
    lessonId: 'supports-sensitivity',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: { es: 'Sensibilidad: material frente a apoyo', en: 'Sensitivity: material versus support' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra rectangular maciza de acero sostiene un motorreductor de 8 kN en el centro de una luz de 1.5 m. No sabes si las uniones de los extremos se comportan como articulaciones o como empotramientos, y el proveedor da $E$ entre 190 y 210 GPa. Haz un análisis de sensibilidad de un factor a la vez y decide qué incertidumbre conviene reducir primero.',
          en: 'A solid rectangular steel bar carries an 8 kN gear motor at the middle of a 1.5 m span. You do not know whether the end connections behave as pins or as fixed supports, and the supplier gives $E$ between 190 and 210 GPa. Run a one-factor-at-a-time sensitivity analysis and decide which uncertainty to reduce first.',
        },
      },
      {
        kind: 'figure',
        diagram: 'c8-support-bounds',
        caption: { es: 'Los dos límites de apoyo y el caso real.', en: 'The two support bounds and the real case.' },
      },
    ],
    given: [
      { sym: 'b \\times h', value: '40 \\times 60\\,\\text{mm}', desc: { es: 'Sección (h vertical)', en: 'Section (h vertical)' } },
      { sym: 'L', value: '1500\\,\\text{mm}', desc: { es: 'Luz', en: 'Span' } },
      { sym: 'W', value: '8000\\,\\text{N}', desc: { es: 'Carga central', en: 'Central load' } },
      { sym: 'E_0', value: '200\\,000\\,\\text{MPa}', desc: { es: 'Valor base', en: 'Base value' } },
    ],
    find: {
      es: 'La flecha y la tensión máxima en el caso base y en cada variante, y la entrada más influyente.',
      en: 'The deflection and peak stress in the base case and in each variant, and the most influential input.',
    },
    steps: [
      {
        title: { es: 'Sección', en: 'Section' },
        text: { es: 'Momento de inercia y distancia a la fibra extrema:', en: 'Second moment of area and distance to the extreme fibre:' },
        tex: 'I = \\frac{40 \\times 60^3}{12} = 720\\,000\\ \\mathrm{mm^4}, \\qquad c = 30\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Caso base: articulada, E = 200 GPa', en: 'Base case: pinned, E = 200 GPa' },
        text: { es: 'Carga central en viga biapoyada:', en: 'Central load on a simply supported beam:' },
        tex: '\\delta_0 = \\frac{8000 \\times 1500^3}{48 \\times 200\\,000 \\times 720\\,000} = 3.906\\ \\mathrm{mm}, \\quad \\sigma_0 = \\frac{(8000 \\times 1500/4)\\times 30}{720\\,000} = 125\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Variar E (190 y 210 GPa)', en: 'Vary E (190 and 210 GPa)' },
        text: {
          es: 'La flecha escala con $1/E$; la tensión no cambia (viga isostática). Sensibilidad $S \\approx -1$ para la flecha y $S = 0$ para la tensión.',
          en: 'Deflection scales with $1/E$; stress does not change (statically determinate beam). Sensitivity $S \\approx -1$ for deflection and $S = 0$ for stress.',
        },
        tex: '\\delta = 4.112\\ (+5.3\\,\\%)\\ \\ /\\ \\ 3.720\\ \\mathrm{mm}\\ (-4.8\\,\\%), \\qquad \\sigma = 125\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Variar el apoyo: empotrada', en: 'Vary the support: fixed' },
        text: { es: 'Con $\\delta = WL^3/192EI$ y $M_{\\max} = WL/8$:', en: 'With $\\delta = WL^3/192EI$ and $M_{\\max} = WL/8$:' },
        tex: '\\delta = 0.977\\ \\mathrm{mm}\\ (-75\\,\\%), \\qquad \\sigma = 62.5\\ \\mathrm{MPa}\\ (-50\\,\\%)',
      },
      {
        title: { es: 'Decisión', en: 'Decision' },
        text: {
          es: 'La incertidumbre del apoyo mueve la flecha entre 0.98 y 3.91 mm y la tensión entre 62.5 y 125 MPa; la de $E$, apenas ±5 % en flecha y nada en tensión. Conviene reducir primero la incertidumbre del **apoyo**: inspeccionar la unión, estimar su rigidez o modelar la ménsula. Mientras tanto, diseña con el límite articulado (más flecha y más tensión) y reporta el intervalo.',
          en: 'The support uncertainty moves the deflection between 0.98 and 3.91 mm and the stress between 62.5 and 125 MPa; the $E$ uncertainty, only ±5 % in deflection and nothing in stress. Reduce the **support** uncertainty first: inspect the connection, estimate its stiffness or model the bracket. Meanwhile, design with the pinned bound (more deflection and more stress) and report the range.',
        },
      },
    ],
    answer: {
      es: 'Base: 3.906 mm, 125 MPa. $E$ ±5 %: flecha 3.72–4.11 mm, tensión sin cambio. Empotrada: 0.977 mm, 62.5 MPa. La entrada más influyente es el apoyo.',
      en: 'Base: 3.906 mm, 125 MPa. $E$ ±5 %: deflection 3.72–4.11 mm, stress unchanged. Fixed: 0.977 mm, 62.5 MPa. The most influential input is the support.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c8-pressure-resultant',
    moduleId: 'materials-loads',
    lessonId: 'loads-resultants',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 10,
    title: { es: 'Resultante de la presión de un tanque', en: 'Resultant of a tank’s pressure' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un tanque de agua para riego tiene una base cuadrada de 800 × 800 mm y se llena hasta 1.5 m. Quieres modelar la placa base cargada con la presión hidrostática del fondo. Calcula la presión en MPa y la resultante que deberían sumar las reacciones (sin contar el peso propio del tanque). Usa $\\rho = 1000$ kg/m³ y $g = 9.81$ m/s².',
          en: 'An irrigation water tank has an 800 × 800 mm square base and is filled to 1.5 m. You want to model the base plate loaded with the hydrostatic pressure at the bottom. Calculate the pressure in MPa and the resultant the reactions should add up to (excluding the tank’s self-weight). Use $\\rho = 1000$ kg/m³ and $g = 9.81$ m/s².',
        },
      },
    ],
    find: {
      es: 'La presión $p$ en MPa y la resultante $R$ en N.',
      en: 'The pressure $p$ in MPa and the resultant $R$ in N.',
    },
    hints: [
      { es: 'Presión hidrostática: $p = \\rho g h$, en Pa si usas unidades SI base.', en: 'Hydrostatic pressure: $p = \\rho g h$, in Pa if you use base SI units.' },
      { es: '1 MPa = 10⁶ Pa = 1 N/mm².', en: '1 MPa = 10⁶ Pa = 1 N/mm².' },
      { es: '$R = p \\cdot A$ con $A$ en mm² y $p$ en MPa da N.', en: '$R = p \\cdot A$ with $A$ in mm² and $p$ in MPa gives N.' },
    ],
    answer: {
      es: '$p = 1000 \\times 9.81 \\times 1.5 = 14\\,715$ Pa $= 0.0147$ MPa; $R = 0.014715 \\times 640\\,000 = 9418$ N (el peso del agua, ≈ 960 kg). Las reacciones verticales deben sumar ≈ 9420 N.',
      en: '$p = 1000 \\times 9.81 \\times 1.5 = 14,715$ Pa $= 0.0147$ MPa; $R = 0.014715 \\times 640,000 = 9418$ N (the weight of the water, ≈ 960 kg). The vertical reactions must add up to ≈ 9420 N.',
    },
    answerTex: 'p = 0.0147\\ \\mathrm{MPa}, \\quad R \\approx 9418\\ \\mathrm{N}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c8-udl-vs-point',
    moduleId: 'materials-loads',
    lessonId: 'loads-resultants',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Carga puntual frente a distribuida', en: 'Point load versus distributed load' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una viga de tubo cuadrado 80 × 80 × 4 mm, simplemente apoyada con 2 m de luz, soporta una tolva de 5 kN. Compara dos idealizaciones de la carga: (a) puntual en el centro y (b) uniforme en toda la luz. Calcula la flecha y la tensión máxima en cada caso y explica cuál usarías para dimensionar.',
          en: 'An 80 × 80 × 4 mm square tube beam, simply supported over 2 m, carries a 5 kN hopper. Compare two idealizations of the load: (a) a point load at midspan and (b) a uniform load over the whole span. Calculate the deflection and peak stress in each case and explain which you would use for sizing.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '2000\\,\\text{mm}', desc: { es: 'Luz', en: 'Span' } },
      { sym: 'W', value: '5000\\,\\text{N}', desc: { es: 'Carga total', en: 'Total load' } },
      { sym: 'E', value: '200\\,000\\,\\text{MPa}', desc: { es: 'Acero', en: 'Steel' } },
    ],
    find: {
      es: 'La flecha y la tensión máxima en cada idealización, y cuál es conservadora.',
      en: 'The deflection and peak stress in each idealization, and which one is conservative.',
    },
    hints: [
      { es: '$I = (80^4 - 72^4)/12$ y $c = 40$ mm.', en: '$I = (80^4 - 72^4)/12$ and $c = 40$ mm.' },
      { es: 'Puntual: $\\delta = WL^3/48EI$, $M = WL/4$. Uniforme: $\\delta = 5WL^3/384EI$, $M = WL/8$.', en: 'Point: $\\delta = WL^3/48EI$, $M = WL/4$. Uniform: $\\delta = 5WL^3/384EI$, $M = WL/8$.' },
      { es: 'Las reacciones son 2500 N en ambos casos; compruébalo antes de seguir.', en: 'The reactions are 2500 N in both cases; check that before going on.' },
    ],
    answer: {
      es: '$I = 1\\,173\\,845$ mm⁴. (a) $\\delta = 3.55$ mm, $\\sigma = 85.2$ MPa. (b) $\\delta = 2.22$ mm, $\\sigma = 42.6$ MPa. La puntual es conservadora; la tolva real, apoyada en un tramo, queda entre ambas.',
      en: '$I = 1,173,845$ mm⁴. (a) $\\delta = 3.55$ mm, $\\sigma = 85.2$ MPa. (b) $\\delta = 2.22$ mm, $\\sigma = 42.6$ MPa. The point load is conservative; the real hopper, resting on a stretch of the beam, lies in between.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c8-elastic-support',
    moduleId: 'materials-loads',
    lessonId: 'supports-sensitivity',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 20,
    title: { es: 'Voladizo con empotramiento elástico', en: 'Cantilever with an elastic root' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'El voladizo de referencia del curso ($L = 200$ mm, sección 20 × 10 mm, $F = 100$ N, $E = 200$ GPa) no está soldado a una pared rígida, sino empernado a una placa que permite un pequeño giro en la raíz. Modela la unión como un resorte de giro de rigidez $k_\\theta$. (a) Deduce la flecha en la punta. (b) Calcula la flecha si $k_\\theta = 2\\times10^7$ N·mm/rad. (c) ¿Qué $k_\\theta$ haría falta para que el empotramiento ideal subestime la flecha solo en un 5 %?',
          en: 'The course’s reference cantilever ($L = 200$ mm, 20 × 10 mm section, $F = 100$ N, $E = 200$ GPa) is not welded to a rigid wall but bolted to a plate that allows a small rotation at the root. Model the joint as a rotational spring of stiffness $k_\\theta$. (a) Derive the tip deflection. (b) Calculate it for $k_\\theta = 2\\times10^7$ N·mm/rad. (c) What $k_\\theta$ would make the ideal fixed support underestimate the deflection by only 5 %?',
        },
      },
    ],
    find: {
      es: 'La expresión de la flecha, su valor para el $k_\\theta$ dado y el $k_\\theta$ mínimo para un error del 5 %.',
      en: 'The deflection expression, its value for the given $k_\\theta$, and the minimum $k_\\theta$ for a 5 % error.',
    },
    hints: [
      {
        es: 'El momento en la raíz es $M = FL$; el resorte gira $\\theta = M/k_\\theta$.',
        en: 'The root moment is $M = FL$; the spring rotates $\\theta = M/k_\\theta$.',
      },
      {
        es: 'Un giro rígido $\\theta$ en la raíz mueve la punta $\\theta L$. Súmalo a la flecha de flexión.',
        en: 'A rigid rotation $\\theta$ at the root moves the tip by $\\theta L$. Add it to the bending deflection.',
      },
      {
        es: 'Para (c), pide que $FL^2/k_\\theta = 0.05 \\times 0.800$ mm.',
        en: 'For (c), require $FL^2/k_\\theta = 0.05 \\times 0.800$ mm.',
      },
    ],
    answer: {
      es: '(a) $\\delta = FL^3/3EI + FL^2/k_\\theta$. (b) $0.800 + 100 \\times 200^2/(2\\times10^7) = 0.800 + 0.200 = 1.000$ mm (+25 %). (c) $k_\\theta = 4\\times10^6/0.04 = 1\\times10^8$ N·mm/rad.',
      en: '(a) $\\delta = FL^3/3EI + FL^2/k_\\theta$. (b) $0.800 + 100 \\times 200^2/(2\\times10^7) = 0.800 + 0.200 = 1.000$ mm (+25 %). (c) $k_\\theta = 4\\times10^6/0.04 = 1\\times10^8$ N·mm/rad.',
    },
    answerTex: '\\delta = \\frac{FL^3}{3EI} + \\frac{FL^2}{k_\\theta} = 1.000\\ \\mathrm{mm}, \\qquad k_{\\theta,\\min} = 10^8\\ \\mathrm{N\\,mm/rad}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c8-orthotropic-strip',
    moduleId: 'materials-loads',
    lessonId: 'anisotropy',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Tira de laminado: orientación de la fibra', en: 'Laminate strip: fibre orientation' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una tira de vidrio/epoxi unidireccional de 100 × 20 × 2 mm se usa como lengüeta en voladizo con 10 N en la punta. Con la regla de las mezclas ($E_f = 72\\,000$ MPa, $E_m = 3500$ MPa, $V_f = 0.5$), calcula la flecha si las fibras van (a) a lo largo de la tira y (b) a lo ancho. (c) ¿Qué flecha predeciría un modelo isótropo con el promedio $(E_1+E_2)/2$, y por qué es una mala idea?',
          en: 'A 100 × 20 × 2 mm unidirectional glass/epoxy strip is used as a cantilever tab with 10 N at its tip. With the rule of mixtures ($E_f = 72,000$ MPa, $E_m = 3500$ MPa, $V_f = 0.5$), calculate the deflection if the fibres run (a) along the strip and (b) across it. (c) What deflection would an isotropic model with the average $(E_1+E_2)/2$ predict, and why is it a bad idea?',
        },
      },
    ],
    find: {
      es: 'Las dos flechas, la del modelo «promedio» y la crítica de este último.',
      en: 'The two deflections, the “average” model’s deflection and a critique of it.',
    },
    hints: [
      { es: 'De la lección: $E_1 = 37\\,750$ MPa y $E_2 \\approx 6676$ MPa.', en: 'From the lesson: $E_1 = 37,750$ MPa and $E_2 \\approx 6676$ MPa.' },
      { es: '$I = 20 \\times 2^3/12 = 13.33$ mm⁴ y $\\delta = FL^3/3EI$.', en: '$I = 20 \\times 2^3/12 = 13.33$ mm⁴ and $\\delta = FL^3/3EI$.' },
      { es: 'El promedio es $(37\\,750 + 6676)/2 \\approx 22\\,213$ MPa.', en: 'The average is $(37,750 + 6676)/2 \\approx 22,213$ MPa.' },
    ],
    answer: {
      es: '(a) $\\delta = 10 \\times 100^3/(3 \\times 37\\,750 \\times 13.33) = 6.62$ mm. (b) $\\delta = 37.5$ mm. (c) Con $E \\approx 22\\,213$ MPa, $\\delta \\approx 11.3$ mm: sobrestima la flecha 1.7 veces en un sentido y la subestima 3.3 veces en el otro. No representa ninguna orientación real.',
      en: '(a) $\\delta = 10 \\times 100^3/(3 \\times 37,750 \\times 13.33) = 6.62$ mm. (b) $\\delta = 37.5$ mm. (c) With $E \\approx 22,213$ MPa, $\\delta \\approx 11.3$ mm: it overestimates the deflection 1.7 times one way and underestimates it 3.3 times the other. It represents no real orientation.',
    },
  },
]
