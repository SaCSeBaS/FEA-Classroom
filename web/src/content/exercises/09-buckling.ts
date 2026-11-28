import type { Exercise } from '../types'

export const bucklingExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-buck-euler-column',
    moduleId: 'buckling',
    lessonId: 'linear-buckling',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Carga crítica de un montante tubular',
      en: 'Critical load of a tubular strut',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un montante de una estructura de soporte es un tubo cuadrado de acero de 60 × 60 × 3 mm, articulado en ambos extremos, con 3.0 m de luz. Trabaja a compresión pura. Determina su carga crítica de pandeo, comprueba que la teoría de Euler es aplicable y compárala con la carga que produciría la fluencia de la sección.',
          en: 'A strut in a support structure is a 60 × 60 × 3 mm square steel tube, pinned at both ends, spanning 3.0 m. It works in pure compression. Determine its critical buckling load, check that Euler theory applies, and compare it with the load that would yield the section.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Este es el cálculo que debes saber hacer a mano **antes** de abrir el software: te da el orden de magnitud contra el que verificarás el valor propio que devuelva el solver.',
          en: 'This is the calculation you should be able to do by hand **before** opening the software: it gives you the order of magnitude against which you will verify whatever eigenvalue the solver returns.',
        },
      },
    ],
    given: [
      { sym: 'b \\times b \\times t', value: '60\\times60\\times3\\,\\text{mm}', desc: { es: 'Sección tubular cuadrada', en: 'Square hollow section' } },
      { sym: 'L', value: '3.0\\,\\text{m}', desc: { es: 'Longitud entre articulaciones', en: 'Length between pins' } },
      { sym: 'K', value: '1.0', desc: { es: 'Factor de longitud efectiva (biarticulada)', en: 'Effective length factor (pinned–pinned)' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de elasticidad del acero', en: 'Steel modulus of elasticity' } },
      { sym: '\\sigma_y', value: '275\\,\\text{MPa}', desc: { es: 'Límite elástico', en: 'Yield strength' } },
      { sym: 'P_{\\mathrm{serv}}', value: '30\\,\\text{kN}', desc: { es: 'Carga axial de servicio', en: 'Service axial load' } },
    ],
    find: {
      es: 'El área y la inercia de la sección, la esbeltez, la carga crítica $P_{cr}$, el esfuerzo crítico, el margen frente a la carga de servicio, y qué valor de $\\lambda_1$ debería devolver un análisis de pandeo lineal.',
      en: 'The section area and inertia, the slenderness, the critical load $P_{cr}$, the critical stress, the margin against the service load, and what $\\lambda_1$ a linear buckling analysis should return.',
    },
    steps: [
      {
        title: { es: 'Propiedades de la sección', en: 'Section properties' },
        text: {
          es: 'Un tubo cuadrado es la diferencia entre dos cuadrados macizos: el exterior de 60 mm y el interior de $60 - 2(3) = 54$ mm. Por simetría, $I_x = I_y$, así que no hay eje débil que buscar — ésa es justamente la razón por la que se eligen secciones cerradas simétricas para montantes comprimidos.',
          en: 'A square tube is the difference of two solid squares: the 60 mm outer one and the $60 - 2(3) = 54$ mm inner one. By symmetry $I_x = I_y$, so there is no weak axis to hunt for — which is precisely why closed symmetric sections are chosen for compression struts.',
        },
        tex: 'A = 60^2 - 54^2 = 684\\ \\mathrm{mm^2} \\qquad I = \\frac{60^4 - 54^4}{12} = 371\\,412\\ \\mathrm{mm^4}',
      },
      {
        title: { es: 'Radio de giro y esbeltez', en: 'Radius of gyration and slenderness' },
        text: {
          es: 'El radio de giro condensa área e inercia en una longitud. Fíjate en que vale 23.3 mm en un tubo de solo 60 mm de lado: casi todo el material está lejos del centro, que es lo que hace eficiente a la sección.',
          en: 'The radius of gyration condenses area and inertia into a length. Note it is 23.3 mm in a tube only 60 mm across: nearly all the material sits far from the centre, which is what makes the section efficient.',
        },
        tex: 'r = \\sqrt{\\frac{I}{A}} = \\sqrt{\\frac{371\\,412}{684}} = 23.30\\ \\mathrm{mm} \\qquad \\lambda_s = \\frac{KL}{r} = \\frac{1.0 \\times 3000}{23.30} = 128.8',
      },
      {
        title: { es: '¿Vale Euler aquí?', en: 'Does Euler apply here?' },
        text: {
          es: 'Antes de usar la fórmula hay que comprobar que el pandeo es elástico. La esbeltez de transición para este acero marca la frontera: por encima de ella manda Euler; por debajo habría que usar la parábola de Johnson. Con $128.8 > 119.8$ estamos — por poco — en pandeo elástico. **Siempre haz esta comprobación antes de aplicar Euler.**',
          en: 'Before using the formula we must confirm the buckling is elastic. The transition slenderness for this steel marks the boundary: above it Euler governs; below it we would need the Johnson parabola. With $128.8 > 119.8$ we are — barely — in elastic buckling. **Always run this check before applying Euler.**',
        },
        tex: '\\lambda_t = \\pi\\sqrt{\\frac{2E}{\\sigma_y}} = \\pi\\sqrt{\\frac{2(200\\,000)}{275}} = 119.8 \\quad < \\quad \\lambda_s = 128.8 \\ \\checkmark',
      },
      {
        title: { es: 'Carga crítica de Euler', en: 'Euler critical load' },
        text: {
          es: 'Trabajamos en N y mm para evitar conversiones: $E = 200\\,000$ MPa $= 200\\,000$ N/mm², $I$ en mm⁴ y $L$ en mm dan directamente newtons.',
          en: 'We work in N and mm to avoid conversions: $E = 200{,}000$ MPa $= 200{,}000$ N/mm², with $I$ in mm⁴ and $L$ in mm giving newtons directly.',
        },
        tex: 'P_{cr} = \\frac{\\pi^2 E I}{(KL)^2} = \\frac{\\pi^2 (200\\,000)(371\\,412)}{(3000)^2} = 81\\,460\\ \\mathrm{N} = 81.5\\ \\mathrm{kN}',
      },
      {
        title: { es: 'Esfuerzo crítico y comprobación cruzada', en: 'Critical stress and cross-check' },
        text: {
          es: 'Dos caminos para el mismo número — hazlo siempre, cuesta diez segundos y detecta errores de inercia o de unidades. Y observa el dato clave: la pieza pandea a **119 MPa**, muy por debajo de los 275 MPa que aguanta el material. El acero no llega siquiera a enterarse.',
          en: 'Two routes to the same number — always do it, it costs ten seconds and catches inertia or unit errors. And note the key fact: the part buckles at **119 MPa**, far below the 275 MPa the material can carry. The steel never even notices.',
        },
        tex: '\\sigma_{cr} = \\frac{P_{cr}}{A} = \\frac{81\\,460}{684} = 119.1\\ \\mathrm{MPa} \\qquad\\equiv\\qquad \\frac{\\pi^2 E}{\\lambda_s^2} = \\frac{\\pi^2(200\\,000)}{128.8^2} = 119.0\\ \\mathrm{MPa}\\ \\checkmark',
      },
      {
        title: { es: 'Comparar con el fallo por resistencia', en: 'Compare against strength failure' },
        text: {
          es: 'Si esta misma sección se comprimiera sin posibilidad de pandear — por ejemplo, perfectamente arriostrada a lo largo de toda su longitud — aguantaría 188 kN. El pandeo recorta la capacidad al **43 %**. Ésta es la medida real de lo que te está costando la esbeltez.',
          en: 'If the same section were compressed with no chance of buckling — perfectly braced along its whole length, say — it would carry 188 kN. Buckling cuts the capacity to **43 %**. This is the real measure of what slenderness is costing you.',
        },
        tex: 'P_y = \\sigma_y A = 275 \\times 684 = 188\\,100\\ \\mathrm{N} = 188\\ \\mathrm{kN} \\qquad \\frac{P_{cr}}{P_y} = 0.43',
      },
      {
        title: { es: 'Margen y predicción del valor propio', en: 'Margin and eigenvalue prediction' },
        text: {
          es: 'Si modelas este montante con elementos viga, aplicas los 30 kN de servicio y lanzas un pandeo lineal, el solver debe devolver $\\lambda_1 = 2.72$ y un modo con forma de media onda senoidal. Si te devuelve 10.9, has puesto empotramientos sin querer ($K=0.5$ da exactamente $4\\times$). Si te devuelve 0.68, el modelo está en voladizo. **El valor propio es tu verificación del modelo, no solo tu resultado.**',
          en: 'If you model this strut with beam elements, apply the 30 kN service load and run a linear buckling analysis, the solver must return $\\lambda_1 = 2.72$ and a single half-sine mode. If it returns 10.9, you accidentally fixed the ends ($K=0.5$ gives exactly $4\\times$). If it returns 0.68, the model is a cantilever. **The eigenvalue is your model check, not just your result.**',
        },
        tex: '\\lambda_1 = \\frac{P_{cr}}{P_{\\mathrm{serv}}} = \\frac{81.5}{30} = 2.72',
      },
      {
        title: { es: 'Veredicto de ingeniería', en: 'Engineering verdict' },
        text: {
          es: 'Un margen de 2.72 sobre un cálculo que ya sabemos que es optimista es escaso para una barra que, además, está justo en la frontera entre pandeo elástico e inelástico. Lo honesto aquí es un análisis no lineal con una imperfección de $L/1000 = 3$ mm, o subir a un tubo de 70 × 70 × 3 — que con $I = 601\\,000$ mm⁴ daría $P_{cr} = 132$ kN y un margen de 4.4 por un 17 % más de peso.',
          en: 'A margin of 2.72 on a calculation we already know is optimistic is thin for a bar that is, moreover, right on the elastic–inelastic buckling boundary. The honest move here is a nonlinear analysis with an $L/1000 = 3$ mm imperfection, or stepping up to a 70 × 70 × 3 tube — which at $I = 601{,}000$ mm⁴ would give $P_{cr} = 132$ kN and a margin of 4.4 for 17 % more weight.',
        },
      },
    ],
    answer: {
      es: '$A = 684$ mm², $I = 371\\,412$ mm⁴, $r = 23.3$ mm, $\\lambda_s = 128.8 > \\lambda_t = 119.8$ (pandeo elástico). $P_{cr} = 81.5$ kN, $\\sigma_{cr} = 119$ MPa — el 43 % de la carga de fluencia. Con 30 kN de servicio, $\\lambda_1 = 2.72$.',
      en: '$A = 684$ mm², $I = 371{,}412$ mm⁴, $r = 23.3$ mm, $\\lambda_s = 128.8 > \\lambda_t = 119.8$ (elastic buckling). $P_{cr} = 81.5$ kN, $\\sigma_{cr} = 119$ MPa — 43 % of the squash load. With 30 kN of service load, $\\lambda_1 = 2.72$.',
    },
    answerTex: 'P_{cr} = 81.5\\ \\mathrm{kN}, \\quad \\sigma_{cr} = 119\\ \\mathrm{MPa}, \\quad \\lambda_1 = 2.72',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-buck-end-conditions',
    moduleId: 'buckling',
    lessonId: 'linear-buckling',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'El mismo montante, cuatro apoyos distintos',
      en: 'The same strut, four different supports',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Toma el montante del ejercicio anterior — tubo 60 × 60 × 3 mm, $L = 3.0$ m, $A = 684$ mm², $I = 371\\,412$ mm⁴, $r = 23.30$ mm, acero $E = 200$ GPa, $\\sigma_y = 275$ MPa — y recalcula su capacidad a compresión para las cuatro condiciones de extremo clásicas.',
          en: 'Take the strut from the previous exercise — 60 × 60 × 3 mm tube, $L = 3.0$ m, $A = 684$ mm², $I = 371{,}412$ mm⁴, $r = 23.30$ mm, steel at $E = 200$ GPa, $\\sigma_y = 275$ MPa — and recompute its compressive capacity for the four classical end conditions.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'Biarticulada, $K = 1.0$.', en: 'Pinned–pinned, $K = 1.0$.' },
          { es: 'Biempotrada, $K = 0.5$ teórico.', en: 'Fixed–fixed, theoretical $K = 0.5$.' },
          { es: 'Empotrada–articulada, $K = 0.7$.', en: 'Fixed–pinned, $K = 0.7$.' },
          { es: 'Empotrada–libre (voladizo), $K = 2.0$.', en: 'Fixed–free (cantilever), $K = 2.0$.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'warning',
        text: {
          es: 'Cuidado: en dos de los cuatro casos la fórmula de Euler **no es aplicable** y hay que usar la parábola de Johnson. Encontrar cuáles es el verdadero objetivo del ejercicio.',
          en: 'Careful: in two of the four cases Euler’s formula **does not apply** and the Johnson parabola is needed. Finding which ones is the real point of the exercise.',
        },
      },
    ],
    given: [
      { sym: '\\lambda_t', value: '119.8', desc: { es: 'Esbeltez de transición del acero S275', en: 'Transition slenderness of S275 steel' } },
      { sym: 'P_y', value: '188\\,\\text{kN}', desc: { es: 'Carga de fluencia de la sección', en: 'Squash load of the section' } },
    ],
    find: {
      es: 'Para cada caso: la esbeltez $\\lambda_s$, la fórmula aplicable (Euler o Johnson) y la carga crítica resultante. Después, repite el caso biempotrado con el $K = 0.65$ recomendado por el AISC y cuantifica la diferencia.',
      en: 'For each case: the slenderness $\\lambda_s$, which formula applies (Euler or Johnson) and the resulting critical load. Then repeat the fixed–fixed case with the AISC-recommended $K = 0.65$ and quantify the difference.',
    },
    hints: [
      {
        es: 'La esbeltez escala directamente con $K$: $\\lambda_s = K \\times 3000 / 23.30 = 128.8\\,K$. Calcula las cuatro de un tirón y compáralas con $\\lambda_t = 119.8$ antes de tocar ninguna fórmula de carga.',
        en: 'Slenderness scales directly with $K$: $\\lambda_s = K \\times 3000 / 23.30 = 128.8\\,K$. Compute all four at once and compare them with $\\lambda_t = 119.8$ before touching any load formula.',
      },
      {
        es: 'Donde $\\lambda_s > \\lambda_t$, usa $P_{cr} = \\pi^2 EI/(KL)^2$, que es simplemente $81.5/K^2$ kN. Donde $\\lambda_s < \\lambda_t$, Euler daría un esfuerzo mayor que $\\sigma_y$ y hay que ir a Johnson.',
        en: 'Where $\\lambda_s > \\lambda_t$, use $P_{cr} = \\pi^2 EI/(KL)^2$, which is simply $81.5/K^2$ kN. Where $\\lambda_s < \\lambda_t$, Euler would give a stress above $\\sigma_y$ and you must switch to Johnson.',
      },
      {
        es: 'La parábola de Johnson: $\\sigma_{cr} = \\sigma_y\\left[1 - \\dfrac{\\sigma_y \\lambda_s^2}{4\\pi^2 E}\\right]$, y luego $P_{cr} = \\sigma_{cr} A$. Nunca puede superar $P_y = 188$ kN — úsalo como comprobación.',
        en: 'The Johnson parabola: $\\sigma_{cr} = \\sigma_y\\left[1 - \\dfrac{\\sigma_y \\lambda_s^2}{4\\pi^2 E}\\right]$, then $P_{cr} = \\sigma_{cr} A$. It can never exceed $P_y = 188$ kN — use that as a check.',
      },
      {
        es: 'Para el último apartado, con $K = 0.65$ la esbeltez es 83.7 y sigue estando en zona de Johnson. Compara el resultado con el $81.5/0.65^2 = 193$ kN que daría Euler ingenuamente.',
        en: 'For the last part, $K = 0.65$ gives a slenderness of 83.7, still in Johnson territory. Compare the result against the $81.5/0.65^2 = 193$ kN that Euler would naively give.',
      },
    ],
    answer: {
      es: '**(1) $K=1.0$:** $\\lambda_s = 128.8 > \\lambda_t$ → Euler, $P_{cr} = 81.5$ kN. **(2) $K=0.5$:** $\\lambda_s = 64.4 < \\lambda_t$ → Johnson, $\\sigma_{cr} = 235$ MPa, $P_{cr} = 161$ kN (Euler habría dado 326 kN, un **102 % de sobreestimación** y por encima incluso de la carga de fluencia). **(3) $K=0.7$:** $\\lambda_s = 90.2 < \\lambda_t$ → Johnson, $\\sigma_{cr} = 197$ MPa, $P_{cr} = 135$ kN (Euler: 166 kN). **(4) $K=2.0$:** $\\lambda_s = 257.6$ → Euler, $P_{cr} = 20.4$ kN. **Con $K = 0.65$:** $\\lambda_s = 83.7$, Johnson da $\\sigma_{cr} = 208$ MPa y $P_{cr} = 142$ kN, un 12 % menos que con el $K = 0.5$ teórico. Dos lecciones: entre el mejor y el peor apoyo hay un factor de 8 en capacidad real (y 16 si te creyeras Euler siempre), y **cuanto más rígidos son los apoyos, más probable es que Euler deje de valer**.',
      en: '**(1) $K=1.0$:** $\\lambda_s = 128.8 > \\lambda_t$ → Euler, $P_{cr} = 81.5$ kN. **(2) $K=0.5$:** $\\lambda_s = 64.4 < \\lambda_t$ → Johnson, $\\sigma_{cr} = 235$ MPa, $P_{cr} = 161$ kN (Euler would have given 326 kN — a **102 % overprediction**, above even the squash load). **(3) $K=0.7$:** $\\lambda_s = 90.2 < \\lambda_t$ → Johnson, $\\sigma_{cr} = 197$ MPa, $P_{cr} = 135$ kN (Euler: 166 kN). **(4) $K=2.0$:** $\\lambda_s = 257.6$ → Euler, $P_{cr} = 20.4$ kN. **With $K = 0.65$:** $\\lambda_s = 83.7$, Johnson gives $\\sigma_{cr} = 208$ MPa and $P_{cr} = 142$ kN, 12 % below the theoretical $K = 0.5$ value. Two lessons: between the best and worst support there is a factor of 8 in real capacity (16 if you believed Euler throughout), and **the stiffer the supports, the more likely Euler stops being valid**.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-buck-shell-knockdown',
    moduleId: 'buckling',
    lessonId: 'nonlinear-buckling',
    kind: 'solved',
    difficulty: 'advanced',
    minutes: 25,
    title: {
      es: 'Un silo cilíndrico: cuando el pandeo lineal se equivoca por 3',
      en: 'A cylindrical silo: when linear buckling is wrong by 3×',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un silo metálico de pared delgada tiene 3.0 m de diámetro y 3 mm de espesor, y soporta compresión axial por el peso de la cubierta y de la propia pared. Un compañero ha hecho un pandeo lineal en elementos cáscara, ha obtenido $\\lambda_1 = 5.8$ y concluye que «va sobradísimo». Evalúa esa conclusión.',
          en: 'A thin-walled steel silo is 3.0 m in diameter with a 3 mm wall, carrying axial compression from the roof and its own wall weight. A colleague ran a linear buckling analysis with shell elements, got $\\lambda_1 = 5.8$ and concludes “massive margin”. Assess that conclusion.',
        },
      },
      {
        kind: 'callout',
        tone: 'warning',
        text: {
          es: 'Este es el caso patológico del módulo. Conviene hacerlo con números porque el error no es del 20 %: es de un factor de tres.',
          en: 'This is the module’s pathological case. It is worth doing with numbers because the error is not 20 %: it is a factor of three.',
        },
      },
    ],
    given: [
      { sym: 'R', value: '1500\\,\\text{mm}', desc: { es: 'Radio medio del cilindro', en: 'Mean cylinder radius' } },
      { sym: 't', value: '3\\,\\text{mm}', desc: { es: 'Espesor de pared', en: 'Wall thickness' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de elasticidad', en: 'Modulus of elasticity' } },
      { sym: '\\nu', value: '0.3', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' } },
      { sym: '\\sigma_y', value: '235\\,\\text{MPa}', desc: { es: 'Límite elástico', en: 'Yield strength' } },
      { sym: 'N_{\\mathrm{serv}}', value: '1180\\,\\text{kN}', desc: { es: 'Compresión axial total de servicio', en: 'Total service axial compression' } },
    ],
    find: {
      es: 'El esfuerzo crítico clásico, el factor de reducción de la NASA SP-8007, la capacidad realista, el margen verdadero y la amplitud de imperfección que sembrarías en un análisis no lineal.',
      en: 'The classical critical stress, the NASA SP-8007 knockdown factor, the realistic capacity, the true margin, and the imperfection amplitude you would seed in a nonlinear analysis.',
    },
    steps: [
      {
        title: { es: 'Esfuerzo crítico clásico', en: 'Classical critical stress' },
        text: {
          es: 'Es el valor hacia el que converge un análisis de pandeo lineal bien mallado, y coincide con la teoría de cáscaras de Lorenz–Timoshenko. Que la malla converja a este número es **verificación**, no validación: confirma que resolviste bien las ecuaciones equivocadas.',
          en: 'This is the value a well-meshed linear buckling analysis converges to, and it matches Lorenz–Timoshenko shell theory. A mesh converging to this number is **verification**, not validation: it confirms you solved the wrong equations correctly.',
        },
        tex: '\\sigma_{cr} = \\frac{E\\,t}{R\\sqrt{3(1-\\nu^2)}} = \\frac{200\\,000 \\times 3}{1500\\sqrt{3(1-0.09)}} = \\frac{600\\,000}{1500 \\times 1.6523} = 242\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Carga crítica teórica y contraste con $\\lambda_1$', en: 'Theoretical critical load and the $\\lambda_1$ cross-check' },
        text: {
          es: 'El área de la pared es la de una corona delgada, $A \\approx 2\\pi R t$. Multiplicando obtenemos la carga crítica teórica, y comprobamos que efectivamente coincide con lo que reportó el compañero: $6845/1180 = 5.80$. Su modelo **no tiene ningún error numérico**; el problema es otro.',
          en: 'The wall area is that of a thin annulus, $A \\approx 2\\pi R t$. Multiplying gives the theoretical critical load, and we confirm it matches what the colleague reported: $6845/1180 = 5.80$. His model has **no numerical error at all**; the problem is elsewhere.',
        },
        tex: 'A = 2\\pi R t = 28\\,274\\ \\mathrm{mm^2} \\qquad N_{cr}^{\\,\\mathrm{clás}} = 242 \\times 28\\,274 = 6\\,845\\ \\mathrm{kN}',
      },
      {
        title: { es: 'El factor de reducción', en: 'The knockdown factor' },
        text: {
          es: 'La relación radio-espesor del silo es $R/t = 500$, que lo sitúa de lleno en la zona de alta sensibilidad a imperfecciones. La correlación empírica de la NASA SP-8007, ajustada sobre centenares de ensayos de cilindros, da:',
          en: 'The silo’s radius-to-thickness ratio is $R/t = 500$, placing it squarely in the high imperfection-sensitivity zone. The NASA SP-8007 empirical correlation, fitted to hundreds of cylinder tests, gives:',
        },
        tex: '\\phi = \\frac{1}{16}\\sqrt{\\frac{R}{t}} = \\frac{\\sqrt{500}}{16} = 1.398 \\qquad \\gamma = 1 - 0.901\\left(1 - e^{-1.398}\\right) = 0.322',
      },
      {
        title: { es: 'Capacidad realista y margen verdadero', en: 'Realistic capacity and true margin' },
        text: {
          es: 'El margen real no es 5.8, es **1.87**. Y 1.87 sobre una estructura cuya capacidad depende de lo bien soldada que esté la chapa no es «ir sobradísimo»: es un diseño ajustado que exige control de fabricación. El compañero se equivocó por un factor de 3.1.',
          en: 'The real margin is not 5.8, it is **1.87**. And 1.87 on a structure whose capacity depends on how well the plate was welded is not a “massive margin”: it is a tight design that demands fabrication control. The colleague was off by a factor of 3.1.',
        },
        tex: 'N_{cr}^{\\,\\mathrm{real}} = \\gamma\\,N_{cr}^{\\,\\mathrm{clás}} = 0.322 \\times 6845 = 2204\\ \\mathrm{kN} \\qquad n = \\frac{2204}{1180} = 1.87',
      },
      {
        title: { es: 'Comprobar también la fluencia', en: 'Check yielding too' },
        text: {
          es: 'Nunca se acaba un cálculo de pandeo sin mirar el esfuerzo. Aquí el esfuerzo de servicio es $1\\,180\\,000/28\\,274 = 41.7$ MPa, cómodo frente a 235 MPa. Pero fíjate en lo interesante: el esfuerzo crítico **clásico** de 242 MPa estaba por encima del límite elástico, de modo que el pandeo lineal era inválido por partida doble — ni siquiera habría habido material elástico para llegar ahí.',
          en: 'You never finish a buckling calculation without looking at the stress. Here the service stress is $1{,}180{,}000/28{,}274 = 41.7$ MPa, comfortable against 235 MPa. But notice something interesting: the **classical** critical stress of 242 MPa sat above yield, so the linear buckling result was invalid twice over — there would not even have been elastic material left to get there.',
        },
        tex: '\\sigma_{\\mathrm{serv}} = 41.7\\ \\mathrm{MPa} \\ \\checkmark \\qquad\\text{pero}\\qquad \\sigma_{cr}^{\\,\\mathrm{clás}} = 242\\ \\mathrm{MPa} > \\sigma_y = 235\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Qué sembrar en el análisis no lineal', en: 'What to seed in the nonlinear analysis' },
        text: {
          es: 'Si quieres un número defendible en lugar de un factor empírico, hay que hacer el no lineal con imperfecciones. La amplitud se toma de la clase de calidad de fabricación: para soldadura normal (clase B del EN 1993-1-6), $w_0 \\approx 1.0\\,t$. Con $t = 3$ mm, se siembran **3 mm** con la forma del primer modo — que en un cilindro será un patrón de rombos o de arrugas axisimétricas cerca del borde.',
          en: 'If you want a defensible number instead of an empirical factor, you must run the nonlinear analysis with imperfections. The amplitude comes from the fabrication quality class: for normal welding (EN 1993-1-6 class B), $w_0 \\approx 1.0\\,t$. With $t = 3$ mm you seed **3 mm** in the shape of the first mode — which in a cylinder will be a diamond pattern or axisymmetric wrinkles near the edge.',
        },
        tex: 'w_0 = 1.0\\,t = 3\\ \\mathrm{mm} \\qquad \\mathbf{x}_{\\mathrm{imp}} = \\mathbf{x}_0 + 3\\,\\frac{\\{\\phi_1\\}}{\\lVert\\phi_1\\rVert_\\infty}',
      },
      {
        title: { es: 'Y pide varios modos', en: 'And ask for several modes' },
        text: {
          es: 'Antes de sembrar, mira la lista de valores propios. En un cilindro de $R/t = 500$ es normal encontrar quince modos entre $\\lambda = 5.80$ y $\\lambda = 5.95$: un *cluster*. Ese agrupamiento **es** la causa física de la sensibilidad a imperfecciones, porque cualquier desviación real excita varios modos simultáneamente y se acoplan. Si ves un cluster, siembra una combinación de modos, no solo el primero.',
          en: 'Before seeding, look at the eigenvalue list. In a cylinder at $R/t = 500$ it is normal to find fifteen modes between $\\lambda = 5.80$ and $\\lambda = 5.95$: a cluster. That clustering **is** the physical cause of imperfection sensitivity, because any real deviation excites several modes at once and they couple. If you see a cluster, seed a combination of modes, not just the first.',
        },
      },
      {
        title: { es: 'El veredicto', en: 'The verdict' },
        text: {
          es: 'La conclusión del compañero es incorrecta, aunque su modelo está bien construido. El error no está en el MEF: está en creer que un análisis de valores propios sobre geometría perfecta describe un silo soldado. Respuesta honesta: *el margen frente a pandeo está entre 1.5 y 2.0, no en 5.8; hace falta análisis no lineal con imperfecciones de 3 mm, y la tolerancia de planitud de la pared debe aparecer en el plano*.',
          en: 'The colleague’s conclusion is wrong, even though his model is well built. The error is not in the FEM: it is in believing an eigenvalue analysis on perfect geometry describes a welded silo. Honest answer: *the buckling margin is between 1.5 and 2.0, not 5.8; a nonlinear analysis with 3 mm imperfections is required, and the wall flatness tolerance must appear on the drawing*.',
        },
      },
    ],
    answer: {
      es: '$\\sigma_{cr}^{\\,\\text{clásico}} = 242$ MPa y $N_{cr} = 6845$ kN, que reproduce el $\\lambda_1 = 5.8$ del compañero. Con $R/t = 500$, el factor de la NASA SP-8007 vale $\\gamma = 0.322$, así que la capacidad realista es **2204 kN** y el margen verdadero **1.87**, no 5.8. Para el análisis no lineal se siembra $w_0 = 1.0\\,t = 3$ mm con la forma del primer modo (o de varios, por el cluster).',
      en: '$\\sigma_{cr}^{\\,\\text{classical}} = 242$ MPa and $N_{cr} = 6845$ kN, reproducing the colleague’s $\\lambda_1 = 5.8$. At $R/t = 500$ the NASA SP-8007 factor is $\\gamma = 0.322$, so realistic capacity is **2204 kN** and the true margin **1.87**, not 5.8. For the nonlinear run, seed $w_0 = 1.0\\,t = 3$ mm in the first mode shape (or several, given the cluster).',
    },
    answerTex: '\\gamma = 0.322, \\quad N_{cr}^{\\,\\mathrm{real}} = 2204\\ \\mathrm{kN}, \\quad n = 1.87',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-buck-load-multiplier',
    moduleId: 'buckling',
    lessonId: 'critical-load-factor',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 16,
    title: {
      es: 'Peso propio más carga variable: el valor propio que no responde a nada',
      en: 'Self-weight plus variable load: the eigenvalue that answers nothing',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un puntal de acero biarticulado de 4.0 m soporta una plataforma. La carga axial se compone de 80 kN permanentes — peso propio de la estructura superior, que no va a cambiar nunca — y de hasta 20 kN de sobrecarga de uso, que sí puede crecer. Se lanza un pandeo lineal con los 100 kN aplicados juntos y el solver devuelve $\\lambda_1 = 2.47$.',
          en: 'A 4.0 m pin-ended steel prop supports a platform. The axial load consists of 80 kN of permanent load — the self-weight of the structure above, which will never change — plus up to 20 kN of imposed load, which can grow. A linear buckling run with all 100 kN applied together returns $\\lambda_1 = 2.47$.',
        },
      },
      {
        kind: 'p',
        text: {
          es: '¿Qué significa realmente ese 2.47, y cuál es el número que de verdad hay que informar?',
          en: 'What does that 2.47 actually mean, and what is the number that should really be reported?',
        },
      },
    ],
    given: [
      { sym: 'L', value: '4.0\\,\\text{m}', desc: { es: 'Longitud entre articulaciones', en: 'Length between pins' } },
      { sym: 'I', value: '2.0\\times10^{6}\\,\\text{mm}^4', desc: { es: 'Inercia mínima de la sección', en: 'Minimum section inertia' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de elasticidad', en: 'Modulus of elasticity' } },
      { sym: 'G', value: '80\\,\\text{kN}', desc: { es: 'Carga permanente (constante)', en: 'Permanent load (constant)' } },
      { sym: 'Q', value: '20\\,\\text{kN}', desc: { es: 'Sobrecarga de uso (variable)', en: 'Imposed load (variable)' } },
    ],
    find: {
      es: 'La carga crítica del puntal, qué escenario físico describe $\\lambda_1 = 2.47$, el factor correcto sobre la carga variable, y cómo se plantea el análisis para obtenerlo.',
      en: 'The prop’s critical load, what physical scenario $\\lambda_1 = 2.47$ describes, the correct factor on the variable load, and how to pose the analysis to get it.',
    },
    steps: [
      {
        title: { es: 'Carga crítica a mano', en: 'Critical load by hand' },
        text: {
          es: 'Primero, verificamos lo que hizo el software. Biarticulado, $K = 1.0$:',
          en: 'First, verify what the software did. Pin-ended, $K = 1.0$:',
        },
        tex: 'P_{cr} = \\frac{\\pi^2 EI}{(KL)^2} = \\frac{\\pi^2 (200\\,000)(2.0\\times10^6)}{(4000)^2} = 246\\,740\\ \\mathrm{N} = 247\\ \\mathrm{kN}',
      },
      {
        title: { es: 'De dónde sale el 2.47', en: 'Where the 2.47 comes from' },
        text: {
          es: 'El valor propio es exactamente la carga crítica dividida por la carga total aplicada. El solver no se ha equivocado en nada: ha respondido fielmente a la pregunta que se le hizo.',
          en: 'The eigenvalue is exactly the critical load divided by the total applied load. The solver made no mistake whatsoever: it answered faithfully the question it was asked.',
        },
        tex: '\\lambda_1 = \\frac{P_{cr}}{G + Q} = \\frac{247}{100} = 2.47 \\ \\checkmark',
      },
      {
        title: { es: 'Pero ¿qué pregunta era ésa?', en: 'But what question was that?' },
        text: {
          es: 'Al escalar las dos cargas por igual, el solver ha calculado el colapso para un estado con **198 kN de carga permanente y 49 kN de sobrecarga**. Ese escenario no va a ocurrir jamás: el peso de la estructura superior no se multiplica por 2.47. El número es matemáticamente correcto y físicamente irrelevante.',
          en: 'By scaling both loads equally, the solver computed collapse for a state with **198 kN of permanent load and 49 kN of imposed load**. That scenario will never happen: the weight of the structure above does not multiply by 2.47. The number is mathematically correct and physically irrelevant.',
        },
        tex: '\\lambda_1 G = 2.47 \\times 80 = 198\\ \\mathrm{kN} \\quad (\\text{imposible}) \\qquad \\lambda_1 Q = 2.47 \\times 20 = 49\\ \\mathrm{kN}',
      },
      {
        title: { es: 'La pregunta correcta', en: 'The right question' },
        text: {
          es: 'Lo que un proyectista necesita saber es: *con el peso propio exactamente como es, ¿cuánto puede crecer la sobrecarga antes del colapso?* Eso exige declarar $G$ como carga constante (*preload* / *prestress*) y dejar que $\\lambda$ escale solo $Q$.',
          en: 'What a designer needs to know is: *with the self-weight exactly as it is, how far can the imposed load grow before collapse?* That requires declaring $G$ as a constant load (preload / prestress) and letting $\\lambda$ scale $Q$ only.',
        },
        tex: '\\Big([K] + [K_\\sigma(G)] + \\lambda[K_\\sigma(Q)]\\Big)\\{\\phi\\} = \\{0\\}',
      },
      {
        title: { es: 'Resolverlo', en: 'Solving it' },
        text: {
          es: 'En este caso, como ambas cargas son axiales sobre la misma barra, el resultado se puede obtener a mano: la inestabilidad ocurre cuando la **suma** alcanza 247 kN, de modo que la parte variable puede llegar a $247 - 80 = 167$ kN. Dividiendo por la sobrecarga de referencia:',
          en: 'Here, since both loads are axial on the same bar, the answer can be had by hand: instability occurs when the **sum** reaches 247 kN, so the variable part can reach $247 - 80 = 167$ kN. Dividing by the reference imposed load:',
        },
        tex: '\\lambda_1^{\\,\\text{correcto}} = \\frac{P_{cr} - G}{Q} = \\frac{247 - 80}{20} = 8.35',
      },
      {
        title: { es: 'Comparar las dos lecturas', en: 'Compare the two readings' },
        text: {
          es: '2.47 frente a 8.35: un factor de 3.4 de diferencia, con el mismo modelo, la misma malla y el mismo solver. Lo único que cambió fue **qué carga se dejó escalar**. En este ejemplo la lectura ingenua es conservadora, pero no siempre lo es: si la carga constante fuera de tracción (un tirante pretensado, un recipiente presurizado), escalarla por $\\lambda$ aumentaría ficticiamente la rigidez y el resultado sería **no conservador**.',
          en: '2.47 against 8.35: a factor of 3.4 apart, with the same model, the same mesh and the same solver. The only thing that changed was **which load was allowed to scale**. In this example the naive reading is conservative, but it is not always: if the constant load were tensile (a pre-tensioned rod, a pressurised vessel), scaling it by $\\lambda$ would fictitiously stiffen the structure and the result would be **non-conservative**.',
        },
      },
      {
        title: { es: 'Y la carga crítica sigue siendo la misma', en: 'And the critical load is still the same' },
        text: {
          es: 'Comprobación final que conviene incluir siempre en el informe, porque demuestra que las dos lecturas son coherentes: ambas apuntan a los mismos 247 kN de capacidad total. Lo que cambia no es la física, sino cómo se reparte el margen entre las cargas.',
          en: 'A final check worth putting in the report, because it shows the two readings are consistent: both point to the same 247 kN of total capacity. What changes is not the physics but how the margin is apportioned between the loads.',
        },
        tex: 'G + \\lambda_1^{\\,\\text{correcto}}\\,Q = 80 + 8.35(20) = 247\\ \\mathrm{kN} = P_{cr} \\ \\checkmark',
      },
      {
        title: { es: 'Último aviso', en: 'One last warning' },
        text: {
          es: 'Nada de esto arregla el hecho de que 247 kN es un límite superior elástico y perfecto. Antes de firmar hay que comprobar que $\\sigma_{cr} = P_{cr}/A$ no supera el límite elástico, y aplicar el margen que corresponda a la tipología. El tratamiento del preload corrige *la pregunta*; no corrige el optimismo del pandeo lineal.',
          en: 'None of this fixes the fact that 247 kN is a perfect, elastic upper bound. Before signing anything, check that $\\sigma_{cr} = P_{cr}/A$ does not exceed yield, and apply the margin appropriate to the structural type. Handling the preload fixes *the question*; it does not fix linear buckling’s optimism.',
        },
      },
    ],
    answer: {
      es: '$P_{cr} = 247$ kN. El $\\lambda_1 = 2.47$ describe un escenario imposible en el que el peso propio también se multiplica por 2.47 (198 kN). Declarando $G = 80$ kN como carga constante, el factor correcto sobre la sobrecarga es $\\lambda_1 = (247-80)/20 =$ **8.35**: la sobrecarga puede llegar a 167 kN. Ambas lecturas son coherentes con la misma capacidad total de 247 kN.',
      en: '$P_{cr} = 247$ kN. The $\\lambda_1 = 2.47$ describes an impossible scenario in which self-weight is also multiplied by 2.47 (198 kN). Declaring $G = 80$ kN as a constant load, the correct factor on the imposed load is $\\lambda_1 = (247-80)/20 =$ **8.35**: the imposed load can reach 167 kN. Both readings agree on the same 247 kN total capacity.',
    },
    answerTex: '\\lambda_1^{\\,\\text{correcto}} = \\frac{P_{cr}-G}{Q} = 8.35 \\quad\\text{frente a}\\quad 2.47',
  },
]
