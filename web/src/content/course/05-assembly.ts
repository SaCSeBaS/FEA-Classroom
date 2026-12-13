import type { Module, VideoRef } from '../types'

/**
 * Course module 5 — Matrix assembly.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 *
 * Every number in this module was computed with exact fractions in Python and
 * re-checked by load balance and by the method of joints. Units: N, mm, MPa.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'NcC2c00Zrdo',
  title: '5 Ejemplo ensamble elemento resorte',
  channel: 'Juan F. Botero - Universidad Nacional de Colombia',
  lang: 'es',
  summary: {
    es: 'El ejemplo ensambla elementos resorte. Fíjate en **dónde cae cada término** de las matrices elementales dentro de la matriz global según la numeración de nodos, y en cómo se imponen los apoyos antes de resolver.',
    en: 'The example assembles spring elements. Pay attention to **where each term** of the element matrices lands in the global matrix according to the node numbering, and to how supports are imposed before solving.',
  },
}

export const assembly: Module = {
  id: 'assembly',
  track: 'course',
  number: 5,
  title: { es: 'Ensamblaje de matrices', en: 'Matrix assembly' },
  summary: {
    es: 'De las matrices de cada elemento a la matriz global: restricciones, reacciones y reticulados, con balance de cargas y compatibilidad.',
    en: 'From each element’s matrix to the global matrix: constraints, reactions and trusses, with load balance and compatibility.',
  },
  icon: 'math',
  competencies: ['C1', 'C4'],
  criterion: {
    es: 'Verificas el **balance de cargas** (reacciones = cargas aplicadas) y la **compatibilidad** de desplazamientos en un sistema ensamblado.',
    en: 'You can verify the **load balance** (reactions = applied loads) and the **compatibility** of displacements in an assembled system.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Ensamblar es el paso que convierte muchas matrices pequeñas en el sistema $[K]\\{u\\} = \\{F\\}$ de toda la estructura. Aquí lo haces a mano con resortes y reticulados, y aprendes a comprobarlo.',
        en: 'Assembly is the step that turns many small matrices into the $[K]\\{u\\} = \\{F\\}$ system of the whole structure. Here you do it by hand with springs and trusses, and learn to check it.',
      },
      minutes: 10,
      objectives: [
        { es: 'Identificar los temas del módulo y su criterio de logro.', en: 'Identify the module’s topics and its achievement criterion.' },
        {
          es: 'Reconocer estructuras reales que se modelan como reticulados de barras.',
          en: 'Recognise real structures that are modelled as bar trusses.',
        },
      ],
      hook: {
        es: 'Un modelo de SOLIDWORKS puede tener cientos de miles de elementos. ¿Cómo sabe el programa qué número de qué elemento va en qué casilla de una matriz gigante, y cómo sabes tú que no se equivocó?',
        en: 'A SOLIDWORKS model can have hundreds of thousands of elements. How does the program know which number from which element goes into which cell of a giant matrix, and how do you know it got it right?',
      },
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En el [Módulo 4](/learn/bar-1d/overview) resolviste barras cuyos elementos estaban en fila, uno detrás de otro. Las estructuras reales no son tan ordenadas: los elementos se cruzan, se ramifican y llegan a un mismo nodo desde varias direcciones. El **ensamblaje** es la regla sistemática que lo resuelve, y es exactamente lo que hace cualquier solver: tomar cada elemento, mirar qué nodos une y sumar su rigidez en las filas y columnas de esos nodos.',
            en: 'In [Module 4](/learn/bar-1d/overview) you solved bars whose elements sat in a row, one after another. Real structures are not that tidy: elements cross, branch and reach the same node from several directions. **Assembly** is the systematic rule that handles it, and it is exactly what any solver does: take each element, look at which nodes it joins, and add its stiffness into those nodes’ rows and columns.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Verificas el **balance de cargas** (reacciones = cargas aplicadas) y la **compatibilidad** de desplazamientos en un sistema ensamblado.',
            en: 'You can verify the **load balance** (reactions = applied loads) and the **compatibility** of displacements in an assembled system.',
          },
        },
        { kind: 'h', text: { es: 'Reticulados en la industria', en: 'Trusses in industry' } },
        {
          kind: 'p',
          text: {
            es: 'Las torres de transmisión eléctrica que cruzan los Andes, las armaduras de techo de almacenes agroindustriales y coliseos, y los soportes de fajas transportadoras en minería son **reticulados**: barras unidas en nudos que trabajan, sobre todo, a tracción o compresión. Antes de modelarlos en 3D, un ingeniero estima sus fuerzas con un modelo de barras, y luego usa ese modelo como referencia para verificar el modelo detallado.',
            en: 'The power transmission towers crossing the Andes, the roof trusses of agro-industrial warehouses and sports arenas, and conveyor-belt supports in mining are **trusses**: bars joined at nodes that work mainly in tension or compression. Before modelling them in 3D, an engineer estimates their forces with a bar model, and then uses that model as a reference to verify the detailed one.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Casos ilustrativos', en: 'Illustrative cases' },
          text: {
            es: 'Los números de este módulo son **ilustrativos, para aprender**: no provienen de un diseño real ni sirven para certificar una estructura.',
            en: 'The numbers in this module are **illustrative, for learning**: they do not come from a real design and cannot certify a structure.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '[Conectividad y ensamblaje](/learn/assembly/connectivity-assembly): numerar nodos, la tabla de conectividad y dónde cae cada término.',
              en: '[Connectivity and assembly](/learn/assembly/connectivity-assembly): numbering nodes, the connectivity table and where each term lands.',
            },
            {
              es: '[Apoyos, solución y reacciones](/learn/assembly/restraints-reactions): partición, eliminación de filas y columnas y balance de cargas.',
              en: '[Supports, solution and reactions](/learn/assembly/restraints-reactions): partitioning, row-and-column elimination and load balance.',
            },
            {
              es: '[Reticulados planos](/learn/assembly/plane-trusses): la barra en 2D con $c$ y $s$, un reticulado resuelto a mano y comprobado por nudos.',
              en: '[Plane trusses](/learn/assembly/plane-trusses): the bar in 2D with $c$ and $s$, a truss solved by hand and checked by joints.',
            },
            {
              es: '[Mecanismos y comprobaciones](/learn/assembly/mechanisms-and-checks): cuándo $[K]$ es singular y la lista de verificación de un sistema ensamblado.',
              en: '[Mechanisms and checks](/learn/assembly/mechanisms-and-checks): when $[K]$ is singular and the checklist for an assembled system.',
            },
          ],
        },
      ],
      recap: [
        {
          es: 'Ensamblar es sumar la rigidez de cada elemento en las filas y columnas de sus nodos.',
          en: 'Assembling means adding each element’s stiffness into its nodes’ rows and columns.',
        },
        {
          es: 'Un sistema ensamblado se verifica con balance de cargas y compatibilidad.',
          en: 'An assembled system is verified with load balance and compatibility.',
        },
        {
          es: 'Los reticulados son la aplicación directa: barras en 2D o 3D unidas en nudos.',
          en: 'Trusses are the direct application: bars in 2D or 3D joined at nodes.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'connectivity-assembly',
      title: { es: 'Conectividad y ensamblaje de la matriz global', en: 'Connectivity and assembly of the global matrix' },
      summary: {
        es: 'Con una tabla de conectividad, cada término de cada matriz elemental tiene una dirección en la matriz global. Ensamblas a mano un sistema de resortes numerado a propósito en desorden y descubres las propiedades de $[K]$.',
        en: 'With a connectivity table, every term of every element matrix has an address in the global matrix. You assemble by hand a deliberately scrambled spring system and discover the properties of $[K]$.',
      },
      minutes: 30,
      hook: {
        es: 'Si numeras los nodos en otro orden, ¿cambia la respuesta física? ¿Cambia la matriz? Las dos preguntas tienen respuestas distintas.',
        en: 'If you number the nodes in a different order, does the physical answer change? Does the matrix change? The two questions have different answers.',
      },
      prerequisites: [
        {
          es: 'La matriz del [elemento barra](/learn/bar-1d/bar-element), $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$.',
          en: 'The [bar element](/learn/bar-1d/bar-element) matrix, $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$.',
        },
        {
          es: 'La [barra escalonada](/learn/bar-1d/stepped-bar), donde ensamblaste elementos en fila.',
          en: 'The [stepped bar](/learn/bar-1d/stepped-bar), where you assembled elements in a row.',
        },
      ],
      objectives: [
        {
          es: 'Escribes la tabla de conectividad de un modelo a partir de su esquema.',
          en: 'You write the connectivity table of a model from its sketch.',
        },
        {
          es: 'Ubicas cada término de una matriz elemental en la matriz global.',
          en: 'You place each term of an element matrix in the global matrix.',
        },
        {
          es: 'Ensamblas la matriz global de un sistema de resortes.',
          en: 'You assemble the global matrix of a spring system.',
        },
        {
          es: 'Justificas por qué $[K]$ es simétrica, dispersa y singular antes de imponer apoyos.',
          en: 'You justify why $[K]$ is symmetric, sparse and singular before supports are imposed.',
        },
      ],
      keyTerms: ['connectivity-table', 'assembly', 'stiffness-matrix', 'element-stiffness', 'node', 'rigid-body-motion'],
      exercises: ['c5-spring-parallel', 'c5-connectivity-matrix'],
      deepen: [
        { moduleId: 'formulation', lessonId: 'global-assembly' },
        { moduleId: 'foundations', lessonId: 'degrees-of-freedom' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'Nodos, elementos y conectividad', en: 'Nodes, elements and connectivity' } },
        {
          kind: 'p',
          text: {
            es: 'Tres resortes unen dos paredes. Para que veas que la numeración es arbitraria, los nodos de las paredes son el 1 y el 2, y los interiores el 3 y el 4. Lo único que el ensamblaje necesita saber es **qué nodos une cada elemento**: eso es la **tabla de conectividad**.',
            en: 'Three springs join two walls. To show that numbering is arbitrary, the wall nodes are 1 and 2, and the inner ones 3 and 4. The only thing assembly needs to know is **which nodes each element joins**: that is the **connectivity table**.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c5-spring-network',
          caption: {
            es: 'Sistema de tres resortes. Los nodos 1 y 2 están en las paredes; la carga actúa en el nodo 4.',
            en: 'Three-spring system. Nodes 1 and 2 are on the walls; the load acts at node 4.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Nodo local 1 → global', en: 'Local node 1 → global' },
            { es: 'Nodo local 2 → global', en: 'Local node 2 → global' },
            { es: '$k$ (N/mm)', en: '$k$ (N/mm)' },
          ],
          rows: [
            [{ es: '(1)', en: '(1)' }, { es: '1', en: '1' }, { es: '3', en: '3' }, { es: '200', en: '200' }],
            [{ es: '(2)', en: '(2)' }, { es: '3', en: '3' }, { es: '4', en: '4' }, { es: '100', en: '100' }],
            [{ es: '(3)', en: '(3)' }, { es: '4', en: '4' }, { es: '2', en: '2' }, { es: '200', en: '200' }],
          ],
          caption: {
            es: 'Tabla de conectividad: traduce la numeración local de cada elemento (1, 2) a la numeración global.',
            en: 'Connectivity table: it translates each element’s local numbering (1, 2) into the global numbering.',
          },
        },

        { kind: 'h', text: { es: 'La regla de ensamblaje', en: 'The assembly rule' } },
        {
          kind: 'p',
          text: {
            es: 'Cada matriz elemental $2\\times2$ tiene sus filas y columnas etiquetadas con los nodos **globales** del elemento. Ensamblar es sumar cada término en la casilla global con esas mismas etiquetas. Nada más.',
            en: 'Each $2\\times2$ element matrix has its rows and columns labelled with the element’s **global** nodes. Assembling means adding each term into the global cell with those same labels. Nothing more.',
          },
        },
        {
          kind: 'math',
          id: 'c5-assembly-rule',
          name: { es: 'Regla de ensamblaje', en: 'Assembly rule' },
          tex: 'K_{IJ} = \\sum_{e} k^{(e)}_{ij}, \\qquad I = \\mathrm{conn}(e, i),\\ J = \\mathrm{conn}(e, j)',
          tags: ['assembly', 'stiffness', 'course'],
          caption: {
            es: 'El término $(i, j)$ local del elemento $e$ se suma en la posición $(I, J)$ global que indica la conectividad. Los términos que caen en la misma casilla se suman.',
            en: 'The local term $(i, j)$ of element $e$ is added at the global position $(I, J)$ given by the connectivity. Terms that land in the same cell add up.',
          },
          vars: [
            { sym: 'K_{IJ}', desc: { es: 'Término de la matriz de rigidez global', en: 'Term of the global stiffness matrix' }, unit: '\\mathrm{N/m}' },
            { sym: 'k^{(e)}_{ij}', desc: { es: 'Término de la matriz del elemento $e$', en: 'Term of element $e$’s matrix' }, unit: '\\mathrm{N/m}' },
            { sym: '\\mathrm{conn}(e, i)', desc: { es: 'Nodo global del nodo local $i$ del elemento $e$', en: 'Global node of local node $i$ of element $e$' }, unit: '-' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Elemento (1): nodos 1 y 3', en: 'Element (1): nodes 1 and 3' },
              text: {
                es: 'Etiqueta filas y columnas con 1 y 3. Sus cuatro términos irán a las casillas (1,1), (1,3), (3,1) y (3,3).',
                en: 'Label rows and columns with 1 and 3. Its four terms go to cells (1,1), (1,3), (3,1) and (3,3).',
              },
              tex: 'k^{(1)} = \\begin{array}{c} \\scriptstyle 1 \\\\ \\scriptstyle 3 \\end{array}\\!\\!\\begin{bmatrix} 200 & -200 \\\\ -200 & 200 \\end{bmatrix}',
            },
            {
              title: { es: 'Elemento (2): nodos 3 y 4', en: 'Element (2): nodes 3 and 4' },
              text: {
                es: 'Va a (3,3), (3,4), (4,3) y (4,4). La casilla (3,3) ya tenía 200 del elemento (1): ahora suma 300.',
                en: 'It goes to (3,3), (3,4), (4,3) and (4,4). Cell (3,3) already held 200 from element (1): now it sums to 300.',
              },
              tex: 'k^{(2)} = \\begin{array}{c} \\scriptstyle 3 \\\\ \\scriptstyle 4 \\end{array}\\!\\!\\begin{bmatrix} 100 & -100 \\\\ -100 & 100 \\end{bmatrix}',
            },
            {
              title: { es: 'Elemento (3): nodos 4 y 2', en: 'Element (3): nodes 4 and 2' },
              text: {
                es: 'Cuidado con el orden: el nodo local 1 es el global 4 y el local 2 es el global 2. Va a (4,4), (4,2), (2,4) y (2,2).',
                en: 'Mind the order: local node 1 is global 4 and local 2 is global 2. It goes to (4,4), (4,2), (2,4) and (2,2).',
              },
              tex: 'k^{(3)} = \\begin{array}{c} \\scriptstyle 4 \\\\ \\scriptstyle 2 \\end{array}\\!\\!\\begin{bmatrix} 200 & -200 \\\\ -200 & 200 \\end{bmatrix}',
            },
            {
              title: { es: 'Matriz global', en: 'Global matrix' },
              text: {
                es: 'Las casillas que ningún elemento toca quedan en cero: los nodos 1 y 4 no están unidos, así que $K_{14} = 0$.',
                en: 'Cells no element touches stay at zero: nodes 1 and 4 are not connected, so $K_{14} = 0$.',
              },
              tex: '[K] = \\begin{bmatrix} 200 & 0 & -200 & 0 \\\\ 0 & 200 & 0 & -200 \\\\ -200 & 0 & 300 & -100 \\\\ 0 & -200 & -100 & 300 \\end{bmatrix}\\ \\mathrm{N/mm}',
            },
          ],
        },
        {
          kind: 'figure',
          diagram: 'c5-assembly-map',
          caption: {
            es: 'Mapa de ensamblaje: cada elemento escribe en las filas y columnas de sus nodos. En las casillas compartidas (3,3) y (4,4) se suman dos aportes.',
            en: 'Assembly map: each element writes into its nodes’ rows and columns. In the shared cells (3,3) and (4,4) two contributions add up.',
          },
        },

        { kind: 'h', text: { es: 'Propiedades de la matriz global', en: 'Properties of the global matrix' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Simétrica**: cada elemento lo es, y la suma de simétricas es simétrica. Comprueba $K_{34} = K_{43} = -100$.',
              en: '**Symmetric**: every element is, and a sum of symmetric matrices is symmetric. Check $K_{34} = K_{43} = -100$.',
            },
            {
              es: '**Diagonal positiva**: $K_{II}$ es la suma de las rigideces de todos los elementos que llegan al nodo $I$. Un cero en la diagonal es un nodo sin rigidez: señal de alarma.',
              en: '**Positive diagonal**: $K_{II}$ is the sum of the stiffnesses of all elements reaching node $I$. A zero on the diagonal is a node with no stiffness: a warning sign.',
            },
            {
              es: '**Dispersa**: solo hay términos fuera de la diagonal entre nodos unidos por un elemento. En modelos grandes, casi toda la matriz es cero, y los solvers lo aprovechan.',
              en: '**Sparse**: off-diagonal terms only exist between nodes joined by an element. In large models almost the whole matrix is zero, and solvers exploit that.',
            },
            {
              es: '**Singular** antes de apoyar: cada fila suma cero. Si desplazas todos los nodos lo mismo, $[K]\\{1, 1, 1, 1\\}^T = \\{0, 0, 0, 0\\}^T$: un movimiento de cuerpo rígido sin fuerzas. Por eso $\\det[K] = 0$ y el sistema todavía no tiene solución única.',
              en: '**Singular** before supports: each row sums to zero. If you move every node by the same amount, $[K]\\{1, 1, 1, 1\\}^T = \\{0, 0, 0, 0\\}^T$: a rigid-body motion with no forces. That is why $\\det[K] = 0$ and the system has no unique solution yet.',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Respuesta a la pregunta inicial: renumerar los nodos **reordena** filas y columnas de $[K]$ (la matriz cambia de aspecto), pero el sistema describe la misma física y los desplazamientos de cada punto no cambian. Los solvers renumeran internamente para que los términos no nulos queden cerca de la diagonal y la solución sea más rápida.',
            en: 'Answer to the opening question: renumbering nodes **reorders** the rows and columns of $[K]$ (the matrix looks different), but the system describes the same physics and the displacement of each point does not change. Solvers renumber internally so that non-zero terms sit near the diagonal and the solution is faster.',
          },
        },
        {
          kind: 'p',
          text: {
            es: '**En SOLIDWORKS** nunca ves esta matriz: el programa construye la conectividad a partir de la malla y ensambla solo. Lo que sí puedes consultar son los detalles de la malla (número de nodos y de elementos). Con tres grados de libertad por nodo en un sólido, el número de ecuaciones es unas tres veces el número de nodos.',
            en: '**In SOLIDWORKS** you never see this matrix: the program builds the connectivity from the mesh and assembles on its own. What you can look at is the mesh details (number of nodes and elements). With three degrees of freedom per node in a solid, the number of equations is about three times the number of nodes.',
          },
        },
        {
          kind: 'lab',
          lab: 'spring-system',
          preset: { n: 3, k1: 200, k2: 100, k3: 200, F: 800 },
          caption: {
            es: 'Arma un sistema de resortes, mira la matriz que se ensambla y cambia una rigidez: ¿qué casillas de $[K]$ cambian y cuáles no?',
            en: 'Build a spring system, look at the matrix being assembled and change one stiffness: which cells of $[K]$ change and which do not?',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: ensamblar por orden de elemento', en: 'Common mistake: assembling by element order' },
          text: {
            es: 'Es tentador poner el elemento 1 en el bloque (1,2), el elemento 2 en el (2,3), y así, como en una barra en fila. Eso solo funciona si la numeración es consecutiva. Aquí daría una matriz equivocada que **sigue siendo simétrica y con filas que suman cero**, así que esas comprobaciones no te salvan. Usa siempre la tabla de conectividad y comprueba que cada $K_{II}$ sea la suma de los resortes que llegan a $I$.',
            en: 'It is tempting to put element 1 into block (1,2), element 2 into (2,3), and so on, as for a bar in a row. That only works with consecutive numbering. Here it would give a wrong matrix that **is still symmetric with rows summing to zero**, so those checks won’t save you. Always use the connectivity table and check that each $K_{II}$ is the sum of the springs reaching $I$.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Renumera los nodos en orden de izquierda a derecha (1, 2, 3, 4) y vuelve a ensamblar. ¿Qué forma tiene ahora la matriz? Después intenta el [ejercicio de conectividad](/exercises/c5-connectivity-matrix), donde un nodo recibe tres elementos.',
            en: 'Renumber the nodes left to right (1, 2, 3, 4) and assemble again. What shape does the matrix have now? Then try the [connectivity exercise](/exercises/c5-connectivity-matrix), where one node receives three elements.',
          },
        },
      ],
      recap: [
        {
          es: 'La tabla de conectividad dice qué nodos globales une cada elemento.',
          en: 'The connectivity table states which global nodes each element joins.',
        },
        {
          es: 'Ensamblar: cada término $k^{(e)}_{ij}$ se suma en $K_{IJ}$ según la conectividad.',
          en: 'Assemble: each term $k^{(e)}_{ij}$ is added into $K_{IJ}$ according to the connectivity.',
        },
        {
          es: '$[K]$ es simétrica, dispersa, con diagonal positiva y singular antes de apoyar.',
          en: '$[K]$ is symmetric, sparse, with a positive diagonal, and singular before supports.',
        },
        {
          es: 'Renumerar cambia el aspecto de $[K]$, no la física.',
          en: 'Renumbering changes how $[K]$ looks, not the physics.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'restraints-reactions',
      title: { es: 'Apoyos, solución y reacciones', en: 'Supports, solution and reactions' },
      summary: {
        es: 'Particionas el sistema en grados de libertad libres y restringidos, resuelves los desplazamientos, recuperas las reacciones con el sistema completo y compruebas que equilibren las cargas.',
        en: 'You partition the system into free and restrained degrees of freedom, solve for the displacements, recover the reactions from the full system and check that they balance the loads.',
      },
      minutes: 30,
      hook: {
        es: 'Cuando borras las filas de los apoyos para resolver, ¿pierdes esa información para siempre? ¿De dónde salen entonces las reacciones?',
        en: 'When you delete the supports’ rows to solve, is that information lost for good? Then where do the reactions come from?',
      },
      prerequisites: [
        {
          es: '[Conectividad y ensamblaje](/learn/assembly/connectivity-assembly): la matriz global de los tres resortes.',
          en: '[Connectivity and assembly](/learn/assembly/connectivity-assembly): the global matrix of the three springs.',
        },
        {
          es: 'Resolver un sistema lineal $2\\times2$.',
          en: 'Solving a $2\\times2$ linear system.',
        },
      ],
      objectives: [
        {
          es: 'Clasificas los grados de libertad en libres y restringidos y particionas $[K]$.',
          en: 'You classify degrees of freedom as free or restrained and partition $[K]$.',
        },
        {
          es: 'Resuelves los desplazamientos libres, incluso con un desplazamiento impuesto no nulo.',
          en: 'You solve for the free displacements, even with a non-zero prescribed displacement.',
        },
        {
          es: 'Calculas las reacciones con las filas restringidas.',
          en: 'You calculate the reactions from the restrained rows.',
        },
        {
          es: 'Verificas el balance de cargas y la compatibilidad de un sistema ensamblado.',
          en: 'You verify the load balance and compatibility of an assembled system.',
        },
      ],
      keyTerms: ['dof-partitioning', 'essential-bc', 'reaction-force', 'constraint', 'boundary-condition', 'penalty-constraint'],
      exercises: ['c5-spring-parallel', 'c5-support-settlement'],
      deepen: [
        { moduleId: 'formulation', lessonId: 'global-assembly' },
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'Libres y restringidos', en: 'Free and restrained' } },
        {
          kind: 'p',
          text: {
            es: 'En cada grado de libertad conoces **una** de dos cosas: o el desplazamiento (un apoyo, condición esencial) o la fuerza aplicada (que puede ser cero). Nunca ambas, nunca ninguna. Agrupa los libres ($f$) y los restringidos ($r$), y el sistema se parte en cuatro bloques:',
            en: 'At each degree of freedom you know **one** of two things: either the displacement (a support, essential condition) or the applied force (which may be zero). Never both, never neither. Group the free ($f$) and restrained ($r$) ones, and the system splits into four blocks:',
          },
        },
        {
          kind: 'math',
          id: 'c5-partitioned-system',
          name: { es: 'Sistema particionado', en: 'Partitioned system' },
          tex: '\\begin{bmatrix} K_{ff} & K_{fr} \\\\ K_{rf} & K_{rr} \\end{bmatrix}\\begin{Bmatrix} u_f \\\\ u_r \\end{Bmatrix} = \\begin{Bmatrix} F_f \\\\ F_r + R \\end{Bmatrix}',
          tags: ['assembly', 'boundary-conditions', 'course'],
          caption: {
            es: 'Incógnitas: $u_f$ (arriba) y las reacciones $R$ (abajo). Datos: $u_r$ (normalmente cero), las cargas $F_f$ y las cargas $F_r$ que caigan sobre los apoyos.',
            en: 'Unknowns: $u_f$ (top) and the reactions $R$ (bottom). Known: $u_r$ (usually zero), the loads $F_f$ and any loads $F_r$ that fall on the supports.',
          },
          vars: [
            { sym: 'u_f', desc: { es: 'Desplazamientos libres (incógnitas)', en: 'Free displacements (unknown)' }, unit: '\\mathrm{m}' },
            { sym: 'u_r', desc: { es: 'Desplazamientos impuestos en los apoyos', en: 'Prescribed displacements at the supports' }, unit: '\\mathrm{m}' },
            { sym: 'F_f,\\ F_r', desc: { es: 'Cargas aplicadas en GDL libres y restringidos', en: 'Applied loads at free and restrained DOFs' }, unit: '\\mathrm{N}' },
            { sym: 'R', desc: { es: 'Reacciones en los apoyos', en: 'Support reactions' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'c5-partition',
          caption: {
            es: 'Primero se resuelve el bloque libre; después las filas restringidas, que se habían apartado, dan las reacciones.',
            en: 'The free block is solved first; then the restrained rows, which had been set aside, give the reactions.',
          },
        },
        {
          kind: 'math',
          id: 'c5-reaction-recovery',
          name: { es: 'Solución particionada y reacciones', en: 'Partitioned solution and reactions' },
          tex: 'K_{ff}\\,u_f = F_f - K_{fr}\\,u_r, \\qquad R = K_{rf}\\,u_f + K_{rr}\\,u_r - F_r',
          tags: ['assembly', 'reactions', 'course'],
          caption: {
            es: 'Con apoyos fijos ($u_r = 0$) se simplifica a $K_{ff}u_f = F_f$ y $R = K_{rf}u_f - F_r$. $K_{ff}$ ya no es singular si los apoyos impiden todo movimiento de cuerpo rígido.',
            en: 'With fixed supports ($u_r = 0$) it simplifies to $K_{ff}u_f = F_f$ and $R = K_{rf}u_f - F_r$. $K_{ff}$ is no longer singular if the supports stop every rigid-body motion.',
          },
          vars: [
            { sym: 'K_{ff}', desc: { es: 'Bloque libre–libre de $[K]$', en: 'Free–free block of $[K]$' }, unit: '\\mathrm{N/m}' },
            { sym: 'K_{rf},\\ K_{fr}', desc: { es: 'Bloques de acoplamiento (uno es la transpuesta del otro)', en: 'Coupling blocks (one is the transpose of the other)' }, unit: '\\mathrm{N/m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Respuesta a la pregunta inicial: las filas restringidas no se borran, se **apartan**. Eliminar filas y columnas es una forma de ordenar el cálculo, no de perder información. Los programas también usan variantes equivalentes, como poner un 1 en la diagonal y ceros en el resto de la fila o una rigidez de penalización muy grande, pero todos recuperan las reacciones al final.',
            en: 'Answer to the opening question: the restrained rows are not deleted, they are **set aside**. Eliminating rows and columns is a way of organising the calculation, not of losing information. Programs also use equivalent variants, such as a 1 on the diagonal with zeros in the rest of the row, or a very large penalty stiffness, but they all recover the reactions at the end.',
          },
        },

        { kind: 'h', text: { es: 'Ejemplo: los tres resortes', en: 'Example: the three springs' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Clasificar', en: 'Classify' },
              text: {
                es: 'Nodos 1 y 2 en las paredes: $u_1 = u_2 = 0$, restringidos. Nodos 3 y 4: libres, con $F_3 = 0$ y $F_4 = 800$ N.',
                en: 'Nodes 1 and 2 on the walls: $u_1 = u_2 = 0$, restrained. Nodes 3 and 4: free, with $F_3 = 0$ and $F_4 = 800$ N.',
              },
            },
            {
              title: { es: 'Bloque libre', en: 'Free block' },
              text: {
                es: 'Filas y columnas 3 y 4 de la matriz global. Su determinante es $300 \\times 300 - 100^2 = 80\\,000 \\neq 0$: ya no es singular.',
                en: 'Rows and columns 3 and 4 of the global matrix. Its determinant is $300 \\times 300 - 100^2 = 80\\,000 \\neq 0$: no longer singular.',
              },
              tex: '\\begin{bmatrix} 300 & -100 \\\\ -100 & 300 \\end{bmatrix}\\begin{Bmatrix} u_3 \\\\ u_4 \\end{Bmatrix} = \\begin{Bmatrix} 0 \\\\ 800 \\end{Bmatrix}',
            },
            {
              title: { es: 'Resolver', en: 'Solve' },
              text: {
                es: 'Regla de Cramer o eliminación: $u_3 = (0 \\cdot 300 + 100 \\cdot 800)/80\\,000$ y $u_4 = (300 \\cdot 800 + 100 \\cdot 0)/80\\,000$.',
                en: 'Cramer’s rule or elimination: $u_3 = (0 \\cdot 300 + 100 \\cdot 800)/80\\,000$ and $u_4 = (300 \\cdot 800 + 100 \\cdot 0)/80\\,000$.',
              },
              tex: 'u_3 = 1.0\\ \\mathrm{mm}, \\qquad u_4 = 3.0\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Reacciones con las filas 1 y 2', en: 'Reactions from rows 1 and 2' },
              text: {
                es: 'No hay cargas sobre los apoyos ($F_r = 0$). Ambas reacciones apuntan hacia $-x$.',
                en: 'There are no loads on the supports ($F_r = 0$). Both reactions point towards $-x$.',
              },
              tex: 'R_1 = -200\\,u_3 = -200\\ \\mathrm{N}, \\qquad R_2 = -200\\,u_4 = -600\\ \\mathrm{N}',
            },
            {
              title: { es: 'Balance de cargas', en: 'Load balance' },
              text: {
                es: 'La suma de reacciones y cargas debe ser cero (hasta el redondeo). Aquí cierra exactamente.',
                en: 'The sum of reactions and loads must be zero (up to round-off). Here it closes exactly.',
              },
              tex: 'R_1 + R_2 + F_4 = -200 - 600 + 800 = 0 \\ \\checkmark',
            },
          ],
        },
        {
          kind: 'math',
          id: 'c5-load-balance',
          name: { es: 'Balance de cargas', en: 'Load balance' },
          tex: '\\sum R_x + \\sum F_x = 0, \\qquad \\sum R_y + \\sum F_y = 0',
          tags: ['verification', 'reactions', 'course'],
          caption: {
            es: 'En cada dirección, reacciones más cargas aplicadas suman cero. En 2D o 3D añade también el balance de momentos respecto a un punto.',
            en: 'In each direction, reactions plus applied loads sum to zero. In 2D or 3D also add the moment balance about a point.',
          },
          vars: [
            { sym: 'R', desc: { es: 'Reacciones calculadas', en: 'Computed reactions' }, unit: '\\mathrm{N}' },
            { sym: 'F', desc: { es: 'Cargas aplicadas (incluidas las que caen sobre apoyos)', en: 'Applied loads (including those on supports)' }, unit: '\\mathrm{N}' },
          ],
        },

        { kind: 'h', text: { es: 'Compatibilidad', en: 'Compatibility' } },
        {
          kind: 'p',
          text: {
            es: 'El balance global no basta: un error que mueva carga de un nodo a otro podría seguir sumando cero. La **compatibilidad** comprueba lo local. Como los elementos que comparten un nodo comparten su desplazamiento, el alargamiento de cada resorte sale de los desplazamientos de sus extremos, y con él su fuerza. Luego, cada nodo libre debe estar en equilibrio:',
            en: 'Global balance is not enough: a mistake that moves load from one node to another could still sum to zero. **Compatibility** checks the local picture. Since elements sharing a node share its displacement, each spring’s elongation follows from its end displacements, and from that its force. Then every free node must be in equilibrium:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Resorte', en: 'Spring' },
            { es: 'Alargamiento (mm)', en: 'Elongation (mm)' },
            { es: 'Fuerza interna (N)', en: 'Internal force (N)' },
          ],
          rows: [
            [{ es: '(1) 1–3', en: '(1) 1–3' }, { es: '$u_3 - u_1 = 1$', en: '$u_3 - u_1 = 1$' }, { es: '+200 (tracción)', en: '+200 (tension)' }],
            [{ es: '(2) 3–4', en: '(2) 3–4' }, { es: '$u_4 - u_3 = 2$', en: '$u_4 - u_3 = 2$' }, { es: '+200 (tracción)', en: '+200 (tension)' }],
            [{ es: '(3) 4–2', en: '(3) 4–2' }, { es: '$u_2 - u_4 = -3$', en: '$u_2 - u_4 = -3$' }, { es: '−600 (compresión)', en: '−600 (compression)' }],
          ],
          caption: {
            es: 'Nodo 3: el resorte 1 tira hacia la izquierda con 200 N y el 2 hacia la derecha con 200 N ✓. Nodo 4: el resorte 2 tira hacia la izquierda con 200 N, el 3 empuja hacia la izquierda con 600 N y la carga empuja a la derecha con 800 N ✓.',
            en: 'Node 3: spring 1 pulls left with 200 N and spring 2 pulls right with 200 N ✓. Node 4: spring 2 pulls left with 200 N, spring 3 pushes left with 600 N and the load pushes right with 800 N ✓.',
          },
        },
        {
          kind: 'p',
          text: {
            es: '**En SOLIDWORKS** la reacción se obtiene listando las fuerzas resultantes de las caras o aristas con sujeción (en la interfaz inglesa, *List Result Force* → *Reaction force*). Compara su suma, componente por componente, con la resultante de tus cargas: es la verificación más barata que existe y deberías hacerla en cada estudio.',
            en: '**In SOLIDWORKS** the reaction is obtained by listing the result forces on the fixed faces or edges (*List Result Force* → *Reaction force*). Compare their sum, component by component, with the resultant of your loads: it is the cheapest verification there is and you should do it in every study.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: olvidar las cargas sobre los apoyos', en: 'Common mistake: forgetting loads on the supports' },
          text: {
            es: 'Si una carga cae justo sobre un nodo restringido (por ejemplo, la mitad de una carga repartida), no mueve nada, pero **sí** cambia la reacción: $R = K_{rf}u_f - F_r$. Si la omites, el balance no cierra por exactamente esa cantidad. Al revés, si el balance falla, busca primero cargas aplicadas sobre apoyos y signos invertidos.',
            en: 'If a load falls right on a restrained node (for example, half of a distributed load), it moves nothing, but it **does** change the reaction: $R = K_{rf}u_f - F_r$. If you leave it out, the balance misses by exactly that amount. Conversely, if the balance fails, look first for loads applied on supports and flipped signs.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Libera el nodo 2 (quita la pared derecha) y resuelve de nuevo: ¿cuánto vale $R_1$ ahora y por qué era predecible sin calcular? Para practicar con un apoyo que se mueve, resuelve el [ejercicio del asentamiento](/exercises/c5-support-settlement).',
            en: 'Release node 2 (remove the right-hand wall) and solve again: what is $R_1$ now, and why was it predictable without calculating? To practise with a support that moves, solve the [settlement exercise](/exercises/c5-support-settlement).',
          },
        },
      ],
      recap: [
        {
          es: 'Cada GDL tiene un dato: desplazamiento (restringido) o fuerza (libre).',
          en: 'Each DOF has one known: displacement (restrained) or force (free).',
        },
        {
          es: 'Se resuelve $K_{ff}u_f = F_f - K_{fr}u_r$; las reacciones salen de las filas apartadas.',
          en: 'Solve $K_{ff}u_f = F_f - K_{fr}u_r$; the reactions come from the rows set aside.',
        },
        {
          es: 'Balance de cargas: reacciones más cargas suman cero en cada dirección.',
          en: 'Load balance: reactions plus loads sum to zero in each direction.',
        },
        {
          es: 'Compatibilidad: con los desplazamientos nodales, cada elemento y cada nodo deben cuadrar.',
          en: 'Compatibility: with the nodal displacements, every element and every node must add up.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'plane-trusses',
      title: { es: 'Reticulados planos: la barra en 2D', en: 'Plane trusses: the bar in 2D' },
      summary: {
        es: 'Una barra inclinada sigue siendo un resorte axial, pero sus nodos se mueven en $x$ e $y$. Con los cosenos directores $c$ y $s$ escribes su matriz $4\\times4$, resuelves a mano un reticulado de dos barras y compruebas sus fuerzas por el método de los nudos.',
        en: 'An inclined bar is still an axial spring, but its nodes move in $x$ and $y$. With the direction cosines $c$ and $s$ you write its $4\\times4$ matrix, solve a two-bar truss by hand and check its forces by the method of joints.',
      },
      minutes: 40,
      hook: {
        es: 'Un tecle de 10 kN cuelga de dos tirantes inclinados. ¿Cuál de los dos trabaja más, el largo o el corto? ¿Y hacia dónde se mueve el gancho: solo hacia abajo?',
        en: 'A 10 kN hoist hangs from two inclined tie rods. Which of the two works harder, the long one or the short one? And which way does the hook move: only downwards?',
      },
      prerequisites: [
        {
          es: '[Apoyos, solución y reacciones](/learn/assembly/restraints-reactions): partición y balance.',
          en: '[Supports, solution and reactions](/learn/assembly/restraints-reactions): partitioning and balance.',
        },
        {
          es: 'Trigonometría básica y equilibrio de un nudo con $\\sum F_x = 0$, $\\sum F_y = 0$ ([Módulo 2](/learn/review/overview)).',
          en: 'Basic trigonometry and joint equilibrium with $\\sum F_x = 0$, $\\sum F_y = 0$ ([Module 2](/learn/review/overview)).',
        },
      ],
      objectives: [
        {
          es: 'Calculas $L$, $c$ y $s$ de una barra a partir de las coordenadas de sus nodos.',
          en: 'You calculate $L$, $c$ and $s$ of a bar from its nodal coordinates.',
        },
        {
          es: 'Escribes la matriz de rigidez $4\\times4$ de una barra plana en coordenadas globales.',
          en: 'You write the $4\\times4$ stiffness matrix of a plane bar in global coordinates.',
        },
        {
          es: 'Ensamblas y resuelves un reticulado de dos barras y obtienes fuerzas, esfuerzos y reacciones.',
          en: 'You assemble and solve a two-bar truss and obtain forces, stresses and reactions.',
        },
        {
          es: 'Compruebas las fuerzas axiales con el método de los nudos.',
          en: 'You check the axial forces with the method of joints.',
        },
      ],
      keyTerms: ['truss-element', 'direction-cosines', 'method-of-joints', 'assembly', 'reaction-force', 'degree-of-freedom'],
      exercises: ['c5-bracket-truss', 'c5-three-bar-truss'],
      deepen: [
        { moduleId: 'elements', lessonId: 'bar-and-beam-elements' },
        { moduleId: 'formulation', lessonId: 'element-stiffness-matrix' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'De 1D a 2D: proyectar sobre el eje', en: 'From 1D to 2D: projecting onto the axis' } },
        {
          kind: 'p',
          text: {
            es: 'Una barra inclinada sigue resistiendo solo a lo largo de su eje. Lo nuevo es que cada nodo tiene **dos** grados de libertad, $u_x$ y $u_y$. Lo que estira la barra es la **proyección** de esos desplazamientos sobre su eje: $u\' = c\\,u_x + s\\,u_y$. Un desplazamiento perpendicular a la barra no la estira (en pequeños desplazamientos).',
            en: 'An inclined bar still only resists along its axis. What’s new is that each node has **two** degrees of freedom, $u_x$ and $u_y$. What stretches the bar is the **projection** of those displacements onto its axis: $u\' = c\\,u_x + s\\,u_y$. A displacement perpendicular to the bar does not stretch it (for small displacements).',
          },
        },
        {
          kind: 'figure',
          diagram: 'c5-truss-transform',
          caption: {
            es: 'El eje local $x\'$ sigue la barra. Solo la componente del desplazamiento a lo largo de $x\'$ cambia su longitud.',
            en: 'The local axis $x\'$ follows the bar. Only the displacement component along $x\'$ changes its length.',
          },
        },
        {
          kind: 'math',
          id: 'c5-direction-cosines',
          name: { es: 'Longitud y cosenos directores de una barra plana', en: 'Length and direction cosines of a plane bar' },
          tex: 'L = \\sqrt{(x_j - x_i)^2 + (y_j - y_i)^2}, \\qquad c = \\frac{x_j - x_i}{L}, \\qquad s = \\frac{y_j - y_i}{L}',
          tags: ['truss', 'geometry', 'course'],
          caption: {
            es: 'Se calculan del nodo $i$ al nodo $j$. Si inviertes el orden, $c$ y $s$ cambian de signo, pero la matriz de rigidez no cambia.',
            en: 'They are computed from node $i$ to node $j$. If you swap the order, $c$ and $s$ change sign, but the stiffness matrix does not change.',
          },
          vars: [
            { sym: 'x_i,\\ y_i', desc: { es: 'Coordenadas del nodo inicial', en: 'Coordinates of the start node' }, unit: '\\mathrm{m}' },
            { sym: 'c,\\ s', desc: { es: 'Coseno y seno del ángulo de la barra con el eje $x$', en: 'Cosine and sine of the bar’s angle with the $x$ axis' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'c5-truss-element-matrix',
          name: { es: 'Matriz de rigidez de la barra plana (coordenadas globales)', en: 'Plane bar stiffness matrix (global coordinates)' },
          tex: '[k] = \\frac{EA}{L}\\begin{bmatrix} c^2 & cs & -c^2 & -cs \\\\ cs & s^2 & -cs & -s^2 \\\\ -c^2 & -cs & c^2 & cs \\\\ -cs & -s^2 & cs & s^2 \\end{bmatrix}',
          tags: ['truss', 'stiffness', 'element', 'course'],
          caption: {
            es: 'Orden de los GDL: $\\{u_{xi}, u_{yi}, u_{xj}, u_{yj}\\}$. Es la matriz $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ de siempre, proyectada a $x$ e $y$. Con $c = 1$, $s = 0$ vuelves a la barra horizontal.',
            en: 'DOF order: $\\{u_{xi}, u_{yi}, u_{xj}, u_{yj}\\}$. It is the usual $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ matrix, projected onto $x$ and $y$. With $c = 1$, $s = 0$ you get back the horizontal bar.',
          },
          vars: [
            { sym: 'EA/L', desc: { es: 'Rigidez axial de la barra', en: 'Bar axial stiffness' }, unit: '\\mathrm{N/m}' },
            { sym: 'c,\\ s', desc: { es: 'Cosenos directores', en: 'Direction cosines' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'c5-truss-member-force',
          name: { es: 'Fuerza axial en una barra plana', en: 'Axial force in a plane bar' },
          tex: 'N = \\frac{EA}{L}\\left[c\\,(u_{xj} - u_{xi}) + s\\,(u_{yj} - u_{yi})\\right]',
          tags: ['truss', 'stress', 'course'],
          caption: {
            es: 'El corchete es el alargamiento de la barra. $N > 0$ es tracción. El esfuerzo es $\\sigma = N/A$.',
            en: 'The bracket is the bar’s elongation. $N > 0$ is tension. The stress is $\\sigma = N/A$.',
          },
          vars: [
            { sym: 'N', desc: { es: 'Fuerza axial interna', en: 'Internal axial force' }, unit: '\\mathrm{N}' },
            { sym: 'u_{xi}, u_{yi}, u_{xj}, u_{yj}', desc: { es: 'Desplazamientos globales de los nodos', en: 'Global nodal displacements' }, unit: '\\mathrm{m}' },
          ],
        },

        { kind: 'h', text: { es: 'Ejemplo: dos tirantes que cuelgan un tecle', en: 'Example: two tie rods holding a hoist' } },
        {
          kind: 'p',
          text: {
            es: 'Los nodos 1 y 2 están articulados al techo; el nodo 3, donde cuelga la carga $P = 10$ kN, está libre. Ambas barras son de acero, $E = 200\\,000$ MPa y $A = 100$ mm². Como cuelgan, las dos trabajarán a tracción y no hay riesgo de pandeo.',
            en: 'Nodes 1 and 2 are pinned to the ceiling; node 3, where the load $P = 10$ kN hangs, is free. Both bars are steel, $E = 200\\,000$ MPa and $A = 100$ mm². Since they hang, both will work in tension and there is no buckling risk.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c5-truss-two-bar',
          caption: {
            es: 'Reticulado de dos barras. Las barras resultan perpendiculares entre sí ($0.8 \\cdot (-0.6) + (-0.6)(-0.8) = 0$), un detalle que facilita la comprobación por nudos.',
            en: 'Two-bar truss. The bars turn out to be perpendicular to each other ($0.8 \\cdot (-0.6) + (-0.6)(-0.8) = 0$), a detail that makes the joint check easier.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: '1. Geometría de cada barra', en: '1. Geometry of each bar' },
              text: {
                es: 'Barra (1) de 1 a 3: $\\Delta x = 1200$, $\\Delta y = -900$. Barra (2) de 2 a 3: $\\Delta x = -675$, $\\Delta y = -900$.',
                en: 'Bar (1) from 1 to 3: $\\Delta x = 1200$, $\\Delta y = -900$. Bar (2) from 2 to 3: $\\Delta x = -675$, $\\Delta y = -900$.',
              },
              tex: '\\begin{aligned} L_1 &= 1500\\ \\mathrm{mm}, & c_1 &= 0.8, & s_1 &= -0.6, & k_1 &= \\tfrac{200\\,000 \\times 100}{1500} = 13\\,333.3\\ \\mathrm{N/mm} \\\\ L_2 &= 1125\\ \\mathrm{mm}, & c_2 &= -0.6, & s_2 &= -0.8, & k_2 &= \\tfrac{200\\,000 \\times 100}{1125} = 17\\,777.8\\ \\mathrm{N/mm} \\end{aligned}',
            },
            {
              title: { es: '2. Solo hacen falta los términos del nodo 3', en: '2. Only node 3’s terms are needed' },
              text: {
                es: 'Los nodos 1 y 2 están fijos, así que de cada matriz $4\\times4$ solo interesa el bloque $2\\times2$ del nodo $j = 3$: $k\\begin{bmatrix} c^2 & cs \\\\ cs & s^2 \\end{bmatrix}$.',
                en: 'Nodes 1 and 2 are fixed, so from each $4\\times4$ matrix only the $2\\times2$ block of node $j = 3$ matters: $k\\begin{bmatrix} c^2 & cs \\\\ cs & s^2 \\end{bmatrix}$.',
              },
              tex: 'k_1\\begin{bmatrix} 0.64 & -0.48 \\\\ -0.48 & 0.36 \\end{bmatrix} = \\begin{bmatrix} 8533.3 & -6400 \\\\ -6400 & 4800 \\end{bmatrix}, \\quad k_2\\begin{bmatrix} 0.36 & 0.48 \\\\ 0.48 & 0.64 \\end{bmatrix} = \\begin{bmatrix} 6400 & 8533.3 \\\\ 8533.3 & 11\\,377.8 \\end{bmatrix}',
            },
            {
              title: { es: '3. Ensamblar el bloque libre', en: '3. Assemble the free block' },
              text: {
                es: 'Las dos barras llegan al nodo 3, así que sus bloques se suman. La carga es $P$ hacia abajo: $F_{y3} = -10\\,000$ N.',
                en: 'Both bars reach node 3, so their blocks add up. The load is $P$ downwards: $F_{y3} = -10\\,000$ N.',
              },
              tex: '\\begin{bmatrix} 14\\,933.3 & 2133.3 \\\\ 2133.3 & 16\\,177.8 \\end{bmatrix}\\begin{Bmatrix} u_{x3} \\\\ u_{y3} \\end{Bmatrix} = \\begin{Bmatrix} 0 \\\\ -10\\,000 \\end{Bmatrix}',
            },
            {
              title: { es: '4. Resolver', en: '4. Solve' },
              text: {
                es: 'Determinante: $14\\,933.3 \\times 16\\,177.8 - 2133.3^2 = 2.3704\\times10^{8}$. El gancho baja 0.63 mm, pero **también se desplaza 0.09 mm hacia la derecha**, hacia la barra más corta y rígida.',
                en: 'Determinant: $14\\,933.3 \\times 16\\,177.8 - 2133.3^2 = 2.3704\\times10^{8}$. The hook drops 0.63 mm, but **also shifts 0.09 mm to the right**, towards the shorter, stiffer bar.',
              },
              tex: 'u_{x3} = \\frac{-2133.3 \\times (-10\\,000)}{2.3704\\times10^{8}} = +0.090\\ \\mathrm{mm}, \\qquad u_{y3} = \\frac{14\\,933.3 \\times (-10\\,000)}{2.3704\\times10^{8}} = -0.630\\ \\mathrm{mm}',
            },
            {
              title: { es: '5. Fuerzas y esfuerzos en las barras', en: '5. Bar forces and stresses' },
              text: {
                es: 'Con la fórmula de la fuerza axial; los nodos 1 y 2 no se mueven. Las dos barras se alargan lo mismo (0.45 mm), pero la corta es más rígida y lleva más fuerza.',
                en: 'Using the axial-force formula; nodes 1 and 2 don’t move. Both bars lengthen by the same amount (0.45 mm), but the short one is stiffer and carries more force.',
              },
              tex: '\\begin{aligned} N_1 &= 13\\,333.3\\,[0.8(0.09) + (-0.6)(-0.63)] = 13\\,333.3 \\times 0.45 = +6000\\ \\mathrm{N}, & \\sigma_1 &= 60\\ \\mathrm{MPa} \\\\ N_2 &= 17\\,777.8\\,[(-0.6)(0.09) + (-0.8)(-0.63)] = 17\\,777.8 \\times 0.45 = +8000\\ \\mathrm{N}, & \\sigma_2 &= 80\\ \\mathrm{MPa} \\end{aligned}',
            },
            {
              title: { es: '6. Reacciones', en: '6. Reactions' },
              text: {
                es: 'Cada barra en tracción tira de su apoyo hacia el nodo 3; la reacción es igual y opuesta. Con las filas restringidas:',
                en: 'Each bar in tension pulls its support towards node 3; the reaction is equal and opposite. From the restrained rows:',
              },
              tex: 'R_1 = (-4800,\\ +3600)\\ \\mathrm{N}, \\qquad R_2 = (+4800,\\ +6400)\\ \\mathrm{N}',
            },
          ],
        },

        { kind: 'h', text: { es: 'Verificación: balance y método de los nudos', en: 'Verification: balance and method of joints' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Balance de cargas**: $\\sum R_x = -4800 + 4800 = 0$ ✓; $\\sum R_y = 3600 + 6400 = 10\\,000$ N, igual a $P$ ✓.',
              en: '**Load balance**: $\\sum R_x = -4800 + 4800 = 0$ ✓; $\\sum R_y = 3600 + 6400 = 10\\,000$ N, equal to $P$ ✓.',
            },
            {
              es: '**Método de los nudos** en el nodo 3, con las barras a tracción tirando del nudo hacia 1, en la dirección $(-0.8, 0.6)$, y hacia 2, en la dirección $(0.6, 0.8)$: $\\sum F_x = -0.8N_1 + 0.6N_2 = 0$ y $\\sum F_y = 0.6N_1 + 0.8N_2 - 10\\,000 = 0$. De la primera, $N_1 = 0.75N_2$; en la segunda, $1.25N_2 = 10\\,000$: $N_2 = 8000$ N y $N_1 = 6000$ N ✓, sin usar ninguna rigidez.',
              en: '**Method of joints** at node 3, with the bars in tension pulling the joint towards 1, along $(-0.8, 0.6)$, and towards 2, along $(0.6, 0.8)$: $\\sum F_x = -0.8N_1 + 0.6N_2 = 0$ and $\\sum F_y = 0.6N_1 + 0.8N_2 - 10\\,000 = 0$. From the first, $N_1 = 0.75N_2$; in the second, $1.25N_2 = 10\\,000$: $N_2 = 8000$ N and $N_1 = 6000$ N ✓, without using any stiffness.',
            },
            {
              es: '**Compatibilidad**: el nodo 3 es el mismo para ambas barras; con su desplazamiento $(0.09, -0.63)$ mm cada barra se alarga $N L/EA$: $6000 \\times 1500/(200\\,000 \\times 100) = 0.45$ mm ✓ y $8000 \\times 1125/(200\\,000 \\times 100) = 0.45$ mm ✓.',
              en: '**Compatibility**: node 3 is the same for both bars; with its displacement $(0.09, -0.63)$ mm each bar lengthens $NL/EA$: $6000 \\times 1500/(200\\,000 \\times 100) = 0.45$ mm ✓ and $8000 \\times 1125/(200\\,000 \\times 100) = 0.45$ mm ✓.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Isostático e hiperestático', en: 'Determinate and indeterminate' },
          text: {
            es: 'Este reticulado es **isostático**: las fuerzas salen solo con equilibrio y no dependen de $E$ ni de $A$; los desplazamientos, sí. Si añades una tercera barra, se vuelve hiperestático: el método de los nudos ya no basta y las fuerzas pasan a depender de las rigideces. El MEF resuelve los dos casos igual, y por eso es tan útil.',
            en: 'This truss is **statically determinate**: the forces follow from equilibrium alone and don’t depend on $E$ or $A$; the displacements do. If you add a third bar it becomes indeterminate: the method of joints is no longer enough and the forces start to depend on the stiffnesses. FEM solves both cases the same way, which is why it is so useful.',
          },
        },
        {
          kind: 'lab',
          lab: 'truss-2d',
          preset: { E: 200000, A: 100, P: 10000 },
          caption: {
            es: 'Cambia $A$ o $E$ y observa qué cambia y qué no: en un reticulado isostático, ¿se mueven las fuerzas en las barras o solo los desplazamientos?',
            en: 'Change $A$ or $E$ and see what changes and what doesn’t: in a determinate truss, do the bar forces move or only the displacements?',
          },
        },

        { kind: 'h', text: { es: 'El reticulado en SOLIDWORKS', en: 'The truss in SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'Para un reticulado no hace falta un sólido: SOLIDWORKS Simulation puede tratar miembros estructurales como **vigas** o como **barras (truss)**, con nudos en sus extremos. Es la versión de software de lo que acabas de hacer a mano, y tu cálculo es la referencia.',
            en: 'A truss doesn’t need a solid: SOLIDWORKS Simulation can treat structural members as **beams** or as **truss** members, with joints at their ends. It is the software version of what you just did by hand, and your calculation is the reference.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Reticulado de barras con SOLIDWORKS Simulation', en: 'Bar truss with SOLIDWORKS Simulation' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Dibuja los ejes y crea los miembros', en: 'Sketch the axes and create the members' },
              text: {
                es: 'Dibuja las dos líneas de eje con las coordenadas del ejemplo y conviértelas en miembros estructurales con la herramienta de piezas soldadas (en la interfaz inglesa, *Weldments › Structural Member*). Elige un perfil cuya área sea cercana a 100 mm² y anota el valor exacto.',
                en: 'Sketch the two axis lines with the example’s coordinates and turn them into structural members with the weldments tool (*Weldments › Structural Member*). Pick a profile whose area is close to 100 mm² and write down the exact value.',
              },
            },
            {
              title: { es: 'Crea un estudio estático', en: 'Create a static study' },
              path: { es: ['Simulation', 'Nuevo estudio'], en: ['Simulation', 'New Study'] },
            },
            {
              title: { es: 'Trata los miembros como barras', en: 'Treat the members as truss members' },
              text: {
                es: 'En el árbol del estudio, los miembros aparecen como vigas. Edita su definición y elige la opción de barra (*Truss*), que solo transmite fuerza axial, como en el modelo a mano. Comprueba que hay un nudo en cada uno de los tres puntos.',
                en: 'In the study tree the members appear as beams. Edit their definition and choose the truss option, which only carries axial force, as in the hand model. Check that there is a joint at each of the three points.',
              },
            },
            {
              title: { es: 'Restringe los nudos del techo', en: 'Restrain the ceiling joints' },
              text: {
                es: 'Clic derecho en **Sujeciones** del árbol del estudio. Selecciona los nudos 1 y 2 e impide sus traslaciones.',
                en: 'Right-click **Fixtures** in the study tree. Select joints 1 and 2 and prevent their translations.',
              },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
            },
            {
              title: { es: 'Carga el nudo 3', en: 'Load joint 3' },
              text: {
                es: 'Clic derecho en **Cargas externas** del árbol del estudio. Selecciona el nudo 3 y aplica 10 000 N en dirección vertical, hacia abajo (usa un plano o arista de referencia para fijar la dirección).',
                en: 'Right-click **External Loads** in the study tree. Select joint 3 and apply 10 000 N in the vertical direction, downwards (use a reference plane or edge to set the direction).',
              },
              path: { es: ['Cargas externas', 'Fuerza'], en: ['External Loads', 'Force'] },
            },
            {
              title: { es: 'Ejecuta y compara', en: 'Run and compare' },
              text: {
                es: 'Clic derecho en el nombre del estudio, arriba del árbol. Lista las fuerzas axiales de las barras y las reacciones en los nudos. Compara con 6000 N y 8000 N a tracción, y con las reacciones $(-4800, 3600)$ y $(4800, 6400)$ N. Si usaste otra área, recalcula los desplazamientos; las fuerzas no deberían cambiar.',
                en: 'Right-click the study name at the top of the tree. List the bar axial forces and the joint reactions. Compare with 6000 N and 8000 N in tension, and with the reactions $(-4800, 3600)$ and $(4800, 6400)$ N. If you used a different area, recompute the displacements; the forces should not change.',
              },
              path: { es: ['Ejecutar'], en: ['Run'] },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: '**SimulationXpress** solo analiza sólidos de una pieza, así que no admite miembros tipo viga o barra. Con Xpress puedes modelar cada tirante como sólido, pero entonces compara solo zonas alejadas de las uniones.',
            en: '**SimulationXpress** only analyses single-part solids, so it does not support beam or truss members. With Xpress you could model each rod as a solid, but then only compare zones away from the connections.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: el signo de $c$ y $s$', en: 'Common mistake: the sign of $c$ and $s$' },
          text: {
            es: 'Si calculas $c$ con $\\Delta x$ de $i$ a $j$ pero $s$ con $\\Delta y$ de $j$ a $i$, el término $cs$ cambia de signo y el nodo se moverá hacia el lado equivocado, aunque el balance vertical pueda seguir pareciendo razonable. Toma **ambas** diferencias en el mismo sentido y revisa siempre $c^2 + s^2 = 1$. La prueba de los nudos detecta este error de inmediato.',
            en: 'If you compute $c$ with $\\Delta x$ from $i$ to $j$ but $s$ with $\\Delta y$ from $j$ to $i$, the $cs$ term flips sign and the node will move to the wrong side, even though the vertical balance may still look reasonable. Take **both** differences in the same direction and always check $c^2 + s^2 = 1$. The joint check catches this mistake at once.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Si invirtieras la estructura, con los apoyos abajo y la carga arriba, ¿qué cambiaría en las fuerzas? ¿Qué nueva comprobación necesitarías hacer que el MEF lineal no hace? Después, resuelve el [reticulado de tres barras](/exercises/c5-three-bar-truss), que ya es hiperestático.',
            en: 'If you flipped the structure, with supports below and the load on top, what would change in the forces? What new check would you need that linear FEM does not do? Then solve the [three-bar truss](/exercises/c5-three-bar-truss), which is already indeterminate.',
          },
        },
      ],
      recap: [
        {
          es: 'Una barra plana es un resorte axial; $c$ y $s$ proyectan los desplazamientos sobre su eje.',
          en: 'A plane bar is an axial spring; $c$ and $s$ project the displacements onto its axis.',
        },
        {
          es: 'Su matriz $4\\times4$ en globales se ensambla igual que en 1D, ahora con dos GDL por nodo.',
          en: 'Its $4\\times4$ global matrix is assembled just as in 1D, now with two DOFs per node.',
        },
        {
          es: '$N = (EA/L)[c\\,\\Delta u_x + s\\,\\Delta u_y]$; $N > 0$ es tracción.',
          en: '$N = (EA/L)[c\\,\\Delta u_x + s\\,\\Delta u_y]$; $N > 0$ is tension.',
        },
        {
          es: 'En un reticulado isostático, el método de los nudos es una referencia independiente de las fuerzas.',
          en: 'In a determinate truss, the method of joints is an independent reference for the forces.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'mechanisms-and-checks',
      title: { es: 'Mecanismos y comprobación de un sistema ensamblado', en: 'Mechanisms and checking an assembled system' },
      summary: {
        es: 'Cuando la estructura puede moverse sin deformarse, $[K]$ restringida es singular y no hay solución. Aprendes a reconocer mecanismos, a no sobrerrestringir y a verificar cualquier sistema ensamblado con una lista corta.',
        en: 'When the structure can move without deforming, the restrained $[K]$ is singular and there is no solution. You learn to recognise mechanisms, to avoid over-constraining, and to verify any assembled system with a short checklist.',
      },
      minutes: 25,
      hook: {
        es: 'Tu modelo de un marco cuadrado de cuatro barras, bien apoyado abajo, no resuelve y el programa habla de un modelo inestable. Todas las barras están ahí. ¿Qué falta?',
        en: 'Your model of a four-bar square frame, well supported at the bottom, won’t solve and the program talks about an unstable model. All the bars are there. What is missing?',
      },
      prerequisites: [
        {
          es: '[Reticulados planos](/learn/assembly/plane-trusses) y la singularidad de $[K]$ ([conectividad y ensamblaje](/learn/assembly/connectivity-assembly)).',
          en: '[Plane trusses](/learn/assembly/plane-trusses) and the singularity of $[K]$ ([connectivity and assembly](/learn/assembly/connectivity-assembly)).',
        },
      ],
      objectives: [
        {
          es: 'Identificas un mecanismo a partir del esquema de un modelo.',
          en: 'You identify a mechanism from a model’s sketch.',
        },
        {
          es: 'Aplicas el conteo $m + r$ frente a $2j$ y reconoces sus límites.',
          en: 'You apply the $m + r$ versus $2j$ count and recognise its limits.',
        },
        {
          es: 'Distingues un apoyo insuficiente de uno excesivo (sobrerrestricción).',
          en: 'You tell an insufficient support apart from an excessive one (over-constraint).',
        },
        {
          es: 'Verificas un sistema ensamblado con balance, compatibilidad y una referencia independiente.',
          en: 'You verify an assembled system with balance, compatibility and an independent reference.',
        },
      ],
      keyTerms: ['mechanism', 'rigid-body-motion', 'over-constraint', 'constraint', 'reaction-force', 'method-of-joints'],
      exercises: ['c5-mechanism-count'],
      deepen: [
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
        { moduleId: 'validation', lessonId: 'sources-of-error' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'Qué es un mecanismo', en: 'What a mechanism is' } },
        {
          kind: 'p',
          text: {
            es: 'Un **mecanismo** es un modelo que puede moverse sin estirar ninguna barra. Si existe un vector de desplazamientos $\\{u\\} \\neq 0$ con $[K_{ff}]\\{u\\} = 0$, la matriz es singular y el sistema no tiene solución única. Ya conoces el caso más simple, la barra sin apoyo; en reticulados aparecen otros menos evidentes.',
            en: 'A **mechanism** is a model that can move without stretching any bar. If there is a displacement vector $\\{u\\} \\neq 0$ with $[K_{ff}]\\{u\\} = 0$, the matrix is singular and the system has no unique solution. You already know the simplest case, the unsupported bar; trusses bring less obvious ones.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c5-mechanisms',
          caption: {
            es: '(a) Rodillos solamente: nada impide la traslación horizontal. (b) Marco articulado sin diagonal: se deforma como paralelogramo sin estirar barras. (c) Barras alineadas: una carga perpendicular no encuentra rigidez inicial.',
            en: '(a) Rollers only: nothing stops horizontal translation. (b) Pinned frame with no diagonal: it racks into a parallelogram without stretching bars. (c) Aligned bars: a perpendicular load finds no initial stiffness.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'En un reticulado plano con $j$ nudos, $m$ barras y $r$ componentes de reacción, hay $2j$ incógnitas de desplazamiento y $m + r$ «resistencias». Si $m + r < 2j$, el modelo **es** un mecanismo. Si $m + r \\ge 2j$, **puede** ser estable, pero no está garantizado: el caso (c) tiene suficientes barras y apoyos y aun así es inestable por su geometría.',
            en: 'In a plane truss with $j$ joints, $m$ bars and $r$ reaction components, there are $2j$ displacement unknowns and $m + r$ “resistances”. If $m + r < 2j$, the model **is** a mechanism. If $m + r \\ge 2j$, it **may** be stable, but it is not guaranteed: case (c) has enough bars and supports and is still unstable because of its geometry.',
          },
        },
        {
          kind: 'math',
          id: 'c5-truss-count',
          name: { es: 'Conteo de estabilidad de un reticulado plano', en: 'Stability count of a plane truss' },
          tex: 'm + r \\ge 2j',
          tags: ['truss', 'stability', 'course'],
          caption: {
            es: 'Condición **necesaria** para que un reticulado plano sea estable, no suficiente. Si $m + r < 2j$, es un mecanismo; si $m + r = 2j$ y es estable, es isostático; si $m + r > 2j$ y es estable, es hiperestático.',
            en: 'A **necessary** condition for a plane truss to be stable, not a sufficient one. If $m + r < 2j$, it is a mechanism; if $m + r = 2j$ and it is stable, it is determinate; if $m + r > 2j$ and it is stable, it is indeterminate.',
          },
          vars: [
            { sym: 'm', desc: { es: 'Número de barras', en: 'Number of bars' }, unit: '-' },
            { sym: 'r', desc: { es: 'Componentes de reacción', en: 'Reaction components' }, unit: '-' },
            { sym: 'j', desc: { es: 'Número de nudos', en: 'Number of joints' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Aplicado al marco de la pregunta inicial: 4 nudos, 4 barras y dos articulaciones (4 reacciones) dan $m + r = 8 = 2j$, y aun así el marco es inestable, porque todo el apoyo está en la base y la parte superior puede ladearse como un paralelogramo. Una **diagonal** lo vuelve rígido (y, con 9 > 8, hiperestático).',
            en: 'Applied to the frame in the opening question: 4 joints, 4 bars and two pins (4 reactions) give $m + r = 8 = 2j$, and the frame is still unstable, because all the support is at the base and the top can rack like a parallelogram. A **diagonal** makes it rigid (and, with 9 > 8, indeterminate).',
          },
        },
        {
          kind: 'lab',
          lab: 'boundary-conditions',
          caption: {
            es: 'Cambia el tipo y la posición de los apoyos. Identifica qué combinación deja un movimiento de cuerpo rígido libre y cuál bloquea un desplazamiento que en la realidad existiría.',
            en: 'Change the type and position of the supports. Identify which combination leaves a rigid-body motion free and which one blocks a displacement that would exist in reality.',
          },
        },

        { kind: 'h', text: { es: 'Ni poco ni demasiado', en: 'Neither too little nor too much' } },
        {
          kind: 'p',
          text: {
            es: 'El objetivo de los apoyos es **eliminar los movimientos de cuerpo rígido sin bloquear desplazamientos físicos**. Con pocos apoyos el modelo es un mecanismo. Con demasiados (por ejemplo, articular los dos extremos de una armadura que en la realidad descansa sobre un apoyo deslizante) el modelo resuelve sin quejarse, pero inventa reacciones horizontales que la estructura real no tiene y cambia las fuerzas en las barras. Esa **sobrerrestricción** no produce ningún mensaje de error: solo la detectas comparando con el apoyo real.',
            en: 'The purpose of supports is to **remove the rigid-body motions without blocking physical displacements**. With too few, the model is a mechanism. With too many (for example, pinning both ends of a roof truss that in reality rests on a sliding bearing) the model solves without complaint, but it invents horizontal reactions the real structure doesn’t have and changes the bar forces. That **over-constraint** produces no error message: you only catch it by comparing with the real support.',
          },
        },
        {
          kind: 'p',
          text: {
            es: '**En SOLIDWORKS**, un modelo con movimientos de cuerpo rígido libres suele detenerse con un aviso de inestabilidad o mostrar desplazamientos absurdamente grandes. El estudio estático ofrece opciones para estabilizarlo (en la interfaz inglesa, *Use soft spring to stabilize the model* o *Use inertial relief*), pero úsalas solo cuando entiendas por qué el modelo es inestable: no reemplazan a un apoyo bien pensado.',
            en: '**In SOLIDWORKS**, a model with free rigid-body motions usually stops with an instability warning or shows absurdly large displacements. The static study offers options to stabilise it (*Use soft spring to stabilize the model* or *Use inertial relief*), but only use them once you understand why the model is unstable: they do not replace a well-thought-out support.',
          },
        },

        { kind: 'h', text: { es: 'Lista de verificación de un sistema ensamblado', en: 'Checklist for an assembled system' } },
        {
          kind: 'table',
          head: [
            { es: 'Comprobación', en: 'Check' },
            { es: 'Qué compruebas', en: 'What you check' },
            { es: 'Qué detecta', en: 'What it catches' },
          ],
          rows: [
            [
              { es: 'Conteo y esquema', en: 'Count and sketch' },
              { es: '$m + r \\ge 2j$ y ningún mecanismo geométrico', en: '$m + r \\ge 2j$ and no geometric mechanism' },
              { es: 'Apoyos o barras que faltan', en: 'Missing supports or bars' },
            ],
            [
              { es: 'Diagonal de $[K]$', en: 'Diagonal of $[K]$' },
              { es: 'Cada $K_{II}$ es la suma de las rigideces que llegan a $I$', en: 'Each $K_{II}$ is the sum of the stiffnesses reaching $I$' },
              { es: 'Errores de conectividad', en: 'Connectivity mistakes' },
            ],
            [
              { es: 'Balance de cargas', en: 'Load balance' },
              { es: '$\\sum R + \\sum F = 0$ en cada dirección', en: '$\\sum R + \\sum F = 0$ in each direction' },
              { es: 'Cargas perdidas, signos, cargas sobre apoyos', en: 'Lost loads, signs, loads on supports' },
            ],
            [
              { es: 'Compatibilidad', en: 'Compatibility' },
              { es: 'Alargamientos y fuerzas coherentes con los desplazamientos; cada nudo en equilibrio', en: 'Elongations and forces consistent with the displacements; every joint in equilibrium' },
              { es: 'Errores en $c$, $s$ o en la conectividad', en: 'Mistakes in $c$, $s$ or connectivity' },
            ],
            [
              { es: 'Referencia independiente', en: 'Independent reference' },
              { es: 'Método de los nudos, $\\delta = \\sum NL/EA$, orden de magnitud', en: 'Method of joints, $\\delta = \\sum NL/EA$, order of magnitude' },
              { es: 'Errores de unidades y de modelo', en: 'Unit and modelling mistakes' },
            ],
            [
              { es: 'Hipótesis', en: 'Assumptions' },
              { es: 'Barras en compresión: ¿pandean? Desplazamientos pequeños frente a $L$', en: 'Bars in compression: do they buckle? Displacements small compared with $L$' },
              { es: 'Lo que el modelo lineal no ve', en: 'What the linear model does not see' },
            ],
          ],
          caption: {
            es: 'Úsala con tus cálculos a mano y con cada estudio en software. Si una fila falla, no sigas al post-proceso.',
            en: 'Use it with your hand calculations and with every software study. If a row fails, don’t move on to post-processing.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: «arreglar» un mecanismo empotrando todo', en: 'Common mistake: “fixing” a mechanism by clamping everything' },
          text: {
            es: 'Ante un mensaje de inestabilidad, la tentación es poner Geometría fija en todas partes hasta que el modelo resuelva. Eso convierte un mecanismo en una estructura **sobrerrestringida**: resuelve, pero con reacciones y esfuerzos que no existen. Primero identifica qué movimiento rígido queda libre; luego restringe solo ese, de la forma en que lo hace el apoyo real.',
            en: 'Faced with an instability message, the temptation is to put Fixed Geometry everywhere until the model solves. That turns a mechanism into an **over-constrained** structure: it solves, but with reactions and stresses that don’t exist. First identify which rigid motion is free; then restrain only that one, the way the real support does.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Dibuja tres formas distintas de apoyar el marco cuadrado con diagonal usando exactamente 3 componentes de reacción. ¿Alguna de ellas es inestable? Luego comprueba tu razonamiento con el [ejercicio de conteo](/exercises/c5-mechanism-count).',
            en: 'Sketch three different ways to support the square frame with a diagonal using exactly 3 reaction components. Is any of them unstable? Then check your reasoning with the [counting exercise](/exercises/c5-mechanism-count).',
          },
        },
        { kind: 'quiz', quiz: 'c5-quiz' },
      ],
      recap: [
        {
          es: 'Un mecanismo se mueve sin deformarse: $[K_{ff}]$ es singular y no hay solución única.',
          en: 'A mechanism moves without deforming: $[K_{ff}]$ is singular and there is no unique solution.',
        },
        {
          es: '$m + r < 2j$ garantiza un mecanismo; $m + r \\ge 2j$ no garantiza estabilidad.',
          en: '$m + r < 2j$ guarantees a mechanism; $m + r \\ge 2j$ does not guarantee stability.',
        },
        {
          es: 'Los apoyos eliminan movimientos rígidos sin bloquear desplazamientos reales; la sobrerrestricción no avisa.',
          en: 'Supports remove rigid motions without blocking real displacements; over-constraint gives no warning.',
        },
        {
          es: 'Verifica siempre: diagonal, balance, compatibilidad, referencia independiente e hipótesis.',
          en: 'Always verify: diagonal, balance, compatibility, independent reference and assumptions.',
        },
      ],
    },
  ],
}
