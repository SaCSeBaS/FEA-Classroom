import type { Module } from '../types'

export const validation: Module = {
  id: 'validation',
  track: 'reference',
  number: 13,
  icon: 'validation',
  title: { es: 'Verificación, validación y buenas prácticas', en: 'Verification, Validation and Best Practices' },
  summary: {
    es: 'Cómo saber si un resultado de simulación es defendible: el estándar V&V, la taxonomía completa de errores, los benchmarks que hay que memorizar y el informe que convierte un cálculo en una decisión.',
    en: 'How to know whether a simulation result is defensible: the V&V standard, the full error taxonomy, the benchmarks worth memorising, and the report that turns a calculation into a decision.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'verification-validation',
      minutes: 16,
      title: { es: 'Verificación y validación (V&V)', en: 'Verification and validation (V&V)' },
      summary: {
        es: 'Dos preguntas distintas, dos actividades distintas, dos normas distintas. Confundirlas es la causa raíz de la mayoría de los modelos que fallan en servicio.',
        en: 'Two different questions, two different activities, two different standards. Conflating them is the root cause of most models that fail in service.',
      },
      objectives: [
        { es: 'Separar con precisión verificación de validación.', en: 'Separate verification from validation precisely.' },
        { es: 'Distinguir verificación de código y verificación de solución.', en: 'Distinguish code verification from solution verification.' },
        { es: 'Entender qué exige una validación real y por qué es cara.', en: 'Understand what a real validation demands and why it is expensive.' },
        { es: 'Aplicar una lista de verificación práctica a cualquier modelo.', en: 'Apply a practical verification checklist to any model.' },
      ],
      keyTerms: ['code-verification', 'solution-verification', 'benchmark', 'simulation-report'],
      exercises: ['ex-valid-cantilever-benchmark'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Este módulo cierra el curso, y lo hace volviendo al principio. En [Fundamentos](/learn/foundations/cae-in-design) enunciamos la distinción en dos líneas. Ahora toca hacerla en serio, porque es lo único que separa un análisis de ingeniería de una imagen bonita.',
            en: 'This module closes the course by returning to its beginning. In [Foundations](/learn/foundations/cae-in-design) we stated the distinction in two lines. Now we do it properly, because it is the only thing separating an engineering analysis from a pretty picture.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Las dos preguntas', en: 'The two questions' },
          text: {
            es: '**Verificación: ¿estoy resolviendo bien las ecuaciones?** Es matemática. Compara tu solución numérica con la solución exacta del modelo matemático que escribiste. No necesita ningún ensayo.\n\n**Validación: ¿estoy resolviendo las ecuaciones correctas?** Es física. Compara tu solución con la realidad. Sólo la responde un experimento.',
            en: '**Verification: am I solving the equations right?** It is mathematics. It compares your numerical solution against the exact solution of the mathematical model you wrote down. It needs no test.\n\n**Validation: am I solving the right equations?** It is physics. It compares your solution against reality. Only an experiment answers it.',
          },
        },
        {
          kind: 'figure',
          diagram: 'verification-validation',
          caption: {
            es: 'Las dos flechas cierran lazos distintos. La verificación nunca sale del mundo matemático; la validación es la única que toca la realidad. Un modelo puede estar perfectamente verificado y ser completamente inválido.',
            en: 'The two arrows close different loops. Verification never leaves the mathematical world; validation is the only one that touches reality. A model can be perfectly verified and completely invalid.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La terminología no es nuestra: está fijada por la ASME y adoptada por la industria aeroespacial, nuclear y del automóvil. Conviene citarla por su nombre en los informes.',
            en: 'The terminology is not ours: it is fixed by ASME and adopted across aerospace, nuclear and automotive industries. It is worth citing by name in reports.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Norma', en: 'Standard' },
            { es: 'Alcance', en: 'Scope' },
            { es: 'Qué aporta en la práctica', en: 'What it contributes in practice' },
          ],
          rows: [
            [
              { es: '**ASME V&V 10**', en: '**ASME V&V 10**' },
              { es: 'Mecánica computacional de sólidos', en: 'Computational solid mechanics' },
              { es: 'El vocabulario y el marco: jerarquía de validación, planificación conjunta de modelo y ensayo', en: 'The vocabulary and framework: validation hierarchy, joint planning of model and test' },
            ],
            [
              { es: '**ASME V&V 20**', en: '**ASME V&V 20**' },
              { es: 'Mecánica de fluidos y transferencia de calor', en: 'Fluid mechanics and heat transfer' },
              { es: 'El procedimiento cuantitativo: cómo se calcula la incertidumbre de validación', en: 'The quantitative procedure: how validation uncertainty is computed' },
            ],
            [
              { es: '**ASME V&V 40**', en: '**ASME V&V 40**' },
              { es: 'Dispositivos médicos', en: 'Medical devices' },
              { es: 'Credibilidad **proporcional al riesgo**: cuánta V&V exige cada decisión', en: 'Credibility **proportional to risk**: how much V&V each decision demands' },
            ],
            [
              { es: '**NAFEMS QSS / benchmarks**', en: '**NAFEMS QSS / benchmarks**' },
              { es: 'Transversal', en: 'Cross-cutting' },
              { es: 'Problemas de referencia con solución publicada para verificar códigos y usuarios', en: 'Reference problems with published solutions for verifying codes and users' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Verificación de código contra verificación de solución', en: 'Code verification versus solution verification' } },
        {
          kind: 'p',
          text: {
            es: 'La verificación se parte en dos actividades que casi nunca hace la misma persona:',
            en: 'Verification splits into two activities that are almost never performed by the same person:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Verificación de código** — ¿está el software libre de errores de programación y converge al orden teórico? La hace el fabricante, no tú. La técnica de referencia es el **método de soluciones manufacturadas**: se inventa una solución analítica arbitraria, se sustituye en la ecuación para obtener el término fuente que la haría exacta, y se comprueba que el código converge a ella al orden esperado.',
              en: '**Code verification** — is the software free of programming errors, and does it converge at the theoretical order? The vendor does this, not you. The reference technique is the **method of manufactured solutions**: invent an arbitrary analytical solution, substitute it into the equation to obtain the source term that would make it exact, and check that the code converges to it at the expected rate.',
            },
            {
              es: '**Verificación de solución** — ¿está *mi* modelo concreto suficientemente resuelto? Convergencia de malla, tolerancias del solver, pasos de carga o de tiempo, calidad de elementos. **Ésta es enteramente tu responsabilidad**, y es la que se omite en nueve de cada diez informes.',
              en: '**Solution verification** — is *my* particular model sufficiently resolved? Mesh convergence, solver tolerances, load or time steps, element quality. **This one is entirely yours**, and it is the one omitted in nine reports out of ten.',
            },
          ],
        },
        {
          kind: 'math',
          id: 'valid-mms',
          name: { es: 'Método de soluciones manufacturadas', en: 'Method of manufactured solutions' },
          tex: '\\mathcal{L}(u) = 0 \\;\\longrightarrow\\; \\text{se elige } u_{MS} \\;\\longrightarrow\\; s \\equiv \\mathcal{L}(u_{MS}) \\;\\longrightarrow\\; \\text{resolver } \\mathcal{L}(u) = s',
          tags: ['verification', 'code', 'numerics'],
          caption: {
            es: 'Si el código es correcto, la solución numérica de $\\mathcal{L}(u) = s$ debe converger a $u_{MS}$ al orden formal del esquema. Es la única técnica que detecta errores de programación de forma sistemática, porque la respuesta exacta se conoce **en todo punto**.',
            en: 'If the code is correct, the numerical solution of $\\mathcal{L}(u) = s$ must converge to $u_{MS}$ at the scheme’s formal order. It is the only technique that detects programming errors systematically, because the exact answer is known **at every point**.',
          },
          vars: [
            { sym: '\\mathcal{L}', desc: { es: 'Operador diferencial del problema', en: 'The problem’s differential operator' }, unit: '-' },
            { sym: 'u_{MS}', desc: { es: 'Solución manufacturada, elegida arbitrariamente (suave y no trivial)', en: 'Manufactured solution, chosen arbitrarily (smooth and non-trivial)' }, unit: '-' },
            { sym: 's', desc: { es: 'Término fuente que hace exacta a $u_{MS}$', en: 'Source term that makes $u_{MS}$ exact' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Qué exige una validación de verdad', en: 'What a real validation demands' } },
        {
          kind: 'p',
          text: {
            es: 'Validar no es «me salió parecido al ensayo». La V&V 20 lo formaliza comparando el resultado de la simulación $S$ con el dato experimental $D$:',
            en: 'Validating is not “it came out close to the test”. V&V 20 formalises it by comparing the simulation result $S$ with the experimental datum $D$:',
          },
        },
        {
          kind: 'math',
          id: 'valid-comparison-error',
          name: { es: 'Error de comparación e incertidumbre de validación', en: 'Comparison error and validation uncertainty' },
          tex: 'E = S - D, \\qquad u_{\\text{val}} = \\sqrt{u_{\\text{num}}^{2} + u_{\\text{input}}^{2} + u_{D}^{2}}',
          tags: ['validation', 'uncertainty', 'asme'],
          caption: {
            es: 'El modelo se considera validado al nivel $u_{\\text{val}}$ si $|E| \\lesssim u_{\\text{val}}$. Si $|E| \\gg u_{\\text{val}}$, la diferencia **no** puede achacarse al ruido: hay un error de modelado real que identificar.',
            en: 'The model is regarded as validated at the level $u_{\\text{val}}$ if $|E| \\lesssim u_{\\text{val}}$. If $|E| \\gg u_{\\text{val}}$, the difference **cannot** be blamed on noise: there is a genuine modelling error to find.',
          },
          vars: [
            { sym: 'E', desc: { es: 'Error de comparación entre simulación y ensayo', en: 'Comparison error between simulation and test' }, unit: '-' },
            { sym: 'u_{\\text{num}}', desc: { es: 'Incertidumbre numérica (de la verificación de solución)', en: 'Numerical uncertainty (from solution verification)' }, unit: '-' },
            { sym: 'u_{\\text{input}}', desc: { es: 'Incertidumbre propagada de los datos de entrada', en: 'Uncertainty propagated from the input data' }, unit: '-' },
            { sym: 'u_{D}', desc: { es: 'Incertidumbre de la medida experimental', en: 'Uncertainty of the experimental measurement' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Lo que casi todo el mundo hace mal', en: 'What nearly everybody gets wrong' },
          text: {
            es: 'Ajustar un parámetro del modelo — un coeficiente de fricción, una rigidez de unión, una constante de turbulencia — hasta que la simulación coincida con el ensayo **no es validar**. Es **calibrar**. Un modelo calibrado reproduce el ensayo del que salió y no tiene ningún poder predictivo demostrado fuera de él. Si calibras, dilo, y valida después contra un ensayo **distinto**.',
            en: 'Tuning a model parameter — a friction coefficient, a joint stiffness, a turbulence constant — until the simulation matches the test **is not validation**. It is **calibration**. A calibrated model reproduces the test it came from and has no demonstrated predictive power outside it. If you calibrate, say so, and then validate against a **different** test.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Hay un segundo requisito, tan importante como el primero y mucho más olvidado: la validación sólo es válida **dentro del dominio en que se hizo**. Un modelo validado a 20 °C y carga estática no está validado a 400 °C ni bajo impacto. Al salir del dominio de validación, vuelves a tener un modelo sin verificar contra la realidad.',
            en: 'There is a second requirement, as important as the first and far more often forgotten: a validation only holds **within the domain it was performed in**. A model validated at 20 °C under static load is not validated at 400 °C or under impact. Step outside the validation domain and you are back to a model unchecked against reality.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: '', en: '' },
            { es: 'Verificación', en: 'Verification' },
            { es: 'Validación', en: 'Validation' },
          ],
          rows: [
            [
              { es: 'Pregunta', en: 'Question' },
              { es: '¿Resuelvo **bien** las ecuaciones?', en: 'Am I solving the equations **right**?' },
              { es: '¿Resuelvo las ecuaciones **correctas**?', en: 'Am I solving the **right** equations?' },
            ],
            [
              { es: 'Naturaleza', en: 'Nature' },
              { es: 'Matemática / numérica', en: 'Mathematical / numerical' },
              { es: 'Física / experimental', en: 'Physical / experimental' },
            ],
            [
              { es: 'Referencia', en: 'Reference' },
              { es: 'Solución exacta del modelo matemático', en: 'Exact solution of the mathematical model' },
              { es: 'Medida experimental', en: 'Experimental measurement' },
            ],
            [
              { es: 'Herramientas', en: 'Tools' },
              { es: 'Convergencia de malla, Richardson, GCI, benchmarks', en: 'Mesh convergence, Richardson, GCI, benchmarks' },
              { es: 'Ensayos instrumentados, galgas, PIV, termografía', en: 'Instrumented tests, strain gauges, PIV, thermography' },
            ],
            [
              { es: 'Costo', en: 'Cost' },
              { es: 'Horas de cómputo', en: 'Hours of compute' },
              { es: 'Semanas y presupuesto de laboratorio', en: 'Weeks and a laboratory budget' },
            ],
            [
              { es: 'Se puede omitir', en: 'Can it be skipped' },
              { es: '**Nunca.** Es gratis en comparación', en: '**Never.** It is free by comparison' },
              { es: 'A veces, si el riesgo lo permite — y declarándolo', en: 'Sometimes, if the risk allows — and you declare it' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'La jerarquía de validación', en: 'The validation hierarchy' } },
        {
          kind: 'p',
          text: {
            es: 'Nadie valida un avión completo de una vez. La V&V 10 propone descomponer el sistema en niveles y validar de abajo arriba, porque un ensayo de sistema tiene demasiadas fuentes de discrepancia simultáneas para que te diga **cuál** de tus hipótesis falla.',
            en: 'Nobody validates a whole aircraft at once. V&V 10 proposes breaking the system into levels and validating from the bottom up, because a system-level test has too many simultaneous sources of discrepancy to tell you **which** of your assumptions is wrong.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Nivel material.** Probeta de tracción: valida la curva $\\sigma$–$\\varepsilon$, nada más. Una sola física, una sola incertidumbre.',
              en: '**Material level.** A tensile coupon: it validates the $\\sigma$–$\\varepsilon$ curve and nothing else. One physics, one uncertainty.',
            },
            {
              es: '**Nivel de característica.** Una probeta con agujero, un cordón de soldadura, un tornillo pretensado: valida **un** modelo de detalle a la vez.',
              en: '**Feature level.** A coupon with a hole, a weld bead, a pretensioned bolt: it validates **one** detail model at a time.',
            },
            {
              es: '**Nivel de componente.** La pieza real bajo una carga controlada. Aquí se validan las condiciones de frontera, que es donde está el error dominante.',
              en: '**Component level.** The real part under a controlled load. Here the boundary conditions get validated, which is where the dominant error lives.',
            },
            {
              es: '**Nivel de sistema.** El conjunto en servicio. Es caro, es tardío y, si falla, ya no sabes por qué — salvo que hayas validado los tres niveles anteriores.',
              en: '**System level.** The assembly in service. It is expensive, it is late, and if it fails you no longer know why — unless you validated the three levels below.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'La consecuencia operativa es la que casi nadie aplica: el plan de ensayos y el plan de simulación deben escribirse **juntos y antes**. Si el ensayo mide desplazamiento en un punto donde tu modelo tiene una singularidad, o si instrumentan una galga donde el gradiente es enorme, la comparación no será concluyente por muy bien que esté hecho cada trabajo por separado.',
            en: 'The operational consequence is the one almost nobody applies: the test plan and the simulation plan must be written **together and up front**. If the test measures displacement at a point where your model has a singularity, or a gauge is bonded where the gradient is steep, the comparison will be inconclusive no matter how well each job was done on its own.',
          },
        },

        { kind: 'h', text: { es: 'Lista de verificación práctica', en: 'A practical verification checklist' } },
        {
          kind: 'p',
          text: {
            es: 'Esto es lo que debes poder responder *antes* de enseñar un resultado a alguien. Ninguno de estos puntos requiere laboratorio, y todos juntos cuestan menos que rehacer el análisis después de que alguien lo cuestione.',
            en: 'This is what you must be able to answer *before* you show a result to anyone. None of these needs a laboratory, and all of them together cost less than redoing the analysis after somebody questions it.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Unidades.** Un sistema coherente en todo el modelo. El error de factor $10^{6}$ en $E$ sigue siendo el más frecuente de la disciplina.',
              en: '**Units.** One coherent system across the whole model. The factor-$10^{6}$ slip in $E$ is still the discipline’s most frequent error.',
            },
            {
              es: '**Equilibrio global.** $\\sum\\vec{R} = \\sum\\vec{F}$ en estructuras; $\\dot{m}_{in} = \\dot{m}_{out}$ y balance de energía en fluidos. Es la comprobación más barata que existe y la más ignorada.',
              en: '**Global balance.** $\\sum\\vec{R} = \\sum\\vec{F}$ in structures; $\\dot{m}_{in} = \\dot{m}_{out}$ and the energy balance in fluids. It is the cheapest check there is, and the most ignored.',
            },
            {
              es: '**Deformada / campo exagerado.** Diez segundos mirándola detectan la mayoría de los errores de condiciones de frontera del [Módulo 6](/learn/statics).',
              en: '**Exaggerated deformed shape or field.** Ten seconds looking at it catches most of the boundary-condition errors from [Module 6](/learn/statics).',
            },
            {
              es: '**Convergencia de malla.** Al menos tres mallas, extrapolación y una banda de incertidumbre declarada. Sin esto no tienes un número, tienes una opinión.',
              en: '**Mesh convergence.** At least three meshes, an extrapolation and a declared uncertainty band. Without this you do not have a number, you have an opinion.',
            },
            {
              es: '**Calidad de elementos.** Jacobiano, relación de aspecto, distorsión; en CFD además la no ortogonalidad y la asimetría de celda ([Módulo 5](/learn/meshing)).',
              en: '**Element quality.** Jacobian, aspect ratio, skew; in CFD also non-orthogonality and cell skewness ([Module 5](/learn/meshing)).',
            },
            {
              es: '**Singularidades.** ¿El máximo está en una arista viva, una carga puntual o un apoyo puntual? Entonces ese número **no converge y no significa nada**.',
              en: '**Singularities.** Is the peak at a sharp edge, a point load or a point support? Then that number **does not converge and means nothing**.',
            },
            {
              es: '**Comparación analítica.** Idealiza la pieza como viga, placa o cilindro y comprueba el orden de magnitud. La siguiente sesión te da el catálogo.',
              en: '**Analytical comparison.** Idealise the part as a beam, plate or cylinder and check the order of magnitude. The next session gives you the catalogue.',
            },
            {
              es: '**Coherencia de hipótesis.** ¿Supusiste lineal y el material plastifica? ¿Pequeños desplazamientos y la flecha es del orden del espesor? ¿Flujo laminar con $\\mathrm{Re} = 10^{5}$?',
              en: '**Assumption consistency.** Did you assume linear and the material yields? Small displacements with a deflection of the order of the thickness? Laminar flow at $\\mathrm{Re} = 10^{5}$?',
            },
            {
              es: '**Residuos y convergencia del solver.** Tolerancias alcanzadas, y en problemas no lineales ([Módulo 8](/learn/nonlinear)) sin pasos de carga abortados ni cortes de tiempo sospechosos.',
              en: '**Residuals and solver convergence.** Tolerances met, and in nonlinear problems ([Module 8](/learn/nonlinear)) no aborted load steps or suspicious time cuts.',
            },
            {
              es: '**Sensibilidad a las entradas inciertas.** Si la carga tiene un ±20 %, corre los dos extremos. El resultado no es un número: es un intervalo.',
              en: '**Sensitivity to uncertain inputs.** If the load carries ±20 %, run both ends. The result is not a number: it is an interval.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Convierte esta lista en una plantilla y pégala al final de cada informe con una casilla marcada o justificada en cada punto. Es la forma más rápida que existe de que tus resultados dejen de ser discutibles — y de que tú mismo detectes los errores antes que tu jefe.',
            en: 'Turn this list into a template and attach it to the end of every report with each point ticked or justified. It is the fastest way there is to make your results undisputable — and to catch your own mistakes before your manager does.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'sources-of-error',
      minutes: 16,
      title: { es: 'Fuentes de error en FEA', en: 'Sources of error in FEA' },
      summary: {
        es: 'Cuatro familias de error, con nombre propio. Dos se reducen trabajando, una se controla con tolerancias y la cuarta sólo se puede acotar.',
        en: 'Four families of error, each with a name. Two shrink with effort, one is controlled by tolerances, and the fourth can only be bounded.',
      },
      objectives: [
        { es: 'Clasificar cualquier discrepancia en la taxonomía de error correcta.', en: 'Classify any discrepancy into the right error taxonomy.' },
        { es: 'Saber qué error se reduce refinando y cuál no.', en: 'Know which error refining reduces and which it does not.' },
        { es: 'Relacionar el orden del elemento con la tasa de convergencia.', en: 'Relate element order to the convergence rate.' },
        { es: 'Identificar las situaciones en que el error de modelado domina sobre el numérico.', en: 'Identify the situations where modelling error dominates the numerical one.' },
      ],
      keyTerms: ['modelling-error', 'discretisation-error', 'round-off-error', 'input-uncertainty'],
      exercises: ['ex-valid-error-taxonomy'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Entre la pieza real y el número que escribes en el informe hay cuatro saltos, y en cada uno se pierde algo. Saber **cuál** de ellos domina tu caso concreto decide dónde merece la pena invertir esfuerzo: refinar una malla cuando el problema está en la carga es tirar horas de cómputo.',
            en: 'Between the real part and the number you write in the report there are four jumps, and something is lost at each. Knowing **which** one dominates your case decides where effort pays off: refining a mesh when the problem is the load is throwing compute hours away.',
          },
        },
        {
          kind: 'figure',
          diagram: 'error-sources',
          caption: {
            es: 'La pila de errores. Los tres primeros se introducen secuencialmente al bajar de la realidad al número; la incertidumbre de entrada atraviesa todas las etapas y es la única que no se reduce con ningún esfuerzo numérico.',
            en: 'The error stack. The first three are introduced in sequence as you descend from reality to the number; input uncertainty runs through every stage and is the only one no amount of numerical effort reduces.',
          },
        },
        {
          kind: 'math',
          id: 'valid-error-decomposition',
          name: { es: 'Descomposición del error total', en: 'Total error decomposition' },
          tex: '\\underbrace{u_{\\text{real}} - u_h}_{\\text{error total}} = \\underbrace{(u_{\\text{real}} - u_{\\text{modelo}})}_{\\text{modelado}} + \\underbrace{(u_{\\text{modelo}} - u_{h,\\text{exacto}})}_{\\text{discretización}} + \\underbrace{(u_{h,\\text{exacto}} - u_h)}_{\\text{numérico}}',
          tags: ['error', 'verification', 'fem'],
          caption: {
            es: 'Sólo el segundo y el tercer término son competencia del solver. El primero depende exclusivamente de tus decisiones de modelado, y suele ser el mayor de los tres.',
            en: 'Only the second and third terms are the solver’s business. The first depends entirely on your modelling decisions, and is usually the largest of the three.',
          },
          vars: [
            { sym: 'u_{\\text{real}}', desc: { es: 'Comportamiento real del componente físico', en: 'Real behaviour of the physical component' }, unit: '-' },
            { sym: 'u_{\\text{modelo}}', desc: { es: 'Solución exacta del modelo matemático idealizado', en: 'Exact solution of the idealised mathematical model' }, unit: '-' },
            { sym: 'u_{h,\\text{exacto}}', desc: { es: 'Solución exacta del sistema discreto de malla $h$', en: 'Exact solution of the discrete system on mesh $h$' }, unit: '-' },
            { sym: 'u_h', desc: { es: 'Lo que el solver devuelve realmente', en: 'What the solver actually returns' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: '1. Error de modelado (idealización)', en: '1. Modelling (idealisation) error' } },
        {
          kind: 'p',
          text: {
            es: 'Es la diferencia entre la pieza real y las ecuaciones que decidiste escribir. **Ningún refinamiento lo toca**, porque está ya dentro del modelo matemático al que convergerás.',
            en: 'It is the gap between the real part and the equations you chose to write down. **No refinement touches it**, because it is already inside the mathematical model you are converging to.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Geometría simplificada.** Redondeos eliminados, roscas omitidas, tolerancias de fabricación ignoradas. Quitar un radio de acuerdo para mallar más rápido convierte una concentración finita en una singularidad infinita.',
              en: '**Simplified geometry.** Fillets removed, threads omitted, manufacturing tolerances ignored. Deleting a fillet to mesh faster turns a finite concentration into an infinite singularity.',
            },
            {
              es: '**Idealización dimensional.** Tratar una chapa como cáscara o un perfil como viga ([Módulo 4](/learn/elements)). Excelente idea, pero introduce las hipótesis de la teoría correspondiente.',
              en: '**Dimensional idealisation.** Treating a sheet as a shell or a profile as a beam ([Module 4](/learn/elements)). An excellent idea, but it imports the assumptions of the corresponding theory.',
            },
            {
              es: '**Modelo constitutivo.** Lineal elástico cuando el material plastifica; isótropo cuando el laminado no lo es; propiedades de catálogo en lugar de las del lote.',
              en: '**Constitutive model.** Linear elastic when the material yields; isotropic when the laminate is not; catalogue properties instead of the batch’s.',
            },
            {
              es: '**Condiciones de frontera.** Empotrar una cara entera porque es cómodo. Modelar un tornillo como unión rígida. Suponer contacto sin fricción. **Ésta es, con enorme diferencia, la fuente dominante en la práctica industrial.**',
              en: '**Boundary conditions.** Fixing a whole face because it is convenient. Modelling a bolt as a rigid bond. Assuming frictionless contact. **This is, by a wide margin, the dominant source in industrial practice.**',
            },
            {
              es: '**Física omitida.** Ignorar la dilatación térmica, la fluencia, la fatiga, el amortiguamiento o el acoplamiento con el fluido porque «probablemente no importa».',
              en: '**Omitted physics.** Ignoring thermal expansion, creep, fatigue, damping or fluid coupling because “it probably doesn’t matter”.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El orden de magnitud real', en: 'The real order of magnitude' },
          text: {
            es: 'Un buen estudio de convergencia de malla te deja un error de discretización del 1–3 %. Una condición de frontera mal idealizada te deja un error del 30–300 %. Si pasas tres días refinando una malla y veinte minutos pensando cómo está sujeta la pieza, has invertido el esfuerzo exactamente al revés.',
            en: 'A good mesh convergence study leaves you a discretisation error of 1–3 %. A badly idealised boundary condition leaves you an error of 30–300 %. If you spend three days refining a mesh and twenty minutes thinking about how the part is held, you have inverted your effort exactly.',
          },
        },

        { kind: 'h', text: { es: '2. Error de discretización', en: '2. Discretisation error' } },
        {
          kind: 'p',
          text: {
            es: 'Es la diferencia entre la solución exacta de tu modelo matemático y la que puede representar una malla finita. **Éste sí se reduce refinando**, y además de forma predecible:',
            en: 'It is the difference between the exact solution of your mathematical model and what a finite mesh can represent. **This one does shrink with refinement**, and in a predictable way:',
          },
        },
        {
          kind: 'math',
          id: 'valid-discretisation-error',
          name: { es: 'Error de discretización y orden de convergencia', en: 'Discretisation error and order of convergence' },
          tex: 'e_h = \\left| u_{\\text{exacto}} - u_h \\right| \\approx C\\, h^{\\,p} \\quad\\Longrightarrow\\quad \\log e_h = \\log C + p \\log h',
          tags: ['error', 'convergence', 'fem'],
          caption: {
            es: 'En escala log-log el error es una recta de pendiente $p$. Ése es el gráfico que debes producir en todo estudio de convergencia: si la pendiente no es la esperada, hay algo mal — singularidad, malla distorsionada o un error de programación en el modelo.',
            en: 'On a log–log scale the error is a straight line of slope $p$. That is the plot every convergence study should produce: if the slope is not the expected one, something is wrong — a singularity, a distorted mesh, or a modelling blunder.',
          },
          vars: [
            { sym: 'h', desc: { es: 'Tamaño característico de elemento', en: 'Characteristic element size' }, unit: '\\mathrm{m}' },
            { sym: 'p', desc: { es: 'Orden de convergencia observado', en: 'Observed order of convergence' }, unit: '-' },
            { sym: 'C', desc: { es: 'Constante que depende del problema y de la solución', en: 'Constant depending on the problem and the solution' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: '$p$ en desplazamientos', en: '$p$ in displacements' },
            { es: '$p$ en esfuerzos', en: '$p$ in stresses' },
            { es: 'Consecuencia', en: 'Consequence' },
          ],
          rows: [
            [
              { es: 'Lineal (tet4, quad4)', en: 'Linear (tet4, quad4)' },
              { es: '2', en: '2' },
              { es: '1', en: '1' },
              { es: 'Reducir $h$ a la mitad divide el error de esfuerzo sólo por 2', en: 'Halving $h$ divides stress error by only 2' },
            ],
            [
              { es: 'Cuadrático (tet10, quad8)', en: 'Quadratic (tet10, quad8)' },
              { es: '3', en: '3' },
              { es: '2', en: '2' },
              { es: 'Mucho más eficiente por GDL en problemas con gradiente', en: 'Far more efficient per DOF in problems with gradients' },
            ],
            [
              { es: 'Con singularidad presente', en: 'With a singularity present' },
              { es: '< 1', en: '< 1' },
              { es: '**No converge**', en: '**Does not converge**' },
              { es: 'Refinar es inútil; hay que cambiar el modelo', en: 'Refining is pointless; the model must change' },
            ],
          ],
          caption: {
            es: 'Recuerda de [la idea central del MEF](/learn/foundations/what-is-fem) que los esfuerzos se obtienen derivando los desplazamientos: derivar pierde siempre un orden. Por eso el esfuerzo es la magnitud que gobierna tu estudio de convergencia, no el desplazamiento.',
            en: 'Recall from [the core idea of FEM](/learn/foundations/what-is-fem) that stresses come from differentiating displacements: differentiating always costs one order. That is why stress is the quantity that governs your convergence study, not displacement.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Como el MEF minimiza la energía en un espacio **restringido**, una malla gruesa es casi siempre más rígida que la realidad: los desplazamientos salen por debajo y convergen hacia arriba. Eso te da una comprobación gratuita de que tu serie de mallas se comporta como debe.',
            en: 'Because FEM minimises energy over a **restricted** space, a coarse mesh is almost always stiffer than reality: displacements come out low and converge upward. That gives you a free check that your mesh series is behaving as it should.',
          },
        },

        { kind: 'h', text: { es: '3. Error numérico y de redondeo', en: '3. Numerical and round-off error' } },
        {
          kind: 'p',
          text: {
            es: 'Es la diferencia entre la solución exacta del sistema discreto y lo que el solver realmente devuelve. Normalmente es despreciable, y por eso cuando no lo es sorprende:',
            en: 'It is the difference between the exact solution of the discrete system and what the solver actually returns. It is usually negligible, which is why it surprises people when it is not:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Redondeo en coma flotante.** La doble precisión da unos 16 dígitos. Con un número de condición de $[K]$ de $10^{12}$ — perfectamente alcanzable mezclando elementos muy rígidos con muy flexibles, o con elementos muy distorsionados — pierdes 12 de esos dígitos.',
              en: '**Floating-point round-off.** Double precision gives about 16 digits. With a condition number of $[K]$ around $10^{12}$ — perfectly reachable by mixing very stiff and very flexible elements, or with badly distorted elements — you lose 12 of those digits.',
            },
            {
              es: '**Convergencia incompleta del solver iterativo.** Un residuo de $10^{-3}$ en un solver de fluidos o en un problema no lineal **no** significa 0.1 % de error en el resultado: puede ser mucho peor.',
              en: '**Incomplete iterative convergence.** A residual of $10^{-3}$ in a fluid solver or a nonlinear problem does **not** mean 0.1 % error in the answer: it can be far worse.',
            },
            {
              es: '**Tolerancia de Newton-Raphson.** En no lineal, aflojar la tolerancia para que «converja» introduce un error silencioso que se acumula paso a paso ([Módulo 8](/learn/nonlinear)).',
              en: '**Newton–Raphson tolerance.** In nonlinear work, loosening the tolerance so it “converges” injects a silent error that accumulates step by step ([Module 8](/learn/nonlinear)).',
            },
            {
              es: '**Integración temporal.** El esquema de Newmark o el explícito introducen amortiguamiento y desfase numéricos que dependen del paso de tiempo ([Módulo 7](/learn/dynamics)).',
              en: '**Time integration.** Newmark or explicit schemes introduce numerical damping and period shift that depend on the time step ([Module 7](/learn/dynamics)).',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Si sospechas de redondeo, hay una prueba de cinco minutos: vuelve a correr exactamente el mismo modelo con tolerancia del solver dos órdenes más estricta. Si el resultado cambia de forma apreciable, el problema es numérico y no de malla.',
            en: 'If you suspect round-off, there is a five-minute test: re-run the identical model with a solver tolerance two orders tighter. If the result changes appreciably, the problem is numerical and not a mesh issue.',
          },
        },

        { kind: 'h', text: { es: '4. Incertidumbre de entrada', en: '4. Input uncertainty' } },
        {
          kind: 'p',
          text: {
            es: 'La cuarta familia es distinta de las tres anteriores: no es un error que cometas, es una ignorancia que heredas. **No se reduce. Sólo se acota y se propaga.**',
            en: 'The fourth family is different in kind from the other three: it is not a mistake you make, it is an ignorance you inherit. **It does not shrink. It can only be bounded and propagated.**',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Entrada', en: 'Input' },
            { es: 'Dispersión típica', en: 'Typical spread' },
            { es: 'Comentario', en: 'Comment' },
          ],
          rows: [
            [
              { es: 'Módulo de Young $E$ (metal)', en: 'Young’s modulus $E$ (metal)' },
              { es: '± 3 %', en: '± 3 %' },
              { es: 'Muy estable. Rara vez es el problema', en: 'Very stable. Rarely the problem' },
            ],
            [
              { es: 'Límite elástico $\\sigma_y$', en: 'Yield strength $\\sigma_y$' },
              { es: '± 10 %', en: '± 10 %' },
              { es: 'Depende del lote, el tratamiento y la dirección de laminación', en: 'Depends on batch, heat treatment and rolling direction' },
            ],
            [
              { es: 'Coeficiente de fricción', en: 'Friction coefficient' },
              { es: '± 50 % o más', en: '± 50 % or more' },
              { es: 'Varía con acabado, lubricación, temperatura y velocidad', en: 'Varies with finish, lubrication, temperature and speed' },
            ],
            [
              { es: 'Carga de servicio', en: 'Service load' },
              { es: '± 20–100 %', en: '± 20–100 %' },
              { es: '**La reina de la incertidumbre.** Casi nunca se mide; se supone', en: '**The queen of uncertainty.** Almost never measured; assumed' },
            ],
            [
              { es: 'Rigidez de unión atornillada', en: 'Bolted joint stiffness' },
              { es: 'Factor 2–5', en: 'Factor of 2–5' },
              { es: 'Depende del par de apriete, la superficie y el asentamiento', en: 'Depends on torque, surface and bedding-in' },
            ],
            [
              { es: 'Coeficiente de película $h$', en: 'Film coefficient $h$' },
              { es: 'Factor 2–3', en: 'Factor of 2–3' },
              { es: 'Correlaciones empíricas con dispersión grande ([Módulo 10](/learn/thermal))', en: 'Empirical correlations with wide scatter ([Module 10](/learn/thermal))' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La consecuencia que cambia tu forma de trabajar', en: 'The consequence that changes how you work' },
          text: {
            es: 'No tiene ningún sentido perseguir un error de discretización del 0.5 % cuando la carga de entrada tiene un ±30 %. **El esfuerzo numérico debe ser proporcional a la calidad de los datos**, nunca mayor. Cuando la incertidumbre de entrada domina, el trabajo útil deja de ser mallar y pasa a ser un estudio de sensibilidad — que es exactamente la [última sesión](/learn/validation/optimization-sensitivity) de este módulo.',
            en: 'There is no sense in chasing a 0.5 % discretisation error when the input load carries ±30 %. **Numerical effort should be proportional to data quality**, never greater. Once input uncertainty dominates, the useful work stops being meshing and becomes a sensitivity study — which is precisely the [last session](/learn/validation/optimization-sensitivity) of this module.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'benchmarking',
      minutes: 18,
      title: { es: 'Comparación con soluciones analíticas', en: 'Benchmarking against analytical solutions' },
      summary: {
        es: 'Los problemas de referencia que todo analista debería saber de memoria, y la maquinaria formal — Richardson y GCI — para convertir tres mallas en una barra de error.',
        en: 'The reference problems every analyst should know by heart, and the formal machinery — Richardson and GCI — that turns three meshes into an error bar.',
      },
      objectives: [
        { es: 'Verificar un modelo contra cuatro benchmarks clásicos.', en: 'Verify a model against four classical benchmarks.' },
        { es: 'Calcular el orden de convergencia observado a partir de tres mallas.', en: 'Compute the observed order of convergence from three meshes.' },
        { es: 'Aplicar la extrapolación de Richardson.', en: 'Apply Richardson extrapolation.' },
        { es: 'Reportar un resultado con su índice de convergencia de malla (GCI).', en: 'Report a result with its Grid Convergence Index (GCI).' },
      ],
      keyTerms: ['benchmark', 'richardson-extrapolation', 'observed-order-of-accuracy', 'grid-convergence-index'],
      exercises: ['ex-valid-cantilever-benchmark', 'ex-valid-richardson', 'ex-valid-gci'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La verificación de solución tiene dos patas. La primera es comparar con un problema del que se conoce la respuesta exacta: si tu software y tú no reproducís una viga en voladizo, no hay ninguna razón para creeros en un múltiple de admisión. La segunda es cuantificar cuánto error de malla queda en el problema real, donde no hay respuesta exacta que comparar.',
            en: 'Solution verification stands on two legs. The first is comparing against a problem whose exact answer is known: if you and your software cannot reproduce a cantilever, there is no reason to believe either of you on an intake manifold. The second is quantifying how much mesh error is left in the real problem, where there is no exact answer to compare with.',
          },
        },

        { kind: 'h', text: { es: 'Los cuatro benchmarks que hay que memorizar', en: 'The four benchmarks worth memorising' } },
        {
          kind: 'p',
          text: {
            es: 'No son ejercicios de clase: son tu red de seguridad. Cada uno pone a prueba una capacidad distinta del modelo, y los cuatro juntos cubren casi todo lo que puede salir mal en un análisis estático lineal.',
            en: 'These are not classroom exercises: they are your safety net. Each probes a different capability of the model, and together they cover almost everything that can go wrong in a linear static analysis.',
          },
        },
        {
          kind: 'math',
          id: 'valid-cantilever-tip',
          name: { es: 'Flecha en el extremo de una viga en voladizo', en: 'Cantilever tip deflection' },
          tex: '\\delta = \\frac{P L^{3}}{3EI} \\;+\\; \\underbrace{\\frac{P L}{k_s G A}}_{\\text{cortante}}, \\qquad I = \\frac{b h^{3}}{12}, \\quad k_s = \\tfrac{5}{6}',
          tags: ['benchmark', 'beam', 'verification'],
          caption: {
            es: 'Verifica rigidez a flexión y condiciones de frontera. El término de cortante vale menos del 1 % si $L/h > 20$, pero crece con el cuadrado de $h/L$: en una viga corta explica buena parte de la diferencia con el MEF 3D.',
            en: 'Tests bending stiffness and boundary conditions. The shear term is under 1 % when $L/h > 20$, but grows with $(h/L)^2$: in a short beam it accounts for much of the gap against 3-D FEM.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Flecha en el extremo libre', en: 'Deflection at the free end' }, unit: '\\mathrm{m}' },
            { sym: 'I', desc: { es: 'Momento de inercia de la sección', en: 'Second moment of area' }, unit: '\\mathrm{m^4}' },
            { sym: 'k_s', desc: { es: 'Factor de corrección por cortante (5/6 en sección rectangular)', en: 'Shear correction factor (5/6 for a rectangle)' }, unit: '-' },
            { sym: 'G', desc: { es: 'Módulo de corte, $G = E/[2(1+\\nu)]$', en: 'Shear modulus, $G = E/[2(1+\\nu)]$' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'valid-lame',
          name: { es: 'Cilindro de pared gruesa (ecuaciones de Lamé)', en: 'Thick-walled cylinder (Lamé equations)' },
          tex: '\\sigma_\\theta(r) = p_i\\,\\frac{a^{2}}{b^{2}-a^{2}}\\left(1 + \\frac{b^{2}}{r^{2}}\\right), \\qquad \\sigma_r(r) = p_i\\,\\frac{a^{2}}{b^{2}-a^{2}}\\left(1 - \\frac{b^{2}}{r^{2}}\\right)',
          tags: ['benchmark', 'elasticity', 'verification', 'axisymmetric'],
          caption: {
            es: 'Presión interna $p_i$, exterior nula. Verifica elementos axisimétricos, campos de esfuerzo biaxiales y el manejo de gradientes radiales. En $r=a$, $\\sigma_\\theta$ es máximo y $\\sigma_r = -p_i$ — comprobar ese segundo valor detecta al instante un error de signo o de unidades en la presión.',
            en: 'Internal pressure $p_i$, zero outside. Tests axisymmetric elements, biaxial stress fields and radial gradient handling. At $r=a$, $\\sigma_\\theta$ peaks and $\\sigma_r = -p_i$ — checking that second value instantly catches a sign or unit error in the pressure.',
          },
          vars: [
            { sym: 'a,\\ b', desc: { es: 'Radios interior y exterior', en: 'Inner and outer radii' }, unit: '\\mathrm{m}' },
            { sym: 'p_i', desc: { es: 'Presión interna', en: 'Internal pressure' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma_\\theta,\\ \\sigma_r', desc: { es: 'Esfuerzos circunferencial y radial', en: 'Hoop and radial stresses' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'valid-kirsch-kt',
          name: { es: 'Placa infinita con agujero central (Kirsch)', en: 'Infinite plate with a central hole (Kirsch)' },
          tex: '\\sigma_\\theta(r,\\theta) = \\frac{\\sigma_\\infty}{2}\\left[ \\left(1 + \\frac{a^{2}}{r^{2}}\\right) - \\left(1 + \\frac{3a^{4}}{r^{4}}\\right)\\cos 2\\theta \\right] \\;\\Longrightarrow\\; K_t = \\frac{\\sigma_{\\max}}{\\sigma_\\infty} = 3',
          tags: ['benchmark', 'stress-concentration', 'verification'],
          caption: {
            es: 'El benchmark de concentración de esfuerzos. $K_t = 3$ **exactamente**, independiente del tamaño del agujero y del material. Es la prueba definitiva de si tu malla resuelve un gradiente: con malla gruesa saldrá 2.3, y subirá hacia 3 al refinar.',
            en: 'The stress-concentration benchmark. $K_t = 3$ **exactly**, independent of hole size and material. It is the definitive test of whether your mesh resolves a gradient: on a coarse mesh it comes out at 2.3, and climbs towards 3 as you refine.',
          },
          vars: [
            { sym: '\\sigma_\\infty', desc: { es: 'Esfuerzo remoto uniaxial aplicado', en: 'Remote uniaxial applied stress' }, unit: '\\mathrm{Pa}' },
            { sym: 'a', desc: { es: 'Radio del agujero', en: 'Hole radius' }, unit: '\\mathrm{m}' },
            { sym: 'K_t', desc: { es: 'Factor de concentración de esfuerzos teórico', en: 'Theoretical stress concentration factor' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'valid-plate-bending',
          name: { es: 'Placa rectangular simplemente apoyada con carga uniforme', en: 'Simply supported rectangular plate under uniform load' },
          tex: 'w_{\\max} = \\alpha\\,\\frac{q\\,a^{4}}{D}, \\qquad D = \\frac{E t^{3}}{12\\,(1-\\nu^{2})}, \\qquad \\alpha \\approx 0.00406 \\;(a/b = 1)',
          tags: ['benchmark', 'plate', 'shell', 'verification'],
          caption: {
            es: 'Verifica elementos de cáscara y la rigidez a flexión de placas. Es el detector clásico de ***shear locking***: un elemento con bloqueo dará una flecha muy por debajo de ésta, a veces en un orden de magnitud ([Módulo 4](/learn/elements/element-pathologies)).',
            en: 'Tests shell elements and plate bending stiffness. It is the classic ***shear locking*** detector: a locking element reports a deflection far below this, sometimes by an order of magnitude ([Module 4](/learn/elements/element-pathologies)).',
          },
          vars: [
            { sym: 'w_{\\max}', desc: { es: 'Flecha máxima en el centro', en: 'Maximum deflection at the centre' }, unit: '\\mathrm{m}' },
            { sym: 'q', desc: { es: 'Carga uniformemente distribuida', en: 'Uniformly distributed load' }, unit: '\\mathrm{Pa}' },
            { sym: 'D', desc: { es: 'Rigidez a flexión de la placa', en: 'Plate flexural rigidity' }, unit: '\\mathrm{N\\,m}' },
            { sym: 't', desc: { es: 'Espesor de la placa', en: 'Plate thickness' }, unit: '\\mathrm{m}' },
            { sym: '\\alpha', desc: { es: 'Coeficiente tabulado según la relación $a/b$', en: 'Tabulated coefficient depending on $a/b$' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Qué prueba cada uno', en: 'What each one probes' },
          text: {
            es: 'Voladizo → rigidez a flexión y empotramiento. Lamé → axisimetría y esfuerzo biaxial. Kirsch → resolución de gradientes y $K_t$. Placa → cáscaras y bloqueo por cortante. Si vas a usar una capacidad nueva del software (contacto, un elemento desconocido, una formulación no lineal), **primero** reproduce el benchmark que la ejercita. Lleva media hora y ahorra semanas.',
            en: 'Cantilever → bending stiffness and built-in support. Lamé → axisymmetry and biaxial stress. Kirsch → gradient resolution and $K_t$. Plate → shells and shear locking. Before using a new software capability (contact, an unfamiliar element, a nonlinear formulation), **first** reproduce the benchmark that exercises it. It takes half an hour and saves weeks.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Hay catálogos completos y gratuitos de problemas de referencia con solución publicada: la serie de *benchmarks* de **NAFEMS** (LE1–LE11 para elasticidad lineal, T1–T4 para térmico, FV para dinámica) y el manual de verificación que acompaña a tu propio solver. Consúltalos en la [biblioteca](/library) del aula.',
            en: 'There are complete, free catalogues of reference problems with published solutions: the **NAFEMS** benchmark series (LE1–LE11 for linear elasticity, T1–T4 for thermal, FV for dynamics) and your own solver’s verification manual. Look them up in the classroom [library](/library).',
          },
        },

        { kind: 'h', text: { es: 'Cuando no hay solución exacta: extrapolación de Richardson', en: 'When there is no exact solution: Richardson extrapolation' } },
        {
          kind: 'p',
          text: {
            es: 'En tu problema real no hay fórmula con la que comparar. Pero sí hay algo casi tan bueno: si el error se comporta como $C h^p$, tres mallas bastan para estimar a la vez **el orden real, el valor al que convergerías con malla infinitamente fina, y el error que te queda**.',
            en: 'In your real problem there is no formula to compare with. But there is something nearly as good: if the error behaves as $C h^p$, three meshes are enough to estimate at once **the real order, the value you would converge to on an infinitely fine mesh, and the error you have left**.',
          },
        },
        {
          kind: 'math',
          id: 'valid-observed-order',
          name: { es: 'Orden de convergencia observado', en: 'Observed order of convergence' },
          tex: 'p = \\frac{\\ln\\!\\left( \\dfrac{f_3 - f_2}{f_2 - f_1} \\right)}{\\ln r}, \\qquad r = \\frac{h_2}{h_1} = \\frac{h_3}{h_2}',
          tags: ['verification', 'convergence', 'richardson'],
          caption: {
            es: 'Con tres mallas de refinamiento constante $r$. $f_1$ es la **más fina**. Si $p$ sale cercano al orden teórico del elemento, estás en el régimen asintótico y puedes seguir. Si sale negativo, errático o mucho mayor que el teórico, **no lo estás** y todo lo que sigue carece de sentido.',
            en: 'With three meshes at a constant refinement ratio $r$. $f_1$ is the **finest**. If $p$ comes out near the element’s theoretical order you are in the asymptotic range and may proceed. If it is negative, erratic or far above the theoretical value, you **are not**, and everything downstream is meaningless.',
          },
          vars: [
            { sym: 'f_1, f_2, f_3', desc: { es: 'Valor de la magnitud de interés en las mallas fina, media y gruesa', en: 'Value of the quantity of interest on the fine, medium and coarse meshes' }, unit: '-' },
            { sym: 'r', desc: { es: 'Razón de refinamiento (2 es lo habitual; $\\ge 1.3$ es lo mínimo recomendable)', en: 'Refinement ratio (2 is usual; $\\ge 1.3$ is the practical minimum)' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'valid-richardson',
          name: { es: 'Extrapolación de Richardson', en: 'Richardson extrapolation' },
          tex: 'f_{h\\to0} \\approx f_1 + \\frac{f_1 - f_2}{r^{\\,p} - 1}',
          tags: ['verification', 'convergence', 'richardson'],
          caption: {
            es: 'Una estimación del valor con malla infinitamente fina, **mejor que cualquiera de las tres mallas calculadas**. Es gratis: ya tienes los tres números. Ningún informe de simulación serio omite este paso.',
            en: 'An estimate of the infinitely-fine-mesh value, **better than any of the three meshes you computed**. It is free: you already have the three numbers. No serious simulation report omits this step.',
          },
          vars: [
            { sym: 'f_{h\\to0}', desc: { es: 'Valor extrapolado a malla nula', en: 'Value extrapolated to zero mesh size' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Las tres trampas de Richardson', en: 'Richardson’s three traps' },
          text: {
            es: '**1.** Si hay una singularidad de esfuerzo en el punto que estás midiendo, no hay convergencia y $p$ no significa nada. **2.** Si refinas sólo un 10 %, la diferencia entre mallas queda enterrada en el ruido del propio solver; usa $r \\ge 1.3$ y preferiblemente 2. **3.** Si los tres valores no son monótonos (sube, baja, sube), **no estás en el régimen asintótico**: añade una malla más fina antes de extrapolar nada.',
            en: '**1.** If there is a stress singularity at the point you are measuring, there is no convergence and $p$ means nothing. **2.** If you refine by only 10 %, the mesh-to-mesh difference drowns in the solver’s own noise; use $r \\ge 1.3$ and preferably 2. **3.** If the three values are not monotone (up, down, up), you are **not** in the asymptotic range: add a finer mesh before extrapolating anything.',
          },
        },

        { kind: 'h', text: { es: 'El índice de convergencia de malla (GCI)', en: 'The Grid Convergence Index (GCI)' } },
        {
          kind: 'p',
          text: {
            es: 'La extrapolación te da el valor límite. El GCI, propuesto por Roache y adoptado por la ASME, convierte esa información en **una barra de error con interpretación de banda de confianza**, que es lo que de verdad necesitas escribir en el informe.',
            en: 'Extrapolation gives you the limit value. The GCI, proposed by Roache and adopted by ASME, converts that information into **an error bar with a confidence-band interpretation** — which is what you actually need to write in the report.',
          },
        },
        {
          kind: 'math',
          id: 'valid-gci',
          name: { es: 'Índice de convergencia de malla (GCI)', en: 'Grid Convergence Index (GCI)' },
          tex: '\\mathrm{GCI}_{21} = \\frac{F_s\\,\\left| e_a^{21} \\right|}{r^{\\,p} - 1}, \\qquad e_a^{21} = \\left| \\frac{f_1 - f_2}{f_1} \\right|, \\qquad F_s = 1.25',
          tags: ['verification', 'convergence', 'gci', 'asme'],
          caption: {
            es: 'El factor de seguridad $F_s$ vale 1.25 cuando se usan tres mallas o más y se ha comprobado el régimen asintótico; 3.0 si sólo tienes dos mallas y supones el orden teórico. El resultado se reporta como $f_1 \\pm \\mathrm{GCI}_{21}$.',
            en: 'The safety factor $F_s$ is 1.25 when three or more meshes are used and the asymptotic range has been confirmed; 3.0 if you only have two meshes and are assuming the theoretical order. The result is reported as $f_1 \\pm \\mathrm{GCI}_{21}$.',
          },
          vars: [
            { sym: '\\mathrm{GCI}_{21}', desc: { es: 'Incertidumbre numérica relativa de la malla fina', en: 'Relative numerical uncertainty of the fine mesh' }, unit: '-' },
            { sym: 'e_a^{21}', desc: { es: 'Error relativo aproximado entre las dos mallas más finas', en: 'Approximate relative error between the two finest meshes' }, unit: '-' },
            { sym: 'F_s', desc: { es: 'Factor de seguridad del método', en: 'Method safety factor' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'valid-asymptotic-check',
          name: { es: 'Comprobación del régimen asintótico', en: 'Asymptotic range check' },
          tex: '\\frac{\\mathrm{GCI}_{32}}{r^{\\,p}\\,\\mathrm{GCI}_{21}} \\approx 1',
          tags: ['verification', 'convergence', 'gci'],
          caption: {
            es: 'Si el cociente se aleja de 1 en más de un 10–15 %, la serie de mallas todavía no está en el régimen asintótico y el GCI subestima la incertidumbre real. La solución no es maquillarlo: es añadir una malla más fina.',
            en: 'If the ratio departs from 1 by more than 10–15 %, the mesh series is not yet in the asymptotic range and the GCI underestimates the true uncertainty. The fix is not to dress it up: it is to add a finer mesh.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Genera tres mallas sistemáticas', en: 'Generate three systematic meshes' },
              text: {
                es: 'Refinamiento **uniforme** con razón $r \\approx 2$ en todas las direcciones, misma topología y mismos ajustes de solver. Cambiar el tipo de elemento o el método de mallado entre niveles invalida todo el procedimiento.',
                en: 'Uniform refinement with ratio $r \\approx 2$ in all directions, same topology and identical solver settings. Changing element type or meshing method between levels invalidates the whole procedure.',
              },
              tex: 'r = \\left( \\frac{N_{\\text{fina}}}{N_{\\text{gruesa}}} \\right)^{1/3} \\quad \\text{en 3D}',
            },
            {
              title: { es: 'Elige la magnitud de interés', en: 'Pick the quantity of interest' },
              text: {
                es: 'Una sola, escalar, y la que gobierne tu decisión: el esfuerzo en el punto crítico, la flecha máxima, la fuerza de arrastre, la primera frecuencia natural. **No** uses el máximo global sobre todo el modelo si cae en una singularidad.',
                en: 'A single scalar, the one that drives your decision: stress at the critical point, peak deflection, drag force, first natural frequency. Do **not** use the global maximum over the whole model if it sits on a singularity.',
              },
            },
            {
              title: { es: 'Calcula $p$ y comprueba que es razonable', en: 'Compute $p$ and sanity-check it' },
              text: {
                es: 'Compáralo con el orden teórico del elemento. Discrepancias grandes son una señal de alarma, no un resultado que reportar.',
                en: 'Compare it with the element’s theoretical order. A large discrepancy is a warning sign, not a result to report.',
              },
            },
            {
              title: { es: 'Extrapola y calcula el GCI', en: 'Extrapolate and compute the GCI' },
              text: {
                es: 'Obtén $f_{h\\to0}$, los dos GCI y el cociente asintótico. Si ese cociente no está cerca de 1, vuelve al paso 1 con una malla más.',
                en: 'Get $f_{h\\to0}$, both GCIs and the asymptotic ratio. If that ratio is not near 1, go back to step 1 with one more mesh.',
              },
            },
            {
              title: { es: 'Reporta el resultado con su banda', en: 'Report the result with its band' },
              text: {
                es: 'La frase que convierte un cálculo en ingeniería: «el esfuerzo máximo es 187.5 MPa con una incertidumbre numérica del 0.33 % (GCI, tres mallas, $p = 2.0$)». Compara eso con «el software dijo 187.5 MPa».',
                en: 'The sentence that turns a calculation into engineering: “peak stress is 187.5 MPa with a numerical uncertainty of 0.33 % (GCI, three meshes, $p = 2.0$)”. Compare that with “the software said 187.5 MPa”.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'El GCI acota **únicamente el error de discretización**. No dice nada sobre el error de modelado ni sobre la incertidumbre de tus entradas, que casi siempre son mayores. Un GCI del 0.3 % en un modelo con la carga mal estimada es un número preciso sobre un problema equivocado.',
            en: 'The GCI bounds **only the discretisation error**. It says nothing about modelling error or input uncertainty, which are almost always larger. A 0.3 % GCI on a model with a badly estimated load is a precise number about the wrong problem.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'simulation-reporting',
      minutes: 14,
      title: { es: 'El reporte de simulación', en: 'The simulation report' },
      summary: {
        es: 'Lo que un informe debe contener para ser defendible dentro de cinco años, cuando ni tú recuerdes qué suponías.',
        en: 'What a report must contain to still be defensible in five years, when even you have forgotten what you assumed.',
      },
      objectives: [
        { es: 'Enumerar las secciones obligatorias de un informe defendible.', en: 'List the mandatory sections of a defensible report.' },
        { es: 'Documentar hipótesis y limitaciones de forma que sobrevivan al tiempo.', en: 'Document assumptions and limitations so they survive time.' },
        { es: 'Reportar un resultado con su incertidumbre en lugar de un número suelto.', en: 'Report a result with its uncertainty instead of a bare number.' },
        { es: 'Reconocer las frases que delatan un informe débil.', en: 'Recognise the phrases that give away a weak report.' },
      ],
      keyTerms: ['simulation-report', 'solution-verification', 'input-uncertainty'],
      exercises: ['ex-valid-error-taxonomy'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un análisis que nadie puede reproducir ni auditar no es un entregable de ingeniería: es una anécdota con colores. El informe no es burocracia al final del trabajo — es lo único del trabajo que sobrevive.',
            en: 'An analysis nobody can reproduce or audit is not an engineering deliverable: it is an anecdote in colour. The report is not paperwork at the end of the job — it is the only part of the job that survives.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La prueba de los cinco años', en: 'The five-year test' },
          text: {
            es: 'Escribe pensando en esto: dentro de cinco años, la pieza falla en servicio. Alguien que no eres tú abre tu informe para entender qué se supuso. ¿Encuentra las cargas, las condiciones de frontera, el origen de las propiedades del material, el estudio de malla y las limitaciones declaradas? Si no, tu informe no te protege ni protege a nadie.',
            en: 'Write with this in mind: five years from now the part fails in service. Somebody who is not you opens your report to understand what was assumed. Do they find the loads, the boundary conditions, the source of the material properties, the mesh study and the stated limitations? If not, your report protects neither you nor anybody else.',
          },
        },

        { kind: 'h', text: { es: 'Las secciones obligatorias', en: 'The mandatory sections' } },
        {
          kind: 'table',
          head: [
            { es: 'Sección', en: 'Section' },
            { es: 'Qué debe contener', en: 'What it must contain' },
            { es: 'Error típico', en: 'Typical failure' },
          ],
          rows: [
            [
              { es: '**1. Objetivo**', en: '**1. Objective**' },
              { es: 'La pregunta de ingeniería, en una frase, con el criterio de aceptación', en: 'The engineering question, in one sentence, with the acceptance criterion' },
              { es: '«Analizar el soporte» — eso no es una pregunta', en: '“Analyse the bracket” — that is not a question' },
            ],
            [
              { es: '**2. Geometría y simplificaciones**', en: '**2. Geometry and simplifications**' },
              { es: 'Qué CAD, qué versión, **qué se quitó y por qué**', en: 'Which CAD, which revision, **what was removed and why**' },
              { es: 'No decir qué se defeaturizó', en: 'Not saying what was defeatured' },
            ],
            [
              { es: '**3. Material**', en: '**3. Material**' },
              { es: 'Valores **y su fuente**: norma, certificado, ensayo, catálogo', en: 'Values **and their source**: standard, certificate, test, catalogue' },
              { es: '«Acero, $E$ = 210 GPa» sin referencia', en: '“Steel, $E$ = 210 GPa” with no reference' },
            ],
            [
              { es: '**4. Cargas y condiciones de frontera**', en: '**4. Loads and boundary conditions**' },
              { es: 'Valores, origen (norma, medida, hipótesis) y **justificación de la idealización**', en: 'Values, origin (code, measurement, assumption) and **justification of the idealisation**' },
              { es: 'Una captura de pantalla sin explicar por qué esa cara está empotrada', en: 'A screenshot without explaining why that face is fixed' },
            ],
            [
              { es: '**5. Malla**', en: '**5. Mesh**' },
              { es: 'Tipo y orden de elemento, tamaño, refinamientos locales, métricas de calidad', en: 'Element type and order, size, local refinements, quality metrics' },
              { es: 'Sólo el número de elementos', en: 'The element count and nothing else' },
            ],
            [
              { es: '**6. Verificación**', en: '**6. Verification**' },
              { es: 'Equilibrio, estudio de convergencia con tres mallas, GCI, comparación analítica', en: 'Balance check, three-mesh convergence study, GCI, analytical comparison' },
              { es: '**Omitirla por completo** — el pecado más común', en: '**Omitting it entirely** — the commonest sin' },
            ],
            [
              { es: '**7. Resultados**', en: '**7. Results**' },
              { es: 'La magnitud que responde la pregunta, **con su incertidumbre** y contra el criterio', en: 'The quantity that answers the question, **with its uncertainty**, against the criterion' },
              { es: 'Veinte imágenes de von Mises y ninguna conclusión', en: 'Twenty von Mises images and no conclusion' },
            ],
            [
              { es: '**8. Hipótesis y limitaciones**', en: '**8. Assumptions and limitations**' },
              { es: 'Lista explícita de lo supuesto y del dominio de validez del modelo', en: 'An explicit list of what was assumed and the model’s domain of validity' },
              { es: 'Dar por obvias hipótesis que nadie más conoce', en: 'Treating as obvious assumptions nobody else knows about' },
            ],
            [
              { es: '**9. Conclusión y recomendación**', en: '**9. Conclusion and recommendation**' },
              { es: 'Pasa / no pasa, margen disponible, acción propuesta', en: 'Pass / fail, available margin, proposed action' },
              { es: 'Terminar en datos y dejar la decisión a otro', en: 'Ending in data and leaving the decision to somebody else' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La sección 7 merece una regla propia. Un resultado de simulación no es un número: es un número con una banda. Combina la incertidumbre numérica de la [sesión anterior](/learn/validation/benchmarking) con la de las entradas:',
            en: 'Section 7 deserves a rule of its own. A simulation result is not a number: it is a number with a band. Combine the numerical uncertainty from the [previous session](/learn/validation/benchmarking) with the input one:',
          },
        },
        {
          kind: 'math',
          id: 'valid-reported-uncertainty',
          name: { es: 'Resultado reportado con incertidumbre combinada', en: 'Reported result with combined uncertainty' },
          tex: 'S = f_{h\\to0} \\;\\pm\\; \\sqrt{ u_{\\text{num}}^{2} + \\sum_i \\left( \\pd{f}{x_i}\\,u_{x_i} \\right)^{2} }',
          tags: ['uncertainty', 'reporting', 'validation'],
          caption: {
            es: 'Suma cuadrática de contribuciones independientes. El primer término sale del GCI; cada uno de los demás, de una sensibilidad por la incertidumbre de esa entrada. En la práctica basta con los dos o tres parámetros dominantes: el resto no cambia la raíz.',
            en: 'Root-sum-square of independent contributions. The first term comes from the GCI; each of the others from a sensitivity times that input’s uncertainty. In practice the two or three dominant parameters suffice: the rest do not move the root.',
          },
          vars: [
            { sym: 'S', desc: { es: 'Resultado reportado de la simulación', en: 'Reported simulation result' }, unit: '-' },
            { sym: '\\partial f/\\partial x_i', desc: { es: 'Sensibilidad del resultado al parámetro $x_i$', en: 'Sensitivity of the result to parameter $x_i$' }, unit: '-' },
            { sym: 'u_{x_i}', desc: { es: 'Incertidumbre del parámetro de entrada $x_i$', en: 'Uncertainty of input parameter $x_i$' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Documentar las hipótesis', en: 'Documenting assumptions' } },
        {
          kind: 'p',
          text: {
            es: 'Una hipótesis documentada es una decisión de ingeniería. Una hipótesis no documentada es un error esperando a ser descubierto. La diferencia entre ambas es una frase escrita.',
            en: 'A documented assumption is an engineering decision. An undocumented assumption is a mistake waiting to be found. The difference between them is one written sentence.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Material lineal elástico.** Válida mientras $\\sigma_{\\max} < \\sigma_y$; verifícalo *a posteriori* y dilo.',
              en: '**Linear elastic material.** Valid while $\\sigma_{\\max} < \\sigma_y$; check it *afterwards* and say so.',
            },
            {
              es: '**Pequeños desplazamientos.** Válida si la flecha es mucho menor que la dimensión característica. Una lámina delgada con flecha del orden de su espesor **no** cumple ([Módulo 8](/learn/nonlinear)).',
              en: '**Small displacements.** Valid if the deflection is far smaller than the characteristic dimension. A thin plate deflecting of the order of its thickness does **not** qualify ([Module 8](/learn/nonlinear)).',
            },
            {
              es: '**Carga estática.** Si hay componente cíclica, el análisis estático no responde la pregunta de durabilidad ([Módulo 11](/learn/fatigue)); si hay contenido de frecuencia cerca de un modo, tampoco la de respuesta dinámica ([Módulo 7](/learn/dynamics)).',
              en: '**Static load.** If there is a cyclic component, a static analysis does not answer the durability question ([Module 11](/learn/fatigue)); if there is frequency content near a mode, it does not answer the dynamic one either ([Module 7](/learn/dynamics)).',
            },
            {
              es: '**Uniones perfectas.** Soldaduras, tornillos y pegados modelados como continuidad son más rígidos y más resistentes que la realidad. Es una hipótesis **no conservadora**: dilo con todas las letras.',
              en: '**Perfect joints.** Welds, bolts and adhesives modelled as continuity are stiffer and stronger than reality. This is a **non-conservative** assumption: spell it out.',
            },
            {
              es: '**Temperatura uniforme.** Si el componente tiene un gradiente térmico, falta la carga térmica ([Módulo 10](/learn/thermal)), que en piezas restringidas suele dominar sobre la mecánica.',
              en: '**Uniform temperature.** If the component has a thermal gradient, the thermal load is missing ([Module 10](/learn/thermal)) — and in restrained parts it usually dominates the mechanical one.',
            },
            {
              es: '**Geometría nominal.** Se analizó el CAD, no la pieza fabricada: sin tolerancias, sin tensiones residuales, sin desalineaciones de montaje.',
              en: '**Nominal geometry.** The CAD was analysed, not the manufactured part: no tolerances, no residual stresses, no assembly misalignment.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Frases que delatan un informe débil', en: 'Phrases that give away a weak report' },
          text: {
            es: '«El esfuerzo máximo es 340 MPa» (¿con qué malla? ¿en una singularidad?). «La malla se refinó hasta converger» (¿qué números? ¿qué criterio?). «Se usaron las propiedades del acero» (¿cuál? ¿de dónde?). «El factor de seguridad es 1.8» (¿sobre qué límite y con qué incertidumbre en la carga?). «Los resultados son conservadores» (demuéstralo). Cada una de ellas es una invitación a que alguien desmonte tu trabajo en una reunión.',
            en: '“Peak stress is 340 MPa” (on which mesh? at a singularity?). “The mesh was refined until converged” (which numbers? what criterion?). “Steel properties were used” (which steel? from where?). “Factor of safety is 1.8” (against which limit, and with what load uncertainty?). “The results are conservative” (prove it). Every one of these is an invitation for somebody to dismantle your work in a meeting.',
          },
        },

        { kind: 'h', text: { es: 'Cómo se escribe un resultado', en: 'How a result gets written' } },
        {
          kind: 'p',
          text: {
            es: 'La diferencia entre un informe que se discute y uno que se acepta cabe en una frase. Compara las dos columnas:',
            en: 'The difference between a report that gets argued over and one that gets accepted fits in a single sentence. Compare the two columns:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Lo que suele escribirse', en: 'What usually gets written' },
            { es: 'Lo que debería escribirse', en: 'What should get written' },
          ],
          rows: [
            [
              { es: '«El esfuerzo máximo es 340 MPa.»', en: '“Peak stress is 340 MPa.”' },
              { es: '«El esfuerzo de von Mises en el acuerdo crítico es $340 \\pm 4$ MPa (GCI, tres mallas, $p=1.9$), frente a un admisible de 420 MPa: margen del 24 %.»', en: '“Von Mises stress at the critical fillet is $340 \\pm 4$ MPa (GCI, three meshes, $p=1.9$), against an allowable of 420 MPa: a 24 % margin.”' },
            ],
            [
              { es: '«La malla se refinó hasta converger.»', en: '“The mesh was refined until converged.”' },
              { es: '«Mallas de 0.2, 0.4 y 0.8 M elementos ($r=1.26$); el resultado varía un 1.4 % entre las dos más finas.»', en: '“Meshes of 0.2, 0.4 and 0.8 M elements ($r=1.26$); the result varies 1.4 % between the two finest.”' },
            ],
            [
              { es: '«Se usaron las propiedades del acero.»', en: '“Steel properties were used.”' },
              { es: '«S355J2 según EN 10025-2: $E=210$ GPa, $\\nu=0.30$, $\\sigma_y=355$ MPa (valor mínimo garantizado, no el del certificado de colada).»', en: '“S355J2 per EN 10025-2: $E=210$ GPa, $\\nu=0.30$, $\\sigma_y=355$ MPa (guaranteed minimum, not the mill certificate value).”' },
            ],
            [
              { es: '«Los resultados son conservadores.»', en: '“The results are conservative.”' },
              { es: '«Se desprecian las tensiones residuales de soldadura, lo cual **no** es conservador; se compensa con un admisible reducido al 70 %.»', en: '“Weld residual stresses are neglected, which is **not** conservative; this is offset by a 70 % reduced allowable.”' },
            ],
          ],
          caption: {
            es: 'Lo que cambia no es el trabajo realizado: es que el trabajo realizado se vuelve visible y auditable. Las dos columnas salen exactamente del mismo análisis.',
            en: 'What changes is not the work done: it is that the work done becomes visible and auditable. Both columns come out of exactly the same analysis.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Escribe las secciones 1 a 4 antes de mallar', en: 'Write sections 1 to 4 before meshing' },
              text: {
                es: 'Objetivo, geometría, material y cargas. Obliga a decidir qué estás preguntando y con qué datos — exactamente la reflexión que la prisa elimina.',
                en: 'Objective, geometry, material and loads. It forces you to decide what you are asking and with what data — exactly the reflection that haste removes.',
              },
            },
            {
              title: { es: 'Anota cada hipótesis en el momento en que la tomas', en: 'Record each assumption the moment you make it' },
              text: {
                es: 'No al final. Dentro de dos semanas no recordarás por qué quitaste ese redondeo ni por qué esa cara está empotrada en lugar de apoyada.',
                en: 'Not at the end. In two weeks you will not remember why you deleted that fillet or why that face is fixed rather than supported.',
              },
            },
            {
              title: { es: 'Guarda los tres resultados de malla', en: 'Keep all three mesh results' },
              text: {
                es: 'La tabla de convergencia se escribe sola si no borras las corridas intermedias. Es el error logístico más tonto y más caro del oficio: tener que repetir dos mallas para poder reportar un GCI.',
                en: 'The convergence table writes itself if you do not delete the intermediate runs. It is the silliest and most expensive logistical mistake in the craft: having to re-run two meshes just to report a GCI.',
              },
            },
            {
              title: { es: 'Termina con una recomendación, no con datos', en: 'End with a recommendation, not with data' },
              text: {
                es: '«Pasa con un margen del 24 %; se recomienda liberar el diseño» o «no pasa en la condición de carga 3; se propone aumentar el radio del acuerdo a 6 mm». El que te encargó el análisis necesita una decisión, no un contorno de colores.',
                en: '“Passes with a 24 % margin; release recommended” or “fails in load case 3; propose increasing the fillet radius to 6 mm”. Whoever commissioned the analysis needs a decision, not a colour contour.',
              },
            },
            {
              title: { es: 'Pásalo por una revisión por pares', en: 'Run it past a peer review' },
              text: {
                es: 'Quince minutos de otro ingeniero mirando tus condiciones de frontera detectan más errores que cualquier refinamiento de malla. Y la pregunta que debe hacer el revisor siempre es la misma: *¿por qué está sujeta ahí?*',
                en: 'Fifteen minutes of another engineer looking at your boundary conditions catches more errors than any mesh refinement. And the reviewer’s question is always the same: *why is it held there?*',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Rigor proporcional al riesgo', en: 'Rigour proportional to risk' },
          text: {
            es: 'No todo análisis merece el mismo informe. La norma **ASME V&V 40** formaliza una idea de sentido común: la credibilidad exigida a un modelo debe ser proporcional a las consecuencias de la decisión que apoya. Un estudio comparativo para elegir entre dos nervios admite un informe de dos páginas; un análisis que sustituye a un ensayo de certificación, no. Lo que **no** cambia con el riesgo es la honestidad sobre lo que supusiste.',
            en: 'Not every analysis deserves the same report. The **ASME V&V 40** standard formalises a commonsense idea: the credibility demanded of a model should be proportional to the consequences of the decision it supports. A comparative study choosing between two ribs can live in a two-page note; an analysis replacing a certification test cannot. What does **not** scale with risk is honesty about what you assumed.',
          },
        },

        { kind: 'h', text: { es: 'Trazabilidad y reproducibilidad', en: 'Traceability and reproducibility' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Versión del software y del solver**, incluidos los parches. Dos versiones del mismo código pueden dar resultados distintos en contacto o en no lineal.',
              en: '**Software and solver version**, patches included. Two releases of the same code can differ in contact or nonlinear results.',
            },
            {
              es: '**Archivos archivados**: modelo, malla, scripts, hoja de cálculo de las cargas. El archivo de resultados pesa mucho y suele valer menos que el de entrada.',
              en: '**Archived files**: model, mesh, scripts, the load spreadsheet. The results file is huge and usually worth less than the input.',
            },
            {
              es: '**Fecha, autor y revisor.** Un informe de simulación sin revisor es un informe sin revisar — y la revisión por pares detecta los errores de condiciones de frontera mejor que ninguna otra herramienta.',
              en: '**Date, author and reviewer.** A simulation report with no reviewer is an unreviewed report — and peer review catches boundary-condition errors better than any other tool.',
            },
            {
              es: '**Historial de revisiones** con el motivo del cambio. «Rev. B: se corrigió la carga de viento según la norma actualizada» vale más que cualquier gráfico.',
              en: '**Revision history** with the reason for each change. “Rev. B: wind load corrected per the updated code” is worth more than any plot.',
            },
          ],
        },
        { kind: 'h', text: { es: 'Qué imágenes poner (y cuáles no)', en: 'Which pictures to include (and which not)' } },
        {
          kind: 'p',
          text: {
            es: 'Un informe de simulación suele morir de exceso de imágenes. La regla es sencilla: **cada figura debe sostener una afirmación**; si no sostiene ninguna, va al anexo o fuera.',
            en: 'A simulation report usually dies of too many pictures. The rule is simple: **every figure must support a statement**; if it supports none, it goes to an appendix or out.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Imprescindibles:** el modelo con cargas y restricciones visibles y acotadas, la deformada exagerada, el contorno de la magnitud que responde la pregunta con la escala fijada y legible, y el gráfico de convergencia de malla.',
              en: '**Essential:** the model with loads and restraints visible and labelled, the exaggerated deformed shape, the contour of the quantity that answers the question with a fixed, legible scale, and the mesh convergence plot.',
            },
            {
              es: '**Al anexo:** vistas de la malla, métricas de calidad, resultados de las mallas intermedias, componentes de esfuerzo que no gobiernan.',
              en: '**To the appendix:** mesh views, quality metrics, intermediate-mesh results, stress components that do not govern.',
            },
            {
              es: '**Fuera:** contornos con la escala automática (cada imagen con un rango distinto es ilegible y engañosa), capturas sin leyenda y vistas isométricas genéricas que no muestran el punto crítico.',
              en: '**Out:** contours with an auto-scaled legend (every image on a different range is unreadable and misleading), screenshots with no legend, and generic isometric views that do not show the critical point.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          text: {
            es: 'La escala automática es la trampa visual más común del post-proceso. Dos variantes de diseño comparadas con escalas distintas pueden parecer idénticas siendo el doble de distintas, o al revés. **Fija el rango de la leyenda a mano** y úsalo en todas las figuras comparables del informe.',
            en: 'Auto-scaling is post-processing’s most common visual trap. Two design variants compared on different scales can look identical while differing by a factor of two, or the reverse. **Fix the legend range by hand** and use it across every comparable figure in the report.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'optimization-sensitivity',
      minutes: 16,
      title: { es: 'Optimización y análisis de sensibilidad', en: 'Optimisation and sensitivity analysis' },
      summary: {
        es: 'Pasar de «¿aguanta?» a «¿cuál es el mejor diseño?». Diseño de experimentos, superficies de respuesta, sensibilidad y los límites prácticos de la optimización topológica.',
        en: 'Moving from “does it hold?” to “what is the best design?”. Design of experiments, response surfaces, sensitivity, and the practical limits of topology optimisation.',
      },
      objectives: [
        { es: 'Plantear formalmente un problema de optimización de diseño.', en: 'Formally state a design optimisation problem.' },
        { es: 'Calcular e interpretar sensibilidades normalizadas.', en: 'Compute and interpret normalised sensitivities.' },
        { es: 'Elegir un plan de experimentos y construir una superficie de respuesta.', en: 'Choose a design of experiments and build a response surface.' },
        { es: 'Juzgar cuándo la optimización topológica es útil y cuándo es una trampa.', en: 'Judge when topology optimisation helps and when it is a trap.' },
      ],
      keyTerms: ['design-of-experiments', 'response-surface', 'sensitivity-analysis', 'topology-optimization'],
      exercises: ['ex-valid-sensitivity'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo lo anterior responde a «¿este diseño aguanta?». La pregunta de ingeniería real suele ser otra: «¿cuál es el diseño más ligero, o más barato, que aguanta?». Y el ingrediente que lo hace posible es que ya tienes un modelo verificado: **optimizar un modelo no verificado sólo sirve para encontrar, con gran eficiencia, el diseño que mejor explota tus errores.**',
            en: 'Everything so far answers “does this design hold?”. The real engineering question is usually different: “what is the lightest, or cheapest, design that holds?”. And the ingredient that makes it possible is that you already have a verified model: **optimising an unverified model only finds, with great efficiency, the design that best exploits your mistakes.**',
          },
        },
        {
          kind: 'math',
          id: 'valid-optimization-problem',
          name: { es: 'Planteamiento de un problema de optimización', en: 'Statement of an optimisation problem' },
          tex: '\\min_{\\vec{x}} \\; f(\\vec{x}) \\quad \\text{sujeto a} \\quad g_j(\\vec{x}) \\le 0, \\;\\; h_k(\\vec{x}) = 0, \\;\\; \\vec{x}^{L} \\le \\vec{x} \\le \\vec{x}^{U}',
          tags: ['optimization', 'design'],
          caption: {
            es: 'Tres ingredientes y ni uno más: **variables de diseño** (lo que puedes cambiar), **objetivo** (lo que minimizas) y **restricciones** (lo que no puedes violar). Si no sabes escribir los tres, todavía no tienes un problema de optimización: tienes una aspiración.',
            en: 'Three ingredients and no more: **design variables** (what you may change), an **objective** (what you minimise), and **constraints** (what you may not violate). If you cannot write all three, you do not yet have an optimisation problem: you have an aspiration.',
          },
          vars: [
            { sym: '\\vec{x}', desc: { es: 'Vector de variables de diseño (espesores, radios, ángulos)', en: 'Vector of design variables (thicknesses, radii, angles)' }, unit: '-' },
            { sym: 'f', desc: { es: 'Función objetivo: masa, costo, flecha, pérdida de carga', en: 'Objective function: mass, cost, deflection, pressure drop' }, unit: '-' },
            { sym: 'g_j', desc: { es: 'Restricciones de desigualdad (esfuerzo admisible, frecuencia mínima)', en: 'Inequality constraints (allowable stress, minimum frequency)' }, unit: '-' },
            { sym: '\\vec{x}^{L},\\ \\vec{x}^{U}', desc: { es: 'Límites inferior y superior de cada variable', en: 'Lower and upper bounds on each variable' }, unit: '-' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'optimization-loop',
          caption: {
            es: 'El lazo completo. El optimizador no trabaja sobre el modelo de elementos finitos sino sobre un **metamodelo** barato construido a partir de un puñado de corridas; por eso el óptimo que encuentra hay que verificarlo siempre con una simulación real.',
            en: 'The complete loop. The optimiser does not work on the finite element model but on a cheap **metamodel** built from a handful of runs; that is why the optimum it finds must always be verified with a real simulation.',
          },
        },

        { kind: 'h', text: { es: 'Empieza por la sensibilidad, no por la optimización', en: 'Start with sensitivity, not with optimisation' } },
        {
          kind: 'p',
          text: {
            es: 'Antes de lanzar 500 corridas conviene saber **qué variables mueven el resultado**. La sensibilidad normalizada responde a eso en una sola cifra adimensional, comparable entre parámetros de naturaleza distinta:',
            en: 'Before launching 500 runs it pays to know **which variables move the answer**. The normalised sensitivity answers that in a single dimensionless figure, comparable across parameters of quite different nature:',
          },
        },
        {
          kind: 'math',
          id: 'valid-normalized-sensitivity',
          name: { es: 'Sensibilidad normalizada', en: 'Normalised sensitivity' },
          tex: 'S_i = \\frac{\\partial f / f}{\\partial x_i / x_i} = \\frac{x_i}{f}\\,\\pd{f}{x_i} \\;\\approx\\; \\frac{\\Delta f / f}{\\Delta x_i / x_i}',
          tags: ['sensitivity', 'optimization', 'uncertainty'],
          caption: {
            es: '«Si $x_i$ cambia un 1 %, $f$ cambia un $S_i$ %». $|S_i| > 1$ significa amplificación; $|S_i| \\approx 0$ significa que ese parámetro es irrelevante y que gastar dinero en medirlo mejor es tirarlo.',
            en: '“If $x_i$ changes by 1 %, $f$ changes by $S_i$ %”. $|S_i| > 1$ means amplification; $|S_i| \\approx 0$ means the parameter is irrelevant and that spending money on measuring it better is wasted.',
          },
          vars: [
            { sym: 'S_i', desc: { es: 'Sensibilidad normalizada del resultado al parámetro $x_i$', en: 'Normalised sensitivity of the result to parameter $x_i$' }, unit: '-' },
            { sym: '\\Delta x_i', desc: { es: 'Perturbación aplicada al parámetro (típicamente ±5–10 %)', en: 'Perturbation applied to the parameter (typically ±5–10 %)' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La sensibilidad es también una herramienta de V&V', en: 'Sensitivity is a V&V tool too' },
          text: {
            es: 'El mismo cálculo sirve para dos cosas distintas, y la segunda es la más valiosa. **Para optimizar:** te dice qué variables merece la pena mover. **Para acotar la incertidumbre:** multiplicada por la dispersión de cada entrada, te da directamente los términos de la suma cuadrática de la [sesión anterior](/learn/validation/simulation-reporting). Si el espesor tiene $S = 0.83$ y una tolerancia de ±5 %, tu resultado hereda un ±4 % de ahí solo.',
            en: 'The same calculation does two different jobs, and the second is the more valuable. **For optimisation:** it tells you which variables are worth moving. **For bounding uncertainty:** multiplied by each input’s spread, it gives you the root-sum-square terms of the [previous session](/learn/validation/simulation-reporting) directly. If thickness has $S = 0.83$ and a ±5 % tolerance, your result inherits ±4 % from that alone.',
          },
        },

        { kind: 'h', text: { es: 'Diseño de experimentos', en: 'Design of experiments' } },
        {
          kind: 'p',
          text: {
            es: 'Cada simulación cuesta. El DOE es el arte de elegir **qué** combinaciones correr para extraer la máxima información con el mínimo número de corridas.',
            en: 'Every simulation costs. DOE is the art of choosing **which** combinations to run so as to extract the most information from the fewest runs.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Plan', en: 'Plan' },
            { es: 'Corridas (k variables)', en: 'Runs (k variables)' },
            { es: 'Qué captura', en: 'What it captures' },
            { es: 'Úsalo para', en: 'Use it for' },
          ],
          rows: [
            [
              { es: 'Un factor por vez (OFAT)', en: 'One factor at a time (OFAT)' },
              { es: '$2k + 1$', en: '$2k + 1$' },
              { es: 'Efectos principales. **No capta interacciones**', en: 'Main effects. **Misses interactions**' },
              { es: 'Cribado inicial rápido y sensibilidades', en: 'A quick initial screening and sensitivities' },
            ],
            [
              { es: 'Factorial completo $2^k$', en: 'Full factorial $2^k$' },
              { es: '$2^{k}$', en: '$2^{k}$' },
              { es: 'Efectos principales **e** interacciones', en: 'Main effects **and** interactions' },
              { es: 'Pocas variables ($k \\le 5$)', en: 'Few variables ($k \\le 5$)' },
            ],
            [
              { es: 'Factorial fraccionado', en: 'Fractional factorial' },
              { es: '$2^{k-q}$', en: '$2^{k-q}$' },
              { es: 'Principales + interacciones de bajo orden', en: 'Main effects + low-order interactions' },
              { es: 'Cribar muchas variables baratas', en: 'Screening many variables cheaply' },
            ],
            [
              { es: 'Hipercubo latino (LHS)', en: 'Latin hypercube (LHS)' },
              { es: 'A elección', en: 'Your choice' },
              { es: 'Cobertura uniforme de todo el espacio', en: 'Uniform coverage of the whole space' },
              { es: 'Construir metamodelos y propagar incertidumbre', en: 'Building metamodels and propagating uncertainty' },
            ],
            [
              { es: 'Central composite (CCD)', en: 'Central composite (CCD)' },
              { es: '$2^{k} + 2k + 1$', en: '$2^{k} + 2k + 1$' },
              { es: 'Curvatura: ajusta un polinomio de segundo orden', en: 'Curvature: fits a second-order polynomial' },
              { es: 'Superficies de respuesta cuadráticas', en: 'Quadratic response surfaces' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          text: {
            es: 'OFAT — mover una variable y dejar fijas las demás — es lo que todo el mundo hace por instinto, y es también la forma más fiable de perderse una interacción. Si el efecto del espesor depende del radio del acuerdo (y casi siempre depende), OFAT no lo verá nunca, por muchas corridas que hagas.',
            en: 'OFAT — move one variable and hold the rest — is what everybody does by instinct, and it is also the most reliable way to miss an interaction. If the effect of thickness depends on the fillet radius (and it nearly always does), OFAT will never see it, however many runs you do.',
          },
        },

        { kind: 'h', text: { es: 'Superficies de respuesta', en: 'Response surfaces' } },
        {
          kind: 'math',
          id: 'valid-response-surface',
          name: { es: 'Superficie de respuesta cuadrática', en: 'Quadratic response surface' },
          tex: '\\hat{f}(\\vec{x}) = \\beta_0 + \\sum_{i} \\beta_i x_i + \\sum_{i} \\beta_{ii} x_i^{2} + \\sum_{i<j} \\beta_{ij} x_i x_j',
          tags: ['optimization', 'metamodel', 'doe'],
          caption: {
            es: 'Un metamodelo ajustado por mínimos cuadrados a los puntos del DOE. Una vez construido, evaluarlo cuesta microsegundos en lugar de horas, y el optimizador puede explorar millones de combinaciones. Los términos $\\beta_{ij}$ son precisamente las interacciones que OFAT no ve.',
            en: 'A metamodel fitted by least squares to the DOE points. Once built, evaluating it costs microseconds instead of hours, and the optimiser can explore millions of combinations. The $\\beta_{ij}$ terms are exactly the interactions OFAT cannot see.',
          },
          vars: [
            { sym: '\\hat{f}', desc: { es: 'Respuesta predicha por el metamodelo', en: 'Response predicted by the metamodel' }, unit: '-' },
            { sym: '\\beta_i', desc: { es: 'Coeficientes del ajuste', en: 'Fit coefficients' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El metamodelo no es el modelo', en: 'The metamodel is not the model' },
          text: {
            es: 'Dos reglas que se violan constantemente. **1. No extrapoles.** Una superficie de respuesta sólo vale dentro del rango de los puntos con que se ajustó; fuera, inventa. **2. Verifica el óptimo.** El punto que devuelve el optimizador es una **predicción del metamodelo**; corre una simulación completa en ese diseño y compara. Si la diferencia pasa de un pequeño porcentaje, añade puntos cerca del óptimo y reajusta. Nunca envíes a fabricación un diseño que sólo ha existido dentro de una superficie de respuesta.',
            en: 'Two rules that get broken constantly. **1. Do not extrapolate.** A response surface is valid only within the range of the points it was fitted on; outside, it invents. **2. Verify the optimum.** The point the optimiser returns is a **metamodel prediction**; run a full simulation at that design and compare. If the gap is more than a few percent, add points near the optimum and refit. Never release to manufacturing a design that has only existed inside a response surface.',
          },
        },

        { kind: 'h', text: { es: 'Optimización de forma y topológica', en: 'Shape and topology optimisation' } },
        {
          kind: 'table',
          head: [
            { es: 'Tipo', en: 'Type' },
            { es: 'Qué varía', en: 'What varies' },
            { es: 'Libertad', en: 'Freedom' },
            { es: 'Madurez industrial', en: 'Industrial maturity' },
          ],
          rows: [
            [
              { es: '**Paramétrica (tamaño)**', en: '**Parametric (sizing)**' },
              { es: 'Espesores, radios, cotas del CAD', en: 'Thicknesses, radii, CAD dimensions' },
              { es: 'Baja', en: 'Low' },
              { es: 'Alta: el resultado es CAD fabricable desde el primer día', en: 'High: the result is manufacturable CAD from day one' },
            ],
            [
              { es: '**De forma**', en: '**Shape**' },
              { es: 'Posición de los contornos; la topología no cambia', en: 'Boundary positions; topology unchanged' },
              { es: 'Media', en: 'Medium' },
              { es: 'Alta: excelente para reducir concentraciones en acuerdos', en: 'High: excellent for reducing fillet concentrations' },
            ],
            [
              { es: '**Topológica**', en: '**Topology**' },
              { es: 'Distribución de material: dónde hay y dónde no', en: 'Material distribution: where there is material and where there is not' },
              { es: 'Máxima', en: 'Maximum' },
              { es: 'Media: da inspiración, no un plano', en: 'Medium: gives inspiration, not a drawing' },
            ],
          ],
        },
        {
          kind: 'math',
          id: 'valid-simp',
          name: { es: 'Interpolación SIMP en optimización topológica', en: 'SIMP interpolation in topology optimisation' },
          tex: 'E(\\rho_e) = E_{\\min} + \\rho_e^{\\,q}\\,(E_0 - E_{\\min}), \\qquad \\rho_e \\in [0,1], \\quad q \\approx 3',
          tags: ['optimization', 'topology'],
          caption: {
            es: 'Cada elemento recibe una densidad continua entre 0 y 1 — eso hace el problema derivable. El exponente $q \\approx 3$ **penaliza** las densidades intermedias (son muy caras en masa para la rigidez que aportan), empujando la solución hacia un reparto binario de lleno o vacío.',
            en: 'Each element gets a continuous density between 0 and 1 — that is what makes the problem differentiable. The exponent $q \\approx 3$ **penalises** intermediate densities (they are very expensive in mass for the stiffness they give), pushing the solution towards a binary solid-or-void layout.',
          },
          vars: [
            { sym: '\\rho_e', desc: { es: 'Pseudo-densidad del elemento (la variable de diseño)', en: 'Element pseudo-density (the design variable)' }, unit: '-' },
            { sym: 'E_0', desc: { es: 'Módulo del material sólido', en: 'Modulus of the solid material' }, unit: '\\mathrm{Pa}' },
            { sym: 'q', desc: { es: 'Exponente de penalización', en: 'Penalisation exponent' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Los límites prácticos de la optimización topológica', en: 'The practical limits of topology optimisation' },
          text: {
            es: '**La forma depende de la malla** si no se aplica un filtro de radio mínimo: mallas distintas dan topologías distintas. **El objetivo por defecto es rigidez (*compliance*), no esfuerzo**, así que el resultado es rígido pero puede tener concentraciones feas donde más duele. **Casi nunca es fabricable** tal cual: hay que imponer restricciones de desmoldeo, simetría o espesor mínimo, y aun así el resultado es un punto de partida que un ingeniero vuelve a dibujar en CAD. Y por supuesto, **el diseño final hay que reanalizarlo y verificarlo desde cero**.',
            en: '**The shape is mesh-dependent** unless a minimum-radius filter is applied: different meshes give different topologies. **The default objective is stiffness (compliance), not stress**, so the result is stiff but may carry ugly concentrations exactly where it hurts. **It is almost never manufacturable** as it stands: you must impose draw-direction, symmetry or minimum-thickness constraints, and even then the result is a starting point an engineer redraws in CAD. And of course, **the final design must be re-analysed and verified from scratch**.',
          },
        },

        { kind: 'h', text: { es: 'Y con esto se cierra el curso', en: 'And that closes the course' } },
        {
          kind: 'p',
          text: {
            es: 'Hemos recorrido el camino completo: la física del [continuo](/learn/mechanics), la [formulación](/learn/formulation) que la convierte en matrices, los [elementos](/learn/elements) y la [malla](/learn/meshing) que la discretizan, los análisis — [estático](/learn/statics), [dinámico](/learn/dynamics), [no lineal](/learn/nonlinear), [pandeo](/learn/buckling), [térmico](/learn/thermal), [fatiga](/learn/fatigue), [fluidos](/learn/fluid) — y finalmente la disciplina que decide si algo de todo eso es creíble.',
            en: 'We have walked the whole road: the physics of the [continuum](/learn/mechanics), the [formulation](/learn/formulation) that turns it into matrices, the [elements](/learn/elements) and the [mesh](/learn/meshing) that discretise it, the analyses — [static](/learn/statics), [dynamic](/learn/dynamics), [nonlinear](/learn/nonlinear), [buckling](/learn/buckling), [thermal](/learn/thermal), [fatigue](/learn/fatigue), [fluids](/learn/fluid) — and finally the discipline that decides whether any of it is believable.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Lo único que hay que llevarse', en: 'The one thing to take away' },
          text: {
            es: 'El solver siempre devuelve colores. Lo que distingue a un ingeniero de simulación de un operador de software no es saber mallar, ni conocer el modelo de turbulencia de moda: es ser capaz de decir, con números, **cuánto se puede confiar en el resultado y por qué**. Esa frase es el producto de tu trabajo. Todo lo demás es el proceso para poder escribirla.',
            en: 'The solver always returns colours. What separates a simulation engineer from a software operator is not knowing how to mesh, nor knowing this year’s turbulence model: it is being able to say, with numbers, **how much the result can be trusted and why**. That sentence is the product of your work. Everything else is the process that lets you write it.',
          },
        },
      ],
    },
  ],
}
