import type { Module } from '../types'

export const buckling: Module = {
  id: 'buckling',
  track: 'reference',
  number: 9,
  icon: 'buckling',
  title: { es: 'Pandeo y estabilidad', en: 'Buckling and stability' },
  summary: {
    es: 'Hay piezas que fallan sin que el material llegue a fluir: se vuelven inestables. Veremos la carga crítica de Euler, el problema de valores propios que resuelve el software y por qué ese resultado casi siempre miente a favor del optimista.',
    en: 'Some parts fail without the material ever yielding: they go unstable. We cover Euler’s critical load, the eigenvalue problem the software solves, and why that result almost always lies in the optimist’s favour.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'linear-buckling',
      minutes: 18,
      title: {
        es: 'Pandeo lineal: análisis de valores propios',
        en: 'Linear buckling: eigenvalue analysis',
      },
      summary: {
        es: 'De la carga crítica de Euler al problema $([K]+\\lambda[K_\\sigma])\\{\\phi\\}=0$ que resuelve tu solver. Qué es la matriz de rigidez geométrica y qué significa realmente el valor propio.',
        en: 'From Euler’s critical load to the $([K]+\\lambda[K_\\sigma])\\{\\phi\\}=0$ problem your solver actually solves. What the geometric stiffness matrix is, and what the eigenvalue really means.',
      },
      objectives: [
        {
          es: 'Distinguir fallo por resistencia de fallo por inestabilidad.',
          en: 'Tell a strength failure apart from a stability failure.',
        },
        {
          es: 'Calcular la carga crítica de Euler con el factor de longitud efectiva correcto.',
          en: 'Compute Euler’s critical load with the correct effective length factor.',
        },
        {
          es: 'Usar la esbeltez para saber si la teoría de Euler es aplicable.',
          en: 'Use slenderness to decide whether Euler theory applies at all.',
        },
        {
          es: 'Explicar el problema de valores propios de pandeo y el papel de $[K_\\sigma]$.',
          en: 'Explain the buckling eigenvalue problem and the role of $[K_\\sigma]$.',
        },
      ],
      keyTerms: [
        'buckling',
        'critical-load',
        'effective-length-factor',
        'slenderness-ratio',
        'geometric-stiffness-matrix',
        'eigenvalue-buckling',
      ],
      exercises: ['ex-buck-euler-column', 'ex-buck-end-conditions'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Hasta aquí todo fallo ha sido un fallo de **resistencia**: el esfuerzo supera lo que el material aguanta. El pandeo es otra cosa. Una regla metálica de 300 mm aguanta un esfuerzo de fluencia de 250 MPa, pero si la empujas por los extremos se dobla con unos pocos newtons — a un esfuerzo de quizá 2 MPa. El material no tuvo nada que ver. La pieza simplemente dejó de ser **estable**.',
            en: 'Everything that has failed so far failed by **strength**: the stress exceeded what the material could carry. Buckling is something else. A 300 mm steel rule has a yield strength of 250 MPa, but push it end to end and it bows under a few newtons — at a stress of maybe 2 MPa. The material had nothing to do with it. The part simply stopped being **stable**.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Dos formas distintas de fallar', en: 'Two different ways to fail' },
          text: {
            es: '**Resistencia:** la pregunta es *¿cuánto esfuerzo hay?* Se responde con $\\sigma$ frente a $\\sigma_y$. **Estabilidad:** la pregunta es *¿existe otra configuración deformada que requiera la misma carga o menos?* Se responde con una carga crítica, no con un esfuerzo. Un análisis estático lineal convencional **no detecta el pandeo**: resolverá $[K]\\{u\\}=\\{F\\}$ tan contento y te devolverá esfuerzos pequeñísimos para una columna que en la realidad ya se dobló.',
            en: '**Strength:** the question is *how much stress is there?* Answered by $\\sigma$ against $\\sigma_y$. **Stability:** the question is *does another deformed configuration exist that needs the same load or less?* Answered by a critical load, not by a stress. A conventional linear static analysis **cannot see buckling**: it will happily solve $[K]\\{u\\}=\\{F\\}$ and hand you tiny stresses for a column that in reality has already folded.',
          },
        },

        { kind: 'h', text: { es: 'La carga crítica de Euler', en: 'Euler’s critical load' } },
        {
          kind: 'p',
          text: {
            es: 'Leonhard Euler resolvió el caso de la columna recta en 1744. Planteó el equilibrio de una barra **ya deformada** — ése es el truco: si escribes el equilibrio en la configuración sin deformar, el pandeo desaparece de las ecuaciones — y encontró que existe una carga para la cual la forma curvada también es una posición de equilibrio.',
            en: 'Leonhard Euler solved the straight-column case in 1744. He wrote equilibrium for the **already deformed** bar — that is the whole trick: write equilibrium in the undeformed configuration and buckling vanishes from the equations — and found that there is a load at which the bowed shape is also an equilibrium position.',
          },
        },
        {
          kind: 'math',
          id: 'buck-euler-critical',
          name: { es: 'Carga crítica de Euler', en: 'Euler critical load' },
          tex: 'P_{cr} = \\frac{\\pi^2 E I}{(K L)^2}',
          tags: ['buckling', 'stability', 'column', 'analytical'],
          caption: {
            es: 'Fíjate en lo que **no** aparece: la resistencia del material. Cambiar de acero S275 a S460 no aumenta la carga de pandeo ni un newton, porque $E$ es prácticamente el mismo en ambos.',
            en: 'Notice what is **missing**: material strength. Swapping S275 steel for S460 does not raise the buckling load by a single newton, because $E$ is practically identical in both.',
          },
          vars: [
            { sym: 'P_{cr}', desc: { es: 'Carga axial crítica de pandeo', en: 'Critical axial buckling load' }, unit: '\\mathrm{N}' },
            { sym: 'E', desc: { es: 'Módulo de elasticidad', en: 'Modulus of elasticity' }, unit: '\\mathrm{Pa}' },
            {
              sym: 'I',
              desc: {
                es: 'Segundo momento de área **mínimo** de la sección — la columna pandea por su eje débil',
                en: '**Minimum** second moment of area of the section — a column buckles about its weak axis',
              },
              unit: '\\mathrm{m^4}',
            },
            { sym: 'L', desc: { es: 'Longitud real de la columna', en: 'Actual column length' }, unit: '\\mathrm{m}' },
            {
              sym: 'K',
              desc: {
                es: 'Factor de longitud efectiva, según las condiciones de extremo',
                en: 'Effective length factor, set by the end conditions',
              },
              unit: '-',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El factor $K$ convierte cualquier columna en una columna biarticulada equivalente de longitud $KL$. Es el único sitio donde entran las condiciones de apoyo, y es donde se cometen la mitad de los errores de cálculo de pandeo.',
            en: 'The factor $K$ converts any column into an equivalent pin-ended column of length $KL$. It is the only place the support conditions enter, and it is where half of all buckling calculation errors happen.',
          },
        },
        {
          kind: 'figure',
          diagram: 'buckling-modes',
          caption: {
            es: 'Las cuatro condiciones de extremo clásicas con su factor $K$, y los tres primeros modos de una columna biarticulada. La longitud efectiva $KL$ es, literalmente, la distancia entre puntos de inflexión de la deformada.',
            en: 'The four classical end conditions with their $K$ factor, and the first three modes of a pin-ended column. The effective length $KL$ is, literally, the distance between inflection points of the buckled shape.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Condiciones de extremo', en: 'End conditions' },
            { es: '$K$ teórico', en: 'Theoretical $K$' },
            { es: '$K$ recomendado', en: 'Recommended $K$' },
            { es: 'Efecto sobre $P_{cr}$', en: 'Effect on $P_{cr}$' },
          ],
          rows: [
            [
              { es: 'Biarticulada (pin–pin)', en: 'Pinned–pinned' },
              { es: '1.0', en: '1.0' },
              { es: '1.0', en: '1.0' },
              { es: 'Referencia', en: 'Baseline' },
            ],
            [
              { es: 'Biempotrada (fijo–fijo)', en: 'Fixed–fixed' },
              { es: '0.5', en: '0.5' },
              { es: '0.65', en: '0.65' },
              { es: '$\\times 4$ teórico, $\\times 2.4$ real', en: '$\\times 4$ theoretical, $\\times 2.4$ in practice' },
            ],
            [
              { es: 'Empotrada–articulada', en: 'Fixed–pinned' },
              { es: '0.699', en: '0.699' },
              { es: '0.80', en: '0.80' },
              { es: '$\\times 2.05$', en: '$\\times 2.05$' },
            ],
            [
              { es: 'Empotrada–libre (en voladizo)', en: 'Fixed–free (cantilever)' },
              { es: '2.0', en: '2.0' },
              { es: '2.10', en: '2.10' },
              { es: '$\\times 0.25$ — el peor caso', en: '$\\times 0.25$ — the worst case' },
            ],
            [
              { es: 'Biempotrada con traslación libre', en: 'Fixed–fixed, sway permitted' },
              { es: '1.0', en: '1.0' },
              { es: '1.2', en: '1.2' },
              { es: 'Igual que biarticulada: la traslación lateral lo arruina', en: 'Same as pinned: lateral sway ruins it' },
            ],
          ],
          caption: {
            es: 'Los valores recomendados son los del AISC y reconocen que ningún empotramiento real es perfecto. Úsalos en diseño; usa los teóricos solo para verificar un modelo de MEF con apoyos idealizados.',
            en: 'The recommended values are AISC’s and acknowledge that no real fixity is perfect. Use them for design; use the theoretical ones only to verify an FE model with idealised supports.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El factor 16 entre el mejor y el peor caso', en: 'A factor of 16 between best and worst' },
          text: {
            es: 'Entre $K=0.5$ y $K=2.0$ hay un factor de **16** en carga crítica, con la misma columna y el mismo material. Ninguna otra decisión de modelado tiene tanto peso. Y la fila más peligrosa de la tabla es la última: dos empotramientos perfectos que *pueden desplazarse lateralmente uno respecto del otro* no valen más que dos articulaciones. Si tu pórtico no está arriostrado, no uses $K=0.5$.',
            en: 'Between $K=0.5$ and $K=2.0$ sits a factor of **16** in critical load, for the same column in the same material. No other modelling decision carries that much weight. And the most dangerous row in the table is the last one: two perfect fixed ends that *can translate laterally relative to each other* are worth no more than two pins. If your frame is unbraced, do not use $K=0.5$.',
          },
        },

        { kind: 'h', text: { es: 'Esbeltez: hasta dónde vale Euler', en: 'Slenderness: how far Euler is valid' } },
        {
          kind: 'p',
          text: {
            es: 'Euler supone material elástico lineal hasta el momento del pandeo. Eso solo es cierto si el esfuerzo crítico cae por debajo del límite elástico. Para saberlo se usa la **esbeltez**, que condensa geometría y apoyos en un solo número adimensional:',
            en: 'Euler assumes linear elastic material right up to the moment of buckling. That is only true if the critical stress falls below yield. To know whether it does, we use **slenderness**, which condenses geometry and supports into a single dimensionless number:',
          },
        },
        {
          kind: 'math',
          id: 'buck-slenderness-ratio',
          name: { es: 'Relación de esbeltez', en: 'Slenderness ratio' },
          tex: '\\lambda_s = \\frac{KL}{r}, \\qquad r = \\sqrt{\\frac{I_{\\min}}{A}}',
          tags: ['buckling', 'stability', 'column'],
          caption: {
            es: '$r$ es el **radio de giro**: la distancia a la que habría que concentrar toda el área para tener la misma inercia. Una sección tubular tiene $r$ grande con poca área; por eso los tubos son tan eficientes a compresión.',
            en: '$r$ is the **radius of gyration**: the distance at which the whole area would have to sit to give the same inertia. A tube has a large $r$ for little area; that is why tubes are so efficient in compression.',
          },
          vars: [
            { sym: '\\lambda_s', desc: { es: 'Relación de esbeltez', en: 'Slenderness ratio' }, unit: '-' },
            { sym: 'r', desc: { es: 'Radio de giro mínimo de la sección', en: 'Minimum radius of gyration of the section' }, unit: '\\mathrm{m}' },
            { sym: 'A', desc: { es: 'Área de la sección transversal', en: 'Cross-sectional area' }, unit: '\\mathrm{m^2}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Dividiendo la carga de Euler por el área se obtiene el esfuerzo crítico, que resulta depender **solo** de $E$ y de la esbeltez:',
            en: 'Dividing Euler’s load by the area gives the critical stress, which turns out to depend **only** on $E$ and on slenderness:',
          },
        },
        {
          kind: 'math',
          id: 'buck-critical-stress',
          name: { es: 'Esfuerzo crítico de Euler', en: 'Euler critical stress' },
          tex: '\\sigma_{cr} = \\frac{P_{cr}}{A} = \\frac{\\pi^2 E}{\\lambda_s^{\\,2}}',
          tags: ['buckling', 'stability', 'column'],
          caption: {
            es: 'Una hipérbola: el esfuerzo crítico se desploma con el cuadrado de la esbeltez. Para $\\lambda_s \\to 0$ predice esfuerzos infinitos, lo cual es obviamente falso — ahí es donde la teoría se rompe.',
            en: 'A hyperbola: critical stress collapses with the square of slenderness. As $\\lambda_s \\to 0$ it predicts infinite stress, which is plainly false — that is where the theory breaks.',
          },
          vars: [
            { sym: '\\sigma_{cr}', desc: { es: 'Esfuerzo axial crítico', en: 'Critical axial stress' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El límite se fija convencionalmente donde el esfuerzo crítico alcanza la mitad del límite elástico — a partir de ahí las tensiones residuales de laminado y la plastificación parcial de la sección dominan, y Euler sobreestima. Esa frontera es la **esbeltez de transición**:',
            en: 'The limit is conventionally set where the critical stress reaches half the yield strength — beyond that, rolling residual stresses and partial yielding of the section dominate and Euler overpredicts. That boundary is the **transition slenderness**:',
          },
        },
        {
          kind: 'math',
          id: 'buck-transition-slenderness',
          name: { es: 'Esbeltez de transición y parábola de Johnson', en: 'Transition slenderness and the Johnson parabola' },
          tex: '\\lambda_t = \\pi\\sqrt{\\frac{2E}{\\sigma_y}} \\qquad\\Longrightarrow\\qquad \\sigma_{cr} = \\sigma_y\\left[1 - \\frac{\\sigma_y\\,\\lambda_s^{\\,2}}{4\\pi^2 E}\\right] \\quad (\\lambda_s < \\lambda_t)',
          tags: ['buckling', 'stability', 'column', 'inelastic'],
          caption: {
            es: 'Para columnas cortas ($\\lambda_s < \\lambda_t$) se usa la parábola de J. B. Johnson, que empalma con continuidad la hipérbola de Euler y el fallo por fluencia. Para acero con $\\sigma_y = 250$ MPa, $\\lambda_t \\approx 126$.',
            en: 'For short columns ($\\lambda_s < \\lambda_t$) we use the J. B. Johnson parabola, which joins Euler’s hyperbola to plain yielding with continuity. For steel at $\\sigma_y = 250$ MPa, $\\lambda_t \\approx 126$.',
          },
          vars: [
            { sym: '\\lambda_t', desc: { es: 'Esbeltez de transición', en: 'Transition slenderness' }, unit: '-' },
            { sym: '\\sigma_y', desc: { es: 'Límite elástico del material', en: 'Material yield strength' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Regla de bolsillo', en: 'Pocket rule' },
          text: {
            es: 'Acero estructural común: por encima de $\\lambda_s \\approx 120$ el fallo es puro pandeo elástico y Euler vale. Por debajo de $\\lambda_s \\approx 40$ el fallo es prácticamente aplastamiento y basta comprobar $\\sigma_y$. Entre medias está la zona incómoda donde hay que usar Johnson o la curva de la norma que te aplique.',
            en: 'Common structural steel: above $\\lambda_s \\approx 120$ the failure is pure elastic buckling and Euler holds. Below $\\lambda_s \\approx 40$ the failure is essentially crushing and a $\\sigma_y$ check suffices. In between lies the awkward zone where you need Johnson or whichever code curve applies to you.',
          },
        },

        { kind: 'h', text: { es: 'Cómo lo plantea el método de elementos finitos', en: 'How the finite element method poses it' } },
        {
          kind: 'p',
          text: {
            es: 'Euler resolvió una columna. Tu pieza no es una columna: es una placa con nervios, un recipiente, un bastidor soldado. El MEF generaliza la idea de una forma muy elegante. La clave es que la rigidez de una estructura cargada **no** es solo $[K]$: un estado de esfuerzos de compresión reduce la rigidez transversal, y uno de tracción la aumenta. Es el mismo fenómeno por el que una cuerda de guitarra sube de tono cuando la tensas.',
            en: 'Euler solved a column. Your part is not a column: it is a ribbed plate, a vessel, a welded frame. FEM generalises the idea rather elegantly. The key is that the stiffness of a loaded structure is **not** just $[K]$: a compressive stress state reduces transverse stiffness, and a tensile one increases it. It is the same phenomenon that raises a guitar string’s pitch when you tighten it.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Esa aportación se recoge en la **matriz de rigidez geométrica** $[K_\\sigma]$, también llamada matriz de esfuerzos iniciales o *stress stiffness matrix*. A diferencia de $[K]$, no depende del material: depende del **estado de esfuerzos** que ya hay en la estructura.',
            en: 'That contribution is collected in the **geometric stiffness matrix** $[K_\\sigma]$, also called the initial-stress or stress stiffness matrix. Unlike $[K]$, it does not depend on the material: it depends on the **stress state** already present in the structure.',
          },
        },
        {
          kind: 'math',
          id: 'buck-geometric-stiffness',
          name: { es: 'Matriz de rigidez geométrica', en: 'Geometric stiffness matrix' },
          tex: '[K_\\sigma] = \\int_{\\Omega} [G]\\T\\,[\\boldsymbol{\\sigma}_0]\\,[G]\\ \\dd\\Omega',
          tags: ['buckling', 'stability', 'fem', 'stiffness'],
          caption: {
            es: 'Construida a partir de los **gradientes** de las funciones de forma $[G]$ y del estado de esfuerzos $[\\boldsymbol{\\sigma}_0]$ obtenido en un análisis estático previo. Si $[\\boldsymbol{\\sigma}_0]$ es de compresión, $[K_\\sigma]$ resta rigidez.',
            en: 'Built from the shape-function **gradients** $[G]$ and the stress state $[\\boldsymbol{\\sigma}_0]$ obtained in a preceding static analysis. If $[\\boldsymbol{\\sigma}_0]$ is compressive, $[K_\\sigma]$ subtracts stiffness.',
          },
          vars: [
            { sym: '[K_\\sigma]', desc: { es: 'Matriz de rigidez geométrica o de esfuerzos', en: 'Geometric (stress) stiffness matrix' }, unit: '\\mathrm{N/m}' },
            { sym: '[G]', desc: { es: 'Matriz de gradientes de las funciones de forma', en: 'Matrix of shape-function gradients' }, unit: '\\mathrm{m^{-1}}' },
            { sym: '[\\boldsymbol{\\sigma}_0]', desc: { es: 'Estado de esfuerzos bajo la carga de referencia', en: 'Stress state under the reference load' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La estructura se vuelve inestable cuando la rigidez total se anula en alguna dirección, es decir cuando existe un vector $\\{\\phi\\}$ no nulo que no necesita fuerza alguna para producirse:',
            en: 'The structure goes unstable when the total stiffness vanishes in some direction — that is, when a non-zero vector $\\{\\phi\\}$ exists that requires no force at all to occur:',
          },
        },
        {
          kind: 'math',
          id: 'buck-eigenvalue-problem',
          name: { es: 'Problema de valores propios de pandeo', en: 'Buckling eigenvalue problem' },
          tex: '\\big([K] + \\lambda_i\\,[K_\\sigma]\\big)\\,\\{\\phi_i\\} = \\{0\\}',
          tags: ['buckling', 'stability', 'fem', 'eigenvalue'],
          caption: {
            es: 'Formalmente idéntico al problema modal del [Módulo 7](/learn/dynamics) — mismo tipo de solver, significado distinto. Allí el valor propio daba una frecuencia; aquí da un **multiplicador de carga**.',
            en: 'Formally identical to the modal problem in [Module 7](/learn/dynamics) — same solver family, different meaning. There the eigenvalue gave a frequency; here it gives a **load multiplier**.',
          },
          vars: [
            { sym: '[K]', desc: { es: 'Matriz de rigidez elástica convencional', en: 'Conventional elastic stiffness matrix' }, unit: '\\mathrm{N/m}' },
            {
              sym: '\\lambda_i',
              desc: {
                es: 'Valor propio: factor por el que hay que multiplicar la carga de referencia para alcanzar la inestabilidad',
                en: 'Eigenvalue: the factor by which the reference load must be multiplied to reach instability',
              },
              unit: '-',
            },
            {
              sym: '\\{\\phi_i\\}',
              desc: {
                es: 'Vector propio: la **forma** de pandeo, sin amplitud física',
                en: 'Eigenvector: the buckling **shape**, with no physical amplitude',
              },
              unit: '-',
            },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Resolver el estático de referencia', en: 'Solve the reference static problem' },
              text: {
                es: 'Se aplica una carga cualquiera $\\{F_{\\mathrm{ref}}\\}$ — típicamente la carga real de servicio, o simplemente 1 N — y se resuelve $[K]\\{u\\}=\\{F_{\\mathrm{ref}}\\}$ para obtener el campo de esfuerzos $\\boldsymbol{\\sigma}_0$.',
                en: 'Any load $\\{F_{\\mathrm{ref}}\\}$ is applied — typically the real service load, or simply 1 N — and $[K]\\{u\\}=\\{F_{\\mathrm{ref}}\\}$ is solved to obtain the stress field $\\boldsymbol{\\sigma}_0$.',
              },
              tex: '[K]\\{u\\} = \\{F_{\\mathrm{ref}}\\} \\ \\longrightarrow\\ \\boldsymbol{\\sigma}_0',
            },
            {
              title: { es: 'Ensamblar $[K_\\sigma]$', en: 'Assemble $[K_\\sigma]$' },
              text: {
                es: 'Con $\\boldsymbol{\\sigma}_0$ conocido, cada elemento aporta su matriz geométrica y se ensamblan igual que las de rigidez. Esta matriz es **proporcional a la carga**: si duplicas $\\{F_{\\mathrm{ref}}\\}$, $[K_\\sigma]$ se duplica. De ahí que el factor $\\lambda$ pueda sacarse fuera.',
                en: 'With $\\boldsymbol{\\sigma}_0$ known, each element contributes its geometric matrix and they assemble exactly like the stiffness ones. This matrix is **proportional to the load**: double $\\{F_{\\mathrm{ref}}\\}$ and $[K_\\sigma]$ doubles. That is precisely why $\\lambda$ can be factored out.',
              },
            },
            {
              title: { es: 'Extraer los valores propios', en: 'Extract the eigenvalues' },
              text: {
                es: 'Un algoritmo de subespacio o de Lanczos busca los $n$ valores propios de menor módulo. El menor, $\\lambda_1$, es el que importa: es el primer punto de bifurcación que encuentra la estructura al ir subiendo la carga.',
                en: 'A subspace or Lanczos algorithm hunts for the $n$ eigenvalues of smallest magnitude. The smallest, $\\lambda_1$, is the one that matters: it is the first bifurcation point the structure meets as the load is raised.',
              },
              tex: '\\det\\big([K] + \\lambda[K_\\sigma]\\big) = 0',
            },
            {
              title: { es: 'Interpretar', en: 'Interpret' },
              text: {
                es: 'La carga crítica se recupera multiplicando: $\\{F_{cr}\\} = \\lambda_1\\{F_{\\mathrm{ref}}\\}$. El vector $\\{\\phi_1\\}$ te dice **dónde** y **cómo** se va a doblar, que muchas veces es la información más útil de todo el análisis.',
                en: 'The critical load is recovered by multiplying: $\\{F_{cr}\\} = \\lambda_1\\{F_{\\mathrm{ref}}\\}$. The vector $\\{\\phi_1\\}$ tells you **where** and **how** it will fold, which is often the most useful information in the whole analysis.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'La amplitud del modo no significa nada', en: 'The mode amplitude means nothing' },
          text: {
            es: 'Igual que en el análisis modal, el vector propio está normalizado arbitrariamente. Si el post-proceso te muestra «desplazamiento máximo 1.0» en el modo de pandeo, **no son milímetros**. Es una forma, no una deformada. Leer esos números como desplazamientos reales es el error más frecuente de quien viene del estático lineal.',
            en: 'Exactly as in modal analysis, the eigenvector is arbitrarily normalised. If the post-processor shows “max displacement 1.0” on the buckling mode, **those are not millimetres**. It is a shape, not a deflection. Reading those numbers as real displacements is the single most common slip for someone coming from linear statics.',
          },
        },

        { kind: 'h', text: { es: 'Por qué el pandeo lineal siempre miente a tu favor', en: 'Why linear buckling always lies in your favour' } },
        {
          kind: 'p',
          text: {
            es: 'Este es el punto más importante de todo el módulo, así que no lo suavizo: **el análisis de pandeo lineal es siempre no conservador.** Su resultado es un límite superior teórico que ninguna estructura real alcanza. Las razones son tres, y las tres van en la misma dirección:',
            en: 'This is the most important point in the whole module, so I will not soften it: **linear buckling analysis is always non-conservative.** Its result is a theoretical upper bound that no real structure attains. There are three reasons, and all three push the same way:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Supone geometría perfecta.** La formulación parte de una columna perfectamente recta y una chapa perfectamente plana. Ninguna pieza fabricada lo es, y veremos en la siguiente sesión que una desviación del 1 % del espesor puede costar la mitad de la capacidad.',
              en: '**It assumes perfect geometry.** The formulation starts from a perfectly straight column and a perfectly flat plate. No manufactured part is either, and we will see next session that a 1 %-of-thickness deviation can cost half the capacity.',
            },
            {
              es: '**Supone material elástico sin límite.** Si $\\lambda_1 \\sigma_{\\mathrm{ref}}$ supera el límite elástico, el resultado es doblemente inválido: la pieza habrá plastificado antes, y al plastificar pierde rigidez, con lo que pandea aún antes.',
              en: '**It assumes unlimited elastic material.** If $\\lambda_1 \\sigma_{\\mathrm{ref}}$ exceeds yield, the result is doubly invalid: the part will have yielded first, and yielding costs stiffness, so it buckles even sooner.',
            },
            {
              es: '**Supone que $[K_\\sigma]$ no cambia.** Se calcula con los esfuerzos de la carga de referencia y se extrapola linealmente. En una estructura que se deforma apreciablemente antes de pandear, la redistribución de esfuerzos invalida esa extrapolación.',
              en: '**It assumes $[K_\\sigma]$ does not change.** It is computed from the reference-load stresses and extrapolated linearly. In a structure that deflects appreciably before buckling, stress redistribution destroys that extrapolation.',
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Tipo de estructura', en: 'Structure type' },
            { es: '$P_{\\mathrm{real}} / P_{cr}^{\\mathrm{lineal}}$', en: '$P_{\\mathrm{real}} / P_{cr}^{\\mathrm{linear}}$' },
            { es: 'Comentario', en: 'Comment' },
          ],
          rows: [
            [
              { es: 'Columna esbelta recta', en: 'Slender straight column' },
              { es: '0.85 – 1.0', en: '0.85 – 1.0' },
              { es: 'Poco sensible: el pandeo lineal es una buena estimación', en: 'Barely sensitive: linear buckling is a good estimate' },
            ],
            [
              { es: 'Placa plana comprimida', en: 'Flat plate in compression' },
              { es: '0.7 – 1.0', en: '0.7 – 1.0' },
              { es: 'Tiene reserva post-crítica: no colapsa al alcanzar $P_{cr}$', en: 'Has post-critical reserve: it does not collapse at $P_{cr}$' },
            ],
            [
              { es: 'Cilindro a presión externa', en: 'Cylinder under external pressure' },
              { es: '0.5 – 0.8', en: '0.5 – 0.8' },
              { es: 'Sensible a la ovalización inicial', en: 'Sensitive to initial ovality' },
            ],
            [
              { es: 'Cilindro a compresión axial', en: 'Cylinder in axial compression' },
              { es: '**0.15 – 0.5**', en: '**0.15 – 0.5**' },
              { es: 'El caso patológico: el error puede ser de 6:1', en: 'The pathological case: the error can be 6:1' },
            ],
            [
              { es: 'Casquete esférico a presión', en: 'Spherical cap under pressure' },
              { es: '0.2 – 0.4', en: '0.2 – 0.4' },
              { es: 'Colapso brusco por *snap-through*', en: 'Abrupt snap-through collapse' },
            ],
          ],
          caption: {
            es: 'Rangos experimentales típicos. Para barras no pasa gran cosa; para cáscaras, el pandeo lineal puede ser inservible por sí solo.',
            en: 'Typical experimental ranges. For bars, little harm done; for shells, linear buckling on its own can be useless.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Qué hacer con esto en la práctica', en: 'What to do with this in practice' },
          text: {
            es: 'Usa el pandeo lineal para tres cosas: (1) saber si el pandeo es siquiera un problema — si $\\lambda_1 = 40$, olvídate; (2) identificar la zona y la forma del modo crítico; (3) generar la imperfección geométrica que alimentará el análisis no lineal. Nunca lo uses como **la** verificación de diseño de una cáscara.',
            en: 'Use linear buckling for three things: (1) finding out whether buckling is even an issue — if $\\lambda_1 = 40$, forget it; (2) identifying the zone and shape of the critical mode; (3) generating the geometric imperfection that will feed the nonlinear analysis. Never use it as **the** design check for a shell.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La siguiente sesión se ocupa exactamente de eso: [qué pasa cuando metemos las imperfecciones y la no linealidad en la ecuación](/learn/buckling/nonlinear-buckling).',
            en: 'The next session deals with exactly that: [what happens when we put imperfections and nonlinearity into the equation](/learn/buckling/nonlinear-buckling).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'nonlinear-buckling',
      minutes: 20,
      title: {
        es: 'Pandeo no lineal e imperfecciones',
        en: 'Nonlinear buckling and imperfections',
      },
      summary: {
        es: 'Por qué una columna real nunca bifurca, cómo se siembra una imperfección a partir del primer modo, y qué es el snap-through que hace fracasar el control por carga.',
        en: 'Why a real column never bifurcates, how to seed an imperfection from the first mode, and what the snap-through is that defeats load control.',
      },
      objectives: [
        {
          es: 'Explicar la diferencia entre bifurcación y punto límite.',
          en: 'Explain the difference between a bifurcation and a limit point.',
        },
        {
          es: 'Cuantificar la sensibilidad a imperfecciones de una estructura.',
          en: 'Quantify a structure’s imperfection sensitivity.',
        },
        {
          es: 'Ejecutar el procedimiento estándar de siembra del primer modo.',
          en: 'Carry out the standard first-mode seeding procedure.',
        },
        {
          es: 'Reconocer un snap-through y saber qué solver necesita.',
          en: 'Recognise a snap-through and know which solver it needs.',
        },
      ],
      keyTerms: ['imperfection-sensitivity', 'knockdown-factor', 'post-buckling', 'snap-through', 'buckling-mode-shape'],
      exercises: ['ex-buck-shell-knockdown'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La columna de Euler tiene un comportamiento matemáticamente limpio y físicamente imposible: permanece perfectamente recta mientras $P < P_{cr}$, sin ninguna flecha lateral, y en $P = P_{cr}$ *elige* doblarse. Ese punto donde dos caminos de equilibrio se cruzan se llama **bifurcación**. En el laboratorio no se observa nunca.',
            en: 'The Euler column behaves in a way that is mathematically clean and physically impossible: it stays perfectly straight while $P < P_{cr}$, with no lateral deflection whatsoever, and at $P = P_{cr}$ it *chooses* to bend. That point where two equilibrium paths cross is called a **bifurcation**. It is never observed in the lab.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Lo que se observa es una columna que empieza a flectar desde el primer newton, porque nunca estuvo recta. Si la imperfección inicial tiene la forma del primer modo y amplitud $a_0$, la flecha total crece así:',
            en: 'What is observed is a column that starts bending from the very first newton, because it was never straight. If the initial imperfection has the shape of the first mode with amplitude $a_0$, the total deflection grows like this:',
          },
        },
        {
          kind: 'math',
          id: 'buck-imperfection-amplification',
          name: { es: 'Amplificación de una imperfección inicial', en: 'Amplification of an initial imperfection' },
          tex: 'a = \\frac{a_0}{1 - P/P_{cr}}',
          tags: ['buckling', 'stability', 'imperfection'],
          caption: {
            es: 'La imperfección no se suma a la deformada: **se multiplica**. A $P = 0.5\\,P_{cr}$ la flecha ya vale el doble de la inicial; a $P = 0.9\\,P_{cr}$, diez veces. La carga crítica aparece como una asíntota a la que uno se acerca, no como un salto.',
            en: 'The imperfection is not added to the deflection: it is **multiplied**. At $P = 0.5\\,P_{cr}$ the deflection is already twice the initial one; at $P = 0.9\\,P_{cr}$, ten times. The critical load appears as an asymptote you approach, not as a jump.',
          },
          vars: [
            { sym: 'a_0', desc: { es: 'Amplitud de la imperfección geométrica inicial', en: 'Amplitude of the initial geometric imperfection' }, unit: '\\mathrm{m}' },
            { sym: 'a', desc: { es: 'Flecha lateral total bajo la carga $P$', en: 'Total lateral deflection under load $P$' }, unit: '\\mathrm{m}' },
            { sym: 'P', desc: { es: 'Carga axial aplicada', en: 'Applied axial load' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'buckling-imperfection',
          caption: {
            es: 'Izquierda: la bifurcación ideal frente a las trayectorias reales de columnas con imperfecciones crecientes. Derecha: una estructura con punto límite y *snap-through* — el tramo descendente solo se puede recorrer con longitud de arco.',
            en: 'Left: the ideal bifurcation against the real paths of columns with growing imperfections. Right: a structure with a limit point and snap-through — the descending branch can only be traced with arc-length.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La figura muestra los dos escenarios que te vas a encontrar, y conviene tener clara la diferencia porque exigen solvers distintos:',
            en: 'The figure shows the two scenarios you will meet, and the difference matters because they demand different solvers:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Bifurcación', en: 'Bifurcation' },
            { es: 'Punto límite (*snap-through*)', en: 'Limit point (snap-through)' },
          ],
          rows: [
            [
              { es: 'Antes del punto crítico', en: 'Before the critical point' },
              { es: 'Casi no hay desplazamiento transversal', en: 'Almost no transverse displacement' },
              { es: 'Desplazamiento grande y creciente', en: 'Large and growing displacement' },
            ],
            [
              { es: 'Qué ocurre en el punto', en: 'What happens at the point' },
              { es: 'Aparece un segundo camino de equilibrio', en: 'A second equilibrium path appears' },
              { es: 'La rigidez tangente pasa por cero y se vuelve negativa', en: 'Tangent stiffness passes through zero and goes negative' },
            ],
            [
              { es: 'Ejemplo típico', en: 'Typical example' },
              { es: 'Columna, placa comprimida', en: 'Column, compressed plate' },
              { es: 'Arco rebajado, casquete, tapa de bote', en: 'Shallow arch, dome, oil-can lid' },
            ],
            [
              { es: 'Lo detecta el pandeo lineal', en: 'Linear buckling detects it' },
              { es: 'Sí, razonablemente bien', en: 'Yes, reasonably well' },
              { es: 'No — no hay bifurcación que encontrar', en: 'No — there is no bifurcation to find' },
            ],
            [
              { es: 'Solver necesario', en: 'Solver needed' },
              { es: 'Valores propios, o no lineal con imperfección', en: 'Eigenvalue, or nonlinear with imperfection' },
              { es: '**Longitud de arco** obligatoriamente', en: '**Arc-length**, mandatory' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Sensibilidad a imperfecciones', en: 'Imperfection sensitivity' } },
        {
          kind: 'p',
          text: {
            es: 'No todas las estructuras reaccionan igual a estar mal hechas. Koiter demostró en 1945 que la forma de la rama post-crítica determina la sensibilidad: si la rama sube después del punto crítico, la estructura es **tolerante**; si baja, es **sensible**, y una imperfección pequeñísima arruina la capacidad.',
            en: 'Not every structure reacts the same way to being badly made. Koiter showed in 1945 that the shape of the post-critical branch sets the sensitivity: if the branch rises after the critical point, the structure is **tolerant**; if it falls, it is **sensitive**, and a minute imperfection ruins the capacity.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El caso de libro — y el desastre histórico del asunto — es el cilindro a compresión axial. La teoría clásica da un esfuerzo crítico precioso:',
            en: 'The textbook case — and the historical disaster of the subject — is the cylinder in axial compression. Classical theory gives a beautiful critical stress:',
          },
        },
        {
          kind: 'math',
          id: 'buck-cylinder-classical',
          name: { es: 'Esfuerzo crítico clásico de un cilindro a compresión axial', en: 'Classical critical stress of an axially compressed cylinder' },
          tex: '\\sigma_{cr} = \\frac{E\\,t}{R\\,\\sqrt{3\\,(1-\\nu^2)}} \\approx 0.605\\,\\frac{E\\,t}{R}',
          tags: ['buckling', 'stability', 'shell'],
          caption: {
            es: 'Elegante, exacta dentro de sus hipótesis… y entre dos y seis veces superior a lo que mide el ensayo. Durante treinta años la aeronáutica no supo por qué.',
            en: 'Elegant, exact within its assumptions… and between two and six times higher than what the test measures. Aeronautics did not know why for thirty years.',
          },
          vars: [
            { sym: 't', desc: { es: 'Espesor de la pared', en: 'Wall thickness' }, unit: '\\mathrm{m}' },
            { sym: 'R', desc: { es: 'Radio medio del cilindro', en: 'Mean cylinder radius' }, unit: '\\mathrm{m}' },
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La razón: el cilindro tiene muchísimos modos de pandeo con valores propios casi idénticos (*clustering*), y las imperfecciones los acoplan. La solución práctica de la industria fue un **factor de reducción** empírico, el célebre *knockdown* de la NASA SP-8007:',
            en: 'The reason: a cylinder has a great many buckling modes with nearly identical eigenvalues (mode clustering), and imperfections couple them. The industry’s practical fix was an empirical **reduction factor**, the famous NASA SP-8007 knockdown:',
          },
        },
        {
          kind: 'math',
          id: 'buck-knockdown-factor',
          name: { es: 'Factor de reducción empírico (NASA SP-8007)', en: 'Empirical knockdown factor (NASA SP-8007)' },
          tex: '\\gamma = 1 - 0.901\\left(1 - e^{-\\phi}\\right), \\qquad \\phi = \\frac{1}{16}\\sqrt{\\frac{R}{t}}',
          tags: ['buckling', 'stability', 'shell', 'design'],
          caption: {
            es: 'Para $R/t = 500$, $\\phi = 1.40$ y $\\gamma = 0.32$: el diseño solo puede contar con un **tercio** de la carga que predice la teoría. Un ejemplo brutal de que una fórmula exacta no es una fórmula útil.',
            en: 'For $R/t = 500$, $\\phi = 1.40$ and $\\gamma = 0.32$: the design can only count on a **third** of what theory predicts. A brutal example of an exact formula not being a useful one.',
          },
          vars: [
            { sym: '\\gamma', desc: { es: 'Factor de reducción aplicado a $\\sigma_{cr}$ teórico', en: 'Reduction factor applied to the theoretical $\\sigma_{cr}$' }, unit: '-' },
            { sym: 'R/t', desc: { es: 'Relación radio-espesor de la cáscara', en: 'Shell radius-to-thickness ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La regla que no deberías romper', en: 'The rule you should not break' },
          text: {
            es: 'Si tu geometría es una **cáscara comprimida** — un tanque, un silo, un fuselaje, una lata — un análisis de pandeo lineal **no es una verificación de diseño**. Es un punto de partida. O aplicas un factor de reducción de la norma correspondiente (EN 1993-1-6, NASA SP-8007, ASME), o haces el análisis no lineal con imperfecciones sembradas. No hay tercera opción defendible.',
            en: 'If your geometry is a **compressed shell** — a tank, a silo, a fuselage, a can — a linear buckling analysis **is not a design check**. It is a starting point. Either you apply a code reduction factor (EN 1993-1-6, NASA SP-8007, ASME), or you run the nonlinear analysis with seeded imperfections. There is no defensible third option.',
          },
        },

        { kind: 'h', text: { es: 'Sembrar la imperfección', en: 'Seeding the imperfection' } },
        {
          kind: 'p',
          text: {
            es: 'El procedimiento estándar en la industria consiste en deformar deliberadamente la malla con la forma del modo crítico antes de lanzar el análisis no lineal. Suena a trampa; es exactamente lo contrario. El modo crítico es, por construcción, **la forma de imperfección más dañina posible**: si tu estructura sobrevive a esa, sobrevive a cualquier otra de la misma amplitud.',
            en: 'The industry-standard procedure is to deliberately distort the mesh into the shape of the critical mode before launching the nonlinear analysis. It sounds like cheating; it is exactly the opposite. The critical mode is, by construction, **the most damaging imperfection shape possible**: if your structure survives that one, it survives any other of the same amplitude.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Pandeo lineal de referencia', en: 'Reference linear buckling' },
              text: {
                es: 'Primero se resuelve el problema de valores propios del que hablamos en la [sesión anterior](/learn/buckling/linear-buckling). Pide varios modos, no solo el primero: en cáscaras es normal que los cinco primeros $\\lambda$ difieran en menos del 2 %.',
                en: 'First solve the eigenvalue problem from the [previous session](/learn/buckling/linear-buckling). Ask for several modes, not just the first: in shells it is normal for the first five $\\lambda$ to differ by under 2 %.',
              },
            },
            {
              title: { es: 'Elegir la amplitud', en: 'Choose the amplitude' },
              text: {
                es: 'Es la única decisión realmente delicada y el resultado depende de ella fuertemente. Nunca la inventes: sácala de la tolerancia de fabricación, de la norma de diseño, o de medir una pieza real.',
                en: 'This is the only genuinely delicate decision, and the result depends strongly on it. Never invent it: take it from the manufacturing tolerance, the design code, or measurements of a real part.',
              },
              tex: 'w_0 = \\psi\\,t \\quad\\text{(cáscaras)} \\qquad\\text{o}\\qquad w_0 = \\frac{L}{1000} \\quad\\text{(barras)}',
            },
            {
              title: { es: 'Actualizar la geometría', en: 'Update the geometry' },
              text: {
                es: 'Se suman a las coordenadas nodales los desplazamientos del modo, escalados a la amplitud elegida. La malla resultante es ligeramente torcida; el elemento no cambia, solo sus nodos.',
                en: 'The mode displacements, scaled to the chosen amplitude, are added to the nodal coordinates. The resulting mesh is slightly crooked; the elements do not change, only their nodes.',
              },
              tex: '\\mathbf{x}_{\\mathrm{imp}} = \\mathbf{x}_0 + \\sum_i w_{0,i}\\,\\frac{\\{\\phi_i\\}}{\\lVert\\phi_i\\rVert_\\infty}',
            },
            {
              title: { es: 'Análisis estático no lineal con grandes desplazamientos', en: 'Nonlinear large-displacement static analysis' },
              text: {
                es: 'Con no linealidad geométrica activada (*NLGEOM*), y plasticidad si el material la va a alcanzar. La carga se aplica incrementalmente y se vigila la rigidez tangente.',
                en: 'With geometric nonlinearity switched on (NLGEOM), plus plasticity if the material will reach it. The load is applied incrementally and the tangent stiffness is monitored.',
              },
            },
            {
              title: { es: 'Leer la carga de colapso en la curva', en: 'Read the collapse load off the curve' },
              text: {
                es: 'Aquí no hay valor propio que leer: la respuesta es una curva carga–desplazamiento, y la capacidad es su **máximo**. Ese es el número que se compara con la carga de servicio.',
                en: 'There is no eigenvalue to read here: the answer is a load–displacement curve, and the capacity is its **maximum**. That is the number you compare against the service load.',
              },
            },
          ],
        },
        {
          kind: 'code',
          lang: 'ansys / abaqus',
          code:
            '! Ansys Mechanical APDL — reescala el modo 1 a 2 mm y deforma la malla\n' +
            '/PREP7\n' +
            'UPGEOM, 1.0, 1, 1, buckle_run, rst   ! factor, loadstep, substep, fichero\n' +
            '\n' +
            '* Abaqus — se lee el modo del .fil del paso de pandeo\n' +
            '*IMPERFECTION, FILE=buckle_run, STEP=1\n' +
            '1, 2.0      ** modo 1, amplitud 2.0 mm\n' +
            '2, 0.5      ** modo 2, amplitud 0.5 mm',
          caption: {
            es: 'Las dos sintaxis más habituales. En ambos casos se escala el modo normalizado a la amplitud física que quieres en milímetros.',
            en: 'The two most common syntaxes. Both scale the normalised mode to the physical amplitude you want, in millimetres.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Sobre la amplitud, que es donde se juega la credibilidad del análisis, estas son las fuentes defendibles:',
            en: 'On the amplitude, where the analysis’s credibility is won or lost, these are the defensible sources:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**La tolerancia de fabricación del plano.** Si especificas planitud de 1.5 mm, siembra 1.5 mm. Es el argumento más sólido ante un revisor.',
              en: '**The drawing’s manufacturing tolerance.** If you specify 1.5 mm flatness, seed 1.5 mm. It is the strongest argument in front of a reviewer.',
            },
            {
              es: '**Una fracción del espesor.** Para cáscaras metálicas, $w_0$ entre $0.5\\,t$ y $1.0\\,t$ es la práctica habitual; el EN 1993-1-6 define clases de calidad de fabricación con amplitudes tabuladas.',
              en: '**A fraction of the thickness.** For metal shells, $w_0$ between $0.5\\,t$ and $1.0\\,t$ is common practice; EN 1993-1-6 defines fabrication quality classes with tabulated amplitudes.',
            },
            {
              es: '**$L/1000$ para barras y perfiles**, que es la rectitud típica de laminación. Algunas normas usan $L/500$ para soldadura.',
              en: '**$L/1000$ for bars and sections**, the typical rolled straightness. Some codes use $L/500$ for welded members.',
            },
            {
              es: '**Una medición real.** Si tienes la pieza, escanéala. Es lo más caro y lo único definitivo.',
              en: '**An actual measurement.** If you have the part, scan it. It is the most expensive route and the only conclusive one.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Haz un estudio de sensibilidad, siempre', en: 'Always run a sensitivity study' },
          text: {
            es: 'Corre el no lineal con tres amplitudes — por ejemplo $0.5t$, $1t$ y $2t$ — y grafica la carga de colapso frente a $w_0$. Si la curva es plana, tu estructura es tolerante y puedes dormir tranquilo. Si cae en picado, acabas de descubrir que la pieza es sensible a imperfecciones y que el número que entregues depende enteramente de la calidad de fabricación. Esa gráfica vale más en un informe que cualquier contorno de colores.',
            en: 'Run the nonlinear analysis at three amplitudes — say $0.5t$, $1t$ and $2t$ — and plot collapse load against $w_0$. If the curve is flat, your structure is tolerant and you can sleep. If it dives, you have just discovered the part is imperfection-sensitive and that the number you deliver depends entirely on manufacturing quality. That plot is worth more in a report than any colour contour.',
          },
        },

        { kind: 'h', text: { es: 'Post-pandeo y snap-through', en: 'Post-buckling and snap-through' } },
        {
          kind: 'p',
          text: {
            es: 'Alcanzar la carga crítica no siempre significa colapsar. Una placa delgada comprimida pandea, redistribuye la carga hacia los bordes rigidizados y sigue admitiendo más carga: es la **reserva post-crítica**, y los fuselajes de aviación la explotan deliberadamente. Un arco rebajado, en cambio, hace lo contrario: al llegar al máximo *salta* bruscamente a una configuración invertida, liberando energía. Eso es el **snap-through**, y lo has oído mil veces en la tapa metálica de un bote de conservas.',
            en: 'Reaching the critical load does not always mean collapse. A thin compressed plate buckles, redistributes load towards its stiffened edges and keeps taking more: that is **post-critical reserve**, and aircraft fuselages exploit it deliberately. A shallow arch does the opposite: on reaching the peak it *snaps* abruptly into an inverted configuration, releasing energy. That is **snap-through**, and you have heard it a thousand times in the metal lid of a preserve jar.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Por qué tu análisis no converge justo en el máximo', en: 'Why your analysis fails to converge right at the peak' },
          text: {
            es: 'Un Newton–Raphson con control por carga **no puede** pasar de un punto límite: en el máximo la rigidez tangente es singular, y más allá es negativa — el equilibrio exige *reducir* la carga mientras el desplazamiento crece, cosa que el control por carga no sabe hacer. Si tu no lineal se detiene con «incremento de carga demasiado pequeño» justo cuando la curva se aplana, no es que el modelo esté mal: es que necesitas [longitud de arco](/learn/nonlinear/newton-raphson).',
            en: 'A load-controlled Newton–Raphson **cannot** get past a limit point: at the peak the tangent stiffness is singular and beyond it, negative — equilibrium requires *reducing* the load while displacement grows, which load control cannot do. If your nonlinear run stops with “load increment too small” exactly when the curve flattens, the model is not wrong: you need [arc length](/learn/nonlinear/newton-raphson).',
          },
        },
        {
          kind: 'math',
          id: 'buck-tangent-stiffness-singular',
          name: { es: 'Condición de punto límite', en: 'Limit point condition' },
          tex: '[K_T] = [K] + [K_\\sigma(\\boldsymbol{\\sigma})] + [K_u(\\mathbf{u})], \\qquad \\det[K_T] = 0 \\ \\Longrightarrow\\ \\text{punto crítico}',
          tags: ['buckling', 'stability', 'nonlinear'],
          caption: {
            es: 'En el análisis no lineal la rigidez tangente incluye además $[K_u]$, la contribución de grandes desplazamientos. La inestabilidad ya no se busca resolviendo un problema de valores propios: se detecta porque $[K_T]$ deja de ser definida positiva durante la iteración.',
            en: 'In nonlinear analysis the tangent stiffness also includes $[K_u]$, the large-displacement contribution. Instability is no longer hunted by solving an eigenvalue problem: it is detected because $[K_T]$ stops being positive definite during iteration.',
          },
          vars: [
            { sym: '[K_T]', desc: { es: 'Matriz de rigidez tangente', en: 'Tangent stiffness matrix' }, unit: '\\mathrm{N/m}' },
            { sym: '[K_u]', desc: { es: 'Rigidez por grandes desplazamientos', en: 'Large-displacement stiffness' }, unit: '\\mathrm{N/m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Un indicador práctico de inestabilidad', en: 'A practical instability indicator' },
          text: {
            es: 'Si tu solver reporta **pivotes negativos** en la factorización durante un análisis no lineal, cuéntalos: el número de pivotes negativos es el número de modos inestables que ya ha atravesado la estructura. Uno es un punto límite; tres significa que te pasaste de largo tres bifurcaciones y la solución probablemente ya no tiene sentido físico.',
            en: 'If your solver reports **negative pivots** during factorisation in a nonlinear run, count them: the number of negative pivots is the number of unstable modes the structure has already passed. One is a limit point; three means you sailed past three bifurcations and the solution probably stopped being physical some way back.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Criterio', en: 'Criterion' },
            { es: 'Pandeo lineal (valores propios)', en: 'Linear buckling (eigenvalue)' },
            { es: 'Pandeo no lineal', en: 'Nonlinear buckling' },
          ],
          rows: [
            [
              { es: 'Costo', en: 'Cost' },
              { es: 'Bajo — un estático más una extracción modal', en: 'Low — one static plus a modal extraction' },
              { es: 'Alto — decenas o cientos de incrementos iterados', en: 'High — tens or hundreds of iterated increments' },
            ],
            [
              { es: 'Imperfecciones', en: 'Imperfections' },
              { es: 'Ignoradas', en: 'Ignored' },
              { es: 'Explícitas en la geometría', en: 'Explicit in the geometry' },
            ],
            [
              { es: 'Plasticidad', en: 'Plasticity' },
              { es: 'No la admite', en: 'Not supported' },
              { es: 'Sí, y suele ser determinante', en: 'Yes, and usually decisive' },
            ],
            [
              { es: 'Resultado', en: 'Result' },
              { es: 'Un factor $\\lambda$ y una forma', en: 'A factor $\\lambda$ and a shape' },
              { es: 'Una curva carga–desplazamiento completa', en: 'A complete load–displacement curve' },
            ],
            [
              { es: 'Sesgo', en: 'Bias' },
              { es: 'Siempre **optimista**', en: 'Always **optimistic**' },
              { es: 'Realista si la amplitud sembrada lo es', en: 'Realistic if the seeded amplitude is' },
            ],
            [
              { es: 'Detecta snap-through', en: 'Detects snap-through' },
              { es: 'No', en: 'No' },
              { es: 'Sí, con longitud de arco', en: 'Yes, with arc length' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'La secuencia profesional es casi siempre la misma: **pandeo lineal para localizar el problema, siembra de imperfección, no lineal con longitud de arco para cuantificarlo.** El primer paso te dice dónde mirar; el tercero te dice cuánto aguanta.',
            en: 'The professional sequence is nearly always the same: **linear buckling to locate the problem, imperfection seeding, nonlinear with arc length to quantify it.** The first step tells you where to look; the third tells you how much it holds.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'critical-load-factor',
      minutes: 16,
      title: {
        es: 'El factor de carga crítica y su interpretación',
        en: 'The critical load factor and how to read it',
      },
      summary: {
        es: 'El número que devuelve el solver es un multiplicador, no una carga. Cómo leerlo, qué hacer cuando hay cargas constantes, por qué aparecen valores negativos y cuánto margen exigirle.',
        en: 'The number the solver returns is a multiplier, not a load. How to read it, what to do when constant loads are present, why negative values appear, and how much margin to demand of it.',
      },
      objectives: [
        {
          es: 'Convertir correctamente un valor propio en una carga crítica.',
          en: 'Correctly turn an eigenvalue into a critical load.',
        },
        {
          es: 'Tratar el caso de cargas constantes más cargas variables.',
          en: 'Handle the case of constant plus variable loads.',
        },
        {
          es: 'Interpretar valores propios negativos y modos locales.',
          en: 'Interpret negative eigenvalues and local modes.',
        },
        {
          es: 'Fijar un margen de seguridad razonable sobre $\\lambda_1$.',
          en: 'Set a reasonable safety margin on $\\lambda_1$.',
        },
      ],
      keyTerms: ['load-multiplier', 'critical-load', 'eigenvalue-buckling', 'buckling-mode-shape'],
      exercises: ['ex-buck-load-multiplier'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Cuando termina un análisis de pandeo, el software te da una lista de números: 4.73, 5.12, 8.94… Casi nunca te dice qué son, y el nombre que les pone cambia con el programa: *Load Multiplier*, *Buckling Load Factor* (BLF), *Eigenvalue*, *Factor de carga crítica*. Todos significan lo mismo.',
            en: 'When a buckling analysis finishes, the software hands you a list of numbers: 4.73, 5.12, 8.94… It rarely tells you what they are, and the name it uses changes with the program: Load Multiplier, Buckling Load Factor (BLF), Eigenvalue, critical load factor. They all mean the same thing.',
          },
        },
        {
          kind: 'math',
          id: 'buck-load-multiplier',
          name: { es: 'Factor de carga crítica', en: 'Critical load factor' },
          tex: '\\{F_{cr}\\} = \\lambda_1\\,\\{F_{\\mathrm{aplicada}}\\}',
          tags: ['buckling', 'stability', 'fem', 'post-processing'],
          caption: {
            es: '$\\lambda_1$ no es una carga ni un esfuerzo: es un **número adimensional** por el que hay que multiplicar exactamente el sistema de cargas que introdujiste.',
            en: '$\\lambda_1$ is neither a load nor a stress: it is a **dimensionless number** by which the exact load system you entered must be multiplied.',
          },
          vars: [
            { sym: '\\lambda_1', desc: { es: 'Primer valor propio (el menor en módulo)', en: 'First eigenvalue (smallest in magnitude)' }, unit: '-' },
            {
              sym: '\\{F_{\\mathrm{aplicada}}\\}',
              desc: {
                es: 'El sistema completo de cargas del análisis estático de referencia',
                en: 'The complete load system of the reference static analysis',
              },
              unit: '\\mathrm{N}',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error clásico', en: 'The classic mistake' },
          text: {
            es: 'Aplicaste 1 N porque «así el valor propio sale directamente en newtons» — correcto — pero luego aplicaste 50 kN en otro análisis y seguiste leyendo $\\lambda_1$ como si fueran newtons. O al revés: aplicaste la carga real de 50 kN, el solver devolvió $\\lambda_1 = 3.2$, y lo informaste como «la carga crítica es 3.2 kN». **$\\lambda$ multiplica, no sustituye.** Con 50 kN aplicados y $\\lambda_1 = 3.2$, la carga crítica es $3.2 \\times 50 = 160$ kN.',
            en: 'You applied 1 N because “then the eigenvalue comes out directly in newtons” — correct — but then you applied 50 kN in another run and kept reading $\\lambda_1$ as newtons. Or the reverse: you applied the real 50 kN load, the solver returned $\\lambda_1 = 3.2$, and you reported “the critical load is 3.2 kN”. **$\\lambda$ multiplies, it does not replace.** With 50 kN applied and $\\lambda_1 = 3.2$, the critical load is $3.2 \\times 50 = 160$ kN.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'El truco de la carga unitaria', en: 'The unit-load trick' },
          text: {
            es: 'Aplica exactamente 1 N (o 1 MPa de presión, o 1 N/mm de carga lineal) en el análisis de referencia. Entonces $\\lambda_1$ **es** numéricamente la carga crítica en esa unidad, y además tienes el resultado parametrizado: para cualquier carga futura $P$, el margen es simplemente $\\lambda_1/P$. Es la práctica recomendada cuando el pandeo es el criterio de diseño dominante.',
            en: 'Apply exactly 1 N (or 1 MPa of pressure, or 1 N/mm of line load) in the reference run. Then $\\lambda_1$ **is** numerically the critical load in that unit, and you also get a parametrised result: for any future load $P$, the margin is simply $\\lambda_1/P$. This is recommended practice when buckling is the governing design criterion.',
          },
        },

        { kind: 'h', text: { es: 'Cuando hay cargas que no escalan', en: 'When some loads do not scale' } },
        {
          kind: 'p',
          text: {
            es: 'Aquí está el error conceptual que más me he encontrado en informes reales. Imagina un silo: lo carga su peso propio (constante, 80 kN) más la presión de viento (variable, 20 kN de referencia). Si metes las dos cargas juntas y el solver devuelve $\\lambda_1 = 2.5$, lo que ha calculado es que el colapso ocurre al multiplicar **ambas** por 2.5 — es decir, con 200 kN de peso propio. Pero el peso propio no va a crecer nunca. El resultado no responde a ninguna pregunta útil.',
            en: 'Here is the conceptual error I have met most often in real reports. Picture a silo: it carries its own weight (constant, 80 kN) plus wind pressure (variable, 20 kN reference). If you enter both loads together and the solver returns $\\lambda_1 = 2.5$, what it computed is that collapse occurs when **both** are multiplied by 2.5 — that is, with 200 kN of self-weight. But self-weight will never grow. The result answers no useful question.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La solución la ofrecen todos los códigos comerciales con el nombre de *preload*, *prestress* o *constant load*: se separa la carga en una parte fija y otra escalable, y el problema de valores propios se plantea solo sobre la segunda.',
            en: 'Every commercial code offers the fix, under the name preload, prestress or constant load: the load is split into a fixed part and a scalable one, and the eigenvalue problem is posed over the second only.',
          },
        },
        {
          kind: 'math',
          id: 'buck-preload-multiplier',
          name: { es: 'Pandeo con carga constante y carga escalable', en: 'Buckling with constant plus scalable load' },
          tex: '\\Big([K] + [K_\\sigma(F_{\\mathrm{const}})] + \\lambda\\,[K_\\sigma(F_{\\mathrm{var}})]\\Big)\\{\\phi\\} = \\{0\\} \\quad\\Longrightarrow\\quad F_{cr} = F_{\\mathrm{const}} + \\lambda_1 F_{\\mathrm{var}}',
          tags: ['buckling', 'stability', 'fem', 'design'],
          caption: {
            es: 'La parte constante entra en la rigidez y ya no se escala. Ahora $\\lambda_1$ responde a la pregunta correcta: *¿cuánto puede crecer el viento antes de que el silo colapse, con su peso propio tal cual es?*',
            en: 'The constant part enters the stiffness and is no longer scaled. Now $\\lambda_1$ answers the right question: *how much can the wind grow before the silo collapses, with its self-weight exactly as it is?*',
          },
          vars: [
            { sym: 'F_{\\mathrm{const}}', desc: { es: 'Carga que no varía (peso propio, pretensado)', en: 'Non-varying load (self-weight, pre-tension)' }, unit: '\\mathrm{N}' },
            { sym: 'F_{\\mathrm{var}}', desc: { es: 'Carga de referencia que sí se escala', en: 'Reference load that is actually scaled' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Regla general: **$\\lambda$ escala todo lo que estaba en el estático de referencia, y nada más.** Antes de leer el resultado, pregúntate siempre si tiene sentido físico multiplicar por $\\lambda$ cada una de las cargas que metiste. Si la respuesta es no para alguna, has planteado mal el análisis.',
            en: 'General rule: **$\\lambda$ scales everything that was in the reference static run, and nothing else.** Before reading the result, always ask whether it is physically meaningful to multiply each load you entered by $\\lambda$. If the answer is no for any of them, the analysis is posed wrong.',
          },
        },

        { kind: 'h', text: { es: 'Leer la lista de valores propios', en: 'Reading the list of eigenvalues' } },
        {
          kind: 'table',
          head: [
            { es: 'Qué ves', en: 'What you see' },
            { es: 'Qué significa', en: 'What it means' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              { es: '$\\lambda_1 < 1$', en: '$\\lambda_1 < 1$' },
              { es: 'La estructura pandea **por debajo** de la carga de servicio', en: 'The structure buckles **below** service load' },
              { es: 'Rediseñar: más inercia, arriostrar, acortar la luz', en: 'Redesign: more inertia, bracing, shorter span' },
            ],
            [
              { es: '$1 < \\lambda_1 < 3$', en: '$1 < \\lambda_1 < 3$' },
              { es: 'Margen escaso, y recuerda que es un límite superior', en: 'Thin margin — and remember it is an upper bound' },
              { es: 'Obligatorio pasar a análisis no lineal con imperfecciones', en: 'Nonlinear analysis with imperfections is mandatory' },
            ],
            [
              { es: '$3 < \\lambda_1 < 10$', en: '$3 < \\lambda_1 < 10$' },
              { es: 'Zona habitual de diseño en barras y pórticos', en: 'The usual design zone for bars and frames' },
              { es: 'Verifica con el factor de la norma; en cáscaras, no te fíes', en: 'Check against the code factor; in shells, do not trust it' },
            ],
            [
              { es: '$\\lambda_1 > 15$', en: '$\\lambda_1 > 15$' },
              { es: 'El pandeo no es el modo de fallo crítico', en: 'Buckling is not the critical failure mode' },
              { es: 'Vuelve al criterio de resistencia o de rigidez', en: 'Go back to the strength or stiffness criterion' },
            ],
            [
              { es: '$\\lambda_1 \\approx \\lambda_2 \\approx \\lambda_3$', en: '$\\lambda_1 \\approx \\lambda_2 \\approx \\lambda_3$' },
              { es: '*Clustering*: modos casi simultáneos, típico de cáscaras', en: 'Clustering: near-simultaneous modes, typical of shells' },
              { es: 'Alta sensibilidad a imperfecciones. Siembra varios modos', en: 'High imperfection sensitivity. Seed several modes' },
            ],
            [
              { es: '$\\lambda_1$ negativo', en: 'Negative $\\lambda_1$' },
              { es: 'Pandearía invirtiendo el sentido de la carga', en: 'It would buckle with the load direction reversed' },
              { es: 'Si la carga solo actúa en un sentido, **ignóralo**', en: 'If the load only acts one way, **ignore it**' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Los valores propios negativos desconciertan a todo el mundo la primera vez. El origen es puramente matemático: el problema $\\det([K]+\\lambda[K_\\sigma])=0$ no sabe que tu carga tiene un sentido físico privilegiado. Si aplicas tracción a un tirante, el solver te dirá que pandearía con $\\lambda = -7.2$, es decir, si invirtieras la carga y la convirtieras en compresión. Es correcto y es irrelevante — salvo que tu carga sea reversible, como el viento o un sismo, en cuyo caso **sí** debes mirar el negativo de menor módulo.',
            en: 'Negative eigenvalues baffle everyone the first time. The origin is purely mathematical: the problem $\\det([K]+\\lambda[K_\\sigma])=0$ does not know your load has a privileged physical direction. Apply tension to a tie rod and the solver will tell you it buckles at $\\lambda = -7.2$ — that is, if you reversed the load into compression. It is correct and irrelevant — unless your load is reversible, like wind or seismic action, in which case you **must** look at the smallest-magnitude negative value too.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Modos locales que no significan nada', en: 'Local modes that mean nothing' },
          text: {
            es: 'Si el modo 1 es una arruga diminuta en una esquina donde aplicaste una carga puntual, no has encontrado un modo de pandeo: has encontrado un artefacto de modelado. Lo mismo ocurre con elementos de cáscara muy distorsionados o con un área de contacto mal definida. Mira **siempre** la forma del modo antes de creerte el número.',
            en: 'If mode 1 is a tiny wrinkle in the corner where you applied a point load, you have not found a buckling mode: you have found a modelling artefact. The same goes for badly distorted shell elements or a poorly defined contact patch. **Always** look at the mode shape before believing the number.',
          },
        },

        {
          kind: 'code',
          lang: 'solver output',
          code:
            '  MODE   LOAD MULTIPLIER   PARTICIPATION\n' +
            '  ----   ---------------   -------------\n' +
            '    1          5.8043        panel inferior, 8 lóbulos\n' +
            '    2          5.8117        panel inferior, 8 lóbulos (90°)\n' +
            '    3          5.8902        panel inferior, 9 lóbulos\n' +
            '    4          5.9140        panel inferior, 9 lóbulos (90°)\n' +
            '    5          6.2255        panel superior, 7 lóbulos\n' +
            '    6        -11.4310        inversión de carga',
          caption: {
            es: 'Salida típica de un pandeo lineal sobre una cáscara. Hay tres cosas que leer aquí, y ninguna de ellas es «5.8».',
            en: 'A typical linear buckling output on a shell. There are three things to read here, and none of them is “5.8”.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Lo que esa tabla dice de verdad: **(1)** los cuatro primeros modos caben en un 2 % — es un *cluster*, señal inequívoca de alta sensibilidad a imperfecciones; **(2)** los modos 1 y 2 son la misma forma girada 90°, lo que es normal en geometrías axisimétricas y no aporta información nueva; **(3)** el modo 6 negativo corresponde a invertir la carga y se descarta si la carga solo actúa en un sentido. Un informe que recoja solo «$\\lambda_1 = 5.80$» ha tirado a la basura la parte útil del análisis.',
            en: 'What that table actually says: **(1)** the first four modes fall within 2 % — a cluster, an unmistakable sign of high imperfection sensitivity; **(2)** modes 1 and 2 are the same shape rotated 90°, which is normal in axisymmetric geometry and adds nothing; **(3)** the negative mode 6 corresponds to reversing the load and is discarded if the load only acts one way. A report quoting just “$\\lambda_1 = 5.80$” has thrown away the useful part of the analysis.',
          },
        },

        { kind: 'h', text: { es: 'La malla en un análisis de pandeo', en: 'Meshing for a buckling analysis' } },
        {
          kind: 'p',
          text: {
            es: 'Un error habitual es reutilizar sin pensar la malla del análisis estático. Para esfuerzos, la malla debe resolver los **gradientes**; para pandeo, debe resolver la **forma del modo**, que es una cosa completamente distinta. Un modelo que da esfuerzos perfectos puede dar valores propios con un 30 % de error.',
            en: 'A common mistake is reusing the static analysis mesh without thinking. For stresses, the mesh must resolve the **gradients**; for buckling, it must resolve the **mode shape**, which is an entirely different thing. A model giving perfect stresses can return eigenvalues 30 % off.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Al menos 6–8 elementos por semionda** del modo crítico. En cáscaras con lóbulos finos eso puede exigir una malla mucho más fina que la del estático.',
              en: '**At least 6–8 elements per half-wave** of the critical mode. In shells with fine lobes that can demand a far finer mesh than the static run.',
            },
            {
              es: '**Elementos de viga o cáscara, no sólidos**, siempre que la geometría lo permita. Un sólido lineal sufre bloqueo por cortante y sobreestima la rigidez, y por tanto la carga crítica.',
              en: '**Beam or shell elements, not solids**, wherever the geometry allows. A linear solid suffers shear locking and overestimates stiffness, and hence the critical load.',
            },
            {
              es: 'Si usas vigas, **varios elementos por barra** — con uno solo por barra la matriz geométrica no puede representar la curvatura del modo y el error es grosero.',
              en: 'If you use beams, **several elements per member** — with only one per member the geometric matrix cannot represent the mode curvature and the error is gross.',
            },
            {
              es: 'Haz **convergencia de malla sobre $\\lambda_1$**, no sobre el esfuerzo. Son dos estudios distintos y el segundo no garantiza el primero.',
              en: 'Run **mesh convergence on $\\lambda_1$**, not on stress. They are two different studies and the second does not guarantee the first.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Pide más modos de los que crees necesitar', en: 'Ask for more modes than you think you need' },
          text: {
            es: 'Extraer 10 o 20 modos en lugar de 1 cuesta muy poco tiempo adicional y te da gratis la información más valiosa del análisis: si hay cluster, si el primer modo es local o global, y si los modos siguientes apuntan a otra zona del componente que también merece atención.',
            en: 'Extracting 10 or 20 modes instead of 1 costs very little extra time and hands you the analysis’s most valuable information for free: whether there is a cluster, whether mode 1 is local or global, and whether later modes point at another region of the component that also deserves attention.',
          },
        },

        { kind: 'h', text: { es: 'Del valor propio al margen de diseño', en: 'From eigenvalue to design margin' } },
        {
          kind: 'p',
          text: {
            es: 'El factor de carga crítica **no es** un factor de seguridad. Un $\\lambda_1 = 2$ no significa «voy sobrado por el doble»: significa que el modelo idealizado, perfecto y elástico pandearía al doble de carga, y la pieza real lo hará antes. El margen que exijas depende de cuánto te fíes del cálculo:',
            en: 'The critical load factor **is not** a safety factor. A $\\lambda_1 = 2$ does not mean “twice the margin”: it means the idealised, perfect, elastic model would buckle at twice the load, and the real part will do so sooner. How much margin you demand depends on how much you trust the calculation:',
          },
        },
        {
          kind: 'math',
          id: 'buck-design-margin',
          name: { es: 'Margen de diseño frente al pandeo', en: 'Design margin against buckling' },
          tex: 'n_{\\mathrm{pandeo}} = \\frac{\\gamma\\,\\lambda_1\\,F_{\\mathrm{serv}}}{F_{\\mathrm{serv}}} = \\gamma\\,\\lambda_1 \\;\\ge\\; n_{\\mathrm{req}}',
          tags: ['buckling', 'stability', 'design', 'safety'],
          caption: {
            es: '$\\gamma$ es el factor de reducción que absorbe imperfecciones y plasticidad: vale prácticamente 1 para una barra esbelta y puede bajar a 0.2 para una cáscara comprimida. Si usas análisis no lineal con imperfecciones sembradas, $\\gamma$ ya está incluido en el resultado y vale 1.',
            en: '$\\gamma$ is the reduction factor absorbing imperfections and plasticity: practically 1 for a slender bar, and as low as 0.2 for a compressed shell. If you run a nonlinear analysis with seeded imperfections, $\\gamma$ is already baked into the result and equals 1.',
          },
          vars: [
            { sym: '\\gamma', desc: { es: 'Factor de reducción por imperfecciones', en: 'Imperfection reduction factor' }, unit: '-' },
            { sym: 'n_{\\mathrm{req}}', desc: { es: 'Margen requerido por la norma o la especificación', en: 'Margin required by code or specification' }, unit: '-' },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Barras y pórticos arriostrados:** $\\lambda_1 \\ge 3$ suele ser suficiente con el pandeo lineal, porque $\\gamma \\approx 0.9$.',
              en: '**Bars and braced frames:** $\\lambda_1 \\ge 3$ is usually enough from linear buckling, because $\\gamma \\approx 0.9$.',
            },
            {
              es: '**Placas y paneles rigidizados:** $\\lambda_1 \\ge 4$, y comprueba si la reserva post-crítica te permite admitir pandeo local de los paneles bajo carga de servicio (habitual en aeronáutica, prohibido en recipientes a presión).',
              en: '**Plates and stiffened panels:** $\\lambda_1 \\ge 4$, and check whether post-critical reserve lets you accept local panel buckling at service load (routine in aerospace, forbidden in pressure vessels).',
            },
            {
              es: '**Cáscaras a compresión:** no fijes un $\\lambda$ mínimo. Ve directamente al análisis no lineal con imperfecciones, o aplica el factor de la norma. Un $\\lambda_1 = 5$ en un cilindro delgado puede significar un margen real de 1.2.',
              en: '**Shells in compression:** do not set a minimum $\\lambda$. Go straight to the nonlinear analysis with imperfections, or apply the code factor. A $\\lambda_1 = 5$ in a thin cylinder may mean a real margin of 1.2.',
            },
            {
              es: '**Siempre:** comprueba además que $\\lambda_1\\,\\sigma_{\\mathrm{ref,máx}} < \\sigma_y$. Si no se cumple, la pieza plastifica antes de pandear y el valor propio es inválido de raíz.',
              en: '**Always:** also check that $\\lambda_1\\,\\sigma_{\\mathrm{ref,max}} < \\sigma_y$. If it fails, the part yields before it buckles and the eigenvalue is invalid from the outset.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La comprobación de treinta segundos', en: 'The thirty-second check' },
          text: {
            es: 'Antes de aceptar cualquier resultado de pandeo: (1) ¿he mirado la **forma** del modo y es plausible? (2) ¿$\\lambda_1$ multiplica cargas que de verdad pueden crecer? (3) ¿sigue el material en régimen elástico al llegar a $\\lambda_1 F$? (4) ¿es mi geometría una cáscara comprimida? Si la cuarta respuesta es sí, el análisis no ha terminado.',
            en: 'Before accepting any buckling result: (1) have I looked at the mode **shape**, and is it plausible? (2) does $\\lambda_1$ multiply loads that can genuinely grow? (3) is the material still elastic when $\\lambda_1 F$ is reached? (4) is my geometry a compressed shell? If the fourth answer is yes, the analysis is not finished.',
          },
        },
      ],
    },
  ],
}
