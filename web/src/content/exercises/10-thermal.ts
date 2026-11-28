import type { Exercise } from '../types'

export const thermalExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-therm-resistance-network',
    moduleId: 'thermal',
    lessonId: 'heat-transfer-modes',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 22,
    title: {
      es: 'Disipador de un módulo de potencia: qué resistencia manda',
      en: 'Power module heat sink: which resistance governs',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un módulo electrónico de potencia disipa 50 W. Se monta sobre un disipador de aluminio mediante una almohadilla térmica, y el disipador se refrigera con un ventilador. Estima la temperatura de la unión antes de mallar nada, identifica la resistencia dominante y evalúa qué pasa si el ventilador se para.',
          en: 'A power electronics module dissipates 50 W. It is mounted on an aluminium heat sink through a thermal interface pad, and the sink is cooled by a fan. Estimate the junction temperature before meshing anything, identify the dominant resistance, and assess what happens if the fan stops.',
        },
      },
      {
        kind: 'callout',
        tone: 'tip',
        text: {
          es: 'Este cálculo, hecho en cinco minutos sobre una servilleta, te dice si merece la pena montar el modelo de elementos finitos y dónde hay que poner la malla fina. Hazlo siempre primero.',
          en: 'This calculation, done in five minutes on a napkin, tells you whether the finite element model is worth building and where the fine mesh needs to go. Always do it first.',
        },
      },
    ],
    given: [
      { sym: 'Q', value: '50\\,\\text{W}', desc: { es: 'Potencia disipada por el módulo', en: 'Power dissipated by the module' } },
      { sym: 'A_c', value: '1.6\\times10^{-3}\\,\\text{m}^2', desc: { es: 'Área de contacto (40 × 40 mm)', en: 'Contact area (40 × 40 mm)' } },
      { sym: 't_{\\mathrm{pad}},\\ k_{\\mathrm{pad}}', value: '0.2\\,\\text{mm},\\ 3\\,\\text{W/(m·K)}', desc: { es: 'Almohadilla térmica', en: 'Thermal interface pad' } },
      { sym: 't_{\\mathrm{Al}},\\ k_{\\mathrm{Al}}', value: '8\\,\\text{mm},\\ 200\\,\\text{W/(m·K)}', desc: { es: 'Base de aluminio', en: 'Aluminium base plate' } },
      { sym: 'A_f', value: '0.12\\,\\text{m}^2', desc: { es: 'Área total de aletas', en: 'Total fin area' } },
      { sym: 'h_{\\mathrm{forz}}', value: '25\\,\\text{W/(m}^2\\text{·K)}', desc: { es: 'Convección forzada con ventilador', en: 'Forced convection with the fan' } },
      { sym: 'h_{\\mathrm{nat}}', value: '6\\,\\text{W/(m}^2\\text{·K)}', desc: { es: 'Convección natural sin ventilador', en: 'Natural convection, fan stopped' } },
      { sym: '\\varepsilon,\\ A_{\\mathrm{rad}}', value: '0.9,\\ 0.03\\,\\text{m}^2', desc: { es: 'Emisividad y área exterior que realmente radia', en: 'Emissivity and outer area that genuinely radiates' } },
      { sym: 'T_\\infty', value: '40\\,^\\circ\\text{C}', desc: { es: 'Temperatura del aire y del entorno', en: 'Air and surroundings temperature' } },
    ],
    find: {
      es: 'La temperatura del módulo con ventilador, la resistencia dominante, y la temperatura cuando el ventilador falla — con y sin tener en cuenta la radiación.',
      en: 'The module temperature with the fan running, the dominant resistance, and the temperature when the fan fails — with and without accounting for radiation.',
    },
    steps: [
      {
        title: { es: 'Resistencia de la almohadilla', en: 'Interface pad resistance' },
        text: {
          es: 'Conducción pura a través de una capa delgada: $R = L/(kA)$. Es solo 0.2 mm, pero con $k=3$ y un área pequeña, no es despreciable.',
          en: 'Pure conduction across a thin layer: $R = L/(kA)$. It is only 0.2 mm, but with $k=3$ and a small area it is not negligible.',
        },
        tex: 'R_{\\mathrm{pad}} = \\frac{0.0002}{3 \\times 1.6\\times10^{-3}} = 0.0417\\ \\mathrm{K/W}',
      },
      {
        title: { es: 'Resistencia de la base de aluminio', en: 'Aluminium base resistance' },
        text: {
          es: 'Cuarenta veces más gruesa que la almohadilla, pero con una conductividad 67 veces mayor. Resultado: una resistencia del mismo orden.',
          en: 'Forty times thicker than the pad, but with 67 times the conductivity. Result: a resistance of the same order.',
        },
        tex: 'R_{\\mathrm{Al}} = \\frac{0.008}{200 \\times 1.6\\times10^{-3}} = 0.0250\\ \\mathrm{K/W}',
      },
      {
        title: { es: 'Resistencia de convección', en: 'Convection resistance' },
        text: {
          es: 'Aquí está la sorpresa: con el ventilador funcionando, esta única resistencia vale **ocho veces** más que las dos anteriores juntas.',
          en: 'Here is the surprise: with the fan running, this single resistance is **eight times** the other two put together.',
        },
        tex: 'R_{\\mathrm{conv}} = \\frac{1}{h_{\\mathrm{forz}} A_f} = \\frac{1}{25 \\times 0.12} = 0.3333\\ \\mathrm{K/W}',
      },
      {
        title: { es: 'Sumar y obtener la temperatura', en: 'Add up and get the temperature' },
        text: {
          es: 'Las tres están en serie, igual que resistencias eléctricas. Y nos sale un número perfectamente aceptable para electrónica de potencia.',
          en: 'All three sit in series, exactly like electrical resistances. And the number that comes out is perfectly acceptable for power electronics.',
        },
        tex: '\\sum R = 0.400\\ \\mathrm{K/W} \\qquad \\Delta T = Q\\sum R = 50 \\times 0.400 = 20\\ \\mathrm{K} \\qquad T_{\\mathrm{mód}} = 60\\ ^\\circ\\mathrm{C}',
      },
      {
        title: { es: 'Identificar la resistencia dominante', en: 'Identify the dominant resistance' },
        text: {
          es: 'La convección es el **83 %** del total. Esto tiene una consecuencia directa de modelado: mallar finísimamente la base de aluminio no mejorará tu predicción en nada apreciable, porque el aluminio aporta un 6 % del problema. El esfuerzo debe ir a estimar bien $h$ y el área efectiva de aletas. **La precisión se pone donde está la resistencia.**',
          en: 'Convection is **83 %** of the total. That has a direct modelling consequence: meshing the aluminium base to death will not improve your prediction appreciably, because the aluminium is 6 % of the problem. Effort should go into estimating $h$ and the effective fin area well. **Precision goes where the resistance is.**',
        },
        tex: '\\frac{R_{\\mathrm{conv}}}{\\sum R} = \\frac{0.3333}{0.400} = 83\\,\\% \\qquad \\frac{R_{\\mathrm{Al}}}{\\sum R} = 6\\,\\%',
      },
      {
        title: { es: 'La radiación, con ventilador', en: 'Radiation, with the fan on' },
        text: {
          es: 'Linealizamos la radiación suponiendo una superficie a unos 55 °C (328 K) frente a un entorno a 40 °C (313 K). La radiación actúa **en paralelo** con la convección, porque ambas sacan calor de la misma superficie.',
          en: 'Linearise the radiation assuming a surface near 55 °C (328 K) against surroundings at 40 °C (313 K). Radiation acts **in parallel** with convection, because both take heat from the same surface.',
        },
        tex: 'h_r = 0.9(5.67\\times10^{-8})(641)(328^2+313^2) = 6.7\\ \\mathrm{W/(m^2K)} \\qquad R_{\\mathrm{rad}} = \\frac{1}{6.7 \\times 0.03} = 4.98\\ \\mathrm{K/W}',
      },
      {
        title: { es: 'Combinar en paralelo', en: 'Combine in parallel' },
        text: {
          es: 'La radiación mejora el resultado en **un grado**. Con convección forzada y aletas, la radiación es irrelevante — tal como anticipaba la regla de la sesión: por debajo de 100 °C y con convección forzada, ignórala.',
          en: 'Radiation improves the result by **one degree**. With forced convection and fins, radiation is irrelevant — exactly as the session’s rule anticipated: below 100 °C with forced convection, ignore it.',
        },
        tex: 'R_{\\mathrm{sup}} = \\left(\\frac{1}{0.3333}+\\frac{1}{4.98}\\right)^{-1} = 0.312\\ \\mathrm{K/W} \\ \\Rightarrow\\ T_{\\mathrm{mód}} = 40 + 50(0.379) = 59\\ ^\\circ\\mathrm{C}',
      },
      {
        title: { es: 'El ventilador se para', en: 'The fan stops' },
        text: {
          es: 'Con convección natural, $h$ cae de 25 a 6: la resistencia convectiva se multiplica por cuatro y pasa a ser el 97 % del total. Primero, ignorando la radiación:',
          en: 'With natural convection $h$ drops from 25 to 6: the convective resistance quadruples and becomes 97 % of the total. First, ignoring radiation:',
        },
        tex: 'R_{\\mathrm{conv}} = \\frac{1}{6 \\times 0.12} = 1.389 \\ \\Rightarrow\\ \\sum R = 1.456 \\ \\Rightarrow\\ T_{\\mathrm{mód}} = 40 + 72.8 = 113\\ ^\\circ\\mathrm{C}',
      },
      {
        title: { es: 'Ahora sí, con radiación — e iterando', en: 'Now with radiation — and iterating' },
        text: {
          es: 'A 113 °C la radiación ya no es despreciable. Recalculamos $h_r$ con $T_s \\approx 370$ K: sube a 8.2 W/(m²·K), porque depende de $T^3$. El resultado final, tras una iteración, es **95 °C**: la radiación salva 18 grados. Aquí sí había que modelarla.',
          en: 'At 113 °C radiation is no longer negligible. Recompute $h_r$ at $T_s \\approx 370$ K: it rises to 8.2 W/(m²·K), because it goes as $T^3$. The final result, after one iteration, is **95 °C**: radiation saves 18 degrees. Here it did need modelling.',
        },
        tex: 'h_r = 8.2 \\ \\Rightarrow\\ R_{\\mathrm{rad}} = 4.07 \\ \\Rightarrow\\ R_{\\mathrm{sup}} = (0.72+0.246)^{-1} = 1.035 \\ \\Rightarrow\\ T_{\\mathrm{mód}} \\approx 95\\ ^\\circ\\mathrm{C}',
      },
      {
        title: { es: 'Qué te ha enseñado la servilleta', en: 'What the napkin taught you' },
        text: {
          es: 'Tres conclusiones de modelado, antes de haber mallado nada: **(1)** la malla fina va en las aletas y la interfaz, no en la base; **(2)** el parámetro crítico es $h$, así que hay que hacer sensibilidad con $h/2$ y $2h$; **(3)** la radiación se puede linealizar con el ventilador en marcha, pero el caso de fallo del ventilador exige resolverla no lineal, porque $h_r$ cambia un 22 % entre las dos estimaciones de temperatura.',
          en: 'Three modelling conclusions before meshing anything: **(1)** the fine mesh belongs on the fins and the interface, not the base; **(2)** the critical parameter is $h$, so a sensitivity study at $h/2$ and $2h$ is mandatory; **(3)** radiation can be linearised with the fan running, but the fan-failure case needs it solved nonlinearly, since $h_r$ shifts 22 % between the two temperature estimates.',
        },
      },
    ],
    answer: {
      es: 'Con ventilador: $\\sum R = 0.40$ K/W, $T_{\\text{módulo}} = 60$ °C (59 °C si se cuenta la radiación). La convección es el **83 %** de la resistencia total; el aluminio solo el 6 %. Sin ventilador: 113 °C ignorando la radiación, **95 °C** teniéndola en cuenta.',
      en: 'With the fan: $\\sum R = 0.40$ K/W, $T_{\\text{module}} = 60$ °C (59 °C with radiation included). Convection is **83 %** of the total resistance; the aluminium only 6 %. Fan off: 113 °C ignoring radiation, **95 °C** with it.',
    },
    answerTex: 'T_{\\mathrm{m\\acute{o}d}} = 60\\ ^\\circ\\mathrm{C} \\ (\\text{con ventilador}), \\qquad 95\\ ^\\circ\\mathrm{C}\\ (\\text{sin ventilador})',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-therm-transient-quench',
    moduleId: 'thermal',
    lessonId: 'transient-thermal',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Temple de una placa de acero: Biot, constante de tiempo y paso',
      en: 'Quenching a steel plate: Biot, time constant and step',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una placa de acero al carbono de 300 × 300 × 20 mm sale del horno a 800 °C y se templa en un baño de aceite a 60 °C. Antes de montar el modelo transitorio, determina si hace falta siquiera un modelo de campo, cuánto debe durar la simulación y qué paso de tiempo usar.',
          en: 'A 300 × 300 × 20 mm carbon steel plate leaves the furnace at 800 °C and is quenched in an oil bath at 60 °C. Before building the transient model, work out whether a field model is even needed, how long the simulation must run, and what time step to use.',
        },
      },
    ],
    given: [
      { sym: 'k', value: '45\\,\\text{W/(m·K)}', desc: { es: 'Conductividad del acero', en: 'Steel conductivity' } },
      { sym: '\\rho', value: '7850\\,\\text{kg/m}^3', desc: { es: 'Densidad', en: 'Density' } },
      { sym: 'c', value: '480\\,\\text{J/(kg·K)}', desc: { es: 'Calor específico', en: 'Specific heat' } },
      { sym: 'h', value: '400\\,\\text{W/(m}^2\\text{·K)}', desc: { es: 'Coeficiente en el baño de aceite', en: 'Coefficient in the oil bath' } },
      { sym: 'T_0', value: '800\\,^\\circ\\text{C}', desc: { es: 'Temperatura inicial uniforme', en: 'Uniform initial temperature' } },
      { sym: 'T_\\infty', value: '60\\,^\\circ\\text{C}', desc: { es: 'Temperatura del aceite', en: 'Oil temperature' } },
    ],
    find: {
      es: 'La difusividad, el número de Biot, la constante de tiempo, el instante en que la placa alcanza 200 °C, la duración total de la simulación y el paso de tiempo mínimo admisible con 5 elementos en el espesor.',
      en: 'The diffusivity, the Biot number, the time constant, the instant the plate reaches 200 °C, the total simulation duration, and the smallest admissible time step with 5 elements through the thickness.',
    },
    steps: [
      {
        title: { es: 'Difusividad térmica', en: 'Thermal diffusivity' },
        text: {
          es: 'El primer número que hay que calcular en cualquier transitorio. Fija toda la escala de tiempos del problema.',
          en: 'The first number to compute in any transient. It sets the problem’s entire time scale.',
        },
        tex: '\\alpha = \\frac{k}{\\rho c} = \\frac{45}{7850 \\times 480} = 1.194\\times10^{-5}\\ \\mathrm{m^2/s}',
      },
      {
        title: { es: 'Longitud característica', en: 'Characteristic length' },
        text: {
          es: 'Volumen entre superficie expuesta. Hay que incluir los cantos, aunque aporten poco: $2(0.3)(0.3) + 4(0.3)(0.02) = 0.204$ m².',
          en: 'Volume over exposed surface. Include the edges even though they contribute little: $2(0.3)(0.3) + 4(0.3)(0.02) = 0.204$ m².',
        },
        tex: 'V = 1.8\\times10^{-3}\\ \\mathrm{m^3}, \\quad A_s = 0.204\\ \\mathrm{m^2} \\quad\\Rightarrow\\quad L_c = \\frac{V}{A_s} = 8.82\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Número de Biot', en: 'Biot number' },
        text: {
          es: 'Justo por debajo de 0.1. Eso significa que el modelo de capacitancia concentrada es **aceptable para la temperatura media**: la placa se enfría prácticamente como un bloque isotermo. Si el baño fuera de agua ($h \\approx 3000$) el Biot subiría a 0.59 y este atajo quedaría prohibido.',
          en: 'Just under 0.1. That means the lumped capacitance model is **acceptable for the mean temperature**: the plate cools essentially as an isothermal block. Were the bath water ($h \\approx 3000$), the Biot number would rise to 0.59 and this shortcut would be off the table.',
        },
        tex: '\\mathrm{Bi} = \\frac{h L_c}{k} = \\frac{400 \\times 8.82\\times10^{-3}}{45} = 0.078 \\ < \\ 0.1 \\ \\checkmark',
      },
      {
        title: { es: 'Constante de tiempo', en: 'Time constant' },
        text: {
          es: 'Con $\\mathrm{Bi}<0.1$ podemos usar la solución exponencial cerrada y obtener un valor de referencia contra el que verificar el MEF.',
          en: 'With $\\mathrm{Bi}<0.1$ we can use the closed-form exponential solution and get a reference value against which to verify the FEM.',
        },
        tex: '\\tau = \\frac{\\rho V c}{h A_s} = \\frac{7850(1.8\\times10^{-3})(480)}{400(0.204)} = \\frac{6782}{81.6} = 83.1\\ \\mathrm{s}',
      },
      {
        title: { es: 'Tiempo para llegar a 200 °C', en: 'Time to reach 200 °C' },
        text: {
          es: 'Invertimos la exponencial. Este es exactamente el tipo de pregunta que un análisis estacionario **no puede** responder, y por la que existe el transitorio.',
          en: 'Invert the exponential. This is exactly the kind of question a steady-state run **cannot** answer, and the reason the transient exists.',
        },
        tex: '\\frac{200-60}{800-60} = e^{-t/\\tau} = 0.1892 \\ \\Rightarrow\\ t = 83.1 \\times \\ln\\!\\left(\\frac{1}{0.1892}\\right) = 138\\ \\mathrm{s}',
      },
      {
        title: { es: 'Duración de la simulación', en: 'Simulation duration' },
        text: {
          es: 'Cinco constantes de tiempo llevan al 99 % del camino. No tiene sentido simular más: a partir de ahí no pasa nada.',
          en: 'Five time constants take you 99 % of the way. There is no point simulating further: nothing happens after that.',
        },
        tex: 't_{\\mathrm{fin}} = 5\\tau = 416\\ \\mathrm{s} \\approx 7\\ \\mathrm{min}',
      },
      {
        title: { es: 'Paso de tiempo mínimo', en: 'Minimum time step' },
        text: {
          es: 'Con 5 elementos en los 20 mm de espesor, cada uno mide 4 mm. El criterio implícito exige que el calor pueda recorrer al menos un elemento por paso. **Un paso menor que 0.27 s te dará oscilaciones espurias**, no más precisión.',
          en: 'With 5 elements across the 20 mm thickness, each is 4 mm. The implicit criterion demands heat be able to cross at least one element per step. **A step below 0.27 s will give you spurious oscillations**, not more accuracy.',
        },
        tex: '\\Delta t \\;\\gtrsim\\; \\frac{0.2\\,\\delta^2}{\\alpha} = \\frac{0.2 (0.004)^2}{1.194\\times10^{-5}} = 0.27\\ \\mathrm{s}',
      },
      {
        title: { es: 'Elección final', en: 'Final choice' },
        text: {
          es: 'Con $\\Delta t = 1$ s y 416 s de duración salen 416 pasos: barato y con amplio margen sobre el mínimo. Activa el paso automático para que el solver afine durante el choque inicial, que es donde todo ocurre deprisa.',
          en: 'At $\\Delta t = 1$ s over 416 s that is 416 steps: cheap, with comfortable margin above the minimum. Switch on automatic stepping so the solver can refine during the initial shock, which is where everything happens fast.',
        },
      },
      {
        title: { es: 'Y la razón por la que el MEF sigue haciendo falta', en: 'And why FEM is still needed' },
        text: {
          es: 'El modelo concentrado da bien la **temperatura media**, pero no el gradiente, y el gradiente es lo que rompe la pieza. En el primer instante el flujo es $q^{\\prime\\prime} = h(800-60) = 296$ kW/m², lo que produce una diferencia centro-superficie de unos 33 K. Con $E\\alpha_T/(1-\\nu) = 3.43$ MPa/K para el acero, eso son **113 MPa** de esfuerzo de temple instantáneo. Para eso sí hace falta el modelo de campo, y el acoplamiento del que habla la [última sesión](/learn/thermal/thermal-structural-coupling).',
          en: 'The lumped model gets the **mean temperature** right, but not the gradient — and the gradient is what cracks the part. At the first instant the flux is $q^{\\prime\\prime} = h(800-60) = 296$ kW/m², giving a centre-to-surface difference of about 33 K. With $E\\alpha_T/(1-\\nu) = 3.43$ MPa/K for steel, that is **113 MPa** of instantaneous quench stress. That is what the field model is for, and the coupling discussed in the [last session](/learn/thermal/thermal-structural-coupling).',
        },
        tex: '\\Delta T_{\\mathrm{centro-sup}} \\approx \\frac{q^{\\prime\\prime} L}{2k} = \\frac{296\\,000 \\times 0.010}{2 \\times 45} = 33\\ \\mathrm{K}',
      },
    ],
    answer: {
      es: '$\\alpha = 1.19\\times10^{-5}$ m²/s, $L_c = 8.82$ mm, $\\mathrm{Bi} = 0.078 < 0.1$ (capacitancia concentrada aceptable para la media). $\\tau = 83$ s; alcanza 200 °C a los **138 s**; simular hasta $5\\tau = 416$ s. Con 5 elementos en el espesor ($\\delta = 4$ mm), $\\Delta t \\gtrsim 0.27$ s — se elige 1 s. El gradiente interno inicial de 33 K produce unos 113 MPa de esfuerzo de temple.',
      en: '$\\alpha = 1.19\\times10^{-5}$ m²/s, $L_c = 8.82$ mm, $\\mathrm{Bi} = 0.078 < 0.1$ (lumped capacitance acceptable for the mean). $\\tau = 83$ s; it reaches 200 °C at **138 s**; simulate out to $5\\tau = 416$ s. With 5 elements through the thickness ($\\delta = 4$ mm), $\\Delta t \\gtrsim 0.27$ s — choose 1 s. The initial 33 K internal gradient produces about 113 MPa of quench stress.',
    },
    answerTex: '\\mathrm{Bi} = 0.078, \\quad \\tau = 83\\ \\mathrm{s}, \\quad t_{200^\\circ} = 138\\ \\mathrm{s}, \\quad \\Delta t \\ge 0.27\\ \\mathrm{s}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-therm-biot-timestep',
    moduleId: 'thermal',
    lessonId: 'transient-thermal',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 22,
    title: {
      es: 'Choque térmico en una tubería de inoxidable',
      en: 'Thermal shock in a stainless steel pipe',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una tubería de acero inoxidable 304 con 12 mm de pared está a 20 °C cuando una maniobra brusca introduce agua a 250 °C con $h = 3000$ W/(m²·K). La superficie exterior está aislada. Hay que montar un transitorio para evaluar el esfuerzo de choque térmico.',
          en: 'A 304 stainless pipe with a 12 mm wall sits at 20 °C when a sudden manoeuvre admits water at 250 °C with $h = 3000$ W/(m²·K). The outer surface is insulated. A transient model is needed to assess the thermal shock stress.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: '¿Es válido un modelo de capacitancia concentrada? Justifícalo con el número de Biot.', en: 'Is a lumped capacitance model valid? Justify it with the Biot number.' },
          { es: '¿Qué tamaño de elemento hace falta junto a la cara interior, y por qué?', en: 'What element size is needed next to the inner face, and why?' },
          { es: '¿Cuál es el paso de tiempo mínimo admisible con esa malla?', en: 'What is the smallest admissible time step with that mesh?' },
          { es: '¿Cuánto debe durar la simulación?', en: 'How long should the simulation run?' },
          { es: 'Si el MEF da una diferencia de 120 K entre la superficie interior y la temperatura media de la pared en el instante peor, ¿cuál es el esfuerzo de choque térmico y plastifica el material?', en: 'If FEM gives a 120 K difference between the inner surface and the wall mean temperature at the worst instant, what is the thermal shock stress, and does the material yield?' },
        ],
      },
    ],
    given: [
      { sym: 'k', value: '15\\,\\text{W/(m·K)}', desc: { es: 'Conductividad del inoxidable 304', en: 'Conductivity of 304 stainless' } },
      { sym: '\\rho,\\ c', value: '8000\\,\\text{kg/m}^3,\\ 500\\,\\text{J/(kg·K)}', desc: { es: 'Densidad y calor específico', en: 'Density and specific heat' } },
      { sym: 't_w', value: '12\\,\\text{mm}', desc: { es: 'Espesor de pared', en: 'Wall thickness' } },
      { sym: 'h', value: '3000\\,\\text{W/(m}^2\\text{·K)}', desc: { es: 'Coeficiente en la cara interior', en: 'Coefficient on the inner face' } },
      { sym: 'E,\\ \\alpha_T,\\ \\nu', value: '193\\,\\text{GPa},\\ 17\\times10^{-6},\\ 0.3', desc: { es: 'Propiedades mecánicas del 304', en: 'Mechanical properties of 304' } },
      { sym: '\\sigma_y', value: '215\\,\\text{MPa}', desc: { es: 'Límite elástico a temperatura ambiente', en: 'Yield strength at room temperature' } },
    ],
    find: {
      es: 'Las cinco respuestas, con el criterio numérico que justifica cada una.',
      en: 'All five answers, with the numerical criterion justifying each.',
    },
    hints: [
      {
        es: 'Para una pared calentada por una sola cara y aislada por la otra, la longitud característica del Biot es el **espesor completo**, no la mitad.',
        en: 'For a wall heated on one face and insulated on the other, the Biot characteristic length is the **full thickness**, not half of it.',
      },
      {
        es: 'La profundidad de penetración térmica tras un tiempo $t$ es del orden de $\\sqrt{\\alpha t}$. Pregúntate cuánto ha penetrado el calor en el primer medio segundo y exige al menos tres elementos dentro de esa capa.',
        en: 'The thermal penetration depth after a time $t$ is of order $\\sqrt{\\alpha t}$. Ask how far heat has penetrated in the first half second, and demand at least three elements inside that layer.',
      },
      {
        es: 'Con la malla ya fijada, aplica $\\Delta t \\gtrsim 0.2\\,\\delta^2/\\alpha$. Verás que la malla fina te obliga a pasos muy pequeños — es el precio de resolver un choque.',
        en: 'With the mesh fixed, apply $\\Delta t \\gtrsim 0.2\\,\\delta^2/\\alpha$. You will see the fine mesh forces very small steps — that is the price of resolving a shock.',
      },
      {
        es: 'Aquí no hay convección en la cara exterior, así que no existe una $\\tau$ de capacitancia. El reloj del problema es el tiempo de difusión a través del espesor, $t \\sim t_w^2/\\alpha$; simula unas tres veces eso.',
        en: 'There is no convection on the outer face here, so no capacitance $\\tau$ exists. The problem’s clock is the diffusion time across the thickness, $t \\sim t_w^2/\\alpha$; simulate about three times that.',
      },
      {
        es: 'Para el esfuerzo, la pared está restringida **biaxialmente** por el material frío que la rodea. Usa $\\sigma = E\\alpha_T \\Delta T/(1-\\nu)$, y acuérdate de que en choque térmico la superficie caliente queda en **compresión**.',
        en: 'For the stress, the wall is restrained **biaxially** by the cold material around it. Use $\\sigma = E\\alpha_T \\Delta T/(1-\\nu)$, and remember that in thermal shock the hot surface ends up in **compression**.',
      },
    ],
    answer: {
      es: '**(1)** $\\alpha = 15/(8000 \\times 500) = 3.75\\times10^{-6}$ m²/s. $\\mathrm{Bi} = 3000(0.012)/15 = 2.4 \\gg 0.1$: la capacitancia concentrada es inválida, hace falta un modelo de campo con la malla resuelta en el espesor. **(2)** A los 0.5 s el calor ha penetrado $\\sqrt{3.75\\times10^{-6}(0.5)} = 1.37$ mm; con tres elementos ahí dentro, $\\delta \\approx 0.5$ mm junto a la cara interior (se puede hacer crecer hacia el exterior con una malla graduada). **(3)** $\\Delta t \\gtrsim 0.2(5\\times10^{-4})^2/3.75\\times10^{-6} = 0.013$ s, es decir unos 13 ms. **(4)** Tiempo de difusión $t_w^2/\\alpha = (0.012)^2/3.75\\times10^{-6} = 38$ s; simula unos 115 s (3×) para alcanzar el régimen estacionario de la pared. **(5)** $\\sigma = 193\\,000 \\times 17\\times10^{-6} \\times 120/(1-0.3) = 563$ MPa de compresión en la cara interior, muy por encima de los 215 MPa de límite elástico: **el material plastifica en el primer choque**. Esto convierte el problema en fatiga de bajo número de ciclos, y cada maniobra consume vida. Es el mecanismo exacto por el que fallan las tuberías de centrales térmicas sometidas a arranques rápidos.',
      en: '**(1)** $\\alpha = 15/(8000 \\times 500) = 3.75\\times10^{-6}$ m²/s. $\\mathrm{Bi} = 3000(0.012)/15 = 2.4 \\gg 0.1$: lumped capacitance is invalid, a field model resolved through the thickness is required. **(2)** After 0.5 s heat has penetrated $\\sqrt{3.75\\times10^{-6}(0.5)} = 1.37$ mm; with three elements inside that, $\\delta \\approx 0.5$ mm next to the inner face (it can grow outward with a graded mesh). **(3)** $\\Delta t \\gtrsim 0.2(5\\times10^{-4})^2/3.75\\times10^{-6} = 0.013$ s, about 13 ms. **(4)** Diffusion time $t_w^2/\\alpha = (0.012)^2/3.75\\times10^{-6} = 38$ s; simulate roughly 115 s (3×) to reach the wall’s steady regime. **(5)** $\\sigma = 193{,}000 \\times 17\\times10^{-6} \\times 120/(1-0.3) = 563$ MPa compressive on the inner face, far above the 215 MPa yield: **the material yields on the very first shock**. That turns the problem into low-cycle fatigue, with every manoeuvre consuming life. It is precisely the mechanism by which power-station piping fails under rapid start-ups.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-therm-restrained-bar',
    moduleId: 'thermal',
    lessonId: 'thermal-structural-coupling',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Tramo de tubería entre dos anclajes: el esfuerzo que no se ve',
      en: 'A pipe run between two anchors: the stress you cannot see',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un tramo recto de tubería de acero al carbono de 12 m une dos anclajes. En servicio pasa de 20 °C a 180 °C. Calcula cuánto se dilataría libre, qué esfuerzo aparece si los anclajes son rígidos y qué ocurre cuando se tiene en cuenta la flexibilidad real de los anclajes.',
          en: 'A 12 m straight run of carbon steel pipe joins two anchors. In service it goes from 20 °C to 180 °C. Compute how much it would expand freely, what stress appears with rigid anchors, and what happens when the anchors’ real flexibility is accounted for.',
        },
      },
      {
        kind: 'callout',
        tone: 'key',
        text: {
          es: 'En este problema el desplazamiento calculado por el MEF en el caso rígido es **cero en todas partes**. Si juzgaras el diseño por el contorno de desplazamientos, dirías que no pasa nada.',
          en: 'In the rigid case, the displacement FEM computes here is **zero everywhere**. Judge the design by the displacement contour and you would conclude nothing is happening.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '12\\,\\text{m}', desc: { es: 'Longitud entre anclajes', en: 'Length between anchors' } },
      { sym: 'A', value: '2000\\,\\text{mm}^2', desc: { es: 'Área metálica de la sección', en: 'Metal cross-sectional area' } },
      { sym: '\\Delta T', value: '160\\,\\text{K}', desc: { es: 'Incremento de temperatura (20 → 180 °C)', en: 'Temperature rise (20 → 180 °C)' } },
      { sym: '\\alpha_T', value: '12\\times10^{-6}\\,\\text{K}^{-1}', desc: { es: 'Dilatación térmica del acero', en: 'Thermal expansion of steel' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de elasticidad', en: 'Modulus of elasticity' } },
      { sym: '\\sigma_y', value: '275\\,\\text{MPa}', desc: { es: 'Límite elástico', en: 'Yield strength' } },
      { sym: 'k_a', value: '50\\,\\text{kN/mm}', desc: { es: 'Rigidez axial de cada anclaje (caso realista)', en: 'Axial stiffness of each anchor (realistic case)' } },
    ],
    find: {
      es: 'La dilatación libre, el esfuerzo y la fuerza con anclajes rígidos, si plastifica, y el esfuerzo real teniendo en cuenta la flexibilidad de los anclajes.',
      en: 'The free expansion, the stress and force with rigid anchors, whether it yields, and the real stress once anchor flexibility is included.',
    },
    steps: [
      {
        title: { es: 'Dilatación libre', en: 'Free expansion' },
        text: {
          es: 'Si la tubería no estuviera sujeta, se alargaría 23 mm. Ese es el movimiento que hay que acomodar de alguna forma: con una lira, un fuelle, o — si no se hace nada — con esfuerzo.',
          en: 'Unrestrained, the pipe would lengthen by 23 mm. That is the movement that must be accommodated somehow: with an expansion loop, a bellows, or — if nothing is done — with stress.',
        },
        tex: '\\delta_{\\mathrm{libre}} = \\alpha_T\\,\\Delta T\\,L = 12\\times10^{-6}(160)(12\\,000) = 23.0\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Esfuerzo con anclajes perfectamente rígidos', en: 'Stress with perfectly rigid anchors' },
        text: {
          es: 'La deformación total es cero, así que la deformación mecánica debe ser igual y opuesta a la térmica. Observa que ni $L$ ni $A$ intervienen: el esfuerzo sería el mismo en un tramo de 12 m o de 12 cm.',
          en: 'The total strain is zero, so the mechanical strain must be equal and opposite to the thermal one. Note that neither $L$ nor $A$ appears: the stress would be identical in a 12 m run or a 12 cm one.',
        },
        tex: '\\sigma = -E\\,\\alpha_T\\,\\Delta T = -200\\,000(12\\times10^{-6})(160) = -384\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Comprobar la fluencia', en: 'Check yielding' },
        text: {
          es: '384 MPa supera con holgura los 275 MPa del acero. El cálculo elástico es, por tanto, inválido: la tubería **plastifica a compresión** en el primer calentamiento. El esfuerzo real se limita a $\\sigma_y$, y la diferencia se convierte en deformación plástica permanente.',
          en: '384 MPa comfortably exceeds the steel’s 275 MPa. The elastic calculation is therefore invalid: the pipe **yields in compression** on first heating. The real stress caps at $\\sigma_y$, and the difference becomes permanent plastic strain.',
        },
        tex: '|\\sigma| = 384\\ \\mathrm{MPa} \\ > \\ \\sigma_y = 275\\ \\mathrm{MPa} \\quad\\Longrightarrow\\quad \\text{plastifica}',
      },
      {
        title: { es: 'La fuerza sobre los anclajes', en: 'The force on the anchors' },
        text: {
          es: 'Aunque el acero limite el esfuerzo a 275 MPa, la fuerza que llega a cada anclaje es de 550 kN — el peso de 55 toneladas. Este es el número que de verdad arruina instalaciones: no se rompe la tubería, se arranca el anclaje del hormigón.',
          en: 'Even with the steel capping the stress at 275 MPa, the force reaching each anchor is 550 kN — the weight of 55 tonnes. This is the number that actually wrecks installations: the pipe does not break, the anchor tears out of the concrete.',
        },
        tex: 'F = \\sigma_y A = 275 \\times 2000 = 550\\,000\\ \\mathrm{N} = 550\\ \\mathrm{kN}',
      },
      {
        title: { es: 'Y al enfriar, el problema se invierte', en: 'And on cooling, the problem reverses' },
        text: {
          es: 'Tras plastificar a compresión en caliente, al volver a 20 °C la tubería es ahora **más corta** de lo que era y queda en tracción. Un arranque y una parada constituyen un ciclo completo de histéresis plástica. Eso es fatiga de bajo número de ciclos, el tema del [Módulo 11](/learn/fatigue/stress-life-strain-life).',
          en: 'Having yielded in compression when hot, on returning to 20 °C the pipe is now **shorter** than it was and ends up in tension. One start-up and shutdown is a complete plastic hysteresis cycle. That is low-cycle fatigue, the subject of [Module 11](/learn/fatigue/stress-life-strain-life).',
        },
      },
      {
        title: { es: 'Ahora la realidad: anclajes flexibles', en: 'Now reality: flexible anchors' },
        text: {
          es: 'Ningún anclaje es rígido. Dos anclajes de 50 kN/mm en serie dan 25 kN/mm. La tubería tiene su propia rigidez axial, y las tres rigideces reparten la dilatación.',
          en: 'No anchor is rigid. Two 50 kN/mm anchors in series give 25 kN/mm. The pipe has its own axial stiffness, and the three stiffnesses share the expansion.',
        },
        tex: 'k_{\\mathrm{anc}} = \\left(\\tfrac{1}{50}+\\tfrac{1}{50}\\right)^{-1} = 25\\ \\mathrm{kN/mm} \\qquad k_{\\mathrm{tubo}} = \\frac{EA}{L} = \\frac{200\\,000(2000)}{12\\,000} = 33.3\\ \\mathrm{kN/mm}',
      },
      {
        title: { es: 'Compatibilidad de desplazamientos', en: 'Displacement compatibility' },
        text: {
          es: 'La dilatación libre se reparte entre el acortamiento elástico del tubo y el desplazamiento de los anclajes. Una sola ecuación con una incógnita, $F$.',
          en: 'The free expansion is shared between elastic shortening of the pipe and movement of the anchors. One equation, one unknown, $F$.',
        },
        tex: '\\delta_{\\mathrm{libre}} = \\frac{F}{k_{\\mathrm{tubo}}} + \\frac{F}{k_{\\mathrm{anc}}} \\ \\Rightarrow\\ 23.0 = F(0.030 + 0.040) \\ \\Rightarrow\\ F = 329\\ \\mathrm{kN}',
      },
      {
        title: { es: 'El esfuerzo real', en: 'The real stress' },
        text: {
          es: '165 MPa frente a los 384 MPa del caso rígido: un **57 % menos**, y ahora sí dentro del régimen elástico. Los anclajes, al ceder 13 mm entre los dos, se han llevado más de la mitad del problema.',
          en: '165 MPa against the rigid case’s 384 MPa: **57 % lower**, and now comfortably elastic. The anchors, by giving 13 mm between them, have absorbed more than half the problem.',
        },
        tex: '\\sigma = \\frac{F}{A} = \\frac{329\\,000}{2000} = 165\\ \\mathrm{MPa} \\ < \\ \\sigma_y \\ \\checkmark',
      },
      {
        title: { es: 'La lección de modelado', en: 'The modelling lesson' },
        text: {
          es: 'Empotrar los extremos en el MEF porque «el anclaje es muy rígido» sobreestimó el esfuerzo en un factor de 2.3 y te habría llevado a instalar una lira innecesaria. En análisis termo-estructural, **cada restricción de más se convierte directamente en esfuerzo ficticio**. Si un apoyo tiene flexibilidad, modélala con un elemento de resorte; si desliza, modela el deslizamiento. Y haz siempre la prueba de control: un $\\Delta T$ uniforme con restricciones mínimas debe dar esfuerzo cero.',
          en: 'Fixing the ends in FEM because “the anchor is very stiff” overestimated the stress by a factor of 2.3, and would have led you to install an unnecessary expansion loop. In thermal-structural analysis, **every extra restraint turns straight into fictitious stress**. If a support has flexibility, model it with a spring element; if it slides, model the sliding. And always run the control check: a uniform $\\Delta T$ with minimal restraints must give zero stress.',
        },
      },
    ],
    answer: {
      es: 'Dilatación libre $\\delta = 23.0$ mm. Con anclajes rígidos, $\\sigma = -384$ MPa, por encima de los 275 MPa de límite elástico: **plastifica**, con 550 kN de fuerza sobre cada anclaje. Con anclajes reales de 50 kN/mm, $F = 329$ kN y $\\sigma = 165$ MPa, dentro del régimen elástico — un 57 % menos que el modelo empotrado.',
      en: 'Free expansion $\\delta = 23.0$ mm. With rigid anchors, $\\sigma = -384$ MPa, above the 275 MPa yield: **it yields**, with 550 kN on each anchor. With real 50 kN/mm anchors, $F = 329$ kN and $\\sigma = 165$ MPa, safely elastic — 57 % below the fully fixed model.',
    },
    answerTex: '\\sigma_{\\mathrm{r\\acute{\\imath}gido}} = -384\\ \\mathrm{MPa}, \\qquad \\sigma_{\\mathrm{real}} = -165\\ \\mathrm{MPa}',
  },
]
