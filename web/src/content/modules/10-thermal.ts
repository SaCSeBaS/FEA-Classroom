import type { Module } from '../types'

export const thermal: Module = {
  id: 'thermal',
  track: 'reference',
  number: 10,
  icon: 'thermal',
  title: { es: 'Análisis térmico', en: 'Thermal analysis' },
  summary: {
    es: 'Conducción, convección y radiación, el sistema $[K_t]\\{T\\}=\\{Q\\}$ y su paralelismo exacto con el problema estructural. Y el acoplamiento termo-estructural, donde un calentamiento de 100 °C puede plastificar una pieza sin que se mueva un milímetro.',
    en: 'Conduction, convection and radiation, the $[K_t]\\{T\\}=\\{Q\\}$ system and its exact parallel with the structural problem. Plus thermal-structural coupling, where a 100 °C rise can yield a part that never moves a millimetre.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'heat-transfer-modes',
      minutes: 16,
      title: { es: 'Modos de transferencia de calor', en: 'Modes of heat transfer' },
      summary: {
        es: 'Conducción, convección y radiación: las tres leyes, sus coeficientes, y cuál de ellos vas a tener que inventarte — porque siempre hay uno.',
        en: 'Conduction, convection and radiation: the three laws, their coefficients, and which of them you will end up guessing — because there is always one.',
      },
      objectives: [
        { es: 'Escribir y aplicar las tres leyes constitutivas del calor.', en: 'Write and apply the three constitutive laws of heat transfer.' },
        { es: 'Elegir un coeficiente de película defendible y acotar su incertidumbre.', en: 'Choose a defensible film coefficient and bound its uncertainty.' },
        { es: 'Decidir cuándo la radiación importa y cuándo se puede linealizar.', en: 'Decide when radiation matters and when it can be linearised.' },
        { es: 'Construir una red de resistencias térmicas para estimar un resultado.', en: 'Build a thermal resistance network to sanity-check a result.' },
      ],
      keyTerms: ['conduction', 'convection', 'radiation', 'thermal-conductivity', 'film-coefficient', 'emissivity'],
      exercises: ['ex-therm-resistance-network'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El calor se mueve de tres maneras, y solo tres. Lo incómodo es que las tres tienen una estructura matemática muy distinta: una es lineal y fiable, otra es lineal pero con un coeficiente que nadie conoce bien, y la tercera es no lineal de cuarto grado. Casi todas las dificultades de un análisis térmico salen de esa asimetría.',
            en: 'Heat moves in three ways, and only three. The awkward part is that all three have very different mathematical structure: one is linear and reliable, another is linear but with a coefficient nobody really knows, and the third is nonlinear to the fourth power. Nearly every difficulty in a thermal analysis comes from that asymmetry.',
          },
        },
        {
          kind: 'figure',
          diagram: 'heat-transfer-modes',
          caption: {
            es: 'Los tres modos actuando simultáneamente sobre una pared: conducción a través del sólido, convección hacia el fluido y radiación hacia el entorno. En la práctica casi nunca actúa uno solo.',
            en: 'The three modes acting at once on a wall: conduction through the solid, convection into the fluid, and radiation to the surroundings. In practice one of them rarely acts alone.',
          },
        },

        { kind: 'h', text: { es: 'Conducción: la ley de Fourier', en: 'Conduction: Fourier’s law' } },
        {
          kind: 'p',
          text: {
            es: 'Dentro de un sólido, el calor fluye de donde hace calor a donde hace frío, en proporción al gradiente de temperatura. Es la ley de Fourier, de 1822, y es la única de las tres que se puede considerar una ley física de primer principio:',
            en: 'Inside a solid, heat flows from hot to cold in proportion to the temperature gradient. This is Fourier’s law, from 1822, and it is the only one of the three that can be regarded as a first-principles physical law:',
          },
        },
        {
          kind: 'math',
          id: 'therm-fourier-law',
          name: { es: 'Ley de Fourier de la conducción', en: 'Fourier’s law of conduction' },
          tex: '\\mathbf{q}^{\\prime\\prime} = -k\\,\\nabla T',
          tags: ['thermal', 'conduction', 'constitutive'],
          caption: {
            es: 'El signo menos es la segunda ley de la termodinámica escrita en pequeño: el calor va siempre hacia abajo en el gradiente. Observa la analogía exacta con la ley de Hooke, $\\sigma = E\\varepsilon$: un flujo proporcional a un gradiente, con una propiedad del material en medio.',
            en: 'The minus sign is the second law of thermodynamics written small: heat always runs down the gradient. Note the exact analogy with Hooke’s law, $\\sigma = E\\varepsilon$: a flux proportional to a gradient, with a material property in between.',
          },
          vars: [
            { sym: '\\mathbf{q}^{\\prime\\prime}', desc: { es: 'Flujo de calor por unidad de área', en: 'Heat flux per unit area' }, unit: '\\mathrm{W/m^2}' },
            { sym: 'k', desc: { es: 'Conductividad térmica del material', en: 'Thermal conductivity of the material' }, unit: '\\mathrm{W/(m\\,K)}' },
            { sym: '\\nabla T', desc: { es: 'Gradiente de temperatura', en: 'Temperature gradient' }, unit: '\\mathrm{K/m}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: '$k$ [W/(m·K)]', en: '$k$ [W/(m·K)]' },
            { es: 'Consecuencia práctica', en: 'Practical consequence' },
          ],
          rows: [
            [{ es: 'Cobre', en: 'Copper' }, { es: '400', en: '400' }, { es: 'Disipadores, barras colectoras', en: 'Heat sinks, bus bars' }],
            [{ es: 'Aluminio', en: 'Aluminium' }, { es: '200', en: '200' }, { es: 'Casi isotermo en piezas pequeñas', en: 'Nearly isothermal in small parts' }],
            [{ es: 'Acero al carbono', en: 'Carbon steel' }, { es: '50', en: '50' }, { es: 'Gradientes apreciables en espesores gruesos', en: 'Appreciable gradients in thick sections' }],
            [{ es: 'Acero inoxidable', en: 'Stainless steel' }, { es: '15', en: '15' }, { es: 'Ocho veces peor que el aluminio — no es intuitivo', en: 'Eight times worse than aluminium — not intuitive' }],
            [{ es: 'Vidrio, hormigón', en: 'Glass, concrete' }, { es: '1 – 1.5', en: '1 – 1.5' }, { es: 'Aislantes estructurales de facto', en: 'De facto structural insulators' }],
            [{ es: 'Polímeros', en: 'Polymers' }, { es: '0.2 – 0.4', en: '0.2 – 0.4' }, { es: 'Toda la caída de temperatura ocurre ahí', en: 'The entire temperature drop happens there' }],
            [{ es: 'Lana mineral, aire quieto', en: 'Mineral wool, still air' }, { es: '0.03 – 0.04', en: '0.03 – 0.04' }, { es: 'Diez mil veces menos que el cobre', en: 'Ten thousand times less than copper' }],
          ],
          caption: {
            es: 'Cinco órdenes de magnitud entre el mejor y el peor conductor. En un ensamblaje, la temperatura cae casi íntegramente en el componente peor conductor — y muy a menudo ése es una capa de aire que no modelaste.',
            en: 'Five orders of magnitude between the best and worst conductor. In an assembly the temperature drops almost entirely across the worst conductor — and very often that is a layer of air you never modelled.',
          },
        },

        { kind: 'h', text: { es: 'Convección: la ley de enfriamiento de Newton', en: 'Convection: Newton’s law of cooling' } },
        {
          kind: 'p',
          text: {
            es: 'En la superficie en contacto con un fluido, el calor pasa al fluido. La física real de eso — una capa límite, un perfil de velocidades, quizá turbulencia — es un problema de mecánica de fluidos completo. La ingeniería térmica hace algo descarado: mete toda esa complejidad dentro de un solo número.',
            en: 'At a surface in contact with a fluid, heat passes into the fluid. The real physics of that — a boundary layer, a velocity profile, maybe turbulence — is a complete fluid mechanics problem. Thermal engineering does something brazen: it buries all that complexity inside a single number.',
          },
        },
        {
          kind: 'math',
          id: 'therm-newton-cooling',
          name: { es: 'Ley de enfriamiento de Newton', en: 'Newton’s law of cooling' },
          tex: 'q^{\\prime\\prime} = h\\,(T_s - T_\\infty)',
          tags: ['thermal', 'convection', 'boundary-condition'],
          caption: {
            es: 'No es una ley física: es una **definición** de $h$. Todo lo que no sabemos sobre la capa límite está escondido ahí dentro.',
            en: 'This is not a physical law: it is a **definition** of $h$. Everything we do not know about the boundary layer is hidden inside it.',
          },
          vars: [
            { sym: 'h', desc: { es: 'Coeficiente de película o de convección', en: 'Film or convection coefficient' }, unit: '\\mathrm{W/(m^2\\,K)}' },
            { sym: 'T_s', desc: { es: 'Temperatura de la superficie (la calcula el solver)', en: 'Surface temperature (computed by the solver)' }, unit: '\\mathrm{K}' },
            { sym: 'T_\\infty', desc: { es: 'Temperatura del fluido lejos de la superficie', en: 'Bulk fluid temperature far from the surface' }, unit: '\\mathrm{K}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Situación', en: 'Situation' },
            { es: '$h$ [W/(m²·K)]', en: '$h$ [W/(m²·K)]' },
          ],
          rows: [
            [{ es: 'Convección natural en aire', en: 'Natural convection in air' }, { es: '2 – 25', en: '2 – 25' }],
            [{ es: 'Convección forzada en aire (ventilador)', en: 'Forced convection in air (fan)' }, { es: '10 – 200', en: '10 – 200' }],
            [{ es: 'Convección natural en agua', en: 'Natural convection in water' }, { es: '50 – 1 000', en: '50 – 1,000' }],
            [{ es: 'Convección forzada en agua', en: 'Forced convection in water' }, { es: '100 – 15 000', en: '100 – 15,000' }],
            [{ es: 'Ebullición / condensación', en: 'Boiling / condensation' }, { es: '2 500 – 100 000', en: '2,500 – 100,000' }],
          ],
          caption: {
            es: 'Fíjate en la anchura de los rangos: un factor de diez **dentro** de cada fila. Esto no es imprecisión de la tabla, es la realidad del problema.',
            en: 'Look at how wide the ranges are: a factor of ten **within** each row. That is not table sloppiness, it is the reality of the problem.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El coeficiente que te vas a inventar', en: 'The coefficient you are going to invent' },
          text: {
            es: 'Sé honesto sobre esto desde el primer día: en el 90 % de los análisis térmicos industriales, $h$ es la entrada **menos fiable** de todo el modelo, con una incertidumbre fácilmente del $\\pm 50$ %. Puedes tener una malla impecable, propiedades de material medidas en laboratorio y un solver perfecto, y seguir teniendo un resultado con un 50 % de error porque escribiste 10 donde había 20. Haz siempre un análisis de sensibilidad con $h/2$ y $2h$ — y si la temperatura cambia mucho, dilo en el informe en lugar de dar una cifra con tres decimales.',
            en: 'Be honest about this from day one: in 90 % of industrial thermal analyses, $h$ is the **least reliable** input in the whole model, with an uncertainty easily of $\\pm 50$ %. You can have an impeccable mesh, lab-measured material properties and a perfect solver, and still be 50 % wrong because you typed 10 where it was 20. Always run a sensitivity study at $h/2$ and $2h$ — and if the temperature moves a lot, say so in the report instead of quoting a figure to three decimals.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'De dónde sacar un $h$ defendible', en: 'Where to get a defensible $h$' },
          text: {
            es: 'Por orden de credibilidad: (1) una medición en un prototipo instrumentado; (2) una correlación de Nusselt adecuada a tu geometría y régimen — Churchill–Chu para placas verticales, Dittus–Boelter para flujo interno turbulento; (3) un CFD conjugado, que calcula $h$ en lugar de pedírtelo ([Módulo 12](/learn/fluid)); (4) una tabla. Si usas la opción 4, dilo claramente.',
            en: 'In order of credibility: (1) a measurement on an instrumented prototype; (2) a Nusselt correlation suited to your geometry and regime — Churchill–Chu for vertical plates, Dittus–Boelter for turbulent internal flow; (3) a conjugate CFD run, which computes $h$ instead of asking you for it ([Module 12](/learn/fluid)); (4) a table. If you use option 4, say so plainly.',
          },
        },

        { kind: 'h', text: { es: 'Radiación: Stefan–Boltzmann', en: 'Radiation: Stefan–Boltzmann' } },
        {
          kind: 'p',
          text: {
            es: 'Todo cuerpo por encima del cero absoluto emite energía electromagnética. A diferencia de los otros dos modos, la radiación no necesita medio: funciona en vacío, y por eso es el único mecanismo de refrigeración de un satélite.',
            en: 'Every body above absolute zero radiates electromagnetic energy. Unlike the other two modes, radiation needs no medium: it works in vacuum, which is why it is a satellite’s only cooling mechanism.',
          },
        },
        {
          kind: 'math',
          id: 'therm-stefan-boltzmann',
          name: { es: 'Intercambio radiativo (Stefan–Boltzmann)', en: 'Radiative exchange (Stefan–Boltzmann)' },
          tex: 'q^{\\prime\\prime} = \\varepsilon\\,\\sigma_{SB}\\,F\\left(T_s^4 - T_{\\mathrm{sur}}^4\\right)',
          tags: ['thermal', 'radiation', 'nonlinear', 'boundary-condition'],
          caption: {
            es: '**Las temperaturas van obligatoriamente en kelvin.** Es el error número uno del análisis térmico: meter grados Celsius en una condición de radiación produce resultados sin ningún sentido, y el solver no te avisará.',
            en: '**Temperatures must be in kelvin.** This is thermal analysis mistake number one: putting degrees Celsius into a radiation condition produces complete nonsense, and the solver will not warn you.',
          },
          vars: [
            { sym: '\\varepsilon', desc: { es: 'Emisividad de la superficie (0 a 1)', en: 'Surface emissivity (0 to 1)' }, unit: '-' },
            { sym: '\\sigma_{SB}', desc: { es: 'Constante de Stefan–Boltzmann, $5.67\\times10^{-8}$', en: 'Stefan–Boltzmann constant, $5.67\\times10^{-8}$' }, unit: '\\mathrm{W/(m^2 K^4)}' },
            { sym: 'F', desc: { es: 'Factor de forma o de visión entre superficies', en: 'View or shape factor between surfaces' }, unit: '-' },
            { sym: 'T_s,\\ T_{\\mathrm{sur}}', desc: { es: 'Temperaturas absolutas de la superficie y del entorno', en: 'Absolute temperatures of surface and surroundings' }, unit: '\\mathrm{K}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La emisividad depende del acabado superficial mucho más que del material. Un aluminio pulido tiene $\\varepsilon \\approx 0.05$ y un aluminio anodizado negro $\\varepsilon \\approx 0.9$: la **misma aleación**, un factor de 18 en capacidad de radiar. El acero oxidado ronda 0.8, la pintura (de cualquier color) 0.9, y el vidrio 0.9.',
            en: 'Emissivity depends far more on surface finish than on material. Polished aluminium has $\\varepsilon \\approx 0.05$ and black anodised aluminium $\\varepsilon \\approx 0.9$: the **same alloy**, a factor of 18 in ability to radiate. Oxidised steel is around 0.8, paint (of any colour) 0.9, and glass 0.9.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La radiación hace el problema no lineal', en: 'Radiation makes the problem nonlinear' },
          text: {
            es: 'La conducción y la convección dependen linealmente de $T$. La radiación depende de $T^4$. En cuanto activas una condición de radiación, tu análisis térmico — por lo demás lineal — pasa a necesitar iteraciones de Newton–Raphson, converge más despacio y puede no converger. Es exactamente la misma maquinaria que viste en el [Módulo 8](/learn/nonlinear), aplicada a la temperatura.',
            en: 'Conduction and convection depend linearly on $T$. Radiation depends on $T^4$. The moment you switch on a radiation condition, your otherwise linear thermal analysis starts needing Newton–Raphson iterations, converges more slowly, and may not converge at all. It is exactly the machinery you saw in [Module 8](/learn/nonlinear), applied to temperature.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Cuando el salto de temperatura es moderado, conviene linealizar: se factoriza la diferencia de cuartas potencias y se define un coeficiente de película radiativo equivalente, que se suma sin más al de convección.',
            en: 'When the temperature difference is moderate, it pays to linearise: factor the difference of fourth powers and define an equivalent radiative film coefficient, which simply adds to the convective one.',
          },
        },
        {
          kind: 'math',
          id: 'therm-radiation-linearized',
          name: { es: 'Coeficiente de película radiativo equivalente', en: 'Equivalent radiative film coefficient' },
          tex: 'h_r = \\varepsilon\\,\\sigma_{SB}\\left(T_s + T_{\\mathrm{sur}}\\right)\\left(T_s^2 + T_{\\mathrm{sur}}^2\\right) \\qquad h_{\\mathrm{tot}} = h_c + h_r',
          tags: ['thermal', 'radiation', 'linearisation'],
          caption: {
            es: 'Para una superficie pintada ($\\varepsilon = 0.9$) a 80 °C radiando a 20 °C: $h_r \\approx 6.9$ W/(m²·K). Comparable a la convección natural en aire — es decir, **ignorar la radiación ahí dentro es un error del 50 %**.',
            en: 'For a painted surface ($\\varepsilon = 0.9$) at 80 °C radiating to 20 °C: $h_r \\approx 6.9$ W/(m²·K). Comparable to natural convection in air — which means **ignoring radiation there is a 50 % error**.',
          },
          vars: [
            { sym: 'h_r', desc: { es: 'Coeficiente radiativo equivalente', en: 'Equivalent radiative coefficient' }, unit: '\\mathrm{W/(m^2\\,K)}' },
            { sym: 'h_c', desc: { es: 'Coeficiente convectivo', en: 'Convective coefficient' }, unit: '\\mathrm{W/(m^2\\,K)}' },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Por debajo de 100 °C y con convección forzada:** la radiación suele ser despreciable. Linealízala o ignórala.',
              en: '**Below 100 °C with forced convection:** radiation is usually negligible. Linearise it or ignore it.',
            },
            {
              es: '**Por debajo de 100 °C con convección natural:** la radiación es del mismo orden que la convección. Linealízala, nunca la ignores.',
              en: '**Below 100 °C with natural convection:** radiation is the same order as convection. Linearise it; never ignore it.',
            },
            {
              es: '**Por encima de 300 °C:** la radiación domina y la linealización deja de valer. Hay que resolverla no lineal, con factores de visión reales.',
              en: '**Above 300 °C:** radiation dominates and linearisation stops working. It must be solved nonlinearly, with real view factors.',
            },
            {
              es: '**En vacío:** es el único mecanismo que existe. No hay alternativa.',
              en: '**In vacuum:** it is the only mechanism there is. No alternative.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Resistencias térmicas: el cálculo a mano que te salva', en: 'Thermal resistances: the hand calculation that saves you' } },
        {
          kind: 'p',
          text: {
            es: 'Antes de mallar nada, vale la pena estimar el resultado con una analogía eléctrica. Flujo de calor ≡ intensidad, diferencia de temperatura ≡ voltaje, y cada etapa del camino térmico ≡ una resistencia:',
            en: 'Before meshing anything, it is worth estimating the result with an electrical analogy. Heat flow ≡ current, temperature difference ≡ voltage, and each stage of the thermal path ≡ a resistance:',
          },
        },
        {
          kind: 'math',
          id: 'therm-resistance-network',
          name: { es: 'Resistencias térmicas en serie', en: 'Thermal resistances in series' },
          tex: 'Q = \\frac{\\Delta T}{\\sum R_i}, \\qquad R_{\\mathrm{cond}} = \\frac{L}{kA}, \\qquad R_{\\mathrm{conv}} = \\frac{1}{hA}, \\qquad R_{\\mathrm{cont}} = \\frac{1}{h_c A}',
          tags: ['thermal', 'conduction', 'convection', 'estimation'],
          caption: {
            es: 'La resistencia **dominante** determina el resultado, igual que en un circuito. Si una de ellas es diez veces mayor que las otras, refinar la malla en las demás no sirve absolutamente de nada.',
            en: 'The **dominant** resistance sets the answer, exactly as in a circuit. If one of them is ten times the others, refining the mesh everywhere else achieves precisely nothing.',
          },
          vars: [
            { sym: 'Q', desc: { es: 'Potencia térmica transmitida', en: 'Transmitted thermal power' }, unit: '\\mathrm{W}' },
            { sym: 'R', desc: { es: 'Resistencia térmica', en: 'Thermal resistance' }, unit: '\\mathrm{K/W}' },
            { sym: 'h_c', desc: { es: 'Conductancia de contacto entre dos piezas', en: 'Contact conductance between two parts' }, unit: '\\mathrm{W/(m^2\\,K)}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La resistencia de contacto que todo el mundo olvida', en: 'The contact resistance everyone forgets' },
          text: {
            es: 'Dos piezas atornilladas **no** están térmicamente unidas: entre ellas hay una capa de aire microscópica que puede suponer más resistencia que un centímetro de acero macizo. Las conductancias de contacto típicas van de 500 W/(m²·K) para un contacto seco a presión moderada hasta 10 000 con pasta térmica. Si tu modelo une dos sólidos con contacto perfecto y la realidad no lo tiene, tu predicción de temperatura será optimista en decenas de grados.',
            en: 'Two bolted parts are **not** thermally joined: between them lies a microscopic air layer that can carry more resistance than a centimetre of solid steel. Typical contact conductances range from 500 W/(m²·K) for a dry contact at moderate pressure to 10,000 with thermal paste. If your model bonds two solids perfectly and reality does not, your temperature prediction will be optimistic by tens of degrees.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Con las tres leyes en la mano, el siguiente paso es meterlas en una ecuación de campo y resolverla sobre una geometría cualquiera: [el análisis térmico en estado estacionario](/learn/thermal/steady-state-thermal).',
            en: 'With the three laws in hand, the next step is to put them into a field equation and solve it on arbitrary geometry: [steady-state thermal analysis](/learn/thermal/steady-state-thermal).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'steady-state-thermal',
      minutes: 18,
      title: { es: 'Análisis térmico en estado estacionario', en: 'Steady-state thermal analysis' },
      summary: {
        es: 'La ecuación del calor, el sistema $[K_t]\\{T\\}=\\{Q\\}$ y por qué todo lo que sabes del análisis estructural se traslada punto por punto al térmico.',
        en: 'The heat equation, the $[K_t]\\{T\\}=\\{Q\\}$ system, and why everything you know about structural analysis transfers point for point to thermal.',
      },
      objectives: [
        { es: 'Reconocer la ecuación del calor y su versión estacionaria.', en: 'Recognise the heat equation and its steady-state form.' },
        { es: 'Explicar el sistema térmico de elementos finitos y sus analogías.', en: 'Explain the thermal FE system and its analogies.' },
        { es: 'Elegir correctamente entre las condiciones de frontera disponibles.', en: 'Choose correctly among the available boundary conditions.' },
        { es: 'Verificar un análisis térmico con un balance de energía.', en: 'Verify a thermal analysis with an energy balance.' },
      ],
      keyTerms: ['thermal-conductivity', 'film-coefficient', 'conduction', 'convection'],
      exercises: ['ex-therm-resistance-network'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Combina la ley de Fourier con un balance de energía sobre un volumen infinitesimal y obtienes la ecuación de campo que gobierna todo el análisis térmico:',
            en: 'Combine Fourier’s law with an energy balance over an infinitesimal volume and you get the field equation governing all of thermal analysis:',
          },
        },
        {
          kind: 'math',
          id: 'therm-heat-equation',
          name: { es: 'Ecuación del calor', en: 'The heat equation' },
          tex: '\\rho\\,c\\,\\pd{T}{t} = \\nabla\\cdot\\left(k\\,\\nabla T\\right) + \\dot{q}',
          tags: ['thermal', 'pde', 'conduction'],
          caption: {
            es: 'Lectura física directa: *lo que se acumula* (izquierda) es igual a *lo que entra por conducción* más *lo que se genera dentro*. Es el equivalente térmico de $\\nabla\\cdot\\boldsymbol{\\sigma} + \\mathbf{b} = \\mathbf{0}$, pero con un término transitorio.',
            en: 'A direct physical reading: *what accumulates* (left) equals *what enters by conduction* plus *what is generated inside*. It is the thermal counterpart of $\\nabla\\cdot\\boldsymbol{\\sigma} + \\mathbf{b} = \\mathbf{0}$, but with a transient term.',
          },
          vars: [
            { sym: '\\rho', desc: { es: 'Densidad del material', en: 'Material density' }, unit: '\\mathrm{kg/m^3}' },
            { sym: 'c', desc: { es: 'Calor específico', en: 'Specific heat capacity' }, unit: '\\mathrm{J/(kg\\,K)}' },
            { sym: '\\dot{q}', desc: { es: 'Generación interna de calor por unidad de volumen', en: 'Internal heat generation per unit volume' }, unit: '\\mathrm{W/m^3}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Si esperas lo suficiente, el sistema deja de cambiar: $\\partial T/\\partial t = 0$. Es el **estado estacionario**, y con conductividad constante la ecuación se reduce a una Poisson — la misma que aparece en electrostática, en flujo potencial y en torsión de Saint-Venant.',
            en: 'Wait long enough and the system stops changing: $\\partial T/\\partial t = 0$. That is the **steady state**, and with constant conductivity the equation collapses to a Poisson equation — the same one that appears in electrostatics, potential flow and Saint-Venant torsion.',
          },
        },
        {
          kind: 'math',
          id: 'therm-steady-state-pde',
          name: { es: 'Ecuación de conducción en estado estacionario', en: 'Steady-state conduction equation' },
          tex: 'k\\,\\nabla^2 T + \\dot{q} = 0 \\qquad\\Longrightarrow\\qquad \\nabla^2 T = 0 \\ \\ (\\dot q = 0)',
          tags: ['thermal', 'pde', 'steady-state'],
          caption: {
            es: 'Sin generación interna, la temperatura es una **función armónica**. Consecuencia útil: en estado estacionario, ni $\\rho$ ni $c$ aparecen. Puedes dejar la densidad en cero y el resultado no cambia.',
            en: 'With no internal generation, temperature is a **harmonic function**. A useful consequence: in steady state neither $\\rho$ nor $c$ appears. You can leave density at zero and the result will not change.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'El estacionario no tiene reloj', en: 'Steady state has no clock' },
          text: {
            es: 'Un análisis estacionario te dice **a dónde** llega el sistema, nunca **cuándo**. Si la pregunta es «¿cuánto tarda el motor en alcanzar los 90 °C?», un análisis estacionario no puede responderla por definición. Para eso está la [sesión siguiente](/learn/thermal/transient-thermal).',
            en: 'A steady-state analysis tells you **where** the system ends up, never **when**. If the question is “how long until the motor reaches 90 °C?”, a steady-state run cannot answer it by definition. That is what the [next session](/learn/thermal/transient-thermal) is for.',
          },
        },

        { kind: 'h', text: { es: 'El sistema de elementos finitos térmico', en: 'The thermal finite element system' } },
        {
          kind: 'p',
          text: {
            es: 'La discretización sigue **exactamente** los mismos cuatro pasos que viste en el [Módulo 1](/learn/foundations/what-is-fem): dividir, interpolar con funciones de forma, ensamblar y resolver. Cambia el significado de las letras, no el procedimiento. La diferencia más visible es que ahora hay **un solo grado de libertad por nodo**: la temperatura, que es un escalar.',
            en: 'Discretisation follows **exactly** the same four steps you saw in [Module 1](/learn/foundations/what-is-fem): divide, interpolate with shape functions, assemble and solve. The meaning of the letters changes, not the procedure. The most visible difference is that there is now **a single degree of freedom per node**: temperature, a scalar.',
          },
        },
        {
          kind: 'math',
          id: 'therm-fe-system',
          name: { es: 'Sistema térmico estacionario', en: 'Steady-state thermal system' },
          tex: '[K_t]\\,\\{T\\} = \\{Q\\}',
          tags: ['thermal', 'fem', 'steady-state'],
          caption: {
            es: 'Conductancia por temperatura igual a flujo de calor. Idéntico en forma a $[K]\\{u\\}=\\{F\\}$, y resuelto por el mismo solver — de hecho, por el mismo código.',
            en: 'Conductance times temperature equals heat flow. Identical in form to $[K]\\{u\\}=\\{F\\}$, and solved by the same solver — in fact by the same code.',
          },
          vars: [
            { sym: '[K_t]', desc: { es: 'Matriz de conductancia térmica global', en: 'Global thermal conductance matrix' }, unit: '\\mathrm{W/K}' },
            { sym: '\\{T\\}', desc: { es: 'Vector de temperaturas nodales — las incógnitas', en: 'Vector of nodal temperatures — the unknowns' }, unit: '\\mathrm{K}' },
            { sym: '\\{Q\\}', desc: { es: 'Vector de flujos de calor nodales equivalentes', en: 'Vector of equivalent nodal heat flows' }, unit: '\\mathrm{W}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Estructural', en: 'Structural' },
            { es: 'Térmico', en: 'Thermal' },
            { es: 'Observación', en: 'Note' },
          ],
          rows: [
            [
              { es: 'Desplazamiento $u$ (vector, 3 GDL)', en: 'Displacement $u$ (vector, 3 DOF)' },
              { es: 'Temperatura $T$ (escalar, 1 GDL)', en: 'Temperature $T$ (scalar, 1 DOF)' },
              { es: 'El térmico es 3 veces más barato con la misma malla', en: 'Thermal is 3× cheaper on the same mesh' },
            ],
            [
              { es: 'Fuerza $F$', en: 'Force $F$' },
              { es: 'Flujo de calor $Q$ [W]', en: 'Heat flow $Q$ [W]' },
              { es: 'Ambos se reparten entre nodos con las $N_i$', en: 'Both are distributed to nodes via the $N_i$' },
            ],
            [
              { es: 'Rigidez $E$', en: 'Stiffness $E$' },
              { es: 'Conductividad $k$', en: 'Conductivity $k$' },
              { es: 'Propiedad constitutiva del material', en: 'Constitutive material property' },
            ],
            [
              { es: 'Apoyo (desplazamiento impuesto)', en: 'Support (prescribed displacement)' },
              { es: 'Temperatura impuesta', en: 'Prescribed temperature' },
              { es: 'Condición **esencial** en ambos casos', en: '**Essential** condition in both cases' },
            ],
            [
              { es: 'Reacción en el apoyo', en: 'Support reaction' },
              { es: 'Flujo de calor en la frontera', en: 'Boundary heat flow' },
              { es: 'Se recupera después de resolver, igual que allí', en: 'Recovered after solving, exactly as there' },
            ],
            [
              { es: 'Resorte a tierra', en: 'Spring to ground' },
              { es: 'Convección ($h$)', en: 'Convection ($h$)' },
              { es: 'Ambos **añaden** términos a la diagonal de la matriz', en: 'Both **add** terms to the matrix diagonal' },
            ],
            [
              { es: 'Matriz singular sin apoyos', en: 'Singular matrix without supports' },
              { es: 'Matriz singular sin $T$ impuesta ni convección', en: 'Singular matrix without prescribed $T$ or convection' },
              { es: 'El sólido «flota» térmicamente: la energía no tiene salida', en: 'The solid “floats” thermally: energy has no way out' },
            ],
          ],
          caption: {
            es: 'La analogía no es pedagógica: es estructural. El mismo código de ensamblaje y el mismo solver resuelven los dos problemas.',
            en: 'The analogy is not a teaching device: it is structural. The same assembly code and the same solver handle both problems.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La matriz de conductancia tiene dos contribuciones, y la segunda es la que suele sorprender: la convección **no es una carga**, es rigidez.',
            en: 'The conductance matrix has two contributions, and the second usually surprises people: convection **is not a load**, it is stiffness.',
          },
        },
        {
          kind: 'math',
          id: 'therm-conductance-matrix',
          name: { es: 'Matriz de conductancia elemental', en: 'Element conductance matrix' },
          tex: '[K_t^{(e)}] = \\underbrace{\\int_{\\Omega_e} [B]\\T k\\,[B]\\ \\dd\\Omega}_{\\text{conducción}} \\;+\\; \\underbrace{\\int_{\\Gamma_h} h\\,[N]\\T[N]\\ \\dd\\Gamma}_{\\text{convección}}, \\qquad \\{Q^{(e)}\\} = \\int_{\\Gamma_h} h\\,T_\\infty\\,[N]\\T \\dd\\Gamma + \\int_{\\Omega_e} \\dot q\\,[N]\\T \\dd\\Omega',
          tags: ['thermal', 'fem', 'convection'],
          caption: {
            es: 'La convección se parte en dos: la parte proporcional a $T_s$ va a la matriz y la parte con $T_\\infty$ va al vector de cargas. Exactamente como un apoyo elástico en el problema estructural.',
            en: 'Convection splits in two: the part proportional to $T_s$ goes into the matrix and the part with $T_\\infty$ into the load vector. Exactly like an elastic support in the structural problem.',
          },
          vars: [
            { sym: '[B]', desc: { es: 'Matriz de derivadas de las funciones de forma', en: 'Matrix of shape-function derivatives' }, unit: '\\mathrm{m^{-1}}' },
            { sym: '[N]', desc: { es: 'Matriz de funciones de forma', en: 'Matrix of shape functions' }, unit: '-' },
            { sym: '\\Gamma_h', desc: { es: 'Superficie con condición de convección', en: 'Surface carrying the convection condition' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Las condiciones de frontera térmicas', en: 'Thermal boundary conditions' } },
        {
          kind: 'table',
          head: [
            { es: 'Condición', en: 'Condition' },
            { es: 'Qué impones', en: 'What you prescribe' },
            { es: 'Cuándo es apropiada', en: 'When it is appropriate' },
          ],
          rows: [
            [
              { es: 'Temperatura impuesta (Dirichlet)', en: 'Prescribed temperature (Dirichlet)' },
              { es: '$T = \\bar T$ en la superficie', en: '$T = \\bar T$ on the surface' },
              { es: 'Contacto con un gran depósito térmico, o un ensayo controlado', en: 'Contact with a large thermal reservoir, or a controlled test' },
            ],
            [
              { es: 'Flujo impuesto (Neumann)', en: 'Prescribed flux (Neumann)' },
              { es: '$q^{\\prime\\prime}$ [W/m²] entrante o saliente', en: '$q^{\\prime\\prime}$ [W/m²] in or out' },
              { es: 'Calentamiento eléctrico, láser, insolación', en: 'Electrical heating, laser, solar gain' },
            ],
            [
              { es: 'Convección (Robin / mixta)', en: 'Convection (Robin / mixed)' },
              { es: '$h$ y $T_\\infty$', en: '$h$ and $T_\\infty$' },
              { es: 'La más común y la más realista para superficies al ambiente', en: 'The commonest and most realistic for surfaces exposed to ambient' },
            ],
            [
              { es: 'Radiación', en: 'Radiation' },
              { es: '$\\varepsilon$, $T_{\\mathrm{sur}}$ y el factor de visión', en: '$\\varepsilon$, $T_{\\mathrm{sur}}$ and the view factor' },
              { es: 'Alta temperatura o vacío', en: 'High temperature or vacuum' },
            ],
            [
              { es: 'Adiabática (por defecto)', en: 'Adiabatic (default)' },
              { es: 'Nada: $q^{\\prime\\prime}=0$', en: 'Nothing: $q^{\\prime\\prime}=0$' },
              { es: 'Planos de simetría. **Nunca** por olvido', en: 'Symmetry planes. **Never** by forgetting' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El peligro de la temperatura impuesta', en: 'The danger of prescribed temperature' },
          text: {
            es: 'Imponer $T$ en una cara es el equivalente térmico de empotrarla: cómodo, y casi siempre falso. Una superficie a temperatura fija puede absorber o entregar **potencia infinita** sin calentarse, lo que da flujos de calor absurdos en los bordes y enmascara por completo el comportamiento real del sistema. Si lo que hay al otro lado es aire, agua o cualquier fluido, la condición correcta es convección, no temperatura impuesta.',
            en: 'Prescribing $T$ on a face is the thermal equivalent of fully fixing it: convenient, and almost always false. A fixed-temperature surface can absorb or deliver **infinite power** without warming up, which gives absurd edge heat flows and completely masks the system’s real behaviour. If what sits on the other side is air, water or any fluid, the correct condition is convection, not prescribed temperature.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Matriz singular en térmico', en: 'A singular matrix in thermal analysis' },
          text: {
            es: 'Si tu análisis térmico falla con «matriz singular», el diagnóstico es gemelo al estructural: **no hay ninguna salida para el calor**. Has puesto una generación interna y todas las superficies son adiabáticas. El sólido subiría de temperatura indefinidamente y el estacionario no existe. Añade una convección o una temperatura impuesta en algún sitio.',
            en: 'If your thermal run fails with “singular matrix”, the diagnosis is the twin of the structural one: **there is no way out for the heat**. You applied internal generation and every surface is adiabatic. The solid would heat indefinitely and no steady state exists. Add a convection or a prescribed temperature somewhere.',
          },
        },

        { kind: 'h', text: { es: 'Generación interna de calor', en: 'Internal heat generation' } },
        {
          kind: 'p',
          text: {
            es: 'El término $\\dot q$ de la ecuación de campo es donde entra toda la física que produce calor dentro del material. Se introduce en **W/m³**, no en vatios, y ése es el primer sitio donde se pierde un factor igual al volumen de la pieza.',
            en: 'The $\\dot q$ term in the field equation is where all the physics that makes heat inside the material enters. It goes in as **W/m³**, not watts, and that is the first place a factor equal to the part volume gets lost.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Efecto Joule.** $\\dot q = \\rho_e J^2$, con $\\rho_e$ la resistividad eléctrica y $J$ la densidad de corriente. Es el caso de barras colectoras, resistencias y bobinados; en motores puede llegar a $10^6$ W/m³.',
              en: '**Joule heating.** $\\dot q = \\rho_e J^2$, with $\\rho_e$ the electrical resistivity and $J$ the current density. This covers bus bars, heating elements and windings; in motors it can reach $10^6$ W/m³.',
            },
            {
              es: '**Fricción.** No es realmente volumétrica sino superficial, pero suele repartirse en una capa fina. En un freno de disco de automóvil se disipan del orden de 50 kW durante unos segundos.',
              en: '**Friction.** Not truly volumetric but superficial, though usually smeared over a thin layer. A car disc brake dissipates on the order of 50 kW for a few seconds.',
            },
            {
              es: '**Reacción exotérmica.** Curado de resinas, fraguado del hormigón. En una presa de hormigón masivo el calor de hidratación llega a fisurar la estructura: es un problema térmico de semanas.',
              en: '**Exothermic reaction.** Resin curing, concrete setting. In a mass concrete dam, hydration heat can crack the structure: a thermal problem spanning weeks.',
            },
            {
              es: '**Disipación plástica.** En conformado o en impacto, el 90 % del trabajo plástico se convierte en calor. Aquí el acoplamiento ya no es secuencial.',
              en: '**Plastic dissipation.** In forming or impact, 90 % of plastic work becomes heat. Here the coupling is no longer sequential.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'La comprobación de unidades que siempre vale la pena', en: 'The unit check that always pays' },
          text: {
            es: 'Multiplica el $\\dot q$ que has introducido por el volumen del cuerpo y comprueba que sale la potencia total que esperabas en vatios. Si tu motor disipa 200 W y el modelo da 2 MW, acabas de atrapar el error antes de que te cueste un día. Lo mismo con los flujos superficiales: $q^{\\prime\\prime} \\times A$ debe dar la potencia que pretendías aplicar.',
            en: 'Multiply the $\\dot q$ you entered by the body volume and check you get the total power you expected in watts. If your motor dissipates 200 W and the model gives 2 MW, you have just caught the error before it costs you a day. Same with surface fluxes: $q^{\\prime\\prime} \\times A$ must give the power you intended to apply.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Un último matiz sobre el carácter «lineal» del problema estacionario: lo es solo si $k$, $h$ y $\\dot q$ son constantes. En la realidad la conductividad de un acero cae de 50 a 28 W/(m·K) entre 20 °C y 800 °C, la convección natural depende de $(T_s-T_\\infty)^{1/4}$, y la radiación va con $T^4$. En cuanto cualquiera de esas dependencias es apreciable, el solver tiene que iterar.',
            en: 'One last nuance about the “linear” character of the steady problem: it is linear only if $k$, $h$ and $\\dot q$ are constants. In reality a steel’s conductivity drops from 50 to 28 W/(m·K) between 20 °C and 800 °C, natural convection depends on $(T_s-T_\\infty)^{1/4}$, and radiation goes as $T^4$. As soon as any of those dependencies matters, the solver must iterate.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Propiedades dependientes de la temperatura', en: 'Temperature-dependent properties' },
          text: {
            es: 'Si tu rango de temperaturas abarca más de 200–300 °C, usar un único valor de $k$ evaluado a temperatura ambiente puede equivocar el resultado en un 20–30 %. La regla práctica: si no vas a introducir la curva $k(T)$, evalúa la propiedad a la **temperatura media** del rango, no a la inicial. Y dilo en las hipótesis del informe.',
            en: 'If your temperature range spans more than 200–300 °C, using a single $k$ evaluated at room temperature can be 20–30 % off. The practical rule: if you are not going to enter the $k(T)$ curve, evaluate the property at the **mean** temperature of the range, not the initial one. And state it among the report’s assumptions.',
          },
        },

        { kind: 'h', text: { es: 'Verificar un análisis térmico', en: 'Verifying a thermal analysis' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Balance de energía global', en: 'Global energy balance' },
              text: {
                es: 'Es el equivalente exacto del balance de reacciones del análisis estructural, y es igual de barato e igual de ignorado. En estacionario, **todo lo que entra tiene que salir**. Si no cuadra, hay una condición mal definida o una superficie que no está donde crees.',
                en: 'This is the exact counterpart of the reaction balance in structural analysis, and it is just as cheap and just as ignored. In steady state, **everything that goes in must come out**. If it does not balance, a condition is wrong or a surface is not where you think it is.',
              },
              tex: '\\textstyle\\sum Q_{\\mathrm{entrante}} = \\sum Q_{\\mathrm{saliente}}',
            },
            {
              title: { es: 'Comprobar el rango de temperaturas', en: 'Check the temperature range' },
              text: {
                es: 'Sin generación interna, el principio del máximo garantiza que **ninguna temperatura del interior puede superar la máxima de la frontera ni bajar de la mínima**. Si tu contorno muestra un punto a 300 °C cuando la condición más caliente es de 200 °C, tienes un error — casi siempre una generación de calor con el signo cambiado.',
                en: 'With no internal generation, the maximum principle guarantees that **no interior temperature can exceed the boundary maximum or fall below its minimum**. If your contour shows a 300 °C spot when the hottest condition is 200 °C, you have an error — nearly always a heat generation with the wrong sign.',
              },
            },
            {
              title: { es: 'Estimar con resistencias', en: 'Estimate with resistances' },
              text: {
                es: 'Idealiza el camino térmico como una cadena de resistencias y calcula $\\Delta T = Q \\sum R$. Si el MEF te da el triple, el problema está en el modelo. Es la versión térmica de «compara con un cálculo de viga».',
                en: 'Idealise the thermal path as a chain of resistances and compute $\\Delta T = Q \\sum R$. If FEM gives you triple that, the problem is in the model. It is the thermal version of “compare against a beam calculation”.',
              },
            },
            {
              title: { es: 'Mirar el flujo, no solo la temperatura', en: 'Look at the flux, not just the temperature' },
              text: {
                es: 'El contorno de temperatura siempre sale suave y bonito, porque la temperatura es la variable primaria — igual que el desplazamiento en el estructural. El **flujo de calor** es su derivada, y es mucho más exigente con la malla. Si el flujo tiene saltos entre elementos, la malla es gruesa aunque la temperatura se vea perfecta.',
                en: 'The temperature contour always comes out smooth and pretty, because temperature is the primary variable — just like displacement in the structural problem. **Heat flux** is its derivative, and far more demanding of the mesh. If the flux jumps between elements the mesh is coarse, however perfect the temperature looks.',
              },
            },
            {
              title: { es: 'Sensibilidad a $h$', en: 'Sensitivity to $h$' },
              text: {
                es: 'Repite con la mitad y el doble del coeficiente de película. El resultado no es la temperatura: el resultado es la temperatura **y su barra de error**.',
                en: 'Repeat at half and double the film coefficient. The result is not the temperature: the result is the temperature **and its error bar**.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Todo lo que aprendiste sobre calidad de malla, convergencia y condiciones de frontera en los módulos anteriores se aplica aquí sin un solo cambio. El análisis térmico no es una disciplina nueva: es el mismo método resolviendo otra ecuación.',
            en: 'Everything you learned about mesh quality, convergence and boundary conditions in earlier modules applies here without a single change. Thermal analysis is not a new discipline: it is the same method solving a different equation.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'transient-thermal',
      minutes: 19,
      title: { es: 'Análisis térmico transitorio', en: 'Transient thermal analysis' },
      summary: {
        es: 'Difusividad, constante de tiempo, números de Biot y Fourier, y la elección del paso de tiempo — donde un paso demasiado pequeño da peores resultados que uno grande.',
        en: 'Diffusivity, time constant, the Biot and Fourier numbers, and time-step selection — where too small a step gives worse results than too large a one.',
      },
      objectives: [
        { es: 'Plantear el sistema transitorio y entender la matriz de capacitancia.', en: 'Set up the transient system and understand the capacitance matrix.' },
        { es: 'Calcular la difusividad y la constante de tiempo de un sistema.', en: 'Compute a system’s diffusivity and time constant.' },
        { es: 'Usar el número de Biot para decidir si hace falta un modelo de campo.', en: 'Use the Biot number to decide whether a field model is needed at all.' },
        { es: 'Elegir un paso de tiempo coherente con el tamaño de elemento.', en: 'Choose a time step consistent with the element size.' },
      ],
      keyTerms: ['thermal-diffusivity', 'biot-number', 'fourier-number', 'time-constant'],
      exercises: ['ex-therm-transient-quench', 'ex-therm-biot-timestep'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Si en la ecuación del calor conservas el término de acumulación, la discretización por elementos finitos produce un sistema de ecuaciones diferenciales ordinarias en el tiempo:',
            en: 'Keep the accumulation term in the heat equation and finite element discretisation produces a system of ordinary differential equations in time:',
          },
        },
        {
          kind: 'math',
          id: 'therm-transient-system',
          name: { es: 'Sistema térmico transitorio', en: 'Transient thermal system' },
          tex: '[C]\\,\\{\\dot T\\} + [K_t]\\,\\{T\\} = \\{Q(t)\\}, \\qquad [C^{(e)}] = \\int_{\\Omega_e} \\rho\\,c\\,[N]\\T[N]\\ \\dd\\Omega',
          tags: ['thermal', 'fem', 'transient'],
          caption: {
            es: 'Compáralo con la dinámica estructural, $[M]\\{\\ddot u\\}+[C]\\{\\dot u\\}+[K]\\{u\\}=\\{F\\}$: aquí solo hay **primera** derivada temporal. Eso cambia la física por completo — no hay ondas térmicas ni frecuencias propias, solo difusión que se amortigua siempre.',
            en: 'Compare it with structural dynamics, $[M]\\{\\ddot u\\}+[C]\\{\\dot u\\}+[K]\\{u\\}=\\{F\\}$: here there is only a **first** time derivative. That changes the physics entirely — no thermal waves, no natural frequencies, just diffusion that always damps out.',
          },
          vars: [
            { sym: '[C]', desc: { es: 'Matriz de capacitancia térmica (análoga a la masa)', en: 'Thermal capacitance matrix (the mass analogue)' }, unit: '\\mathrm{J/K}' },
            { sym: '\\{\\dot T\\}', desc: { es: 'Velocidad de cambio de las temperaturas nodales', en: 'Rate of change of nodal temperatures' }, unit: '\\mathrm{K/s}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Ahora sí hacen falta $\\rho$ y $c$', en: 'Now you do need $\\rho$ and $c$' },
          text: {
            es: 'En el estacionario podías dejar la densidad y el calor específico sin definir. En el transitorio son los que fijan **toda la escala de tiempos**. Si olvidas el calor específico, el solver o falla o usa un valor por defecto, y tu predicción de «tarda 20 minutos» puede salir en 20 segundos.',
            en: 'In steady state you could leave density and specific heat undefined. In the transient they set **the entire time scale**. Forget the specific heat and the solver either fails or uses a default, and your “takes 20 minutes” prediction can come out as 20 seconds.',
          },
        },

        { kind: 'h', text: { es: 'Difusividad: la velocidad del calor', en: 'Diffusivity: the speed of heat' } },
        {
          kind: 'p',
          text: {
            es: 'Las tres propiedades térmicas se combinan en una sola que gobierna la rapidez con la que se propaga una perturbación de temperatura:',
            en: 'The three thermal properties combine into a single one that governs how fast a temperature disturbance propagates:',
          },
        },
        {
          kind: 'math',
          id: 'therm-diffusivity',
          name: { es: 'Difusividad térmica', en: 'Thermal diffusivity' },
          tex: '\\alpha = \\frac{k}{\\rho\\,c}',
          tags: ['thermal', 'transient', 'material'],
          caption: {
            es: 'Relación entre lo bien que conduce un material y lo mucho que le cuesta calentarse. Unidades de m²/s — las mismas que una viscosidad cinemática o un coeficiente de difusión, porque son el mismo tipo de fenómeno.',
            en: 'The ratio of how well a material conducts to how much energy it takes to warm it. Units of m²/s — the same as a kinematic viscosity or a diffusion coefficient, because they are the same kind of phenomenon.',
          },
          vars: [
            { sym: '\\alpha', desc: { es: 'Difusividad térmica', en: 'Thermal diffusivity' }, unit: '\\mathrm{m^2/s}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: '$\\alpha$ [m²/s]', en: '$\\alpha$ [m²/s]' },
            { es: 'Tiempo de difusión en 10 mm', en: 'Diffusion time over 10 mm' },
          ],
          rows: [
            [{ es: 'Cobre', en: 'Copper' }, { es: '$1.1\\times10^{-4}$', en: '$1.1\\times10^{-4}$' }, { es: '≈ 0.9 s', en: '≈ 0.9 s' }],
            [{ es: 'Aluminio', en: 'Aluminium' }, { es: '$8.4\\times10^{-5}$', en: '$8.4\\times10^{-5}$' }, { es: '≈ 1.2 s', en: '≈ 1.2 s' }],
            [{ es: 'Acero al carbono', en: 'Carbon steel' }, { es: '$1.3\\times10^{-5}$', en: '$1.3\\times10^{-5}$' }, { es: '≈ 8 s', en: '≈ 8 s' }],
            [{ es: 'Acero inoxidable', en: 'Stainless steel' }, { es: '$4\\times10^{-6}$', en: '$4\\times10^{-6}$' }, { es: '≈ 25 s', en: '≈ 25 s' }],
            [{ es: 'Vidrio', en: 'Glass' }, { es: '$3.4\\times10^{-7}$', en: '$3.4\\times10^{-7}$' }, { es: '≈ 5 min', en: '≈ 5 min' }],
            [{ es: 'Polímero', en: 'Polymer' }, { es: '$1\\times10^{-7}$', en: '$1\\times10^{-7}$' }, { es: '≈ 17 min', en: '≈ 17 min' }],
          ],
          caption: {
            es: 'El tiempo característico de difusión es $t \\sim L^2/\\alpha$. Fíjate en el **cuadrado**: duplicar el espesor cuadruplica el tiempo. Es la estimación que te dice si tu simulación transitoria durará segundos o días.',
            en: 'The characteristic diffusion time is $t \\sim L^2/\\alpha$. Note the **square**: doubling the thickness quadruples the time. This is the estimate that tells you whether your transient run will span seconds or days.',
          },
        },

        { kind: 'h', text: { es: 'Biot y Fourier: los dos números que lo deciden todo', en: 'Biot and Fourier: the two numbers that decide everything' } },
        {
          kind: 'p',
          text: {
            es: 'Antes de montar un transitorio por elementos finitos, calcula el número de Biot. Compara la resistencia interna a la conducción con la resistencia externa a la convección, y te dice si hace falta un modelo de campo o basta con un punto:',
            en: 'Before setting up a finite element transient, compute the Biot number. It compares internal conduction resistance with external convection resistance and tells you whether a field model is needed at all:',
          },
        },
        {
          kind: 'math',
          id: 'therm-biot-number',
          name: { es: 'Número de Biot', en: 'Biot number' },
          tex: '\\mathrm{Bi} = \\frac{h\\,L_c}{k} = \\frac{R_{\\mathrm{interna}}}{R_{\\mathrm{externa}}}, \\qquad L_c = \\frac{V}{A_s}',
          tags: ['thermal', 'transient', 'dimensionless'],
          caption: {
            es: 'Si $\\mathrm{Bi} < 0.1$, el cuerpo está prácticamente isotermo en cada instante y basta un modelo de **capacitancia concentrada** — una sola ecuación, sin malla. Si $\\mathrm{Bi} > 1$, los gradientes internos mandan y el MEF es imprescindible.',
            en: 'If $\\mathrm{Bi} < 0.1$ the body is practically isothermal at every instant and a **lumped capacitance** model suffices — one equation, no mesh. If $\\mathrm{Bi} > 1$, internal gradients govern and FEM is essential.',
          },
          vars: [
            { sym: '\\mathrm{Bi}', desc: { es: 'Número de Biot', en: 'Biot number' }, unit: '-' },
            { sym: 'L_c', desc: { es: 'Longitud característica, volumen entre área expuesta', en: 'Characteristic length, volume over exposed area' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'math',
          id: 'therm-lumped-capacitance',
          name: { es: 'Modelo de capacitancia concentrada', en: 'Lumped capacitance model' },
          tex: 'T(t) = T_\\infty + (T_0 - T_\\infty)\\,e^{-t/\\tau}, \\qquad \\tau = \\frac{\\rho\\,V\\,c}{h\\,A_s}',
          tags: ['thermal', 'transient', 'analytical'],
          caption: {
            es: 'La **constante de tiempo** $\\tau$ es la herramienta de estimación más útil de todo el análisis transitorio: tras $\\tau$ se ha recorrido el 63 % del camino, tras $3\\tau$ el 95 % y tras $5\\tau$ el 99 %. Simula hasta $4$–$5\\,\\tau$ y habrás llegado al estacionario.',
            en: 'The **time constant** $\\tau$ is the single most useful estimating tool in transient analysis: after $\\tau$ you are 63 % of the way, after $3\\tau$ 95 %, and after $5\\tau$ 99 %. Run out to $4$–$5\\,\\tau$ and you have reached steady state.',
          },
          vars: [
            { sym: '\\tau', desc: { es: 'Constante de tiempo térmica', en: 'Thermal time constant' }, unit: '\\mathrm{s}' },
            { sym: 'T_0', desc: { es: 'Temperatura inicial uniforme', en: 'Uniform initial temperature' }, unit: '\\mathrm{K}' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'thermal-transient',
          caption: {
            es: 'Respuesta exponencial de un cuerpo con $\\mathrm{Bi}$ pequeño, con las marcas de $\\tau$, $3\\tau$ y $5\\tau$. Debajo, el efecto del paso de tiempo: demasiado grande recorta el pico, demasiado pequeño produce oscilaciones espurias.',
            en: 'Exponential response of a low-$\\mathrm{Bi}$ body, with the $\\tau$, $3\\tau$ and $5\\tau$ marks. Below, the effect of the time step: too large clips the peak, too small produces spurious oscillations.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El segundo número adimensional es el de Fourier, que no es más que el tiempo medido en unidades del tiempo de difusión:',
            en: 'The second dimensionless number is Fourier’s, which is nothing but time measured in units of the diffusion time:',
          },
        },
        {
          kind: 'math',
          id: 'therm-fourier-number',
          name: { es: 'Número de Fourier', en: 'Fourier number' },
          tex: '\\mathrm{Fo} = \\frac{\\alpha\\,t}{L_c^{\\,2}}',
          tags: ['thermal', 'transient', 'dimensionless'],
          caption: {
            es: 'Tiempo adimensional. $\\mathrm{Fo} \\ll 1$: la perturbación aún no ha penetrado y el cuerpo se comporta como un semi-infinito. $\\mathrm{Fo} > 1$: el calor ya ha atravesado la pieza. Es el reloj natural del problema.',
            en: 'Dimensionless time. $\\mathrm{Fo} \\ll 1$: the disturbance has not penetrated yet and the body behaves as semi-infinite. $\\mathrm{Fo} > 1$: heat has already crossed the part. It is the problem’s natural clock.',
          },
          vars: [
            { sym: '\\mathrm{Fo}', desc: { es: 'Número de Fourier (tiempo adimensional)', en: 'Fourier number (dimensionless time)' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'La condición inicial', en: 'The initial condition' } },
        {
          kind: 'p',
          text: {
            es: 'Un transitorio necesita un dato que el estacionario no pide: el campo de temperaturas en $t=0$. Por defecto todos los solvers ponen una temperatura uniforme, y en muchísimos casos eso es sencillamente falso.',
            en: 'A transient needs one datum the steady state does not ask for: the temperature field at $t=0$. By default every solver sets a uniform temperature, and in a great many cases that is simply false.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Arranca desde el estado estacionario anterior', en: 'Start from the previous steady state' },
          text: {
            es: 'Si quieres simular la parada de una máquina, el estado inicial **no** es 20 °C uniformes: es el campo estacionario de la máquina en marcha. El procedimiento correcto es encadenar un análisis estacionario y usar su resultado como condición inicial del transitorio. Arrancar desde uniforme introduce un transitorio artificial al principio que puede durar más que el fenómeno que querías estudiar.',
            en: 'If you want to simulate a machine shutting down, the initial state is **not** a uniform 20 °C: it is the running machine’s steady field. The correct procedure is to chain a steady-state run and use its result as the transient’s initial condition. Starting from uniform injects an artificial transient at the beginning that can outlast the phenomenon you wanted to study.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Integración temporal', en: 'Time integration' },
            { es: 'Implícita (Euler hacia atrás, Crank–Nicolson)', en: 'Implicit (backward Euler, Crank–Nicolson)' },
            { es: 'Explícita (Euler hacia delante)', en: 'Explicit (forward Euler)' },
          ],
          rows: [
            [
              { es: 'Estabilidad', en: 'Stability' },
              { es: 'Incondicional: cualquier $\\Delta t$ es estable', en: 'Unconditional: any $\\Delta t$ is stable' },
              { es: 'Condicional: $\\Delta t \\le \\delta^2/2\\alpha$, muy restrictiva', en: 'Conditional: $\\Delta t \\le \\delta^2/2\\alpha$, very restrictive' },
            ],
            [
              { es: 'Costo por paso', en: 'Cost per step' },
              { es: 'Alto: hay que resolver un sistema', en: 'High: a system must be solved' },
              { es: 'Muy bajo: no hay sistema que resolver', en: 'Very low: no system to solve' },
            ],
            [
              { es: 'Limitación práctica', en: 'Practical limitation' },
              { es: 'Pasos **demasiado pequeños** dan oscilaciones', en: 'Steps **too small** give oscillations' },
              { es: 'Pasos forzadamente diminutos con malla fina', en: 'Forcibly tiny steps with a fine mesh' },
            ],
            [
              { es: 'Cuándo se usa', en: 'When it is used' },
              { es: 'Prácticamente siempre en térmico', en: 'Practically always in thermal' },
              { es: 'Acoplado a dinámica explícita (impacto, conformado)', en: 'Coupled to explicit dynamics (impact, forming)' },
            ],
          ],
          caption: {
            es: 'La gran mayoría de los análisis térmicos transitorios usan integración implícita. Es la razón de que el criterio de paso de tiempo tenga un mínimo y no un máximo.',
            en: 'The vast majority of transient thermal analyses use implicit integration. That is why the time-step criterion has a minimum rather than a maximum.',
          },
        },

        { kind: 'h', text: { es: 'Elegir el paso de tiempo', en: 'Choosing the time step' } },
        {
          kind: 'p',
          text: {
            es: 'Aquí hay una trampa genuinamente contraintuitiva. En dinámica estructural explícita, el paso de tiempo tiene un **máximo** por estabilidad y reducirlo siempre mejora. En térmico transitorio implícito ocurre lo contrario: hay un paso **mínimo** por debajo del cual aparecen oscilaciones no físicas — temperaturas que suben y bajan alternando entre nodos vecinos.',
            en: 'Here lies a genuinely counter-intuitive trap. In explicit structural dynamics the time step has a stability **maximum**, and cutting it always helps. In implicit transient thermal the opposite holds: there is a **minimum** step below which non-physical oscillations appear — temperatures alternating up and down between neighbouring nodes.',
          },
        },
        {
          kind: 'math',
          id: 'therm-timestep-criterion',
          name: { es: 'Criterio de paso de tiempo', en: 'Time-step criterion' },
          tex: '\\mathrm{Fo}_e = \\frac{\\alpha\\,\\Delta t}{\\delta^2} \\;\\gtrsim\\; 0.2 \\quad (\\text{implícito}) \\qquad\\qquad \\Delta t \\;\\le\\; \\frac{\\delta^2}{2\\alpha} \\quad (\\text{explícito})',
          tags: ['thermal', 'transient', 'numerical', 'stability'],
          caption: {
            es: 'El criterio implícito dice que el calor debe poder atravesar **al menos un elemento** en cada paso. Si quieres un paso más pequeño para resolver mejor en el tiempo, tienes que refinar la malla al mismo ritmo: el paso y el tamaño de elemento están atados.',
            en: 'The implicit criterion says heat must be able to cross **at least one element** per step. If you want a smaller step for better time resolution, you must refine the mesh at the same rate: step size and element size are tied together.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Tamaño de elemento en la dirección del gradiente', en: 'Element size along the gradient direction' }, unit: '\\mathrm{m}' },
            { sym: '\\Delta t', desc: { es: 'Paso de tiempo', en: 'Time step' }, unit: '\\mathrm{s}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Oscilaciones espurias: el síntoma', en: 'Spurious oscillations: the symptom' },
          text: {
            es: 'Si al aplicar un choque térmico brusco ves que algunos nodos de la superficie se calientan por encima de la temperatura del fluido, o que la temperatura oscila entre pasos consecutivos, no busques un error de condiciones de frontera: el paso de tiempo es demasiado pequeño para tu malla. Las soluciones, por orden: refinar la malla en la superficie, agrandar el paso, o usar una matriz de capacitancia concentrada (*lumped*) en lugar de consistente.',
            en: 'If after applying a sharp thermal shock some surface nodes heat above the fluid temperature, or the temperature oscillates between consecutive steps, do not go hunting for a boundary-condition error: the time step is too small for your mesh. Fixes, in order: refine the surface mesh, enlarge the step, or use a lumped rather than a consistent capacitance matrix.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Estima $\\tau$ o $L^2/\\alpha$ **antes** de configurar nada. Te da la duración total de la simulación.',
              en: 'Estimate $\\tau$ or $L^2/\\alpha$ **before** configuring anything. It gives you the total run duration.',
            },
            {
              es: 'Fija el tiempo final en $4$–$5\\,\\tau$, o justo después del evento que te interesa.',
              en: 'Set the end time at $4$–$5\\,\\tau$, or just past the event you care about.',
            },
            {
              es: 'Toma unos 50–200 pasos para la respuesta global; luego comprueba que $\\alpha\\Delta t/\\delta^2 \\gtrsim 0.2$ en la zona de malla más fina.',
              en: 'Take roughly 50–200 steps for the global response; then check $\\alpha\\Delta t/\\delta^2 \\gtrsim 0.2$ in the finest-meshed region.',
            },
            {
              es: 'Activa el paso de tiempo automático. Un buen solver reduce el paso durante el choque inicial y lo alarga cuando la cosa se estabiliza, que es exactamente lo que hay que hacer.',
              en: 'Switch on automatic time stepping. A good solver shortens the step during the initial shock and lengthens it as things settle, which is exactly the right behaviour.',
            },
            {
              es: 'Repite el análisis con la mitad de pasos. Si el resultado cambia, aún no has convergido en el tiempo — es el mismo estudio de convergencia de la malla, en otro eje.',
              en: 'Repeat with half the steps. If the result changes you have not converged in time yet — it is the same mesh convergence study, on a different axis.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un análisis transitorio tiene **dos** discretizaciones, no una: la malla y el tiempo. Hay que converger en ambas. El error más común es refinar la malla hasta la extenuación y dejar el paso de tiempo tal como vino por defecto.',
            en: 'A transient analysis has **two** discretisations, not one: the mesh and time. You must converge in both. The commonest error is refining the mesh to exhaustion and leaving the time step at whatever the default was.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'thermal-structural-coupling',
      minutes: 18,
      title: { es: 'Acoplamiento termo-estructural', en: 'Thermal-structural coupling' },
      summary: {
        es: 'La deformación térmica, por qué una pieza totalmente restringida desarrolla esfuerzos enormes sin moverse, y cuándo hace falta acoplamiento en dos sentidos.',
        en: 'Thermal strain, why a fully restrained part develops enormous stress without moving, and when two-way coupling is actually needed.',
      },
      objectives: [
        { es: 'Calcular la deformación y el esfuerzo térmico de una pieza restringida.', en: 'Compute the thermal strain and stress of a restrained part.' },
        { es: 'Distinguir acoplamiento secuencial de acoplamiento completo.', en: 'Tell sequential from fully coupled analysis apart.' },
        { es: 'Reconocer cuándo el esfuerzo térmico gobierna el diseño.', en: 'Recognise when thermal stress governs the design.' },
        { es: 'Evitar los errores de restricción típicos del análisis térmico.', en: 'Avoid the restraint mistakes typical of thermal analysis.' },
      ],
      keyTerms: ['thermal-strain', 'sequential-coupling'],
      exercises: ['ex-therm-restrained-bar'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Calentar un material lo dilata. Esa dilatación, por sí sola, **no genera ningún esfuerzo**: una barra libre sobre una mesa se alarga tan contenta y sigue con esfuerzo cero. El esfuerzo térmico aparece únicamente cuando algo **impide** esa dilatación. Tenlo clarísimo, porque toda la intuición del tema sale de ahí.',
            en: 'Heating a material expands it. That expansion by itself generates **no stress at all**: a free bar on a table lengthens happily and stays at zero stress. Thermal stress appears only when something **prevents** that expansion. Get this completely straight, because all the intuition for the subject follows from it.',
          },
        },
        {
          kind: 'math',
          id: 'therm-thermal-strain',
          name: { es: 'Deformación térmica', en: 'Thermal strain' },
          tex: '\\varepsilon_{\\mathrm{th}} = \\alpha_T\\,\\Delta T, \\qquad \\{\\varepsilon_{\\mathrm{th}}\\} = \\alpha_T\\,\\Delta T\\,\\begin{Bmatrix}1 & 1 & 1 & 0 & 0 & 0\\end{Bmatrix}\\T',
          tags: ['thermal', 'structural', 'coupling', 'constitutive'],
          caption: {
            es: 'En un material isótropo la dilatación térmica es **puramente volumétrica**: alarga por igual en las tres direcciones y no produce ninguna distorsión angular. Por eso las componentes de cortante son cero.',
            en: 'In an isotropic material thermal expansion is **purely volumetric**: it stretches equally in all three directions and produces no angular distortion. That is why the shear components are zero.',
          },
          vars: [
            { sym: '\\alpha_T', desc: { es: 'Coeficiente de dilatación térmica lineal', en: 'Coefficient of linear thermal expansion' }, unit: '\\mathrm{K^{-1}}' },
            { sym: '\\Delta T', desc: { es: 'Incremento de temperatura respecto a la de referencia', en: 'Temperature rise above the reference temperature' }, unit: '\\mathrm{K}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La ley constitutiva se modifica entonces de la forma más natural posible: **solo la parte mecánica de la deformación produce esfuerzo.**',
            en: 'The constitutive law is then modified in the most natural way possible: **only the mechanical part of the strain produces stress.**',
          },
        },
        {
          kind: 'math',
          id: 'therm-constitutive-coupled',
          name: { es: 'Ley de Hooke con deformación térmica', en: 'Hooke’s law with thermal strain' },
          tex: '\\{\\varepsilon\\} = \\underbrace{\\{\\varepsilon_{\\mathrm{mec}}\\}}_{\\text{produce esfuerzo}} + \\underbrace{\\{\\varepsilon_{\\mathrm{th}}\\}}_{\\text{no produce esfuerzo}} \\qquad\\Longrightarrow\\qquad \\{\\sigma\\} = [D]\\left(\\{\\varepsilon\\} - \\alpha_T \\Delta T \\{\\mathbf{1}\\}\\right)',
          tags: ['thermal', 'structural', 'coupling', 'elasticity'],
          caption: {
            es: 'Numéricamente, el término térmico se traslada al segundo miembro y se convierte en un **vector de cargas térmicas equivalentes**. Por eso un análisis estructural con temperaturas se resuelve con exactamente el mismo solver, solo con un $\\{F\\}$ distinto.',
            en: 'Numerically, the thermal term moves to the right-hand side and becomes an **equivalent thermal load vector**. That is why a structural analysis with temperatures is solved by exactly the same solver, just with a different $\\{F\\}$.',
          },
          vars: [
            { sym: '[D]', desc: { es: 'Matriz constitutiva elástica', en: 'Elastic constitutive matrix' }, unit: '\\mathrm{Pa}' },
            { sym: '\\{\\mathbf{1}\\}', desc: { es: 'Vector $(1,1,1,0,0,0)\\T$', en: 'The vector $(1,1,1,0,0,0)\\T$' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'La pieza totalmente restringida', en: 'The fully restrained part' } },
        {
          kind: 'p',
          text: {
            es: 'Toma una barra, sujétala rígidamente por los dos extremos y caliéntala. La barra *querría* alargarse $\\alpha_T \\Delta T L$, pero no puede: la deformación total es cero. Para que eso ocurra, la parte mecánica tiene que cancelar exactamente a la térmica, y de ahí sale un esfuerzo de compresión:',
            en: 'Take a bar, hold it rigidly at both ends, and heat it. The bar *wants* to lengthen by $\\alpha_T \\Delta T L$, but cannot: the total strain is zero. For that to happen the mechanical part must exactly cancel the thermal one, and a compressive stress follows:',
          },
        },
        {
          kind: 'math',
          id: 'therm-fully-restrained-stress',
          name: { es: 'Esfuerzo térmico con restricción total', en: 'Fully restrained thermal stress' },
          tex: '\\varepsilon_{\\mathrm{tot}} = 0 \\ \\Longrightarrow\\ \\varepsilon_{\\mathrm{mec}} = -\\alpha_T\\Delta T \\ \\Longrightarrow\\ \\boxed{\\ \\sigma = -E\\,\\alpha_T\\,\\Delta T\\ }',
          tags: ['thermal', 'structural', 'coupling', 'design'],
          caption: {
            es: 'Observa lo que **no** aparece: la longitud, la sección, la forma. El esfuerzo térmico en restricción total es independiente de la geometría. Una barra de 10 mm y una de 10 m dan exactamente el mismo número.',
            en: 'Note what is **missing**: length, area, shape. Fully restrained thermal stress is independent of geometry. A 10 mm bar and a 10 m bar give exactly the same number.',
          },
          vars: [
            { sym: '\\sigma', desc: { es: 'Esfuerzo axial inducido (negativo = compresión al calentar)', en: 'Induced axial stress (negative = compression on heating)' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: '$\\alpha_T$ [10⁻⁶/K]', en: '$\\alpha_T$ [10⁻⁶/K]' },
            { es: '$E$ [GPa]', en: '$E$ [GPa]' },
            { es: '$\\sigma$ para $\\Delta T = 100$ K', en: '$\\sigma$ for $\\Delta T = 100$ K' },
            { es: '$\\sigma_y$ típico', en: 'Typical $\\sigma_y$' },
          ],
          rows: [
            [
              { es: 'Acero al carbono', en: 'Carbon steel' },
              { es: '12', en: '12' },
              { es: '200', en: '200' },
              { es: '**240 MPa**', en: '**240 MPa**' },
              { es: '275 MPa', en: '275 MPa' },
            ],
            [
              { es: 'Acero inoxidable 304', en: 'Stainless 304' },
              { es: '17', en: '17' },
              { es: '193', en: '193' },
              { es: '**328 MPa**', en: '**328 MPa**' },
              { es: '215 MPa', en: '215 MPa' },
            ],
            [
              { es: 'Aluminio 6061', en: 'Aluminium 6061' },
              { es: '23', en: '23' },
              { es: '70', en: '70' },
              { es: '161 MPa', en: '161 MPa' },
              { es: '275 MPa', en: '275 MPa' },
            ],
            [
              { es: 'Cobre', en: 'Copper' },
              { es: '17', en: '17' },
              { es: '117', en: '117' },
              { es: '199 MPa', en: '199 MPa' },
              { es: '70 MPa', en: '70 MPa' },
            ],
            [
              { es: 'Vidrio', en: 'Glass' },
              { es: '9', en: '9' },
              { es: '70', en: '70' },
              { es: '63 MPa', en: '63 MPa' },
              { es: '~50 MPa (tracción)', en: '~50 MPa (tensile)' },
            ],
          ],
          caption: {
            es: 'Un calentamiento de 100 °C — nada extraordinario en un escape, una soldadura o un proceso industrial — basta para plastificar el acero inoxidable y el cobre, y para romper el vidrio. Y todo con **desplazamiento cero**.',
            en: 'A 100 °C rise — nothing exotic in an exhaust, a weld or an industrial process — is enough to yield stainless steel and copper, and to break glass. All with **zero displacement**.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'El resultado más contraintuitivo del módulo', en: 'The most counter-intuitive result in the module' },
          text: {
            es: 'En un análisis termo-estructural puedes abrir el contorno de desplazamientos, ver **cero en toda la pieza**, y tener 300 MPa de esfuerzo. Es lo contrario de toda tu intuición estructural, donde esfuerzo y deformación van de la mano. Si en un modelo térmico lees el desplazamiento para juzgar la severidad, te vas a equivocar siempre. Mira el esfuerzo.',
            en: 'In a thermal-structural analysis you can open the displacement contour, see **zero everywhere**, and have 300 MPa of stress. It is the opposite of all your structural intuition, where stress and deflection go together. If you read displacement to judge severity in a thermal model, you will be wrong every time. Look at the stress.',
          },
        },
        {
          kind: 'figure',
          diagram: 'thermal-structural',
          caption: {
            es: 'La misma barra con el mismo calentamiento y tres condiciones de apoyo: libre (dilata, esfuerzo cero), restringida en un extremo (dilata, esfuerzo cero) y restringida en ambos (no se mueve, esfuerzo máximo). El esfuerzo lo produce la restricción, no el calor.',
            en: 'The same bar with the same heating and three support conditions: free (expands, zero stress), restrained at one end (expands, zero stress), and restrained at both (does not move, maximum stress). The restraint makes the stress, not the heat.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Cuando la restricción es biaxial — una capa adherida a un sustrato, una placa soldada en su contorno, un revestimiento — el efecto Poisson amplifica el esfuerzo:',
            en: 'When the restraint is biaxial — a layer bonded to a substrate, a plate welded around its edge, a coating — the Poisson effect amplifies the stress:',
          },
        },
        {
          kind: 'math',
          id: 'therm-biaxial-restrained',
          name: { es: 'Esfuerzo térmico con restricción biaxial', en: 'Biaxially restrained thermal stress' },
          tex: '\\sigma_x = \\sigma_y = -\\frac{E\\,\\alpha_T\\,\\Delta T}{1-\\nu}',
          tags: ['thermal', 'structural', 'coupling'],
          caption: {
            es: 'Con $\\nu = 0.3$, el factor $1/(1-\\nu) = 1.43$: un **43 % más** de esfuerzo que en el caso uniaxial, por la misma temperatura. En aceros inoxidables restringidos biaxialmente, 100 °C ya dan 469 MPa.',
            en: 'With $\\nu = 0.3$ the factor $1/(1-\\nu) = 1.43$: **43 % more** stress than the uniaxial case for the same temperature. In biaxially restrained stainless steel, 100 °C already gives 469 MPa.',
          },
        },

        { kind: 'h', text: { es: 'Dilatación diferencial: dos materiales unidos', en: 'Differential expansion: two bonded materials' } },
        {
          kind: 'p',
          text: {
            es: 'No hace falta una restricción externa para generar esfuerzo térmico: basta con unir dos materiales de coeficientes distintos. Cada uno quiere dilatarse de forma diferente y el otro se lo impide. Es el principio del termostato bimetálico, y también la causa del 80 % de los fallos de soldaduras de electrónica y de recubrimientos cerámicos.',
            en: 'No external restraint is needed to generate thermal stress: bonding two materials with different coefficients is enough. Each wants to expand differently and the other prevents it. This is the bimetallic thermostat principle, and also the cause of 80 % of electronics solder-joint and ceramic-coating failures.',
          },
        },
        {
          kind: 'math',
          id: 'therm-differential-expansion',
          name: { es: 'Esfuerzo por dilatación diferencial', en: 'Differential expansion stress' },
          tex: '\\sigma_1 = \\frac{(\\alpha_2-\\alpha_1)\\,\\Delta T}{\\dfrac{1}{E_1} + \\dfrac{A_1}{A_2 E_2}} \\qquad\\xrightarrow[\\ \\text{capa fina sobre sustrato rígido}\\ ]{}\\qquad \\sigma_{\\mathrm{capa}} = \\frac{E_1\\,(\\alpha_2-\\alpha_1)\\,\\Delta T}{1-\\nu_1}',
          tags: ['thermal', 'structural', 'coupling', 'bimaterial'],
          caption: {
            es: 'Un recubrimiento cerámico ($\\alpha \\approx 8\\times10^{-6}$) sobre acero ($12\\times10^{-6}$) enfriado 500 °C desde la deposición desarrolla, con $E=300$ GPa y $\\nu=0.25$, unos **800 MPa de tracción**. Por eso los recubrimientos se agrietan al enfriarse, no al calentarse.',
            en: 'A ceramic coating ($\\alpha \\approx 8\\times10^{-6}$) on steel ($12\\times10^{-6}$) cooled 500 °C from deposition develops, with $E=300$ GPa and $\\nu=0.25$, around **800 MPa of tension**. That is why coatings crack on cooling, not on heating.',
          },
          vars: [
            { sym: '\\alpha_1,\\ \\alpha_2', desc: { es: 'Coeficientes de dilatación de los dos materiales', en: 'Expansion coefficients of the two materials' }, unit: '\\mathrm{K^{-1}}' },
            { sym: 'A_1,\\ A_2', desc: { es: 'Áreas de sección de cada material', en: 'Cross-sectional areas of each material' }, unit: '\\mathrm{m^2}' },
          ],
        },

        { kind: 'h', text: { es: 'Acoplamiento en un sentido y en dos', en: 'One-way and two-way coupling' } },
        {
          kind: 'p',
          text: {
            es: 'La inmensa mayoría de los problemas termo-estructurales se resuelven **secuencialmente**, y con razón: el campo de temperaturas no depende prácticamente de la deformación mecánica, así que se puede calcular primero y pasarlo después como carga.',
            en: 'The vast majority of thermal-structural problems are solved **sequentially**, and rightly so: the temperature field barely depends on the mechanical deformation, so it can be computed first and then handed over as a load.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Análisis térmico', en: 'Thermal analysis' },
              text: {
                es: 'Se resuelve $[K_t]\\{T\\}=\\{Q\\}$ (o el transitorio) con la malla térmica, 1 GDL por nodo. Se obtiene el campo $T(\\mathbf{x})$, o $T(\\mathbf{x},t)$.',
                en: 'Solve $[K_t]\\{T\\}=\\{Q\\}$ (or the transient) on the thermal mesh, 1 DOF per node. This gives the field $T(\\mathbf{x})$, or $T(\\mathbf{x},t)$.',
              },
            },
            {
              title: { es: 'Transferir el campo', en: 'Transfer the field' },
              text: {
                es: 'Las temperaturas nodales se importan al modelo estructural. Lo ideal es usar **la misma malla**: si no, hace falta una interpolación y se pierde precisión justo donde hay gradientes, que es justo donde está el esfuerzo.',
                en: 'The nodal temperatures are imported into the structural model. Ideally you use **the same mesh**: otherwise an interpolation is needed and accuracy is lost precisely where the gradients are, which is precisely where the stress is.',
              },
            },
            {
              title: { es: 'Fijar la temperatura de referencia', en: 'Set the reference temperature' },
              text: {
                es: 'Es el paso que más se olvida. $\\Delta T$ se mide respecto a la temperatura a la que la pieza está **libre de esfuerzos**, que no es necesariamente 20 °C: en una pieza soldada o moldeada puede ser mucho más alta. Equivocarte aquí desplaza todos los esfuerzos en bloque.',
                en: 'The most forgotten step. $\\Delta T$ is measured from the temperature at which the part is **stress-free**, which is not necessarily 20 °C: in a welded or moulded part it can be far higher. Getting it wrong shifts every stress in the model uniformly.',
              },
            },
            {
              title: { es: 'Análisis estructural', en: 'Structural analysis' },
              text: {
                es: 'Se resuelve $[K]\\{u\\}=\\{F_{\\mathrm{mec}}\\}+\\{F_{\\mathrm{th}}\\}$ con 3 GDL por nodo, sumando las cargas mecánicas que ya hubiera. El resultado son desplazamientos y esfuerzos como en cualquier estático.',
                en: 'Solve $[K]\\{u\\}=\\{F_{\\mathrm{mech}}\\}+\\{F_{\\mathrm{th}}\\}$ with 3 DOF per node, adding whatever mechanical loads already existed. The output is displacements and stresses, as in any static run.',
              },
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El acoplamiento **en dos sentidos** — donde la deformación modifica el problema térmico — solo hace falta en situaciones concretas, y conviene reconocerlas porque multiplican por diez el costo:',
            en: 'Two-way coupling — where the deformation feeds back into the thermal problem — is only needed in specific situations, and they are worth recognising because they multiply the cost by ten:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**El contacto se abre o se cierra con la temperatura.** Al dilatarse, dos piezas pueden separarse y cortar el camino térmico, lo que cambia el campo de temperaturas, lo que cambia la dilatación… Es el caso más frecuente de acoplamiento real.',
              en: '**Contact opens or closes with temperature.** As parts expand they may separate and cut the thermal path, which changes the temperature field, which changes the expansion… This is the commonest genuine coupling case.',
            },
            {
              es: '**Calor generado por la deformación.** Disipación plástica en conformado, histéresis en elastómeros, fricción en frenos y embragues.',
              en: '**Heat generated by deformation.** Plastic dissipation in forming, hysteresis in elastomers, friction in brakes and clutches.',
            },
            {
              es: '**Grandes desplazamientos que cambian la geometría térmica.** Si la pieza se mueve tanto que las superficies de intercambio cambian de posición o de área.',
              en: '**Large displacements that change the thermal geometry.** If the part moves enough that the exchange surfaces shift position or area.',
            },
            {
              es: '**Propiedades fuertemente dependientes de la temperatura.** Esto por sí solo no exige acoplamiento en dos sentidos, pero sí hace no lineal el problema térmico.',
              en: '**Strongly temperature-dependent properties.** This alone does not demand two-way coupling, but it does make the thermal problem nonlinear.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error de restricción que arruina estos análisis', en: 'The restraint mistake that ruins these analyses' },
          text: {
            es: 'En un análisis estructural normal, sobrerrestringir se nota poco. En uno térmico es **catastrófico**: cada restricción de más se convierte directamente en esfuerzo. Empotrar las dos caras de una pieza que en realidad se apoya sobre unas guías deslizantes te dará cientos de MPa que no existen. La regla es: restringe el mínimo imprescindible para eliminar los seis movimientos de cuerpo rígido, y modela los apoyos deslizantes como deslizantes.',
            en: 'In an ordinary structural analysis, over-restraining shows up mildly. In a thermal one it is **catastrophic**: every extra restraint turns straight into stress. Fixing both faces of a part that actually rests on sliding guides will hand you hundreds of MPa that do not exist. The rule: restrain the bare minimum needed to remove the six rigid-body motions, and model sliding supports as sliding.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'La prueba del algodón', en: 'The litmus test' },
          text: {
            es: 'Antes de confiar en cualquier modelo termo-estructural, corre un caso de control: aplica un $\\Delta T$ **uniforme** a toda la pieza con las restricciones mínimas. El esfuerzo resultante debe ser prácticamente **cero** en todas partes. Si no lo es, tus restricciones están sobredeterminando la pieza y todos los resultados posteriores llevarán ese error sumado.',
            en: 'Before trusting any thermal-structural model, run a control case: apply a **uniform** $\\Delta T$ to the whole part with minimal restraints. The resulting stress should be essentially **zero** everywhere. If it is not, your restraints are over-constraining the part and every later result carries that error on top.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Y una última conexión: los esfuerzos térmicos de los arranques y paradas de una máquina son **cíclicos**. Un equipo que arranca y para dos veces al día acumula 15 000 ciclos en veinte años, cada uno con su excursión completa de esfuerzo. Eso ya no es un problema estático: es [fatiga térmica](/learn/fatigue), el tema del módulo siguiente.',
            en: 'And one last connection: the thermal stresses of a machine’s start-ups and shut-downs are **cyclic**. Equipment starting and stopping twice a day accumulates 15,000 cycles in twenty years, each with its full stress excursion. That is no longer a static problem: it is [thermal fatigue](/learn/fatigue), the subject of the next module.',
          },
        },
      ],
    },
  ],
}
