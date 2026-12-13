import type { Exercise } from '../types'

/** Exercises for course module 3 (`discretization`). Ids are global — prefix them `c3-`. */
export const discretizationExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c3-count-dofs',
    moduleId: 'discretization',
    lessonId: 'nodes-elements-dofs',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 12,
    title: { es: 'Contar grados de libertad en cuatro modelos', en: 'Counting degrees of freedom in four models' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada modelo, calcula los GDL totales, los restringidos por los apoyos y los libres (las incógnitas que resuelve el solver).',
          en: 'For each model, compute the total DOF, those restrained by supports and the free ones (the unknowns the solver solves for).',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'Barra 1D con 4 elementos (5 nodos), empotrada en un extremo.', en: '1-D bar with 4 elements (5 nodes), fixed at one end.' },
          { es: 'Armadura plana de 5 nodos con un apoyo articulado y uno deslizante.', en: 'Plane truss with 5 nodes, a pin support and a roller.' },
          { es: 'Pórtico plano de 4 nodos con elementos viga y dos bases empotradas.', en: 'Plane frame with 4 nodes, beam elements and two fixed bases.' },
          { es: 'Malla sólida 3D de 1250 nodos con una cara de 50 nodos en Geometría fija.', en: '3-D solid mesh with 1250 nodes and a 50-node face under Fixed Geometry.' },
        ],
      },
    ],
    find: {
      es: '$n_{\\text{GDL}}$, $n_{\\text{restringidos}}$ y $n_{\\text{libres}}$ de cada modelo.',
      en: '$n_{\\text{DOF}}$, $n_{\\text{restrained}}$ and $n_{\\text{free}}$ for each model.',
    },
    steps: [
      {
        title: { es: 'Barra 1D', en: '1-D bar' },
        text: { es: '1 GDL por nodo; el empotramiento fija el desplazamiento axial de un nodo.', en: '1 DOF per node; the fixed end restrains one node’s axial displacement.' },
        tex: '5 \\times 1 = 5, \\qquad 5 - 1 = 4\\ \\text{libres}',
      },
      {
        title: { es: 'Armadura plana', en: 'Plane truss' },
        text: { es: '2 GDL por nodo; articulado fija 2, deslizante fija 1.', en: '2 DOF per node; the pin fixes 2, the roller fixes 1.' },
        tex: '5 \\times 2 = 10, \\qquad 10 - 3 = 7\\ \\text{libres}',
      },
      {
        title: { es: 'Pórtico plano', en: 'Plane frame' },
        text: { es: 'Elementos viga: 3 GDL por nodo ($u$, $v$, $\\theta$). Cada base empotrada fija sus 3 GDL.', en: 'Beam elements: 3 DOF per node ($u$, $v$, $\\theta$). Each fixed base restrains its 3 DOF.' },
        tex: '4 \\times 3 = 12, \\qquad 12 - 6 = 6\\ \\text{libres}',
      },
      {
        title: { es: 'Malla sólida 3D', en: '3-D solid mesh' },
        text: { es: '3 GDL por nodo; Geometría fija bloquea las 3 traslaciones de cada nodo de la cara.', en: '3 DOF per node; Fixed Geometry blocks all 3 translations of every node on the face.' },
        tex: '1250 \\times 3 = 3750, \\qquad 50 \\times 3 = 150, \\qquad 3750 - 150 = 3600\\ \\text{libres}',
      },
      {
        title: { es: 'Qué observar', en: 'What to notice' },
        text: {
          es: 'En los tres primeros modelos los apoyos son una parte importante de los GDL; en la malla sólida son una fracción pequeña. El tamaño del problema lo decide la malla, y el tipo de elemento decide cuántos GDL aporta cada nodo.',
          en: 'In the first three models the supports are a significant share of the DOF; in the solid mesh they are a small fraction. The mesh decides the problem size, and the element type decides how many DOF each node contributes.',
        },
      },
    ],
    answer: {
      es: '(1) 5 / 1 / 4. (2) 10 / 3 / 7. (3) 12 / 6 / 6. (4) 3750 / 150 / 3600.',
      en: '(1) 5 / 1 / 4. (2) 10 / 3 / 7. (3) 12 / 6 / 6. (4) 3750 / 150 / 3600.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c3-connectivity-table',
    moduleId: 'discretization',
    lessonId: 'connectivity',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: { es: 'Tabla de conectividad de una franja de cuadriláteros', en: 'Connectivity table of a strip of quadrilaterals' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una franja plana se malla con 3 cuadriláteros de 4 nodos. Los nodos inferiores son 1, 2, 3, 4 (de izquierda a derecha) y los superiores 5, 6, 7, 8. El borde izquierdo (nodos 1 y 5) está empotrado. Escribe la conectividad, los GDL globales de cada elemento y analiza qué pasa si el nodo 3 se duplica.',
          en: 'A flat strip is meshed with 3 four-node quadrilaterals. The bottom nodes are 1, 2, 3, 4 (left to right) and the top ones 5, 6, 7, 8. The left edge (nodes 1 and 5) is fixed. Write the connectivity, each element’s global DOF, and analyse what happens if node 3 is duplicated.',
        },
      },
      {
        kind: 'code',
        lang: 'malla',
        code: '  5 ------ 6 ------ 7 ------ 8\n  |   e1   |   e2   |   e3   |\n  1 ------ 2 ------ 3 ------ 4\n (fijo)',
        caption: { es: 'Numeración de nodos y elementos.', en: 'Node and element numbering.' },
      },
    ],
    find: {
      es: 'La tabla de conectividad (nodos en sentido antihorario), los GDL de cada elemento, el número de GDL libres y el efecto de duplicar el nodo 3.',
      en: 'The connectivity table (nodes counter-clockwise), each element’s DOF, the number of free DOF and the effect of duplicating node 3.',
    },
    steps: [
      {
        title: { es: 'Conectividad', en: 'Connectivity' },
        text: {
          es: 'Antihorario desde la esquina inferior izquierda de cada elemento: e1 = (1, 2, 6, 5); e2 = (2, 3, 7, 6); e3 = (3, 4, 8, 7).',
          en: 'Counter-clockwise from each element’s bottom-left corner: e1 = (1, 2, 6, 5); e2 = (2, 3, 7, 6); e3 = (3, 4, 8, 7).',
        },
      },
      {
        title: { es: 'GDL globales', en: 'Global DOF' },
        text: { es: 'Con la regla $u_i \\to 2i-1$, $v_i \\to 2i$:', en: 'With the rule $u_i \\to 2i-1$, $v_i \\to 2i$:' },
        tex: '\\text{e1}: 1,2,3,4,11,12,9,10 \\quad \\text{e2}: 3,4,5,6,13,14,11,12 \\quad \\text{e3}: 5,6,7,8,15,16,13,14',
      },
      {
        title: { es: 'GDL libres', en: 'Free DOF' },
        tex: 'n_{\\text{GDL}} = 8 \\times 2 = 16, \\qquad n_{\\text{libres}} = 16 - 4 = 12',
        text: { es: 'Los nodos 1 y 5 fijan los GDL 1, 2, 9 y 10.', en: 'Nodes 1 and 5 fix DOF 1, 2, 9 and 10.' },
      },
      {
        title: { es: 'Nodos compartidos', en: 'Shared nodes' },
        text: {
          es: 'Los nodos 2, 3, 6 y 7 pertenecen a dos elementos cada uno: por ellos pasa la carga entre elementos. Los nodos 4 y 8 solo pertenecen a e3.',
          en: 'Nodes 2, 3, 6 and 7 belong to two elements each: load passes between elements through them. Nodes 4 and 8 belong only to e3.',
        },
      },
      {
        title: { es: 'Si el nodo 3 se duplica', en: 'If node 3 is duplicated' },
        text: {
          es: 'Supón que e3 usa un nodo 3′ en la misma posición que 3 pero con otro número. Entre e2 y e3 solo queda el nodo 7: la unión es un único punto, una articulación. e3 puede girar alrededor de 7 sin deformarse, la matriz es singular y el solver no resuelve, aunque el dibujo se vea idéntico.',
          en: 'Suppose e3 uses a node 3′ at the same position as 3 but with a different number. Between e2 and e3 only node 7 remains: the joint is a single point, a hinge. e3 can rotate about 7 without deforming, the matrix is singular and the solver fails, even though the drawing looks identical.',
        },
      },
    ],
    answer: {
      es: 'e1 = (1, 2, 6, 5), e2 = (2, 3, 7, 6), e3 = (3, 4, 8, 7); 16 GDL, 12 libres. Duplicar el nodo 3 deja a e3 colgando de un solo nodo: mecanismo y matriz singular.',
      en: 'e1 = (1, 2, 6, 5), e2 = (2, 3, 7, 6), e3 = (3, 4, 8, 7); 16 DOF, 12 free. Duplicating node 3 leaves e3 hanging from a single node: a mechanism and a singular matrix.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c3-interpolate-bar',
    moduleId: 'discretization',
    lessonId: 'interpolation',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 10,
    title: { es: 'Interpolar el desplazamiento en un elemento de barra', en: 'Interpolating displacement in a bar element' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un elemento de barra de acero lineal tiene sus nodos en $x_1 = 200$ mm y $x_2 = 260$ mm. El solver dio $u_1 = 0.40$ mm y $u_2 = 0.43$ mm. Calcula el desplazamiento en $x = 215$ mm, la deformación y la tensión del elemento.',
          en: 'A linear steel bar element has its nodes at $x_1 = 200$ mm and $x_2 = 260$ mm. The solver gave $u_1 = 0.40$ mm and $u_2 = 0.43$ mm. Compute the displacement at $x = 215$ mm and the element’s strain and stress.',
        },
      },
    ],
    given: [
      { sym: 'x_1,\\ x_2', value: '200,\\ 260\\ \\mathrm{mm}', desc: { es: 'Coordenadas de los nodos', en: 'Node coordinates' } },
      { sym: 'u_1,\\ u_2', value: '0.40,\\ 0.43\\ \\mathrm{mm}', desc: { es: 'Desplazamientos nodales', en: 'Nodal displacements' } },
      { sym: 'E', value: '200\\,000\\ \\mathrm{MPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
    ],
    find: { es: '$u(215)$, $\\varepsilon$ y $\\sigma$.', en: '$u(215)$, $\\varepsilon$ and $\\sigma$.' },
    steps: [
      {
        title: { es: 'Coordenada local', en: 'Local coordinate' },
        tex: '\\xi = \\frac{215 - 200}{260 - 200} = 0.25',
        text: { es: 'El punto está a un cuarto del elemento, desde el nodo 1.', en: 'The point is a quarter of the way along the element, from node 1.' },
      },
      {
        title: { es: 'Funciones de forma', en: 'Shape functions' },
        tex: 'N_1 = 1 - 0.25 = 0.75, \\qquad N_2 = 0.25, \\qquad N_1 + N_2 = 1\\ \\checkmark',
        text: { es: 'El punto está más cerca del nodo 1, así que $N_1$ pesa más.', en: 'The point is closer to node 1, so $N_1$ weighs more.' },
      },
      {
        title: { es: 'Desplazamiento interpolado', en: 'Interpolated displacement' },
        tex: 'u(215) = 0.75 \\times 0.40 + 0.25 \\times 0.43 = 0.4075\\ \\mathrm{mm}',
        text: {
          es: 'Comprobación: en $x = 200$ ($\\xi = 0$) la fórmula devuelve exactamente $u_1$, y en $x = 260$ exactamente $u_2$.',
          en: 'Check: at $x = 200$ ($\\xi = 0$) the formula returns exactly $u_1$, and at $x = 260$ exactly $u_2$.',
        },
      },
      {
        title: { es: 'Deformación y tensión', en: 'Strain and stress' },
        tex: '\\varepsilon = \\frac{0.43 - 0.40}{60} = 5 \\times 10^{-4}, \\qquad \\sigma = 200\\,000 \\times 5 \\times 10^{-4} = 100\\ \\mathrm{MPa}',
        text: {
          es: 'Constantes en todo el elemento: si la tensión real varía entre 200 y 260 mm, este elemento solo captura su promedio.',
          en: 'Constant over the whole element: if the real stress varies between 200 and 260 mm, this element only captures its average.',
        },
      },
    ],
    answer: {
      es: '$u(215) = 0.4075$ mm, $\\varepsilon = 5 \\times 10^{-4}$, $\\sigma = 100$ MPa.',
      en: '$u(215) = 0.4075$ mm, $\\varepsilon = 5 \\times 10^{-4}$, $\\sigma = 100$ MPa.',
    },
    answerTex: 'u(215) = 0.4075\\ \\mathrm{mm}, \\quad \\varepsilon = 5\\times10^{-4}, \\quad \\sigma = 100\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c3-shell-vs-solid-dofs',
    moduleId: 'discretization',
    lessonId: 'nodes-elements-dofs',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 8,
    title: { es: 'Lámina o sólido: ¿cuántas incógnitas?', en: 'Shell or solid: how many unknowns?' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una plancha delgada de un bastidor puede mallarse como lámina (vaciado en SOLIDWORKS) con 1200 nodos, o como sólido con tetraedros de calidad borrador y 9000 nodos (valores supuestos para el ejercicio). Compara el número de GDL.',
          en: 'A thin plate in a frame can be meshed as a shell with 1200 nodes, or as a solid with draft-quality tetrahedra and 9000 nodes (assumed values for the exercise). Compare the number of DOF.',
        },
      },
    ],
    find: { es: 'Los GDL de cada malla y cuántas veces más tiene la sólida.', en: 'The DOF of each mesh and how many times more the solid one has.' },
    hints: [
      { es: 'Un nodo de lámina tiene 6 GDL (3 traslaciones y 3 giros).', en: 'A shell node has 6 DOF (3 translations and 3 rotations).' },
      { es: 'Un nodo de sólido tiene 3 GDL.', en: 'A solid node has 3 DOF.' },
    ],
    answer: {
      es: 'Lámina: $1200 \\times 6 = 7200$ GDL. Sólido: $9000 \\times 3 = 27\\,000$ GDL, unas 3.75 veces más. Por eso las piezas delgadas suelen idealizarse como láminas (Módulo 7).',
      en: 'Shell: $1200 \\times 6 = 7200$ DOF. Solid: $9000 \\times 3 = 27\\,000$ DOF, about 3.75 times more. That is why thin parts are often idealised as shells (Module 7).',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c3-interpolate-aluminium',
    moduleId: 'discretization',
    lessonId: 'interpolation',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 8,
    title: { es: 'Interpolación en un elemento de aluminio', en: 'Interpolation in an aluminium element' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un elemento lineal de barra de aluminio ($E = 70\\,000$ MPa) va de $x_1 = 0$ a $x_2 = 40$ mm, con $u_1 = 0.050$ mm y $u_2 = 0.074$ mm. Calcula el desplazamiento en $x = 30$ mm y la tensión del elemento.',
          en: 'A linear aluminium bar element ($E = 70\\,000$ MPa) runs from $x_1 = 0$ to $x_2 = 40$ mm, with $u_1 = 0.050$ mm and $u_2 = 0.074$ mm. Compute the displacement at $x = 30$ mm and the element’s stress.',
        },
      },
    ],
    find: { es: '$u(30)$ y $\\sigma$.', en: '$u(30)$ and $\\sigma$.' },
    hints: [
      { es: '$\\xi = 30/40 = 0.75$, así que $N_1 = 0.25$ y $N_2 = 0.75$.', en: '$\\xi = 30/40 = 0.75$, so $N_1 = 0.25$ and $N_2 = 0.75$.' },
      { es: '$\\varepsilon = (u_2 - u_1)/(x_2 - x_1)$ y $\\sigma = E\\varepsilon$.', en: '$\\varepsilon = (u_2 - u_1)/(x_2 - x_1)$ and $\\sigma = E\\varepsilon$.' },
    ],
    answer: {
      es: '$u(30) = 0.068$ mm; $\\varepsilon = 6 \\times 10^{-4}$; $\\sigma = 42$ MPa.',
      en: '$u(30) = 0.068$ mm; $\\varepsilon = 6 \\times 10^{-4}$; $\\sigma = 42$ MPa.',
    },
    answerTex: 'u(30) = 0.068\\ \\mathrm{mm}, \\quad \\sigma = 42\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c3-mesh-cost',
    moduleId: 'discretization',
    lessonId: 'mesh-size',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 12,
    title: { es: 'Costo de refinar una placa en 2D', en: 'Cost of refining a plate in 2-D' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una placa plana de 200 × 100 mm se malla con cuadrados de lado $h$ y 2 GDL por nodo. Calcula elementos, nodos y GDL para $h = 10$ mm y $h = 5$ mm, y compara el factor de crecimiento con el de un bloque 3D.',
          en: 'A 200 × 100 mm flat plate is meshed with squares of side $h$ and 2 DOF per node. Compute elements, nodes and DOF for $h = 10$ mm and $h = 5$ mm, and compare the growth factor with that of a 3-D block.',
        },
      },
    ],
    find: { es: 'Elementos, nodos y GDL de cada malla, y los factores de crecimiento.', en: 'Elements, nodes and DOF of each mesh, and the growth factors.' },
    hints: [
      { es: 'Con $h = 10$ mm hay $20 \\times 10$ elementos y $21 \\times 11$ nodos.', en: 'With $h = 10$ mm there are $20 \\times 10$ elements and $21 \\times 11$ nodes.' },
      { es: 'En 2D, reducir $h$ a la mitad multiplica los elementos por $2^2$.', en: 'In 2-D, halving $h$ multiplies the elements by $2^2$.' },
    ],
    answer: {
      es: '$h = 10$: 200 elementos, 231 nodos, 462 GDL. $h = 5$: 800 elementos, 861 nodos, 1722 GDL. Factor 4 en elementos y unas 3.7 veces en GDL; en 3D el factor de elementos sería 8.',
      en: '$h = 10$: 200 elements, 231 nodes, 462 DOF. $h = 5$: 800 elements, 861 nodes, 1722 DOF. Factor 4 in elements and about 3.7 in DOF; in 3-D the element factor would be 8.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c3-convergence-singularity',
    moduleId: 'discretization',
    lessonId: 'mesh-size',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: { es: 'Un desplazamiento que converge y una tensión que no', en: 'A displacement that converges and a stress that doesn’t' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un estudiante analiza una ménsula en L con una esquina interior viva (sin radio). Refina cuatro veces y anota dos magnitudes. Los valores son **hipotéticos**, preparados para el ejercicio.',
          en: 'A student analyses an L-bracket with a sharp inner corner (no fillet). He refines four times and records two quantities. The values are **hypothetical**, prepared for the exercise.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Tamaño $h$ (mm)', en: 'Size $h$ (mm)' },
          { es: 'Desplazamiento de la punta (mm)', en: 'Tip displacement (mm)' },
          { es: 'Tensión máxima en la esquina (MPa)', en: 'Peak stress at the corner (MPa)' },
        ],
        rows: [
          [{ es: '4', en: '4' }, { es: '0.412', en: '0.412' }, { es: '180', en: '180' }],
          [{ es: '2', en: '2' }, { es: '0.425', en: '0.425' }, { es: '236', en: '236' }],
          [{ es: '1', en: '1' }, { es: '0.429', en: '0.429' }, { es: '301', en: '301' }],
          [{ es: '0.5', en: '0.5' }, { es: '0.430', en: '0.430' }, { es: '389', en: '389' }],
        ],
      },
    ],
    find: {
      es: 'El cambio relativo de cada magnitud entre refinamientos, cuál converge y qué debe hacer el estudiante con la tensión.',
      en: 'The relative change of each quantity between refinements, which one converges and what the student should do about the stress.',
    },
    hints: [
      { es: 'Usa el valor más fino de cada par como referencia.', en: 'Use the finer value of each pair as the reference.' },
      { es: 'Si el cambio no se reduce al refinar, ¿hay un valor límite?', en: 'If the change doesn’t shrink on refinement, is there a limiting value?' },
      { es: '¿Qué tiene de especial una esquina entrante sin radio en un modelo elástico?', en: 'What is special about a re-entrant corner with no fillet in an elastic model?' },
    ],
    answer: {
      es: 'Desplazamiento: 3.1 %, 0.9 %, 0.2 %; converge (≈ 0.43 mm). Tensión: 23.7 %, 21.6 %, 22.6 %; no converge: es una singularidad de la esquina viva. El estudiante debe reportar el desplazamiento, y para la tensión modelar el radio real de la esquina, evaluar a cierta distancia de ella con un criterio justificado, o documentar por qué excluye ese máximo.',
      en: 'Displacement: 3.1 %, 0.9 %, 0.2 %; it converges (≈ 0.43 mm). Stress: 23.7 %, 21.6 %, 22.6 %; it doesn’t converge: it is a singularity of the sharp corner. The student should report the displacement and, for the stress, model the corner’s real radius, evaluate at a justified distance from it, or document why that peak is excluded.',
    },
  },
]
