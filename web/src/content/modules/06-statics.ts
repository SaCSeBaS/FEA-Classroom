import type { Module } from '../types'

export const statics: Module = {
  id: 'statics',
  track: 'reference',
  number: 6,
  icon: 'static',
  title: { es: 'Análisis estático estructural', en: 'Static structural analysis' },
  summary: {
    es: 'El análisis que más se corre y el que más se interpreta mal: hipótesis, cargas, restricciones, lectura honesta de resultados, singularidades y contacto.',
    en: 'The analysis that gets run the most and misread the most: assumptions, loads, restraints, honest result reading, singularities and contact.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'linear-static-analysis',
      minutes: 16,
      title: { es: 'Análisis estático lineal', en: 'Linear static analysis' },
      summary: {
        es: 'Las tres hipótesis sobre las que se sostiene el 90 % de los análisis que se hacen en el mundo, y exactamente qué rompe cada una.',
        en: 'The three assumptions holding up 90 % of the analyses run in the world, and exactly what breaks each one.',
      },
      objectives: [
        { es: 'Enunciar las tres hipótesis del análisis estático lineal.', en: 'State the three assumptions of linear static analysis.' },
        { es: 'Reconocer, antes de resolver, cuál de ellas va a fallar.', en: 'Recognise, before solving, which one is going to fail.' },
        { es: 'Usar superposición de casos de carga con criterio.', en: 'Use load-case superposition with judgement.' },
        { es: 'Decidir si un problema necesita un análisis no lineal.', en: 'Decide whether a problem needs a nonlinear analysis.' },
      ],
      keyTerms: ['linear-static-analysis', 'small-displacement', 'superposition'],
      exercises: ['ex-stat-reaction-check'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El análisis estático lineal responde una pregunta concreta: **dada una carga que no cambia con el tiempo, ¿cuánto se deforma la pieza y qué esfuerzos aparecen?** Es el análisis más barato, el más rápido y el que mejor se entiende. También es el que más veces se aplica fuera de su dominio de validez.',
            en: 'Linear static analysis answers one concrete question: **given a load that does not change in time, how much does the part deform and what stresses appear?** It is the cheapest analysis, the fastest, and the best understood. It is also the one most often applied outside its domain of validity.',
          },
        },
        {
          kind: 'math',
          id: 'stat-linear-static-system',
          name: { es: 'Sistema estático lineal', en: 'Linear static system' },
          tex: '[K]\\,\\{u\\} = \\{F\\} \\qquad\\text{con}\\qquad [K] \\ \\text{constante},\\ \\ \\{F\\} \\ \\text{independiente de } \\{u\\}',
          tags: ['linear-static', 'stiffness', 'statics'],
          caption: {
            es: 'La palabra importante no es «$[K]$», es «**constante**». Todo el análisis lineal consiste en afirmar que la rigidez con la que empiezas es la rigidez con la que terminas.',
            en: 'The important word is not “$[K]$”, it is “**constant**”. All of linear analysis consists of claiming that the stiffness you start with is the stiffness you end with.',
          },
          vars: [
            { sym: '[K]', desc: { es: 'Matriz de rigidez evaluada en la geometría **sin deformar**', en: 'Stiffness matrix evaluated on the **undeformed** geometry' }, unit: '\\mathrm{N/m}' },
            { sym: '\\{u\\}', desc: { es: 'Desplazamientos nodales', en: 'Nodal displacements' }, unit: '\\mathrm{m}' },
            { sym: '\\{F\\}', desc: { es: 'Fuerzas nodales equivalentes, fijas en magnitud y dirección', en: 'Equivalent nodal forces, fixed in magnitude and direction' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Esa única palabra se traduce en tres hipótesis independientes. No se cumplen o se incumplen en bloque: puedes tener material lineal con grandes desplazamientos, o pequeños desplazamientos con un contacto que abre y cierra. Conviene saber cuál se te ha roto.',
            en: 'That single word unpacks into three independent assumptions. They are not satisfied or violated as a block: you can have a linear material with large displacements, or small displacements with a contact that opens and closes. It is worth knowing which one broke.',
          },
        },

        { kind: 'h', text: { es: 'Las tres hipótesis', en: 'The three assumptions' } },
        {
          kind: 'table',
          head: [
            { es: 'Hipótesis', en: 'Assumption' },
            { es: 'Qué afirma', en: 'What it claims' },
            { es: 'Qué la rompe', en: 'What breaks it' },
          ],
          rows: [
            [
              { es: '**Material lineal**', en: '**Linear material**' },
              { es: '$\\sigma = E\\varepsilon$ en todo el rango de carga; se descarga por el mismo camino', en: '$\\sigma = E\\varepsilon$ over the whole load range; unloading follows the same path' },
              { es: 'Plastificación, elastómeros, plásticos, viscoelasticidad, daño', en: 'Yielding, elastomers, plastics, viscoelasticity, damage' },
            ],
            [
              { es: '**Pequeños desplazamientos**', en: '**Small displacements**' },
              { es: 'La geometría deformada es indistinguible de la original a efectos de equilibrio', en: 'The deformed geometry is indistinguishable from the original for equilibrium purposes' },
              { es: 'Grandes deflexiones, pandeo, rigidización por esfuerzos, cargas seguidoras', en: 'Large deflections, buckling, stress stiffening, follower loads' },
            ],
            [
              { es: '**Condiciones de frontera constantes**', en: '**Constant boundary conditions**' },
              { es: 'Las cargas y los apoyos no cambian durante la aplicación de la carga', en: 'Loads and supports do not change while the load is applied' },
              { es: 'Contacto, holguras, despegue de apoyos, cargas de dirección variable', en: 'Contact, gaps, lift-off at supports, loads that change direction' },
            ],
          ],
        },

        { kind: 'h', text: { es: '1. Material lineal', en: '1. Linear material' } },
        {
          kind: 'p',
          text: {
            es: 'Es la hipótesis más fácil de comprobar y la que más se ignora. El solver lineal **no sabe** que existe un límite elástico: si le pides el esfuerzo en un acero de $\\sigma_y = 250$ MPa bajo una carga que daría 900 MPa, te devolverá 900 MPa con cuatro cifras significativas y un mapa precioso.',
            en: 'This is the easiest assumption to check and the most ignored. A linear solver **does not know** a yield strength exists: ask it for the stress in a steel with $\\sigma_y = 250$ MPa under a load that would give 900 MPa, and it will hand you 900 MPa to four significant figures with a beautiful contour map.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La comprobación de dos segundos', en: 'The two-second check' },
          text: {
            es: 'Después de **cada** análisis lineal, compara el esfuerzo de von Mises máximo con el límite elástico. Si lo supera en alguna región que no sea una singularidad, el resultado no es conservador ni optimista: **es inválido**. El material real habría redistribuido esfuerzo plastificando, y el campo completo sería distinto. Ahí empieza el [Módulo 8](/learn/nonlinear/plasticity).',
            en: 'After **every** linear analysis, compare peak von Mises stress with the yield strength. If it exceeds it anywhere that is not a singularity, the result is neither conservative nor optimistic: **it is invalid**. The real material would have redistributed stress by yielding, and the whole field would be different. That is where [Module 8](/learn/nonlinear/plasticity) begins.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Matiz importante: una plastificación **muy localizada** en un punto de concentración, rodeada de material elástico, no invalida necesariamente el dimensionamiento. Los códigos de diseño lo contemplan explícitamente (por ejemplo, la clasificación de esfuerzos primarios, secundarios y pico de ASME VIII-2). Pero eso es una decisión de código, no una licencia para ignorar el chequeo.',
            en: 'An important nuance: **very localised** yielding at a concentration point, surrounded by elastic material, does not necessarily invalidate the sizing. Design codes handle it explicitly (for instance the primary / secondary / peak stress classification of ASME VIII-2). But that is a code decision, not a licence to skip the check.',
          },
        },

        { kind: 'h', text: { es: '2. Pequeños desplazamientos', en: '2. Small displacements' } },
        {
          kind: 'p',
          text: {
            es: 'El equilibrio se plantea sobre la geometría **sin deformar**. Eso es una aproximación excelente mientras el movimiento sea pequeño comparado con las dimensiones de la pieza, y una aproximación desastrosa en cuanto deja de serlo.',
            en: 'Equilibrium is written on the **undeformed** geometry. That is an excellent approximation while the motion is small compared with the part’s dimensions, and a disastrous one as soon as it is not.',
          },
        },
        {
          kind: 'math',
          id: 'stat-small-displacement-criterion',
          name: { es: 'Criterio de pequeños desplazamientos', en: 'Small displacement criterion' },
          tex: '\\frac{\\delta_{\\max}}{t} \\lesssim \\frac{1}{2} \\qquad\\text{y}\\qquad \\theta_{\\max} \\lesssim 5^\\circ \\qquad\\text{y}\\qquad \\varepsilon_{\\max} \\lesssim 2\\ \\%',
          tags: ['linear-static', 'assumptions', 'statics'],
          caption: {
            es: 'Reglas prácticas, no teoremas. La primera aplica a placas y cáscaras ($t$ = espesor); la segunda a cualquier estructura esbelta; la tercera es el límite habitual de la deformación ingenieril frente a la logarítmica.',
            en: 'Rules of thumb, not theorems. The first applies to plates and shells ($t$ = thickness); the second to any slender structure; the third is the usual limit where engineering strain departs from logarithmic strain.',
          },
          vars: [
            { sym: '\\delta_{\\max}', desc: { es: 'Desplazamiento máximo del modelo', en: 'Maximum displacement in the model' }, unit: '\\mathrm{m}' },
            { sym: 't', desc: { es: 'Espesor de la pared o canto de la sección', en: 'Wall thickness or section depth' }, unit: '\\mathrm{m}' },
            { sym: '\\theta_{\\max}', desc: { es: 'Rotación máxima de cualquier sección', en: 'Maximum rotation of any section' }, unit: '^\\circ' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Hay dos efectos que el análisis lineal pierde por completo. El primero es la **rigidización por esfuerzos**: una membrana o un cable tensado se vuelve más rígido a flexión conforme se carga, porque la tracción interna contribuye a la rigidez transversal. El análisis lineal predice deflexiones muy superiores a las reales. El segundo es el contrario: en compresión, la geometría deformada **reduce** la rigidez hasta anularla — eso es el pandeo, y el análisis estático lineal es ciego a él ([Módulo 9](/learn/buckling/linear-buckling)).',
            en: 'Two effects are lost entirely by linear analysis. The first is **stress stiffening**: a tensioned membrane or cable becomes stiffer in bending as it is loaded, because internal tension contributes to transverse stiffness. Linear analysis predicts deflections far larger than real. The second is the opposite: in compression the deformed geometry **reduces** stiffness until it vanishes — that is buckling, and linear static analysis is blind to it ([Module 9](/learn/buckling/linear-buckling)).',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Cargas seguidoras', en: 'Follower loads' },
          text: {
            es: 'Una presión actúa siempre perpendicular a la superficie. Si la superficie gira, la presión gira con ella: es una **carga seguidora**. En análisis lineal la dirección se congela en la configuración inicial. Para un tubo flexible a presión, o una pala que se tuerce, esto puede cambiar el resultado por completo.',
            en: 'Pressure always acts normal to the surface. If the surface rotates, the pressure rotates with it: it is a **follower load**. In a linear analysis the direction is frozen in the initial configuration. For a flexible pressurised tube, or a blade that twists, this can change the result entirely.',
          },
        },

        { kind: 'h', text: { es: '3. Condiciones de frontera constantes', en: '3. Constant boundary conditions' } },
        {
          kind: 'p',
          text: {
            es: 'La tercera hipótesis es la que más análisis invalida en la práctica industrial, porque se incumple sin que nadie lo note. Basta con que **una región de apoyo se despegue** al cargar, o que **una holgura se cierre**, para que el camino de carga cambie durante la aplicación de la carga. Entonces $[K]$ ya no es constante: depende de $\\{u\\}$.',
            en: 'The third assumption invalidates the most analyses in industrial practice, because it is violated without anyone noticing. It is enough for **a support region to lift off** under load, or for **a gap to close**, for the load path to change while the load is applied. Then $[K]$ is no longer constant: it depends on $\\{u\\}$.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Un apoyo modelado como empotramiento bilateral soporta tracción tan alegremente como compresión. Una pieza apoyada sobre una mesa, no. Si tu modelo lineal muestra reacciones de tracción en un apoyo que físicamente solo puede empujar, el resultado es falso aunque todo lo demás sea impecable: **necesitas contacto**, y el contacto es no lineal por definición ([Contacto](/learn/statics/contact-analysis)).',
            en: 'A support modelled as a bilateral fixity carries tension as happily as compression. A part resting on a table does not. If your linear model shows tensile reactions at a support that can physically only push, the result is false however impeccable everything else is: **you need contact**, and contact is nonlinear by definition ([Contact](/learn/statics/contact-analysis)).',
          },
        },

        { kind: 'h', text: { es: 'La recompensa: superposición', en: 'The reward: superposition' } },
        {
          kind: 'math',
          id: 'stat-superposition',
          name: { es: 'Principio de superposición', en: 'Superposition principle' },
          tex: '\\{u\\}\\!\\left(\\alpha \\{F\\}_1 + \\beta \\{F\\}_2\\right) \\;=\\; \\alpha\\, \\{u\\}_1 \\;+\\; \\beta\\, \\{u\\}_2',
          tags: ['linear-static', 'superposition', 'statics'],
          caption: {
            es: 'Vale para desplazamientos, esfuerzos, deformaciones y reacciones — cualquier cantidad lineal en $\\{u\\}$. **No** vale para el factor de seguridad, ni para el esfuerzo de von Mises, que no son lineales.',
            en: 'It holds for displacements, stresses, strains and reactions — any quantity linear in $\\{u\\}$. It does **not** hold for the safety factor, nor for von Mises stress, which are not linear.',
          },
          vars: [
            { sym: '\\alpha, \\beta', desc: { es: 'Factores de escala arbitrarios de cada caso de carga', en: 'Arbitrary scale factors for each load case' }, unit: '-' },
            { sym: '\\{u\\}_1, \\{u\\}_2', desc: { es: 'Soluciones de los casos de carga unitarios', en: 'Solutions of the unit load cases' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Esta propiedad es la razón por la que el análisis lineal sigue dominando la industria pese a sus limitaciones. Factoriza $[K]$ una sola vez —que es el 95 % del costo— y después resuelve decenas de casos de carga casi gratis. Las normas de diseño están construidas sobre esta idea: cargas unitarias, factores de combinación, envolventes. Sin superposición, cada combinación de carga sería un análisis completo.',
            en: 'This property is why linear analysis still dominates industry despite its limitations. Factorise $[K]$ once — which is 95 % of the cost — and then solve dozens of load cases almost for free. Design codes are built on this idea: unit loads, combination factors, envelopes. Without superposition, every load combination would be a full analysis.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Dónde se cae la superposición', en: 'Where superposition collapses' },
          text: {
            es: 'El factor de seguridad de una combinación **no es** la combinación de los factores de seguridad. Y el von Mises de la suma no es la suma de los von Mises. Superpón siempre las **componentes del tensor de esfuerzos**, y calcula el von Mises y el factor de seguridad al final, sobre el estado combinado.',
            en: 'The safety factor of a combination is **not** the combination of the safety factors. And the von Mises of the sum is not the sum of the von Mises values. Always superpose the **stress tensor components**, then compute von Mises and the safety factor at the end, on the combined state.',
          },
        },

        { kind: 'h', text: { es: '¿Lineal o no lineal?', en: 'Linear or nonlinear?' } },
        {
          kind: 'table',
          head: [
            { es: 'Si en tu problema…', en: 'If in your problem…' },
            { es: 'Entonces', en: 'Then' },
          ],
          rows: [
            [
              { es: 'El esfuerzo máximo queda por debajo de $\\sigma_y$ con margen', en: 'Peak stress stays comfortably below $\\sigma_y$' },
              { es: 'Estático lineal basta', en: 'Linear static is enough' },
            ],
            [
              { es: 'Hay piezas que se tocan, con holgura o con despegue', en: 'Parts touch, with a gap or with lift-off' },
              { es: 'Contacto: no lineal, aunque todo lo demás sea lineal', en: 'Contact: nonlinear, even if everything else is linear' },
            ],
            [
              { es: 'La deflexión supera medio espesor', en: 'Deflection exceeds half a thickness' },
              { es: 'Activa grandes desplazamientos', en: 'Turn on large displacements' },
            ],
            [
              { es: 'Hay compresión en elementos esbeltos', en: 'There is compression in slender members' },
              { es: 'Análisis de pandeo, no estático lineal', en: 'Buckling analysis, not linear static' },
            ],
            [
              { es: 'El material es un elastómero, un plástico o espuma', en: 'The material is an elastomer, a plastic or a foam' },
              { es: 'Hiperelástico o viscoelástico: no lineal desde el primer newton', en: 'Hyperelastic or viscoelastic: nonlinear from the first newton' },
            ],
            [
              { es: 'Solo quieres saber dónde está el camino de carga', en: 'You only want to know where the load path is' },
              { es: 'Estático lineal, siempre: es el primer modelo de cualquier estudio', en: 'Linear static, always: it is the first model of any study' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'El análisis estático lineal no es un análisis «simplificado»: es un análisis **con hipótesis declaradas**. La diferencia entre un buen analista y uno malo no es que el bueno use modelos más complicados — es que el bueno sabe, antes de pulsar calcular, cuál de sus tres hipótesis está más cerca de romperse.',
            en: 'Linear static analysis is not a “simplified” analysis: it is an analysis **with declared assumptions**. The difference between a good analyst and a bad one is not that the good one uses more complicated models — it is that the good one knows, before pressing solve, which of the three assumptions is closest to breaking.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'loads-and-restraints',
      minutes: 20,
      title: { es: 'Cargas y restricciones', en: 'Loads and restraints' },
      summary: {
        es: 'Traducir cómo se sujeta y se carga una pieza en la realidad a condiciones de frontera. Es donde se pierde la mayoría de los análisis.',
        en: 'Translating how a part is really held and loaded into boundary conditions. This is where most analyses are lost.',
      },
      objectives: [
        { es: 'Elegir el tipo de carga adecuado y calcular su magnitud equivalente.', en: 'Choose the right load type and compute its equivalent magnitude.' },
        { es: 'Reconocer y evitar la sobre-restricción.', en: 'Recognise and avoid over-constraint.' },
        { es: 'Aplicar el método 3-2-1 y la liberación inercial.', en: 'Apply the 3-2-1 method and inertia relief.' },
        { es: 'Verificar un conjunto de condiciones de frontera antes de resolver.', en: 'Verify a set of boundary conditions before solving.' },
      ],
      keyTerms: ['bearing-load', 'bolt-preload', 'remote-load', 'over-constraint', 'three-two-one-method', 'inertia-relief'],
      exercises: ['ex-stat-bearing-pressure', 'ex-stat-restraint-design'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La malla la puede arreglar el mallador. El material está en una tabla. Las condiciones de frontera, no: tienes que **inventarlas tú**, porque la realidad no viene con ellas escritas. Son la única parte del modelo sin respuesta objetiva, y por eso concentran casi todos los errores graves.',
            en: 'The mesher can fix the mesh. The material is in a table. Boundary conditions are not: **you have to invent them**, because reality does not come with them written down. They are the one part of the model with no objective answer, which is why they concentrate nearly all serious errors.',
          },
        },
        {
          kind: 'figure',
          diagram: 'boundary-conditions',
          caption: {
            es: 'El catálogo. Arriba, las formas de meter carga; abajo, las formas de sujetar. Cada una impone algo distinto, y ninguna es «la neutra».',
            en: 'The catalogue. Loads above, restraints below. Each imposes something different, and none of them is “the neutral one”.',
          },
        },

        { kind: 'h', text: { es: 'Tipos de carga', en: 'Load types' } },
        {
          kind: 'table',
          head: [
            { es: 'Carga', en: 'Load' },
            { es: 'Qué impone', en: 'What it imposes' },
            { es: 'Cuidado con', en: 'Watch out for' },
          ],
          rows: [
            [
              { es: '**Fuerza**', en: '**Force**' },
              { es: 'Resultante total repartida entre los nodos de la entidad', en: 'Total resultant distributed over the entity’s nodes' },
              { es: 'Sobre un solo nodo genera una singularidad', en: 'On a single node it creates a singularity' },
            ],
            [
              { es: '**Presión**', en: '**Pressure**' },
              { es: 'Tracción normal a la superficie, $p$ constante', en: 'Traction normal to the surface, constant $p$' },
              { es: 'En análisis lineal la dirección no sigue a la superficie', en: 'In linear analysis the direction does not follow the surface' },
            ],
            [
              { es: '**Carga de apoyo** (*bearing*)', en: '**Bearing load**' },
              { es: 'Presión distribuida como $\\cos\\theta$ en media circunferencia', en: 'Pressure distributed as $\\cos\\theta$ over half a circumference' },
              { es: 'Solo vale si el pasador es rígido frente al agujero', en: 'Only valid if the pin is stiff relative to the hole' },
            ],
            [
              { es: '**Carga remota**', en: '**Remote load**' },
              { es: 'Fuerza y momento aplicados en un punto virtual, repartidos por acoplamiento', en: 'Force and moment at a virtual point, spread by coupling' },
              { es: 'Acoplamiento rígido añade rigidez local; usa el deformable', en: 'A rigid coupling adds local stiffness; use the deformable one' },
            ],
            [
              { es: '**Momento**', en: '**Moment**' },
              { es: 'Par aplicado sobre una entidad', en: 'Couple applied on an entity' },
              { es: 'Los nodos de sólido 3D **no tienen GDL de rotación**', en: '3-D solid nodes **have no rotational DOF**' },
            ],
            [
              { es: '**Gravedad / aceleración**', en: '**Gravity / acceleration**' },
              { es: 'Fuerza de cuerpo $\\rho\\,\\mathbf{a}$ en todo el volumen', en: 'Body force $\\rho\\,\\mathbf{a}$ over the whole volume' },
              { es: 'Exige densidad definida; es el error silencioso más común', en: 'Requires density to be defined; the most common silent error' },
            ],
            [
              { es: '**Velocidad de rotación**', en: '**Rotational velocity**' },
              { es: 'Fuerza centrífuga $\\rho\\,\\omega^2 r$', en: 'Centrifugal force $\\rho\\,\\omega^2 r$' },
              { es: 'No es lineal en $\\omega$: no se superpone escalando $\\omega$', en: 'Not linear in $\\omega$: cannot be superposed by scaling $\\omega$' },
            ],
            [
              { es: '**Pretensión de perno**', en: '**Bolt preload**' },
              { es: 'Acortamiento impuesto que genera una tracción conocida', en: 'An imposed shortening producing a known tension' },
              { es: 'Debe aplicarse en un paso previo y luego bloquearse', en: 'Must be applied in a prior step and then locked' },
            ],
          ],
        },
        {
          kind: 'math',
          id: 'stat-pressure-force',
          name: { es: 'Presión equivalente', en: 'Equivalent pressure' },
          tex: 'p = \\frac{F}{A_{\\text{proy}}} \\qquad\\text{con}\\qquad A_{\\text{proy}} = \\int_S \\hat{\\mathbf{n}} \\cdot \\hat{\\mathbf{e}}_F \\,\\dd S',
          tags: ['loads', 'statics'],
          caption: {
            es: 'Sobre superficies curvas, la resultante de una presión es la presión por el **área proyectada** en la dirección de interés, no por el área real. Es el origen de buena parte de los errores de factor 1.5 en recipientes.',
            en: 'On curved surfaces the resultant of a pressure is the pressure times the **projected area** in the direction of interest, not the actual area. It is the source of a good share of the factor-1.5 errors in pressure vessels.',
          },
          vars: [
            { sym: 'F', desc: { es: 'Resultante deseada en la dirección $\\hat{\\mathbf{e}}_F$', en: 'Desired resultant along $\\hat{\\mathbf{e}}_F$' }, unit: '\\mathrm{N}' },
            { sym: 'A_{\\text{proy}}', desc: { es: 'Área proyectada de la superficie cargada', en: 'Projected area of the loaded surface' }, unit: '\\mathrm{m^2}' },
            { sym: '\\hat{\\mathbf{n}}', desc: { es: 'Normal exterior a la superficie', en: 'Outward surface normal' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'stat-bearing-distribution',
          name: { es: 'Distribución de carga de apoyo', en: 'Bearing load distribution' },
          tex: 'p(\\theta) = p_0 \\cos\\theta,\\quad |\\theta| \\le \\tfrac{\\pi}{2} \\qquad\\Longrightarrow\\qquad p_0 = \\frac{4F}{\\pi\\, d\\, t}',
          tags: ['loads', 'statics', 'bearing'],
          caption: {
            es: 'Un pasador rígido en un agujero reparte su carga sobre la mitad comprimida del agujero con una distribución coseno. La presión máxima es un **27 % mayor** que la que daría repartir $F$ uniformemente sobre el área proyectada $d\\,t$.',
            en: 'A rigid pin in a hole spreads its load over the compressed half of the hole with a cosine distribution. Peak pressure is **27 % higher** than spreading $F$ uniformly over the projected area $d\\,t$.',
          },
          vars: [
            { sym: 'p_0', desc: { es: 'Presión máxima, en el punto diametralmente cargado', en: 'Peak pressure, at the diametrally loaded point' }, unit: '\\mathrm{Pa}' },
            { sym: 'F', desc: { es: 'Carga total transmitida por el pasador', en: 'Total load transmitted by the pin' }, unit: '\\mathrm{N}' },
            { sym: 'd', desc: { es: 'Diámetro del agujero', en: 'Hole diameter' }, unit: '\\mathrm{m}' },
            { sym: 't', desc: { es: 'Espesor de la pared del agujero', en: 'Wall thickness at the hole' }, unit: '\\mathrm{m}' },
            { sym: '\\theta', desc: { es: 'Ángulo medido desde la dirección de la carga', en: 'Angle measured from the load direction' }, unit: '\\mathrm{rad}' },
          ],
        },
        {
          kind: 'math',
          id: 'stat-bolt-preload',
          name: { es: 'Pretensión de perno', en: 'Bolt preload' },
          tex: 'F_i = \\frac{T}{K\\, d} \\qquad\\text{habitualmente}\\qquad F_i \\approx 0.75\\, A_t\\, \\sigma_p',
          tags: ['loads', 'statics', 'bolt'],
          caption: {
            es: 'Izquierda: la pretensión obtenida de un par de apriete, con $K \\approx 0.2$ para rosca seca. Derecha: la pretensión de diseño habitual, un 75 % de la carga de prueba.',
            en: 'Left: preload from a tightening torque, with $K \\approx 0.2$ for dry threads. Right: the usual design preload, 75 % of the proof load.',
          },
          vars: [
            { sym: 'F_i', desc: { es: 'Pretensión axial del perno', en: 'Axial bolt preload' }, unit: '\\mathrm{N}' },
            { sym: 'T', desc: { es: 'Par de apriete aplicado', en: 'Applied tightening torque' }, unit: '\\mathrm{N\\,m}' },
            { sym: 'K', desc: { es: 'Factor de par; 0.2 seco, 0.15 lubricado, con gran dispersión', en: 'Nut factor; 0.2 dry, 0.15 lubricated, with large scatter' }, unit: '-' },
            { sym: 'A_t', desc: { es: 'Área resistente a tracción de la rosca', en: 'Tensile stress area of the thread' }, unit: '\\mathrm{m^2}' },
            { sym: '\\sigma_p', desc: { es: 'Carga de prueba del grado del perno', en: 'Proof strength of the bolt grade' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Cómo se aplica realmente una pretensión', en: 'How a preload is actually applied' },
          text: {
            es: 'En dos pasos de carga. En el primero el solver impone el acortamiento necesario para alcanzar $F_i$ y la junta se comprime. En el segundo, **la longitud del perno se bloquea** y se aplica la carga de servicio: el perno ve entonces solo una fracción del incremento, repartida según la rigidez relativa de perno y junta. Si aplicas pretensión y carga en un único paso, el resultado no significa nada.',
            en: 'In two load steps. In the first, the solver imposes the shortening needed to reach $F_i$ and the joint compresses. In the second, **the bolt length is locked** and the service load is applied: the bolt then sees only a fraction of the increment, split by the relative stiffness of bolt and joint. Apply preload and service load in a single step and the result means nothing.',
          },
        },

        { kind: 'h', text: { es: 'Restricciones', en: 'Restraints' } },
        {
          kind: 'table',
          head: [
            { es: 'Restricción', en: 'Restraint' },
            { es: 'GDL que fija', en: 'DOF it fixes' },
            { es: 'Realidad que representa', en: 'Reality it represents' },
          ],
          rows: [
            [
              { es: 'Empotramiento (*fixed*)', en: 'Fixed support' },
              { es: 'Todos los de la entidad', en: 'All of them on the entity' },
              { es: 'Casi ninguna. Una soldadura a un bastidor infinitamente rígido', en: 'Almost none. A weld to an infinitely rigid frame' },
            ],
            [
              { es: 'Desplazamiento impuesto', en: 'Prescribed displacement' },
              { es: 'Los componentes que especifiques', en: 'Whichever components you specify' },
              { es: 'Un apoyo que se mueve de forma conocida; asentamientos', en: 'A support moving in a known way; settlements' },
            ],
            [
              { es: 'Sin fricción / simetría', en: 'Frictionless / symmetry' },
              { es: 'Solo la normal a la cara', en: 'Only the face normal' },
              { es: 'Un plano de simetría; un apoyo deslizante lubricado', en: 'A symmetry plane; a lubricated sliding support' },
            ],
            [
              { es: 'Soporte cilíndrico', en: 'Cylindrical support' },
              { es: 'Radial y/o axial y/o tangencial, por separado', en: 'Radial and/or axial and/or tangential, separately' },
              { es: 'Un eje en un cojinete, con giro libre', en: 'A shaft in a bearing, free to rotate' },
            ],
            [
              { es: 'Compresión únicamente', en: 'Compression only' },
              { es: 'La normal, solo si el nodo empuja', en: 'The normal, only when the node pushes' },
              { es: 'Una pieza apoyada que puede despegar. **No lineal**', en: 'A resting part that can lift off. **Nonlinear**' },
            ],
            [
              { es: 'Desplazamiento remoto', en: 'Remote displacement' },
              { es: 'GDL de un punto virtual acoplado a una cara', en: 'DOF of a virtual point coupled to a face' },
              { es: 'Una conexión real que permite deformación local', en: 'A real connection that allows local deformation' },
            ],
            [
              { es: 'Resorte elástico', en: 'Elastic foundation / spring' },
              { es: 'Ninguno: añade rigidez $k$ al suelo', en: 'None: adds stiffness $k$ to ground' },
              { es: 'Un apoyo flexible real: junta, tornillo, terreno', en: 'A genuinely flexible support: gasket, bolt, soil' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El atajo más caro del MEF', en: 'The most expensive shortcut in FEM' },
          text: {
            es: 'Empotrar una cara completa impone **desplazamiento nulo en las tres direcciones en todos sus nodos**. Eso significa que el material de esa cara no puede contraerse por efecto Poisson al traccionarse, ni dilatarse al calentarse, ni girar lo más mínimo. En la realidad **nada** se comporta así. El modelo responde creando un pico de esfuerzo en el borde de la cara empotrada que no existe en la pieza, que crece al refinar la malla, y que muchísimos informes reportan como el esfuerzo máximo del componente.',
            en: 'Fixing a whole face imposes **zero displacement in all three directions at every one of its nodes**. That means the material on that face cannot contract by Poisson effect under tension, cannot expand when heated, cannot rotate even slightly. **Nothing** in reality behaves that way. The model responds by creating a stress peak at the edge of the fixed face that does not exist in the part, that grows as you refine the mesh, and that an enormous number of reports quote as the component’s maximum stress.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Las alternativas casi siempre existen y casi siempre son mejores: restringir solo la componente que realmente está impedida; modelar el elemento que sujeta (el tornillo, la brida, el bastidor) aunque sea de forma burda; usar resortes con la rigidez estimada de la unión; o aplicar el desplazamiento remoto, que permite deformación local de la cara mientras controla su movimiento de conjunto.',
            en: 'Alternatives almost always exist and are almost always better: restrain only the component genuinely prevented; model the holding element (the bolt, the flange, the frame) even crudely; use springs with the joint’s estimated stiffness; or apply a remote displacement, which lets the face deform locally while controlling its overall motion.',
          },
        },

        { kind: 'h', text: { es: 'Restringir sin sobre-restringir', en: 'Restraining without over-constraining' } },
        {
          kind: 'math',
          id: 'stat-restraint-balance',
          name: { es: 'Balance de restricciones', en: 'Restraint balance' },
          tex: 'n_{\\text{GDL restringidos, independientes}} \\;=\\; n_{\\mathrm{MCR}} \\;=\\; \\begin{cases} 6 & \\text{en 3D} \\\\ 3 & \\text{en 2D} \\end{cases}',
          tags: ['statics', 'constraints', 'boundary-conditions'],
          caption: {
            es: 'Ni uno menos —matriz singular— ni uno más —esfuerzos artificiales y reacciones repartidas de forma arbitraria. El exceso de restricción no da ningún error: da un resultado equivocado.',
            en: 'No fewer — singular matrix — and no more — artificial stresses and arbitrarily split reactions. Over-constraint produces no error message: it produces a wrong result.',
          },
          vars: [
            { sym: 'n_{\\mathrm{MCR}}', desc: { es: 'Movimientos de cuerpo rígido a eliminar', en: 'Rigid body motions to be removed' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La **sobre-restricción** es más insidiosa que la falta de restricción, porque no falla: resuelve y devuelve números. Si sujetas una pieza por dos caras opuestas y luego la calientas, el modelo generará esfuerzos térmicos enormes que en la realidad no existirían si una de las dos sujeciones permitiera deslizar un milímetro. El resultado es perfectamente consistente con lo que le pediste, y perfectamente inútil.',
            en: '**Over-constraint** is more insidious than under-constraint, because it does not fail: it solves and returns numbers. Hold a part by two opposite faces and heat it, and the model will generate enormous thermal stresses that would not exist in reality if one of the two holds allowed a millimetre of slip. The result is perfectly consistent with what you asked for, and perfectly useless.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'El método 3-2-1', en: 'The 3-2-1 method' },
              text: {
                es: 'Elimina los seis movimientos de cuerpo rígido con el **mínimo** número de restricciones, sin impedir ninguna deformación. Se usa cuando la pieza está en equilibrio por sí misma y solo necesitas anclarla numéricamente.',
                en: 'Remove the six rigid-body motions with the **minimum** number of restraints, without preventing any deformation. Used when the part is in equilibrium on its own and you only need to anchor it numerically.',
              },
            },
            {
              title: { es: '3: fija un plano', en: '3: fix a plane' },
              text: {
                es: 'Tres nodos no colineales, cada uno restringido **solo** en la dirección normal al plano que definen. Eso elimina una traslación y dos rotaciones.',
                en: 'Three non-collinear nodes, each restrained **only** in the direction normal to the plane they define. That removes one translation and two rotations.',
              },
            },
            {
              title: { es: '2: fija una línea', en: '2: fix a line' },
              text: {
                es: 'Dos de esos nodos, o dos nuevos, restringidos en una segunda dirección perpendicular. Eso elimina otra traslación y la tercera rotación.',
                en: 'Two of those nodes, or two new ones, restrained in a second perpendicular direction. That removes another translation and the third rotation.',
              },
            },
            {
              title: { es: '1: fija un punto', en: '1: fix a point' },
              text: {
                es: 'Un nodo restringido en la tercera dirección. Total: seis GDL restringidos, seis movimientos de cuerpo rígido eliminados, **cero rigidez añadida**.',
                en: 'One node restrained in the third direction. Total: six restrained DOF, six rigid-body motions removed, **zero added stiffness**.',
              },
            },
            {
              title: { es: 'Verifica', en: 'Verify' },
              text: {
                es: 'Las reacciones en esos seis GDL deben salir **prácticamente nulas** si la pieza está autoequilibrada. Si no lo son, tus cargas no están en equilibrio y el 3-2-1 está absorbiendo la diferencia.',
                en: 'The reactions at those six DOF should come out **essentially zero** if the part is self-equilibrated. If they are not, your loads are out of balance and the 3-2-1 is absorbing the difference.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Resortes débiles', en: 'Weak springs' },
          text: {
            es: 'Muchos solvers ofrecen añadir «resortes débiles» automáticamente para quitar movimientos de cuerpo rígido. Es un parche útil para que el análisis corra, pero **no es una condición de frontera**: si las reacciones en esos resortes no son despreciables frente a las cargas aplicadas, están sosteniendo la pieza y tu modelo está mal planteado. Compruébalo siempre antes de aceptar el resultado.',
            en: 'Many solvers offer to add “weak springs” automatically to remove rigid-body motions. It is a useful patch to make the analysis run, but **it is not a boundary condition**: if the reactions in those springs are not negligible against the applied loads, they are holding the part up and your model is ill-posed. Always check before accepting the result.',
          },
        },

        { kind: 'h', text: { es: 'Liberación inercial', en: 'Inertia relief' } },
        {
          kind: 'p',
          text: {
            es: 'Hay estructuras que **no están sujetas a nada**: un avión en vuelo, un satélite, un vehículo acelerando, una pieza en caída libre. Sujetarlas artificialmente introduce reacciones y esfuerzos que no existen. La **liberación inercial** resuelve el problema correctamente: el solver calcula la aceleración de cuerpo rígido que equilibra exactamente las cargas aplicadas, la aplica como fuerza de cuerpo distribuida según la masa, y el conjunto queda autoequilibrado.',
            en: 'Some structures are **held by nothing**: an aircraft in flight, a satellite, an accelerating vehicle, a part in free fall. Restraining them artificially introduces reactions and stresses that do not exist. **Inertia relief** solves the problem properly: the solver computes the rigid-body acceleration that exactly balances the applied loads, applies it as a mass-distributed body force, and the whole thing becomes self-equilibrated.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'La liberación inercial sigue necesitando un 3-2-1 para anclar numéricamente el modelo, pero esas restricciones no reciben carga: sus reacciones salen del orden del error de redondeo. Si no es así, falta masa en el modelo, o hay cargas que el solver no está incluyendo en el balance.',
            en: 'Inertia relief still needs a 3-2-1 to anchor the model numerically, but those restraints carry no load: their reactions come out at round-off level. If they do not, mass is missing from the model, or there are loads the solver is not including in the balance.',
          },
        },

        { kind: 'h', text: { es: 'Verificación antes de resolver', en: 'Verification before solving' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Dibuja el diagrama de cuerpo libre a mano.** Si no puedes equilibrar la pieza en un papel, el modelo tampoco lo va a hacer por ti.',
              en: '**Draw the free-body diagram by hand.** If you cannot balance the part on paper, the model is not going to do it for you.',
            },
            {
              es: '**Cuenta los GDL restringidos independientes.** Exactamente seis en 3D, salvo que estés sujetando algo que realmente está sujeto por más.',
              en: '**Count the independent restrained DOF.** Exactly six in 3-D, unless you are holding something genuinely held by more.',
            },
            {
              es: '**Pregúntate, para cada restricción, qué pieza real la produce.** Si la respuesta es «ninguna, es para que no se mueva», tienes un problema.',
              en: '**For each restraint, ask which real part produces it.** If the answer is “none, it is so it does not move”, you have a problem.',
            },
            {
              es: '**Comprueba que la densidad está definida** si hay gravedad, rotación o aceleración. Una densidad en cero da un análisis que corre y no carga nada.',
              en: '**Check density is defined** if there is gravity, rotation or acceleration. Zero density gives an analysis that runs and loads nothing.',
            },
            {
              es: '**Verifica las unidades de la carga** contra el sistema de unidades del modelo. El error de MPa frente a Pa es de seis órdenes de magnitud y no genera ningún aviso.',
              en: '**Check the load units** against the model’s unit system. The MPa-versus-Pa mistake is six orders of magnitude and produces no warning.',
            },
            {
              es: '**Corre una vez con malla gruesa y mira la deformada amplificada.** Diez segundos que detectan la mayoría de los errores de condiciones de frontera.',
              en: '**Run once on a coarse mesh and look at the amplified deformed shape.** Ten seconds that catch most boundary-condition errors.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un modelo bien restringido tiene una propiedad reconocible: **puedes explicar cada restricción señalando una pieza del conjunto real**. Si para justificar una tienes que decir «es para que converja», no es una condición de frontera: es una muleta, y está metiendo carga en tu resultado.',
            en: 'A well-restrained model has a recognisable property: **you can justify every restraint by pointing at a part of the real assembly**. If justifying one requires saying “it is so it converges”, it is not a boundary condition: it is a crutch, and it is putting load into your result.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'interpreting-results',
      minutes: 18,
      title: { es: 'Interpretación de resultados', en: 'Interpreting results' },
      summary: {
        es: 'El orden en que se leen los resultados, qué esfuerzo mirar, y qué te está diciendo la discontinuidad entre esfuerzos nodales y de elemento.',
        en: 'The order in which results are read, which stress to look at, and what the discontinuity between nodal and element stress is telling you.',
      },
      objectives: [
        { es: 'Leer un resultado en el orden que detecta errores, no en el que los esconde.', en: 'Read a result in the order that catches errors, not the one that hides them.' },
        { es: 'Verificar el equilibrio de reacciones.', en: 'Verify reaction equilibrium.' },
        { es: 'Distinguir esfuerzo nodal promediado de esfuerzo de elemento y usar la diferencia como estimador de error.', en: 'Distinguish averaged nodal stress from element stress and use the difference as an error estimator.' },
        { es: 'Elegir el criterio de esfuerzo adecuado al material y al código.', en: 'Choose the stress measure appropriate to the material and the code.' },
      ],
      keyTerms: ['reaction-force', 'nodal-averaging'],
      exercises: ['ex-stat-reaction-check'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El solver termina y aparece el contorno de von Mises con su máximo en rojo. Esa es la peor forma posible de empezar a leer un resultado, porque es la única que no comprueba nada: el número rojo sale igual de bonito si has puesto la carga al revés.',
            en: 'The solver finishes and up comes the von Mises contour with its maximum in red. That is the worst possible way to start reading a result, because it is the only one that checks nothing: the red number comes out just as pretty if you applied the load backwards.',
          },
        },

        { kind: 'h', text: { es: 'El orden que funciona', en: 'The order that works' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: '1. La deformada, exagerada', en: '1. The deformed shape, exaggerated' },
              text: {
                es: '¿Se dobla hacia donde debía? ¿Gira algo que no debería girar? ¿Hay una pieza que se mete dentro de otra? Este paso de diez segundos detecta cargas con el signo cambiado, restricciones aplicadas a la cara equivocada y contactos sin definir.',
                en: 'Does it bend the way it should? Is something rotating that should not? Is one part passing through another? This ten-second step catches sign-flipped loads, restraints on the wrong face and undefined contacts.',
              },
            },
            {
              title: { es: '2. El equilibrio de reacciones', en: '2. Reaction equilibrium' },
              text: {
                es: 'La suma vectorial de las reacciones debe igualar y oponerse a la suma de las cargas aplicadas, incluido el peso propio. Es la verificación más barata que existe y la más ignorada.',
                en: 'The vector sum of reactions must equal and oppose the sum of applied loads, self-weight included. It is the cheapest verification there is, and the most ignored.',
              },
            },
            {
              title: { es: '3. El orden de magnitud del desplazamiento', en: '3. Displacement order of magnitude' },
              text: {
                es: 'Idealiza la pieza como una viga o una barra y estima la deflexión a mano. Si el MEF te da algo cien veces mayor, no refines la malla: busca el error de unidades o la restricción que falta.',
                en: 'Idealise the part as a beam or a bar and estimate the deflection by hand. If FEM gives you something a hundred times larger, do not refine the mesh: go find the units error or the missing restraint.',
              },
            },
            {
              title: { es: '4. La discontinuidad de esfuerzos', en: '4. Stress discontinuity' },
              text: {
                es: 'Compara el contorno promediado con el no promediado. La diferencia te dice si la malla es suficiente **antes** de que te fijes en el valor máximo.',
                en: 'Compare the averaged contour with the unaveraged one. The difference tells you whether the mesh is sufficient **before** you look at the peak value.',
              },
            },
            {
              title: { es: '5. Ahora sí, el esfuerzo', en: '5. Now, finally, the stress' },
              text: {
                es: 'Y con una pregunta encima: ¿dónde está el máximo? Si está sobre una arista viva, un punto de carga o el borde de una cara empotrada, **ese número no significa nada**.',
                en: 'And with one question attached: where is the maximum? If it sits on a sharp edge, a load point or the edge of a fixed face, **that number means nothing**.',
              },
            },
          ],
        },
        {
          kind: 'math',
          id: 'stat-reaction-equilibrium',
          name: { es: 'Equilibrio global de reacciones', en: 'Global reaction equilibrium' },
          tex: '\\sum_i \\mathbf{R}_i + \\sum_j \\mathbf{F}_j + \\int_\\Omega \\rho\\,\\mathbf{g}\\,\\dd\\Omega = \\mathbf{0} \\qquad\\text{y}\\qquad \\sum_i \\mathbf{r}_i \\times \\mathbf{R}_i + \\sum_j \\mathbf{r}_j \\times \\mathbf{F}_j = \\mathbf{0}',
          tags: ['statics', 'verification', 'equilibrium'],
          caption: {
            es: 'Fuerzas **y** momentos. El balance de momentos es el que detecta cargas aplicadas en el punto equivocado, que el balance de fuerzas deja pasar sin inmutarse.',
            en: 'Forces **and** moments. The moment balance is the one that catches loads applied at the wrong point, which the force balance lets through without flinching.',
          },
          vars: [
            { sym: '\\mathbf{R}_i', desc: { es: 'Reacción en el apoyo $i$', en: 'Reaction at support $i$' }, unit: '\\mathrm{N}' },
            { sym: '\\mathbf{F}_j', desc: { es: 'Carga aplicada $j$', en: 'Applied load $j$' }, unit: '\\mathrm{N}' },
            { sym: '\\mathbf{r}_i', desc: { es: 'Vector de posición del punto de aplicación', en: 'Position vector of the application point' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Si las reacciones no cierran, la causa está casi siempre en una de cuatro cosas: una restricción adicional que no recordabas haber puesto, un contacto que está transmitiendo parte de la carga a otro sitio, una carga aplicada sobre una entidad distinta de la que creías, o resortes débiles sosteniendo el modelo. Ninguna de las cuatro se arregla refinando la malla.',
            en: 'If the reactions do not close, the cause is almost always one of four things: an extra restraint you forgot you applied, a contact carrying part of the load elsewhere, a load applied to a different entity than you thought, or weak springs holding the model up. None of the four is fixed by refining the mesh.',
          },
        },

        { kind: 'h', text: { es: 'Dónde se calcula realmente el esfuerzo', en: 'Where the stress is actually computed' } },
        {
          kind: 'p',
          text: {
            es: 'El solver no calcula esfuerzos en los nodos. Calcula desplazamientos nodales, los deriva para obtener deformaciones y aplica la ley constitutiva **en los puntos de integración de Gauss**, que están en el interior del elemento. Los valores nodales que ves en pantalla son el resultado de dos operaciones posteriores: extrapolar del punto de Gauss al nodo, y **promediar** las contribuciones de todos los elementos que comparten ese nodo.',
            en: 'The solver does not compute stresses at nodes. It computes nodal displacements, differentiates them to get strains, and applies the constitutive law **at the Gauss integration points**, which lie inside the element. The nodal values you see on screen are the result of two later operations: extrapolating from the Gauss point to the node, and **averaging** the contributions of every element sharing that node.',
          },
        },
        {
          kind: 'math',
          id: 'stat-nodal-averaging',
          name: { es: 'Promediado nodal de esfuerzos', en: 'Nodal stress averaging' },
          tex: '\\boldsymbol{\\sigma}_n^{\\,\\text{prom}} = \\frac{1}{m}\\sum_{e=1}^{m} \\boldsymbol{\\sigma}_n^{(e)}',
          tags: ['statics', 'post-processing', 'stress'],
          caption: {
            es: 'El promedio aritmético (a veces ponderado por volumen) de los esfuerzos que cada uno de los $m$ elementos adyacentes extrapola a ese nodo. Es cosmética **y** es información: la dispersión entre ellos es un estimador de error.',
            en: 'The arithmetic (sometimes volume-weighted) average of the stresses each of the $m$ adjacent elements extrapolates to that node. It is cosmetic **and** it is information: the scatter between them is an error estimator.',
          },
          vars: [
            { sym: '\\boldsymbol{\\sigma}_n^{(e)}', desc: { es: 'Esfuerzo que el elemento $e$ extrapola al nodo $n$', en: 'Stress element $e$ extrapolates to node $n$' }, unit: '\\mathrm{Pa}' },
            { sym: 'm', desc: { es: 'Número de elementos que comparten el nodo', en: 'Number of elements sharing the node' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'stat-stress-discontinuity',
          name: { es: 'Indicador de discontinuidad de esfuerzos', en: 'Stress discontinuity indicator' },
          tex: '\\eta_n = \\frac{\\max_e \\sigma_n^{(e)} - \\min_e \\sigma_n^{(e)}}{\\sigma_n^{\\,\\text{prom}}} \\times 100\\ \\%',
          tags: ['statics', 'post-processing', 'verification', 'error'],
          caption: {
            es: 'La solución exacta de elasticidad tiene esfuerzos continuos; la solución de elementos finitos no. **El salto que queda es error de discretización puro**, y se puede leer directamente en pantalla sin ningún cálculo adicional.',
            en: 'The exact elasticity solution has continuous stresses; the finite element solution does not. **The jump that remains is pure discretisation error**, readable directly on screen with no extra computation.',
          },
          vars: [
            { sym: '\\eta_n', desc: { es: 'Discontinuidad relativa en el nodo $n$', en: 'Relative discontinuity at node $n$' }, unit: '\\%' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Discontinuidad $\\eta$', en: 'Discontinuity $\\eta$' },
            { es: 'Lectura', en: 'Reading' },
            { es: 'Acción', en: 'Action' },
          ],
          rows: [
            [
              { es: '< 5 %', en: '< 5 %' },
              { es: 'Malla suficiente en esa región', en: 'Mesh sufficient in that region' },
              { es: 'Ninguna', en: 'None' },
            ],
            [
              { es: '5 – 15 %', en: '5 – 15 %' },
              { es: 'Error de discretización apreciable', en: 'Appreciable discretisation error' },
              { es: 'Refinar si el máximo está ahí', en: 'Refine if the peak is there' },
            ],
            [
              { es: '> 15 %', en: '> 15 %' },
              { es: 'La malla no resuelve el gradiente', en: 'The mesh does not resolve the gradient' },
              { es: 'Refinar; no reportar ese valor', en: 'Refine; do not report that value' },
            ],
            [
              { es: 'No baja al refinar', en: 'Does not fall under refinement' },
              { es: 'Singularidad', en: 'Singularity' },
              { es: 'Cambiar el modelo, no la malla', en: 'Change the model, not the mesh' },
            ],
            [
              { es: 'Alta en una frontera de materiales', en: 'High at a material interface' },
              { es: 'Correcto: el esfuerzo **sí** es discontinuo ahí', en: 'Correct: the stress **is** discontinuous there' },
              { es: 'Desactivar el promediado entre cuerpos', en: 'Turn off averaging across bodies' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Apaga el promediado una vez', en: 'Turn averaging off once' },
          text: {
            es: 'El promediado nodal es la función de post-proceso que más errores ha ocultado en la historia del MEF. Un contorno promediado es suave y convincente incluso sobre una malla desastrosa. **Mira el contorno sin promediar al menos una vez por análisis**: si se ve como un mosaico de parches de colores distintos, tu malla no está resolviendo el campo, por bonito que quede el otro.',
            en: 'Nodal averaging is the post-processing feature that has hidden the most errors in the history of FEM. An averaged contour looks smooth and convincing even over a disastrous mesh. **Look at the unaveraged contour at least once per analysis**: if it looks like a mosaic of differently coloured patches, your mesh is not resolving the field, however nice the other one looks.',
          },
        },

        { kind: 'h', text: { es: 'Qué esfuerzo leer', en: 'Which stress to read' } },
        {
          kind: 'table',
          head: [
            { es: 'Medida', en: 'Measure' },
            { es: 'Úsala con', en: 'Use it for' },
            { es: 'No la uses con', en: 'Do not use it for' },
          ],
          rows: [
            [
              { es: 'von Mises $\\sigma_{vm}$', en: 'von Mises $\\sigma_{vm}$' },
              { es: 'Metales dúctiles: fluencia', en: 'Ductile metals: yielding' },
              { es: 'Fundición, cerámica, hormigón, compuestos', en: 'Cast iron, ceramics, concrete, composites' },
            ],
            [
              { es: 'Esfuerzo principal máximo $\\sigma_1$', en: 'Maximum principal stress $\\sigma_1$' },
              { es: 'Materiales frágiles; apertura de grietas; adhesivos', en: 'Brittle materials; crack opening; adhesives' },
              { es: 'Fluencia de metales dúctiles', en: 'Yielding of ductile metals' },
            ],
            [
              { es: 'Tresca / cortante máximo', en: 'Tresca / maximum shear' },
              { es: 'Códigos de recipientes a presión (ASME VIII-1)', en: 'Pressure vessel codes (ASME VIII-1)' },
              { es: 'Comparaciones con datos ensayados en von Mises', en: 'Comparisons with data measured in von Mises' },
            ],
            [
              { es: 'von Mises con signo', en: 'Signed von Mises' },
              { es: 'Distinguir zonas de tracción y compresión de un vistazo', en: 'Telling tension from compression at a glance' },
              { es: 'Como criterio de fallo por sí solo', en: 'As a failure criterion in its own right' },
            ],
            [
              { es: 'Componentes $\\sigma_{xx}, \\tau_{xy}\\ldots$', en: 'Components $\\sigma_{xx}, \\tau_{xy}\\ldots$' },
              { es: 'Compuestos, soldaduras, comparar con un cálculo a mano', en: 'Composites, welds, comparing with a hand calculation' },
              { es: 'Cuando la orientación del sistema local no está clara', en: 'When the local system orientation is unclear' },
            ],
            [
              { es: 'Esfuerzo linealizado por el espesor', en: 'Through-thickness linearised stress' },
              { es: 'Códigos de diseño: separa membrana, flexión y pico', en: 'Design codes: separates membrane, bending and peak' },
              { es: 'Geometrías donde no hay un espesor definible', en: 'Geometries with no definable thickness' },
            ],
          ],
        },
        {
          kind: 'math',
          id: 'stat-safety-factor',
          name: { es: 'Factor de seguridad estático', en: 'Static safety factor' },
          tex: 'n = \\frac{\\sigma_{\\text{admisible}}}{\\sigma_{\\text{equivalente}}} \\qquad\\text{p. ej.}\\qquad n = \\frac{\\sigma_y}{\\sigma_{vm}}',
          tags: ['statics', 'design', 'safety'],
          caption: {
            es: 'El numerador lo pone el código de diseño, no el certificado del material; el denominador lo pones tú, y depende de todas las decisiones de modelado de este módulo.',
            en: 'The numerator comes from the design code, not the material certificate; the denominator comes from you, and depends on every modelling decision in this module.',
          },
          vars: [
            { sym: '\\sigma_{\\text{admisible}}', desc: { es: 'Esfuerzo admisible según el código aplicable', en: 'Allowable stress per the applicable code' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma_{\\text{equivalente}}', desc: { es: 'Esfuerzo equivalente según el criterio elegido', en: 'Equivalent stress under the chosen criterion' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          text: {
            es: 'El von Mises no distingue tracción de compresión: para una fundición gris, cuya resistencia a compresión triplica la de tracción, reportar von Mises es un error de criterio, no de cálculo. Lo mismo vale para hormigón, cerámicas y uniones adhesivas. **El criterio lo elige el material, no el software.**',
            en: 'Von Mises does not distinguish tension from compression: for grey cast iron, whose compressive strength is three times its tensile strength, reporting von Mises is an error of judgement, not of computation. The same applies to concrete, ceramics and adhesive joints. **The material chooses the criterion, not the software.**',
          },
        },

        { kind: 'h', text: { es: 'Errores de lectura habituales', en: 'Common reading errors' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Reportar el máximo global sin mirar dónde está.** En nueve de cada diez modelos con empotramientos, el máximo está en un artefacto.',
              en: '**Reporting the global maximum without looking where it is.** In nine out of ten models with fixed supports, the maximum sits on an artefact.',
            },
            {
              es: '**Leer la deformada sin comprobar la escala.** El factor de amplificación automático puede ser 1 o 2000: una deformada «enorme» puede ser de micras.',
              en: '**Reading the deformed shape without checking the scale.** The automatic amplification factor can be 1 or 2000: an “enormous” deformation can be microns.',
            },
            {
              es: '**Comparar máximos entre dos mallas distintas.** El máximo puede estar en sitios distintos. Compara siempre el valor en el **mismo punto físico** o promediado sobre la misma área.',
              en: '**Comparing maxima between two different meshes.** The maximum may be in different places. Always compare the value at the **same physical point**, or averaged over the same area.',
            },
            {
              es: '**Ignorar el signo de las reacciones en un apoyo unilateral.** Una reacción de tracción en algo que solo puede empujar invalida el modelo.',
              en: '**Ignoring the sign of reactions at a unilateral support.** A tensile reaction at something that can only push invalidates the model.',
            },
            {
              es: '**Tomar el esfuerzo en la superficie de un sólido como el esfuerzo en el material.** En la superficie libre una componente principal es cero: ese es el estado correcto, pero muchas correlaciones de fatiga están escritas en otro.',
              en: '**Taking surface stress in a solid as the stress in the material.** On a free surface one principal component is zero: that is the correct state, but many fatigue correlations are written in a different one.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Sondea un camino, no un punto', en: 'Probe a path, not a point' },
          text: {
            es: 'En lugar de leer el valor en un nodo, define un **camino** a través del espesor o a lo largo de la superficie y grafica el esfuerzo sobre él. Una curva suave confirma que la malla resuelve el gradiente; una curva con dientes de sierra dice que no. Es, además, la base de la linealización de esfuerzos que exigen los códigos de recipientes a presión.',
            en: 'Instead of reading a value at a node, define a **path** through the thickness or along the surface and plot the stress along it. A smooth curve confirms the mesh resolves the gradient; a sawtooth curve says it does not. It is also the basis of the stress linearisation required by pressure vessel codes.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'stress-singularities',
      minutes: 16,
      title: { es: 'Singularidades de esfuerzo', en: 'Stress singularities' },
      summary: {
        es: 'Puntos donde el esfuerzo diverge matemáticamente y nunca converge por mucho que refines. Cómo reconocerlos y qué reportar en su lugar.',
        en: 'Points where stress diverges mathematically and never converges however much you refine. How to recognise them and what to report instead.',
      },
      objectives: [
        { es: 'Explicar por qué el esfuerzo diverge en una esquina entrante viva.', en: 'Explain why stress diverges at a sharp re-entrant corner.' },
        { es: 'Identificar las cuatro fuentes habituales de singularidad en un modelo.', en: 'Identify the four usual sources of singularity in a model.' },
        { es: 'Diagnosticar una singularidad con un test de refinamiento.', en: 'Diagnose a singularity with a refinement test.' },
        { es: 'Elegir una estrategia alternativa defendible para reportar el resultado.', en: 'Choose a defensible alternative strategy for reporting the result.' },
      ],
      keyTerms: ['stress-singularity', 'over-constraint'],
      exercises: ['ex-stat-singularity-diagnosis'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Hay un fenómeno que confunde a todo el que empieza en el MEF y que, mal entendido, produce informes sencillamente falsos: **en ciertos puntos de un modelo, el esfuerzo calculado crece indefinidamente conforme refinas la malla y no converge jamás**. No es un fallo del software, ni un problema de calidad de malla. Es la solución correcta de un problema de elasticidad mal planteado.',
            en: 'One phenomenon confuses everybody starting out in FEM and, misunderstood, produces reports that are simply false: **at certain points in a model, the computed stress grows indefinitely as you refine the mesh and never converges**. It is not a software failure, nor a mesh quality problem. It is the correct solution of an ill-posed elasticity problem.',
          },
        },
        {
          kind: 'figure',
          diagram: 'stress-singularity',
          caption: {
            es: 'Izquierda: la misma esquina, viva y con acuerdo. Derecha: en escala log–log, la singularidad es una recta que nunca se aplana; el caso con redondeo tiende a una asíntota.',
            en: 'Left: the same corner, sharp and filleted. Right: on log–log axes, the singularity is a straight line that never flattens; the filleted case approaches an asymptote.',
          },
        },

        { kind: 'h', text: { es: 'De dónde sale el infinito', en: 'Where the infinity comes from' } },
        {
          kind: 'p',
          text: {
            es: 'La teoría de la elasticidad lineal admite soluciones exactas en el entorno de un vértice. Williams (1952) demostró que, cerca de una esquina de material, el campo de esfuerzos tiene la forma de una serie de potencias de la distancia $r$ al vértice. El término dominante es:',
            en: 'Linear elasticity admits exact solutions in the neighbourhood of a corner. Williams (1952) showed that near a material corner the stress field takes the form of a power series in the distance $r$ to the vertex. The dominant term is:',
          },
        },
        {
          kind: 'math',
          id: 'stat-singularity-field',
          name: { es: 'Campo de esfuerzos en un vértice (Williams)', en: 'Stress field at a corner (Williams)' },
          tex: '\\sigma_{ij}(r,\\theta) \\;\\sim\\; K\\, r^{\\,\\lambda - 1}\\, f_{ij}(\\theta) \\qquad r \\to 0',
          tags: ['statics', 'singularity', 'elasticity', 'fracture'],
          caption: {
            es: 'Si $\\lambda < 1$ el exponente es negativo y **$\\sigma \\to \\infty$ cuando $r \\to 0$**. El caso $\\lambda = 1/2$ es la grieta: el exponente $-1/2$ de la mecánica de la fractura.',
            en: 'If $\\lambda < 1$ the exponent is negative and **$\\sigma \\to \\infty$ as $r \\to 0$**. The case $\\lambda = 1/2$ is the crack: the $-1/2$ exponent of fracture mechanics.',
          },
          vars: [
            { sym: 'r,\\theta', desc: { es: 'Coordenadas polares con origen en el vértice', en: 'Polar coordinates centred on the vertex' }, unit: '\\mathrm{m},\\ \\mathrm{rad}' },
            { sym: '\\lambda', desc: { es: 'Autovalor de Williams; depende solo del ángulo entrante', en: 'Williams eigenvalue; depends only on the re-entrant angle' }, unit: '-' },
            { sym: 'K', desc: { es: 'Intensidad de la singularidad, fijada por la carga y la geometría global', en: 'Singularity intensity, set by the load and the global geometry' }, unit: '-' },
            { sym: 'f_{ij}(\\theta)', desc: { es: 'Distribución angular, adimensional', en: 'Angular distribution, dimensionless' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Ángulo del material en el vértice', en: 'Material angle at the vertex' },
            { es: 'Exponente $\\lambda - 1$', en: 'Exponent $\\lambda - 1$' },
            { es: '¿Singular?', en: 'Singular?' },
          ],
          rows: [
            [{ es: '≤ 180° (convexo o plano)', en: '≤ 180° (convex or flat)' }, { es: '≥ 0', en: '≥ 0' }, { es: 'No', en: 'No' }],
            [{ es: '270° (esquina entrante a 90°)', en: '270° (90° re-entrant corner)' }, { es: '−0.456', en: '−0.456' }, { es: 'Sí', en: 'Yes' }],
            [{ es: '300°', en: '300°' }, { es: '−0.487', en: '−0.487' }, { es: 'Sí', en: 'Yes' }],
            [{ es: '360° (grieta)', en: '360° (crack)' }, { es: '−0.500', en: '−0.500' }, { es: 'Sí, el caso extremo', en: 'Yes, the extreme case' }],
          ],
          caption: {
            es: 'Fíjate en que **todo ángulo entrante superior a 180° es singular**. Un radio de acuerdo, por pequeño que sea, lo elimina: la singularidad es una propiedad de $r = 0$ exactamente.',
            en: 'Note that **every re-entrant angle above 180° is singular**. A fillet radius, however small, removes it: the singularity is a property of $r = 0$ exactly.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El MEF no puede representar un infinito: sus funciones de forma son polinomios acotados. Lo que hace es dar el valor finito que corresponde al tamaño de elemento que hay en ese vértice. Al dividir $h$ por dos, el elemento está el doble de cerca del vértice, y el esfuerzo que lee crece en un factor $2^{0.456} \\approx 1.37$. **Para siempre.**',
            en: 'FEM cannot represent an infinity: its shape functions are bounded polynomials. What it does is return the finite value corresponding to the element size present at that vertex. Halve $h$ and the element is twice as close to the vertex, so the stress it reads grows by a factor $2^{0.456} \\approx 1.37$. **Forever.**',
          },
        },

        { kind: 'h', text: { es: 'Las cuatro fábricas de singularidades', en: 'The four singularity factories' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Esquinas entrantes vivas.** La causa número uno, y casi siempre un artefacto: la pieza real tiene un radio de acuerdo que alguien borró al simplificar la geometría.',
              en: '**Sharp re-entrant corners.** Cause number one, and almost always an artefact: the real part has a fillet radius that somebody deleted while defeaturing.',
            },
            {
              es: '**Cargas puntuales.** Una fuerza finita sobre un área nula da presión infinita. Es inmediato: $\\sigma = F/A$ con $A \\to 0$. Lo mismo vale para una carga aplicada sobre una arista.',
              en: '**Point loads.** A finite force over zero area gives infinite pressure. It is immediate: $\\sigma = F/A$ with $A \\to 0$. The same applies to a load applied on an edge.',
            },
            {
              es: '**Restricciones puntuales o de arista.** Exactamente el mismo mecanismo, con la reacción haciendo de carga. El borde de una cara empotrada es una singularidad de este tipo, y es la razón de que el pico ahí crezca sin parar al refinar.',
              en: '**Point or edge restraints.** Exactly the same mechanism, with the reaction playing the part of the load. The edge of a fixed face is a singularity of this kind, and it is why the peak there climbs forever under refinement.',
            },
            {
              es: '**Vértices de interfaz entre materiales.** Donde dos materiales de rigidez muy distinta se encuentran en una esquina: pegado, unión adhesiva, inserto moldeado. El exponente depende del cociente de módulos.',
              en: '**Material interface corners.** Where two materials of very different stiffness meet at a corner: bonded joints, adhesive joints, moulded inserts. The exponent depends on the modulus ratio.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Cómo reconocer una', en: 'How to recognise one' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Mira dónde está el máximo', en: 'Look where the maximum is' },
              text: {
                es: 'Si está exactamente sobre una arista viva, un nodo cargado o el borde de una restricción, ya tienes el diagnóstico antes de hacer ningún cálculo.',
                en: 'If it sits exactly on a sharp edge, a loaded node or the edge of a restraint, you have the diagnosis before doing any calculation.',
              },
            },
            {
              title: { es: 'Haz el test de refinamiento', en: 'Run the refinement test' },
              text: {
                es: 'Divide el tamaño local por dos, dos veces. Un pico real converge: los incrementos se hacen cada vez menores. Una singularidad crece en un **factor aproximadamente constante** en cada refinamiento.',
                en: 'Halve the local size, twice. A real peak converges: the increments shrink each time. A singularity grows by an **approximately constant factor** at each refinement.',
              },
              tex: '\\frac{\\sigma(h/2)}{\\sigma(h)} \\approx 2^{\\,1-\\lambda} = \\text{constante}',
            },
            {
              title: { es: 'Comprueba la discontinuidad', en: 'Check the discontinuity' },
              text: {
                es: 'La diferencia entre esfuerzo promediado y no promediado en una singularidad no baja al refinar, porque el campo real no es suave ahí. Es un indicador complementario muy barato.',
                en: 'The difference between averaged and unaveraged stress at a singularity does not fall under refinement, because the true field is not smooth there. It is a very cheap complementary indicator.',
              },
            },
            {
              title: { es: 'Mira la extensión de la zona afectada', en: 'Look at the extent of the affected zone' },
              text: {
                es: 'Una singularidad es **local**: a dos o tres elementos del vértice, el campo ya es el correcto. Si aíslas el máximo y el resto del contorno no cambia al refinar, puedes seguir usando el modelo para todo lo demás.',
                en: 'A singularity is **local**: two or three elements away from the vertex the field is already correct. If you isolate the maximum and the rest of the contour does not change under refinement, you can still use the model for everything else.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La frase que hay que interiorizar', en: 'The sentence to internalise' },
          text: {
            es: '**Un esfuerzo que no converge no es un esfuerzo: es un número que depende de tu malla.** Reportarlo como resultado es reportar una decisión de pre-proceso disfrazada de física. Y hacerlo «por el lado conservador» tampoco vale: si refinas un poco más, el mismo argumento te obliga a rechazar el diseño.',
            en: '**A stress that does not converge is not a stress: it is a number that depends on your mesh.** Reporting it as a result means reporting a pre-processing decision dressed up as physics. And doing it “on the conservative side” does not help either: refine a little more and the same argument forces you to reject the design.',
          },
        },

        { kind: 'h', text: { es: 'Qué hacer en su lugar', en: 'What to do instead' } },
        {
          kind: 'table',
          head: [
            { es: 'Estrategia', en: 'Strategy' },
            { es: 'Cómo', en: 'How' },
            { es: 'Cuándo', en: 'When' },
          ],
          rows: [
            [
              { es: '**Modelar el acuerdo real**', en: '**Model the real fillet**' },
              { es: 'Devolver el radio a la geometría y mallarlo con ≥ 4 elementos en el arco', en: 'Put the radius back in the geometry and mesh it with ≥ 4 elements across the arc' },
              { es: 'Siempre que la pieza real tenga un radio. Es la solución correcta', en: 'Whenever the real part has a radius. This is the correct answer' },
            ],
            [
              { es: 'Factor de concentración tabulado', en: 'Tabulated concentration factor' },
              { es: 'Leer $\\sigma_{nom}$ lejos de la entalla y multiplicar por $K_t$ (Peterson, Roark)', en: 'Read $\\sigma_{nom}$ away from the notch and multiply by $K_t$ (Peterson, Roark)' },
              { es: 'Geometrías clásicas; verificación rápida', en: 'Classical geometries; quick verification' },
            ],
            [
              { es: 'Submodelado', en: 'Submodelling' },
              { es: 'Modelo global grueso → modelo local fino con el acuerdo, alimentado por los desplazamientos del global', en: 'Coarse global model → fine local model with the fillet, driven by global displacements' },
              { es: 'Cuando el detalle es demasiado pequeño para el modelo completo', en: 'When the detail is too small for the full model' },
            ],
            [
              { es: 'Linealización de esfuerzos', en: 'Stress linearisation' },
              { es: 'Separar membrana + flexión + pico sobre un camino a través del espesor', en: 'Separate membrane + bending + peak along a through-thickness path' },
              { es: 'Códigos de recipientes a presión y tuberías', en: 'Pressure vessel and piping codes' },
            ],
            [
              { es: 'Promediado sobre una distancia crítica', en: 'Averaging over a critical distance' },
              { es: 'Reportar el esfuerzo promediado en una longitud característica del material', en: 'Report stress averaged over a material characteristic length' },
              { es: 'Fatiga en entallas; método de la distancia crítica', en: 'Notch fatigue; critical distance method' },
            ],
            [
              { es: 'Esfuerzo estructural (*hot-spot*)', en: 'Structural (hot-spot) stress' },
              { es: 'Extrapolar linealmente desde dos puntos a $0.4t$ y $1.0t$ del pie de soldadura', en: 'Linearly extrapolate from two points at $0.4t$ and $1.0t$ from the weld toe' },
              { es: 'Uniones soldadas: el pie de soldadura es siempre singular', en: 'Welded joints: the weld toe is always singular' },
            ],
            [
              { es: 'Mecánica de la fractura', en: 'Fracture mechanics' },
              { es: 'Calcular $K_I$ o la integral $J$ en vez del esfuerzo', en: 'Compute $K_I$ or the $J$-integral instead of a stress' },
              { es: 'Cuando la singularidad es una grieta real', en: 'When the singularity is a real crack' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La estrategia del **esfuerzo estructural** merece una mención aparte porque resuelve un problema cotidiano. En una unión soldada el pie del cordón es geométricamente singular y además su radio real es desconocido y variable. Las normas (IIW, DNV, Eurocódigo 3) lo esquivan definiendo el esfuerzo en el punto caliente por extrapolación desde puntos alejados de la singularidad, y asociando ese valor a curvas S–N específicas. Es un reconocimiento explícito de que **el máximo local no es utilizable**.',
            en: 'The **structural stress** strategy deserves separate mention because it solves an everyday problem. At a welded joint the weld toe is geometrically singular and its real radius is unknown and variable. The codes (IIW, DNV, Eurocode 3) sidestep this by defining the hot-spot stress through extrapolation from points away from the singularity, and tying that value to specific S–N curves. It is an explicit acknowledgement that **the local maximum is unusable**.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Lo que no sirve', en: 'What does not work' },
          text: {
            es: '**Poner un elemento gordo en la esquina para que el número salga bajo.** Eso es elegir el resultado. **Promediar el máximo sobre un área arbitraria** elegida a ojo: solo es defendible si la distancia tiene una base física (el tamaño de grano, el radio de entalla equivalente, el espesor). Y **desactivar el promediado para quedarte con el valor menor** es exactamente lo mismo con otro nombre.',
            en: '**Putting a fat element in the corner so the number comes out low.** That is choosing the result. **Averaging the maximum over an arbitrary area** picked by eye: only defensible if the distance has a physical basis (grain size, equivalent notch radius, thickness). And **turning averaging off to keep the lower value** is exactly the same thing under a different name.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'contact-analysis',
      minutes: 20,
      title: { es: 'Contacto: tipos y formulaciones', en: 'Contact: types and formulations' },
      summary: {
        es: 'Qué pasa cuando dos piezas se tocan, por qué eso convierte cualquier análisis en no lineal, y cómo elegir tipo y formulación sin perder tres días.',
        en: 'What happens when two parts touch, why that makes any analysis nonlinear, and how to choose type and formulation without losing three days.',
      },
      objectives: [
        { es: 'Explicar por qué el contacto introduce no linealidad.', en: 'Explain why contact introduces nonlinearity.' },
        { es: 'Elegir el tipo de contacto adecuado a cada interfaz de un conjunto.', en: 'Choose the right contact type for each interface in an assembly.' },
        { es: 'Distinguir penalización, Lagrangiano aumentado y MPC.', en: 'Distinguish penalty, augmented Lagrange and MPC.' },
        { es: 'Diagnosticar un contacto que no converge.', en: 'Diagnose a contact that will not converge.' },
      ],
      keyTerms: ['contact-pair', 'penalty-method', 'augmented-lagrange', 'small-displacement'],
      exercises: ['ex-stat-contact-selection'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Casi nada de lo que analizas es una pieza suelta. Es un conjunto: piezas atornilladas, pasadores en agujeros, engranajes, juntas, apoyos. En cuanto dos cuerpos se tocan aparece la condición de frontera más incómoda del MEF, porque **no se sabe de antemano dónde se aplica**.',
            en: 'Almost nothing you analyse is a loose part. It is an assembly: bolted parts, pins in holes, gears, gaskets, supports. As soon as two bodies touch, the most awkward boundary condition in FEM appears, because **you do not know in advance where it applies**.',
          },
        },
        {
          kind: 'figure',
          diagram: 'contact-types',
          caption: {
            es: 'Arriba: el par de contacto y el resorte de penalización que impide la penetración. Abajo: lo que cada tipo permite — separar (↕) y deslizar (↔).',
            en: 'Top: the contact pair and the penalty spring that prevents penetration. Bottom: what each type allows — separating (↕) and sliding (↔).',
          },
        },

        { kind: 'h', text: { es: 'Por qué el contacto es no lineal', en: 'Why contact is nonlinear' } },
        {
          kind: 'p',
          text: {
            es: 'Las condiciones físicas del contacto sin fricción se escriben de forma compacta y son, literalmente, una desigualdad. Se conocen como condiciones de Signorini o condiciones KKT del problema:',
            en: 'The physical conditions of frictionless contact are written compactly and are, literally, an inequality. They are known as the Signorini conditions, or the problem’s KKT conditions:',
          },
        },
        {
          kind: 'math',
          id: 'stat-contact-kkt',
          name: { es: 'Condiciones de contacto (Signorini / KKT)', en: 'Contact conditions (Signorini / KKT)' },
          tex: 'g \\ge 0, \\qquad p_n \\ge 0, \\qquad g\\, p_n = 0',
          tags: ['contact', 'statics', 'nonlinear'],
          caption: {
            es: 'En palabras: los cuerpos no se penetran ($g \\ge 0$); el contacto solo empuja, nunca tira ($p_n \\ge 0$); y **o hay hueco, o hay presión, pero nunca las dos**. Esa tercera condición es la que impide escribir el problema como un sistema lineal.',
            en: 'In words: the bodies do not interpenetrate ($g \\ge 0$); contact only pushes, never pulls ($p_n \\ge 0$); and **either there is a gap or there is pressure, never both**. That third condition is what prevents writing the problem as a linear system.',
          },
          vars: [
            { sym: 'g', desc: { es: 'Hueco normal entre las superficies; negativo sería penetración', en: 'Normal gap between the surfaces; negative would be penetration' }, unit: '\\mathrm{m}' },
            { sym: 'p_n', desc: { es: 'Presión normal de contacto', en: 'Normal contact pressure' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La no linealidad es de tipo **de estado**, no de material ni geométrica: la rigidez de la estructura cambia de golpe según qué nodos están tocando. Mientras el solver no conoce la zona de contacto no puede ensamblar $[K]$, y mientras no resuelve no conoce la zona de contacto. Se rompe el bucle de forma incremental: se aplica la carga en pasos, se supone un estado, se resuelve, se comprueba y se corrige.',
            en: 'The nonlinearity is of the **status** kind, neither material nor geometric: the structure’s stiffness changes abruptly depending on which nodes are touching. Until the solver knows the contact zone it cannot assemble $[K]$, and until it solves it does not know the contact zone. The loop is broken incrementally: apply the load in steps, assume a status, solve, check and correct.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Esto significa que **el contacto convierte en no lineal un análisis cuyo material y cuyos desplazamientos son perfectamente lineales**, y con ello pierdes la superposición: ya no puedes escalar un caso de carga ni combinar resultados. Cada combinación es un análisis completo.',
            en: 'This means **contact makes an analysis nonlinear even when its material and displacements are perfectly linear**, and with it you lose superposition: you can no longer scale a load case or combine results. Every combination is a full analysis.',
          },
        },

        { kind: 'h', text: { es: 'Los cinco tipos', en: 'The five types' } },
        {
          kind: 'table',
          head: [
            { es: 'Tipo', en: 'Type' },
            { es: '¿Separa?', en: 'Separates?' },
            { es: '¿Desliza?', en: 'Slides?' },
            { es: 'Uso típico', en: 'Typical use' },
          ],
          rows: [
            [
              { es: '**Unido** (*bonded*)', en: '**Bonded**' },
              { es: 'No', en: 'No' },
              { es: 'No', en: 'No' },
              { es: 'Soldaduras, adhesivos, piezas sobremoldeadas. **Lineal**', en: 'Welds, adhesives, overmoulded parts. **Linear**' },
            ],
            [
              { es: '**Sin separación**', en: '**No separation**' },
              { es: 'No', en: 'No' },
              { es: 'Sí, sin fricción', en: 'Yes, frictionless' },
              { es: 'Pasador en agujero con ajuste; evita despegues espurios', en: 'Fitted pin in a hole; avoids spurious lift-off' },
            ],
            [
              { es: '**Sin fricción**', en: '**Frictionless**' },
              { es: 'Sí', en: 'Yes' },
              { es: 'Sí, libre', en: 'Yes, freely' },
              { es: 'Apoyos lubricados, superficies planas que se separan', en: 'Lubricated supports, flat faces that come apart' },
            ],
            [
              { es: '**Rugoso** (*rough*)', en: '**Rough**' },
              { es: 'Sí', en: 'Yes' },
              { es: 'No (μ = ∞)', en: 'No (μ = ∞)' },
              { es: 'Superficies que no deslizan pero pueden abrirse', en: 'Surfaces that cannot slide but can open' },
            ],
            [
              { es: '**Con fricción**', en: '**Frictional**' },
              { es: 'Sí', en: 'Yes' },
              { es: 'Según Coulomb', en: 'Per Coulomb' },
              { es: 'Uniones atornilladas, ajustes a presión. El más realista y el más caro', en: 'Bolted joints, press fits. The most realistic and the most expensive' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Empieza por unido', en: 'Start bonded' },
          text: {
            es: 'En un conjunto de treinta piezas, define **todo** como unido en la primera corrida. Es lineal, converge siempre y resuelve en minutos. Te da el camino de carga global y te permite comprobar las condiciones de frontera. Después, **y solo entonces**, cambia a contacto real las dos o tres interfaces que de verdad abren, deslizan o transmiten fricción. Es la diferencia entre un día y una semana de trabajo.',
            en: 'In a thirty-part assembly, define **everything** as bonded on the first run. It is linear, it always converges and it solves in minutes. It gives you the global load path and lets you check the boundary conditions. Then, **and only then**, switch the two or three interfaces that genuinely open, slide or carry friction to real contact. It is the difference between one day and one week of work.',
          },
        },

        { kind: 'h', text: { es: 'Formulaciones', en: 'Formulations' } },
        {
          kind: 'p',
          text: {
            es: 'El tipo dice *qué* debe cumplirse; la formulación dice *cómo* se impone. La más extendida es la **penalización**: en vez de exigir penetración nula, se coloca un resorte muy rígido que la castiga.',
            en: 'The type says *what* must hold; the formulation says *how* it is enforced. The most widespread is **penalty**: instead of demanding zero penetration, a very stiff spring is placed that punishes it.',
          },
        },
        {
          kind: 'math',
          id: 'stat-penalty-contact',
          name: { es: 'Formulación de penalización', en: 'Penalty formulation' },
          tex: 'p_n = k_n \\left\\langle -g \\right\\rangle \\qquad\\text{con}\\qquad \\left\\langle x \\right\\rangle = \\max(x, 0)',
          tags: ['contact', 'statics', 'nonlinear', 'penalty'],
          caption: {
            es: 'La presión aparece solo cuando hay penetración ($g<0$) y es proporcional a ella. El compromiso es ineludible: $k_n$ pequeño deja penetrar demasiado; $k_n$ grande arruina el condicionamiento de la matriz y hace que el solver no converja.',
            en: 'Pressure appears only when there is penetration ($g<0$) and is proportional to it. The trade-off is unavoidable: small $k_n$ lets too much penetration through; large $k_n$ wrecks matrix conditioning and stops the solver converging.',
          },
          vars: [
            { sym: 'k_n', desc: { es: 'Rigidez normal de contacto, típicamente $0.1$–$10$ veces la rigidez del elemento adyacente', en: 'Normal contact stiffness, typically $0.1$–$10$ times the adjacent element stiffness' }, unit: '\\mathrm{N/m^3}' },
            { sym: '\\langle\\cdot\\rangle', desc: { es: 'Corchete de Macaulay: la parte positiva', en: 'Macaulay bracket: the positive part' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'stat-augmented-lagrange',
          name: { es: 'Lagrangiano aumentado', en: 'Augmented Lagrange' },
          tex: 'p_n^{(i+1)} = \\begin{cases} p_n^{(i)} + k_n \\left\\langle -g \\right\\rangle & \\text{si } |g| > \\varepsilon_{\\text{tol}} \\\\[4pt] p_n^{(i)} & \\text{si } |g| \\le \\varepsilon_{\\text{tol}} \\end{cases}',
          tags: ['contact', 'statics', 'nonlinear', 'lagrange'],
          caption: {
            es: 'Penalización con un multiplicador que se corrige iterativamente hasta que la penetración baja de la tolerancia. **Da la precisión del multiplicador de Lagrange con la robustez de la penalización**, a cambio de iteraciones extra. Es el valor por defecto sensato.',
            en: 'Penalty with a multiplier corrected iteratively until penetration drops below tolerance. **It gives Lagrange-multiplier accuracy with penalty robustness**, at the cost of extra iterations. It is the sensible default.',
          },
          vars: [
            { sym: '\\varepsilon_{\\text{tol}}', desc: { es: 'Tolerancia de penetración admisible', en: 'Allowable penetration tolerance' }, unit: '\\mathrm{m}' },
            { sym: 'i', desc: { es: 'Índice de iteración de aumento', en: 'Augmentation iteration index' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Formulación', en: 'Formulation' },
            { es: 'Penetración', en: 'Penetration' },
            { es: 'Costo y robustez', en: 'Cost and robustness' },
            { es: 'Cuándo', en: 'When' },
          ],
          rows: [
            [
              { es: 'Penalización pura', en: 'Pure penalty' },
              { es: 'Finita, controlada por $k_n$', en: 'Finite, controlled by $k_n$' },
              { es: 'Barata y robusta; sensible a $k_n$', en: 'Cheap and robust; sensitive to $k_n$' },
              { es: 'Modelos grandes donde la presión local no es el resultado', en: 'Large models where local pressure is not the answer' },
            ],
            [
              { es: 'Lagrangiano aumentado', en: 'Augmented Lagrange' },
              { es: 'Reducida hasta la tolerancia', en: 'Reduced to tolerance' },
              { es: 'Algo más cara; mucho menos sensible a $k_n$', en: 'Somewhat costlier; far less sensitive to $k_n$' },
              { es: 'Elección por defecto para contacto general', en: 'Default choice for general contact' },
            ],
            [
              { es: 'Multiplicador de Lagrange puro', en: 'Pure Lagrange multiplier' },
              { es: 'Exactamente cero', en: 'Exactly zero' },
              { es: 'Añade GDL; matriz indefinida; puede «castañetear»', en: 'Adds DOF; indefinite matrix; can chatter' },
              { es: 'Cuando la presión de contacto **es** el resultado buscado', en: 'When contact pressure **is** the answer sought' },
            ],
            [
              { es: 'MPC (*multipoint constraint*)', en: 'MPC (multipoint constraint)' },
              { es: 'Cero: los GDL quedan ligados', en: 'Zero: the DOF are tied' },
              { es: 'Sin iteraciones: **es lineal**', en: 'No iterations: **it is linear**' },
              { es: 'Solo para unido y sin separación, sin grandes deslizamientos', en: 'Only for bonded and no-separation, without large sliding' },
            ],
            [
              { es: 'Beam / punto a punto', en: 'Beam / point-to-point' },
              { es: 'N/A', en: 'N/A' },
              { es: 'Trivial', en: 'Trivial' },
              { es: 'Sustituir tornillos o remaches por conectores', en: 'Replacing bolts or rivets with connectors' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El MPC merece una aclaración, porque se confunde con el contacto. Un contacto **unido con formulación MPC** no resuelve ninguna desigualdad: escribe ecuaciones de ligadura que atan directamente los GDL de una superficie a los de la otra. Por eso es exactamente lineal, no itera y es la mejor opción para unir mallas no conformes de piezas soldadas. Pero no puede abrir, no puede deslizar y degrada mal si hay grandes desplazamientos.',
            en: 'MPC deserves a clarification, because it gets confused with contact. A **bonded contact with MPC formulation** solves no inequality at all: it writes constraint equations tying one surface’s DOF directly to the other’s. That is why it is exactly linear, does not iterate, and is the best option for joining non-conformal meshes of welded parts. But it cannot open, cannot slide, and degrades badly under large displacements.',
          },
        },

        { kind: 'h', text: { es: 'Fricción', en: 'Friction' } },
        {
          kind: 'math',
          id: 'stat-coulomb-friction',
          name: { es: 'Ley de fricción de Coulomb', en: 'Coulomb friction law' },
          tex: '\\lVert \\mathbf{t}_t \\rVert \\le \\mu\\, p_n \\quad\\Longrightarrow\\quad \\begin{cases} \\text{adherencia} & \\lVert \\mathbf{t}_t \\rVert < \\mu p_n \\\\ \\text{deslizamiento} & \\lVert \\mathbf{t}_t \\rVert = \\mu p_n \\end{cases}',
          tags: ['contact', 'friction', 'statics', 'nonlinear'],
          caption: {
            es: 'Otra desigualdad, y por tanto otra fuente de no linealidad **independiente** de la del contacto normal. Cada nodo puede estar abierto, cerrado-adherido o cerrado-deslizando: tres estados, y el solver tiene que acertar con todos a la vez.',
            en: 'Another inequality, and therefore a source of nonlinearity **independent** of the normal contact one. Each node can be open, closed-sticking or closed-sliding: three states, and the solver has to get all of them right simultaneously.',
          },
          vars: [
            { sym: '\\mathbf{t}_t', desc: { es: 'Tracción tangencial en la interfaz', en: 'Tangential traction at the interface' }, unit: '\\mathrm{Pa}' },
            { sym: '\\mu', desc: { es: 'Coeficiente de fricción; 0.1–0.2 lubricado, 0.2–0.4 acero seco', en: 'Friction coefficient; 0.1–0.2 lubricated, 0.2–0.4 dry steel' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La fricción multiplica el costo del análisis y rara vez cambia el resultado global, pero es imprescindible en tres casos: uniones atornilladas donde la carga se transmite por rozamiento y no por el vástago, ajustes a presión, y cualquier problema de desgaste o *fretting*. Si no es ninguno de esos tres, un contacto sin fricción suele ser más conservador y mucho más barato.',
            en: 'Friction multiplies the cost of the analysis and rarely changes the global result, but it is indispensable in three cases: bolted joints where load is transferred by friction rather than by the shank, press fits, and any wear or fretting problem. If it is none of those three, a frictionless contact is usually more conservative and far cheaper.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          text: {
            es: 'Un modelo con solo contactos sin fricción y sin ninguna restricción adicional **es un mecanismo**: las piezas pueden deslizar indefinidamente y la matriz es singular. Es la causa número uno de «movimiento de cuerpo rígido» en análisis de conjuntos. La solución no es empotrar algo al azar: es comprobar qué sujeta realmente cada pieza del conjunto.',
            en: 'A model with only frictionless contacts and no additional restraints **is a mechanism**: the parts can slide indefinitely and the matrix is singular. It is cause number one of “rigid body motion” in assembly analyses. The fix is not to fix something at random: it is to check what genuinely holds each part of the assembly.',
          },
        },

        { kind: 'h', text: { es: 'Detección y alcance', en: 'Detection and reach' } },
        {
          kind: 'table',
          head: [
            { es: 'Parámetro', en: 'Parameter' },
            { es: 'Qué controla', en: 'What it controls' },
            { es: 'Consejo', en: 'Advice' },
          ],
          rows: [
            [
              { es: 'Contacto / destino (*contact / target*)', en: 'Contact / target' },
              { es: 'Qué superficie busca a cuál', en: 'Which surface searches for which' },
              { es: 'La **más fina y más blanda** es la de contacto; la rígida es destino', en: 'The **finer and softer** one is contact; the stiff one is target' },
            ],
            [
              { es: 'Simétrico / asimétrico', en: 'Symmetric / asymmetric' },
              { es: 'Si la detección se hace en ambos sentidos', en: 'Whether detection runs both ways' },
              { es: 'Asimétrico es el doble de rápido; simétrico es más robusto', en: 'Asymmetric is twice as fast; symmetric is more robust' },
            ],
            [
              { es: 'Radio de *pinball*', en: 'Pinball radius' },
              { es: 'A qué distancia empieza el solver a vigilar un par', en: 'At what distance the solver starts watching a pair' },
              { es: 'Demasiado grande: coste absurdo. Demasiado pequeño: no detecta', en: 'Too large: absurd cost. Too small: no detection' },
            ],
            [
              { es: 'Hueco / interferencia inicial', en: 'Initial gap / interference' },
              { es: 'Cómo tratar los huecos del CAD en el arranque', en: 'How to treat CAD gaps at startup' },
              { es: '«Ajustar al contacto» evita arranques en el vacío; úsalo con cuidado', en: '“Adjust to touch” avoids starting in mid-air; use it knowingly' },
            ],
            [
              { es: 'Comportamiento del deslizamiento', en: 'Sliding behaviour' },
              { es: 'Pequeño deslizamiento (lineal) o grande (actualiza la geometría)', en: 'Small sliding (linear) or large (updates geometry)' },
              { es: 'Si el movimiento relativo supera un elemento, hace falta el grande', en: 'If relative motion exceeds one element, you need the large option' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Cuando no converge', en: 'When it will not converge' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Mira la deformada del paso que falló', en: 'Look at the deformed shape of the failed step' },
              text: {
                es: 'Casi siempre se ve el problema directamente: una pieza que sale volando, dos que se cruzan, un apoyo que no toca nada. El residuo del solver no te lo va a decir; la imagen sí.',
                en: 'Nearly always the problem is directly visible: a part flying off, two parts passing through each other, a support touching nothing. The solver residual will not tell you; the picture will.',
              },
            },
            {
              title: { es: 'Comprueba el estado del contacto', en: 'Check contact status' },
              text: {
                es: 'Todos los códigos reportan, por par, cuántos nodos están abiertos, cerrados, adheridos o deslizando, y cuál es la penetración máxima. **Si todos los nodos están abiertos, el par no está tocando** y tu modelo es un mecanismo.',
                en: 'Every code reports, per pair, how many nodes are open, closed, sticking or sliding, and the maximum penetration. **If every node is open, the pair is not touching** and your model is a mechanism.',
              },
            },
            {
              title: { es: 'Arranca con el conjunto ya en contacto', en: 'Start with the assembly already in contact' },
              text: {
                es: 'Un hueco inicial, aunque sea de micras, deja las piezas sin rigidez en el primer incremento. Usa «ajustar al contacto», un desplazamiento impuesto pequeño en el primer paso, o un paso de carga previo que las acerque.',
                en: 'An initial gap, even of microns, leaves the parts with no stiffness in the first increment. Use “adjust to touch”, a small prescribed displacement in the first step, or a preliminary load step that brings them together.',
              },
            },
            {
              title: { es: 'Reduce la carga por incremento', en: 'Reduce the load per increment' },
              text: {
                es: 'El cambio de estado de contacto es discontinuo: con incrementos grandes, el solver salta por encima del instante en que las piezas se tocan y oscila. Más subpasos cuestan tiempo y arreglan la mitad de los casos.',
                en: 'Contact status change is discontinuous: with large increments the solver jumps over the instant the parts touch and oscillates. More substeps cost time and fix half the cases.',
              },
            },
            {
              title: { es: 'Baja la rigidez normal', en: 'Lower the normal stiffness' },
              text: {
                es: 'Contra toda intuición, reducir $k_n$ en un factor 10 suele hacer converger un contacto. Admites algo más de penetración a cambio de una matriz mucho mejor condicionada. Comprueba después que la penetración siga siendo despreciable frente al espesor.',
                en: 'Counter-intuitively, cutting $k_n$ by a factor of 10 often makes a contact converge. You accept a little more penetration in exchange for a far better conditioned matrix. Afterwards, check the penetration is still negligible against the thickness.',
              },
            },
            {
              title: { es: 'Añade amortiguamiento o estabilización', en: 'Add damping or stabilisation' },
              text: {
                es: 'Casi todos los códigos ofrecen estabilización de contacto: una pequeña viscosidad artificial que impide los movimientos bruscos. Es legítima **si al final del análisis la energía disipada es despreciable**. Compruébalo siempre; si no lo es, el resultado está sostenido por un artificio numérico.',
                en: 'Nearly every code offers contact stabilisation: a small artificial viscosity preventing sudden motion. It is legitimate **provided the energy it dissipates is negligible at the end of the analysis**. Always check; if it is not, the result is being held up by a numerical device.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'El contacto no se arregla con parámetros del solver: se arregla con modelado. Si un par no converge, la pregunta correcta casi nunca es «¿qué tolerancia subo?», sino **«¿qué sujeta esta pieza en la realidad y lo he puesto en el modelo?»**. El noventa por ciento de los contactos que no convergen son conjuntos sin restringir.',
            en: 'Contact is not fixed with solver parameters: it is fixed with modelling. When a pair will not converge, the right question is almost never “which tolerance do I loosen?” but **“what holds this part in reality, and have I put it in the model?”**. Ninety per cent of non-converging contacts are under-restrained assemblies.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Con esto cierras el análisis estático: hipótesis declaradas, cargas y apoyos justificables, resultados leídos en orden y singularidades identificadas. El siguiente paso es quitar la hipótesis de «estático» y dejar que el tiempo entre en las ecuaciones: [Análisis dinámico](/learn/dynamics/modal-analysis).',
            en: 'That closes static analysis: declared assumptions, justifiable loads and supports, results read in order, singularities identified. The next step is to drop the “static” assumption and let time into the equations: [Dynamic analysis](/learn/dynamics/modal-analysis).',
          },
        },
      ],
    },
  ],
}
