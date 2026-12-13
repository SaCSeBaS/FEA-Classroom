import type { Exercise } from '../types'

/** Exercises for course module 1 (`intro`). Ids are global — prefix them `c1-`. */
export const introExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c1-pump-frame-estimate',
    moduleId: 'intro',
    lessonId: 'cae-process',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 12,
    title: { es: 'Estimar las reacciones del bastidor de una bomba', en: 'Estimating the reactions of a pump frame' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una bomba de 250 kg se apoya sobre un bastidor de cuatro patas iguales de tubo cuadrado 30 × 30 × 2 mm. Las patas traseras están en $x = 0$ y las delanteras en $x = 600$ mm. El centro de gravedad de la bomba no está centrado: está en $x = 400$ mm. Antes de simular, estima la carga y la tensión de compresión en cada pata.',
          en: 'A 250 kg pump sits on a frame with four identical legs made of 30 × 30 × 2 mm square tube. The rear legs are at $x = 0$ and the front legs at $x = 600$ mm. The pump’s centre of gravity is off-centre, at $x = 400$ mm. Before simulating, estimate the load and the compressive stress in each leg.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Datos ilustrativos. Supón que las dos patas de cada par llevan la misma carga (simetría lateral).',
          en: 'Illustrative data. Assume both legs in each pair carry the same load (side-to-side symmetry).',
        },
      },
    ],
    given: [
      { sym: 'm', value: '250\\ \\mathrm{kg}', desc: { es: 'Masa de la bomba', en: 'Pump mass' } },
      { sym: 'g', value: '9.81\\ \\mathrm{m/s^2}', desc: { es: 'Gravedad', en: 'Gravity' } },
      { sym: 'x_G', value: '400\\ \\mathrm{mm}', desc: { es: 'Posición del centro de gravedad', en: 'Centre of gravity position' } },
      { sym: 's', value: '600\\ \\mathrm{mm}', desc: { es: 'Distancia entre patas traseras y delanteras', en: 'Distance between rear and front legs' } },
      { sym: 'A', value: '224\\ \\mathrm{mm^2}', desc: { es: 'Área del tubo 30 × 30 × 2 mm', en: 'Area of the 30 × 30 × 2 mm tube' } },
    ],
    find: {
      es: 'Las reacciones de cada par de patas, la carga por pata y la tensión de compresión en la pata más cargada.',
      en: 'The reaction at each pair of legs, the load per leg and the compressive stress in the most loaded leg.',
    },
    steps: [
      {
        title: { es: 'Peso', en: 'Weight' },
        text: { es: 'Convierte la masa en fuerza. Todo lo demás será en N y mm.', en: 'Convert the mass to a force. Everything else will be in N and mm.' },
        tex: 'W = m g = 250 \\times 9.81 = 2452.5\\ \\mathrm{N}',
      },
      {
        title: { es: 'Momentos respecto a las patas traseras', en: 'Moments about the rear legs' },
        text: {
          es: 'Tomando momentos en $x = 0$, la reacción trasera no aparece y se despeja directamente la delantera.',
          en: 'Taking moments about $x = 0$, the rear reaction drops out and the front one follows directly.',
        },
        tex: 'R_{\\text{del}} \\times 600 = W \\times 400 \\;\\Rightarrow\\; R_{\\text{del}} = \\frac{2452.5 \\times 400}{600} = 1635\\ \\mathrm{N}',
      },
      {
        title: { es: 'Suma de fuerzas', en: 'Sum of forces' },
        tex: 'R_{\\text{tras}} = W - R_{\\text{del}} = 2452.5 - 1635 = 817.5\\ \\mathrm{N}',
        text: { es: 'La pareja delantera lleva el doble que la trasera.', en: 'The front pair carries twice as much as the rear pair.' },
      },
      {
        title: { es: 'Carga por pata y tensión', en: 'Load per leg and stress' },
        text: {
          es: 'Cada pata delantera lleva 817.5 N; cada trasera, 408.75 N. La tensión en la pata delantera es pequeñísima frente al límite elástico de un acero estructural (del orden de 250 MPa).',
          en: 'Each front leg carries 817.5 N; each rear leg, 408.75 N. The stress in a front leg is tiny compared with the yield strength of a structural steel (around 250 MPa).',
        },
        tex: '\\sigma_{\\text{del}} = \\frac{817.5}{224} = 3.65\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Qué debe darte el software', en: 'What the software must give you' },
        text: {
          es: 'Comprobación de equilibrio: $2(817.5) + 2(408.75) = 2452.5$ N. En SOLIDWORKS, la suma de reacciones verticales debe ser 2452.5 N y la pareja delantera debe llevar unos 1635 N. Si no, revisa la posición de la carga antes de mirar cualquier tensión.',
          en: 'Equilibrium check: $2(817.5) + 2(408.75) = 2452.5$ N. In SOLIDWORKS, the vertical reactions must add up to 2452.5 N and the front pair must carry about 1635 N. If not, check where the load is applied before looking at any stress.',
        },
      },
    ],
    answer: {
      es: 'Delanteras: 1635 N el par (817.5 N por pata, 3.65 MPa). Traseras: 817.5 N el par (408.75 N por pata, 1.82 MPa).',
      en: 'Front: 1635 N per pair (817.5 N per leg, 3.65 MPa). Rear: 817.5 N per pair (408.75 N per leg, 1.82 MPa).',
    },
    answerTex: 'R_{\\text{del}} = 1635\\ \\mathrm{N}, \\quad R_{\\text{tras}} = 817.5\\ \\mathrm{N}, \\quad \\sigma_{\\max} = 3.65\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c1-two-supports-bounds',
    moduleId: 'intro',
    lessonId: 'two-plausible-results',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: { es: 'Dos hipótesis de apoyo como cotas de la respuesta real', en: 'Two support assumptions as bounds on the real answer' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'La platina de acero de la lección (20 × 10 mm, 200 mm entre apoyos, 100 N en el centro) se modeló con ambos extremos empotrados (A) y simplemente apoyada (B). Un técnico midió en la pieza real una flecha central de 0.042 mm. Compara los dos modelos con la medición y decide qué puedes concluir.',
          en: 'The lesson’s steel flat bar (20 × 10 mm, 200 mm between supports, 100 N at mid-span) was modelled with both ends fixed (A) and simply supported (B). A technician measured a mid-span deflection of 0.042 mm on the real part. Compare both models with the measurement and decide what you can conclude.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '200\\ \\mathrm{mm}', desc: { es: 'Luz entre apoyos', en: 'Span between supports' } },
      { sym: 'b \\times h', value: '20 \\times 10\\ \\mathrm{mm}', desc: { es: 'Sección', en: 'Section' } },
      { sym: 'F', value: '100\\ \\mathrm{N}', desc: { es: 'Carga central', en: 'Central load' } },
      { sym: 'E', value: '200\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young del acero', en: 'Steel Young’s modulus' } },
      { sym: '\\delta_{\\text{med}}', value: '0.042\\ \\mathrm{mm}', desc: { es: 'Flecha medida', en: 'Measured deflection' } },
    ],
    find: {
      es: 'Las flechas y tensiones de A y B, su error frente a la medición y una conclusión sobre qué modelo usar.',
      en: 'The deflections and stresses of A and B, their error against the measurement, and a conclusion on which model to use.',
    },
    steps: [
      {
        title: { es: 'Momento de inercia', en: 'Second moment of area' },
        tex: 'I = \\frac{20 \\times 10^3}{12} = 1666.67\\ \\mathrm{mm^4}',
        text: { es: 'Es el mismo de la viga en voladizo de referencia del curso.', en: 'It is the same as the course’s reference cantilever.' },
      },
      {
        title: { es: 'Flechas de los dos modelos', en: 'Deflections of the two models' },
        text: { es: 'Fórmulas de viga con carga puntual central.', en: 'Beam formulas for a central point load.' },
        tex: '\\delta_A = \\frac{FL^3}{192EI} = 0.0125\\ \\mathrm{mm} \\qquad \\delta_B = \\frac{FL^3}{48EI} = 0.050\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Tensiones máximas', en: 'Maximum stresses' },
        text: {
          es: 'En A el momento máximo es $FL/8 = 2500$ N·mm (en los extremos y en el centro); en B es $FL/4 = 5000$ N·mm en el centro. Con $c = 5$ mm:',
          en: 'In A the maximum moment is $FL/8 = 2500$ N·mm (at the ends and at mid-span); in B it is $FL/4 = 5000$ N·mm at mid-span. With $c = 5$ mm:',
        },
        tex: '\\sigma_A = \\frac{2500 \\times 5}{1666.67} = 7.5\\ \\mathrm{MPa} \\qquad \\sigma_B = \\frac{5000 \\times 5}{1666.67} = 15\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Error frente a la medición', en: 'Error against the measurement' },
        text: { es: 'La medición es la referencia.', en: 'The measurement is the reference.' },
        tex: 'e_A = 100\\,\\frac{|0.0125 - 0.042|}{0.042} = 70\\,\\% \\qquad e_B = 100\\,\\frac{|0.050 - 0.042|}{0.042} = 19\\,\\%',
      },
      {
        title: { es: 'Conclusión', en: 'Conclusion' },
        text: {
          es: 'La medición cae **entre** las dos cotas, más cerca de B: los soportes dejan girar bastante la platina, pero no del todo. Ninguno de los dos modelos está validado. B es conservador para la flecha y el momento central, pero no para los extremos: en B el momento en los apoyos es cero y en la realidad no lo es. Para mejorar, modela la rigidez real de los soportes y los pernos, y vuelve a comparar con la medición.',
          en: 'The measurement falls **between** the two bounds, closer to B: the brackets let the bar rotate quite a lot, but not completely. Neither model is validated. B is conservative for the deflection and the mid-span moment, but not at the ends: in B the moment at the supports is zero, and in reality it isn’t. To improve, model the real stiffness of the brackets and bolts, and compare with the measurement again.',
        },
      },
    ],
    answer: {
      es: '$\\delta_A = 0.0125$ mm (70 % de error), $\\delta_B = 0.050$ mm (19 % de error); $\\sigma_A = 7.5$ MPa, $\\sigma_B = 15$ MPa. La realidad está entre ambas; ninguno está validado.',
      en: '$\\delta_A = 0.0125$ mm (70 % error), $\\delta_B = 0.050$ mm (19 % error); $\\sigma_A = 7.5$ MPa, $\\sigma_B = 15$ MPa. Reality lies between them; neither is validated.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c1-tapered-bar-two',
    moduleId: 'intro',
    lessonId: 'approximation-limits',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 15,
    title: { es: 'Barra de aluminio de sección variable con dos elementos', en: 'Tapered aluminium bar with two elements' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de aluminio de 300 mm está empotrada en un extremo y traccionada con 6 kN en el otro. Su área varía linealmente de 300 mm² (extremo fijo) a 100 mm² (extremo libre). Calcula el alargamiento exacto y el que da un modelo de dos elementos de área constante (área del punto medio de cada tramo), y el error relativo.',
          en: 'A 300 mm aluminium bar is fixed at one end and pulled with 6 kN at the other. Its area varies linearly from 300 mm² (fixed end) to 100 mm² (free end). Compute the exact elongation, the one given by a two-element constant-area model (mid-point area of each piece), and the relative error.',
        },
      },
    ],
    given: [
      { sym: 'F', value: '6\\ \\mathrm{kN}', desc: { es: 'Fuerza axial', en: 'Axial force' } },
      { sym: 'L', value: '300\\ \\mathrm{mm}', desc: { es: 'Longitud', en: 'Length' } },
      { sym: 'A_0,\\ A_1', value: '300,\\ 100\\ \\mathrm{mm^2}', desc: { es: 'Áreas en los extremos', en: 'End areas' } },
      { sym: 'E', value: '70\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young del aluminio', en: 'Aluminium Young’s modulus' } },
    ],
    find: {
      es: 'El alargamiento exacto, el de dos elementos y el error relativo.',
      en: 'The exact elongation, the two-element one and the relative error.',
    },
    hints: [
      {
        es: 'Exacto: $\\delta = \\dfrac{FL}{E(A_0 - A_1)}\\ln\\dfrac{A_0}{A_1}$. Convierte 6 kN a 6000 N.',
        en: 'Exact: $\\delta = \\dfrac{FL}{E(A_0 - A_1)}\\ln\\dfrac{A_0}{A_1}$. Convert 6 kN to 6000 N.',
      },
      {
        es: 'Cada elemento mide 150 mm. Los puntos medios están en $x = 75$ y $x = 225$ mm, donde el área vale 250 y 150 mm².',
        en: 'Each element is 150 mm long. The mid-points are at $x = 75$ and $x = 225$ mm, where the area is 250 and 150 mm².',
      },
      {
        es: 'Los alargamientos de los tramos se suman: $\\delta_2 = \\dfrac{F\\,(L/2)}{E}\\left(\\dfrac{1}{250} + \\dfrac{1}{150}\\right)$.',
        en: 'The pieces’ elongations add up: $\\delta_2 = \\dfrac{F\\,(L/2)}{E}\\left(\\dfrac{1}{250} + \\dfrac{1}{150}\\right)$.',
      },
    ],
    answer: {
      es: 'Exacto 0.1413 mm; dos elementos 0.1371 mm; error 2.9 %. (Con un solo elemento sería 0.1286 mm, error 9.0 %.)',
      en: 'Exact 0.1413 mm; two elements 0.1371 mm; error 2.9 %. (With a single element it would be 0.1286 mm, error 9.0 %.)',
    },
    answerTex: '\\delta = 0.1413\\ \\mathrm{mm}, \\quad \\delta_2 = 0.1371\\ \\mathrm{mm}, \\quad e = 2.9\\,\\%',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c1-convergence-decision',
    moduleId: 'intro',
    lessonId: 'verification-checklist',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 10,
    title: { es: '¿Cuándo es suficiente la malla?', en: 'When is the mesh good enough?' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una estudiante estudia la flecha máxima de una ménsula con cuatro mallas. Obtiene (valores **hipotéticos** para el ejercicio) 1.212, 1.268, 1.284 y 1.288 mm con tamaños de elemento de 8, 4, 2 y 1 mm. Su tolerancia docente es 2 % de cambio entre dos refinamientos sucesivos.',
          en: 'A student studies the maximum deflection of a bracket with four meshes. She gets (**hypothetical** values for the exercise) 1.212, 1.268, 1.284 and 1.288 mm with element sizes of 8, 4, 2 and 1 mm. Her teaching tolerance is a 2 % change between two successive refinements.',
        },
      },
    ],
    find: {
      es: 'El cambio relativo entre cada par de mallas y el tamaño de elemento que puede reportar.',
      en: 'The relative change between each pair of meshes and the element size she can report.',
    },
    hints: [
      {
        es: 'Usa el valor más fino de cada par como referencia: $100\\,|q_{\\text{fino}} - q_{\\text{grueso}}|/|q_{\\text{fino}}|$.',
        en: 'Use the finer value of each pair as the reference: $100\\,|q_{\\text{fine}} - q_{\\text{coarse}}|/|q_{\\text{fine}}|$.',
      },
      {
        es: 'Los cambios son 4.4 %, 1.2 % y 0.3 %. ¿Cuál es el primer par que cumple 2 %?',
        en: 'The changes are 4.4 %, 1.2 % and 0.3 %. Which is the first pair that meets 2 %?',
      },
    ],
    answer: {
      es: 'Cambios: 8→4 mm, 4.4 %; 4→2 mm, 1.2 %; 2→1 mm, 0.3 %. La malla de 2 mm ya cumple (el par 4→2 está bajo 2 %), y la de 1 mm lo confirma. Reporta 1.28 mm indicando las mallas usadas y la tolerancia.',
      en: 'Changes: 8→4 mm, 4.4 %; 4→2 mm, 1.2 %; 2→1 mm, 0.3 %. The 2 mm mesh already meets it (the 4→2 pair is under 2 %), and the 1 mm mesh confirms it. Report 1.28 mm, stating the meshes used and the tolerance.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c1-reaction-mismatch',
    moduleId: 'intro',
    lessonId: 'verification-checklist',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 10,
    title: { es: 'Diagnóstico: las reacciones suman el doble', en: 'Diagnosis: the reactions add up to twice the load' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un compañero modela el bastidor de la bomba de 250 kg. Representa la bomba con una fuerza de 2452.5 N sobre la placa superior. Al listar las reacciones, la suma vertical es 4905 N. El mapa de tensiones se ve normal. ¿Qué pasó y qué debe revisar?',
          en: 'A classmate models the 250 kg pump frame. He represents the pump with a 2452.5 N force on the top plate. When he lists the reactions, the vertical sum is 4905 N. The stress plot looks normal. What happened, and what should he check?',
        },
      },
    ],
    find: {
      es: 'La causa más probable del desbalance y cómo confirmarla.',
      en: 'The most likely cause of the imbalance and how to confirm it.',
    },
    hints: [
      { es: 'Calcula el cociente 4905 / 2452.5. Un número tan redondo rara vez es casualidad.', en: 'Compute the ratio 4905 / 2452.5. Such a round number is rarely a coincidence.' },
      { es: 'Abre la carpeta de cargas externas y cuenta cuántas cargas verticales hay. ¿Alguna representa también el peso de la bomba?', en: 'Open the External Loads folder and count the vertical loads. Does another one also represent the pump’s weight?' },
    ],
    answer: {
      es: 'El cociente es exactamente 2: el peso de la bomba está aplicado dos veces (por ejemplo, la fuerza de 2452.5 N y además una carga de gravedad sobre una bomba modelada como sólido, o la misma fuerza definida dos veces). Se confirma revisando la carpeta de cargas y suprimiendo una; la suma debe volver a 2452.5 N. Las tensiones que se veían “normales” estaban al doble.',
      en: 'The ratio is exactly 2: the pump’s weight is applied twice (for example, the 2452.5 N force plus a gravity load on a pump modelled as a solid, or the same force defined twice). Confirm it by reviewing the loads folder and suppressing one; the sum must go back to 2452.5 N. The stresses that looked “normal” were doubled.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c1-which-model',
    moduleId: 'intro',
    lessonId: 'two-plausible-results',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 12,
    title: { es: '¿Qué dato falta para confiar en la predicción?', en: 'What data is missing to trust the prediction?' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Retoma la platina de la lección. El cliente quiere saber si un sensor montado en el centro vibrará demasiado, y para eso necesita la rigidez real de la platina. Tienes los modelos A (empotrado) y B (apoyado) y una medición de 0.042 mm de flecha bajo 100 N.',
          en: 'Go back to the lesson’s flat bar. The client wants to know whether a sensor mounted at mid-span will vibrate too much, and for that needs the bar’s real stiffness. You have models A (fixed) and B (pinned) and a measured deflection of 0.042 mm under 100 N.',
        },
      },
    ],
    find: {
      es: 'La rigidez de cada modelo y la medida, qué modelo usarías y qué información pedirías para mejorar la predicción.',
      en: 'The stiffness of each model and of the measurement, which model you would use, and what information you would ask for to improve the prediction.',
    },
    hints: [
      { es: 'La rigidez en el punto de carga es $k = F/\\delta$. Calcúlala para A, B y la medición.', en: 'Stiffness at the load point is $k = F/\\delta$. Compute it for A, B and the measurement.' },
      { es: '¿Dónde cae la medición entre las dos cotas? ¿Qué parte del montaje real no está en ningún modelo?', en: 'Where does the measurement fall between the two bounds? Which part of the real mounting is in neither model?' },
    ],
    answer: {
      es: '$k_A = 8000$ N/mm, $k_B = 2000$ N/mm, $k_{\\text{med}} \\approx 2381$ N/mm. La realidad está entre ambas, cerca de B (19 % de error en flecha frente a 70 % de A). B es el mejor punto de partida, pero falta la rigidez de los soportes y pernos: pide sus planos o mide la rotación en los extremos, modela esos soportes y vuelve a comparar con la medición.',
      en: '$k_A = 8000$ N/mm, $k_B = 2000$ N/mm, $k_{\\text{meas}} \\approx 2381$ N/mm. Reality lies between them, close to B (19 % deflection error against 70 % for A). B is the better starting point, but the brackets’ and bolts’ stiffness is missing: ask for their drawings or measure the end rotation, model those brackets, and compare with the measurement again.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c1-mining-tooth-plan',
    moduleId: 'intro',
    lessonId: 'cae-process',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 20,
    title: { es: 'Plan de simulación: diente de excavación', en: 'Simulation plan: excavation tooth' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una empresa minera quiere comparar dos geometrías de diente de cucharón. Datos ilustrativos: fuerza de excavación de 40 kN en la punta, perpendicular al diente; brazo de 150 mm desde la punta hasta la raíz; sección en la raíz aproximadamente rectangular de 80 mm de ancho por 60 mm de alto; la raíz tiene un radio de entalla. No abras el software: escribe el plan.',
          en: 'A mining company wants to compare two bucket-tooth geometries. Illustrative data: 40 kN digging force at the tip, perpendicular to the tooth; 150 mm lever arm from the tip to the root; root section roughly rectangular, 80 mm wide by 60 mm deep; the root has a notch radius. Don’t open the software: write the plan.',
        },
      },
    ],
    find: {
      es: 'La pregunta de ingeniería, la magnitud de interés, tus hipótesis, una estimación a mano de la tensión nominal en la raíz y tres comprobaciones.',
      en: 'The engineering question, the quantity of interest, your assumptions, a hand estimate of the nominal stress at the root, and three checks.',
    },
    hints: [
      { es: 'Trata el diente como una viga en voladizo empotrada en la raíz: $M = F \\times$ brazo.', en: 'Treat the tooth as a cantilever fixed at the root: $M = F \\times$ arm.' },
      { es: '$I = bh^3/12$ con $b = 80$ mm y $h = 60$ mm; $\\sigma = Mc/I$ con $c = h/2$.', en: '$I = bh^3/12$ with $b = 80$ mm and $h = 60$ mm; $\\sigma = Mc/I$ with $c = h/2$.' },
      { es: 'Piensa qué pasa con la tensión máxima en el radio de entalla si el radio es muy pequeño en el CAD, y qué cambia si la fuerza no es perpendicular.', en: 'Think about what happens to the peak stress at the notch radius if the CAD radius is very small, and what changes if the force is not perpendicular.' },
    ],
    answer: {
      es: 'Pregunta: ¿qué geometría reduce la tensión en la raíz para la misma carga? Magnitud: tensión en la raíz (nominal y en el radio). Estimación: $M = 6\\times10^6$ N·mm, $I = 1.44\\times10^6$ mm⁴, $\\sigma_{\\text{nom}} = 125$ MPa. Comprobaciones: (1) reacciones = 40 kN y momento = $6\\times10^6$ N·mm; (2) tensión lejos del radio ≈ 125 MPa; (3) sensibilidad al radio de entalla y a la dirección de la carga, con al menos dos mallas en el radio. Hipótesis: material lineal, carga estática, empotramiento en la raíz (a discutir).',
      en: 'Question: which geometry lowers the root stress for the same load? Quantity: stress at the root (nominal and at the radius). Estimate: $M = 6\\times10^6$ N·mm, $I = 1.44\\times10^6$ mm⁴, $\\sigma_{\\text{nom}} = 125$ MPa. Checks: (1) reactions = 40 kN and moment = $6\\times10^6$ N·mm; (2) stress away from the radius ≈ 125 MPa; (3) sensitivity to notch radius and load direction, with at least two meshes at the radius. Assumptions: linear material, static load, built-in root (to be discussed).',
    },
  },
]
