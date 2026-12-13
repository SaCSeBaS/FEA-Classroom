import type { Exercise } from '../types'

/**
 * Exercises for course module 5 (`assembly`). Ids are global — prefix them `c5-`.
 * Every number was computed with exact fractions in Python and re-checked by
 * load balance and by the method of joints. Units: N, mm, MPa.
 */
export const assemblyExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c5-spring-parallel',
    moduleId: 'assembly',
    lessonId: 'connectivity-assembly',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 15,
    title: { es: 'Resortes en paralelo y en serie', en: 'Springs in parallel and in series' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Dos resortes en paralelo unen la pared (nodo 1) con el nodo 2; un tercer resorte une el nodo 2 con el nodo 3. Actúan 200 N en el nodo 2 y 100 N en el nodo 3, ambas hacia $+x$. Ensambla, impón el apoyo, resuelve y verifica.',
          en: 'Two springs in parallel join the wall (node 1) to node 2; a third spring joins node 2 to node 3. 200 N act at node 2 and 100 N at node 3, both towards $+x$. Assemble, impose the support, solve and verify.',
        },
      },
    ],
    given: [
      { sym: 'k_1', value: '50\\ \\mathrm{N/mm}', desc: { es: 'Resorte (1), nodos 1–2', en: 'Spring (1), nodes 1–2' } },
      { sym: 'k_2', value: '150\\ \\mathrm{N/mm}', desc: { es: 'Resorte (2), nodos 1–2', en: 'Spring (2), nodes 1–2' } },
      { sym: 'k_3', value: '100\\ \\mathrm{N/mm}', desc: { es: 'Resorte (3), nodos 2–3', en: 'Spring (3), nodes 2–3' } },
      { sym: 'F_2,\\ F_3', value: '200\\ \\mathrm{N},\\ 100\\ \\mathrm{N}', desc: { es: 'Cargas nodales', en: 'Nodal loads' } },
    ],
    find: {
      es: 'La matriz global, $u_2$, $u_3$, la reacción $R_1$ y la fuerza en cada resorte.',
      en: 'The global matrix, $u_2$, $u_3$, the reaction $R_1$ and the force in each spring.',
    },
    steps: [
      {
        title: { es: 'Ensamblar', en: 'Assemble' },
        text: {
          es: 'Los resortes (1) y (2) tienen la misma conectividad (1–2): sus matrices caen en las mismas casillas y se suman. Por eso dos resortes en paralelo equivalen a uno de $k_1 + k_2 = 200$ N/mm.',
          en: 'Springs (1) and (2) have the same connectivity (1–2): their matrices land in the same cells and add up. That is why two springs in parallel are equivalent to one of $k_1 + k_2 = 200$ N/mm.',
        },
        tex: '[K] = \\begin{bmatrix} 200 & -200 & 0 \\\\ -200 & 300 & -100 \\\\ 0 & -100 & 100 \\end{bmatrix}\\ \\mathrm{N/mm}',
      },
      {
        title: { es: 'Apoyo y sistema reducido', en: 'Support and reduced system' },
        text: { es: '$u_1 = 0$: se aparta la fila y la columna 1.', en: '$u_1 = 0$: row and column 1 are set aside.' },
        tex: '\\begin{bmatrix} 300 & -100 \\\\ -100 & 100 \\end{bmatrix}\\begin{Bmatrix} u_2 \\\\ u_3 \\end{Bmatrix} = \\begin{Bmatrix} 200 \\\\ 100 \\end{Bmatrix}',
      },
      {
        title: { es: 'Resolver', en: 'Solve' },
        text: {
          es: 'Sumando las dos filas: $200\\,u_2 = 300$. Luego la fila 2: $100(u_3 - u_2) = 100$.',
          en: 'Adding both rows: $200\\,u_2 = 300$. Then row 2: $100(u_3 - u_2) = 100$.',
        },
        tex: 'u_2 = 1.5\\ \\mathrm{mm}, \\qquad u_3 = 2.5\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Reacción y balance', en: 'Reaction and balance' },
        text: {
          es: 'Fila 1: $R_1 = -200 \\times 1.5$. Balance: $-300 + 200 + 100 = 0$ ✓.',
          en: 'Row 1: $R_1 = -200 \\times 1.5$. Balance: $-300 + 200 + 100 = 0$ ✓.',
        },
        tex: 'R_1 = -300\\ \\mathrm{N}',
      },
      {
        title: { es: 'Fuerzas en los resortes (compatibilidad)', en: 'Spring forces (compatibility)' },
        text: {
          es: 'Los dos resortes en paralelo tienen el **mismo alargamiento** (1.5 mm), pero el más rígido lleva más fuerza. Nodo 2: $-75 - 225 + 100 + 200 = 0$ ✓.',
          en: 'The two parallel springs have the **same elongation** (1.5 mm), but the stiffer one carries more force. Node 2: $-75 - 225 + 100 + 200 = 0$ ✓.',
        },
        tex: 'N_1 = 50 \\times 1.5 = 75\\ \\mathrm{N}, \\quad N_2 = 150 \\times 1.5 = 225\\ \\mathrm{N}, \\quad N_3 = 100 \\times 1.0 = 100\\ \\mathrm{N}',
      },
    ],
    answer: {
      es: '$u_2 = 1.5$ mm, $u_3 = 2.5$ mm, $R_1 = -300$ N; fuerzas: 75, 225 y 100 N (todas a tracción).',
      en: '$u_2 = 1.5$ mm, $u_3 = 2.5$ mm, $R_1 = -300$ N; forces: 75, 225 and 100 N (all in tension).',
    },
    answerTex: 'u_2 = 1.5\\ \\mathrm{mm}, \\quad u_3 = 2.5\\ \\mathrm{mm}, \\quad R_1 = -300\\ \\mathrm{N}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c5-bracket-truss',
    moduleId: 'assembly',
    lessonId: 'plane-trusses',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 30,
    title: { es: 'Ménsula de dos barras en un muro', en: 'Two-bar wall bracket' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una ménsula sostiene una tubería en una planta agroindustrial. Una barra horizontal (A) va del nodo 1, articulado al muro en $(0, 0)$, al nodo 3 en $(1200, 0)$. Una barra inclinada (B) va del nodo 2, articulado al muro en $(0, 900)$, al mismo nodo 3. En el nodo 3 cuelgan 12 kN. Coordenadas en mm; ambas barras de acero con $A = 400$ mm².',
          en: 'A bracket holds a pipe in an agro-industrial plant. A horizontal bar (A) runs from node 1, pinned to the wall at $(0, 0)$, to node 3 at $(1200, 0)$. An inclined bar (B) runs from node 2, pinned to the wall at $(0, 900)$, to the same node 3. 12 kN hang from node 3. Coordinates in mm; both bars steel with $A = 400$ mm².',
        },
      },
    ],
    given: [
      { sym: 'E', value: '200\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: 'A', value: '400\\ \\mathrm{mm^2}', desc: { es: 'Área de cada barra', en: 'Area of each bar' } },
      { sym: 'P', value: '12\\ \\mathrm{kN}', desc: { es: 'Carga vertical hacia abajo en el nodo 3', en: 'Vertical downward load at node 3' } },
    ],
    find: {
      es: 'El desplazamiento del nodo 3, la fuerza y el esfuerzo en cada barra, las reacciones, y su comprobación por nudos.',
      en: 'The displacement of node 3, the force and stress in each bar, the reactions, and their check by joints.',
    },
    steps: [
      {
        title: { es: 'Geometría', en: 'Geometry' },
        text: {
          es: 'Barra A (1→3): $\\Delta x = 1200$, $\\Delta y = 0$. Barra B (2→3): $\\Delta x = 1200$, $\\Delta y = -900$.',
          en: 'Bar A (1→3): $\\Delta x = 1200$, $\\Delta y = 0$. Bar B (2→3): $\\Delta x = 1200$, $\\Delta y = -900$.',
        },
        tex: '\\begin{aligned} L_A &= 1200, & c_A &= 1, & s_A &= 0, & k_A &= 66\\,666.7\\ \\mathrm{N/mm} \\\\ L_B &= 1500, & c_B &= 0.8, & s_B &= -0.6, & k_B &= 53\\,333.3\\ \\mathrm{N/mm} \\end{aligned}',
      },
      {
        title: { es: 'Bloque libre del nodo 3', en: 'Free block of node 3' },
        text: {
          es: 'Solo el nodo 3 está libre; cada barra aporta $k\\begin{bmatrix} c^2 & cs \\\\ cs & s^2 \\end{bmatrix}$. La barra A no aporta rigidez vertical.',
          en: 'Only node 3 is free; each bar contributes $k\\begin{bmatrix} c^2 & cs \\\\ cs & s^2 \\end{bmatrix}$. Bar A adds no vertical stiffness.',
        },
        tex: '\\begin{bmatrix} 66\\,666.7 + 34\\,133.3 & -25\\,600 \\\\ -25\\,600 & 19\\,200 \\end{bmatrix} = \\begin{bmatrix} 100\\,800 & -25\\,600 \\\\ -25\\,600 & 19\\,200 \\end{bmatrix}',
      },
      {
        title: { es: 'Resolver', en: 'Solve' },
        text: {
          es: '$\\{F\\} = \\{0,\\ -12\\,000\\}$ N. Determinante: $100\\,800 \\times 19\\,200 - 25\\,600^2 = 1.28\\times10^{9}$.',
          en: '$\\{F\\} = \\{0,\\ -12\\,000\\}$ N. Determinant: $100\\,800 \\times 19\\,200 - 25\\,600^2 = 1.28\\times10^{9}$.',
        },
        tex: 'u_{x3} = \\frac{-(-25\\,600)(-12\\,000)}{1.28\\times10^{9}} = -0.240\\ \\mathrm{mm}, \\qquad u_{y3} = \\frac{100\\,800 \\times (-12\\,000)}{1.28\\times10^{9}} = -0.945\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Fuerzas y esfuerzos', en: 'Forces and stresses' },
        text: {
          es: 'La barra A se acorta (compresión): es un **puntal**. La barra B se alarga (tracción): es un **tirante**.',
          en: 'Bar A shortens (compression): it is a **strut**. Bar B lengthens (tension): it is a **tie**.',
        },
        tex: '\\begin{aligned} N_A &= 66\\,666.7\\,[1(-0.24)] = -16\\,000\\ \\mathrm{N}, & \\sigma_A &= -40\\ \\mathrm{MPa} \\\\ N_B &= 53\\,333.3\\,[0.8(-0.24) + (-0.6)(-0.945)] = +20\\,000\\ \\mathrm{N}, & \\sigma_B &= +50\\ \\mathrm{MPa} \\end{aligned}',
      },
      {
        title: { es: 'Reacciones y balance', en: 'Reactions and balance' },
        text: {
          es: 'El puntal empuja el muro en el nodo 1; el tirante tira del muro en el nodo 2. $\\sum R_x = 0$ ✓ y $\\sum R_y = 12\\,000$ N $= P$ ✓.',
          en: 'The strut pushes the wall at node 1; the tie pulls the wall at node 2. $\\sum R_x = 0$ ✓ and $\\sum R_y = 12\\,000$ N $= P$ ✓.',
        },
        tex: 'R_1 = (+16\\,000,\\ 0)\\ \\mathrm{N}, \\qquad R_2 = (-16\\,000,\\ +12\\,000)\\ \\mathrm{N}',
      },
      {
        title: { es: 'Comprobación por nudos', en: 'Check by joints' },
        text: {
          es: 'En el nodo 3, con fuerzas de tracción hacia cada apoyo: $\\sum F_y = 0.6\\,N_B - 12\\,000 = 0 \\Rightarrow N_B = 20\\,000$ N; $\\sum F_x = -N_A - 0.8\\,N_B = 0 \\Rightarrow N_A = -16\\,000$ N ✓.',
          en: 'At node 3, with tension forces pointing towards each support: $\\sum F_y = 0.6\\,N_B - 12\\,000 = 0 \\Rightarrow N_B = 20\\,000$ N; $\\sum F_x = -N_A - 0.8\\,N_B = 0 \\Rightarrow N_A = -16\\,000$ N ✓.',
        },
      },
      {
        title: { es: 'Lo que el modelo lineal no ve', en: 'What the linear model doesn’t see' },
        text: {
          es: 'El puntal A está comprimido. Si fuera una barra redonda maciza de 400 mm² ($d \\approx 22.6$ mm, $I \\approx 12\\,700$ mm⁴), su carga de Euler articulada sería $P_{cr} = \\pi^2EI/L^2 \\approx 17.5$ kN, apenas un 9 % por encima de los 16 kN que lleva. El análisis estático lineal no detecta este riesgo: el pandeo hay que comprobarlo aparte, y esta ménsula necesitaría un perfil más rígido a flexión.',
          en: 'Strut A is in compression. If it were a solid round bar of 400 mm² ($d \\approx 22.6$ mm, $I \\approx 12\\,700$ mm⁴), its pinned Euler load would be $P_{cr} = \\pi^2EI/L^2 \\approx 17.5$ kN, only 9 % above the 16 kN it carries. A linear static analysis does not detect this risk: buckling must be checked separately, and this bracket would need a section stiffer in bending.',
        },
      },
    ],
    answer: {
      es: '$u_3 = (-0.240,\\ -0.945)$ mm; $N_A = -16$ kN ($-40$ MPa), $N_B = +20$ kN ($+50$ MPa); $R_1 = (16, 0)$ kN, $R_2 = (-16, 12)$ kN.',
      en: '$u_3 = (-0.240,\\ -0.945)$ mm; $N_A = -16$ kN ($-40$ MPa), $N_B = +20$ kN ($+50$ MPa); $R_1 = (16, 0)$ kN, $R_2 = (-16, 12)$ kN.',
    },
    answerTex: 'N_A = -16\\ \\mathrm{kN}, \\quad N_B = +20\\ \\mathrm{kN}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c5-connectivity-matrix',
    moduleId: 'assembly',
    lessonId: 'connectivity-assembly',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 15,
    title: { es: 'Ensamblar desde la tabla de conectividad', en: 'Assembling from the connectivity table' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un modelo de resortes tiene 4 nodos y la conectividad de la tabla. Ensambla la matriz global $4\\times4$ sin imponer apoyos y comprueba sus propiedades.',
          en: 'A spring model has 4 nodes and the connectivity in the table. Assemble the $4\\times4$ global matrix without imposing supports and check its properties.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Elemento', en: 'Element' },
          { es: 'Nodos', en: 'Nodes' },
          { es: '$k$ (N/mm)', en: '$k$ (N/mm)' },
        ],
        rows: [
          [{ es: '(1)', en: '(1)' }, { es: '1–2', en: '1–2' }, { es: '50', en: '50' }],
          [{ es: '(2)', en: '(2)' }, { es: '2–3', en: '2–3' }, { es: '80', en: '80' }],
          [{ es: '(3)', en: '(3)' }, { es: '2–4', en: '2–4' }, { es: '40', en: '40' }],
          [{ es: '(4)', en: '(4)' }, { es: '3–4', en: '3–4' }, { es: '60', en: '60' }],
        ],
      },
    ],
    find: {
      es: 'La matriz global, la suma de cada fila y si la matriz es singular.',
      en: 'The global matrix, the sum of each row and whether the matrix is singular.',
    },
    hints: [
      {
        es: 'Cada $K_{II}$ es la suma de las rigideces de los resortes que llegan al nodo $I$. Al nodo 2 llegan tres.',
        en: 'Each $K_{II}$ is the sum of the stiffnesses of the springs reaching node $I$. Three reach node 2.',
      },
      {
        es: 'Fuera de la diagonal, $K_{IJ} = -k$ si un resorte une $I$ con $J$, y cero si no. ¿Están unidos los nodos 1 y 3?',
        en: 'Off the diagonal, $K_{IJ} = -k$ if a spring joins $I$ and $J$, and zero otherwise. Are nodes 1 and 3 connected?',
      },
      {
        es: 'Si todas las filas suman cero, ¿qué vector $\\{u\\}$ da $[K]\\{u\\} = \\{0\\}$?',
        en: 'If every row sums to zero, which vector $\\{u\\}$ gives $[K]\\{u\\} = \\{0\\}$?',
      },
    ],
    answer: {
      es: '$[K] = \\begin{bmatrix} 50 & -50 & 0 & 0 \\\\ -50 & 170 & -80 & -40 \\\\ 0 & -80 & 140 & -60 \\\\ 0 & -40 & -60 & 100 \\end{bmatrix}$ N/mm. Es simétrica, todas sus filas suman cero y es singular: $\\{1,1,1,1\\}$ es un movimiento de cuerpo rígido. Hace falta al menos un apoyo.',
      en: '$[K] = \\begin{bmatrix} 50 & -50 & 0 & 0 \\\\ -50 & 170 & -80 & -40 \\\\ 0 & -80 & 140 & -60 \\\\ 0 & -40 & -60 & 100 \\end{bmatrix}$ N/mm. It is symmetric, every row sums to zero and it is singular: $\\{1,1,1,1\\}$ is a rigid-body motion. At least one support is needed.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c5-support-settlement',
    moduleId: 'assembly',
    lessonId: 'restraints-reactions',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Un apoyo que se asienta', en: 'A support that settles' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Dos resortes en serie unen los nodos 1–2 ($k_1 = 100$ N/mm) y 2–3 ($k_2 = 300$ N/mm). El nodo 1 está fijo. El apoyo del nodo 3 no está fijo en cero: se desplaza $u_3 = 0.4$ mm hacia $+x$ (un asentamiento impuesto). No hay cargas aplicadas.',
          en: 'Two springs in series join nodes 1–2 ($k_1 = 100$ N/mm) and 2–3 ($k_2 = 300$ N/mm). Node 1 is fixed. Node 3’s support is not held at zero: it moves $u_3 = 0.4$ mm towards $+x$ (a prescribed settlement). There are no applied loads.',
        },
      },
    ],
    find: {
      es: 'El desplazamiento $u_2$, las reacciones $R_1$ y $R_3$, y el balance de cargas.',
      en: 'The displacement $u_2$, the reactions $R_1$ and $R_3$, and the load balance.',
    },
    hints: [
      {
        es: 'Libre: nodo 2. Restringidos: nodos 1 y 3, con $u_r = \\{0,\\ 0.4\\}$ mm. Usa $K_{ff}u_f = F_f - K_{fr}u_r$.',
        en: 'Free: node 2. Restrained: nodes 1 and 3, with $u_r = \\{0,\\ 0.4\\}$ mm. Use $K_{ff}u_f = F_f - K_{fr}u_r$.',
      },
      {
        es: '$K_{ff} = 400$ y $K_{fr} = [-100,\\ -300]$. El término $-K_{fr}u_r$ actúa como una carga equivalente.',
        en: '$K_{ff} = 400$ and $K_{fr} = [-100,\\ -300]$. The term $-K_{fr}u_r$ acts as an equivalent load.',
      },
      {
        es: 'Reacciones: $R = K_{rf}u_f + K_{rr}u_r$. Sin cargas externas, ¿cuánto debe valer $R_1 + R_3$?',
        en: 'Reactions: $R = K_{rf}u_f + K_{rr}u_r$. With no external loads, what must $R_1 + R_3$ be?',
      },
    ],
    answer: {
      es: '$u_2 = 0.3$ mm, $R_1 = -30$ N, $R_3 = +30$ N. Balance: $-30 + 30 = 0$ ✓. Un movimiento impuesto en un apoyo genera fuerzas internas aunque no haya cargas.',
      en: '$u_2 = 0.3$ mm, $R_1 = -30$ N, $R_3 = +30$ N. Balance: $-30 + 30 = 0$ ✓. A prescribed support movement creates internal forces even with no loads.',
    },
    answerTex: 'u_2 = 0.3\\ \\mathrm{mm}, \\quad R_1 = -30\\ \\mathrm{N}, \\quad R_3 = +30\\ \\mathrm{N}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c5-three-bar-truss',
    moduleId: 'assembly',
    lessonId: 'plane-trusses',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 35,
    title: { es: 'Tecle colgado de tres tirantes (hiperestático)', en: 'Hoist hanging from three tie rods (indeterminate)' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Al reticulado de la lección [Reticulados planos](/learn/assembly/plane-trusses) le añades un tercer tirante vertical, del nodo 4, articulado al techo en $(1200, 0)$, al nodo 3 en $(1200, -900)$. Mismo acero, $A = 100$ mm² en las tres barras y $P = 10$ kN hacia abajo en el nodo 3.',
          en: 'To the truss in the [Plane trusses](/learn/assembly/plane-trusses) lesson you add a third, vertical tie rod, from node 4, pinned to the ceiling at $(1200, 0)$, to node 3 at $(1200, -900)$. Same steel, $A = 100$ mm² in all three bars and $P = 10$ kN downwards at node 3.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '200\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: 'A', value: '100\\ \\mathrm{mm^2}', desc: { es: 'Área de cada barra', en: 'Area of each bar' } },
      { sym: 'P', value: '10\\ \\mathrm{kN}', desc: { es: 'Carga hacia abajo en el nodo 3', en: 'Downward load at node 3' } },
    ],
    find: {
      es: 'El desplazamiento del nodo 3, la fuerza en cada barra y las reacciones. ¿Por qué ya no basta el método de los nudos?',
      en: 'The displacement of node 3, the force in each bar and the reactions. Why is the method of joints no longer enough?',
    },
    hints: [
      {
        es: 'La barra nueva tiene $L = 900$ mm, $c = 0$, $s = -1$ (de 4 a 3) y $k = 22\\,222.2$ N/mm. Solo aporta rigidez vertical.',
        en: 'The new bar has $L = 900$ mm, $c = 0$, $s = -1$ (from 4 to 3) and $k = 22\\,222.2$ N/mm. It only adds vertical stiffness.',
      },
      {
        es: 'Suma su bloque al de la lección: $K_{ff} = \\begin{bmatrix} 14\\,933.3 & 2133.3 \\\\ 2133.3 & 38\\,400 \\end{bmatrix}$ N/mm.',
        en: 'Add its block to the lesson’s: $K_{ff} = \\begin{bmatrix} 14\\,933.3 & 2133.3 \\\\ 2133.3 & 38\\,400 \\end{bmatrix}$ N/mm.',
      },
      {
        es: 'En el nodo 3 hay 2 ecuaciones de equilibrio y ahora 3 fuerzas desconocidas: por eso hacen falta las rigideces.',
        en: 'At node 3 there are 2 equilibrium equations and now 3 unknown forces: that is why the stiffnesses are needed.',
      },
    ],
    answer: {
      es: '$u_3 = (+0.0375,\\ -0.2625)$ mm. $N_1 = 2500$ N, $N_2 = 3333$ N, $N_3 = 5833$ N, todas a tracción (25, 33.3 y 58.3 MPa). Reacciones: $R_1 = (-2000, 1500)$, $R_2 = (2000, 2667)$, $R_4 = (0, 5833)$ N; $\\sum R_y = 10\\,000$ N ✓. La barra vertical, la más corta y alineada con la carga, se lleva más de la mitad.',
      en: '$u_3 = (+0.0375,\\ -0.2625)$ mm. $N_1 = 2500$ N, $N_2 = 3333$ N, $N_3 = 5833$ N, all in tension (25, 33.3 and 58.3 MPa). Reactions: $R_1 = (-2000, 1500)$, $R_2 = (2000, 2667)$, $R_4 = (0, 5833)$ N; $\\sum R_y = 10\\,000$ N ✓. The vertical bar, the shortest and aligned with the load, takes more than half.',
    },
    answerTex: 'u_3 = (0.0375,\\ -0.2625)\\ \\mathrm{mm}, \\quad N_3 = 5833\\ \\mathrm{N}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c5-mechanism-count',
    moduleId: 'assembly',
    lessonId: 'mechanisms-and-checks',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 10,
    title: { es: 'Contar para detectar un mecanismo', en: 'Counting to detect a mechanism' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un marco cuadrado tiene 4 nudos articulados y 4 barras en los lados. Se apoya con una articulación en un nudo inferior (2 reacciones) y un rodillo vertical en el otro (1 reacción). Analiza tres versiones: (a) sin diagonales, (b) con una diagonal, (c) con las dos diagonales.',
          en: 'A square frame has 4 pinned joints and 4 bars along its sides. It is supported by a pin at one bottom joint (2 reactions) and a vertical roller at the other (1 reaction). Analyse three versions: (a) no diagonals, (b) one diagonal, (c) both diagonals.',
        },
      },
    ],
    find: {
      es: 'Para cada versión, $m + r$ frente a $2j$, y si el reticulado es un mecanismo, isostático o hiperestático.',
      en: 'For each version, $m + r$ versus $2j$, and whether the truss is a mechanism, determinate or indeterminate.',
    },
    hints: [
      { es: '$j = 4$, así que $2j = 8$. $r = 3$ en las tres versiones.', en: '$j = 4$, so $2j = 8$. $r = 3$ in all three versions.' },
      {
        es: 'Cuenta las barras en cada caso: 4, 5 y 6.',
        en: 'Count the bars in each case: 4, 5 and 6.',
      },
      {
        es: 'El conteo es necesario, no suficiente: para (b), dibuja el marco y piensa si la diagonal impide el ladeo.',
        en: 'The count is necessary, not sufficient: for (b), sketch the frame and think whether the diagonal stops the racking.',
      },
    ],
    answer: {
      es: '(a) $4 + 3 = 7 < 8$: mecanismo (se ladea como paralelogramo). (b) $5 + 3 = 8$: isostático y estable, la diagonal forma dos triángulos. (c) $6 + 3 = 9 > 8$: hiperestático de grado 1; las fuerzas dependen de las rigideces.',
      en: '(a) $4 + 3 = 7 < 8$: mechanism (it racks like a parallelogram). (b) $5 + 3 = 8$: determinate and stable, the diagonal forms two triangles. (c) $6 + 3 = 9 > 8$: indeterminate to degree 1; the forces depend on the stiffnesses.',
    },
  },
]
