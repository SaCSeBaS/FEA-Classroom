import type { Exercise } from '../types'

export const validationExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-valid-cantilever-benchmark',
    moduleId: 'validation',
    lessonId: 'benchmarking',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 15,
    title: {
      es: 'Verificar un modelo MEF contra la teoría de vigas',
      en: 'Verifying an FE model against beam theory',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un compañero ha mallado una viga en voladizo de sección rectangular con tetraedros cuadráticos y una malla convergida, y obtiene una flecha en el extremo de **5.49 mm**. Verifica ese resultado con teoría de vigas antes de aceptarlo, y decide si el modelo está correctamente construido.',
          en: 'A colleague has meshed a rectangular-section cantilever with quadratic tetrahedra on a converged mesh and obtains a tip deflection of **5.49 mm**. Verify that result against beam theory before accepting it, and decide whether the model is correctly built.',
        },
      },
      {
        kind: 'figure',
        diagram: 'cantilever-intro',
        caption: {
          es: 'El benchmark más barato que existe. Media hora de trabajo detecta errores de unidades, de material, de orientación de la sección y de condición de frontera.',
          en: 'The cheapest benchmark there is. Half an hour of work catches unit errors, material errors, section-orientation errors and boundary-condition errors.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '300\\,\\text{mm}', desc: { es: 'Longitud del voladizo', en: 'Cantilever length' } },
      { sym: 'b', value: '20\\,\\text{mm}', desc: { es: 'Ancho de la sección', en: 'Section width' } },
      { sym: 'h', value: '10\\,\\text{mm}', desc: { es: 'Canto de la sección (en el plano de flexión)', en: 'Section depth (in the bending plane)' } },
      { sym: 'P', value: '200\\,\\text{N}', desc: { es: 'Carga transversal en el extremo', en: 'Transverse tip load' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: '\\nu', value: '0.30', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' } },
      { sym: '\\delta_{FEM}', value: '5.49\\,\\text{mm}', desc: { es: 'Flecha devuelta por el MEF', en: 'Deflection returned by FEM' } },
    ],
    find: {
      es: 'La flecha teórica (flexión y cortante), el esfuerzo máximo, la reacción en el empotramiento y la discrepancia con el MEF.',
      en: 'The theoretical deflection (bending and shear), the peak stress, the support reaction, and the discrepancy against FEM.',
    },
    steps: [
      {
        title: { es: 'Pasar todo a unidades SI base', en: 'Convert everything to base SI' },
        text: {
          es: 'Antes de nada, unidades coherentes. El error de factor $10^{6}$ en $E$ es el más frecuente de la disciplina y se evita exactamente aquí.',
          en: 'First of all, coherent units. The factor-$10^{6}$ error in $E$ is the discipline’s most frequent, and it is avoided precisely here.',
        },
        tex: 'L = 0.300\\ \\mathrm{m}, \\quad b = 0.020\\ \\mathrm{m}, \\quad h = 0.010\\ \\mathrm{m}, \\quad E = 2.00\\times10^{11}\\ \\mathrm{Pa}',
      },
      {
        title: { es: 'Propiedades de sección', en: 'Section properties' },
        text: {
          es: 'Atención a cuál dimensión es el canto: el momento de inercia va con el **cubo** del canto, así que confundir $b$ con $h$ da un error de factor 4 en la flecha. Es uno de los errores que este benchmark está diseñado para detectar.',
          en: 'Watch which dimension is the depth: the second moment goes with the **cube** of the depth, so swapping $b$ and $h$ gives a factor-of-4 error in the deflection. That is one of the errors this benchmark is designed to catch.',
        },
        tex: 'I = \\frac{b h^{3}}{12} = \\frac{0.020 \\times 0.010^{3}}{12} = 1.667\\times10^{-9}\\ \\mathrm{m^4}, \\qquad A = 2.0\\times10^{-4}\\ \\mathrm{m^2}',
      },
      {
        title: { es: 'Flecha por flexión', en: 'Bending deflection' },
        text: {
          es: 'La fórmula clásica de Euler-Bernoulli. $EI = 2\\times10^{11} \\times 1.667\\times10^{-9} = 333.3\\ \\mathrm{N\\,m^2}$.',
          en: 'The classical Euler–Bernoulli formula. $EI = 2\\times10^{11} \\times 1.667\\times10^{-9} = 333.3\\ \\mathrm{N\\,m^2}$.',
        },
        tex: '\\delta_b = \\frac{P L^{3}}{3EI} = \\frac{200 \\times 0.027}{3 \\times 333.3} = \\frac{5.40}{1000} = 5.400\\times10^{-3}\\ \\mathrm{m}',
      },
      {
        title: { es: 'Flecha por cortante', en: 'Shear deflection' },
        text: {
          es: 'Euler-Bernoulli la ignora, pero un modelo sólido 3D la incluye automáticamente, así que hay que añadirla para comparar peras con peras. Con $G = E/[2(1+\\nu)] = 76.92$ GPa y $k_s = 5/6$ para sección rectangular.',
          en: 'Euler–Bernoulli ignores it, but a 3-D solid model includes it automatically, so we must add it to compare like with like. With $G = E/[2(1+\\nu)] = 76.92$ GPa and $k_s = 5/6$ for a rectangle.',
        },
        tex: '\\delta_s = \\frac{PL}{k_s G A} = \\frac{200 \\times 0.300}{0.8333 \\times 7.692\\times10^{10} \\times 2\\times10^{-4}} = 4.68\\times10^{-6}\\ \\mathrm{m}',
      },
      {
        title: { es: 'Flecha teórica total', en: 'Total theoretical deflection' },
        text: {
          es: 'La contribución del cortante es el 0.087 % del total, porque $L/h = 30$ es una viga esbelta. En una viga corta de $L/h = 5$ pasaría del 3 %, y en $L/h = 2$ sería dominante — ahí Euler-Bernoulli ya no es una referencia válida.',
          en: 'The shear contribution is 0.087 % of the total, because $L/h = 30$ is a slender beam. In a short beam with $L/h = 5$ it would exceed 3 %, and at $L/h = 2$ it would dominate — at which point Euler–Bernoulli is no longer a valid reference.',
        },
        tex: '\\delta_{teo} = 5.400 + 0.0047 = 5.405\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Comparar con el MEF', en: 'Compare with FEM' },
        text: {
          es: 'Una discrepancia del 1.6 % es **excelente** para una verificación de este tipo. El criterio práctico habitual es aceptar por debajo del 5 % y sospechar por encima del 10 %.',
          en: 'A 1.6 % discrepancy is **excellent** for this kind of verification. The usual practical criterion is to accept below 5 % and get suspicious above 10 %.',
        },
        tex: '\\frac{\\left| 5.49 - 5.405 \\right|}{5.405} = 1.57\\,\\%',
      },
      {
        title: { es: 'De dónde sale ese 1.6 %', en: 'Where that 1.6 % comes from' },
        text: {
          es: 'No es ruido numérico: tiene una explicación física. La teoría de vigas supone que la sección en el empotramiento permanece plana y perfectamente restringida; en un modelo sólido con una cara empotrada hay **deformación local** en la vecindad del apoyo, que añade flexibilidad. Por eso el MEF sale ligeramente **por encima**, y es la dirección correcta. Si hubiera salido por **debajo** de 5.40, sospecharía de una malla demasiado gruesa o, peor, de *shear locking* con elementos lineales.',
          en: 'It is not numerical noise: it has a physical explanation. Beam theory assumes the section at the support stays plane and perfectly restrained; in a solid model with a fixed face there is **local deformation** near the support, which adds flexibility. That is why FEM comes out slightly **above**, and that is the correct direction. Had it come out **below** 5.40, I would suspect too coarse a mesh or, worse, shear locking with linear elements.',
        },
      },
      {
        title: { es: 'Las dos comprobaciones gratis', en: 'The two free checks' },
        text: {
          es: 'Antes de cerrar, comprueba el equilibrio y el esfuerzo. Si la suma de reacciones no da 200 N y 60 N·m, hay una condición de frontera mal puesta. Y el esfuerzo máximo de 180 MPa es el valor contra el que debes contrastar el contorno de von Mises del modelo — lejos del empotramiento, donde la hipótesis de viga sí vale.',
          en: 'Before closing, check equilibrium and stress. If the reactions do not sum to 200 N and 60 N·m, a boundary condition is wrong. And the 180 MPa peak stress is the value against which to check the model’s von Mises contour — away from the support, where the beam assumption does hold.',
        },
        tex: 'R = 200\\ \\mathrm{N}, \\quad M = PL = 60\\ \\mathrm{N\\,m}, \\quad \\sigma_{\\max} = \\frac{M c}{I} = \\frac{60 \\times 0.005}{1.667\\times10^{-9}} = 180\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Veredicto', en: 'Verdict' },
        text: {
          es: 'Modelo **verificado** frente a la solución analítica: unidades correctas, material correcto, sección orientada correctamente y condición de frontera razonable. Lo que esta verificación **no** dice es si la viga real está realmente empotrada y si la carga real es de 200 N — eso es validación, y es otra conversación.',
          en: 'Model **verified** against the analytical solution: units right, material right, section correctly oriented, and a reasonable boundary condition. What this verification does **not** say is whether the real beam is actually built in and whether the real load is 200 N — that is validation, and a different conversation.',
        },
      },
    ],
    answer: {
      es: '$\\delta_{teo} = 5.405$ mm (5.400 de flexión + 0.005 de cortante), $\\sigma_{\\max} = 180$ MPa, $R = 200$ N, $M = 60$ N·m. La discrepancia con el MEF es del **1.57 %**, en la dirección correcta (el sólido es más flexible por la deformación local del empotramiento). Modelo verificado.',
      en: '$\\delta_{theory} = 5.405$ mm (5.400 bending + 0.005 shear), $\\sigma_{\\max} = 180$ MPa, $R = 200$ N, $M = 60$ N·m. The discrepancy against FEM is **1.57 %**, in the right direction (the solid is more flexible owing to local deformation at the support). Model verified.',
    },
    answerTex: '\\delta_{teo} = 5.405\\ \\mathrm{mm}, \\quad \\varepsilon_{rel} = 1.57\\,\\%, \\quad \\sigma_{\\max} = 180\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-valid-richardson',
    moduleId: 'validation',
    lessonId: 'benchmarking',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Extrapolación de Richardson desde tres mallas',
      en: 'Richardson extrapolation from three meshes',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Has analizado un soporte fundido con tres mallas de refinamiento sistemático, midiendo siempre el esfuerzo de von Mises en el **mismo punto** del acuerdo crítico (no el máximo global del modelo, que cae sobre una arista viva). Estima el orden de convergencia observado, el valor extrapolado a malla infinitamente fina y el error que le queda a la malla más fina.',
          en: 'You have analysed a cast bracket with three systematically refined meshes, always reading the von Mises stress at the **same point** on the critical fillet (not the global maximum, which sits on a sharp edge). Estimate the observed order of convergence, the value extrapolated to an infinitely fine mesh, and the error remaining on the finest mesh.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Malla', en: 'Mesh' },
          { es: 'Tamaño $h$', en: 'Size $h$' },
          { es: 'Elementos', en: 'Elements' },
          { es: '$\\sigma_{vM}$ en el punto', en: '$\\sigma_{vM}$ at the point' },
        ],
        rows: [
          [{ es: '3 (gruesa)', en: '3 (coarse)' }, { es: '4 mm', en: '4 mm' }, { es: '25 000', en: '25,000' }, { es: '213.8 MPa', en: '213.8 MPa' }],
          [{ es: '2 (media)', en: '2 (medium)' }, { es: '2 mm', en: '2 mm' }, { es: '200 000', en: '200,000' }, { es: '236.4 MPa', en: '236.4 MPa' }],
          [{ es: '1 (fina)', en: '1 (fine)' }, { es: '1 mm', en: '1 mm' }, { es: '1 600 000', en: '1,600,000' }, { es: '243.1 MPa', en: '243.1 MPa' }],
        ],
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Fíjate en los conteos de elementos: $25\\,000 \\to 200\\,000 \\to 1\\,600\\,000$ es exactamente $\\times 8$ cada vez, que es lo que corresponde a $r = 2$ en tres dimensiones. Comprobar esto es el primer paso del procedimiento, porque si la razón de refinamiento no es constante, las fórmulas simples no valen.',
          en: 'Note the element counts: $25{,}000 \\to 200{,}000 \\to 1{,}600{,}000$ is exactly $\\times 8$ each time, which is what $r = 2$ means in three dimensions. Checking this is the first step of the procedure, because if the refinement ratio is not constant the simple formulas do not apply.',
        },
      },
    ],
    given: [
      { sym: 'f_1', value: '243.1\\,\\text{MPa}', desc: { es: 'Resultado en la malla fina', en: 'Result on the fine mesh' } },
      { sym: 'f_2', value: '236.4\\,\\text{MPa}', desc: { es: 'Resultado en la malla media', en: 'Result on the medium mesh' } },
      { sym: 'f_3', value: '213.8\\,\\text{MPa}', desc: { es: 'Resultado en la malla gruesa', en: 'Result on the coarse mesh' } },
      { sym: 'r', value: '2', desc: { es: 'Razón de refinamiento constante', en: 'Constant refinement ratio' } },
    ],
    find: {
      es: 'El orden observado $p$, el valor extrapolado $f_{h\\to0}$ y el error relativo de la malla fina.',
      en: 'The observed order $p$, the extrapolated value $f_{h\\to0}$, and the fine mesh’s relative error.',
    },
    steps: [
      {
        title: { es: 'Comprobar monotonía', en: 'Check monotonicity' },
        text: {
          es: 'Antes de cualquier fórmula: $213.8 < 236.4 < 243.1$. La serie es **monótona creciente**, que es exactamente lo que se espera de un esfuerzo convergiendo desde abajo al refinar. Si hubiera subido, bajado y vuelto a subir, no estarías en el régimen asintótico y todo lo demás carecería de sentido.',
          en: 'Before any formula: $213.8 < 236.4 < 243.1$. The series is **monotonically increasing**, exactly what you expect of a stress converging from below as you refine. Had it gone up, down and up again, you would not be in the asymptotic range and everything downstream would be meaningless.',
        },
      },
      {
        title: { es: 'Diferencias entre mallas', en: 'Mesh-to-mesh differences' },
        text: {
          es: 'La clave de todo el método está en la razón entre estas dos diferencias. Si el error se comporta como $C h^{p}$, esa razón vale exactamente $r^{p}$.',
          en: 'The whole method hinges on the ratio of these two differences. If the error behaves as $C h^{p}$, that ratio is exactly $r^{p}$.',
        },
        tex: '\\varepsilon_{21} = f_1 - f_2 = 6.7\\ \\mathrm{MPa}, \\qquad \\varepsilon_{32} = f_2 - f_3 = 22.6\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Orden de convergencia observado', en: 'Observed order of convergence' },
        text: {
          es: 'La razón vale $22.6/6.7 = 3.373$. Cada refinamiento reduce el error en un factor 3.37, no en un factor 4 como daría un $p = 2$ perfecto.',
          en: 'The ratio is $22.6/6.7 = 3.373$. Each refinement reduces the error by a factor of 3.37, not by 4 as a perfect $p = 2$ would give.',
        },
        tex: 'p = \\frac{\\ln(3.373)}{\\ln 2} = \\frac{1.2159}{0.6931} = 1.754',
      },
      {
        title: { es: 'Interpretar $p = 1.75$', en: 'Interpreting $p = 1.75$' },
        text: {
          es: 'Un tetraedro cuadrático debería dar $p = 2$ en esfuerzos. Obtener 1.75 es **razonable y aceptable**: la ligera pérdida se explica por el gradiente fuerte en el acuerdo y por una malla que no es perfectamente uniforme. Si hubiera salido $p = 0.6$, sospecharía de una singularidad cercana; si hubiera salido $p = 4.5$, sospecharía de que las tres mallas no son sistemáticas o de que el punto de lectura cambió entre ellas.',
          en: 'A quadratic tetrahedron should deliver $p = 2$ in stress. Getting 1.75 is **reasonable and acceptable**: the slight shortfall is explained by the strong gradient at the fillet and a mesh that is not perfectly uniform. Had it come out at $p = 0.6$ I would suspect a nearby singularity; at $p = 4.5$ I would suspect the three meshes are not systematic or that the reading point moved between them.',
        },
      },
      {
        title: { es: 'Extrapolación de Richardson', en: 'Richardson extrapolation' },
        text: {
          es: 'Con $r^{p} = 3.373$, el denominador vale $3.373 - 1 = 2.373$. La corrección es $6.7/2.373 = 2.82$ MPa, que se **suma** a la malla fina porque la serie converge desde abajo.',
          en: 'With $r^{p} = 3.373$, the denominator is $3.373 - 1 = 2.373$. The correction is $6.7/2.373 = 2.82$ MPa, which is **added** to the fine mesh because the series converges from below.',
        },
        tex: 'f_{h\\to0} = f_1 + \\frac{f_1 - f_2}{r^{p} - 1} = 243.1 + \\frac{6.7}{2.373} = 245.9\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'El error que le queda a la malla fina', en: 'The error remaining on the fine mesh' },
        text: {
          es: 'Compara: la malla gruesa, con 25 000 elementos, se equivocaba un 13 %. La malla fina, con 1.6 millones — **64 veces más cara** — se equivoca un 1.1 %. Y la extrapolación te da ese 1.1 % extra **gratis**, sin correr ninguna malla adicional.',
          en: 'Compare: the coarse mesh, with 25,000 elements, was 13 % off. The fine mesh, with 1.6 million — **64 times more expensive** — is 1.1 % off. And the extrapolation hands you that last 1.1 % **for free**, with no extra run.',
        },
        tex: '\\varepsilon_{ext} = \\frac{\\left| f_{h\\to0} - f_1 \\right|}{f_{h\\to0}} = \\frac{2.82}{245.9} = 1.15\\,\\%',
      },
      {
        title: { es: 'Cómo se reporta esto', en: 'How to report this' },
        text: {
          es: '«El esfuerzo de von Mises en el acuerdo crítico es **246 MPa**, extrapolado a malla nula desde tres mallas sistemáticas con $r = 2$ y un orden observado $p = 1.75$. El error de discretización residual de la malla fina es del 1.2 %.» Esa frase es verificación de solución completa, y cabe en dos líneas del informe.',
          en: '“Von Mises stress at the critical fillet is **246 MPa**, extrapolated to zero mesh size from three systematic meshes with $r = 2$ and an observed order $p = 1.75$. The residual discretisation error of the fine mesh is 1.2 %.” That sentence is a complete solution verification, and it fits in two lines of the report.',
        },
      },
      {
        title: { es: 'La advertencia obligatoria', en: 'The mandatory caveat' },
        text: {
          es: 'Este 1.2 % acota **sólo** el error de discretización. Si la carga que usaste tiene un ±25 % de incertidumbre, el esfuerzo real está entre 185 y 308 MPa, y perseguir el 1 % numérico era, en el mejor de los casos, higiene. En el peor, una distracción de lo que de verdad importaba.',
          en: 'This 1.2 % bounds **only** the discretisation error. If the load you used carries ±25 % uncertainty, the true stress lies between 185 and 308 MPa, and chasing the 1 % numerical figure was, at best, hygiene. At worst, a distraction from what actually mattered.',
        },
      },
    ],
    answer: {
      es: '$p = 1.75$ (razonable para tet10 con gradiente), $f_{h\\to0} = 245.9$ MPa, error residual de la malla fina **1.15 %**. La malla gruesa se equivocaba un 13 %.',
      en: '$p = 1.75$ (reasonable for tet10 with a gradient), $f_{h\\to0} = 245.9$ MPa, residual error of the fine mesh **1.15 %**. The coarse mesh was 13 % off.',
    },
    answerTex: 'p = 1.754, \\quad f_{h\\to0} = 245.9\\ \\mathrm{MPa}, \\quad \\varepsilon_{ext} = 1.15\\,\\%',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-valid-gci',
    moduleId: 'validation',
    lessonId: 'benchmarking',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Calcular el índice de convergencia de malla (GCI)',
      en: 'Computing the Grid Convergence Index (GCI)',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un segundo componente, mallado con hexaedros cuadráticos, da los siguientes esfuerzos en el punto crítico sobre tres mallas con $r = 2$. Calcula el GCI de la malla fina, comprueba que la serie está en el régimen asintótico y escribe el resultado como lo pondrías en un informe.',
          en: 'A second component, meshed with quadratic hexahedra, gives the following stresses at the critical point on three meshes with $r = 2$. Compute the fine-mesh GCI, confirm the series is in the asymptotic range, and write the result as you would put it in a report.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Malla', en: 'Mesh' },
          { es: 'Tamaño relativo', en: 'Relative size' },
          { es: '$\\sigma_{vM}$', en: '$\\sigma_{vM}$' },
        ],
        rows: [
          [{ es: '3 (gruesa)', en: '3 (coarse)' }, { es: '$4h$', en: '$4h$' }, { es: '180.0 MPa', en: '180.0 MPa' }],
          [{ es: '2 (media)', en: '2 (medium)' }, { es: '$2h$', en: '$2h$' }, { es: '186.0 MPa', en: '186.0 MPa' }],
          [{ es: '1 (fina)', en: '1 (fine)' }, { es: '$h$', en: '$h$' }, { es: '187.5 MPa', en: '187.5 MPa' }],
        ],
      },
    ],
    given: [
      { sym: 'f_1', value: '187.5\\,\\text{MPa}', desc: { es: 'Malla fina', en: 'Fine mesh' } },
      { sym: 'f_2', value: '186.0\\,\\text{MPa}', desc: { es: 'Malla media', en: 'Medium mesh' } },
      { sym: 'f_3', value: '180.0\\,\\text{MPa}', desc: { es: 'Malla gruesa', en: 'Coarse mesh' } },
      { sym: 'r', value: '2', desc: { es: 'Razón de refinamiento', en: 'Refinement ratio' } },
      { sym: 'F_s', value: '1.25', desc: { es: 'Factor de seguridad (tres mallas)', en: 'Safety factor (three meshes)' } },
    ],
    find: {
      es: '$p$, el valor extrapolado, $\\mathrm{GCI}_{21}$, $\\mathrm{GCI}_{32}$, la comprobación asintótica y el resultado reportable.',
      en: '$p$, the extrapolated value, $\\mathrm{GCI}_{21}$, $\\mathrm{GCI}_{32}$, the asymptotic check, and the reportable result.',
    },
    steps: [
      {
        title: { es: 'Orden observado', en: 'Observed order' },
        text: {
          es: 'Diferencias: $\\varepsilon_{21} = 1.5$ MPa y $\\varepsilon_{32} = 6.0$ MPa. La razón es exactamente 4, y con $r = 2$ eso da un orden limpio de 2 — exactamente el teórico de un hexaedro cuadrático en esfuerzos. Es un caso de libro, y conviene desconfiar un poco cuando salen así de redondos en la práctica.',
          en: 'Differences: $\\varepsilon_{21} = 1.5$ MPa and $\\varepsilon_{32} = 6.0$ MPa. The ratio is exactly 4, and with $r = 2$ that gives a clean order of 2 — precisely the theoretical value for a quadratic hexahedron in stress. A textbook case; be mildly suspicious when real data comes out this round.',
        },
        tex: 'p = \\frac{\\ln(6.0/1.5)}{\\ln 2} = \\frac{\\ln 4}{\\ln 2} = 2.00',
      },
      {
        title: { es: 'Valor extrapolado', en: 'Extrapolated value' },
        text: {
          es: 'Con $r^{p} = 4$, el denominador es 3. La corrección es pequeña precisamente porque la malla fina ya está cerca del límite.',
          en: 'With $r^{p} = 4$ the denominator is 3. The correction is small precisely because the fine mesh is already close to the limit.',
        },
        tex: 'f_{h\\to0} = 187.5 + \\frac{1.5}{4 - 1} = 188.0\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Errores relativos aproximados', en: 'Approximate relative errors' },
        text: {
          es: 'Son los que se miden directamente entre mallas consecutivas. Obsérvese que cada uno se normaliza con la malla **más fina** del par.',
          en: 'These are measured directly between consecutive meshes. Note that each is normalised by the **finer** mesh of the pair.',
        },
        tex: 'e_a^{21} = \\frac{1.5}{187.5} = 0.800\\,\\%, \\qquad e_a^{32} = \\frac{6.0}{186.0} = 3.226\\,\\%',
      },
      {
        title: { es: 'GCI de la malla fina', en: 'Fine-mesh GCI' },
        text: {
          es: 'Éste es **el número del informe**: la incertidumbre numérica del resultado que vas a presentar. El factor $F_s = 1.25$ es el que corresponde cuando se han usado tres mallas y se ha comprobado el régimen asintótico; con sólo dos mallas habría que usar 3.0 y el GCI se multiplicaría por 2.4.',
          en: 'This is **the number for the report**: the numerical uncertainty of the result you are going to present. The factor $F_s = 1.25$ applies when three meshes were used and the asymptotic range confirmed; with only two meshes you would use 3.0 and the GCI would be 2.4 times larger.',
        },
        tex: '\\mathrm{GCI}_{21} = \\frac{1.25 \\times 0.00800}{4 - 1} = 0.00333 = 0.33\\,\\%',
      },
      {
        title: { es: 'GCI del par grueso', en: 'Coarse-pair GCI' },
        text: {
          es: 'No se reporta, pero hace falta para la comprobación del paso siguiente, que es la que da validez a todo el procedimiento.',
          en: 'It is not reported, but it is needed for the next step’s check — the one that gives the whole procedure its validity.',
        },
        tex: '\\mathrm{GCI}_{32} = \\frac{1.25 \\times 0.03226}{3} = 0.01344 = 1.34\\,\\%',
      },
      {
        title: { es: 'Comprobación del régimen asintótico', en: 'Asymptotic range check' },
        text: {
          es: 'Con un 0.8 % de desviación respecto de 1, la serie **está** en el régimen asintótico: el error se comporta de verdad como $C h^{p}$ y el GCI es una estimación fiable. Si hubiera salido 1.4 o 0.6, el GCI estaría subestimando la incertidumbre real y la respuesta correcta sería añadir una cuarta malla, no reportar el número de todas formas.',
          en: 'At 0.8 % away from 1, the series **is** in the asymptotic range: the error genuinely behaves as $C h^{p}$ and the GCI is a reliable estimate. Had it come out at 1.4 or 0.6, the GCI would be underestimating the true uncertainty and the right response would be to add a fourth mesh, not to report the number anyway.',
        },
        tex: '\\frac{\\mathrm{GCI}_{32}}{r^{p}\\,\\mathrm{GCI}_{21}} = \\frac{0.01344}{4 \\times 0.00333} = 1.008 \\;\\approx\\; 1 \\quad \\checkmark',
      },
      {
        title: { es: 'El resultado, como se reporta', en: 'The result, as reported' },
        text: {
          es: 'En valor absoluto, $0.33\\,\\% \\times 187.5 = 0.62$ MPa. La frase del informe: «**El esfuerzo de von Mises en el punto crítico es $187.5 \\pm 0.6$ MPa** (GCI, $F_s = 1.25$, tres mallas con $r = 2$, orden observado $p = 2.00$, régimen asintótico confirmado con un cociente de 1.01). El valor extrapolado a malla nula es 188.0 MPa.»',
          en: 'In absolute terms, $0.33\\,\\% \\times 187.5 = 0.62$ MPa. The report sentence: “**Von Mises stress at the critical point is $187.5 \\pm 0.6$ MPa** (GCI, $F_s = 1.25$, three meshes with $r = 2$, observed order $p = 2.00$, asymptotic range confirmed at a ratio of 1.01). The zero-mesh extrapolated value is 188.0 MPa.”',
        },
        tex: '\\sigma = 187.5 \\pm 0.6\\ \\mathrm{MPa} \\quad (\\mathrm{GCI} = 0.33\\,\\%)',
      },
      {
        title: { es: 'Qué has comprado con esto', en: 'What you have bought' },
        text: {
          es: 'Tres corridas y veinte minutos de aritmética convierten «el software dijo 187.5 MPa» en una afirmación auditable con una banda de error justificada por un procedimiento publicado y adoptado por la ASME. Ningún revisor puede cuestionar ese número sin cuestionar el método, y el método no es tuyo: es el estándar.',
          en: 'Three runs and twenty minutes of arithmetic turn “the software said 187.5 MPa” into an auditable statement with an error band justified by a published, ASME-adopted procedure. No reviewer can challenge that number without challenging the method, and the method is not yours — it is the standard.',
        },
      },
    ],
    answer: {
      es: '$p = 2.00$, $f_{h\\to0} = 188.0$ MPa, $\\mathrm{GCI}_{21} = 0.33\\,\\%$, $\\mathrm{GCI}_{32} = 1.34\\,\\%$, cociente asintótico $= 1.008$ ✓. Resultado reportable: $\\sigma = 187.5 \\pm 0.6$ MPa.',
      en: '$p = 2.00$, $f_{h\\to0} = 188.0$ MPa, $\\mathrm{GCI}_{21} = 0.33\\,\\%$, $\\mathrm{GCI}_{32} = 1.34\\,\\%$, asymptotic ratio $= 1.008$ ✓. Reportable result: $\\sigma = 187.5 \\pm 0.6$ MPa.',
    },
    answerTex: '\\mathrm{GCI}_{21} = 0.33\\,\\% \\;\\Longrightarrow\\; \\sigma = 187.5 \\pm 0.6\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-valid-error-taxonomy',
    moduleId: 'validation',
    lessonId: 'sources-of-error',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 14,
    title: {
      es: 'Clasificar seis discrepancias',
      en: 'Classifying six discrepancies',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada situación, identifica la **familia de error** (modelado, discretización, numérico/redondeo, incertidumbre de entrada), di si se puede **reducir** o sólo **acotar**, y nombra la acción concreta que tomarías.',
          en: 'For each situation, identify the **error family** (modelling, discretisation, numerical/round-off, input uncertainty), say whether it can be **reduced** or only **bounded**, and name the concrete action you would take.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'El esfuerzo máximo pasa de 210 a 238 MPa al duplicar el número de elementos, y a 245 MPa al volver a duplicarlo.',
            en: 'Peak stress goes from 210 to 238 MPa when the element count is doubled, and to 245 MPa on doubling again.',
          },
          {
            es: 'El modelo supone el material lineal elástico, pero la simulación devuelve 420 MPa en una zona y el límite elástico del material es 350 MPa.',
            en: 'The model assumes linear elastic material, but the simulation returns 420 MPa in one region and the material’s yield strength is 350 MPa.',
          },
          {
            es: 'La carga de viento se tomó de una norma que da un valor característico con un período de retorno de 50 años; el valor real durante la vida de la estructura es desconocido.',
            en: 'The wind load was taken from a code giving a characteristic value with a 50-year return period; the real value over the structure’s life is unknown.',
          },
          {
            es: 'Un ensamblaje mezcla elementos de acero muy rígidos con elementos de una junta de silicona muy flexible. El solver avisa de un número de condición de $4\\times10^{12}$.',
            en: 'An assembly mixes very stiff steel elements with very flexible silicone gasket elements. The solver warns of a condition number of $4\\times10^{12}$.',
          },
          {
            es: 'Las cuatro caras de apoyo del soporte se empotraron por completo porque «va atornillado».',
            en: 'All four mounting faces of the bracket were fully fixed because “it is bolted down”.',
          },
          {
            es: 'El esfuerzo máximo se duplica cada vez que se refina la malla, sin estabilizarse nunca, y está localizado en una arista viva donde se eliminó un redondeo durante la simplificación del CAD.',
            en: 'Peak stress doubles on every mesh refinement, never settling, and sits on a sharp edge where a fillet was removed during CAD simplification.',
          },
        ],
      },
    ],
    find: {
      es: 'Familia de error, reducible o acotable, y acción concreta para cada uno de los seis casos.',
      en: 'Error family, reducible or boundable, and a concrete action for each of the six cases.',
    },
    hints: [
      {
        es: 'Pregúntate siempre primero: ¿esta discrepancia desaparecería si pudiera resolver mi modelo matemático **exactamente**? Si la respuesta es sí, es discretización o numérico. Si es no, es modelado o entrada.',
        en: 'Always ask first: would this discrepancy vanish if I could solve my mathematical model **exactly**? If yes, it is discretisation or numerical. If no, it is modelling or input.',
      },
      {
        es: 'El caso 6 tiene dos capas: lo que ves es un síntoma de discretización, pero la causa raíz está una etapa más arriba, en el modelo geométrico.',
        en: 'Case 6 has two layers: what you see looks like discretisation, but the root cause is one stage higher, in the geometric model.',
      },
      {
        es: 'Sólo una de las seis pertenece a la familia que **no se reduce con ningún esfuerzo numérico**.',
        en: 'Only one of the six belongs to the family that **no numerical effort reduces**.',
      },
      {
        es: 'Para el caso 1, la secuencia 210 → 238 → 245 contiene suficiente información para hacer algo más útil que seguir refinando a ciegas.',
        en: 'For case 1, the sequence 210 → 238 → 245 contains enough information to do something more useful than refining blindly.',
      },
    ],
    answer: {
      es: '**1. Discretización. Reducible.** La serie es monótona y decelerando: aplica extrapolación de Richardson y GCI en lugar de seguir refinando. Con $r \\approx 1.26$ en 3D para un $\\times 2$ de elementos, calcula $p$ y extrapola. **2. Modelado (constitutivo). Reducible cambiando la física.** La hipótesis lineal está violada; refinar la malla no arregla nada. Hay que rehacer con material elastoplástico ([Módulo 8](/learn/nonlinear)). **3. Incertidumbre de entrada. SÓLO ACOTABLE.** No existe cantidad de cómputo que la reduzca. La acción correcta es propagarla: corre los percentiles alto y bajo y reporta un intervalo, no un número. **4. Numérico (redondeo). Controlable.** El condicionamiento de $[K]$ consume 12 de los 16 dígitos de la doble precisión. Acciones: verificar que no hay elementos degenerados, revisar si la silicona necesita realmente malla propia, o usar un solver con escalado de la matriz. **5. Modelado (condiciones de frontera). Reducible.** Y es casi con seguridad el error dominante del modelo: un empotramiento perfecto en cuatro caras sobrerrestringe la pieza, crea esfuerzos artificiales y rigidiza todo el componente. Sustituye por modelos de tornillo con pretensión y contacto. **6. Modelado disfrazado de discretización. Reducible devolviendo el redondeo.** Es una singularidad de esfuerzo: el valor **no converge nunca**, por definición. Refinar es tirar horas. Hay que restituir el radio de acuerdo real y mallarlo, o evaluar el esfuerzo a una distancia estructural del vértice.',
      en: '**1. Discretisation. Reducible.** The series is monotone and decelerating: apply Richardson extrapolation and GCI rather than refining blindly. With $r \\approx 1.26$ in 3-D for a $\\times 2$ element count, compute $p$ and extrapolate. **2. Modelling (constitutive). Reducible by changing the physics.** The linear assumption is violated; refining the mesh fixes nothing. Redo it with an elastoplastic material ([Module 8](/learn/nonlinear)). **3. Input uncertainty. BOUNDABLE ONLY.** No amount of compute reduces it. The correct action is to propagate it: run the high and low percentiles and report an interval, not a number. **4. Numerical (round-off). Controllable.** The conditioning of $[K]$ eats 12 of double precision’s 16 digits. Actions: check for degenerate elements, question whether the silicone really needs its own mesh, or use a solver with matrix scaling. **5. Modelling (boundary conditions). Reducible.** And it is almost certainly the model’s dominant error: perfect fixity on four faces over-constrains the part, creates artificial stresses and stiffens the whole component. Replace with pretensioned bolt models and contact. **6. Modelling disguised as discretisation. Reducible by restoring the fillet.** It is a stress singularity: the value **never converges**, by definition. Refining wastes hours. Restore the real fillet radius and mesh it, or evaluate stress at a structural distance from the corner.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-valid-sensitivity',
    moduleId: 'validation',
    lessonId: 'optimization-sensitivity',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Sensibilidades normalizadas y dónde invertir el esfuerzo',
      en: 'Normalised sensitivities and where to spend your effort',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Has corrido un cribado OFAT sobre un soporte: cuatro parámetros, cada uno aumentado un 10 % respecto del diseño base, midiendo el esfuerzo de von Mises en el acuerdo crítico. El diseño base da $\\sigma_0 = 150.0$ MPa.',
          en: 'You ran an OFAT screening on a bracket: four parameters, each increased by 10 % from the baseline design, reading von Mises stress at the critical fillet. The baseline gives $\\sigma_0 = 150.0$ MPa.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Parámetro', en: 'Parameter' },
          { es: 'Perturbación', en: 'Perturbation' },
          { es: '$\\sigma$ resultante', en: 'Resulting $\\sigma$' },
          { es: 'Dispersión real del parámetro', en: 'Real spread of the parameter' },
        ],
        rows: [
          [
            { es: 'Carga aplicada $P$', en: 'Applied load $P$' },
            { es: '+10 %', en: '+10 %' },
            { es: '165.0 MPa', en: '165.0 MPa' },
            { es: '± 25 % (estimada, sin medir)', en: '± 25 % (estimated, unmeasured)' },
          ],
          [
            { es: 'Espesor de pared $t$', en: 'Wall thickness $t$' },
            { es: '+10 %', en: '+10 %' },
            { es: '137.5 MPa', en: '137.5 MPa' },
            { es: '± 5 % (tolerancia de fundición)', en: '± 5 % (casting tolerance)' },
          ],
          [
            { es: 'Radio del acuerdo $r$', en: 'Fillet radius $r$' },
            { es: '+10 %', en: '+10 %' },
            { es: '141.0 MPa', en: '141.0 MPa' },
            { es: '± 15 % (control de proceso)', en: '± 15 % (process control)' },
          ],
          [
            { es: 'Módulo de Young $E$', en: 'Young’s modulus $E$' },
            { es: '+10 %', en: '+10 %' },
            { es: '150.2 MPa', en: '150.2 MPa' },
            { es: '± 3 % (material certificado)', en: '± 3 % (certified material)' },
          ],
        ],
      },
    ],
    given: [
      { sym: '\\sigma_0', value: '150.0\\,\\text{MPa}', desc: { es: 'Esfuerzo del diseño base', en: 'Baseline design stress' } },
      { sym: '\\Delta x_i / x_i', value: '0.10', desc: { es: 'Perturbación relativa aplicada a cada parámetro', en: 'Relative perturbation applied to each parameter' } },
      { sym: 'u_{\\text{num}}', value: '0.4\\,\\%', desc: { es: 'Incertidumbre numérica del modelo (GCI)', en: 'Numerical uncertainty of the model (GCI)' } },
    ],
    find: {
      es: 'Las cuatro sensibilidades normalizadas, el ranking, la incertidumbre combinada del resultado y la recomendación práctica.',
      en: 'The four normalised sensitivities, the ranking, the combined uncertainty of the result, and the practical recommendation.',
    },
    hints: [
      {
        es: 'La sensibilidad normalizada es $S_i = (\\Delta\\sigma/\\sigma_0) / (\\Delta x_i / x_i)$. Como todas las perturbaciones son del 10 %, el denominador es siempre 0.10.',
        en: 'The normalised sensitivity is $S_i = (\\Delta\\sigma/\\sigma_0) / (\\Delta x_i / x_i)$. Since every perturbation is 10 %, the denominator is always 0.10.',
      },
      {
        es: 'El signo importa: un $S$ negativo significa que aumentar el parámetro **reduce** el esfuerzo, que es lo que esperas del espesor y del radio del acuerdo.',
        en: 'The sign matters: a negative $S$ means increasing the parameter **lowers** the stress, which is what you expect from thickness and fillet radius.',
      },
      {
        es: 'Para la incertidumbre combinada, la contribución de cada parámetro es $|S_i| \\times$ (su dispersión), y las contribuciones independientes se suman en cuadratura junto con la incertidumbre numérica.',
        en: 'For the combined uncertainty, each parameter contributes $|S_i| \\times$ (its spread), and independent contributions add in quadrature together with the numerical uncertainty.',
      },
      {
        es: 'Pregúntate por qué $E$ apenas mueve el esfuerzo. Piensa en qué depende realmente $\\sigma = P/A$ o $\\sigma = Mc/I$ en un componente de un solo material.',
        en: 'Ask yourself why $E$ barely moves the stress. Think about what $\\sigma = P/A$ or $\\sigma = Mc/I$ actually depends on in a single-material component.',
      },
    ],
    answer: {
      es: '**Sensibilidades:** $S_P = (+10.0\\,\\%)/(10\\,\\%) = +1.00$; $S_t = (-8.33\\,\\%)/(10\\,\\%) = -0.83$; $S_r = (-6.00\\,\\%)/(10\\,\\%) = -0.60$; $S_E = (+0.13\\,\\%)/(10\\,\\%) = +0.013$.\n\n**Ranking:** carga > espesor > radio ≫ módulo de Young.\n\n**Lectura física.** $S_P = 1.00$ exacto es la firma de un problema **lineal**: el esfuerzo es proporcional a la carga, ni más ni menos. $S_E \\approx 0$ confirma algo que mucha gente no espera: en un análisis estático lineal de un componente de un solo material, **el esfuerzo es prácticamente independiente de $E$** — $E$ gobierna los desplazamientos, no las tensiones. El pequeño residuo de 0.2 MPa procede del contacto y del efecto Poisson. Conclusión: gastar dinero en caracterizar $E$ con precisión es, para esta pregunta, dinero tirado.\n\n**Incertidumbre combinada:** contribuciones $|S_P| \\times 25\\,\\% = 25.0\\,\\%$; $|S_t| \\times 5\\,\\% = 4.2\\,\\%$; $|S_r| \\times 15\\,\\% = 9.0\\,\\%$; $|S_E| \\times 3\\,\\% = 0.04\\,\\%$; numérica $0.4\\,\\%$. En cuadratura: $\\sqrt{25.0^2 + 4.2^2 + 9.0^2 + 0.04^2 + 0.4^2} = 26.9\\,\\%$. El resultado reportable es $\\sigma = 150 \\pm 40$ MPa.\n\n**Recomendación.** El 86 % de la varianza viene de la carga. La acción de mayor valor no es refinar la malla (0.4 % de contribución), ni optimizar la geometría todavía: es **instrumentar o acotar mejor la carga de servicio**. Si consigues bajar su incertidumbre del ±25 % al ±10 %, la banda total cae del ±26.9 % al ±14.1 % — casi el doble de mejora que cualquier trabajo numérico posible. Y si no puedes medirla, entonces el diseño debe llevar un factor de seguridad que cubra ese ±25 %, y eso hay que escribirlo en el informe.',
      en: '**Sensitivities:** $S_P = (+10.0\\,\\%)/(10\\,\\%) = +1.00$; $S_t = (-8.33\\,\\%)/(10\\,\\%) = -0.83$; $S_r = (-6.00\\,\\%)/(10\\,\\%) = -0.60$; $S_E = (+0.13\\,\\%)/(10\\,\\%) = +0.013$.\n\n**Ranking:** load > thickness > fillet radius ≫ Young’s modulus.\n\n**Physical reading.** $S_P$ being exactly 1.00 is the signature of a **linear** problem: stress is proportional to load, no more and no less. $S_E \\approx 0$ confirms something many people do not expect: in a linear static analysis of a single-material component, **stress is practically independent of $E$** — $E$ governs displacements, not stresses. The small 0.2 MPa residue comes from contact and the Poisson effect. Conclusion: spending money to characterise $E$ precisely is, for this question, money wasted.\n\n**Combined uncertainty:** contributions $|S_P| \\times 25\\,\\% = 25.0\\,\\%$; $|S_t| \\times 5\\,\\% = 4.2\\,\\%$; $|S_r| \\times 15\\,\\% = 9.0\\,\\%$; $|S_E| \\times 3\\,\\% = 0.04\\,\\%$; numerical $0.4\\,\\%$. In quadrature: $\\sqrt{25.0^2 + 4.2^2 + 9.0^2 + 0.04^2 + 0.4^2} = 26.9\\,\\%$. The reportable result is $\\sigma = 150 \\pm 40$ MPa.\n\n**Recommendation.** 86 % of the variance comes from the load. The highest-value action is not refining the mesh (a 0.4 % contribution), nor optimising the geometry yet: it is **instrumenting or better bounding the service load**. Bringing its uncertainty from ±25 % to ±10 % drops the total band from ±26.9 % to ±14.1 % — nearly twice the improvement any numerical work could deliver. And if it cannot be measured, the design must carry a safety factor covering that ±25 %, and that must be written in the report.',
    },
  },
]
