import type { Exercise } from '../types'

/**
 * Exercises for course module 4 (`bar-1d`). Ids are global - prefix them `c4-`.
 * Every number was computed with exact fractions in Python and re-checked by
 * equilibrium. Units: N, mm, MPa.
 */
export const bar1dExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c4-single-element',
    moduleId: 'bar-1d',
    lessonId: 'bar-element',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 10,
    title: { es: 'Una barra de aluminio con un solo elemento', en: 'An aluminium bar with a single element' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de aluminio está fija en el nodo 1 y recibe una fuerza de tracción en el nodo 2. Modélala con **un** elemento barra, plantea el sistema $[k]\\{u\\} = \\{f\\}$, impón el apoyo y resuelve.',
          en: 'An aluminium bar is fixed at node 1 and takes a tensile force at node 2. Model it with **one** bar element, write the system $[k]\\{u\\} = \\{f\\}$, impose the support and solve.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '70\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young del aluminio', en: 'Young’s modulus of aluminium' } },
      { sym: 'A', value: '150\\ \\mathrm{mm^2}', desc: { es: 'Área de la sección', en: 'Cross-sectional area' } },
      { sym: 'L', value: '600\\ \\mathrm{mm}', desc: { es: 'Longitud', en: 'Length' } },
      { sym: 'F', value: '6\\ \\mathrm{kN}', desc: { es: 'Fuerza de tracción en el nodo 2', en: 'Tensile force at node 2' } },
    ],
    find: {
      es: 'La rigidez $k$, el desplazamiento $u_2$, la deformación $\\varepsilon$, el esfuerzo $\\sigma$ y la reacción $R_1$.',
      en: 'The stiffness $k$, the displacement $u_2$, the strain $\\varepsilon$, the stress $\\sigma$ and the reaction $R_1$.',
    },
    steps: [
      {
        title: { es: 'Rigidez', en: 'Stiffness' },
        text: { es: 'Unidades N, mm, MPa: $k$ sale en N/mm.', en: 'Units N, mm, MPa: $k$ comes out in N/mm.' },
        tex: 'k = \\frac{EA}{L} = \\frac{70\\,000 \\times 150}{600} = 17\\,500\\ \\mathrm{N/mm}',
      },
      {
        title: { es: 'Sistema con el apoyo', en: 'System with the support' },
        text: {
          es: '$u_1 = 0$ es dato; la fuerza en el nodo 1 es la reacción desconocida.',
          en: '$u_1 = 0$ is known; the force at node 1 is the unknown reaction.',
        },
        tex: '17\\,500\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}\\begin{Bmatrix} 0 \\\\ u_2 \\end{Bmatrix} = \\begin{Bmatrix} R_1 \\\\ 6000 \\end{Bmatrix}',
      },
      {
        title: { es: 'Desplazamiento', en: 'Displacement' },
        text: { es: 'Con la segunda fila.', en: 'From the second row.' },
        tex: 'u_2 = \\frac{6000}{17\\,500} = 0.3429\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Deformación y esfuerzo', en: 'Strain and stress' },
        text: {
          es: 'Comprobación: $F/A = 6000/150 = 40$ MPa ✓. Es mucho menor que el límite elástico de las aleaciones de aluminio estructurales, así que el modelo lineal es razonable.',
          en: 'Check: $F/A = 6000/150 = 40$ MPa ✓. It is far below the yield strength of structural aluminium alloys, so the linear model is reasonable.',
        },
        tex: '\\varepsilon = \\frac{0.3429}{600} = 5.71\\times10^{-4}, \\qquad \\sigma = 70\\,000 \\times 5.71\\times10^{-4} = 40\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Reacción y equilibrio', en: 'Reaction and equilibrium' },
        text: {
          es: 'Primera fila. $R_1 + F = -6000 + 6000 = 0$ ✓.',
          en: 'First row. $R_1 + F = -6000 + 6000 = 0$ ✓.',
        },
        tex: 'R_1 = 17\\,500\\,(0 - 0.3429) = -6000\\ \\mathrm{N}',
      },
    ],
    answer: {
      es: '$k = 17\\,500$ N/mm, $u_2 = 0.343$ mm, $\\varepsilon = 5.71\\times10^{-4}$, $\\sigma = 40$ MPa, $R_1 = -6000$ N.',
      en: '$k = 17\\,500$ N/mm, $u_2 = 0.343$ mm, $\\varepsilon = 5.71\\times10^{-4}$, $\\sigma = 40$ MPa, $R_1 = -6000$ N.',
    },
    answerTex: 'u_2 = 0.343\\ \\mathrm{mm}, \\quad \\sigma = 40\\ \\mathrm{MPa}, \\quad R_1 = -6000\\ \\mathrm{N}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c4-fixed-fixed-bar',
    moduleId: 'bar-1d',
    lessonId: 'stepped-bar',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: { es: 'Barra bimetálica empotrada en ambos extremos', en: 'Bimetallic bar fixed at both ends' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un tramo de acero (nodos 1–2) y uno de aluminio (nodos 2–3) están unidos en el nodo 2 y empotrados en ambos extremos. En la unión actúa una fuerza $P$ hacia la derecha. Con estática sola no puedes resolverlo (es hiperestático); con el MEF el procedimiento es el mismo de siempre.',
          en: 'A steel segment (nodes 1–2) and an aluminium segment (nodes 2–3) are joined at node 2 and fixed at both ends. A force $P$ acts to the right at the joint. Statics alone cannot solve it (it is statically indeterminate); with FEM the procedure is the usual one.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Suponemos que el tramo comprimido está guiado lateralmente y no puede pandear.',
          en: 'We assume the compressed segment is laterally guided and cannot buckle.',
        },
      },
    ],
    given: [
      { sym: 'E_1,\\ A_1,\\ L_1', value: '200\\,000\\ \\mathrm{MPa},\\ 300\\ \\mathrm{mm^2},\\ 400\\ \\mathrm{mm}', desc: { es: 'Tramo de acero (1–2)', en: 'Steel segment (1–2)' } },
      { sym: 'E_2,\\ A_2,\\ L_2', value: '70\\,000\\ \\mathrm{MPa},\\ 600\\ \\mathrm{mm^2},\\ 300\\ \\mathrm{mm}', desc: { es: 'Tramo de aluminio (2–3)', en: 'Aluminium segment (2–3)' } },
      { sym: 'P', value: '50\\ \\mathrm{kN}', desc: { es: 'Fuerza en el nodo 2, hacia $+x$', en: 'Force at node 2, towards $+x$' } },
    ],
    find: {
      es: 'El desplazamiento de la unión, el esfuerzo en cada tramo y las dos reacciones.',
      en: 'The displacement of the joint, the stress in each segment and both reactions.',
    },
    steps: [
      {
        title: { es: 'Rigideces', en: 'Stiffnesses' },
        text: { es: 'Una por elemento.', en: 'One per element.' },
        tex: 'k_1 = \\frac{200\\,000 \\times 300}{400} = 150\\,000\\ \\mathrm{N/mm}, \\qquad k_2 = \\frac{70\\,000 \\times 600}{300} = 140\\,000\\ \\mathrm{N/mm}',
      },
      {
        title: { es: 'Ensamblaje', en: 'Assembly' },
        text: {
          es: 'En el nodo 2 se suman las dos rigideces.',
          en: 'Both stiffnesses add at node 2.',
        },
        tex: '\\begin{bmatrix} 150\\,000 & -150\\,000 & 0 \\\\ -150\\,000 & 290\\,000 & -140\\,000 \\\\ 0 & -140\\,000 & 140\\,000 \\end{bmatrix}\\begin{Bmatrix} 0 \\\\ u_2 \\\\ 0 \\end{Bmatrix} = \\begin{Bmatrix} R_1 \\\\ 50\\,000 \\\\ R_3 \\end{Bmatrix}',
      },
      {
        title: { es: 'Resolver', en: 'Solve' },
        text: {
          es: 'Solo queda libre $u_2$: la fila 2 basta. Físicamente, los dos tramos actúan como dos resortes **en paralelo** sobre el nodo 2.',
          en: 'Only $u_2$ is free: row 2 is enough. Physically, both segments act as two springs **in parallel** on node 2.',
        },
        tex: 'u_2 = \\frac{50\\,000}{290\\,000} = 0.1724\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Esfuerzos', en: 'Stresses' },
        text: {
          es: 'El acero se alarga (tracción) y el aluminio se acorta (compresión).',
          en: 'The steel lengthens (tension) and the aluminium shortens (compression).',
        },
        tex: '\\sigma_1 = 200\\,000\\,\\frac{0.1724 - 0}{400} = +86.2\\ \\mathrm{MPa}, \\qquad \\sigma_2 = 70\\,000\\,\\frac{0 - 0.1724}{300} = -40.2\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Reacciones', en: 'Reactions' },
        text: {
          es: 'Filas 1 y 3. Ambas apuntan hacia $-x$ y entre las dos equilibran $P$: $-25\\,862 - 24\\,138 + 50\\,000 = 0$ ✓. El tramo más rígido (acero) se lleva algo más de la mitad de la carga.',
          en: 'Rows 1 and 3. Both point towards $-x$ and together they balance $P$: $-25\\,862 - 24\\,138 + 50\\,000 = 0$ ✓. The stiffer segment (steel) takes slightly more than half the load.',
        },
        tex: 'R_1 = -150\\,000 \\times 0.1724 = -25\\,862\\ \\mathrm{N}, \\qquad R_3 = -140\\,000 \\times 0.1724 = -24\\,138\\ \\mathrm{N}',
      },
    ],
    answer: {
      es: '$u_2 = 0.172$ mm; $\\sigma_{acero} = +86.2$ MPa, $\\sigma_{Al} = -40.2$ MPa; $R_1 = -25.9$ kN, $R_3 = -24.1$ kN.',
      en: '$u_2 = 0.172$ mm; $\\sigma_{steel} = +86.2$ MPa, $\\sigma_{Al} = -40.2$ MPa; $R_1 = -25.9$ kN, $R_3 = -24.1$ kN.',
    },
    answerTex: 'u_2 = 0.172\\ \\mathrm{mm}, \\quad R_1 = -25.9\\ \\mathrm{kN}, \\quad R_3 = -24.1\\ \\mathrm{kN}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c4-distributed-two-elements',
    moduleId: 'bar-1d',
    lessonId: 'distributed-load',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: { es: 'Barra colgante con carga uniforme: dos elementos', en: 'Hanging bar with a uniform load: two elements' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra vertical cuelga de su extremo superior (nodo 1) y soporta una carga axial uniforme $q$ hacia abajo a lo largo de toda su longitud (valor ilustrativo). Toma el eje $x$ hacia abajo. Modélala con dos elementos iguales y compara con la solución exacta.',
          en: 'A vertical bar hangs from its top end (node 1) and carries a uniform axial load $q$ downwards along its whole length (illustrative value). Take the $x$ axis pointing down. Model it with two equal elements and compare with the exact solution.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '2000\\ \\mathrm{mm}', desc: { es: 'Longitud total', en: 'Total length' } },
      { sym: 'A', value: '50\\ \\mathrm{mm^2}', desc: { es: 'Área', en: 'Area' } },
      { sym: 'E', value: '200\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: 'q', value: '5\\ \\mathrm{N/mm}', desc: { es: 'Carga axial uniforme', en: 'Uniform axial load' } },
    ],
    find: {
      es: 'Los desplazamientos nodales, el esfuerzo en cada elemento, la reacción y el error del esfuerzo máximo.',
      en: 'The nodal displacements, the stress in each element, the reaction and the error in the peak stress.',
    },
    steps: [
      {
        title: { es: 'Elementos y cargas nodales', en: 'Elements and nodal loads' },
        text: {
          es: '$L_e = 1000$ mm. Cada elemento lleva $qL_e = 5000$ N, mitad a cada nodo; el nodo 2 recibe aporte de los dos.',
          en: '$L_e = 1000$ mm. Each element carries $qL_e = 5000$ N, half to each node; node 2 receives from both.',
        },
        tex: 'k = \\frac{200\\,000 \\times 50}{1000} = 10\\,000\\ \\mathrm{N/mm}, \\qquad f_1 = 2500,\\ f_2 = 5000,\\ f_3 = 2500\\ \\mathrm{N}',
      },
      {
        title: { es: 'Sistema reducido', en: 'Reduced system' },
        text: { es: 'Sin la fila y columna del nodo 1 ($u_1 = 0$).', en: 'Without node 1’s row and column ($u_1 = 0$).' },
        tex: '\\begin{bmatrix} 20\\,000 & -10\\,000 \\\\ -10\\,000 & 10\\,000 \\end{bmatrix}\\begin{Bmatrix} u_2 \\\\ u_3 \\end{Bmatrix} = \\begin{Bmatrix} 5000 \\\\ 2500 \\end{Bmatrix}',
      },
      {
        title: { es: 'Resolver', en: 'Solve' },
        text: {
          es: 'Suma las dos filas: $10\\,000\\,u_2 = 7500$. Luego la fila 2: $10\\,000(u_3 - u_2) = 2500$. Ambos valores coinciden con la exacta $u(x) = \\frac{q}{EA}(Lx - x^2/2)$.',
          en: 'Add both rows: $10\\,000\\,u_2 = 7500$. Then row 2: $10\\,000(u_3 - u_2) = 2500$. Both values match the exact $u(x) = \\frac{q}{EA}(Lx - x^2/2)$.',
        },
        tex: 'u_2 = 0.75\\ \\mathrm{mm}, \\qquad u_3 = 1.00\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Esfuerzos', en: 'Stresses' },
        text: {
          es: 'Constantes por elemento. La solución exacta en el empotramiento es $qL/A = 200$ MPa; el MEF da 150 MPa en ese elemento, un 25 % menos.',
          en: 'Constant per element. The exact value at the support is $qL/A = 200$ MPa; FEM gives 150 MPa in that element, 25 % less.',
        },
        tex: '\\sigma_1 = 200\\,000\\,\\frac{0.75}{1000} = 150\\ \\mathrm{MPa}, \\qquad \\sigma_2 = 200\\,000\\,\\frac{0.25}{1000} = 50\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Reacción', en: 'Reaction' },
        text: {
          es: 'Fila 1, sin olvidar la carga nodal que cae sobre el apoyo. Equilibra la resultante $qL = 10\\,000$ N ✓ (signo negativo: hacia arriba).',
          en: 'Row 1, not forgetting the nodal load that falls on the support. It balances the resultant $qL = 10\\,000$ N ✓ (negative sign: upwards).',
        },
        tex: 'R_1 = 10\\,000\\,(0 - 0.75) - 2500 = -10\\,000\\ \\mathrm{N}',
      },
    ],
    answer: {
      es: '$u_2 = 0.75$ mm, $u_3 = 1.00$ mm (exactos); $\\sigma_1 = 150$ MPa, $\\sigma_2 = 50$ MPa; $R_1 = -10$ kN; error del esfuerzo máximo 25 %.',
      en: '$u_2 = 0.75$ mm, $u_3 = 1.00$ mm (exact); $\\sigma_1 = 150$ MPa, $\\sigma_2 = 50$ MPa; $R_1 = -10$ kN; peak-stress error 25 %.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c4-units-diagnosis',
    moduleId: 'bar-1d',
    lessonId: 'bar-element',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 10,
    title: { es: 'Diagnóstico: un desplazamiento mil veces mayor', en: 'Diagnosis: a displacement a thousand times too large' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un compañero modela un tirante de acero en N y mm y obtiene un alargamiento de **125 mm** para una barra de 500 mm de largo. Dice que el esfuerzo está bien, porque le sale 50 MPa, «igual que $F/A$». Revisa su trabajo: escribió $E = 200$.',
          en: 'A classmate models a steel tie rod in N and mm and gets an elongation of **125 mm** for a 500 mm long bar. He says the stress is fine, because he gets 50 MPa, “same as $F/A$”. Review his work: he typed $E = 200$.',
        },
      },
    ],
    given: [
      { sym: 'A', value: '100\\ \\mathrm{mm^2}', desc: { es: 'Área', en: 'Area' } },
      { sym: 'L', value: '500\\ \\mathrm{mm}', desc: { es: 'Longitud', en: 'Length' } },
      { sym: 'F', value: '5\\ \\mathrm{kN}', desc: { es: 'Fuerza de tracción', en: 'Tensile force' } },
    ],
    find: {
      es: 'El alargamiento correcto, el factor de error y por qué el esfuerzo no delató el problema.',
      en: 'The correct elongation, the error factor and why the stress did not reveal the problem.',
    },
    hints: [
      {
        es: 'En el sistema N–mm, ¿en qué unidad debe ir $E$? ¿Cuánto vale 200 GPa en esa unidad?',
        en: 'In the N–mm system, what unit must $E$ be in? What is 200 GPa in that unit?',
      },
      {
        es: 'Calcula $\\delta = FL/EA$ con el valor correcto y divide 125 mm entre él.',
        en: 'Compute $\\delta = FL/EA$ with the correct value and divide 125 mm by it.',
      },
      {
        es: '¿De qué depende el esfuerzo en una barra isostática? ¿Aparece $E$ en $\\sigma = F/A$?',
        en: 'What does the stress in a statically determinate bar depend on? Does $E$ appear in $\\sigma = F/A$?',
      },
    ],
    answer: {
      es: '$E$ debe ser 200 000 MPa. $\\delta = 5000 \\times 500/(200\\,000 \\times 100) = 0.125$ mm: el error es un factor 1000. El esfuerzo, 50 MPa, sale igual en ambos casos porque en una barra isostática no depende de $E$; por eso un esfuerzo correcto no demuestra que las unidades estén bien.',
      en: '$E$ must be 200 000 MPa. $\\delta = 5000 \\times 500/(200\\,000 \\times 100) = 0.125$ mm: the error is a factor of 1000. The stress, 50 MPa, is the same in both cases because in a statically determinate bar it does not depend on $E$; that is why a correct stress does not prove the units are right.',
    },
    answerTex: '\\delta = 0.125\\ \\mathrm{mm}\\ (\\times 1000\\ \\text{error}), \\quad \\sigma = 50\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c4-stepped-bar-proposed',
    moduleId: 'bar-1d',
    lessonId: 'stepped-bar',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 25,
    title: { es: 'Barra escalonada de acero y latón', en: 'Steel and brass stepped bar' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de tres tramos está empotrada en el nodo 1. Los tramos 1 (nodos 1–2) y 2 (nodos 2–3) son de acero; el tramo 3 (nodos 3–4) es de latón. En el nodo 2 actúan 40 kN hacia $+x$ y en el nodo 4, 10 kN hacia $-x$. La barra está guiada lateralmente.',
          en: 'A three-segment bar is fixed at node 1. Segments 1 (nodes 1–2) and 2 (nodes 2–3) are steel; segment 3 (nodes 3–4) is brass. 40 kN act towards $+x$ at node 2 and 10 kN towards $-x$ at node 4. The bar is laterally guided.',
        },
      },
    ],
    given: [
      { sym: '\\text{(1)}', value: 'E = 200\\,000\\ \\mathrm{MPa},\\ A = 600\\ \\mathrm{mm^2},\\ L = 300\\ \\mathrm{mm}', desc: { es: 'Tramo 1, acero', en: 'Segment 1, steel' } },
      { sym: '\\text{(2)}', value: 'E = 200\\,000\\ \\mathrm{MPa},\\ A = 300\\ \\mathrm{mm^2},\\ L = 300\\ \\mathrm{mm}', desc: { es: 'Tramo 2, acero', en: 'Segment 2, steel' } },
      { sym: '\\text{(3)}', value: 'E = 100\\,000\\ \\mathrm{MPa},\\ A = 300\\ \\mathrm{mm^2},\\ L = 200\\ \\mathrm{mm}', desc: { es: 'Tramo 3, latón', en: 'Segment 3, brass' } },
    ],
    find: {
      es: 'La matriz global, los desplazamientos nodales, el esfuerzo en cada tramo y la reacción. Verifica con $\\delta = \\sum NL/EA$.',
      en: 'The global matrix, the nodal displacements, the stress in each segment and the reaction. Verify with $\\delta = \\sum NL/EA$.',
    },
    hints: [
      {
        es: 'Rigideces: $k_1 = 400\\,000$, $k_2 = 200\\,000$, $k_3 = 150\\,000$ N/mm. En la diagonal, $K_{22} = k_1 + k_2$ y $K_{33} = k_2 + k_3$.',
        en: 'Stiffnesses: $k_1 = 400\\,000$, $k_2 = 200\\,000$, $k_3 = 150\\,000$ N/mm. On the diagonal, $K_{22} = k_1 + k_2$ and $K_{33} = k_2 + k_3$.',
      },
      {
        es: 'Vector de cargas: $\\{R_1,\\ +40\\,000,\\ 0,\\ -10\\,000\\}$ N. Antes de resolver, obtén las fuerzas internas por cortes: $N_1 = +30$ kN, $N_2 = N_3 = -10$ kN.',
        en: 'Load vector: $\\{R_1,\\ +40\\,000,\\ 0,\\ -10\\,000\\}$ N. Before solving, get the internal forces by cuts: $N_1 = +30$ kN, $N_2 = N_3 = -10$ kN.',
      },
      {
        es: 'Suma filas como en la lección: $k_1 u_2 = 30\\,000$, $k_2(u_3 - u_2) = -10\\,000$, $k_3(u_4 - u_3) = -10\\,000$.',
        en: 'Add rows as in the lesson: $k_1 u_2 = 30\\,000$, $k_2(u_3 - u_2) = -10\\,000$, $k_3(u_4 - u_3) = -10\\,000$.',
      },
    ],
    answer: {
      es: '$u_2 = 0.075$ mm, $u_3 = 0.025$ mm, $u_4 = -0.0417$ mm. $\\sigma_1 = +50$ MPa, $\\sigma_2 = \\sigma_3 = -33.3$ MPa. $R_1 = -30$ kN (hacia $-x$). Comprobación: $0.075 - 0.050 - 0.0667 = -0.0417$ mm ✓.',
      en: '$u_2 = 0.075$ mm, $u_3 = 0.025$ mm, $u_4 = -0.0417$ mm. $\\sigma_1 = +50$ MPa, $\\sigma_2 = \\sigma_3 = -33.3$ MPa. $R_1 = -30$ kN (towards $-x$). Check: $0.075 - 0.050 - 0.0667 = -0.0417$ mm ✓.',
    },
    answerTex: 'u_4 = -0.0417\\ \\mathrm{mm}, \\quad \\sigma_1 = 50\\ \\mathrm{MPa}, \\quad R_1 = -30\\ \\mathrm{kN}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c4-tie-rod-design',
    moduleId: 'bar-1d',
    lessonId: 'bar-element',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Diseño de un tirante para una tolva', en: 'Designing a tie rod for a hopper' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'En una planta concentradora, una tolva cuelga de varios tirantes de acero. Cada tirante mide 2.5 m y lleva 40 kN de tracción. El criterio de diseño (ilustrativo) exige un esfuerzo admisible de 150 MPa y un alargamiento máximo de 1.0 mm para no desalinear la descarga. Elige el diámetro mínimo entero en milímetros.',
          en: 'In a concentrator plant, a hopper hangs from several steel tie rods. Each rod is 2.5 m long and carries 40 kN in tension. The (illustrative) design criterion requires an allowable stress of 150 MPa and a maximum elongation of 1.0 mm so the discharge does not misalign. Choose the smallest whole-millimetre diameter.',
        },
      },
    ],
    given: [
      { sym: 'F', value: '40\\ \\mathrm{kN}', desc: { es: 'Tracción por tirante', en: 'Tension per rod' } },
      { sym: 'L', value: '2500\\ \\mathrm{mm}', desc: { es: 'Longitud', en: 'Length' } },
      { sym: 'E', value: '200\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: '\\sigma_{adm}', value: '150\\ \\mathrm{MPa}', desc: { es: 'Esfuerzo admisible', en: 'Allowable stress' } },
      { sym: '\\delta_{max}', value: '1.0\\ \\mathrm{mm}', desc: { es: 'Alargamiento máximo', en: 'Maximum elongation' } },
    ],
    find: {
      es: 'El área mínima por resistencia, el área mínima por rigidez, cuál de los dos criterios manda y el diámetro elegido.',
      en: 'The minimum area for strength, the minimum area for stiffness, which criterion governs and the chosen diameter.',
    },
    hints: [
      { es: 'Por resistencia: $A \\ge F/\\sigma_{adm}$.', en: 'For strength: $A \\ge F/\\sigma_{adm}$.' },
      { es: 'Por rigidez: $\\delta = FL/EA \\le \\delta_{max}$, despeja $A$.', en: 'For stiffness: $\\delta = FL/EA \\le \\delta_{max}$, solve for $A$.' },
      {
        es: 'El área mayor manda. Luego $d = \\sqrt{4A/\\pi}$, redondea hacia arriba y comprueba ambos criterios con el diámetro elegido.',
        en: 'The larger area governs. Then $d = \\sqrt{4A/\\pi}$, round up and check both criteria with the chosen diameter.',
      },
    ],
    answer: {
      es: 'Resistencia: $A \\ge 266.7$ mm². Rigidez: $A \\ge 500$ mm², que **manda**. $d \\ge 25.2$ mm → $d = 26$ mm ($A = 530.9$ mm²): $\\sigma = 75.3$ MPa y $\\delta = 0.942$ mm, ambos cumplen. Aquí la rigidez, no la resistencia, define el diseño.',
      en: 'Strength: $A \\ge 266.7$ mm². Stiffness: $A \\ge 500$ mm², which **governs**. $d \\ge 25.2$ mm → $d = 26$ mm ($A = 530.9$ mm²): $\\sigma = 75.3$ MPa and $\\delta = 0.942$ mm, both satisfied. Here stiffness, not strength, drives the design.',
    },
    answerTex: 'd = 26\\ \\mathrm{mm}, \\quad \\sigma = 75.3\\ \\mathrm{MPa}, \\quad \\delta = 0.942\\ \\mathrm{mm}',
  },
]
