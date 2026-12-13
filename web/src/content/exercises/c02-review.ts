import type { Exercise } from '../types'

/** Exercises for course module 2 (`review`). Ids are global — prefix them `c2-`. */
export const reviewExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c2-cantilever-reference',
    moduleId: 'review',
    lessonId: 'bending',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 15,
    title: { es: 'La viga en voladizo de referencia, completa', en: 'The reference cantilever, in full' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Esta es la viga que el curso usa como referencia de verificación. Calcula todos los valores que compararás con SOLIDWORKS: reacciones, flecha en la punta, tensión nominal en el empotramiento y tensión en una sección intermedia.',
          en: 'This is the beam the course uses as its verification reference. Compute every value you will compare with SOLIDWORKS: reactions, tip deflection, nominal stress at the wall and stress at an intermediate section.',
        },
      },
      {
        kind: 'figure',
        diagram: 'c2-cantilever-fbd',
        caption: { es: 'El voladizo de referencia y su diagrama de cuerpo libre.', en: 'The reference cantilever and its free-body diagram.' },
      },
    ],
    given: [
      { sym: 'L', value: '200\\ \\mathrm{mm}', desc: { es: 'Longitud', en: 'Length' } },
      { sym: 'b \\times h', value: '20 \\times 10\\ \\mathrm{mm}', desc: { es: 'Sección (altura en la dirección de la carga)', en: 'Section (depth in the load direction)' } },
      { sym: 'F', value: '100\\ \\mathrm{N}', desc: { es: 'Carga en la punta', en: 'Tip load' } },
      { sym: 'E', value: '200\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: '\\nu', value: '0.30', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' } },
    ],
    find: {
      es: '$R$, $M$, $I$, $\\delta$ en la punta, $\\sigma_{\\text{nom}}$ en el empotramiento y $\\sigma$ a 100 mm del empotramiento.',
      en: '$R$, $M$, $I$, tip $\\delta$, $\\sigma_{\\text{nom}}$ at the wall and $\\sigma$ at 100 mm from the wall.',
    },
    steps: [
      {
        title: { es: 'Reacciones', en: 'Reactions' },
        text: { es: 'Equilibrio vertical y de momentos respecto al empotramiento.', en: 'Vertical and moment equilibrium about the wall.' },
        tex: 'R = F = 100\\ \\mathrm{N}, \\qquad M = F L = 100 \\times 200 = 20\\,000\\ \\mathrm{N\\,mm}',
      },
      {
        title: { es: 'Momento de inercia', en: 'Second moment of area' },
        tex: 'I = \\frac{b h^3}{12} = \\frac{20 \\times 10^3}{12} = 1666.67\\ \\mathrm{mm^4}',
        text: { es: 'La altura es la dimensión en la dirección de la carga: va al cubo.', en: 'The depth is the dimension in the load direction: it is cubed.' },
      },
      {
        title: { es: 'Flecha en la punta', en: 'Tip deflection' },
        tex: '\\delta = \\frac{F L^3}{3 E I} = \\frac{100 \\times 8\\,000\\,000}{3 \\times 200\\,000 \\times 1666.67} = 0.800\\ \\mathrm{mm}',
        text: { es: '$\\delta/L = 0.4\\,\\%$: pequeños desplazamientos, el análisis lineal es adecuado.', en: '$\\delta/L = 0.4\\,\\%$: small displacements, linear analysis is adequate.' },
      },
      {
        title: { es: 'Tensión nominal en el empotramiento', en: 'Nominal stress at the wall' },
        tex: '\\sigma_{\\text{nom}} = \\frac{M c}{I} = \\frac{20\\,000 \\times 5}{1666.67} = 60\\ \\mathrm{MPa}',
        text: { es: 'Muy por debajo del límite elástico de un acero común (≈ 250 MPa).', en: 'Well below the yield strength of a common steel (≈ 250 MPa).' },
      },
      {
        title: { es: 'Tensión a 100 mm del empotramiento', en: 'Stress at 100 mm from the wall' },
        text: {
          es: 'El momento decrece linealmente hacia la punta: $M(x) = F(L - x)$. Esta sección está lejos de la singularidad del borde empotrado: es la mejor para comparar con la simulación.',
          en: 'The moment decreases linearly towards the tip: $M(x) = F(L - x)$. This section is far from the singularity at the fixed edge: it is the best one to compare with the simulation.',
        },
        tex: '\\sigma(100) = \\frac{100 \\times 100 \\times 5}{1666.67} = 30\\ \\mathrm{MPa}',
      },
      {
        title: { es: '¿Importa el cortante?', en: 'Does shear matter?' },
        text: {
          es: 'La tensión cortante media máxima en una sección rectangular es $1.5\\,V/A = 1.5 \\times 100/200 = 0.75$ MPa, frente a 60 MPa de flexión. La viga es esbelta ($L/h = 20$): Euler–Bernoulli es adecuada y el sólido 3D debería dar una flecha muy cercana.',
          en: 'The maximum shear stress in a rectangular section is $1.5\\,V/A = 1.5 \\times 100/200 = 0.75$ MPa, against 60 MPa from bending. The beam is slender ($L/h = 20$): Euler–Bernoulli is adequate and the 3-D solid should give a very close deflection.',
        },
      },
    ],
    answer: {
      es: '$R = 100$ N, $M = 20\\,000$ N·mm, $I = 1666.67$ mm⁴, $\\delta = 0.800$ mm, $\\sigma_{\\text{nom}} = 60$ MPa, $\\sigma(100\\ \\text{mm}) = 30$ MPa.',
      en: '$R = 100$ N, $M = 20\\,000$ N·mm, $I = 1666.67$ mm⁴, $\\delta = 0.800$ mm, $\\sigma_{\\text{nom}} = 60$ MPa, $\\sigma(100\\ \\text{mm}) = 30$ MPa.',
    },
    answerTex: '\\delta = 0.800\\ \\mathrm{mm}, \\quad \\sigma_{\\text{nom}} = 60\\ \\mathrm{MPa}, \\quad R = 100\\ \\mathrm{N}, \\quad M = 20\\,000\\ \\mathrm{N\\,mm}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c2-pure-bending',
    moduleId: 'review',
    lessonId: 'bending',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Flexión pura en una barra de aluminio', en: 'Pure bending in an aluminium bar' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de aluminio de sección 25 mm de ancho por 50 mm de altura se ensaya en flexión de cuatro puntos: dos cargas de 3 kN, cada una a 150 mm de su apoyo. Calcula el momento en el tramo central, la tensión máxima, el radio de curvatura y la deformación unitaria en la fibra inferior.',
          en: 'An aluminium bar with a 25 mm wide by 50 mm deep section is tested in four-point bending: two 3 kN loads, each 150 mm from its support. Compute the moment in the central span, the maximum stress, the radius of curvature and the strain in the bottom fibre.',
        },
      },
      {
        kind: 'figure',
        diagram: 'c2-pure-bending',
        caption: { es: 'Esquema de flexión en cuatro puntos.', en: 'Four-point bending layout.' },
      },
    ],
    given: [
      { sym: 'P', value: '3\\ \\mathrm{kN}', desc: { es: 'Cada carga', en: 'Each load' } },
      { sym: 'a', value: '150\\ \\mathrm{mm}', desc: { es: 'Distancia de cada carga a su apoyo', en: 'Distance from each load to its support' } },
      { sym: 'b \\times h', value: '25 \\times 50\\ \\mathrm{mm}', desc: { es: 'Sección', en: 'Section' } },
      { sym: 'E', value: '70\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young del aluminio', en: 'Aluminium Young’s modulus' } },
    ],
    find: {
      es: '$M$, $\\sigma_{\\max}$, $\\rho$ y $\\varepsilon$ en la fibra inferior.',
      en: '$M$, $\\sigma_{\\max}$, $\\rho$ and $\\varepsilon$ in the bottom fibre.',
    },
    steps: [
      {
        title: { es: 'Reacciones y momento', en: 'Reactions and moment' },
        text: {
          es: 'Por simetría, cada apoyo reacciona con 3000 N. Entre las cargas, el cortante es $3000 - 3000 = 0$ y el momento es constante.',
          en: 'By symmetry, each support reacts with 3000 N. Between the loads, shear is $3000 - 3000 = 0$ and the moment is constant.',
        },
        tex: 'M = P\\,a = 3000 \\times 150 = 450\\,000\\ \\mathrm{N\\,mm}',
      },
      {
        title: { es: 'Momento de inercia', en: 'Second moment of area' },
        tex: 'I = \\frac{25 \\times 50^3}{12} = 260\\,416.7\\ \\mathrm{mm^4}, \\qquad c = 25\\ \\mathrm{mm}',
        text: { es: 'La altura de 50 mm está en la dirección de las cargas: es la que va al cubo.', en: 'The 50 mm depth is in the load direction: it is the one that gets cubed.' },
      },
      {
        title: { es: 'Tensión máxima', en: 'Maximum stress' },
        tex: '\\sigma_{\\max} = \\frac{450\\,000 \\times 25}{260\\,416.7} = 43.2\\ \\mathrm{MPa}',
        text: { es: 'Tracción en la fibra inferior, compresión en la superior, cero en el eje neutro.', en: 'Tension in the bottom fibre, compression in the top one, zero at the neutral axis.' },
      },
      {
        title: { es: 'Radio de curvatura', en: 'Radius of curvature' },
        tex: '\\rho = \\frac{E I}{M} = \\frac{70\\,000 \\times 260\\,416.7}{450\\,000} = 40\\,509\\ \\mathrm{mm} \\approx 40.5\\ \\mathrm{m}',
        text: { es: 'Un radio de unos 40 m: la barra se curva muy poco, como corresponde a deformaciones pequeñas.', en: 'A radius of about 40 m: the bar curves very little, as expected for small strains.' },
      },
      {
        title: { es: 'Deformación unitaria y comprobación cruzada', en: 'Strain and cross-check' },
        tex: '\\varepsilon = \\frac{c}{\\rho} = \\frac{25}{40\\,509} = 6.17 \\times 10^{-4}, \\qquad E\\,\\varepsilon = 43.2\\ \\mathrm{MPa}\\ \\checkmark',
        text: {
          es: 'Dos caminos independientes dan la misma tensión. Si en una simulación lees la deformación unitaria en la fibra inferior del tramo central, debe acercarse a este valor.',
          en: 'Two independent routes give the same stress. If you read the strain in the bottom fibre of the central span in a simulation, it should approach this value.',
        },
      },
    ],
    answer: {
      es: '$M = 450\\,000$ N·mm, $\\sigma_{\\max} = 43.2$ MPa, $\\rho \\approx 40.5$ m, $\\varepsilon = 6.17 \\times 10^{-4}$.',
      en: '$M = 450\\,000$ N·mm, $\\sigma_{\\max} = 43.2$ MPa, $\\rho \\approx 40.5$ m, $\\varepsilon = 6.17 \\times 10^{-4}$.',
    },
    answerTex: 'M = 450\\,000\\ \\mathrm{N\\,mm}, \\quad \\sigma_{\\max} = 43.2\\ \\mathrm{MPa}, \\quad \\rho \\approx 40.5\\ \\mathrm{m}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c2-solve-3x3',
    moduleId: 'review',
    lessonId: 'matrices',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Sistema de 3 × 3 de tres resortes distintos', en: '3 × 3 system of three different springs' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Tres resortes en serie, $k_1 = 2000$, $k_2 = 1000$ y $k_3 = 500$ N/mm, cuelgan de una pared; en el extremo libre actúan 400 N. El sistema ya está planteado (lo construirás tú en el Módulo 5). Resuélvelo por eliminación y verifica el resultado con un razonamiento físico.',
          en: 'Three springs in series, $k_1 = 2000$, $k_2 = 1000$ and $k_3 = 500$ N/mm, hang from a wall; 400 N act at the free end. The system is already set up (you will build it yourself in Module 5). Solve it by elimination and verify the result with a physical argument.',
        },
      },
      {
        kind: 'math',
        tex: '\\begin{bmatrix} 3000 & -1000 & 0 \\\\ -1000 & 1500 & -500 \\\\ 0 & -500 & 500 \\end{bmatrix}\\begin{Bmatrix} u_1 \\\\ u_2 \\\\ u_3 \\end{Bmatrix} = \\begin{Bmatrix} 0 \\\\ 0 \\\\ 400 \\end{Bmatrix}',
      },
    ],
    find: {
      es: 'Los desplazamientos $u_1$, $u_2$, $u_3$ en mm.',
      en: 'The displacements $u_1$, $u_2$, $u_3$ in mm.',
    },
    steps: [
      {
        title: { es: 'Elimina $u_1$ de la fila 2', en: 'Eliminate $u_1$ from row 2' },
        text: { es: 'Fila 2 + (1000/3000) × fila 1.', en: 'Row 2 + (1000/3000) × row 1.' },
        tex: '(1500 - 333.3)\\,u_2 - 500\\,u_3 = 0 \\;\\Rightarrow\\; 1166.7\\,u_2 - 500\\,u_3 = 0',
      },
      {
        title: { es: 'Elimina $u_2$ de la fila 3', en: 'Eliminate $u_2$ from row 3' },
        text: { es: 'Fila 3 + (500/1166.7) × nueva fila 2.', en: 'Row 3 + (500/1166.7) × new row 2.' },
        tex: '(500 - 214.3)\\,u_3 = 400 \\;\\Rightarrow\\; u_3 = \\frac{400}{285.7} = 1.40\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Sustitución hacia atrás', en: 'Back substitution' },
        tex: 'u_2 = \\frac{500 \\times 1.40}{1166.7} = 0.60\\ \\mathrm{mm}, \\qquad u_1 = \\frac{1000 \\times 0.60}{3000} = 0.20\\ \\mathrm{mm}',
        text: { es: 'Despeja de abajo hacia arriba: la fila 2 modificada da $u_2$ y la fila 1 da $u_1$.', en: 'Solve from the bottom up: the modified row 2 gives $u_2$ and row 1 gives $u_1$.' },
      },
      {
        title: { es: 'Verificación física', en: 'Physical check' },
        text: {
          es: 'En serie, cada resorte lleva los 400 N. Sus alargamientos son $400/2000 = 0.2$, $400/1000 = 0.4$ y $400/500 = 0.8$ mm; acumulados: 0.2, 0.6 y 1.4 mm. ✓ El resorte más blando se estira más.',
          en: 'In series, each spring carries the 400 N. Their elongations are $400/2000 = 0.2$, $400/1000 = 0.4$ and $400/500 = 0.8$ mm; accumulated: 0.2, 0.6 and 1.4 mm. ✓ The softest spring stretches most.',
        },
      },
      {
        title: { es: 'Verificación algebraica', en: 'Algebraic check' },
        tex: '3000(0.2) - 1000(0.6) = 0, \\quad -1000(0.2) + 1500(0.6) - 500(1.4) = 0, \\quad -500(0.6) + 500(1.4) = 400\\ \\checkmark',
        text: { es: 'Sustituir en las tres ecuaciones es la forma de verificar cualquier solución.', en: 'Substituting into all three equations is the way to verify any solution.' },
      },
    ],
    answer: {
      es: '$u_1 = 0.20$ mm, $u_2 = 0.60$ mm, $u_3 = 1.40$ mm.',
      en: '$u_1 = 0.20$ mm, $u_2 = 0.60$ mm, $u_3 = 1.40$ mm.',
    },
    answerTex: '\\{u\\} = \\{0.20,\\ 0.60,\\ 1.40\\}\\ \\mathrm{mm}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c2-unit-trap',
    moduleId: 'review',
    lessonId: 'equilibrium-units',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 8,
    title: { es: 'La trampa GPa–MPa', en: 'The GPa–MPa trap' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de acero de 300 mm y 50 mm² de sección soporta 5 kN de tracción. La ficha del material dice $E = 210$ GPa. Un estudiante escribe 210 en un campo que el programa interpreta en MPa. Calcula el alargamiento correcto, el que obtendrá el estudiante y la tensión en ambos casos.',
          en: 'A 300 mm steel bar with a 50 mm² section carries 5 kN in tension. The material datasheet says $E = 210$ GPa. A student types 210 into a field the program reads in MPa. Compute the correct elongation, the one the student will get, and the stress in both cases.',
        },
      },
    ],
    find: {
      es: 'El alargamiento correcto, el erróneo y las tensiones.',
      en: 'The correct elongation, the wrong one and the stresses.',
    },
    hints: [
      { es: '210 GPa = 210 000 MPa.', en: '210 GPa = 210 000 MPa.' },
      { es: '$\\delta = FL/(EA)$ con $F = 5000$ N. Haz el cálculo con $E = 210\\,000$ y con $E = 210$.', en: '$\\delta = FL/(EA)$ with $F = 5000$ N. Compute it with $E = 210\\,000$ and with $E = 210$.' },
      { es: '¿La tensión $F/A$ depende de $E$?', en: 'Does the stress $F/A$ depend on $E$?' },
    ],
    answer: {
      es: 'Correcto: $\\delta = 0.143$ mm. Con el error: $\\delta = 143$ mm (1000 veces más). La tensión es 100 MPa en ambos casos: por eso mirar solo tensiones no detecta el error.',
      en: 'Correct: $\\delta = 0.143$ mm. With the mistake: $\\delta = 143$ mm (1000 times more). The stress is 100 MPa in both cases: that is why looking only at stresses doesn’t catch the error.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c2-beam-reactions',
    moduleId: 'review',
    lessonId: 'equilibrium-units',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 10,
    title: { es: 'Reacciones de una viga con dos cargas', en: 'Reactions of a beam with two loads' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una viga simplemente apoyada de 3000 mm tiene un apoyo articulado en A ($x = 0$) y uno deslizante en B ($x = 3000$ mm). Soporta 4 kN en $x = 1000$ mm y 2 kN en $x = 2500$ mm, ambas hacia abajo.',
          en: 'A 3000 mm simply supported beam has a pin at A ($x = 0$) and a roller at B ($x = 3000$ mm). It carries 4 kN at $x = 1000$ mm and 2 kN at $x = 2500$ mm, both downward.',
        },
      },
    ],
    find: {
      es: 'Las reacciones $R_A$ y $R_B$ y el momento flector máximo.',
      en: 'The reactions $R_A$ and $R_B$ and the maximum bending moment.',
    },
    hints: [
      { es: 'Toma momentos respecto a A para obtener $R_B$ directamente.', en: 'Take moments about A to get $R_B$ directly.' },
      { es: 'Comprueba con momentos respecto a B, no solo con la suma de fuerzas.', en: 'Check with moments about B, not just the sum of forces.' },
      { es: 'El momento máximo está bajo una de las cargas: calcula $M$ en $x = 1000$ y en $x = 2500$ mm.', en: 'The maximum moment is under one of the loads: compute $M$ at $x = 1000$ and at $x = 2500$ mm.' },
    ],
    answer: {
      es: '$R_A = 3000$ N y $R_B = 3000$ N. $M(1000) = 3\\times10^6$ N·mm y $M(2500) = 1.5\\times10^6$ N·mm: el máximo es $3\\times10^6$ N·mm (3 kN·m) bajo la carga de 4 kN.',
      en: '$R_A = 3000$ N and $R_B = 3000$ N. $M(1000) = 3\\times10^6$ N·mm and $M(2500) = 1.5\\times10^6$ N·mm: the maximum is $3\\times10^6$ N·mm (3 kN·m) under the 4 kN load.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c2-aluminium-tie',
    moduleId: 'review',
    lessonId: 'stress-strain',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 10,
    title: { es: 'El mismo tensor, en aluminio', en: 'The same tie rod, in aluminium' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Repite el tensor de la lección (12 mm de diámetro, 1200 mm, 15 kN) con una aleación de aluminio de $E = 70\\,000$ MPa y límite elástico de 240 MPa (valor ilustrativo). Antes de calcular, predice qué cambia y qué no.',
          en: 'Redo the lesson’s tie rod (12 mm diameter, 1200 mm, 15 kN) with an aluminium alloy of $E = 70\\,000$ MPa and 240 MPa yield strength (illustrative value). Before computing, predict what changes and what doesn’t.',
        },
      },
    ],
    find: {
      es: 'La tensión, el alargamiento y el factor de seguridad frente a fluencia.',
      en: 'The stress, the elongation and the factor of safety against yield.',
    },
    hints: [
      { es: 'La tensión $F/A$ no depende del material.', en: 'The stress $F/A$ doesn’t depend on the material.' },
      { es: 'El alargamiento es inversamente proporcional a $E$: compara 200 000 con 70 000.', en: 'Elongation is inversely proportional to $E$: compare 200 000 with 70 000.' },
    ],
    answer: {
      es: '$\\sigma = 132.6$ MPa (igual que en acero); $\\delta = 2.27$ mm (unas 2.9 veces más); factor de seguridad $240/132.6 = 1.81$.',
      en: '$\\sigma = 132.6$ MPa (same as in steel); $\\delta = 2.27$ mm (about 2.9 times more); factor of safety $240/132.6 = 1.81$.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c2-singular-spring',
    moduleId: 'review',
    lessonId: 'matrices',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 10,
    title: { es: 'Un resorte sin apoyos', en: 'A spring with no supports' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un resorte de $k = 500$ N/mm une los nodos 1 y 2. Nada lo sujeta. Se aplican $-200$ N en el nodo 1 y $+200$ N en el nodo 2 (fuerzas que se equilibran entre sí).',
          en: 'A spring with $k = 500$ N/mm joins nodes 1 and 2. Nothing holds it. $-200$ N is applied at node 1 and $+200$ N at node 2 (forces that balance each other).',
        },
      },
      {
        kind: 'math',
        tex: '\\begin{bmatrix} 500 & -500 \\\\ -500 & 500 \\end{bmatrix}\\begin{Bmatrix} u_1 \\\\ u_2 \\end{Bmatrix} = \\begin{Bmatrix} -200 \\\\ 200 \\end{Bmatrix}',
      },
    ],
    find: {
      es: 'El determinante, si existe solución única, qué solución tiene el sistema si fijas $u_1 = 0$, y el significado físico.',
      en: 'The determinant, whether a unique solution exists, the solution if you fix $u_1 = 0$, and the physical meaning.',
    },
    hints: [
      { es: '$\\det = 500 \\cdot 500 - (-500)(-500)$.', en: '$\\det = 500 \\cdot 500 - (-500)(-500)$.' },
      { es: 'Prueba $u_1 = 0,\\ u_2 = 0.4$ y luego $u_1 = 1,\\ u_2 = 1.4$. ¿Ambos cumplen?', en: 'Try $u_1 = 0,\\ u_2 = 0.4$ and then $u_1 = 1,\\ u_2 = 1.4$. Do both satisfy it?' },
      { es: 'Si $u_1 = 0$, solo queda la segunda ecuación: $500\\,u_2 = 200$.', en: 'If $u_1 = 0$, only the second equation remains: $500\\,u_2 = 200$.' },
    ],
    answer: {
      es: '$\\det = 0$: no hay solución única. Cualquier par con $u_2 - u_1 = 0.4$ mm sirve: el resorte se estira 0.4 mm pero puede estar en cualquier posición (movimiento de cuerpo rígido). Fijando $u_1 = 0$, $u_2 = 0.4$ mm. Un solo apoyo basta; más apoyos sobrerrestringirían.',
      en: '$\\det = 0$: no unique solution. Any pair with $u_2 - u_1 = 0.4$ mm works: the spring stretches 0.4 mm but can sit anywhere (rigid-body motion). Fixing $u_1 = 0$ gives $u_2 = 0.4$ mm. One support is enough; more would over-constrain.',
    },
  },
]
