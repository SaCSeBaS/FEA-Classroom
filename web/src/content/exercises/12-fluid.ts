import type { Exercise } from '../types'

export const fluidExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-cfd-reynolds-regime',
    moduleId: 'fluid',
    lessonId: 'navier-stokes',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 12,
    title: {
      es: 'Número de Reynolds y régimen de flujo',
      en: 'Reynolds number and flow regime',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Tres situaciones de flujo distintas. Calcula el número de Reynolds de cada una, decide el régimen y di qué consecuencia tiene para el modelo de CFD que montarías.',
          en: 'Three different flow situations. Compute the Reynolds number of each, decide the regime, and state what it implies for the CFD model you would build.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Agua a 20 °C por una tubería de $D = 50$ mm a $V = 1.2$ m/s.',
            en: 'Water at 20 °C in a $D = 50$ mm pipe at $V = 1.2$ m/s.',
          },
          {
            es: 'Aceite SAE 30 por la **misma** tubería y a la **misma** velocidad.',
            en: 'SAE 30 oil in the **same** pipe at the **same** velocity.',
          },
          {
            es: 'Aire a 20 °C sobre una placa plana, evaluado a $x = 0.20$ m del borde de ataque, con $U_\\infty = 30$ m/s.',
            en: 'Air at 20 °C over a flat plate, evaluated at $x = 0.20$ m from the leading edge, with $U_\\infty = 30$ m/s.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        text: {
          es: 'Este cálculo son dos minutos y debe hacerse **antes** de abrir el mallador. Determina el modelo de turbulencia, el número de capas de inflación y si el caso es estacionario.',
          en: 'This calculation takes two minutes and must be done **before** opening the mesher. It decides the turbulence model, the inflation layer count, and whether the case is steady at all.',
        },
      },
    ],
    given: [
      { sym: '\\rho_{H_2O}', value: '998\\,\\mathrm{kg/m^3}', desc: { es: 'Densidad del agua a 20 °C', en: 'Water density at 20 °C' } },
      { sym: '\\mu_{H_2O}', value: '1.002\\times10^{-3}\\,\\mathrm{Pa\\,s}', desc: { es: 'Viscosidad del agua a 20 °C', en: 'Water viscosity at 20 °C' } },
      { sym: '\\rho_{oil}', value: '890\\,\\mathrm{kg/m^3}', desc: { es: 'Densidad del aceite SAE 30', en: 'SAE 30 oil density' } },
      { sym: '\\mu_{oil}', value: '0.29\\,\\mathrm{Pa\\,s}', desc: { es: 'Viscosidad del aceite SAE 30', en: 'SAE 30 oil viscosity' } },
      { sym: '\\nu_{air}', value: '1.51\\times10^{-5}\\,\\mathrm{m^2/s}', desc: { es: 'Viscosidad cinemática del aire a 20 °C', en: 'Air kinematic viscosity at 20 °C' } },
    ],
    find: {
      es: 'El número de Reynolds y el régimen de cada caso, y la implicación práctica para el modelo.',
      en: 'The Reynolds number and regime of each case, and the practical implication for the model.',
    },
    steps: [
      {
        title: { es: 'Caso 1 — agua en tubería', en: 'Case 1 — water in a pipe' },
        text: {
          es: 'En flujo interno la longitud característica es el **diámetro**. El criterio de transición en tubería es $\\mathrm{Re}_D > 4000$.',
          en: 'In internal flow the characteristic length is the **diameter**. The pipe transition criterion is $\\mathrm{Re}_D > 4000$.',
        },
        tex: '\\mathrm{Re}_D = \\frac{\\rho V D}{\\mu} = \\frac{998 \\times 1.2 \\times 0.050}{1.002\\times10^{-3}} = 5.98\\times10^{4}',
      },
      {
        title: { es: 'Interpretación del caso 1', en: 'Reading case 1' },
        text: {
          es: '$5.98\\times10^{4} \\gg 4000$: **plenamente turbulento**, y además bien dentro del régimen donde las correlaciones clásicas son fiables. Necesitas modelo de turbulencia y tratamiento de pared; un caso estacionario con $k$-$\\omega$ SST es una elección razonable.',
          en: '$5.98\\times10^{4} \\gg 4000$: **fully turbulent**, and comfortably inside the range where the classical correlations are reliable. You need a turbulence model and a wall treatment; a steady case with $k$-$\\omega$ SST is a sensible choice.',
        },
      },
      {
        title: { es: 'Caso 2 — aceite en la misma tubería', en: 'Case 2 — oil in the same pipe' },
        text: {
          es: 'Misma geometría y misma velocidad, pero la viscosidad es casi **290 veces mayor**. El efecto sobre el régimen es dramático.',
          en: 'Same geometry and same velocity, but the viscosity is almost **290 times larger**. The effect on the regime is dramatic.',
        },
        tex: '\\mathrm{Re}_D = \\frac{890 \\times 1.2 \\times 0.050}{0.29} = 184',
      },
      {
        title: { es: 'Interpretación del caso 2', en: 'Reading case 2' },
        text: {
          es: '$184 \\ll 2300$: **laminar**. Aquí **no debes activar ningún modelo de turbulencia** — hacerlo añadiría una viscosidad turbulenta espuria y sobreestimaría la pérdida de carga. La lección es que el régimen no lo fija la geometría ni la velocidad por separado: lo fija la combinación, y el fluido pesa tanto como el resto.',
          en: '$184 \\ll 2300$: **laminar**. Here you must **not** switch on a turbulence model — doing so would add a spurious eddy viscosity and overestimate the pressure drop. The lesson is that the regime is set neither by geometry nor by velocity alone: it is the combination, and the fluid matters as much as anything else.',
        },
      },
      {
        title: { es: 'Caso 3 — aire sobre placa plana', en: 'Case 3 — air over a flat plate' },
        text: {
          es: 'En flujo externo sobre placa, la longitud característica es la **distancia al borde de ataque**, no la longitud total. El criterio de transición es $\\mathrm{Re}_x \\approx 5\\times10^{5}$.',
          en: 'In external flow over a plate, the characteristic length is the **distance from the leading edge**, not the total length. The transition criterion is $\\mathrm{Re}_x \\approx 5\\times10^{5}$.',
        },
        tex: '\\mathrm{Re}_x = \\frac{U_\\infty x}{\\nu} = \\frac{30 \\times 0.20}{1.51\\times10^{-5}} = 3.97\\times10^{5}',
      },
      {
        title: { es: 'Interpretación del caso 3 — el caso incómodo', en: 'Reading case 3 — the awkward one' },
        text: {
          es: '$3.97\\times10^{5}$ está **justo por debajo** del crítico: es un punto de **transición**, exactamente la franja que ningún modelo RANS estándar predice bien. Un $k$-$\\varepsilon$ o un SST sin modelo de transición asumirá turbulencia desde el borde de ataque y sobreestimará la fricción; un cálculo laminar la subestimará. Si el resultado que buscas es el arrastre, necesitas un modelo de transición ($\\gamma$-$\\mathrm{Re}_\\theta$) o declarar la limitación en el informe.',
          en: '$3.97\\times10^{5}$ sits **just below** critical: this is a **transitional** point, exactly the band no standard RANS model predicts well. A $k$-$\\varepsilon$ or SST without a transition model will assume turbulence from the leading edge and overestimate friction; a laminar run will underestimate it. If drag is what you are after, you need a transition model ($\\gamma$-$\\mathrm{Re}_\\theta$) or you must declare the limitation in the report.',
        },
      },
      {
        title: { es: 'Qué deberías llevarte', en: 'What to take away' },
        text: {
          es: 'Tres números, tres decisiones de modelado completamente distintas, y ninguna malla construida todavía. Fíjate además en que el caso 3 cambia de régimen a lo largo de la propia placa: a $x = 0.5$ m ya sería $\\mathrm{Re}_x \\approx 10^{6}$, turbulento. **El régimen puede ser una función de la posición**, no una propiedad del caso.',
          en: 'Three numbers, three completely different modelling decisions, and no mesh built yet. Note too that case 3 changes regime along the plate itself: at $x = 0.5$ m it would already be $\\mathrm{Re}_x \\approx 10^{6}$, turbulent. **The regime can be a function of position**, not a property of the case.',
        },
      },
    ],
    answer: {
      es: '**1.** $\\mathrm{Re}_D = 5.98\\times10^{4}$, turbulento → modelo de turbulencia obligatorio. **2.** $\\mathrm{Re}_D = 184$, laminar → sin modelo de turbulencia. **3.** $\\mathrm{Re}_x = 3.97\\times10^{5}$, transicional → ningún RANS estándar es fiable aquí.',
      en: '**1.** $\\mathrm{Re}_D = 5.98\\times10^{4}$, turbulent → turbulence model mandatory. **2.** $\\mathrm{Re}_D = 184$, laminar → no turbulence model. **3.** $\\mathrm{Re}_x = 3.97\\times10^{5}$, transitional → no standard RANS is reliable here.',
    },
    answerTex: '\\mathrm{Re}_1 = 5.98\\times10^{4}, \\quad \\mathrm{Re}_2 = 184, \\quad \\mathrm{Re}_3 = 3.97\\times10^{5}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-cfd-first-cell-height',
    moduleId: 'fluid',
    lessonId: 'boundary-layer-yplus',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 22,
    title: {
      es: 'Dimensionar la capa de inflación para y⁺ = 1',
      en: 'Sizing the inflation layer for y⁺ = 1',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Vas a simular el flujo de aire sobre una placa plana de 1.5 m de longitud a 25 m/s, con un modelo $k$-$\\omega$ SST que resuelve la pared. Dimensiona la capa de inflación completa: altura de la primera celda, número de capas y espesor total que debe cubrir.',
          en: 'You are to simulate air flow over a 1.5 m flat plate at 25 m/s with a wall-resolving $k$-$\\omega$ SST model. Size the complete inflation layer: first cell height, layer count, and the total thickness it must cover.',
        },
      },
      {
        kind: 'callout',
        tone: 'warning',
        text: {
          es: 'Dos trampas en este problema: el factor 2 entre la distancia al centroide y la altura de celda, y la tentación de parar cuando has calculado la primera celda sin comprobar que la pila completa cubre la capa límite.',
          en: 'Two traps here: the factor of 2 between centroid distance and cell height, and the temptation to stop once the first cell is computed without checking that the full stack covers the boundary layer.',
        },
      },
    ],
    given: [
      { sym: 'U_\\infty', value: '25\\,\\mathrm{m/s}', desc: { es: 'Velocidad de la corriente libre', en: 'Free-stream velocity' } },
      { sym: 'L', value: '1.5\\,\\mathrm{m}', desc: { es: 'Longitud de la placa', en: 'Plate length' } },
      { sym: '\\rho', value: '1.225\\,\\mathrm{kg/m^3}', desc: { es: 'Densidad del aire', en: 'Air density' } },
      { sym: '\\nu', value: '1.5\\times10^{-5}\\,\\mathrm{m^2/s}', desc: { es: 'Viscosidad cinemática del aire', en: 'Air kinematic viscosity' } },
      { sym: 'y^{+}', value: '1', desc: { es: 'Objetivo de distancia adimensional a la pared', en: 'Target dimensionless wall distance' } },
      { sym: 'g', value: '1.20', desc: { es: 'Tasa de crecimiento entre capas', en: 'Growth rate between layers' } },
    ],
    find: {
      es: 'La altura $\\Delta y_1$ de la primera celda, el espesor de capa límite $\\delta$ al final de la placa y el número de capas de inflación necesario.',
      en: 'The first cell height $\\Delta y_1$, the boundary layer thickness $\\delta$ at the end of the plate, and the number of inflation layers required.',
    },
    steps: [
      {
        title: { es: 'Número de Reynolds de la placa', en: 'Plate Reynolds number' },
        text: {
          es: 'Con la longitud total, que es donde la capa límite es más gruesa y donde la fricción es menor. Dimensionamos para el caso más exigente en espesor.',
          en: 'Using the full length, where the boundary layer is thickest and the friction lowest. We size for the most demanding case in thickness.',
        },
        tex: '\\mathrm{Re}_L = \\frac{U_\\infty L}{\\nu} = \\frac{25 \\times 1.5}{1.5\\times10^{-5}} = 2.5\\times10^{6}',
      },
      {
        title: { es: 'Coeficiente de fricción', en: 'Skin friction coefficient' },
        text: {
          es: 'Correlación de Schlichting para placa plana turbulenta. Necesitamos $\\mathrm{Re}_L^{1/5} = (2.5\\times10^{6})^{0.2} = 19.04$.',
          en: 'Schlichting’s correlation for a turbulent flat plate. We need $\\mathrm{Re}_L^{1/5} = (2.5\\times10^{6})^{0.2} = 19.04$.',
        },
        tex: 'C_f = 0.058\\,\\mathrm{Re}_L^{-1/5} = \\frac{0.058}{19.04} = 3.05\\times10^{-3}',
      },
      {
        title: { es: 'Esfuerzo cortante y velocidad de fricción', en: 'Wall shear stress and friction velocity' },
        text: {
          es: 'Comprueba el orden de magnitud: $u_\\tau / U_\\infty = 0.976/25 = 0.039$, dentro del 3–5 % típico. Si te sale fuera de ese rango, revisa el cálculo antes de seguir.',
          en: 'Sanity-check the magnitude: $u_\\tau / U_\\infty = 0.976/25 = 0.039$, inside the typical 3–5 %. If you land outside that range, re-check before going on.',
        },
        tex: '\\tau_w = \\tfrac{1}{2} C_f \\rho U_\\infty^{2} = 0.5 \\times 3.05\\times10^{-3} \\times 1.225 \\times 625 = 1.17\\ \\mathrm{Pa} \\;\\Rightarrow\\; u_\\tau = \\sqrt{\\tfrac{1.17}{1.225}} = 0.976\\ \\mathrm{m/s}',
      },
      {
        title: { es: 'Distancia al centroide de la primera celda', en: 'First cell centroid distance' },
        text: {
          es: 'Invertimos la definición de $y^+$ con el objetivo $y^+ = 1$. Éste es el valor que el solver usará, **no** la altura de la celda.',
          en: 'Invert the definition of $y^+$ with the target $y^+ = 1$. This is the value the solver uses — **not** the cell height.',
        },
        tex: 'y = \\frac{y^{+}\\nu}{u_\\tau} = \\frac{1 \\times 1.5\\times10^{-5}}{0.976} = 1.54\\times10^{-5}\\ \\mathrm{m} = 15.4\\ \\mu\\mathrm{m}',
      },
      {
        title: { es: 'Altura de la primera celda', en: 'First cell height' },
        text: {
          es: 'El centroide de una celda prismática está a media altura, así que la celda debe medir el doble. **Éste es el número que se introduce en el mallador.** Olvidar este factor 2 es el error más repetido del CFD: tendrías $y^+ \\approx 0.5$ (caro, pero inofensivo) o $y^+ \\approx 2$ (aceptable), según en qué dirección lo cometas — pero cometido sobre un objetivo de $y^+ = 30$, te deja en plena capa de transición.',
          en: 'A prism cell’s centroid sits at half its height, so the cell must be twice as tall. **This is the number you type into the mesher.** Forgetting this factor of 2 is the most repeated error in CFD: it leaves you at $y^+ \\approx 0.5$ (expensive but harmless) or $y^+ \\approx 2$ (acceptable) depending on which way you err — but made on a $y^+ = 30$ target, it drops you squarely into the buffer layer.',
        },
        tex: '\\Delta y_1 = 2y = 3.07\\times10^{-5}\\ \\mathrm{m} = 0.031\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Espesor de la capa límite a cubrir', en: 'Boundary layer thickness to cover' },
        text: {
          es: 'La pila de inflación debe llegar al menos hasta aquí. Observa la escala del problema: la primera celda mide 0.031 mm y la capa límite 29 mm — **tres órdenes de magnitud**. Por eso hace falta crecimiento geométrico.',
          en: 'The inflation stack must reach at least this far. Note the scale of the problem: the first cell is 0.031 mm and the boundary layer 29 mm — **three orders of magnitude**. That is why geometric growth is needed.',
        },
        tex: '\\delta \\approx \\frac{0.37\\,L}{\\mathrm{Re}_L^{1/5}} = \\frac{0.37 \\times 1.5}{19.04} = 0.0291\\ \\mathrm{m} = 29.1\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Número de capas necesario', en: 'Required number of layers' },
        text: {
          es: 'Despejamos $n$ de la suma geométrica igualada a $\\delta$. Con $g = 1.20$: necesitamos $g^{n} \\ge 1 + \\delta(g-1)/\\Delta y_1 = 1 + 0.0291 \\times 0.2 / 3.07\\times10^{-5} = 190.6$, luego $n \\ge \\ln(190.6)/\\ln(1.2) = 5.250/0.1823 = 28.8$.',
          en: 'Solve for $n$ from the geometric sum set equal to $\\delta$. With $g = 1.20$: we need $g^{n} \\ge 1 + \\delta(g-1)/\\Delta y_1 = 1 + 0.0291 \\times 0.2 / 3.07\\times10^{-5} = 190.6$, hence $n \\ge \\ln(190.6)/\\ln(1.2) = 5.250/0.1823 = 28.8$.',
        },
        tex: 'h_{\\text{total}} = \\Delta y_1 \\frac{g^{n}-1}{g-1} \\ge \\delta \\;\\Longrightarrow\\; n = 29\\ \\text{capas}',
      },
      {
        title: { es: 'Comprobar la transición al núcleo', en: 'Check the transition to the core' },
        text: {
          es: 'La última capa mide $\\Delta y_1 g^{28} = 3.07\\times10^{-5} \\times 1.2^{28} = 5.9$ mm. El tetraedro adyacente debería medir del orden de 6–9 mm; si tu tamaño global es de 50 mm, tienes un salto de 1:8 justo donde la malla debe ser más limpia. Añade un refinamiento de volumen en la estela o reduce el crecimiento.',
          en: 'The last layer is $\\Delta y_1 g^{28} = 3.07\\times10^{-5} \\times 1.2^{28} = 5.9$ mm. The adjacent tetrahedron should be around 6–9 mm; if your global size is 50 mm you have a 1:8 jump exactly where the mesh must be cleanest. Add a volume refinement in the wake, or reduce the growth rate.',
        },
      },
      {
        title: { es: 'Y después de resolver', en: 'And after solving' },
        text: {
          es: 'Grafica el $y^+$ real sobre toda la placa. Cerca del borde de ataque $u_\\tau$ es **mucho mayor** que el promedio que usamos, así que ahí el $y^+$ puede salir 3 o 4 veces mayor que el objetivo. Si eso te saca de la subcapa viscosa en una zona que importa, refina localmente esa región.',
          en: 'Plot the actual $y^+$ over the whole plate. Near the leading edge $u_\\tau$ is **much larger** than the average we used, so $y^+$ there can come out 3 or 4 times the target. If that pushes you out of the viscous sublayer in a region that matters, refine that region locally.',
        },
      },
    ],
    answer: {
      es: '$\\Delta y_1 = 0.031$ mm (centroide a 15.4 µm), $\\delta = 29.1$ mm y **29 capas** de inflación con crecimiento 1.20. La última capa mide 5.9 mm, así que el tamaño de celda adyacente debería rondar los 6–9 mm.',
      en: '$\\Delta y_1 = 0.031$ mm (centroid at 15.4 µm), $\\delta = 29.1$ mm, and **29 inflation layers** at a growth rate of 1.20. The last layer is 5.9 mm, so the adjacent cell size should be around 6–9 mm.',
    },
    answerTex: '\\Delta y_1 = 3.07\\times10^{-5}\\ \\mathrm{m}, \\quad \\delta = 29.1\\ \\mathrm{mm}, \\quad n = 29',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-cfd-yplus-check',
    moduleId: 'fluid',
    lessonId: 'boundary-layer-yplus',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 14,
    title: {
      es: 'Auditar tres mallas candidatas por su y⁺',
      en: 'Auditing three candidate meshes by their y⁺',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Sobre la misma placa plana del problema anterior ($u_\\tau = 0.976$ m/s, $\\nu = 1.5\\times10^{-5}$ m²/s), tres compañeros han propuesto tres mallas con alturas de primera celda distintas. Calcula el $y^+$ de cada una, clasifícala y di cuál es utilizable y con qué modelo.',
          en: 'On the same flat plate as the previous problem ($u_\\tau = 0.976$ m/s, $\\nu = 1.5\\times10^{-5}$ m²/s), three colleagues propose three meshes with different first cell heights. Compute the $y^+$ of each, classify it, and say which is usable and with which model.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Malla', en: 'Mesh' },
          { es: 'Altura de la primera celda $\\Delta y_1$', en: 'First cell height $\\Delta y_1$' },
        ],
        rows: [
          [{ es: 'A', en: 'A' }, { es: '0.03 mm', en: '0.03 mm' }],
          [{ es: 'B', en: 'B' }, { es: '0.30 mm', en: '0.30 mm' }],
          [{ es: 'C', en: 'C' }, { es: '1.20 mm', en: '1.20 mm' }],
        ],
      },
    ],
    given: [
      { sym: 'u_\\tau', value: '0.976\\,\\mathrm{m/s}', desc: { es: 'Velocidad de fricción (del problema anterior)', en: 'Friction velocity (from the previous problem)' } },
      { sym: '\\nu', value: '1.5\\times10^{-5}\\,\\mathrm{m^2/s}', desc: { es: 'Viscosidad cinemática del aire', en: 'Air kinematic viscosity' } },
    ],
    find: {
      es: 'El $y^+$ de cada malla, su clasificación por capas y la recomendación de uso.',
      en: 'The $y^+$ of each mesh, its layer classification, and a usage recommendation.',
    },
    steps: [
      {
        title: { es: 'Construir el factor de conversión', en: 'Build the conversion factor' },
        text: {
          es: 'Como $u_\\tau$ y $\\nu$ son comunes a las tres mallas, conviene calcular una sola vez el factor que convierte metros en $y^+$. Recuerda que $y$ es la **mitad** de la altura de celda.',
          en: 'Since $u_\\tau$ and $\\nu$ are common to all three meshes, compute once the factor converting metres into $y^+$. Remember $y$ is **half** the cell height.',
        },
        tex: 'y^{+} = \\frac{u_\\tau}{\\nu}\\,y = \\frac{0.976}{1.5\\times10^{-5}}\\,y = 6.51\\times10^{4}\\,y \\quad [y \\text{ en m}]',
      },
      {
        title: { es: 'Malla A', en: 'Mesh A' },
        text: {
          es: 'Centroide en $y = 0.015$ mm $= 1.5\\times10^{-5}$ m. Cae en la **subcapa viscosa**: es la estrategia de resolver la pared, válida con $k$-$\\omega$, SST, Spalart-Allmaras o LES.',
          en: 'Centroid at $y = 0.015$ mm $= 1.5\\times10^{-5}$ m. It lands in the **viscous sublayer**: this is the wall-resolving strategy, valid with $k$-$\\omega$, SST, Spalart–Allmaras or LES.',
        },
        tex: 'y^{+}_A = 6.51\\times10^{4} \\times 1.5\\times10^{-5} = 0.98 \\;\\approx\\; 1 \\quad \\checkmark',
      },
      {
        title: { es: 'Malla B', en: 'Mesh B' },
        text: {
          es: 'Centroide en $y = 0.15$ mm. Cae de lleno en la **capa de transición** ($5 < y^+ < 30$). Aquí no vale ni $u^+ = y^+$ ni la ley logarítmica: el solver aplicará una de las dos y estará equivocado. **Esta malla es inutilizable**, y lo más perverso es que es *más fina* que la C, que sí sirve.',
          en: 'Centroid at $y = 0.15$ mm. It falls squarely in the **buffer layer** ($5 < y^+ < 30$). Neither $u^+ = y^+$ nor the log law holds here: the solver will apply one of them and be wrong. **This mesh is unusable** — and the perverse part is that it is *finer* than C, which works.',
        },
        tex: 'y^{+}_B = 6.51\\times10^{4} \\times 1.5\\times10^{-4} = 9.8 \\quad \\times',
      },
      {
        title: { es: 'Malla C', en: 'Mesh C' },
        text: {
          es: 'Centroide en $y = 0.60$ mm. Cae en la **capa logarítmica**, dentro del rango 30–300: es la estrategia de funciones de pared, perfectamente válida con $k$-$\\varepsilon$ y tratamiento de pared estándar.',
          en: 'Centroid at $y = 0.60$ mm. It lands in the **log layer**, inside the 30–300 range: this is the wall-function strategy, perfectly valid with $k$-$\\varepsilon$ and a standard wall treatment.',
        },
        tex: 'y^{+}_C = 6.51\\times10^{4} \\times 6.0\\times10^{-4} = 39.1 \\quad \\checkmark',
      },
      {
        title: { es: 'La conclusión que importa', en: 'The conclusion that matters' },
        text: {
          es: 'Ordenadas por finura: A (0.03 mm) < B (0.30 mm) < C (1.20 mm). Ordenadas por utilidad: A ✓, B ✗, C ✓. **Refinar desde la malla C hasta la B empeora el resultado.** Es la única situación de todo el curso donde eso ocurre, y es la razón por la que $y^+$ no es un detalle de experto sino una comprobación obligatoria.',
          en: 'Sorted by fineness: A (0.03 mm) < B (0.30 mm) < C (1.20 mm). Sorted by usefulness: A ✓, B ✗, C ✓. **Refining from mesh C to mesh B makes the answer worse.** It is the only situation in this whole course where that happens, and it is why $y^+$ is not an expert’s detail but a mandatory check.',
        },
      },
      {
        title: { es: 'Elegir entre A y C', en: 'Choosing between A and C' },
        text: {
          es: 'Si la pregunta es la fricción, la separación o la transferencia de calor: **A**, con SST. Si la pregunta es la pérdida de carga global en un conducto con flujo adherido y tienes un presupuesto de celdas limitado: **C**, con $k$-$\\varepsilon$ y funciones de pared. Lo que no puedes hacer es elegir A y luego usar $k$-$\\varepsilon$ con funciones de pared estándar: el modelo y la malla tienen que ser coherentes.',
          en: 'If the question is friction, separation or heat transfer: **A**, with SST. If the question is global pressure drop in a duct with attached flow and your cell budget is tight: **C**, with $k$-$\\varepsilon$ and wall functions. What you cannot do is pick A and then run $k$-$\\varepsilon$ with standard wall functions: model and mesh must be consistent.',
        },
      },
    ],
    answer: {
      es: '**A:** $y^+ = 0.98$, subcapa viscosa, válida resolviendo la pared (SST, $k$-$\\omega$, LES). **B:** $y^+ = 9.8$, capa de transición, **inutilizable con cualquier modelo**. **C:** $y^+ = 39$, capa logarítmica, válida con funciones de pared ($k$-$\\varepsilon$).',
      en: '**A:** $y^+ = 0.98$, viscous sublayer, valid for wall resolution (SST, $k$-$\\omega$, LES). **B:** $y^+ = 9.8$, buffer layer, **unusable with any model**. **C:** $y^+ = 39$, log layer, valid with wall functions ($k$-$\\varepsilon$).',
    },
    answerTex: 'y^{+}_A = 0.98, \\quad y^{+}_B = 9.8\\;(\\times), \\quad y^{+}_C = 39.1',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-cfd-dns-cost',
    moduleId: 'fluid',
    lessonId: 'turbulence-models',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 16,
    title: {
      es: 'El costo de una DNS, en números',
      en: 'The cost of a DNS, in numbers',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un grupo de investigación publicó una DNS de flujo en canal a $\\mathrm{Re} = 5\\,000$ que usó $2\\times10^{7}$ celdas. Tu jefe pregunta si se podría hacer lo mismo para el conducto de admisión de un motor, donde $\\mathrm{Re} = 5\\times10^{5}$.',
          en: 'A research group published a DNS of channel flow at $\\mathrm{Re} = 5{,}000$ using $2\\times10^{7}$ cells. Your manager asks whether the same could be done for an engine intake duct, where $\\mathrm{Re} = 5\\times10^{5}$.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Estima el número de celdas que necesitaría la DNS del conducto.',
            en: 'Estimate the cell count the duct DNS would require.',
          },
          {
            es: 'Suponiendo 200 bytes de memoria por celda y por instante guardado, estima la memoria de **una sola** instantánea de la solución.',
            en: 'Assuming 200 bytes of memory per cell per stored instant, estimate the memory for **a single** solution snapshot.',
          },
          {
            es: 'Estima el factor por el que crece el costo total de cómputo, sabiendo que el paso de tiempo también debe reducirse con el Reynolds.',
            en: 'Estimate the factor by which the total compute cost grows, knowing the time step must also shrink with Reynolds number.',
          },
          {
            es: 'Un RANS estacionario del mismo conducto con SST necesita unos $5\\times10^{6}$ celdas. Redacta en dos frases la respuesta que le darías a tu jefe.',
            en: 'A steady RANS of the same duct with SST needs about $5\\times10^{6}$ cells. Write, in two sentences, the answer you would give your manager.',
          },
        ],
      },
    ],
    given: [
      { sym: 'N_1', value: '2\\times10^{7}', desc: { es: 'Celdas de la DNS publicada', en: 'Cells in the published DNS' } },
      { sym: '\\mathrm{Re}_1', value: '5\\,000', desc: { es: 'Reynolds de la DNS publicada', en: 'Reynolds number of the published DNS' } },
      { sym: '\\mathrm{Re}_2', value: '5\\times10^{5}', desc: { es: 'Reynolds del conducto de admisión', en: 'Reynolds number of the intake duct' } },
    ],
    find: {
      es: 'Celdas, memoria por instantánea, factor de costo total y la recomendación.',
      en: 'Cell count, memory per snapshot, total cost factor, and the recommendation.',
    },
    hints: [
      {
        es: 'El número de celdas de una DNS escala como $N \\propto \\mathrm{Re}^{9/4}$, porque la separación de escalas $L/\\eta \\sim \\mathrm{Re}^{3/4}$ se eleva al cubo en 3D.',
        en: 'DNS cell count scales as $N \\propto \\mathrm{Re}^{9/4}$, because the scale separation $L/\\eta \\sim \\mathrm{Re}^{3/4}$ is cubed in 3-D.',
      },
      {
        es: 'La razón de Reynolds es exactamente 100. Calcula $100^{9/4}$ como $10^{4.5}$.',
        en: 'The Reynolds ratio is exactly 100. Compute $100^{9/4}$ as $10^{4.5}$.',
      },
      {
        es: 'El paso de tiempo admisible escala como $\\Delta t \\propto \\mathrm{Re}^{-1/2}$, y el número de pasos como su inversa. Combinado con las celdas, el costo total escala como $\\mathrm{Re}^{11/4}$, cercano a $\\mathrm{Re}^{3}$.',
        en: 'The admissible time step scales as $\\Delta t \\propto \\mathrm{Re}^{-1/2}$, and the step count as its inverse. Combined with the cell count, total cost scales as $\\mathrm{Re}^{11/4}$, close to $\\mathrm{Re}^{3}$.',
      },
      {
        es: 'Para la última parte: no se trata de decir «no se puede», sino de dar un número que cierre la discusión y proponer la alternativa correcta.',
        en: 'For the last part: the point is not to say “it can’t be done”, but to give a number that closes the discussion and propose the right alternative.',
      },
    ],
    answer: {
      es: '**1.** $N_2 = 2\\times10^{7} \\times 100^{9/4} = 2\\times10^{7} \\times 3.16\\times10^{4} = 6.3\\times10^{11}$ celdas, unas 630 000 millones. **2.** $6.3\\times10^{11} \\times 200$ B $= 1.3\\times10^{14}$ B $\\approx$ **126 TB por instantánea**, y una DNS necesita miles de instantáneas para extraer estadísticas. **3.** El costo total crece como $\\mathrm{Re}^{11/4}$, es decir $100^{2.75} = 10^{5.5} \\approx 3\\times10^{5}$: **unas 300 000 veces** más caro. **4.** «Una DNS de este conducto necesitaría $6\\times10^{11}$ celdas y unos 126 TB sólo para guardar un instante; está fuera de alcance en varios órdenes de magnitud. Con un RANS SST de $5\\times10^{6}$ celdas — cinco órdenes de magnitud menos — obtenemos el campo medio, que es lo que la pregunta de diseño necesita; si hiciera falta el contenido transitorio, lo razonable sería un DES, no una DNS.»',
      en: '**1.** $N_2 = 2\\times10^{7} \\times 100^{9/4} = 2\\times10^{7} \\times 3.16\\times10^{4} = 6.3\\times10^{11}$ cells, about 630 billion. **2.** $6.3\\times10^{11} \\times 200$ B $= 1.3\\times10^{14}$ B $\\approx$ **126 TB per snapshot**, and a DNS needs thousands of snapshots to extract statistics. **3.** Total cost grows as $\\mathrm{Re}^{11/4}$, i.e. $100^{2.75} = 10^{5.5} \\approx 3\\times10^{5}$: **about 300,000 times** more expensive. **4.** “A DNS of this duct would need $6\\times10^{11}$ cells and roughly 126 TB just to store one instant; it is out of reach by several orders of magnitude. A SST RANS with $5\\times10^{6}$ cells — five orders of magnitude fewer — gives us the mean field, which is what the design question needs; if unsteady content were required, the sensible route is DES, not DNS.”',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-cfd-fsi-choice',
    moduleId: 'fluid',
    lessonId: 'fluid-structure-interaction',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: {
      es: '¿Unidireccional o bidireccional?',
      en: 'One-way or two-way?',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada uno de los cuatro casos siguientes, decide si basta un acoplamiento unidireccional o hace falta bidireccional, justifica con un criterio cuantitativo cuando puedas, y señala si esperarías problemas de masa añadida.',
          en: 'For each of the four cases below, decide whether one-way coupling suffices or two-way is required, justify with a quantitative criterion where you can, and flag whether you would expect added-mass trouble.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Un soporte de acero ($\\rho_s = 7850$) de 15 mm de espesor dentro de un conducto de aire ($\\rho_f = 1.2$) a 20 m/s. La flecha calculada en un cálculo unidireccional es de 0.02 mm y el conducto mide 300 mm.',
            en: 'A 15 mm thick steel bracket ($\\rho_s = 7850$) inside an air duct ($\\rho_f = 1.2$) at 20 m/s. A one-way calculation gives a deflection of 0.02 mm, and the duct is 300 mm across.',
          },
          {
            es: 'Una tubería de aluminio ($\\rho_s = 2700$) de pared delgada, esbeltez $L/h \\approx 80$, que transporta agua ($\\rho_f = 998$) con golpes de ariete.',
            en: 'A thin-walled aluminium pipe ($\\rho_s = 2700$), slenderness $L/h \\approx 80$, carrying water ($\\rho_f = 998$) with water-hammer events.',
          },
          {
            es: 'Un mástil cilíndrico de acero de $D = 120$ mm y primera frecuencia natural $f_1 = 7.2$ Hz, expuesto a un viento de 4.5 m/s. La flecha estática es 1.5 mm sobre 6 m de altura.',
            en: 'A steel cylindrical mast, $D = 120$ mm, first natural frequency $f_1 = 7.2$ Hz, exposed to a 4.5 m/s wind. The static deflection is 1.5 mm over 6 m of height.',
          },
          {
            es: 'Una lengüeta de válvula de acero de 0.25 mm de espesor en un compresor, que se abre 1.2 mm en un paso de 1.5 mm, con el flujo de refrigerante pasando por debajo.',
            en: 'A 0.25 mm thick steel reed valve in a compressor, opening 1.2 mm in a 1.5 mm gap, with refrigerant flowing underneath.',
          },
        ],
      },
    ],
    find: {
      es: 'Para cada caso: tipo de acoplamiento, criterio usado y riesgo de masa añadida.',
      en: 'For each case: coupling type, criterion used, and added-mass risk.',
    },
    hints: [
      {
        es: 'El criterio básico es comparar el desplazamiento con una dimensión característica del paso de flujo. Por debajo del 1–2 %, el unidireccional basta.',
        en: 'The basic criterion compares the displacement with a characteristic dimension of the flow passage. Below 1–2 %, one-way suffices.',
      },
      {
        es: 'El criterio de desplazamiento **no** es suficiente si el movimiento es oscilatorio y resonante. Calcula el número de Strouhal del caso 3: $\\mathrm{St} \\approx 0.21$ para un cilindro.',
        en: 'The displacement criterion is **not** sufficient when the motion is oscillatory and resonant. Compute the Strouhal number of case 3: $\\mathrm{St} \\approx 0.21$ for a cylinder.',
      },
      {
        es: 'Para la masa añadida, mira la razón $\\rho_f/\\rho_s$ multiplicada por la esbeltez $L/h$. Con un gas sobre un metal grueso es despreciable; con un líquido sobre una pared delgada, no.',
        en: 'For added mass, look at the ratio $\\rho_f/\\rho_s$ times the slenderness $L/h$. With a gas on thick metal it is negligible; with a liquid on a thin wall it is not.',
      },
      {
        es: 'El caso 4 tiene una peculiaridad que ningún criterio de densidad captura: el desplazamiento del sólido **es** la geometría del paso de flujo.',
        en: 'Case 4 has a peculiarity no density criterion captures: the solid’s displacement **is** the flow passage geometry.',
      },
    ],
    answer: {
      es: '**1. Unidireccional.** $0.02/300 = 0.007\\,\\%$, muy por debajo del 1 %; la geometría que ve el fluido no cambia. Masa añadida: $\\rho_f/\\rho_s = 1.5\\times10^{-4}$, despreciable. **2. Bidireccional, con riesgo alto de masa añadida.** $\\rho_f/\\rho_s = 0.37$ y $L/h = 80$ dan una razón de masa añadida muy superior a 1: el esquema particionado explícito divergirá. Hay que usar sub-iteraciones con relajación de Aitken o formulación monolítica. **3. Bidireccional, pese al criterio de desplazamiento.** $f_s = \\mathrm{St}\\,U/D = 0.21 \\times 4.5 / 0.12 = 7.9$ Hz, a menos de un 10 % de la frecuencia natural de 7.2 Hz: estás en zona de *lock-in* y la amplitud crecerá muy por encima de los 1.5 mm estáticos. Masa añadida despreciable (aire sobre acero). **4. Bidireccional, obligatoriamente.** El desplazamiento es el 80 % del paso de flujo: el sólido **define** la geometría del fluido. Además requiere malla móvil con remallado o capas deslizantes, y contacto cuando la lengüeta cierra. Masa añadida moderada: refrigerante denso sobre una lámina de 0.25 mm — conviene activar sub-iteraciones desde el principio.',
      en: '**1. One-way.** $0.02/300 = 0.007\\,\\%$, far below 1 %; the geometry the fluid sees does not change. Added mass: $\\rho_f/\\rho_s = 1.5\\times10^{-4}$, negligible. **2. Two-way, with high added-mass risk.** $\\rho_f/\\rho_s = 0.37$ and $L/h = 80$ give an added-mass ratio well above 1: the explicit partitioned scheme will diverge. Use sub-iterations with Aitken relaxation, or a monolithic formulation. **3. Two-way, despite the displacement criterion.** $f_s = \\mathrm{St}\\,U/D = 0.21 \\times 4.5 / 0.12 = 7.9$ Hz, within 10 % of the 7.2 Hz natural frequency: you are in the lock-in band and the amplitude will grow far beyond the static 1.5 mm. Added mass negligible (air on steel). **4. Two-way, unavoidably.** The displacement is 80 % of the flow passage: the solid **defines** the fluid geometry. It also needs a moving mesh with remeshing or sliding layers, plus contact when the reed closes. Added mass moderate: a dense refrigerant on a 0.25 mm blade — switch sub-iterations on from the start.',
    },
  },
]
