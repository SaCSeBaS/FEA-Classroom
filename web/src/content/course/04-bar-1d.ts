import type { Module, VideoRef } from '../types'

/**
 * Course module 4 — One-dimensional (1D) bar analysis.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 *
 * Every number in this module was computed with exact fractions in Python and
 * re-checked by equilibrium and by δ = Σ NL/EA. Units: N, mm, MPa throughout.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'OqKnsJwuek4',
  title: 'Elemento de barra unidimensional - Método de rigidez',
  channel: 'marcelo pardo',
  lang: 'es',
  summary: {
    es: 'Sigue la construcción de la matriz $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ con $k=EA/L$. Antes de que el video llegue al resultado, intenta predecir el desplazamiento del extremo con $\\delta = FL/EA$ y compáralo.',
    en: 'Follow how the matrix $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ with $k=EA/L$ is built. Before the video reaches the result, try predicting the end displacement with $\\delta = FL/EA$ and compare.',
  },
}

export const bar1d: Module = {
  id: 'bar-1d',
  track: 'course',
  number: 4,
  title: { es: 'Análisis de barra unidimensional (1D)', en: 'One-dimensional (1D) bar analysis' },
  summary: {
    es: 'La rigidez axial EA/L, la matriz del elemento barra, desplazamientos, fuerzas y esfuerzos: el primer cálculo MEF completo, a mano y comprobado.',
    en: 'Axial stiffness EA/L, the bar element matrix, displacements, forces and stresses: the first complete FEM calculation, by hand and checked.',
  },
  icon: 'static',
  competencies: ['C1', 'C4'],
  criterion: {
    es: '**Ensamblas y resuelves correctamente una barra**: matriz de rigidez, desplazamientos nodales, reacciones y esfuerzos, con comprobación de equilibrio.',
    en: 'You can **assemble and solve a bar correctly**: stiffness matrix, nodal displacements, reactions and stresses, with an equilibrium check.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'La barra es el elemento finito más simple que existe, y con ella haces tu primer cálculo MEF completo: de la rigidez $EA/L$ a los esfuerzos y reacciones, a mano y comprobado.',
        en: 'The bar is the simplest finite element there is, and with it you do your first complete FEM calculation: from the stiffness $EA/L$ to stresses and reactions, by hand and checked.',
      },
      minutes: 10,
      objectives: [
        { es: 'Identificar los temas del módulo y su criterio de logro.', en: 'Identify the module’s topics and its achievement criterion.' },
        {
          es: 'Reconocer piezas reales que se comportan como barras (solo fuerza axial).',
          en: 'Recognise real parts that behave as bars (axial force only).',
        },
      ],
      hook: {
        es: 'Un software de simulación resuelve millones de ecuaciones en segundos. ¿Podrías resolver tú, con lápiz y calculadora, exactamente las mismas ecuaciones para una pieza sencilla, y obtener el mismo número?',
        en: 'Simulation software solves millions of equations in seconds. Could you, with pencil and calculator, solve exactly the same equations for a simple part, and get the same number?',
      },
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En los módulos anteriores viste qué es un nodo, un elemento y un grado de libertad. Aquí los pones a trabajar. La **barra** solo resiste fuerza a lo largo de su eje, tiene un grado de libertad por nodo y su matriz de rigidez cabe en una servilleta. Es el lugar ideal para ver el MEF completo, sin cajas negras: **construir, ensamblar, apoyar, resolver, recuperar esfuerzos y comprobar**.',
            en: 'In the previous modules you saw what a node, an element and a degree of freedom are. Here you put them to work. The **bar** only resists force along its axis, has one degree of freedom per node and its stiffness matrix fits on a napkin. It is the ideal place to see the whole of FEM with no black boxes: **build, assemble, support, solve, recover stresses and check**.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Ensamblas y resuelves correctamente una barra**: matriz de rigidez, desplazamientos nodales, reacciones y esfuerzos, con comprobación de equilibrio.',
            en: 'You can **assemble and solve a bar correctly**: stiffness matrix, nodal displacements, reactions and stresses, with an equilibrium check.',
          },
        },
        { kind: 'h', text: { es: 'Dónde aparecen barras en la industria', en: 'Where bars show up in industry' } },
        {
          kind: 'p',
          text: {
            es: 'En una planta concentradora minera, las tolvas y los chutes suelen colgar de **tirantes** de acero; en un almacén agroindustrial, las armaduras del techo están hechas de barras unidas en nudos; en una faja transportadora, los tensores trabajan a tracción pura. En todos esos casos la pregunta de ingeniería es la misma: *¿cuánto se estira la pieza y qué esfuerzo soporta?* Un modelo de barra lo responde en minutos, y además sirve como **referencia independiente** para comprobar un modelo 3D en SOLIDWORKS.',
            en: 'In a mining concentrator plant, hoppers and chutes often hang from steel **tie rods**; in an agro-industrial warehouse, the roof trusses are made of bars joined at nodes; on a conveyor belt, the take-up rods work in pure tension. In every case the engineering question is the same: *how much does the part stretch and what stress does it carry?* A bar model answers it in minutes, and it also serves as an **independent reference** to check a 3D model in SOLIDWORKS.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Casos ilustrativos', en: 'Illustrative cases' },
          text: {
            es: 'Los datos numéricos de este módulo son **ilustrativos, para aprender**: no provienen de un diseño real ni sirven para certificar una pieza en servicio.',
            en: 'The numbers in this module are **illustrative, for learning**: they do not come from a real design and cannot certify a part for service.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '[El elemento barra](/learn/bar-1d/bar-element): la analogía del resorte, $k = EA/L$ y la matriz $2\\times2$, deducida paso a paso.',
              en: '[The bar element](/learn/bar-1d/bar-element): the spring analogy, $k = EA/L$ and the $2\\times2$ matrix, derived step by step.',
            },
            {
              es: '[Barra escalonada resuelta a mano](/learn/bar-1d/stepped-bar): ensamblar, imponer el apoyo, resolver, recuperar esfuerzos y reacciones, y comprobar.',
              en: '[Stepped bar solved by hand](/learn/bar-1d/stepped-bar): assemble, impose the support, solve, recover stresses and reactions, and check.',
            },
            {
              es: '[Carga axial distribuida](/learn/bar-1d/distributed-load): cargas nodales equivalentes y por qué el MEF acierta en los nodos pero no en el esfuerzo.',
              en: '[Distributed axial load](/learn/bar-1d/distributed-load): equivalent nodal loads and why FEM is right at the nodes but not in the stress.',
            },
            {
              es: '[La barra en SOLIDWORKS](/learn/bar-1d/bar-in-solidworks): una barra sólida como caso de verificación.',
              en: '[The bar in SOLIDWORKS](/learn/bar-1d/bar-in-solidworks): a solid bar as a verification case.',
            },
          ],
        },
      ],
      recap: [
        {
          es: 'La barra transmite solo fuerza axial y tiene un grado de libertad por nodo.',
          en: 'A bar carries axial force only and has one degree of freedom per node.',
        },
        {
          es: 'Con ella recorres el MEF completo a mano: construir, ensamblar, apoyar, resolver, recuperar y comprobar.',
          en: 'With it you walk through all of FEM by hand: build, assemble, support, solve, recover and check.',
        },
        {
          es: 'El cálculo manual de la barra es tu referencia para verificar modelos en software.',
          en: 'The hand calculation of the bar is your reference for verifying models in software.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'bar-element',
      title: { es: 'El elemento barra: de resorte a matriz de rigidez', en: 'The bar element: from spring to stiffness matrix' },
      summary: {
        es: 'Una barra con carga axial se comporta como un resorte de rigidez $k = EA/L$. Con dos estados de desplazamiento unitario deduces su matriz $2\\times2$ y la usas para resolver tu primer elemento.',
        en: 'A bar under axial load behaves like a spring of stiffness $k = EA/L$. With two unit-displacement states you derive its $2\\times2$ matrix and use it to solve your first element.',
      },
      minutes: 25,
      hook: {
        es: 'Si duplicas el diámetro de un tirante de acero, ¿se estira la mitad, la cuarta parte o lo mismo? Decídelo antes de leer: la respuesta está escondida en un solo número, $k$.',
        en: 'If you double the diameter of a steel tie rod, does it stretch half as much, a quarter as much, or the same? Decide before reading: the answer hides in a single number, $k$.',
      },
      prerequisites: [
        {
          es: 'Ley de Hooke $\\sigma = E\\varepsilon$ y esfuerzo normal $\\sigma = F/A$ ([Módulo 2](/learn/review/overview)).',
          en: 'Hooke’s law $\\sigma = E\\varepsilon$ and normal stress $\\sigma = F/A$ ([Module 2](/learn/review/overview)).',
        },
        {
          es: 'Nodo, elemento y grado de libertad ([Módulo 3](/learn/discretization/overview)).',
          en: 'Node, element and degree of freedom ([Module 3](/learn/discretization/overview)).',
        },
        {
          es: 'Multiplicar una matriz $2\\times2$ por un vector.',
          en: 'Multiplying a $2\\times2$ matrix by a vector.',
        },
      ],
      objectives: [
        {
          es: 'Calculas la rigidez axial $k = EA/L$ de una barra con unidades coherentes (N, mm, MPa).',
          en: 'You calculate the axial stiffness $k = EA/L$ of a bar in consistent units (N, mm, MPa).',
        },
        {
          es: 'Deduces la matriz de rigidez $2\\times2$ del elemento barra a partir del equilibrio.',
          en: 'You derive the $2\\times2$ bar element stiffness matrix from equilibrium.',
        },
        {
          es: 'Explicas por qué esa matriz es simétrica y singular.',
          en: 'You explain why that matrix is symmetric and singular.',
        },
        {
          es: 'Resuelves un elemento con un apoyo y recuperas deformación, esfuerzo y reacción.',
          en: 'You solve one element with a support and recover strain, stress and reaction.',
        },
      ],
      keyTerms: ['axial-stiffness', 'truss-element', 'element-stiffness', 'stiffness-matrix', 'degree-of-freedom', 'rigid-body-motion', 'hookes-law'],
      exercises: ['c4-single-element', 'c4-units-diagnosis', 'c4-tie-rod-design'],
      deepen: [
        { moduleId: 'elements', lessonId: 'bar-and-beam-elements' },
        { moduleId: 'formulation', lessonId: 'element-stiffness-matrix' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'Una barra es un resorte', en: 'A bar is a spring' } },
        {
          kind: 'p',
          text: {
            es: 'Tira de una barra prismática empotrada con una fuerza $F$. De resistencia de materiales sabes que se alarga $\\delta = FL/EA$. Despeja la fuerza: $F = (EA/L)\\,\\delta$. Es exactamente la ley de un resorte, $F = k\\,\\delta$, con una rigidez que depende del **material** ($E$), de la **sección** ($A$) y de la **longitud** ($L$).',
            en: 'Pull a fixed prismatic bar with a force $F$. From strength of materials you know it stretches $\\delta = FL/EA$. Solve for the force: $F = (EA/L)\\,\\delta$. That is exactly a spring law, $F = k\\,\\delta$, with a stiffness that depends on the **material** ($E$), the **section** ($A$) and the **length** ($L$).',
          },
        },
        {
          kind: 'figure',
          diagram: 'c4-spring-analogy',
          caption: {
            es: 'Para fuerzas axiales, la barra y el resorte de rigidez $k = EA/L$ son intercambiables: misma fuerza, mismo desplazamiento.',
            en: 'For axial forces, the bar and the spring of stiffness $k = EA/L$ are interchangeable: same force, same displacement.',
          },
        },
        {
          kind: 'math',
          id: 'c4-axial-stiffness',
          name: { es: 'Rigidez axial de una barra', en: 'Axial stiffness of a bar' },
          tex: 'k = \\frac{EA}{L}',
          tags: ['bar', 'stiffness', 'course'],
          caption: {
            es: 'Con $E$ en MPa (N/mm²), $A$ en mm² y $L$ en mm, $k$ sale en N/mm.',
            en: 'With $E$ in MPa (N/mm²), $A$ in mm² and $L$ in mm, $k$ comes out in N/mm.',
          },
          vars: [
            { sym: 'k', desc: { es: 'Rigidez axial', en: 'Axial stiffness' }, unit: '\\mathrm{N/m}' },
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{Pa}' },
            { sym: 'A', desc: { es: 'Área de la sección', en: 'Cross-sectional area' }, unit: '\\mathrm{m^2}' },
            { sym: 'L', desc: { es: 'Longitud de la barra', en: 'Bar length' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Ya puedes responder la pregunta inicial: duplicar el diámetro multiplica el área por **cuatro**, así que $k$ se multiplica por cuatro y el alargamiento cae a **la cuarta parte**. Duplicar la longitud, en cambio, reduce $k$ a la mitad.',
            en: 'Now you can answer the opening question: doubling the diameter multiplies the area by **four**, so $k$ is multiplied by four and the elongation drops to **a quarter**. Doubling the length, instead, halves $k$.',
          },
        },

        { kind: 'h', text: { es: 'Deducción de la matriz del elemento', en: 'Deriving the element matrix' } },
        {
          kind: 'p',
          text: {
            es: 'Un elemento finito no está empotrado: sus **dos** extremos pueden moverse. Cada nodo tiene un desplazamiento axial ($u_1$, $u_2$) y recibe una fuerza nodal ($f_1$, $f_2$), ambas positivas en el sentido $+x$. Queremos la relación lineal $\\{f\\} = [k]\\{u\\}$. El truco es aplicar un desplazamiento unitario cada vez, con el otro nodo quieto, y leer qué fuerzas hacen falta.',
            en: 'A finite element is not fixed: **both** its ends can move. Each node has an axial displacement ($u_1$, $u_2$) and receives a nodal force ($f_1$, $f_2$), both positive in the $+x$ direction. We want the linear relation $\\{f\\} = [k]\\{u\\}$. The trick is to apply one unit displacement at a time, with the other node held still, and read which forces are needed.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c4-bar-element',
          caption: {
            es: 'Arriba: los grados de libertad y fuerzas del elemento. Abajo: los dos estados unitarios. Cada uno produce una columna de $[k]$.',
            en: 'Top: the element’s degrees of freedom and forces. Bottom: the two unit states. Each one produces one column of $[k]$.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Estado A: mueve el nodo 1, sujeta el nodo 2', en: 'State A: move node 1, hold node 2' },
              text: {
                es: 'Con $u_1 = 1$ y $u_2 = 0$ la barra se **acorta** una unidad. Para empujar el nodo 1 hace falta $f_1 = +k$; para que el nodo 2 no se mueva, el apoyo tira con $f_2 = -k$. Esa es la primera columna.',
                en: 'With $u_1 = 1$ and $u_2 = 0$ the bar **shortens** by one unit. Pushing node 1 takes $f_1 = +k$; keeping node 2 still takes $f_2 = -k$. That is the first column.',
              },
              tex: 'u_1 = 1,\\ u_2 = 0 \\;\\Rightarrow\\; \\begin{Bmatrix} f_1 \\\\ f_2 \\end{Bmatrix} = \\begin{Bmatrix} +k \\\\ -k \\end{Bmatrix}',
            },
            {
              title: { es: 'Estado B: mueve el nodo 2, sujeta el nodo 1', en: 'State B: move node 2, hold node 1' },
              text: {
                es: 'Con $u_1 = 0$ y $u_2 = 1$ la barra se **alarga** una unidad: $f_2 = +k$ y $f_1 = -k$. Segunda columna.',
                en: 'With $u_1 = 0$ and $u_2 = 1$ the bar **lengthens** by one unit: $f_2 = +k$ and $f_1 = -k$. Second column.',
              },
              tex: 'u_1 = 0,\\ u_2 = 1 \\;\\Rightarrow\\; \\begin{Bmatrix} f_1 \\\\ f_2 \\end{Bmatrix} = \\begin{Bmatrix} -k \\\\ +k \\end{Bmatrix}',
            },
            {
              title: { es: 'Superpón los dos estados', en: 'Superpose the two states' },
              text: {
                es: 'Como el material es lineal, cualquier par $(u_1, u_2)$ es $u_1$ veces el estado A más $u_2$ veces el estado B. Sumando columnas obtienes la matriz completa. Fíjate en que solo importa el **alargamiento** $u_2 - u_1$.',
                en: 'Since the material is linear, any pair $(u_1, u_2)$ is $u_1$ times state A plus $u_2$ times state B. Adding columns gives the full matrix. Notice that only the **elongation** $u_2 - u_1$ matters.',
              },
              tex: 'f_1 = k(u_1 - u_2), \\qquad f_2 = k(u_2 - u_1)',
            },
          ],
        },
        {
          kind: 'math',
          id: 'c4-bar-element-matrix',
          name: { es: 'Matriz de rigidez del elemento barra', en: 'Bar element stiffness matrix' },
          tex: '\\begin{Bmatrix} f_1 \\\\ f_2 \\end{Bmatrix} = \\frac{EA}{L}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}\\begin{Bmatrix} u_1 \\\\ u_2 \\end{Bmatrix}',
          tags: ['bar', 'stiffness', 'element', 'course'],
          caption: {
            es: 'Simétrica, con filas que suman cero. Es la misma matriz que un resorte de rigidez $k = EA/L$.',
            en: 'Symmetric, with rows that sum to zero. It is the same matrix as a spring of stiffness $k = EA/L$.',
          },
          vars: [
            { sym: 'f_1,\\ f_2', desc: { es: 'Fuerzas nodales axiales (positivas en $+x$)', en: 'Axial nodal forces (positive in $+x$)' }, unit: '\\mathrm{N}' },
            { sym: 'u_1,\\ u_2', desc: { es: 'Desplazamientos nodales axiales', en: 'Axial nodal displacements' }, unit: '\\mathrm{m}' },
            { sym: 'EA/L', desc: { es: 'Rigidez axial del elemento', en: 'Element axial stiffness' }, unit: '\\mathrm{N/m}' },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Simétrica** ($k_{12} = k_{21}$): la fuerza en 2 por mover 1 es igual a la fuerza en 1 por mover 2 (reciprocidad de Maxwell–Betti).',
              en: '**Symmetric** ($k_{12} = k_{21}$): the force at 2 from moving 1 equals the force at 1 from moving 2 (Maxwell–Betti reciprocity).',
            },
            {
              es: '**Filas que suman cero**: si mueves los dos nodos lo mismo ($u_1 = u_2$), la barra se traslada sin deformarse y las fuerzas son nulas. Es un **movimiento de cuerpo rígido**.',
              en: '**Rows sum to zero**: if you move both nodes by the same amount ($u_1 = u_2$), the bar translates without deforming and the forces vanish. That is a **rigid-body motion**.',
            },
            {
              es: '**Singular** ($\\det[k] = k^2 - k^2 = 0$): por eso un elemento suelto no se puede resolver. Hace falta al menos un apoyo que impida esa traslación.',
              en: '**Singular** ($\\det[k] = k^2 - k^2 = 0$): that is why a free element cannot be solved. It needs at least one support that stops that translation.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Recuperar deformación, esfuerzo y fuerza interna', en: 'Recovering strain, stress and internal force' } },
        {
          kind: 'p',
          text: {
            es: 'El solver solo te da desplazamientos nodales. Todo lo demás se **recupera** después, elemento por elemento, con las relaciones que ya conoces:',
            en: 'The solver only gives you nodal displacements. Everything else is **recovered** afterwards, element by element, with relations you already know:',
          },
        },
        {
          kind: 'math',
          id: 'c4-element-recovery',
          name: { es: 'Recuperación en el elemento barra', en: 'Bar element recovery' },
          tex: '\\varepsilon = \\frac{u_2 - u_1}{L}, \\qquad \\sigma = E\\,\\varepsilon, \\qquad N = \\sigma A = \\frac{EA}{L}(u_2 - u_1)',
          tags: ['bar', 'stress', 'strain', 'course'],
          caption: {
            es: 'Con elementos lineales, $\\varepsilon$, $\\sigma$ y $N$ son **constantes** dentro de cada elemento. $N > 0$ es tracción; $N < 0$, compresión.',
            en: 'With linear elements, $\\varepsilon$, $\\sigma$ and $N$ are **constant** inside each element. $N > 0$ is tension; $N < 0$, compression.',
          },
          vars: [
            { sym: '\\varepsilon', desc: { es: 'Deformación unitaria axial', en: 'Axial strain' }, unit: '-' },
            { sym: '\\sigma', desc: { es: 'Esfuerzo normal axial', en: 'Axial normal stress' }, unit: '\\mathrm{Pa}' },
            { sym: 'N', desc: { es: 'Fuerza axial interna', en: 'Internal axial force' }, unit: '\\mathrm{N}' },
          ],
        },

        { kind: 'h', text: { es: 'Ejemplo: un tirante de un solo elemento', en: 'Example: a one-element tie rod' } },
        {
          kind: 'p',
          text: {
            es: 'Un tirante de acero de $L = 500$ mm y $A = 100$ mm² está fijo en el nodo 1 y recibe $F = 10$ kN de tracción en el nodo 2. $E = 200\\,000$ MPa.',
            en: 'A steel tie rod with $L = 500$ mm and $A = 100$ mm² is fixed at node 1 and takes $F = 10$ kN of tension at node 2. $E = 200\\,000$ MPa.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Rigidez del elemento', en: 'Element stiffness' },
              text: { es: 'Todo en N, mm y MPa.', en: 'Everything in N, mm and MPa.' },
              tex: 'k = \\frac{EA}{L} = \\frac{200\\,000 \\times 100}{500} = 40\\,000\\ \\mathrm{N/mm}',
            },
            {
              title: { es: 'Sistema del elemento con el apoyo', en: 'Element system with the support' },
              text: {
                es: 'El nodo 1 es una condición **esencial**: $u_1 = 0$ es dato y la fuerza en ese nodo es la reacción $R_1$, desconocida. En el nodo 2 la fuerza es dato y el desplazamiento es la incógnita.',
                en: 'Node 1 is an **essential** condition: $u_1 = 0$ is known and the force there is the reaction $R_1$, unknown. At node 2 the force is known and the displacement is the unknown.',
              },
              tex: '40\\,000\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}\\begin{Bmatrix} 0 \\\\ u_2 \\end{Bmatrix} = \\begin{Bmatrix} R_1 \\\\ 10\\,000 \\end{Bmatrix}',
            },
            {
              title: { es: 'Resolver con la fila libre', en: 'Solve with the free row' },
              text: {
                es: 'La segunda fila solo contiene la incógnita $u_2$.',
                en: 'The second row contains only the unknown $u_2$.',
              },
              tex: '40\\,000\\,u_2 = 10\\,000 \\;\\Rightarrow\\; u_2 = 0.25\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Recuperar deformación, esfuerzo y fuerza', en: 'Recover strain, stress and force' },
              text: {
                es: 'El esfuerzo coincide con $F/A = 10\\,000/100 = 100$ MPa: primera comprobación superada.',
                en: 'The stress matches $F/A = 10\\,000/100 = 100$ MPa: first check passed.',
              },
              tex: '\\varepsilon = \\frac{0.25}{500} = 5\\times10^{-4}, \\quad \\sigma = 200\\,000 \\times 5\\times10^{-4} = 100\\ \\mathrm{MPa}, \\quad N = 10\\,000\\ \\mathrm{N}',
            },
            {
              title: { es: 'Reacción con la fila restringida', en: 'Reaction from the restrained row' },
              text: {
                es: 'La primera fila, que no usaste para resolver, da la reacción. Equilibrio: $R_1 + F = -10\\,000 + 10\\,000 = 0$ ✓.',
                en: 'The first row, which you didn’t use to solve, gives the reaction. Equilibrium: $R_1 + F = -10\\,000 + 10\\,000 = 0$ ✓.',
              },
              tex: 'R_1 = 40\\,000\\,(0 - 0.25) = -10\\,000\\ \\mathrm{N}',
            },
          ],
        },
        {
          kind: 'lab',
          lab: 'axial-bar',
          preset: { E: 200000, A: 100, L: 500, F: 10000 },
          caption: {
            es: 'El mismo tirante. Duplica $A$ y luego duplica $L$: predice cada vez qué pasa con $\\delta$ y con $\\sigma$ antes de mirar el resultado.',
            en: 'The same tie rod. Double $A$ and then double $L$: predict each time what happens to $\\delta$ and to $\\sigma$ before looking at the result.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: GPa contra MPa', en: 'Common mistake: GPa versus MPa' },
          text: {
            es: 'Si escribes $E = 200$ pensando en GPa pero trabajas en N–mm, la rigidez sale **1000 veces menor**: el tirante «se estira» 250 mm en vez de 0.25 mm. El esfuerzo, en cambio, sigue dando 100 MPa, porque en una barra isostática depende solo de $F/A$. Por eso un esfuerzo correcto **no** demuestra que tus unidades lo estén: revisa también el desplazamiento y anota siempre las unidades y la fuente de $E$.',
            en: 'If you write $E = 200$ thinking GPa while working in N–mm, the stiffness comes out **1000 times smaller**: the tie rod “stretches” 250 mm instead of 0.25 mm. The stress, however, still comes out as 100 MPa, because in a statically determinate bar it depends only on $F/A$. So a correct stress does **not** prove your units are right: check the displacement too, and always record the units and the source of $E$.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Límite de la idealización', en: 'Limit of the idealization' },
          text: {
            es: 'Un elemento barra **solo** tiene rigidez axial. Si la pieza real recibe cargas transversales o momentos, una barra no los puede representar: necesitas una viga (módulo 7). Y si la barra trabaja a compresión y es esbelta, puede pandear antes de llegar al esfuerzo calculado; eso no lo ve un análisis estático lineal.',
            en: 'A bar element has **only** axial stiffness. If the real part takes transverse loads or moments, a bar cannot represent them: you need a beam (module 7). And if the bar is in compression and slender, it can buckle before it reaches the computed stress; a linear static analysis does not see that.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Sin calcular: ¿qué tirante es más rígido, uno de acero de 10 mm de diámetro o uno de aluminio ($E = 70\\,000$ MPa) de 16 mm, ambos de la misma longitud? Luego compruébalo con $k = EA/L$. Para practicar el diseño, intenta el [ejercicio del tirante](/exercises/c4-tie-rod-design).',
            en: 'Without calculating: which tie rod is stiffer, a 10 mm diameter steel one or a 16 mm aluminium one ($E = 70\\,000$ MPa), both the same length? Then check with $k = EA/L$. To practise design, try the [tie rod exercise](/exercises/c4-tie-rod-design).',
          },
        },
      ],
      recap: [
        { es: 'Una barra axial es un resorte de rigidez $k = EA/L$.', en: 'An axial bar is a spring of stiffness $k = EA/L$.' },
        {
          es: 'La matriz del elemento es $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$: cada columna es un estado de desplazamiento unitario.',
          en: 'The element matrix is $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$: each column is a unit-displacement state.',
        },
        {
          es: 'Es simétrica y singular; un apoyo elimina el movimiento de cuerpo rígido.',
          en: 'It is symmetric and singular; a support removes the rigid-body motion.',
        },
        {
          es: 'Primero se resuelven desplazamientos; luego se recuperan $\\varepsilon$, $\\sigma$, $N$ y la reacción con la fila restringida.',
          en: 'Displacements are solved first; then $\\varepsilon$, $\\sigma$, $N$ and the reaction are recovered from the restrained row.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'stepped-bar',
      title: { es: 'Barra escalonada resuelta a mano', en: 'Stepped bar solved by hand' },
      summary: {
        es: 'Tres tramos, dos materiales y una carga intermedia: ensamblas la matriz global, impones el apoyo, resuelves, recuperas esfuerzos y reacción, y compruebas todo con equilibrio y con $\\delta = \\sum NL/EA$.',
        en: 'Three segments, two materials and an intermediate load: you assemble the global matrix, impose the support, solve, recover stresses and reaction, and check everything with equilibrium and with $\\delta = \\sum NL/EA$.',
      },
      minutes: 35,
      hook: {
        es: 'Una barra con tres tramos, una carga hacia la izquierda en el medio y otra hacia la derecha en el extremo. ¿El extremo libre se mueve a la izquierda o a la derecha? Apuesta antes de calcular.',
        en: 'A bar with three segments, a load to the left in the middle and another to the right at the end. Does the free end move left or right? Place your bet before calculating.',
      },
      prerequisites: [
        {
          es: 'La matriz del [elemento barra](/learn/bar-1d/bar-element) y cómo recuperar $\\sigma$ y $N$.',
          en: 'The [bar element](/learn/bar-1d/bar-element) matrix and how to recover $\\sigma$ and $N$.',
        },
        {
          es: 'Equilibrio de un cuerpo libre y diagramas de fuerza axial ([Módulo 2](/learn/review/overview)).',
          en: 'Free-body equilibrium and axial-force diagrams ([Module 2](/learn/review/overview)).',
        },
      ],
      objectives: [
        {
          es: 'Ensamblas la matriz global de una barra de varios tramos a partir de sus matrices elementales.',
          en: 'You assemble the global matrix of a multi-segment bar from its element matrices.',
        },
        {
          es: 'Impones una condición esencial y resuelves los desplazamientos nodales.',
          en: 'You impose an essential condition and solve for the nodal displacements.',
        },
        {
          es: 'Calculas esfuerzo y fuerza interna en cada tramo, y la reacción del apoyo.',
          en: 'You calculate stress and internal force in each segment, and the support reaction.',
        },
        {
          es: 'Verificas el resultado por equilibrio y por $\\delta = \\sum NL/EA$.',
          en: 'You verify the result by equilibrium and by $\\delta = \\sum NL/EA$.',
        },
      ],
      keyTerms: ['assembly', 'essential-bc', 'reaction-force', 'stress', 'strain', 'axial-stiffness'],
      exercises: ['c4-fixed-fixed-bar', 'c4-stepped-bar-proposed'],
      deepen: [
        { moduleId: 'formulation', lessonId: 'global-assembly' },
        { moduleId: 'statics', lessonId: 'linear-static-analysis' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'El problema', en: 'The problem' } },
        {
          kind: 'p',
          text: {
            es: 'La barra está empotrada en el nodo 1. Los tramos 1 y 2 son de acero ($E = 200\\,000$ MPa) y el tramo 3 es de aluminio ($E = 70\\,000$ MPa). En el nodo 3 actúan **30 kN hacia la izquierda** y en el nodo 4, **12 kN hacia la derecha**. Suponemos que la barra está **guiada lateralmente**, de modo que el tramo comprimido no puede pandear.',
            en: 'The bar is fixed at node 1. Segments 1 and 2 are steel ($E = 200\\,000$ MPa) and segment 3 is aluminium ($E = 70\\,000$ MPa). **30 kN to the left** act at node 3 and **12 kN to the right** at node 4. We assume the bar is **laterally guided**, so the compressed segment cannot buckle.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c4-stepped-bar',
          caption: {
            es: 'La barra escalonada y, debajo, su diagrama de fuerza axial (lo confirmarás al final).',
            en: 'The stepped bar and, below, its axial-force diagram (you will confirm it at the end).',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Nodos', en: 'Nodes' },
            { es: '$E$ (MPa)', en: '$E$ (MPa)' },
            { es: '$A$ (mm²)', en: '$A$ (mm²)' },
            { es: '$L$ (mm)', en: '$L$ (mm)' },
            { es: '$k = EA/L$ (N/mm)', en: '$k = EA/L$ (N/mm)' },
          ],
          rows: [
            [
              { es: '1', en: '1' },
              { es: '1–2', en: '1–2' },
              { es: '200 000', en: '200 000' },
              { es: '500', en: '500' },
              { es: '400', en: '400' },
              { es: '250 000', en: '250 000' },
            ],
            [
              { es: '2', en: '2' },
              { es: '2–3', en: '2–3' },
              { es: '200 000', en: '200 000' },
              { es: '200', en: '200' },
              { es: '200', en: '200' },
              { es: '200 000', en: '200 000' },
            ],
            [
              { es: '3', en: '3' },
              { es: '3–4', en: '3–4' },
              { es: '70 000', en: '70 000' },
              { es: '200', en: '200' },
              { es: '250', en: '250' },
              { es: '56 000', en: '56 000' },
            ],
          ],
          caption: {
            es: 'Datos y rigidez de cada elemento. El aluminio es el tramo más blando, aunque tenga la misma área que el tramo 2.',
            en: 'Data and stiffness of each element. Aluminium is the softest segment, even though it has the same area as segment 2.',
          },
        },

        { kind: 'h', text: { es: 'Solución paso a paso', en: 'Step-by-step solution' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: '1. Ensamblar la matriz global', en: '1. Assemble the global matrix' },
              text: {
                es: 'Cada elemento suma su $k$ en la diagonal de sus dos nodos y $-k$ en los cruces. En el nodo 2 se encuentran los elementos 1 y 2: $K_{22} = 250\\,000 + 200\\,000$. En el nodo 3, los elementos 2 y 3: $K_{33} = 200\\,000 + 56\\,000$. (El ensamblaje en detalle lo verás en el [Módulo 5](/learn/assembly/overview).)',
                en: 'Each element adds its $k$ to the diagonal of its two nodes and $-k$ at the crossings. Elements 1 and 2 meet at node 2: $K_{22} = 250\\,000 + 200\\,000$. Elements 2 and 3 meet at node 3: $K_{33} = 200\\,000 + 56\\,000$. (You will see assembly in detail in [Module 5](/learn/assembly/overview).)',
              },
              tex: '[K] = \\begin{bmatrix} 250\\,000 & -250\\,000 & 0 & 0 \\\\ -250\\,000 & 450\\,000 & -200\\,000 & 0 \\\\ 0 & -200\\,000 & 256\\,000 & -56\\,000 \\\\ 0 & 0 & -56\\,000 & 56\\,000 \\end{bmatrix}\\ \\mathrm{N/mm}',
            },
            {
              title: { es: '2. Vector de cargas y apoyo', en: '2. Load vector and support' },
              text: {
                es: 'Las cargas aplicadas van con su signo ($+x$ hacia la derecha). En el nodo 1, $u_1 = 0$ y la fuerza es la reacción desconocida $R_1$.',
                en: 'Applied loads go in with their sign ($+x$ to the right). At node 1, $u_1 = 0$ and the force is the unknown reaction $R_1$.',
              },
              tex: '\\{u\\} = \\begin{Bmatrix} 0 \\\\ u_2 \\\\ u_3 \\\\ u_4 \\end{Bmatrix}, \\qquad \\{F\\} = \\begin{Bmatrix} R_1 \\\\ 0 \\\\ -30\\,000 \\\\ +12\\,000 \\end{Bmatrix}\\ \\mathrm{N}',
            },
            {
              title: { es: '3. Eliminar la fila y la columna del apoyo', en: '3. Remove the support’s row and column' },
              text: {
                es: 'Como $u_1 = 0$, la columna 1 multiplica a cero y la fila 1 contiene la incógnita $R_1$: las apartamos. Queda un sistema $3\\times3$ **no singular** en las tres incógnitas reales.',
                en: 'Since $u_1 = 0$, column 1 multiplies zero and row 1 contains the unknown $R_1$: we set them aside. What remains is a **non-singular** $3\\times3$ system in the three real unknowns.',
              },
              tex: '\\begin{bmatrix} 450\\,000 & -200\\,000 & 0 \\\\ -200\\,000 & 256\\,000 & -56\\,000 \\\\ 0 & -56\\,000 & 56\\,000 \\end{bmatrix}\\begin{Bmatrix} u_2 \\\\ u_3 \\\\ u_4 \\end{Bmatrix} = \\begin{Bmatrix} 0 \\\\ -30\\,000 \\\\ 12\\,000 \\end{Bmatrix}',
            },
            {
              title: { es: '4. Resolver (sumando filas)', en: '4. Solve (by adding rows)' },
              text: {
                es: 'Podrías usar eliminación de Gauss, pero hay un atajo que además tiene sentido físico: la fila 3 sola, la suma de las filas 2 y 3, y la suma de las tres, son el equilibrio de un corte en cada tramo.',
                en: 'You could use Gaussian elimination, but there is a shortcut that also makes physical sense: row 3 alone, rows 2 + 3, and all three rows added are the equilibrium of a cut through each segment.',
              },
              tex: '\\begin{aligned} 250\\,000\\,u_2 &= -18\\,000 &&\\Rightarrow u_2 = -0.072\\ \\mathrm{mm} \\\\ 200\\,000\\,(u_3 - u_2) &= -18\\,000 &&\\Rightarrow u_3 = -0.162\\ \\mathrm{mm} \\\\ 56\\,000\\,(u_4 - u_3) &= 12\\,000 &&\\Rightarrow u_4 = +0.0523\\ \\mathrm{mm} \\end{aligned}',
            },
            {
              title: { es: '5. Recuperar esfuerzos y fuerzas internas', en: '5. Recover stresses and internal forces' },
              text: {
                es: 'Con $\\sigma = E(u_j - u_i)/L$ y $N = \\sigma A$ en cada elemento. Los tramos 1 y 2 están a **compresión** con la misma fuerza, pero el tramo 2 tiene solo **dos quintos** del área, así que su esfuerzo es 2.5 veces mayor.',
                en: 'Using $\\sigma = E(u_j - u_i)/L$ and $N = \\sigma A$ in each element. Segments 1 and 2 are in **compression** with the same force, but segment 2 has **two fifths** of the area, so its stress is 2.5 times larger.',
              },
              tex: '\\begin{aligned} \\sigma_1 &= 200\\,000 \\cdot \\tfrac{-0.072}{400} = -36\\ \\mathrm{MPa}, & N_1 &= -18\\,000\\ \\mathrm{N} \\\\ \\sigma_2 &= 200\\,000 \\cdot \\tfrac{-0.090}{200} = -90\\ \\mathrm{MPa}, & N_2 &= -18\\,000\\ \\mathrm{N} \\\\ \\sigma_3 &= 70\\,000 \\cdot \\tfrac{0.2143}{250} = +60\\ \\mathrm{MPa}, & N_3 &= +12\\,000\\ \\mathrm{N} \\end{aligned}',
            },
            {
              title: { es: '6. Reacción con la fila 1', en: '6. Reaction from row 1' },
              text: {
                es: 'La fila que apartaste en el paso 3 da la reacción. Positiva: el empotramiento empuja la barra hacia la derecha.',
                en: 'The row you set aside in step 3 gives the reaction. Positive: the fixed support pushes the bar to the right.',
              },
              tex: 'R_1 = 250\\,000\\,u_1 - 250\\,000\\,u_2 = -250\\,000 \\times (-0.072) = +18\\,000\\ \\mathrm{N}',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Respuesta a la apuesta: el extremo libre se mueve **0.052 mm a la derecha**. Los tramos de acero se acortan 0.162 mm en total, pero el aluminio, más blando, se alarga 0.214 mm.',
            en: 'Answer to the bet: the free end moves **0.052 mm to the right**. The steel segments shorten by 0.162 mm in total, but the softer aluminium lengthens by 0.214 mm.',
          },
        },

        { kind: 'h', text: { es: 'Verificación', en: 'Verification' } },
        {
          kind: 'p',
          text: {
            es: 'Un resultado sin comprobar no es un resultado. Aquí tienes tres comprobaciones independientes, de menor a mayor esfuerzo:',
            en: 'An unchecked result is not a result. Here are three independent checks, from least to most effort:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Equilibrio global**: $R_1 + \\sum F = 18\\,000 - 30\\,000 + 12\\,000 = 0$ ✓.',
              en: '**Global equilibrium**: $R_1 + \\sum F = 18\\,000 - 30\\,000 + 12\\,000 = 0$ ✓.',
            },
            {
              es: '**Fuerzas internas por cortes**: corta el tramo 3 y mira a la derecha: solo hay +12 kN, así que $N_3 = +12$ kN ✓. Corta el tramo 2: $12 - 30 = -18$ kN ✓. Es el diagrama de la figura.',
              en: '**Internal forces by cuts**: cut segment 3 and look right: only +12 kN, so $N_3 = +12$ kN ✓. Cut segment 2: $12 - 30 = -18$ kN ✓. That is the diagram in the figure.',
            },
            {
              es: '**Desplazamiento del extremo** con la fórmula de tramos en serie (abajo): $-0.072 - 0.090 + 0.2143 = 0.0523$ mm ✓, el mismo $u_4$ del MEF.',
              en: '**End displacement** with the segments-in-series formula (below): $-0.072 - 0.090 + 0.2143 = 0.0523$ mm ✓, the same $u_4$ as FEM.',
            },
          ],
        },
        {
          kind: 'math',
          id: 'c4-series-elongation',
          name: { es: 'Alargamiento de una barra por tramos', en: 'Elongation of a segmented bar' },
          tex: '\\delta = \\sum_{e} \\frac{N_e\\,L_e}{E_e\\,A_e}',
          tags: ['bar', 'verification', 'course'],
          caption: {
            es: 'Cada tramo aporta su propio $NL/EA$ con su signo. Es la referencia manual exacta para una barra con cargas puntuales en los nodos.',
            en: 'Each segment contributes its own $NL/EA$ with its sign. It is the exact hand reference for a bar with point loads at the nodes.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Desplazamiento total del extremo', en: 'Total end displacement' }, unit: '\\mathrm{m}' },
            { sym: 'N_e', desc: { es: 'Fuerza axial interna del tramo $e$', en: 'Internal axial force of segment $e$' }, unit: '\\mathrm{N}' },
            { sym: 'L_e,\\ E_e,\\ A_e', desc: { es: 'Longitud, módulo y área del tramo', en: 'Segment length, modulus and area' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Exacto, no aproximado', en: 'Exact, not approximate' },
          text: {
            es: 'Con cargas solo en los nodos, el campo de desplazamientos real es lineal en cada tramo, y un elemento barra lineal puede representarlo sin error. Por eso el MEF y la fórmula coinciden **exactamente**. Cuando no coinciden, hay un error tuyo, no del método.',
            en: 'With loads only at the nodes, the true displacement field is linear in each segment, and a linear bar element can represent it with no error. That is why FEM and the formula agree **exactly**. When they don’t, the mistake is yours, not the method’s.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: usar la carga total en cada tramo', en: 'Common mistake: using the total load in every segment' },
          text: {
            es: 'Es tentador calcular $\\sigma = 12\\,000/A$ o $\\sigma = 30\\,000/A$ en todos los tramos. Pero cada tramo lleva **la fuerza interna de su corte**, no la carga aplicada más cercana. Otro error típico: olvidar el signo de la carga de 30 kN, que convierte la compresión en tracción y deja el equilibrio sin cerrar. Si $R_1 + \\sum F \\neq 0$, vuelve al vector de cargas.',
            en: 'It is tempting to compute $\\sigma = 12\\,000/A$ or $\\sigma = 30\\,000/A$ in every segment. But each segment carries **the internal force at its cut**, not the nearest applied load. Another typical mistake: dropping the sign of the 30 kN load, which turns compression into tension and leaves equilibrium open. If $R_1 + \\sum F \\neq 0$, go back to the load vector.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: '¿Qué carga en el nodo 3 haría que el extremo libre **no se moviera** ($u_4 = 0$)? Plantéalo con $\\delta = \\sum NL/EA$ y compruébalo con la matriz. Después, resuelve la [barra empotrada en ambos extremos](/exercises/c4-fixed-fixed-bar): sin el MEF sería un problema hiperestático; con el MEF es igual de fácil.',
            en: 'What load at node 3 would make the free end **not move** ($u_4 = 0$)? Set it up with $\\delta = \\sum NL/EA$ and check it with the matrix. Then solve the [bar fixed at both ends](/exercises/c4-fixed-fixed-bar): without FEM it would be a statically indeterminate problem; with FEM it is just as easy.',
          },
        },
      ],
      recap: [
        {
          es: 'Ensamblar: cada elemento suma su $k$ en las filas y columnas de sus nodos; en los nodos compartidos las rigideces se suman.',
          en: 'Assemble: each element adds its $k$ into its nodes’ rows and columns; at shared nodes the stiffnesses add up.',
        },
        {
          es: 'Apoyar: con $u_1 = 0$ se aparta la fila y columna 1; el sistema restante deja de ser singular.',
          en: 'Support: with $u_1 = 0$ row and column 1 are set aside; the remaining system is no longer singular.',
        },
        {
          es: 'Recuperar: $\\sigma$ y $N$ por elemento; la reacción sale de la fila apartada.',
          en: 'Recover: $\\sigma$ and $N$ per element; the reaction comes from the row set aside.',
        },
        {
          es: 'Comprobar: equilibrio global, cortes y $\\delta = \\sum NL/EA$ deben coincidir con el MEF.',
          en: 'Check: global equilibrium, cuts and $\\delta = \\sum NL/EA$ must agree with FEM.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'distributed-load',
      title: { es: 'Carga axial distribuida y cargas nodales equivalentes', en: 'Distributed axial load and equivalent nodal loads' },
      summary: {
        es: 'Una carga repartida a lo largo de la barra se convierte en cargas nodales equivalentes. Con elementos lineales, los desplazamientos nodales salen exactos, pero el esfuerzo es un escalón por elemento que se acerca al real al refinar.',
        en: 'A load spread along the bar becomes equivalent nodal loads. With linear elements the nodal displacements come out exact, but the stress is one step per element that approaches the true one as you refine.',
      },
      minutes: 25,
      hook: {
        es: 'El MEF solo acepta fuerzas en los nodos. Entonces, ¿cómo modelas el peso propio de un cable largo o la fricción del suelo a lo largo de un pilote, que actúan en *cada* milímetro?',
        en: 'FEM only accepts forces at the nodes. So how do you model the self-weight of a long cable or the soil friction along a pile, which act on *every* millimetre?',
      },
      prerequisites: [
        {
          es: '[Barra escalonada resuelta a mano](/learn/bar-1d/stepped-bar): ensamblar, apoyar, resolver y recuperar.',
          en: '[Stepped bar solved by hand](/learn/bar-1d/stepped-bar): assemble, support, solve and recover.',
        },
        {
          es: 'Funciones de forma lineales e interpolación ([Módulo 3](/learn/discretization/overview)).',
          en: 'Linear shape functions and interpolation ([Module 3](/learn/discretization/overview)).',
        },
      ],
      objectives: [
        {
          es: 'Calculas las cargas nodales equivalentes de una carga axial uniforme.',
          en: 'You calculate the equivalent nodal loads of a uniform axial load.',
        },
        {
          es: 'Resuelves una barra con carga distribuida usando uno y dos elementos.',
          en: 'You solve a bar with a distributed load using one and two elements.',
        },
        {
          es: 'Explicas por qué los desplazamientos nodales son exactos y el esfuerzo es constante por elemento.',
          en: 'You explain why nodal displacements are exact and stress is constant per element.',
        },
        {
          es: 'Estimas cómo baja el error del esfuerzo máximo al refinar la malla.',
          en: 'You estimate how the error in the peak stress drops as you refine the mesh.',
        },
      ],
      keyTerms: ['consistent-nodal-load', 'shape-function', 'discretization-error', 'mesh-convergence', 'h-refinement'],
      exercises: ['c4-distributed-two-elements'],
      deepen: [
        { moduleId: 'formulation', lessonId: 'shape-functions' },
        { moduleId: 'meshing', lessonId: 'mesh-convergence' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'De carga repartida a cargas nodales', en: 'From spread load to nodal loads' } },
        {
          kind: 'p',
          text: {
            es: 'Una carga axial distribuida $q$ (en N/mm) actúa a lo largo del elemento. La idea intuitiva: **cada nodo recoge la parte de la carga que está más cerca de él**, ponderada con su función de forma. Para una carga uniforme la cuenta es la de una viga simplemente apoyada: mitad y mitad.',
            en: 'A distributed axial load $q$ (in N/mm) acts along the element. The intuitive idea: **each node collects the part of the load that is closest to it**, weighted by its shape function. For a uniform load the arithmetic is that of a simply supported beam: half and half.',
          },
        },
        {
          kind: 'math',
          id: 'c4-consistent-load',
          name: { es: 'Cargas nodales equivalentes de una carga axial uniforme', en: 'Equivalent nodal loads of a uniform axial load' },
          tex: '\\{f_q\\} = \\int_0^{L_e} q \\begin{Bmatrix} N_1(x) \\\\ N_2(x) \\end{Bmatrix} dx = \\frac{q\\,L_e}{2}\\begin{Bmatrix} 1 \\\\ 1 \\end{Bmatrix}',
          tags: ['bar', 'loads', 'course'],
          caption: {
            es: 'Con funciones de forma lineales, cada nodo recibe la mitad de la resultante $qL_e$. Se llaman cargas **consistentes** porque usan las mismas funciones de forma que la rigidez.',
            en: 'With linear shape functions, each node receives half of the resultant $qL_e$. They are called **consistent** loads because they use the same shape functions as the stiffness.',
          },
          vars: [
            { sym: 'q', desc: { es: 'Carga axial por unidad de longitud', en: 'Axial load per unit length' }, unit: '\\mathrm{N/m}' },
            { sym: 'L_e', desc: { es: 'Longitud del elemento', en: 'Element length' }, unit: '\\mathrm{m}' },
            { sym: 'N_1,\\ N_2', desc: { es: 'Funciones de forma lineales del elemento', en: 'Linear shape functions of the element' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Cuando varios elementos comparten un nodo, sus aportes se **suman**, igual que las rigideces. Un nodo interior recibe $qL_e/2$ de cada lado, es decir $qL_e$; los nodos extremos, solo $qL_e/2$.',
            en: 'When several elements share a node, their contributions **add up**, just like stiffnesses. An interior node receives $qL_e/2$ from each side, i.e. $qL_e$; the end nodes only $qL_e/2$.',
          },
        },

        { kind: 'h', text: { es: 'Ejemplo: barra con carga uniforme', en: 'Example: bar with a uniform load' } },
        {
          kind: 'p',
          text: {
            es: 'Barra de acero empotrada en $x = 0$, con $L = 1000$ mm, $A = 200$ mm², $E = 200\\,000$ MPa y una carga axial uniforme $q = 20$ N/mm hacia $+x$ (un valor ilustrativo; piensa en la fricción que el suelo transmite a un pilote). La solución exacta es $N(x) = q(L - x)$, con esfuerzo máximo $qL/A = 100$ MPa en el empotramiento y desplazamiento del extremo $qL^2/2EA = 0.25$ mm.',
            en: 'Steel bar fixed at $x = 0$, with $L = 1000$ mm, $A = 200$ mm², $E = 200\\,000$ MPa and a uniform axial load $q = 20$ N/mm towards $+x$ (an illustrative value; think of the friction the soil transfers to a pile). The exact solution is $N(x) = q(L - x)$, with peak stress $qL/A = 100$ MPa at the fixed end and end displacement $qL^2/2EA = 0.25$ mm.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Un elemento: cargas nodales', en: 'One element: nodal loads' },
              text: {
                es: 'La resultante es $qL = 20\\,000$ N; cada nodo recibe la mitad. $k = 200\\,000 \\times 200 / 1000 = 40\\,000$ N/mm.',
                en: 'The resultant is $qL = 20\\,000$ N; each node receives half. $k = 200\\,000 \\times 200 / 1000 = 40\\,000$ N/mm.',
              },
              tex: 'f_1 = f_2 = \\frac{20 \\times 1000}{2} = 10\\,000\\ \\mathrm{N}',
            },
            {
              title: { es: 'Un elemento: resolver y recuperar', en: 'One element: solve and recover' },
              text: {
                es: 'El desplazamiento del extremo es **exacto**. El esfuerzo, constante, es el promedio: 50 MPa, la mitad del máximo real.',
                en: 'The end displacement is **exact**. The stress, constant, is the average: 50 MPa, half the true peak.',
              },
              tex: 'u_2 = \\frac{10\\,000}{40\\,000} = 0.25\\ \\mathrm{mm}, \\qquad \\sigma = 200\\,000 \\cdot \\frac{0.25}{1000} = 50\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Un elemento: reacción', en: 'One element: reaction' },
              text: {
                es: 'Cuidado: la fila del apoyo incluye también la carga nodal equivalente que cae **sobre el apoyo**. La reacción equilibra la resultante completa.',
                en: 'Careful: the support row also includes the equivalent nodal load that falls **on the support**. The reaction balances the full resultant.',
              },
              tex: 'R_1 = k(u_1 - u_2) - f_1 = 40\\,000(0 - 0.25) - 10\\,000 = -20\\,000\\ \\mathrm{N}',
            },
            {
              title: { es: 'Dos elementos: ensamblar y cargar', en: 'Two elements: assemble and load' },
              text: {
                es: 'Ahora $L_e = 500$ mm y $k = 80\\,000$ N/mm. Cargas: 5000 N en los nodos 1 y 3, y $5000 + 5000 = 10\\,000$ N en el nodo interior 2.',
                en: 'Now $L_e = 500$ mm and $k = 80\\,000$ N/mm. Loads: 5000 N at nodes 1 and 3, and $5000 + 5000 = 10\\,000$ N at interior node 2.',
              },
              tex: '\\begin{bmatrix} 160\\,000 & -80\\,000 \\\\ -80\\,000 & 80\\,000 \\end{bmatrix}\\begin{Bmatrix} u_2 \\\\ u_3 \\end{Bmatrix} = \\begin{Bmatrix} 10\\,000 \\\\ 5000 \\end{Bmatrix}',
            },
            {
              title: { es: 'Dos elementos: resultados', en: 'Two elements: results' },
              text: {
                es: 'Los dos desplazamientos coinciden con la solución exacta $u(x) = \\frac{q}{EA}(Lx - x^2/2)$. Los esfuerzos, 75 y 25 MPa, son exactos **en el centro** de cada elemento; el error máximo, en el empotramiento, baja al 25 %.',
                en: 'Both displacements match the exact solution $u(x) = \\frac{q}{EA}(Lx - x^2/2)$. The stresses, 75 and 25 MPa, are exact **at the midpoint** of each element; the peak error, at the fixed end, drops to 25 %.',
              },
              tex: 'u_2 = 0.1875\\ \\mathrm{mm}, \\quad u_3 = 0.25\\ \\mathrm{mm}, \\quad \\sigma_1 = 75\\ \\mathrm{MPa}, \\quad \\sigma_2 = 25\\ \\mathrm{MPa}',
            },
          ],
        },
        {
          kind: 'figure',
          diagram: 'c4-distributed-load',
          caption: {
            es: 'El esfuerzo exacto es una recta; el MEF con elementos lineales lo aproxima con escalones. Al duplicar el número de elementos, el escalón del empotramiento se acerca a 100 MPa.',
            en: 'The exact stress is a straight line; FEM with linear elements approximates it with steps. Doubling the number of elements moves the step at the fixed end closer to 100 MPa.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elementos', en: 'Elements' },
            { es: '$u$ del extremo (mm)', en: 'End $u$ (mm)' },
            { es: '$\\sigma$ en el elemento del empotramiento (MPa)', en: '$\\sigma$ in the fixed-end element (MPa)' },
            { es: 'Error frente a 100 MPa', en: 'Error vs 100 MPa' },
          ],
          rows: [
            [{ es: '1', en: '1' }, { es: '0.250', en: '0.250' }, { es: '50.0', en: '50.0' }, { es: '50 %', en: '50 %' }],
            [{ es: '2', en: '2' }, { es: '0.250', en: '0.250' }, { es: '75.0', en: '75.0' }, { es: '25 %', en: '25 %' }],
            [{ es: '4', en: '4' }, { es: '0.250', en: '0.250' }, { es: '87.5', en: '87.5' }, { es: '12.5 %', en: '12.5 %' }],
            [{ es: '8', en: '8' }, { es: '0.250', en: '0.250' }, { es: '93.75', en: '93.75' }, { es: '6.25 %', en: '6.25 %' }],
          ],
          caption: {
            es: 'Valores calculados a mano (no son salida de un software). El desplazamiento nodal es exacto con cualquier malla; el error del esfuerzo máximo se reduce a la mitad cada vez que se duplica el número de elementos.',
            en: 'Values calculated by hand (not software output). The nodal displacement is exact with any mesh; the peak-stress error halves every time the number of elements doubles.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Por qué pasa esto', en: 'Why this happens' },
          text: {
            es: 'El desplazamiento real es una parábola; un elemento lineal solo puede dibujar rectas entre nodos. En barras 1D, el MEF tiene una propiedad especial: esas rectas pasan **exactamente** por los puntos nodales correctos. Pero la pendiente de una recta es constante, y el esfuerzo es la pendiente ($\\sigma = E\\,du/dx$): por eso sale un escalón por elemento. Esa propiedad de nodos exactos **no** se cumple en general en 2D y 3D, donde también los desplazamientos tienen error de discretización.',
            en: 'The true displacement is a parabola; a linear element can only draw straight lines between nodes. In 1D bars, FEM has a special property: those lines pass **exactly** through the correct nodal points. But a line’s slope is constant, and stress is the slope ($\\sigma = E\\,du/dx$): that is why you get one step per element. That exact-nodes property does **not** hold in general in 2D and 3D, where displacements also carry discretization error.',
          },
        },
        {
          kind: 'lab',
          lab: 'mesh-convergence',
          preset: { n: 2, order: 1 },
          caption: {
            es: 'Aumenta el número de elementos y observa cómo converge el resultado. Compara elementos lineales y cuadráticos: ¿cuántos elementos de cada tipo necesitas para un error menor al 5 %?',
            en: 'Increase the number of elements and watch the result converge. Compare linear and quadratic elements: how many of each do you need for an error below 5 %?',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: concentrar toda la carga en un nodo', en: 'Common mistake: lumping the whole load on one node' },
          text: {
            es: 'Poner los 20 000 N enteros en el extremo libre da un desplazamiento de 0.50 mm, **el doble** del real, y un esfuerzo de 100 MPa en toda la barra. La resultante es la correcta, pero su **posición** no: una carga repartida no equivale a una puntual en el extremo. Revisa siempre dónde actúa la resultante, no solo cuánto vale.',
            en: 'Putting the whole 20 000 N at the free end gives a displacement of 0.50 mm, **twice** the true value, and 100 MPa throughout the bar. The resultant is right, but its **position** isn’t: a spread load is not equivalent to a point load at the end. Always check where the resultant acts, not just how big it is.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Sin hacer cuentas: con 16 elementos, ¿qué esfuerzo darías en el elemento del empotramiento? Luego resuelve el [ejercicio de la barra colgante con dos elementos](/exercises/c4-distributed-two-elements).',
            en: 'Without working it out: with 16 elements, what stress would the fixed-end element show? Then solve the [two-element hanging bar exercise](/exercises/c4-distributed-two-elements).',
          },
        },
      ],
      recap: [
        {
          es: 'Una carga uniforme $q$ se reparte como $qL_e/2$ en cada nodo del elemento; en nodos compartidos los aportes se suman.',
          en: 'A uniform load $q$ is split as $qL_e/2$ to each node of the element; contributions add up at shared nodes.',
        },
        {
          es: 'En barras 1D con elementos lineales, los desplazamientos nodales son exactos.',
          en: 'In 1D bars with linear elements, nodal displacements are exact.',
        },
        {
          es: 'El esfuerzo es constante por elemento: acierta en el centro y se equivoca más en los extremos del tramo.',
          en: 'Stress is constant per element: it is right at the midpoint and most wrong at the segment ends.',
        },
        {
          es: 'Al calcular reacciones, incluye la carga nodal equivalente que cae sobre el apoyo.',
          en: 'When computing reactions, include the equivalent nodal load that falls on the support.',
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'bar-in-solidworks',
      title: { es: 'La barra en SOLIDWORKS: un caso de verificación', en: 'The bar in SOLIDWORKS: a verification case' },
      summary: {
        es: 'Modelas una barra sólida con carga axial en SOLIDWORKS Simulation y comparas su desplazamiento, su esfuerzo nominal lejos de los extremos y su reacción con el cálculo manual.',
        en: 'You model a solid bar under axial load in SOLIDWORKS Simulation and compare its displacement, its nominal stress away from the ends and its reaction with the hand calculation.',
      },
      minutes: 35,
      hook: {
        es: 'SOLIDWORKS te muestra un mapa de colores precioso con un máximo de esfuerzo. ¿Cómo sabes si ese número es correcto antes de ponerlo en un informe?',
        en: 'SOLIDWORKS shows you a beautiful colour map with a peak stress. How do you know whether that number is right before putting it in a report?',
      },
      prerequisites: [
        {
          es: 'Resolver y recuperar en el [elemento barra](/learn/bar-1d/bar-element).',
          en: 'Solving and recovering in the [bar element](/learn/bar-1d/bar-element).',
        },
        {
          es: 'Crear una pieza por extrusión en SOLIDWORKS.',
          en: 'Creating a part by extrusion in SOLIDWORKS.',
        },
      ],
      objectives: [
        {
          es: 'Calculas a mano la referencia (δ, σ nominal y reacción) antes de abrir el software.',
          en: 'You calculate the reference (δ, nominal σ and reaction) by hand before opening the software.',
        },
        {
          es: 'Configuras un estudio estático de una barra sólida con sujeción, carga, material y malla.',
          en: 'You set up a static study of a solid bar with fixture, load, material and mesh.',
        },
        {
          es: 'Identificas dónde leer el esfuerzo nominal y justificas por qué no se lee junto a la cara fija.',
          en: 'You identify where to read the nominal stress and justify why it is not read next to the fixed face.',
        },
        {
          es: 'Calculas el error relativo frente a la referencia y lo interpretas.',
          en: 'You calculate the relative error against the reference and interpret it.',
        },
      ],
      keyTerms: ['verification', 'saint-venant-principle', 'stress-singularity', 'boundary-condition', 'reaction-force', 'poissons-ratio'],
      exercises: ['c4-units-diagnosis'],
      deepen: [
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
        { moduleId: 'statics', lessonId: 'stress-singularities' },
        { moduleId: 'validation', lessonId: 'benchmarking' },
      ],
      blocks: [
        { kind: 'h', text: { es: 'Primero, la referencia a mano', en: 'First, the hand reference' } },
        {
          kind: 'p',
          text: {
            es: 'El caso: una barra de sección cuadrada de 20 × 20 mm y 200 mm de largo, fija en una cara y traccionada con $F = 20$ kN en la cara opuesta. Calcula **antes** de modelar, así no te dejas influir por lo que muestre la pantalla:',
            en: 'The case: a square 20 × 20 mm bar, 200 mm long, fixed on one face and pulled with $F = 20$ kN on the opposite face. Calculate **before** modelling, so you are not swayed by what the screen shows:',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Esfuerzo nominal', en: 'Nominal stress' },
              text: { es: '$A = 20 \\times 20 = 400$ mm².', en: '$A = 20 \\times 20 = 400$ mm².' },
              tex: '\\sigma = \\frac{F}{A} = \\frac{20\\,000}{400} = 50\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Alargamiento', en: 'Elongation' },
              text: {
                es: 'Con $E = 200\\,000$ MPa. Si el material que elijas en SOLIDWORKS tiene otro $E$, **recalcula con ese valor** (por ejemplo, con 210 000 MPa da 0.0476 mm).',
                en: 'With $E = 200\\,000$ MPa. If the material you pick in SOLIDWORKS has a different $E$, **recalculate with that value** (for example, 210 000 MPa gives 0.0476 mm).',
              },
              tex: '\\delta = \\frac{FL}{EA} = \\frac{20\\,000 \\times 200}{200\\,000 \\times 400} = 0.050\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Reacción', en: 'Reaction' },
              text: {
                es: 'Por equilibrio, la cara fija debe devolver 20 000 N en dirección axial, opuestos a la carga, y prácticamente cero en las otras dos direcciones.',
                en: 'By equilibrium, the fixed face must return 20 000 N in the axial direction, opposite to the load, and practically zero in the other two directions.',
              },
              tex: 'R_{axial} = -20\\,000\\ \\mathrm{N}',
            },
          ],
        },
        {
          kind: 'lab',
          lab: 'axial-bar',
          preset: { E: 200000, A: 400, L: 200, F: 20000 },
          caption: {
            es: 'Tu referencia: cambia $E$ al valor del material que uses en SOLIDWORKS y anota $\\delta$ y $\\sigma$.',
            en: 'Your reference: change $E$ to the value of the material you use in SOLIDWORKS and write down $\\delta$ and $\\sigma$.',
          },
        },

        { kind: 'h', text: { es: 'El modelo en SOLIDWORKS', en: 'The model in SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'SOLIDWORKS no usa elementos barra para este caso: malla la pieza con **elementos sólidos** (tetraedros). Por eso es una buena prueba: si el modelo 3D está bien planteado, en la zona central debe reproducir la teoría de barras.',
            en: 'SOLIDWORKS does not use bar elements for this case: it meshes the part with **solid elements** (tetrahedra). That is what makes it a good test: if the 3D model is set up correctly, the central zone must reproduce bar theory.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Barra sólida con SOLIDWORKS Simulation', en: 'Solid bar with SOLIDWORKS Simulation' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Modela la barra', en: 'Model the bar' },
              text: {
                es: 'Dibuja un cuadrado de 20 × 20 mm y extrúyelo 200 mm. Si dibujas en el plano Alzado, la barra queda a lo largo del eje Z: recuérdalo para leer resultados.',
                en: 'Sketch a 20 × 20 mm square and extrude it 200 mm. If you sketch on the Front plane, the bar lies along the Z axis: remember this when reading results.',
              },
              path: { es: ['Operaciones', 'Extruir saliente/base'], en: ['Features', 'Extruded Boss/Base'] },
            },
            {
              title: { es: 'Activa el complemento de simulación', en: 'Activate the simulation add-in' },
              text: {
                es: 'Marca SOLIDWORKS Simulation en la lista de complementos. Aparece la pestaña Simulation en el CommandManager.',
                en: 'Tick SOLIDWORKS Simulation in the add-ins list. The Simulation tab appears in the CommandManager.',
              },
              path: { es: ['Herramientas', 'Complementos'], en: ['Tools', 'Add-Ins'] },
            },
            {
              title: { es: 'Crea un estudio estático', en: 'Create a static study' },
              text: {
                es: 'Elige el tipo de estudio estático y dale un nombre que describa el caso, por ejemplo «barra-20kN».',
                en: 'Choose the static study type and give it a name that describes the case, for example “bar-20kN”.',
              },
              path: { es: ['Simulation', 'Nuevo estudio'], en: ['Simulation', 'New Study'] },
            },
            {
              title: { es: 'Asigna el material', en: 'Assign the material' },
              text: {
                es: 'Elige un acero de la biblioteca. **Anota el módulo elástico que muestra el cuadro de diálogo** y sus unidades: es el $E$ de tu cálculo manual. Puedes cambiar las unidades a N/mm² (MPa) para compararlo directamente.',
                en: 'Choose a steel from the library. **Write down the elastic modulus the dialog shows** and its units: that is the $E$ of your hand calculation. You can switch units to N/mm² (MPa) to compare directly.',
              },
              path: { es: ['Simulation', 'Aplicar material'], en: ['Simulation', 'Apply Material'] },
            },
            {
              title: { es: 'Fija una cara extrema', en: 'Fix one end face' },
              text: {
                es: 'Clic derecho en **Sujeciones** del árbol del estudio. Selecciona la cara de un extremo. Geometría fija bloquea las tres traslaciones de esa cara.',
                en: 'Right-click **Fixtures** in the study tree. Select one end face. Fixed Geometry blocks all three translations of that face.',
              },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
            },
            {
              title: { es: 'Aplica la fuerza en la cara opuesta', en: 'Apply the force on the opposite face' },
              text: {
                es: 'Clic derecho en **Cargas externas** del árbol del estudio. Selecciona la otra cara extrema, dirección normal, 20 000 N. Comprueba en la vista previa que las flechas **salen** de la cara (tracción); si entran, invierte la dirección.',
                en: 'Right-click **External Loads** in the study tree. Select the other end face, normal direction, 20 000 N. Check in the preview that the arrows point **out of** the face (tension); if they point in, reverse the direction.',
              },
              path: { es: ['Cargas externas', 'Fuerza'], en: ['External Loads', 'Force'] },
            },
            {
              title: { es: 'Malla y ejecuta', en: 'Mesh and run' },
              text: {
                es: 'Clic derecho en el nombre del estudio, arriba del árbol. Si no creaste una malla, el estudio la genera con el tamaño por defecto al ejecutar. Para este caso basta; en el módulo de mallado verás cómo controlar su tamaño.',
                en: 'Right-click the study name at the top of the tree. If you didn’t create a mesh, the study generates one with the default size when it runs. That is enough for this case; in the meshing module you will see how to control its size.',
              },
              path: { es: ['Ejecutar'], en: ['Run'] },
            },
            {
              title: { es: 'Lee el desplazamiento axial', en: 'Read the axial displacement' },
              text: {
                es: 'Edita la definición del gráfico de desplazamientos para mostrar la **componente axial** (UZ si la barra va en Z) en mm, y sondea la cara cargada.',
                en: 'Edit the displacement plot definition to show the **axial component** (UZ if the bar runs along Z) in mm, and probe the loaded face.',
              },
            },
            {
              title: { es: 'Lee el esfuerzo en la zona central', en: 'Read the stress in the central zone' },
              text: {
                es: 'Edita el gráfico de tensiones para mostrar el **esfuerzo normal axial** (SZ si la barra va en Z) en N/mm² y sondea varios puntos cerca de la mitad de la barra. No uses el máximo de la leyenda.',
                en: 'Edit the stress plot to show the **axial normal stress** (SZ if the bar runs along Z) in N/mm² and probe several points around mid-length. Do not use the legend’s maximum.',
              },
            },
            {
              title: { es: 'Lista la reacción', en: 'List the reaction' },
              text: {
                es: 'Con clic derecho sobre Resultados, usa la opción de listar fuerzas resultantes (en la interfaz inglesa, *List Result Force*), elige fuerza de reacción y selecciona la cara fija. Compara la componente axial con −20 000 N.',
                en: 'Right-click Results and use the option to list result forces (*List Result Force*), choose reaction force and select the fixed face. Compare the axial component with −20 000 N.',
              },
            },
          ],
        },
        {
          kind: 'sw-steps',
          title: { es: 'La misma barra con SimulationXpress', en: 'The same bar with SimulationXpress' },
          tiers: ['xpress'],
          steps: [
            {
              title: { es: 'Abre el asistente', en: 'Open the wizard' },
              text: {
                es: 'SimulationXpress se inicia desde el menú Herramientas y te guía por pestañas. Solo admite una pieza, material isotrópico y análisis estático lineal: justo lo que necesitas aquí.',
                en: 'SimulationXpress starts from the Tools menu and guides you through tabs. It only handles a single part, isotropic material and linear static analysis: exactly what you need here.',
              },
            },
            {
              title: { es: 'Sujeciones y cargas', en: 'Fixtures and loads' },
              text: {
                es: 'En la pestaña de sujeciones fija una cara extrema; en la de cargas aplica 20 000 N normales a la cara opuesta, hacia afuera.',
                en: 'On the fixtures tab fix one end face; on the loads tab apply 20 000 N normal to the opposite face, pointing outwards.',
              },
            },
            {
              title: { es: 'Material y ejecución', en: 'Material and run' },
              text: {
                es: 'Elige un acero, anota su $E$ y ejecuta.',
                en: 'Choose a steel, write down its $E$ and run.',
              },
            },
            {
              title: { es: 'Resultados', en: 'Results' },
              text: {
                es: 'SimulationXpress muestra la tensión de von Mises y el desplazamiento resultante. En tracción uniaxial, von Mises coincide con $|\\sigma|$, así que puedes compararlo con 50 MPa en la zona central; pero no te dirá si es tracción o compresión.',
                en: 'SimulationXpress shows von Mises stress and resultant displacement. In uniaxial tension von Mises equals $|\\sigma|$, so you can compare it with 50 MPa in the central zone; but it won’t tell you whether it is tension or compression.',
              },
            },
          ],
        },

        { kind: 'h', text: { es: 'Dónde leer y qué esperar', en: 'Where to read and what to expect' } },
        {
          kind: 'figure',
          diagram: 'c4-solid-bar-check',
          caption: {
            es: 'Cerca de la cara fija y de la cara cargada el campo está perturbado; a una distancia del orden del ancho de la sección, el esfuerzo es el nominal $F/A$ (principio de Saint-Venant).',
            en: 'Near the fixed face and the loaded face the field is disturbed; at a distance of the order of the section width, the stress is the nominal $F/A$ (Saint-Venant’s principle).',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Magnitud', en: 'Quantity' },
            { es: 'Referencia manual', en: 'Hand reference' },
            { es: 'Dónde leerla en el modelo', en: 'Where to read it in the model' },
            { es: 'Qué esperar', en: 'What to expect' },
          ],
          rows: [
            [
              { es: '$\\sigma$ axial', en: 'Axial $\\sigma$' },
              { es: '50 MPa', en: '50 MPa' },
              { es: 'Sondeo en la zona central', en: 'Probe in the central zone' },
              { es: 'Muy cercano a 50 MPa y casi uniforme en la sección', en: 'Very close to 50 MPa and almost uniform across the section' },
            ],
            [
              { es: '$\\delta$ axial', en: 'Axial $\\delta$' },
              { es: '0.050 mm (con $E$ = 200 000 MPa)', en: '0.050 mm (with $E$ = 200 000 MPa)' },
              { es: 'Cara cargada', en: 'Loaded face' },
              { es: 'Cercano, algo menor: la cara fija también impide la contracción lateral', en: 'Close, slightly smaller: the fixed face also prevents lateral contraction' },
            ],
            [
              { es: 'Reacción axial', en: 'Axial reaction' },
              { es: '−20 000 N', en: '−20 000 N' },
              { es: 'Fuerza de reacción en la cara fija', en: 'Reaction force on the fixed face' },
              { es: 'Igual a la carga, salvo redondeo', en: 'Equal to the load, up to round-off' },
            ],
            [
              { es: 'Esfuerzo máximo de la leyenda', en: 'Legend maximum stress' },
              { es: 'No hay referencia de barra', en: 'No bar reference' },
              { es: 'Aristas de la cara fija', en: 'Edges of the fixed face' },
              { es: 'Mayor que 50 MPa y crece al refinar: no lo reportes como resultado', en: 'Above 50 MPa and grows with refinement: don’t report it as a result' },
            ],
          ],
          caption: {
            es: 'Plan de verificación. La columna «qué esperar» describe tendencias, no valores de un solver.',
            en: 'Verification plan. The “what to expect” column describes trends, not values from a solver.',
          },
        },
        {
          kind: 'math',
          id: 'c4-relative-error',
          name: { es: 'Error relativo frente a una referencia', en: 'Relative error against a reference' },
          tex: 'e = 100 \\cdot \\frac{\\lvert q_{MEF} - q_{ref} \\rvert}{\\lvert q_{ref} \\rvert}\\ \\%',
          tags: ['verification', 'course'],
          caption: {
            es: 'Úsalo con referencias no nulas. No existe un umbral universal: define la tolerancia según el uso, la magnitud y las hipótesis compartidas por el modelo y la referencia.',
            en: 'Use it with non-zero references. There is no universal threshold: set the tolerance according to the purpose, the quantity and the assumptions the model and the reference share.',
          },
          vars: [
            { sym: 'q_{MEF}', desc: { es: 'Valor obtenido con el modelo', en: 'Value obtained with the model' }, unit: '-' },
            { sym: 'q_{ref}', desc: { es: 'Valor de referencia independiente', en: 'Independent reference value' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Que el modelo coincida con $F/A$ y $FL/EA$ es **evidencia de verificación**: comprueba que planteaste bien unidades, cargas, sujeciones y material. No es una validación experimental: ambos comparten las mismas hipótesis (material lineal, carga uniforme, apoyo ideal).',
            en: 'The model matching $F/A$ and $FL/EA$ is **verification evidence**: it checks that you set up units, loads, fixtures and material correctly. It is not experimental validation: both share the same assumptions (linear material, uniform load, ideal support).',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: reportar el máximo junto a la cara fija', en: 'Common mistake: reporting the peak next to the fixed face' },
          text: {
            es: 'La sujeción Geometría fija impide que la cara se contraiga por efecto Poisson, algo que un apoyo real no hace del todo. En las aristas de esa cara aparece un esfuerzo mayor que 50 MPa que **sigue creciendo al refinar la malla**: es una singularidad de la idealización, no una concentración física. Léelo como señal de «aquí el modelo no representa la realidad» y toma el esfuerzo nominal en la zona central.',
            en: 'The Fixed Geometry fixture stops the face from contracting through the Poisson effect, something a real support does not fully do. At the edges of that face a stress above 50 MPa appears that **keeps growing as you refine the mesh**: it is a singularity of the idealization, not a physical concentration. Read it as a sign that “the model does not represent reality here” and take the nominal stress in the central zone.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Modela en SOLIDWORKS la [barra escalonada](/learn/bar-1d/stepped-bar) de este módulo como un sólido de tres tramos. Compara el desplazamiento del extremo con 0.0523 mm y el esfuerzo en el centro de cada tramo con −36, −90 y +60 MPa. ¿Qué pasa con el esfuerzo justo en el cambio de sección?',
            en: 'Model this module’s [stepped bar](/learn/bar-1d/stepped-bar) in SOLIDWORKS as a three-segment solid. Compare the end displacement with 0.0523 mm and the stress at the centre of each segment with −36, −90 and +60 MPa. What happens to the stress right at the change of section?',
          },
        },
        { kind: 'quiz', quiz: 'c4-quiz' },
      ],
      recap: [
        {
          es: 'Calcula la referencia a mano antes de modelar, con el $E$ del material que realmente uses.',
          en: 'Calculate the hand reference before modelling, with the $E$ of the material you actually use.',
        },
        {
          es: 'Compara desplazamiento, esfuerzo nominal lejos de los extremos y reacciones; no el máximo de la leyenda.',
          en: 'Compare displacement, nominal stress away from the ends and reactions; not the legend maximum.',
        },
        {
          es: 'Un esfuerzo que crece sin límite al refinar junto a una sujeción es una singularidad del modelo.',
          en: 'A stress that grows without bound as you refine next to a fixture is a singularity of the model.',
        },
        {
          es: 'Coincidir con la fórmula es verificación bajo hipótesis compartidas, no validación experimental.',
          en: 'Matching the formula is verification under shared assumptions, not experimental validation.',
        },
      ],
    },
  ],
}
