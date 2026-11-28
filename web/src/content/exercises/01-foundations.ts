import type { Exercise } from '../types'

export const foundationsExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-bar-elongation',
    moduleId: 'foundations',
    lessonId: 'what-is-simulation',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 8,
    title: {
      es: 'Alargamiento de una barra de acero',
      en: 'Elongation of a steel bar',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra prismática de acero de sección circular está empotrada en un extremo y sometida a una carga axial de tracción en el otro. Calcula su alargamiento y el esfuerzo normal, y comprueba que el material permanece en régimen elástico.',
          en: 'A prismatic steel bar of circular cross-section is built in at one end and loaded in axial tension at the other. Compute its elongation and normal stress, and check that the material stays elastic.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Este problema **sí** tiene solución exacta, y por eso es el punto de partida: será la referencia contra la que verifiques tu primer modelo de elementos finitos.',
          en: 'This problem **does** have an exact solution, which is exactly why it’s the starting point: it becomes the benchmark against which you verify your first finite element model.',
        },
      },
    ],
    given: [
      { sym: 'P', value: '25\\,\\text{kN}', desc: { es: 'Carga axial de tracción', en: 'Axial tensile load' } },
      { sym: 'L', value: '1.5\\,\\text{m}', desc: { es: 'Longitud de la barra', en: 'Length of the bar' } },
      { sym: 'd', value: '20\\,\\text{mm}', desc: { es: 'Diámetro de la sección', en: 'Section diameter' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young del acero', en: 'Young’s modulus of steel' } },
      { sym: '\\sigma_y', value: '250\\,\\text{MPa}', desc: { es: 'Límite elástico', en: 'Yield strength' } },
    ],
    find: {
      es: 'El alargamiento $\\delta$, el esfuerzo normal $\\sigma$ y el factor de seguridad frente a fluencia.',
      en: 'The elongation $\\delta$, the normal stress $\\sigma$, and the factor of safety against yield.',
    },
    steps: [
      {
        title: { es: 'Área de la sección transversal', en: 'Cross-sectional area' },
        text: {
          es: 'La sección es circular maciza. Trabajamos en unidades SI base desde el principio: es donde se originan la mayoría de los errores numéricos en este tipo de problema.',
          en: 'The section is a solid circle. We work in base SI units from the start: that’s where most numerical slips in this kind of problem come from.',
        },
        tex: 'A = \\frac{\\pi d^2}{4} = \\frac{\\pi (0.020)^2}{4} = 3.1416 \\times 10^{-4}\\ \\mathrm{m^2}',
      },
      {
        title: { es: 'Esfuerzo normal', en: 'Normal stress' },
        text: {
          es: 'En una barra prismática con carga axial, el esfuerzo es uniforme en toda la sección — ésa es precisamente la hipótesis que hace posible la solución exacta.',
          en: 'In a prismatic bar under axial load the stress is uniform across the section — that is precisely the assumption that makes the exact solution possible.',
        },
        tex: '\\sigma = \\frac{P}{A} = \\frac{25\\,000}{3.1416\\times10^{-4}} = 79.6\\times10^{6}\\ \\mathrm{Pa} = 79.6\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Comprobar el régimen elástico', en: 'Check the elastic regime' },
        text: {
          es: 'Antes de aplicar cualquier fórmula elástica hay que confirmar que el material no ha plastificado. Si $\\sigma > \\sigma_y$, toda la teoría lineal deja de valer y haría falta un análisis no lineal (Módulo 8).',
          en: 'Before applying any elastic formula you must confirm the material hasn’t yielded. If $\\sigma > \\sigma_y$, all of linear theory stops applying and a nonlinear analysis would be needed (Module 8).',
        },
        tex: '79.6\\ \\mathrm{MPa} < 250\\ \\mathrm{MPa} \\quad \\checkmark \\qquad n = \\frac{\\sigma_y}{\\sigma} = \\frac{250}{79.6} = 3.14',
      },
      {
        title: { es: 'Alargamiento', en: 'Elongation' },
        text: {
          es: 'Ahora sí aplicamos la solución exacta de la barra. Observa que $\\delta$ es casi 2 500 veces menor que $L$: las deformaciones en régimen elástico son diminutas, y eso justifica la hipótesis de **pequeños desplazamientos** que usa todo análisis lineal.',
          en: 'Now we can apply the bar’s exact solution. Notice $\\delta$ is nearly 2,500 times smaller than $L$: elastic deformations are tiny, and that justifies the **small displacement** assumption every linear analysis makes.',
        },
        tex: '\\delta = \\frac{PL}{AE} = \\frac{25\\,000 \\times 1.5}{3.1416\\times10^{-4} \\times 200\\times10^{9}} = 5.97\\times10^{-4}\\ \\mathrm{m} = 0.597\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Qué deberías esperar del MEF', en: 'What you should expect from FEM' },
        text: {
          es: 'Si mallas esta barra con elementos sólidos y aplicas las mismas condiciones, el MEF debe devolver **exactamente** estos valores, con error prácticamente nulo incluso con un solo elemento lineal. La razón: el campo de desplazamientos real es lineal en $x$, y un elemento lineal puede representarlo de forma exacta. Cuando la solución exacta cae dentro del espacio que la malla puede describir, no hay error de discretización.',
          en: 'If you mesh this bar with solid elements and apply the same conditions, FEM must return **exactly** these values, with essentially zero error even with a single linear element. The reason: the true displacement field is linear in $x$, and a linear element can represent it exactly. When the exact solution lies inside the space the mesh can describe, there is no discretisation error.',
        },
      },
    ],
    answer: {
      es: '$\\sigma = 79.6$ MPa, $\\delta = 0.597$ mm, factor de seguridad $n = 3.14$.',
      en: '$\\sigma = 79.6$ MPa, $\\delta = 0.597$ mm, factor of safety $n = 3.14$.',
    },
    answerTex: '\\sigma = 79.6\\ \\mathrm{MPa}, \\quad \\delta = 0.597\\ \\mathrm{mm}, \\quad n = 3.14',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-spring-assembly',
    moduleId: 'foundations',
    lessonId: 'what-is-fem',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Ensamblaje a mano: dos resortes en serie',
      en: 'Assembly by hand: two springs in series',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Dos resortes en serie unen tres nodos. El nodo 1 está fijo a una pared y sobre el nodo 3 actúa una fuerza $P$. Ensambla la matriz de rigidez global, aplica la condición de frontera y resuelve los desplazamientos y la reacción.',
          en: 'Two springs in series join three nodes. Node 1 is fixed to a wall and a force $P$ acts on node 3. Assemble the global stiffness matrix, apply the boundary condition, and solve for the displacements and the reaction.',
        },
      },
      {
        kind: 'callout',
        tone: 'key',
        text: {
          es: 'Este es **el** ejercicio fundamental del MEF. Todo lo que hace un solver con un millón de grados de libertad es exactamente esto, repetido. Hazlo a mano una vez y el resto del curso se vuelve transparente.',
          en: 'This is **the** fundamental FEM exercise. Everything a solver does with a million degrees of freedom is exactly this, repeated. Do it by hand once and the rest of the course becomes transparent.',
        },
      },
      {
        kind: 'code',
        lang: 'modelo',
        code:
          '   //|                                                  \n' +
          '   //|~~~~~/\\/\\/\\~~~~~o~~~~~/\\/\\/\\~~~~~o  --->  P       \n' +
          '   //|       k1        2       k2       3               \n' +
          '    1 (fijo)                                            ',
      },
    ],
    given: [
      { sym: 'k_1', value: '1000\\,\\text{N/m}', desc: { es: 'Rigidez del resorte 1 (nodos 1–2)', en: 'Stiffness of spring 1 (nodes 1–2)' } },
      { sym: 'k_2', value: '2000\\,\\text{N/m}', desc: { es: 'Rigidez del resorte 2 (nodos 2–3)', en: 'Stiffness of spring 2 (nodes 2–3)' } },
      { sym: 'P', value: '500\\,\\text{N}', desc: { es: 'Fuerza aplicada en el nodo 3', en: 'Force applied at node 3' } },
      { sym: 'u_1', value: '0', desc: { es: 'Nodo 1 empotrado', en: 'Node 1 fixed' } },
    ],
    find: {
      es: 'Los desplazamientos $u_2$ y $u_3$, y la reacción $R_1$ en el empotramiento.',
      en: 'The displacements $u_2$ and $u_3$, and the reaction $R_1$ at the support.',
    },
    steps: [
      {
        title: { es: 'Matriz de rigidez de un resorte', en: 'Stiffness matrix of one spring' },
        text: {
          es: 'Un resorte entre dos nodos tiene una relación fuerza–desplazamiento muy simple. Escrita en forma matricial, con los desplazamientos de **sus dos nodos** como incógnitas:',
          en: 'A spring between two nodes has a very simple force–displacement relation. Written in matrix form, with the displacements of **its two nodes** as unknowns:',
        },
        tex: '[k^{(e)}] = k \\begin{bmatrix} \\ \\ 1 & -1 \\\\ -1 & \\ \\ 1 \\end{bmatrix}',
      },
      {
        title: { es: 'Por qué esa matriz tiene esa forma', en: 'Why that matrix has that form' },
        text: {
          es: 'Recuerda la lectura física de $K_{ij}$: es la fuerza en el GDL $i$ cuando se impone un desplazamiento unitario en el GDL $j$. Si desplazas el nodo 1 una unidad con el nodo 2 fijo, el resorte se comprime y empuja al nodo 1 con $+k$ y tira del nodo 2 con $-k$. Ésa es la primera columna. Observa que **las filas suman cero**: eso es equilibrio, y es la razón de que la matriz sea singular por sí sola.',
          en: 'Recall the physical reading of $K_{ij}$: it’s the force at DOF $i$ when a unit displacement is imposed at DOF $j$. Displace node 1 by one unit with node 2 held: the spring compresses and pushes node 1 with $+k$ while pulling node 2 with $-k$. That’s the first column. Notice **the rows sum to zero**: that is equilibrium, and it’s why the matrix is singular on its own.',
        },
      },
      {
        title: { es: 'Expandir cada elemento al tamaño global', en: 'Expand each element to global size' },
        text: {
          es: 'El sistema global tiene 3 GDL ($u_1, u_2, u_3$). Cada matriz elemental se coloca en las filas y columnas de **sus propios** nodos, y se rellena con ceros el resto. El resorte 1 ocupa los GDL 1–2; el resorte 2 ocupa los GDL 2–3.',
          en: 'The global system has 3 DOF ($u_1, u_2, u_3$). Each element matrix is placed into the rows and columns of **its own** nodes, with zeros elsewhere. Spring 1 occupies DOF 1–2; spring 2 occupies DOF 2–3.',
        },
        tex: '[K^{(1)}] = \\begin{bmatrix} k_1 & -k_1 & 0 \\\\ -k_1 & k_1 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix} \\qquad [K^{(2)}] = \\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & k_2 & -k_2 \\\\ 0 & -k_2 & k_2 \\end{bmatrix}',
      },
      {
        title: { es: 'Ensamblar: sumar', en: 'Assemble: add them' },
        text: {
          es: 'El ensamblaje es, literalmente, una suma. El nodo 2 pertenece a los dos resortes, así que su término diagonal recibe la contribución de ambos: $k_1 + k_2$. **Esto es todo lo que significa "ensamblar"** — superponer las contribuciones de cada elemento en los GDL que comparten.',
          en: 'Assembly is, literally, addition. Node 2 belongs to both springs, so its diagonal term receives both contributions: $k_1 + k_2$. **That is all “assembly” means** — superposing each element’s contribution at the DOF they share.',
        },
        tex: '[K] = \\begin{bmatrix} k_1 & -k_1 & 0 \\\\ -k_1 & k_1+k_2 & -k_2 \\\\ 0 & -k_2 & k_2 \\end{bmatrix} = \\begin{bmatrix} 1000 & -1000 & 0 \\\\ -1000 & 3000 & -2000 \\\\ 0 & -2000 & 2000 \\end{bmatrix}',
      },
      {
        title: { es: 'El sistema global, todavía irresoluble', en: 'The global system, still unsolvable' },
        text: {
          es: 'Escribimos $[K]\\{u\\} = \\{F\\}$. Fíjate en que $\\det[K] = 0$: las filas suman cero, la matriz es **singular**. Físicamente, el conjunto de resortes puede flotar libremente en el espacio. Aún no hemos dicho que el nodo 1 está sujeto.',
          en: 'We write $[K]\\{u\\} = \\{F\\}$. Note $\\det[K] = 0$: the rows sum to zero, the matrix is **singular**. Physically, the spring assembly can float freely. We haven’t yet said node 1 is held.',
        },
        tex: '\\begin{bmatrix} 1000 & -1000 & 0 \\\\ -1000 & 3000 & -2000 \\\\ 0 & -2000 & 2000 \\end{bmatrix} \\begin{Bmatrix} u_1 \\\\ u_2 \\\\ u_3 \\end{Bmatrix} = \\begin{Bmatrix} R_1 \\\\ 0 \\\\ P \\end{Bmatrix}',
      },
      {
        title: { es: 'Aplicar la condición de frontera', en: 'Apply the boundary condition' },
        text: {
          es: 'Como $u_1 = 0$, se elimina la primera fila y la primera columna. Esto se llama *reducción* o *partición*, y es exactamente lo que hace tu software cuando defines un apoyo. El sistema reducido **sí** tiene solución única.',
          en: 'Since $u_1 = 0$, we delete the first row and first column. This is called *reduction* or *partitioning*, and it is exactly what your software does when you define a support. The reduced system **does** have a unique solution.',
        },
        tex: '\\begin{bmatrix} 3000 & -2000 \\\\ -2000 & 2000 \\end{bmatrix} \\begin{Bmatrix} u_2 \\\\ u_3 \\end{Bmatrix} = \\begin{Bmatrix} 0 \\\\ 500 \\end{Bmatrix}',
      },
      {
        title: { es: 'Resolver', en: 'Solve' },
        text: {
          es: 'De la primera ecuación, $3000\\,u_2 = 2000\\,u_3$, es decir $u_2 = \\tfrac{2}{3} u_3$. Sustituyendo en la segunda: $-2000(\\tfrac{2}{3}u_3) + 2000\\,u_3 = 500$, de donde $\\tfrac{2000}{3}u_3 = 500$.',
          en: 'From the first equation, $3000\\,u_2 = 2000\\,u_3$, i.e. $u_2 = \\tfrac{2}{3} u_3$. Substituting into the second: $-2000(\\tfrac{2}{3}u_3) + 2000\\,u_3 = 500$, so $\\tfrac{2000}{3}u_3 = 500$.',
        },
        tex: 'u_3 = 0.75\\ \\mathrm{m} \\qquad u_2 = 0.50\\ \\mathrm{m}',
      },
      {
        title: { es: 'Recuperar la reacción', en: 'Recover the reaction' },
        text: {
          es: 'La fila que eliminamos no se desperdicia: se usa *después* para obtener la reacción. Es exactamente el orden en que tu solver recupera las reacciones en los apoyos.',
          en: 'The row we deleted isn’t wasted: it’s used *afterwards* to recover the reaction. This is exactly the order in which your solver recovers support reactions.',
        },
        tex: 'R_1 = 1000\\,u_1 - 1000\\,u_2 = 0 - 1000(0.50) = -500\\ \\mathrm{N}',
      },
      {
        title: { es: 'Verificar', en: 'Verify' },
        text: {
          es: 'Dos comprobaciones, las mismas que harás en cualquier modelo real. **Equilibrio:** $R_1 + P = -500 + 500 = 0$ ✓. **Rigidez equivalente:** dos resortes en serie dan $k_{eq} = (1/k_1 + 1/k_2)^{-1} = (1/1000 + 1/2000)^{-1} = 666.7$ N/m, luego $u_3 = P/k_{eq} = 500/666.7 = 0.75$ m ✓. El MEF reprodujo la solución analítica exactamente — porque, igual que en la barra, la solución real pertenece al espacio que el modelo puede representar.',
          en: 'Two checks, the same ones you’ll run on any real model. **Equilibrium:** $R_1 + P = -500 + 500 = 0$ ✓. **Equivalent stiffness:** two springs in series give $k_{eq} = (1/k_1 + 1/k_2)^{-1} = (1/1000 + 1/2000)^{-1} = 666.7$ N/m, hence $u_3 = P/k_{eq} = 500/666.7 = 0.75$ m ✓. FEM reproduced the analytical solution exactly — because, as with the bar, the true solution lies inside the space the model can represent.',
        },
      },
    ],
    answer: {
      es: '$u_2 = 0.50$ m, $u_3 = 0.75$ m, $R_1 = -500$ N (dirigida hacia la pared).',
      en: '$u_2 = 0.50$ m, $u_3 = 0.75$ m, $R_1 = -500$ N (directed into the wall).',
    },
    answerTex: 'u_2 = 0.50\\ \\mathrm{m}, \\quad u_3 = 0.75\\ \\mathrm{m}, \\quad R_1 = -500\\ \\mathrm{N}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-count-dof',
    moduleId: 'foundations',
    lessonId: 'degrees-of-freedom',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 10,
    title: {
      es: 'Contar grados de libertad y estimar el costo',
      en: 'Counting degrees of freedom and estimating cost',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una chapa de acero de 2 mm de espesor se va a analizar de dos formas distintas: mallada con elementos sólidos 3D y mallada con elementos de cáscara. Compara el número de grados de libertad resultante y razona cuál conviene.',
          en: 'A 2 mm steel sheet is to be analysed two different ways: meshed with 3-D solid elements, and meshed with shell elements. Compare the resulting degree-of-freedom count and reason about which is preferable.',
        },
      },
    ],
    given: [
      { sym: '-', value: '400\\,000', desc: { es: 'Nodos del modelo sólido 3D', en: 'Nodes in the 3-D solid model' } },
      { sym: '-', value: '12\\,000', desc: { es: 'Nodos del modelo de cáscaras', en: 'Nodes in the shell model' } },
      { sym: '-', value: '6', desc: { es: 'GDL por nodo de cáscara', en: 'DOF per shell node' } },
    ],
    find: {
      es: 'Los GDL de cada modelo, la relación entre ambos y cuál elegirías.',
      en: 'The DOF of each model, the ratio between them, and which you would choose.',
    },
    steps: [
      {
        title: { es: 'Modelo sólido', en: 'Solid model' },
        text: {
          es: 'Un nodo de sólido 3D tiene 3 GDL: $u$, $v$, $w$. No tiene rotaciones.',
          en: 'A 3-D solid node has 3 DOF: $u$, $v$, $w$. It has no rotations.',
        },
        tex: 'n_{\\mathrm{GDL}} = 400\\,000 \\times 3 = 1\\,200\\,000',
      },
      {
        title: { es: 'Modelo de cáscaras', en: 'Shell model' },
        text: {
          es: 'Un nodo de cáscara lleva 6 GDL — 3 traslaciones y 3 rotaciones — pero hacen falta **muchísimos menos nodos**, porque el espesor se representa como una propiedad del elemento en lugar de mallarse.',
          en: 'A shell node carries 6 DOF — 3 translations and 3 rotations — but far **fewer nodes** are needed, because thickness is represented as an element property instead of being meshed.',
        },
        tex: 'n_{\\mathrm{GDL}} = 12\\,000 \\times 6 = 72\\,000',
      },
      {
        title: { es: 'Comparar', en: 'Compare' },
        text: {
          es: 'El modelo de cáscaras tiene unas 17 veces menos incógnitas. Y como el costo del solver escala entre $\\mathcal{O}(n^2)$ y $\\mathcal{O}(n^3)$, el ahorro en tiempo es mucho mayor que 17: del orden de **cientos** de veces.',
          en: 'The shell model has about 17 times fewer unknowns. And since solver cost scales between $\\mathcal{O}(n^2)$ and $\\mathcal{O}(n^3)$, the time saving is far greater than 17 — on the order of **hundreds** of times.',
        },
        tex: '\\frac{1\\,200\\,000}{72\\,000} \\approx 16.7',
      },
      {
        title: { es: 'La parte que importa de verdad', en: 'The part that actually matters' },
        text: {
          es: 'El argumento decisivo no es la velocidad, sino la **precisión**. Una chapa delgada mallada con un único elemento sólido lineal a través del espesor sufre *shear locking*: se comporta mucho más rígida de lo real en flexión, y el error puede ser de un orden de magnitud. El elemento de cáscara está formulado precisamente para flexión de paredes delgadas. Es más rápido **y** más preciso. Lo estudiamos en el [Módulo 4](/learn/elements/element-pathologies).',
          en: 'The decisive argument isn’t speed, it’s **accuracy**. A thin sheet meshed with a single linear solid element through the thickness suffers *shear locking*: it behaves far stiffer than reality in bending, and the error can be an order of magnitude. The shell element is formulated precisely for thin-walled bending. It is both faster **and** more accurate. We study this in [Module 4](/learn/elements/element-pathologies).',
        },
      },
    ],
    answer: {
      es: 'Sólido: 1 200 000 GDL. Cáscara: 72 000 GDL, unas 17 veces menos. Se elige la cáscara, y no solo por velocidad: evita el *shear locking* y da mejor precisión en flexión.',
      en: 'Solid: 1,200,000 DOF. Shell: 72,000 DOF, about 17× fewer. Choose the shell — and not only for speed: it avoids shear locking and gives better bending accuracy.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-why-numerical',
    moduleId: 'foundations',
    lessonId: 'what-is-simulation',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 10,
    title: {
      es: '¿Cuándo hace falta un método numérico?',
      en: 'When is a numerical method needed?',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada una de las situaciones siguientes, decide si basta con una solución analítica o si hace falta simulación numérica, y justifica brevemente por qué.',
          en: 'For each of the following situations, decide whether an analytical solution suffices or numerical simulation is needed, and briefly justify why.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Un cable de acero recto sometido a su propio peso.',
            en: 'A straight steel cable under its own weight.',
          },
          {
            es: 'Un soporte fundido con nervios, agujeros y radios de acuerdo variables.',
            en: 'A cast bracket with ribs, holes and varying fillet radii.',
          },
          {
            es: 'Una viga simplemente apoyada de sección constante con carga uniforme.',
            en: 'A simply supported beam of constant section under uniform load.',
          },
          {
            es: 'La concentración de esfuerzos en el fondo de un chavetero de un eje.',
            en: 'The stress concentration at the root of a keyway in a shaft.',
          },
          {
            es: 'Un recipiente a presión cilíndrico, lejos de sus tapas.',
            en: 'A cylindrical pressure vessel, far from its end caps.',
          },
          {
            es: 'La misma unión del recipiente con su tapa toriesférica.',
            en: 'The same vessel’s junction with its torispherical head.',
          },
        ],
      },
    ],
    find: {
      es: 'Clasifica cada caso como «analítico» o «numérico» y explica el criterio que usaste.',
      en: 'Classify each case as “analytical” or “numerical” and explain the criterion you used.',
    },
    hints: [
      {
        es: 'Pregúntate si la geometría es *prismática y regular*, y si las hipótesis de la teoría de vigas o de membranas se cumplen.',
        en: 'Ask whether the geometry is *prismatic and regular*, and whether beam or membrane theory assumptions actually hold.',
      },
      {
        es: 'Los cambios bruscos de sección — agujeros, chaveteros, acuerdos — generan gradientes de esfuerzo que ninguna fórmula de viga captura.',
        en: 'Abrupt section changes — holes, keyways, fillets — create stress gradients that no beam formula captures.',
      },
      {
        es: 'Existe una categoría intermedia: casos con **factores de concentración tabulados** (Peterson, Roark), que son datos empíricos, no soluciones exactas.',
        en: 'There is a middle category: cases with **tabulated concentration factors** (Peterson, Roark), which are empirical data rather than exact solutions.',
      },
    ],
    answer: {
      es: '**Analíticos:** 1, 3 y 5 — geometría prismática o axisimétrica regular, donde se cumplen las hipótesis de la teoría clásica. **Numéricos:** 2, 4 y 6 — hay discontinuidades geométricas o cambios de curvatura que generan concentraciones de esfuerzo imposibles de obtener en forma cerrada. El caso 4 admite un atajo: un factor $K_t$ tabulado, que es una medida empírica, no una solución exacta. El criterio general: **si la geometría tiene un detalle que rompe la regularidad, necesitas simular.**',
      en: '**Analytical:** 1, 3 and 5 — prismatic or regular axisymmetric geometry where classical theory assumptions hold. **Numerical:** 2, 4 and 6 — geometric discontinuities or curvature changes produce stress concentrations with no closed form. Case 4 admits a shortcut: a tabulated $K_t$ factor, which is empirical data rather than an exact solution. The general criterion: **if the geometry has a detail that breaks regularity, you need to simulate.**',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-workflow-order',
    moduleId: 'foundations',
    lessonId: 'fea-workflow',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 8,
    title: {
      es: 'Diagnosticar un análisis que falla',
      en: 'Diagnosing a failing analysis',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un compañero te pide ayuda con cuatro análisis. Para cada síntoma, identifica la causa más probable y qué revisarías primero.',
          en: 'A colleague asks for help with four analyses. For each symptom, identify the most likely cause and what you would check first.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'El solver se detiene con «matriz singular» antes de calcular nada.',
            en: 'The solver stops with “singular matrix” before computing anything.',
          },
          {
            es: 'El análisis corre, pero los desplazamientos salen del orden de $10^{8}$ mm.',
            en: 'The analysis runs, but displacements come out on the order of $10^{8}$ mm.',
          },
          {
            es: 'El esfuerzo máximo de von Mises se duplica cada vez que refina la malla, sin estabilizarse nunca.',
            en: 'Peak von Mises stress doubles every time the mesh is refined, never settling.',
          },
          {
            es: 'La suma de las reacciones en los apoyos vale 8 kN, pero la carga aplicada es de 10 kN.',
            en: 'Support reactions sum to 8 kN, but the applied load is 10 kN.',
          },
        ],
      },
    ],
    find: {
      es: 'La causa más probable de cada síntoma y la primera comprobación que harías.',
      en: 'The most likely cause of each symptom and the first check you would run.',
    },
    hints: [
      {
        es: 'Para el caso 1, recuerda qué propiedad pierde $[K]$ cuando falta sujetar un movimiento de cuerpo rígido.',
        en: 'For case 1, recall which property $[K]$ loses when a rigid-body motion is left unrestrained.',
      },
      {
        es: 'Para el caso 2, revisa las **unidades**. Un $E$ introducido en MPa en un modelo en metros da errores de exactamente seis órdenes de magnitud.',
        en: 'For case 2, check the **units**. An $E$ entered in MPa on a model in metres is wrong by exactly six orders of magnitude.',
      },
      {
        es: 'Para el caso 3, pregúntate si el esfuerzo máximo está sobre una arista viva o un punto de aplicación de carga.',
        en: 'For case 3, ask whether the peak stress sits on a sharp edge or at a load application point.',
      },
      {
        es: 'Para el caso 4, piensa a dónde se fue la carga que falta: ¿hay algo más que la esté recibiendo?',
        en: 'For case 4, think about where the missing load went: is something else absorbing it?',
      },
    ],
    answer: {
      es: '**1.** Movimiento de cuerpo rígido sin restringir. Comprueba que las restricciones eliminen los 6 movimientos en 3D (3 en 2D). **2.** Error de unidades, casi con certeza en $E$ o en la carga; verifica la coherencia del sistema de unidades en todo el modelo. **3.** Singularidad de esfuerzo en una arista viva o una carga puntual: el esfuerzo diverge y **nunca** convergerá — no es un problema de malla sino de modelo (Módulo 6). **4.** La carga que falta se está yendo por otro camino: restricciones adicionales no previstas, un contacto que soporta parte de la carga, o carga aplicada sobre una entidad distinta de la esperada.',
      en: '**1.** Unrestrained rigid-body motion. Verify the restraints remove all 6 motions in 3-D (3 in 2-D). **2.** A units error, almost certainly in $E$ or in the load; check unit-system consistency across the whole model. **3.** A stress singularity at a sharp edge or point load: the stress diverges and will **never** converge — it’s a modelling problem, not a mesh problem (Module 6). **4.** The missing load is travelling another path: unintended extra restraints, a contact carrying part of the load, or load applied to a different entity than intended.',
    },
  },
]
