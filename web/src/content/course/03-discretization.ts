import type { Module, VideoRef } from '../types'

/**
 * Course module 3 - Discretization and meshing.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'nGMTSc0wMb8',
  title: 'Discretización utilizando el Método de Elemento Finito',
  channel: 'Romer Daniel Oyola Guzmán',
  lang: 'es',
  summary: {
    es: 'Observa cómo se reemplaza un dominio continuo por un número finito de **nodos** y **elementos**. Cuenta los grados de libertad del ejemplo y piensa qué pasaría con la precisión y el costo si duplicaras el número de elementos.',
    en: 'Watch how a continuous domain is replaced by a finite number of **nodes** and **elements**. Count the degrees of freedom in the example and think about what would happen to accuracy and cost if you doubled the number of elements.',
  },
}

export const discretization: Module = {
  id: 'discretization',
  track: 'course',
  number: 3,
  title: { es: 'Discretización y mallado', en: 'Discretization and meshing' },
  summary: {
    es: 'Nodos, elementos, grados de libertad, conectividad, interpolación y malla: cómo un problema continuo se convierte en un sistema finito de ecuaciones, y cuánto cuesta hacerlo más preciso.',
    en: 'Nodes, elements, degrees of freedom, connectivity, interpolation and mesh: how a continuous problem becomes a finite system of equations, and what it costs to make it more accurate.',
  },
  icon: 'mesh',
  competencies: ['C1', 'C2'],
  criterion: {
    es: 'Identificas las **variables nodales** y la **conectividad** de un modelo: qué nodos tiene cada elemento y cuántos grados de libertad tiene el problema.',
    en: 'You can identify a model’s **nodal variables** and **connectivity**: which nodes each element has and how many degrees of freedom the problem has.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Por qué discretizar, qué decide la malla y un caso minero donde el tamaño del elemento cambia la respuesta.',
        en: 'Why we discretise, what the mesh decides, and a mining case where element size changes the answer.',
      },
      minutes: 10,
      objectives: [
        { es: 'Explicas con tus palabras qué significa discretizar.', en: 'You can explain in your own words what discretising means.' },
        { es: 'Conoces el criterio de logro y el recorrido del módulo.', en: 'You know the achievement criterion and the module’s path.' },
      ],
      hook: {
        es: 'SOLIDWORKS crea una malla con un clic. Pero ¿qué es exactamente lo que crea, y por qué una malla distinta da un resultado distinto?',
        en: 'SOLIDWORKS creates a mesh with one click. But what exactly does it create, and why does a different mesh give a different result?',
      },
      prerequisites: [
        {
          es: 'La idea de aproximación del [Módulo 1](/learn/intro/approximation-limits) y los [sistemas de ecuaciones](/learn/review/matrices) del Módulo 2.',
          en: 'The idea of approximation from [Module 1](/learn/intro/approximation-limits) and the [systems of equations](/learn/review/matrices) from Module 2.',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Una pieza continua tiene infinitos puntos que se desplazan. Una computadora solo puede resolver un número **finito** de incógnitas. **Discretizar** es elegir esas incógnitas: unos puntos llamados **nodos**, agrupados en **elementos**, con unas pocas **variables nodales** cada uno (sus desplazamientos). Todo lo demás se obtiene interpolando.',
            en: 'A continuous part has infinitely many points that move. A computer can only solve a **finite** number of unknowns. **Discretising** means choosing those unknowns: points called **nodes**, grouped into **elements**, each with a few **nodal variables** (its displacements). Everything else is obtained by interpolation.',
          },
        },
        {
          kind: 'figure',
          diagram: 'discretization',
          caption: {
            es: 'De infinitos puntos materiales a una malla finita de nodos y elementos.',
            en: 'From infinitely many material points to a finite mesh of nodes and elements.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Un caso de la industria: un diente de cucharón de excavación tiene un radio de entalla en la raíz. Con elementos grandes, la malla “no ve” el radio y la tensión ahí sale baja; con elementos pequeños en el radio, aparece la concentración real. Pero si refinas toda la pieza, el modelo puede pasar de segundos a horas. Decidir **dónde** y **cuánto** refinar es parte del criterio que construye este módulo.',
            en: 'An industry case: an excavator bucket tooth has a notch radius at its root. With large elements, the mesh “doesn’t see” the radius and the stress there comes out low; with small elements at the radius, the real concentration appears. But if you refine the whole part, the model can go from seconds to hours. Deciding **where** and **how much** to refine is part of the judgement this module builds.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Identificas las **variables nodales** y la **conectividad** de un modelo: qué nodos tiene cada elemento y cuántos grados de libertad tiene el problema.',
            en: 'You can identify a model’s **nodal variables** and **connectivity**: which nodes each element has and how many degrees of freedom the problem has.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: '[Nodos, elementos y grados de libertad](/learn/discretization/nodes-elements-dofs): contar incógnitas en 1D, 2D y 3D.', en: '[Nodes, elements and degrees of freedom](/learn/discretization/nodes-elements-dofs): counting unknowns in 1-D, 2-D and 3-D.' },
            { es: '[Conectividad](/learn/discretization/connectivity): la tabla que dice quién está unido con quién, con un resorte interactivo.', en: '[Connectivity](/learn/discretization/connectivity): the table that says who is joined to whom, with an interactive spring.' },
            { es: '[Interpolación dentro del elemento](/learn/discretization/interpolation): funciones de forma sin cálculo variacional.', en: '[Interpolation inside the element](/learn/discretization/interpolation): shape functions without variational calculus.' },
            { es: '[Tamaño de malla, precisión y costo](/learn/discretization/mesh-size), y el cuestionario del módulo.', en: '[Mesh size, accuracy and cost](/learn/discretization/mesh-size), and the module quiz.' },
          ],
        },
      ],
      keyTerms: ['mesh', 'node', 'finite-element', 'nodal-variable'],
      recap: [
        { es: 'Discretizar es reemplazar infinitas incógnitas por un número finito de variables nodales.', en: 'Discretising means replacing infinitely many unknowns by a finite number of nodal variables.' },
        { es: 'La malla decide la precisión y el costo; refinar dónde importa es una decisión de ingeniería.', en: 'The mesh decides accuracy and cost; refining where it matters is an engineering decision.' },
      ],
      deepen: [{ moduleId: 'foundations', lessonId: 'what-is-fem' }],
    },

    // -----------------------------------------------------------------------
    {
      id: 'nodes-elements-dofs',
      title: { es: 'Nodos, elementos y grados de libertad', en: 'Nodes, elements and degrees of freedom' },
      summary: {
        es: 'Qué es un nodo, qué es un elemento y cuántas incógnitas tiene un modelo. Contamos grados de libertad en ejemplos 1D, 2D y 3D, y vemos cómo los cambia SOLIDWORKS al elegir la calidad de malla.',
        en: 'What a node is, what an element is, and how many unknowns a model has. We count degrees of freedom in 1-D, 2-D and 3-D examples, and see how SOLIDWORKS changes them when you choose mesh quality.',
      },
      minutes: 18,
      hook: {
        es: 'Una malla sólida de SOLIDWORKS tiene 20 000 nodos. ¿Cuántas incógnitas resuelve el solver? ¿Y si la cambias a calidad borrador?',
        en: 'A SOLIDWORKS solid mesh has 20 000 nodes. How many unknowns does the solver solve? And if you switch it to draft quality?',
      },
      objectives: [
        { es: 'Identificas las variables nodales según el tipo de elemento.', en: 'You can identify the nodal variables for each element type.' },
        { es: 'Calculas el número total y libre de grados de libertad de un modelo pequeño.', en: 'You can compute the total and free degrees of freedom of a small model.' },
        { es: 'Estimas el tamaño del problema de una malla sólida a partir de su número de nodos.', en: 'You can estimate the problem size of a solid mesh from its node count.' },
      ],
      prerequisites: [
        { es: '[Sistemas $[K]\\{u\\}=\\{F\\}$](/learn/review/matrices): una ecuación por incógnita.', en: '[Systems $[K]\\{u\\}=\\{F\\}$](/learn/review/matrices): one equation per unknown.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un **nodo** es un punto donde el MEF calcula las incógnitas. Un **elemento** es una pieza simple (un segmento, un triángulo, un tetraedro) definida por sus nodos. Un **grado de libertad** (GDL) es cada movimiento independiente de un nodo: cada GDL es una incógnita y una ecuación del sistema $[K]\\{u\\}=\\{F\\}$.',
            en: 'A **node** is a point where FEM computes the unknowns. An **element** is a simple piece (a segment, a triangle, a tetrahedron) defined by its nodes. A **degree of freedom** (DOF) is each independent movement of a node: each DOF is one unknown and one equation of the system $[K]\\{u\\}=\\{F\\}$.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c3-dof-count',
          caption: {
            es: 'Cada flecha es un grado de libertad. Los GDL por nodo dependen del tipo de elemento, no del tamaño del modelo.',
            en: 'Each arrow is a degree of freedom. DOF per node depend on the element type, not on the model’s size.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Tipo de elemento', en: 'Element type' },
            { es: 'Variables nodales', en: 'Nodal variables' },
            { es: 'GDL por nodo', en: 'DOF per node' },
          ],
          rows: [
            [{ es: 'Resorte o barra 1D', en: 'Spring or 1-D bar' }, { es: '$u$', en: '$u$' }, { es: '1', en: '1' }],
            [{ es: 'Armadura plana (2D)', en: 'Plane truss (2-D)' }, { es: '$u, v$', en: '$u, v$' }, { es: '2', en: '2' }],
            [{ es: 'Viga plana (2D)', en: 'Plane beam (2-D)' }, { es: '$u, v, \\theta_z$', en: '$u, v, \\theta_z$' }, { es: '3', en: '3' }],
            [{ es: 'Sólido 3D (tetraedro)', en: '3-D solid (tetrahedron)' }, { es: '$u, v, w$', en: '$u, v, w$' }, { es: '3', en: '3' }],
            [{ es: 'Viga 3D o lámina (vaciado en SOLIDWORKS)', en: '3-D beam or shell' }, { es: '$u, v, w, \\theta_x, \\theta_y, \\theta_z$', en: '$u, v, w, \\theta_x, \\theta_y, \\theta_z$' }, { es: '6', en: '6' }],
          ],
          caption: {
            es: 'Los nodos de sólido no tienen giros: un momento se transmite como un par de fuerzas en varios nodos.',
            en: 'Solid nodes have no rotations: a moment is transmitted as a couple of forces over several nodes.',
          },
        },
        {
          kind: 'math',
          id: 'c3-dof-count',
          name: { es: 'Conteo de grados de libertad', en: 'Degree-of-freedom count' },
          tex: 'n_{\\text{GDL}} = n_{\\text{nodos}} \\times g, \\qquad n_{\\text{libres}} = n_{\\text{GDL}} - n_{\\text{restringidos}}',
          tags: ['dof', 'mesh', 'fem'],
          caption: {
            es: 'Los GDL restringidos (apoyos) tienen valor conocido; el solver resuelve los libres.',
            en: 'Restrained DOF (supports) have known values; the solver solves for the free ones.',
          },
          vars: [
            { sym: 'n_{\\text{nodos}}', desc: { es: 'Número de nodos', en: 'Number of nodes' }, unit: '-' },
            { sym: 'g', desc: { es: 'Grados de libertad por nodo', en: 'Degrees of freedom per node' }, unit: '-' },
            { sym: 'n_{\\text{restringidos}}', desc: { es: 'GDL fijados por los apoyos', en: 'DOF fixed by supports' }, unit: '-' },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo: contar GDL a mano', en: 'Example: counting DOF by hand' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Barra 1D de 3 elementos', en: '1-D bar with 3 elements' },
              text: { es: '4 nodos en línea, 1 GDL cada uno. Un extremo empotrado fija 1 GDL.', en: '4 nodes in a line, 1 DOF each. One fixed end restrains 1 DOF.' },
              tex: 'n_{\\text{GDL}} = 4 \\times 1 = 4, \\qquad n_{\\text{libres}} = 4 - 1 = 3',
            },
            {
              title: { es: 'Armadura plana de 4 nodos', en: 'Plane truss with 4 nodes' },
              text: {
                es: 'Un apoyo articulado fija 2 GDL ($u$ y $v$) y uno deslizante fija 1 ($v$). Tres restricciones: el mínimo para impedir los tres movimientos rígidos en el plano.',
                en: 'A pin restrains 2 DOF ($u$ and $v$) and a roller restrains 1 ($v$). Three restraints: the minimum to stop the three rigid-body motions in the plane.',
              },
              tex: 'n_{\\text{GDL}} = 4 \\times 2 = 8, \\qquad n_{\\text{libres}} = 8 - 3 = 5',
            },
            {
              title: { es: 'Pórtico plano de 3 nodos', en: 'Plane frame with 3 nodes' },
              text: { es: 'Elementos viga: 3 GDL por nodo. La base empotrada fija los 3 GDL de un nodo.', en: 'Beam elements: 3 DOF per node. The fixed base restrains all 3 DOF of one node.' },
              tex: 'n_{\\text{GDL}} = 3 \\times 3 = 9, \\qquad n_{\\text{libres}} = 9 - 3 = 6',
            },
            {
              title: { es: 'Malla sólida 3D', en: '3-D solid mesh' },
              text: {
                es: '20 000 nodos con 3 GDL cada uno. El sistema tiene unas 60 000 ecuaciones: imposible a mano, trivial para un solver moderno.',
                en: '20 000 nodes with 3 DOF each. The system has about 60 000 equations: impossible by hand, trivial for a modern solver.',
              },
              tex: 'n_{\\text{GDL}} = 20\\,000 \\times 3 = 60\\,000',
            },
          ],
        },
        {
          kind: 'sw-steps',
          title: { es: 'Calidad de malla y número de nodos en SOLIDWORKS', en: 'Mesh quality and node count in SOLIDWORKS' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Abre el PropertyManager de malla', en: 'Open the Mesh PropertyManager' },
              text: { es: 'Flecha hacia abajo en Ejecutar del CommandManager de Simulation.', en: 'Down arrow on Run in the Simulation CommandManager.' },
              path: { es: ['Ejecutar', 'Crear malla'], en: ['Run', 'Create Mesh'] },
            },
            {
              title: { es: 'Elige la calidad: borrador o alta', en: 'Choose the quality: draft or high' },
              text: {
                es: 'Una malla de calidad **borrador** usa tetraedros de 4 nodos (sin nodos intermedios en las aristas); una de calidad **alta** usa tetraedros de 10 nodos. Con la misma cantidad de elementos, la alta tiene muchos más nodos y GDL, y representa mejor la flexión y las superficies curvas.',
                en: 'A **draft** quality mesh uses 4-node tetrahedra (no mid-side nodes); a **high** quality mesh uses 10-node tetrahedra. With the same number of elements, high quality has many more nodes and DOF, and represents bending and curved surfaces better.',
              },
            },
            {
              title: { es: 'Consulta los detalles de la malla', en: 'Check the mesh details' },
              text: {
                es: 'Con clic derecho sobre la carpeta Malla del árbol del estudio puedes ver los detalles: número de nodos y de elementos. Multiplica los nodos por 3 para estimar los GDL de una malla sólida.',
                en: 'Right-clicking the Mesh folder in the study tree shows its details: number of nodes and elements. Multiply the nodes by 3 to estimate the DOF of a solid mesh.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Verificación: estima antes de resolver', en: 'Verification: estimate before solving' },
          text: {
            es: 'Anota nodos, elementos y GDL de cada malla que uses. Te sirve para tres cosas: reportar el modelo, comparar mallas en un estudio de convergencia y detectar una malla absurda (un modelo sencillo con millones de GDL suele indicar un detalle diminuto del CAD que nadie quitó).',
            en: 'Record the nodes, elements and DOF of every mesh you use. It serves three purposes: reporting the model, comparing meshes in a convergence study and spotting an absurd mesh (a simple model with millions of DOF usually points to a tiny CAD detail nobody removed).',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: aplicar un momento a un nodo de sólido', en: 'Common mistake: applying a moment to a solid node' },
          text: {
            es: 'Los nodos de un sólido solo tienen traslaciones. Un momento aplicado en un solo vértice no tiene GDL de giro donde actuar. Reparte el momento sobre una cara, o usa elementos viga o lámina si la idealización lo permite (Módulo 7).',
            en: 'Solid nodes have translations only. A moment applied at a single vertex has no rotational DOF to act on. Spread the moment over a face, or use beam or shell elements if the idealisation allows it (Module 7).',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Una platina se puede mallar como lámina con 1200 nodos o como sólido con 9000 nodos. ¿Cuál tiene más GDL? Compruébalo en el [ejercicio de lámina frente a sólido](/exercises/c3-shell-vs-solid-dofs) y practica con el [conteo resuelto](/exercises/c3-count-dofs).',
            en: 'A plate can be meshed as a shell with 1200 nodes or as a solid with 9000 nodes. Which has more DOF? Check it in the [shell versus solid exercise](/exercises/c3-shell-vs-solid-dofs) and practise with the [worked count](/exercises/c3-count-dofs).',
          },
        },
      ],
      keyTerms: ['node', 'finite-element', 'degree-of-freedom', 'nodal-variable', 'quadratic-element'],
      exercises: ['c3-count-dofs', 'c3-shell-vs-solid-dofs'],
      recap: [
        { es: 'Cada GDL es una incógnita y una ecuación; los GDL por nodo dependen del tipo de elemento.', en: 'Each DOF is one unknown and one equation; DOF per node depend on the element type.' },
        { es: '$n_{\\text{GDL}} = n_{\\text{nodos}} \\times g$; los apoyos fijan algunos y el resto son libres.', en: '$n_{\\text{GDL}} = n_{\\text{nodes}} \\times g$; supports fix some and the rest are free.' },
        { es: 'Sólido 3D: 3 GDL por nodo, sin giros. Viga 3D y lámina: 6.', en: '3-D solid: 3 DOF per node, no rotations. 3-D beam and shell: 6.' },
        { es: 'En SOLIDWORKS, calidad borrador = tetraedros de 4 nodos; alta = 10 nodos.', en: 'In SOLIDWORKS, draft quality = 4-node tetrahedra; high = 10 nodes.' },
      ],
      deepen: [
        { moduleId: 'foundations', lessonId: 'degrees-of-freedom' },
        { moduleId: 'elements', lessonId: '3d-elements' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'connectivity',
      title: { es: 'Conectividad: quién está unido con quién', en: 'Connectivity: who is joined to whom' },
      summary: {
        es: 'La tabla de conectividad lista los nodos de cada elemento y numera los grados de libertad. Dos elementos solo están unidos si comparten nodos. Lo exploramos con una cadena de resortes interactiva.',
        en: 'The connectivity table lists each element’s nodes and numbers the degrees of freedom. Two elements are joined only if they share nodes. We explore it with an interactive spring chain.',
      },
      minutes: 20,
      hook: {
        es: 'Dos elementos se tocan en la pantalla. ¿Están realmente unidos, o la fuerza no puede pasar de uno a otro?',
        en: 'Two elements touch on the screen. Are they really joined, or can force not pass from one to the other?',
      },
      objectives: [
        { es: 'Construyes la tabla de conectividad de una malla pequeña.', en: 'You can build the connectivity table of a small mesh.' },
        { es: 'Numeras los GDL globales de cada nodo y de cada elemento.', en: 'You can number the global DOF of each node and each element.' },
        { es: 'Explicas por qué dos elementos sin nodos comunes no transmiten carga.', en: 'You can explain why two elements with no common nodes don’t transfer load.' },
        { es: 'Predices desplazamientos de una cadena de resortes en serie.', en: 'You can predict the displacements of a chain of springs in series.' },
      ],
      prerequisites: [
        { es: '[Nodos, elementos y GDL](/learn/discretization/nodes-elements-dofs).', en: '[Nodes, elements and DOF](/learn/discretization/nodes-elements-dofs).' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Para el solver, una malla no es un dibujo: es una lista. Cada nodo tiene un número y coordenadas; cada elemento tiene un número y la lista de sus nodos. Esa lista es la **conectividad**. Dos elementos están unidos **solo** si comparten nodos: así la fuerza pasa de uno a otro.',
            en: 'To the solver, a mesh isn’t a drawing: it is a list. Each node has a number and coordinates; each element has a number and the list of its nodes. That list is the **connectivity**. Two elements are joined **only** if they share nodes: that is how force passes from one to the other.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c3-connectivity',
          caption: {
            es: 'Una placa plana mallada con 6 nodos y 4 triángulos, empotrada en el borde izquierdo (nodos 1 y 4).',
            en: 'A flat plate meshed with 6 nodes and 4 triangles, fixed along its left edge (nodes 1 and 4).',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Nodo i', en: 'Node i' },
            { es: 'Nodo j', en: 'Node j' },
            { es: 'Nodo k', en: 'Node k' },
            { es: 'GDL globales', en: 'Global DOF' },
          ],
          rows: [
            [{ es: 'e1', en: 'e1' }, { es: '1', en: '1' }, { es: '2', en: '2' }, { es: '5', en: '5' }, { es: '1, 2, 3, 4, 9, 10', en: '1, 2, 3, 4, 9, 10' }],
            [{ es: 'e2', en: 'e2' }, { es: '1', en: '1' }, { es: '5', en: '5' }, { es: '4', en: '4' }, { es: '1, 2, 9, 10, 7, 8', en: '1, 2, 9, 10, 7, 8' }],
            [{ es: 'e3', en: 'e3' }, { es: '2', en: '2' }, { es: '3', en: '3' }, { es: '6', en: '6' }, { es: '3, 4, 5, 6, 11, 12', en: '3, 4, 5, 6, 11, 12' }],
            [{ es: 'e4', en: 'e4' }, { es: '2', en: '2' }, { es: '6', en: '6' }, { es: '5', en: '5' }, { es: '3, 4, 11, 12, 9, 10', en: '3, 4, 11, 12, 9, 10' }],
          ],
          caption: {
            es: 'Tabla de conectividad de la figura. Los nodos se listan en sentido antihorario. La última columna sale de la regla de numeración de abajo.',
            en: 'Connectivity table for the figure. Nodes are listed counter-clockwise. The last column follows from the numbering rule below.',
          },
        },
        {
          kind: 'math',
          id: 'c3-dof-numbering-2d',
          name: { es: 'Numeración de GDL en 2D', en: 'DOF numbering in 2-D' },
          tex: 'u_i \\rightarrow \\text{GDL } 2i - 1, \\qquad v_i \\rightarrow \\text{GDL } 2i',
          tags: ['dof', 'connectivity', 'assembly'],
          caption: {
            es: 'Con 2 GDL por nodo, el nodo $i$ ocupa las posiciones $2i-1$ y $2i$ del vector $\\{u\\}$. La conectividad dice en qué filas y columnas de $[K]$ va la rigidez de cada elemento (Módulo 5).',
            en: 'With 2 DOF per node, node $i$ takes positions $2i-1$ and $2i$ in the vector $\\{u\\}$. Connectivity says which rows and columns of $[K]$ receive each element’s stiffness (Module 5).',
          },
          vars: [
            { sym: 'i', desc: { es: 'Número global del nodo', en: 'Global node number' }, unit: '-' },
            { sym: 'u_i,\\ v_i', desc: { es: 'Desplazamientos horizontal y vertical del nodo $i$', en: 'Horizontal and vertical displacements of node $i$' }, unit: '\\mathrm{mm}' },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo: leer la conectividad', en: 'Example: reading the connectivity' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'GDL del modelo', en: 'Model DOF' },
              text: { es: '6 nodos con 2 GDL cada uno (placa plana).', en: '6 nodes with 2 DOF each (flat plate).' },
              tex: 'n_{\\text{GDL}} = 6 \\times 2 = 12',
            },
            {
              title: { es: 'Restricciones', en: 'Restraints' },
              text: { es: 'Los nodos 1 y 4 están empotrados: GDL 1, 2, 7 y 8 valen cero.', en: 'Nodes 1 and 4 are fixed: DOF 1, 2, 7 and 8 are zero.' },
              tex: 'n_{\\text{libres}} = 12 - 4 = 8',
            },
            {
              title: { es: 'GDL de un elemento', en: 'DOF of one element' },
              text: {
                es: 'El elemento e3 tiene los nodos 2, 3 y 6. Aplicando la regla: nodo 2 → GDL 3, 4; nodo 3 → 5, 6; nodo 6 → 11, 12.',
                en: 'Element e3 has nodes 2, 3 and 6. Applying the rule: node 2 → DOF 3, 4; node 3 → 5, 6; node 6 → 11, 12.',
              },
            },
            {
              title: { es: 'Nodos compartidos', en: 'Shared nodes' },
              text: {
                es: 'El nodo 2 pertenece a e1, e3 y e4; el nodo 5, a e1, e2 y e4. Por esos nodos pasa la carga de un elemento a otro. El nodo 3 solo pertenece a e3.',
                en: 'Node 2 belongs to e1, e3 and e4; node 5, to e1, e2 and e4. Load passes from element to element through those nodes. Node 3 belongs only to e3.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'La conectividad más simple: una cadena de resortes', en: 'The simplest connectivity: a spring chain' } },
        {
          kind: 'p',
          text: {
            es: 'En una cadena de $n$ resortes en serie, el resorte $e$ une los nodos $e$ y $e+1$. El nodo 1 está fijo y la fuerza actúa en el último. Como todos llevan la misma fuerza, cada uno se estira $F/k_e$, y los desplazamientos se acumulan nodo a nodo.',
            en: 'In a chain of $n$ springs in series, spring $e$ joins nodes $e$ and $e+1$. Node 1 is fixed and the force acts on the last one. Since they all carry the same force, each stretches $F/k_e$, and the displacements accumulate node by node.',
          },
        },
        {
          kind: 'lab',
          lab: 'spring-system',
          preset: { n: 3, k1: 200, k2: 100, k3: 50, F: 100 },
          caption: {
            es: 'Tres resortes de 200, 100 y 50 N/mm con 100 N. Predice antes de mirar: los nodos se mueven 0.5, 1.5 y 3.5 mm. Cambia el número de resortes y observa cómo crece el sistema.',
            en: 'Three springs of 200, 100 and 50 N/mm with 100 N. Predict before you look: the nodes move 0.5, 1.5 and 3.5 mm. Change the number of springs and watch the system grow.',
          },
        },
        {
          kind: 'p',
          text: {
            es: '**En SOLIDWORKS** la conectividad la genera el mallador: dentro de un mismo sólido, los elementos vecinos siempre comparten nodos. El problema aparece entre **sólidos distintos** de un ensamblaje o de una pieza multicuerpo: allí la unión depende de cómo definas los contactos o conexiones entre ellos. Eso se estudia en módulos posteriores; por ahora, recuerda que “tocarse” en el CAD no garantiza estar unidos en la malla.',
            en: '**In SOLIDWORKS** the mesher generates the connectivity: within one solid body, neighbouring elements always share nodes. The problem appears between **different bodies** in an assembly or a multibody part: there, the joint depends on how you define contacts or connections between them. That is covered in later modules; for now, remember that “touching” in CAD doesn’t guarantee being joined in the mesh.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Verificación de la conectividad', en: 'Checking connectivity' },
          text: {
            es: 'Señales de una conectividad sana: cada nodo pertenece al menos a un elemento; las piezas que deben trabajar juntas se deforman juntas en la animación; y en una cadena en serie, todos los elementos llevan la misma fuerza. Si una parte “flota” o se separa en la deformada, revisa cómo está unida.',
            en: 'Signs of healthy connectivity: every node belongs to at least one element; parts meant to work together deform together in the animation; and in a series chain, every element carries the same force. If a part “floats” or separates in the deformed shape, check how it is joined.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: nodos coincidentes sin unir', en: 'Common mistake: coincident nodes that aren’t merged' },
          text: {
            es: 'Dos nodos en la misma posición, pero con números distintos, **no** están unidos: cada elemento usa el suyo. La estructura queda partida en dos, la matriz puede volverse singular o una de las partes se mueve como cuerpo rígido. En el dibujo no se nota nada.',
            en: 'Two nodes at the same position but with different numbers are **not** joined: each element uses its own. The structure is split in two, the matrix can become singular or one part moves as a rigid body. Nothing shows in the drawing.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Sin mirar la tabla, escribe la conectividad de la figura numerando los nodos al revés (el 1 arriba a la derecha). ¿Cambian las respuestas físicas? Luego resuelve el [ejercicio de conectividad](/exercises/c3-connectivity-table).',
            en: 'Without looking at the table, write the figure’s connectivity numbering the nodes the other way round (1 at the top right). Do the physical answers change? Then solve the [connectivity exercise](/exercises/c3-connectivity-table).',
          },
        },
      ],
      keyTerms: ['connectivity', 'node', 'mesh', 'assembly', 'degree-of-freedom'],
      exercises: ['c3-connectivity-table'],
      recap: [
        { es: 'La conectividad es la lista de nodos de cada elemento.', en: 'Connectivity is the list of nodes of each element.' },
        { es: 'Dos elementos están unidos solo si comparten nodos.', en: 'Two elements are joined only if they share nodes.' },
        { es: 'En 2D, el nodo $i$ tiene los GDL $2i-1$ y $2i$.', en: 'In 2-D, node $i$ has DOF $2i-1$ and $2i$.' },
        { es: 'Nodos coincidentes sin unir parten la estructura aunque el dibujo se vea bien.', en: 'Coincident unmerged nodes split the structure even when the drawing looks fine.' },
      ],
      deepen: [
        { moduleId: 'formulation', lessonId: 'global-assembly' },
        { moduleId: 'meshing', lessonId: 'meshing-fundamentals' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'interpolation',
      title: { es: 'Interpolación dentro del elemento', en: 'Interpolation inside the element' },
      summary: {
        es: 'El solver solo calcula desplazamientos en los nodos. Dentro del elemento los interpola con funciones de forma. Vemos el elemento lineal de dos nodos y qué consecuencias tiene para las tensiones.',
        en: 'The solver computes displacements only at the nodes. Inside the element it interpolates them with shape functions. We look at the two-node linear element and what it means for stresses.',
      },
      minutes: 18,
      hook: {
        es: 'El solver solo calcula desplazamientos en los nodos. Entonces, ¿de dónde sale el valor que lees con la sonda en medio de un elemento?',
        en: 'The solver only computes displacements at the nodes. So where does the value you read with the probe in the middle of an element come from?',
      },
      objectives: [
        { es: 'Calculas el desplazamiento en un punto interior de un elemento lineal.', en: 'You can compute the displacement at an interior point of a linear element.' },
        { es: 'Describes las propiedades de las funciones de forma lineales.', en: 'You can describe the properties of linear shape functions.' },
        { es: 'Calculas la deformación y la tensión de un elemento lineal de barra.', en: 'You can compute the strain and stress of a linear bar element.' },
        { es: 'Explicas por qué un elemento lineal da tensión constante y qué aporta uno cuadrático.', en: 'You can explain why a linear element gives constant stress and what a quadratic one adds.' },
      ],
      prerequisites: [
        { es: 'Ecuación de una recta que pasa por dos puntos.', en: 'Equation of a straight line through two points.' },
        { es: '[Deformación unitaria y ley de Hooke](/learn/review/stress-strain).', en: '[Strain and Hooke’s law](/learn/review/stress-strain).' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Entre dos nodos, el MEF necesita una regla para saber cuánto se mueve cualquier punto intermedio. La regla más simple es una **recta**: si conoces $u_1$ y $u_2$ en los extremos, el desplazamiento en medio es un promedio ponderado. Los pesos de ese promedio son las **funciones de forma**.',
            en: 'Between two nodes, FEM needs a rule to know how far any intermediate point moves. The simplest rule is a **straight line**: if you know $u_1$ and $u_2$ at the ends, the displacement in between is a weighted average. The weights of that average are the **shape functions**.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c3-linear-interp',
          caption: {
            es: 'Arriba: la interpolación lineal (recta) entre los valores nodales frente a la solución real, desconocida. Abajo: las dos funciones de forma; en $x = 120$ mm pesan 0.6 y 0.4.',
            en: 'Top: linear interpolation (a straight line) between the nodal values versus the true, unknown solution. Bottom: the two shape functions; at $x = 120$ mm they weigh 0.6 and 0.4.',
          },
        },
        {
          kind: 'math',
          id: 'c3-linear-interpolation',
          name: { es: 'Interpolación lineal en un elemento de dos nodos', en: 'Linear interpolation in a two-node element' },
          tex: 'u(x) = N_1\\,u_1 + N_2\\,u_2, \\qquad N_1 = 1 - \\xi, \\quad N_2 = \\xi, \\quad \\xi = \\frac{x - x_1}{x_2 - x_1}',
          tags: ['shape-functions', 'interpolation', 'fem'],
          caption: {
            es: '$\\xi$ va de 0 en el nodo 1 a 1 en el nodo 2. Cada $N_i$ vale 1 en su nodo y 0 en el otro, y siempre $N_1 + N_2 = 1$.',
            en: '$\\xi$ runs from 0 at node 1 to 1 at node 2. Each $N_i$ is 1 at its own node and 0 at the other, and always $N_1 + N_2 = 1$.',
          },
          vars: [
            { sym: 'u_1,\\ u_2', desc: { es: 'Desplazamientos nodales (variables nodales)', en: 'Nodal displacements (nodal variables)' }, unit: '\\mathrm{mm}' },
            { sym: 'N_1,\\ N_2', desc: { es: 'Funciones de forma', en: 'Shape functions' }, unit: '-' },
            { sym: '\\xi', desc: { es: 'Coordenada local del elemento, de 0 a 1', en: 'Element local coordinate, from 0 to 1' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'c3-linear-element-strain',
          name: { es: 'Deformación en un elemento lineal de barra', en: 'Strain in a linear bar element' },
          tex: '\\varepsilon = \\frac{du}{dx} = \\frac{u_2 - u_1}{x_2 - x_1}, \\qquad \\sigma = E\\,\\varepsilon',
          tags: ['shape-functions', 'strain', 'fem'],
          caption: {
            es: 'La derivada de una recta es constante: en un elemento lineal, la deformación y la tensión son **constantes** en todo el elemento.',
            en: 'The derivative of a straight line is constant: in a linear element, strain and stress are **constant** over the whole element.',
          },
          vars: [
            { sym: '\\varepsilon', desc: { es: 'Deformación unitaria del elemento', en: 'Element strain' }, unit: '-' },
            { sym: 'x_1,\\ x_2', desc: { es: 'Coordenadas de los nodos', en: 'Node coordinates' }, unit: '\\mathrm{mm}' },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo: interpolar dentro de un elemento de barra', en: 'Example: interpolating inside a bar element' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Datos', en: 'Data' },
              text: {
                es: 'Un elemento de barra de acero tiene sus nodos en $x_1 = 100$ mm y $x_2 = 150$ mm. El solver calculó $u_1 = 0.20$ mm y $u_2 = 0.23$ mm. Queremos el desplazamiento en $x = 120$ mm.',
                en: 'A steel bar element has its nodes at $x_1 = 100$ mm and $x_2 = 150$ mm. The solver computed $u_1 = 0.20$ mm and $u_2 = 0.23$ mm. We want the displacement at $x = 120$ mm.',
              },
            },
            {
              title: { es: 'Coordenada local y funciones de forma', en: 'Local coordinate and shape functions' },
              tex: '\\xi = \\frac{120 - 100}{150 - 100} = 0.4, \\qquad N_1 = 0.6, \\quad N_2 = 0.4',
              text: { es: 'El punto está más cerca del nodo 1, así que $N_1$ pesa más.', en: 'The point is closer to node 1, so $N_1$ weighs more.' },
            },
            {
              title: { es: 'Desplazamiento interpolado', en: 'Interpolated displacement' },
              tex: 'u(120) = 0.6 \\times 0.20 + 0.4 \\times 0.23 = 0.212\\ \\mathrm{mm}',
              text: { es: 'Queda entre los dos valores nodales, como debe ser.', en: 'It lies between the two nodal values, as it must.' },
            },
            {
              title: { es: 'Deformación y tensión del elemento', en: 'Element strain and stress' },
              tex: '\\varepsilon = \\frac{0.23 - 0.20}{50} = 6 \\times 10^{-4}, \\qquad \\sigma = 200\\,000 \\times 6 \\times 10^{-4} = 120\\ \\mathrm{MPa}',
              text: {
                es: 'Ese valor vale para **todo** el elemento, de $x = 100$ a $x = 150$ mm. Si la tensión real varía dentro, un elemento lineal solo puede dar su promedio.',
                en: 'That value holds for the **whole** element, from $x = 100$ to $x = 150$ mm. If the real stress varies inside, a linear element can only give its average.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'Elementos cuadráticos', en: 'Quadratic elements' } },
        {
          kind: 'p',
          text: {
            es: 'Si añades un nodo en el medio de cada arista, el elemento puede interpolar con una **parábola** en lugar de una recta. Su deformación ya no es constante sino lineal, y representa mucho mejor la flexión y los bordes curvos. Es lo que hace SOLIDWORKS con la malla de calidad **alta** (tetraedros de 10 nodos); la calidad **borrador** usa tetraedros lineales de 4 nodos.',
            en: 'If you add a node at the middle of each edge, the element can interpolate with a **parabola** instead of a straight line. Its strain is no longer constant but linear, and it represents bending and curved edges much better. That is what SOLIDWORKS does with **high** quality mesh (10-node tetrahedra); **draft** quality uses linear 4-node tetrahedra.',
          },
        },
        {
          kind: 'figure',
          diagram: 'shape-functions-1d',
          caption: {
            es: 'Funciones de forma lineales y cuadráticas en una dimensión.',
            en: 'Linear and quadratic shape functions in one dimension.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Leer un valor dentro de un elemento', en: 'Reading a value inside an element' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Usa la sonda sobre el trazado', en: 'Probe the plot' },
              text: {
                es: 'En un trazado normal, la sonda muestra el valor del nodo (o del centro del elemento) más cercano. En un trazado de sección, el valor se interpola a partir de los nodos más cercanos: es exactamente la idea de esta lección.',
                en: 'On a regular plot, the probe shows the value at the nearest node (or element centre). On a section plot, the value is interpolated from the nearest nodes: exactly this lesson’s idea.',
              },
              path: { es: ['Simulation', 'Herramientas de resultados', 'Identificar valores'], en: ['Simulation', 'Result Tools', 'Probe'] },
            },
            {
              title: { es: 'Compara borrador y alta calidad', en: 'Compare draft and high quality' },
              text: {
                es: 'Malla la misma pieza con ambas calidades y lee la tensión en el mismo punto. La diferencia te dice cuánto pesa la interpolación en ese lugar.',
                en: 'Mesh the same part with both qualities and read the stress at the same point. The difference tells you how much the interpolation matters there.',
              },
              path: { es: ['Ejecutar', 'Crear malla'], en: ['Run', 'Create Mesh'] },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Verificación: la interpolación tiene límites', en: 'Verification: interpolation has limits' },
          text: {
            es: 'Un valor interpolado siempre queda entre los valores nodales de su elemento. Si con elementos lineales la tensión salta mucho de un elemento al vecino, la malla es demasiado gruesa para ese gradiente: refina o usa elementos cuadráticos. Los mapas suaves que ves suelen ser tensiones promediadas en los nodos, no la solución exacta.',
            en: 'An interpolated value always lies between its element’s nodal values. If, with linear elements, the stress jumps a lot from one element to its neighbour, the mesh is too coarse for that gradient: refine or use quadratic elements. The smooth plots you see are usually stresses averaged at the nodes, not the exact solution.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: creer que el mapa suave es la solución exacta', en: 'Common mistake: believing the smooth plot is the exact solution' },
          text: {
            es: 'Los colores suaves esconden que, dentro de cada elemento, el programa solo tiene una recta o una parábola. Con pocos elementos en una zona de gradiente alto (un radio, una entalla), la tensión máxima puede quedar muy por debajo de la real aunque el mapa se vea perfecto.',
            en: 'Smooth colours hide that inside each element the program only has a straight line or a parabola. With few elements in a high-gradient zone (a fillet, a notch), the peak stress can fall well short of the real one even though the plot looks perfect.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Demuestra que $N_1 + N_2 = 1$ para cualquier $\\xi$. ¿Qué significa físicamente? (Pista: mueve los dos nodos lo mismo.) Practica con el [ejercicio resuelto](/exercises/c3-interpolate-bar) y el [propuesto en aluminio](/exercises/c3-interpolate-aluminium).',
            en: 'Show that $N_1 + N_2 = 1$ for any $\\xi$. What does it mean physically? (Hint: move both nodes by the same amount.) Practise with the [worked exercise](/exercises/c3-interpolate-bar) and the [aluminium one](/exercises/c3-interpolate-aluminium).',
          },
        },
      ],
      keyTerms: ['shape-function', 'nodal-variable', 'partition-of-unity', 'kronecker-delta-property', 'quadratic-element'],
      exercises: ['c3-interpolate-bar', 'c3-interpolate-aluminium'],
      recap: [
        { es: 'Dentro del elemento, $u(x) = N_1u_1 + N_2u_2$ con $N_1 = 1 - \\xi$ y $N_2 = \\xi$.', en: 'Inside the element, $u(x) = N_1u_1 + N_2u_2$ with $N_1 = 1 - \\xi$ and $N_2 = \\xi$.' },
        { es: 'Cada $N_i$ vale 1 en su nodo y 0 en los otros; suman 1 en todo punto.', en: 'Each $N_i$ is 1 at its node and 0 at the others; they add up to 1 everywhere.' },
        { es: 'Elemento lineal: deformación y tensión constantes. Cuadrático: lineales.', en: 'Linear element: constant strain and stress. Quadratic: linear.' },
        { es: 'SOLIDWORKS: borrador = lineal (4 nodos), alta = cuadrático (10 nodos).', en: 'SOLIDWORKS: draft = linear (4 nodes), high = quadratic (10 nodes).' },
      ],
      deepen: [
        { moduleId: 'formulation', lessonId: 'shape-functions' },
        { moduleId: 'elements', lessonId: 'element-order' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'mesh-size',
      title: { es: 'Tamaño de malla: precisión contra costo', en: 'Mesh size: accuracy versus cost' },
      summary: {
        es: 'Al reducir el tamaño de elemento, el error baja y el costo sube, y en 3D sube muy rápido. Cómo elegir una malla suficiente, refinar solo donde importa y reconocer una zona que nunca converge.',
        en: 'As element size shrinks, the error drops and the cost rises, and in 3-D it rises very fast. How to choose a good-enough mesh, refine only where it matters and recognise a zone that never converges.',
      },
      minutes: 20,
      hook: {
        es: 'Si una malla más fina siempre es más precisa, ¿por qué no usar siempre la más fina posible?',
        en: 'If a finer mesh is always more accurate, why not always use the finest possible one?',
      },
      objectives: [
        { es: 'Estimas cuántos elementos, nodos y GDL resultan al reducir el tamaño de elemento.', en: 'You can estimate how many elements, nodes and DOF result from shrinking the element size.' },
        { es: 'Decides si una malla es suficiente con el cambio entre refinamientos.', en: 'You can decide whether a mesh is good enough from the change between refinements.' },
        { es: 'Usas el control global y el control local de malla en SOLIDWORKS.', en: 'You can use global and local mesh control in SOLIDWORKS.' },
        { es: 'Distingues una concentración de tensiones de una singularidad que no converge.', en: 'You can tell a stress concentration from a singularity that doesn’t converge.' },
      ],
      prerequisites: [
        { es: '[Conteo de GDL](/learn/discretization/nodes-elements-dofs) y [error relativo](/learn/intro/verification-checklist).', en: '[DOF counting](/learn/discretization/nodes-elements-dofs) and [relative error](/learn/intro/verification-checklist).' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Reducir el tamaño de elemento $h$ mejora la aproximación, como viste en la [barra cónica](/learn/intro/approximation-limits). Pero el número de elementos crece como $(1/h)^d$, donde $d$ es la dimensión del problema. En 3D, dividir $h$ entre 2 multiplica los elementos por unos 8, y el tiempo de solución crece todavía más que el número de GDL.',
            en: 'Shrinking the element size $h$ improves the approximation, as you saw in the [tapered bar](/learn/intro/approximation-limits). But the number of elements grows like $(1/h)^d$, where $d$ is the problem’s dimension. In 3-D, halving $h$ multiplies the elements by about 8, and solution time grows even faster than the number of DOF.',
          },
        },
        {
          kind: 'math',
          id: 'c3-element-count-scaling',
          name: { es: 'Crecimiento del número de elementos', en: 'Growth of the number of elements' },
          tex: 'n_{\\text{el}} \\propto \\left(\\frac{1}{h}\\right)^{d} \\qquad\\Rightarrow\\qquad \\frac{h}{2} \\;\\rightarrow\\; 2^{d} \\times n_{\\text{el}}',
          tags: ['mesh', 'cost'],
          caption: {
            es: 'Para una malla uniforme: ×2 en 1D, ×4 en 2D, ×8 en 3D cada vez que el tamaño se reduce a la mitad.',
            en: 'For a uniform mesh: ×2 in 1-D, ×4 in 2-D, ×8 in 3-D each time the size halves.',
          },
          vars: [
            { sym: 'h', desc: { es: 'Tamaño característico del elemento', en: 'Characteristic element size' }, unit: '\\mathrm{mm}' },
            { sym: 'd', desc: { es: 'Dimensión del problema (1, 2 o 3)', en: 'Problem dimension (1, 2 or 3)' }, unit: '-' },
            { sym: 'n_{\\text{el}}', desc: { es: 'Número de elementos', en: 'Number of elements' }, unit: '-' },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo: el costo de refinar un bloque', en: 'Example: the cost of refining a block' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Bloque y malla idealizada', en: 'Block and idealised mesh' },
              text: {
                es: 'Un bloque de 100 × 40 × 20 mm mallado con cubos de lado $h$ (una malla estructurada ideal, para poder contar a mano). Con $h = 10$ mm: $10 \\times 4 \\times 2$ elementos y $11 \\times 5 \\times 3$ nodos.',
                en: 'A 100 × 40 × 20 mm block meshed with cubes of side $h$ (an ideal structured mesh, so we can count by hand). With $h = 10$ mm: $10 \\times 4 \\times 2$ elements and $11 \\times 5 \\times 3$ nodes.',
              },
              tex: 'n_{\\text{el}} = 80, \\quad n_{\\text{nodos}} = 165, \\quad n_{\\text{GDL}} = 3 \\times 165 = 495',
            },
            {
              title: { es: 'Mitad de tamaño', en: 'Half the size' },
              text: { es: '$h = 5$ mm: $20 \\times 8 \\times 4$ elementos, $21 \\times 9 \\times 5$ nodos.', en: '$h = 5$ mm: $20 \\times 8 \\times 4$ elements, $21 \\times 9 \\times 5$ nodes.' },
              tex: 'n_{\\text{el}} = 640\\ (\\times 8), \\quad n_{\\text{GDL}} = 2835\\ (\\times 5.7)',
            },
            {
              title: { es: 'Otra vez a la mitad', en: 'Halve it again' },
              text: { es: '$h = 2.5$ mm: $40 \\times 16 \\times 8$ elementos, $41 \\times 17 \\times 9$ nodos.', en: '$h = 2.5$ mm: $40 \\times 16 \\times 8$ elements, $41 \\times 17 \\times 9$ nodes.' },
              tex: 'n_{\\text{el}} = 5120\\ (\\times 8), \\quad n_{\\text{GDL}} = 18\\,819\\ (\\times 6.6)',
            },
            {
              title: { es: 'Conclusión', en: 'Conclusion' },
              text: {
                es: 'Dos refinamientos multiplicaron los elementos por 64 y los GDL por 38. Si el error en la magnitud de interés ya cumplía la tolerancia con $h = 5$ mm, la malla de 2.5 mm es costo sin beneficio, salvo para confirmar la convergencia.',
                en: 'Two refinements multiplied the elements by 64 and the DOF by 38. If the error in the quantity of interest already met the tolerance at $h = 5$ mm, the 2.5 mm mesh is cost without benefit, except to confirm convergence.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          lab: 'mesh-convergence',
          preset: { n: 2, order: 1 },
          caption: {
            es: 'Aumenta el número de elementos y compara el error y el costo con elementos lineales (orden 1) y cuadráticos (orden 2). ¿Con cuál llegas antes a un error del 1 %?',
            en: 'Increase the number of elements and compare the error and cost with linear (order 1) and quadratic (order 2) elements. Which reaches a 1 % error sooner?',
          },
        },
        { kind: 'h', text: { es: '¿Cuándo es suficiente?', en: 'When is it good enough?' } },
        {
          kind: 'figure',
          diagram: 'mesh-convergence',
          caption: {
            es: 'Una magnitud global, como un desplazamiento, se estabiliza al refinar. Decide antes de empezar qué magnitud vigilas y dónde.',
            en: 'A global quantity, such as a displacement, settles down on refinement. Decide before you start which quantity you watch, and where.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El procedimiento: define la magnitud de interés, resuelve con al menos tres mallas manteniendo iguales cargas, apoyos y material, registra elementos, GDL y valor, y calcula el cambio entre refinamientos sucesivos. Con la tolerancia docente del curso (≤ 2 %), la malla es suficiente cuando el último cambio la cumple. Con los valores **hipotéticos** de la [lección del Módulo 1](/learn/intro/verification-checklist) (0.700, 0.770, 0.792 y 0.799 mm), los cambios son 9.1 %, 2.8 % y 0.9 %.',
            en: 'The procedure: define the quantity of interest, solve with at least three meshes keeping loads, supports and material the same, record elements, DOF and value, and compute the change between successive refinements. With the course’s teaching tolerance (≤ 2 %), the mesh is good enough when the last change meets it. With the **hypothetical** values from the [Module 1 lesson](/learn/intro/verification-checklist) (0.700, 0.770, 0.792 and 0.799 mm), the changes are 9.1 %, 2.8 % and 0.9 %.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Controlar el tamaño de malla en SOLIDWORKS', en: 'Controlling mesh size in SOLIDWORKS' },
          steps: [
            {
              title: { es: 'Malla global: control deslizante de densidad', en: 'Global mesh: density slider' },
              text: {
                es: 'En el PropertyManager Malla, el extremo **Grueso** usa el doble del tamaño de elemento predeterminado y el extremo **Fino**, la mitad. También puedes escribir el tamaño global en Parámetros de mallado.',
                en: 'In the Mesh PropertyManager, the **Coarse** end uses twice the default element size and the **Fine** end, half. You can also type the global size under Mesh Parameters.',
              },
              path: { es: ['Ejecutar', 'Crear malla'], en: ['Run', 'Create Mesh'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Malla local: control de malla', en: 'Local mesh: mesh control' },
              text: {
                es: 'Asigna un tamaño menor solo a las caras, aristas o vértices donde está la magnitud de interés (un radio, un agujero). Así refinas donde importa sin multiplicar el costo de toda la pieza.',
                en: 'Assign a smaller size only to the faces, edges or vertices where the quantity of interest lies (a fillet, a hole). That way you refine where it matters without multiplying the cost of the whole part.',
              },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'En SimulationXpress', en: 'In SimulationXpress' },
              text: {
                es: 'Solo hay control global: arrastra el control deslizante hacia la derecha para una malla más fina (más precisa) o a la izquierda para una más gruesa (más rápida). Cambiar la malla borra los resultados anteriores.',
                en: 'There is global control only: drag the slider right for a finer mesh (more accurate) or left for a coarser one (quicker). Changing the mesh deletes the previous results.',
              },
              path: { es: ['Cambiar configuración', 'Cambiar densidad de malla'], en: ['Change settings', 'Change mesh density'] },
              tiers: ['xpress'],
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: perseguir una tensión que no converge', en: 'Common mistake: chasing a stress that doesn’t converge' },
          text: {
            es: 'En una esquina viva entrante, en el borde de una cara empotrada o bajo una carga puntual, la tensión de un modelo elástico es teóricamente infinita: es una **singularidad**. Cada refinamiento la sube más, sin estabilizarse. Un radio real, en cambio, da una **concentración** finita que sí converge. No refines una singularidad esperando que se calme: evalúa en otra ubicación, modela el radio real o documenta por qué excluyes ese máximo.',
            en: 'At a sharp re-entrant corner, at the edge of a fixed face or under a point load, the stress in an elastic model is theoretically infinite: it is a **singularity**. Each refinement pushes it higher, without settling. A real fillet, by contrast, gives a finite **concentration** that does converge. Don’t refine a singularity hoping it will calm down: evaluate elsewhere, model the real radius, or document why you exclude that peak.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Estima cuántos GDL tendría el bloque con $h = 1.25$ mm y por qué ya no conviene esa malla uniforme. Luego resuelve el [ejercicio de costo de malla](/exercises/c3-mesh-cost) y el de [convergencia y singularidad](/exercises/c3-convergence-singularity). Al final, haz el cuestionario del módulo.',
            en: 'Estimate how many DOF the block would have with $h = 1.25$ mm and why that uniform mesh no longer makes sense. Then solve the [mesh cost exercise](/exercises/c3-mesh-cost) and the [convergence and singularity](/exercises/c3-convergence-singularity) one. Finally, take the module quiz.',
          },
        },
        { kind: 'quiz', quiz: 'c3-quiz' },
      ],
      keyTerms: ['mesh-convergence', 'h-refinement', 'p-refinement', 'discretization-error', 'stress-singularity'],
      exercises: ['c3-mesh-cost', 'c3-convergence-singularity'],
      recap: [
        { es: 'El número de elementos crece como $(1/h)^d$: en 3D, ×8 al reducir $h$ a la mitad.', en: 'The number of elements grows like $(1/h)^d$: in 3-D, ×8 when $h$ halves.' },
        { es: 'Una malla es suficiente cuando la magnitud de interés cambia menos que la tolerancia entre refinamientos.', en: 'A mesh is good enough when the quantity of interest changes less than the tolerance between refinements.' },
        { es: 'Refina localmente donde importa (control de malla); en SimulationXpress solo hay control global.', en: 'Refine locally where it matters (mesh control); SimulationXpress only has global control.' },
        { es: 'Una concentración converge; una singularidad crece sin límite al refinar.', en: 'A concentration converges; a singularity grows without limit on refinement.' },
      ],
      deepen: [
        { moduleId: 'meshing', lessonId: 'mesh-convergence' },
        { moduleId: 'meshing', lessonId: 'local-refinement' },
        { moduleId: 'statics', lessonId: 'stress-singularities' },
      ],
    },
  ],
}
