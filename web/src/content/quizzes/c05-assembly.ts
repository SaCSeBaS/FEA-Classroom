import type { Quiz } from '../types'

/**
 * Self-assessment for course module 5 (`assembly`). Prediction, diagnosis and
 * model-choice questions with explanatory feedback on every option (report §13).
 */
export const assemblyQuiz: Quiz[] = [
  {
    id: 'c5-quiz',
    moduleId: 'assembly',
    title: { es: 'Autoevaluación: ensamblaje de matrices', en: 'Self-assessment: matrix assembly' },
    questions: [
      {
        kind: 'single',
        id: 'q1-where-terms-land',
        prompt: {
          es: 'En un modelo de resortes con un GDL por nodo, un elemento une los nodos globales 2 y 5. ¿En qué casillas de $[K]$ suma sus términos?',
          en: 'In a spring model with one DOF per node, an element joins global nodes 2 and 5. Into which cells of $[K]$ does it add its terms?',
        },
        options: [
          {
            text: { es: '(2,2), (2,5), (5,2) y (5,5).', en: '(2,2), (2,5), (5,2) and (5,5).' },
            correct: true,
            feedback: {
              es: 'Correcto. Las filas y columnas de la matriz elemental se etiquetan con sus nodos globales, 2 y 5, y cada término va a la casilla con esas etiquetas.',
              en: 'Correct. The element matrix’s rows and columns are labelled with its global nodes, 2 and 5, and each term goes to the cell with those labels.',
            },
          },
          {
            text: { es: '(1,1), (1,2), (2,1) y (2,2), porque es un elemento de dos nodos.', en: '(1,1), (1,2), (2,1) and (2,2), because it is a two-node element.' },
            feedback: {
              es: 'Esa es la numeración **local** del elemento. En la matriz global manda la conectividad: nodos 2 y 5.',
              en: 'That is the element’s **local** numbering. In the global matrix the connectivity rules: nodes 2 and 5.',
            },
          },
          {
            text: { es: 'El bloque de las filas y columnas 2 a 5.', en: 'The block of rows and columns 2 to 5.' },
            feedback: {
              es: 'El elemento no toca los nodos 3 y 4: esas casillas no reciben nada de él.',
              en: 'The element doesn’t touch nodes 3 and 4: those cells receive nothing from it.',
            },
          },
          {
            text: { es: 'Solo la diagonal: (2,2) y (5,5).', en: 'Only the diagonal: (2,2) and (5,5).' },
            feedback: {
              es: 'Faltan los términos de acoplamiento $-k$ en (2,5) y (5,2); sin ellos los nodos no estarían unidos.',
              en: 'The $-k$ coupling terms at (2,5) and (5,2) are missing; without them the nodes would not be connected.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'q2-singular-before-supports',
        prompt: {
          es: '**Predicción.** Ensamblas la matriz global de una estructura y, antes de poner apoyos, calculas su determinante. ¿Qué obtienes y por qué?',
          en: '**Prediction.** You assemble a structure’s global matrix and, before adding supports, compute its determinant. What do you get and why?',
        },
        options: [
          {
            text: {
              es: 'Cero: la estructura puede moverse como cuerpo rígido sin generar fuerzas.',
              en: 'Zero: the structure can move as a rigid body without generating forces.',
            },
            correct: true,
            feedback: {
              es: 'Exacto. Con todos los nodos desplazados lo mismo, $[K]\\{u\\} = 0$ con $\\{u\\} \\neq 0$. Los apoyos eliminan ese movimiento.',
              en: 'Exactly. With every node moved by the same amount, $[K]\\{u\\} = 0$ with $\\{u\\} \\neq 0$. Supports remove that motion.',
            },
          },
          {
            text: { es: 'Un número positivo, porque las rigideces son positivas.', en: 'A positive number, because the stiffnesses are positive.' },
            feedback: {
              es: 'La diagonal es positiva, pero las filas suman cero; eso basta para que el determinante sea nulo.',
              en: 'The diagonal is positive, but the rows sum to zero; that is enough for the determinant to vanish.',
            },
          },
          {
            text: { es: 'Depende de la numeración de nodos.', en: 'It depends on the node numbering.' },
            feedback: {
              es: 'Renumerar solo reordena filas y columnas a la vez, y eso no cambia el determinante: sigue siendo cero.',
              en: 'Renumbering only reorders rows and columns together, which leaves the determinant unchanged: it is still zero.',
            },
          },
          {
            text: { es: 'Un número negativo si hay barras a compresión.', en: 'A negative number if there are bars in compression.' },
            feedback: {
              es: 'La matriz de rigidez lineal no depende de si las barras acabarán a tracción o compresión; eso se sabe después de resolver.',
              en: 'The linear stiffness matrix does not depend on whether bars end up in tension or compression; that is known only after solving.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'q3-diagonal-term',
        prompt: {
          es: 'Al nodo 3 de un modelo llegan solo dos resortes, de 150 N/mm y 250 N/mm. ¿Cuánto vale $K_{33}$?',
          en: 'Only two springs reach node 3 of a model, of 150 N/mm and 250 N/mm. What is $K_{33}$?',
        },
        answer: 400,
        tolerance: 0.01,
        unit: '\\mathrm{N/mm}',
        explanation: {
          es: '$K_{33} = 150 + 250 = 400$ N/mm: el término diagonal es la suma de las rigideces de los elementos que llegan al nodo. Es una comprobación rápida de cualquier ensamblaje.',
          en: '$K_{33} = 150 + 250 = 400$ N/mm: the diagonal term is the sum of the stiffnesses of the elements reaching the node. It is a quick check of any assembly.',
        },
      },
      {
        kind: 'numeric',
        id: 'q4-reaction-sum',
        prompt: {
          es: 'Un sistema 1D tiene dos apoyos y recibe +300 N en un nodo y −100 N en otro (en $x$). Sin resolver nada, ¿cuánto vale la suma de las dos reacciones, con signo?',
          en: 'A 1D system has two supports and receives +300 N at one node and −100 N at another (in $x$). Without solving anything, what is the sum of both reactions, with its sign?',
        },
        answer: -200,
        tolerance: 0.01,
        unit: '\\mathrm{N}',
        explanation: {
          es: 'Balance: $\\sum R + 300 - 100 = 0 \\Rightarrow \\sum R = -200$ N. Cómo se reparten entre los dos apoyos depende de las rigideces; la suma, no.',
          en: 'Balance: $\\sum R + 300 - 100 = 0 \\Rightarrow \\sum R = -200$ N. How it splits between the two supports depends on the stiffnesses; the sum does not.',
        },
      },
      {
        kind: 'numeric',
        id: 'q5-truss-term',
        prompt: {
          es: 'Una barra de acero ($E = 200\\,000$ MPa, $A = 100$ mm², $L = 1000$ mm) forma 60° con el eje $x$. ¿Cuánto vale el término $k\\,c^2$ de su matriz global?',
          en: 'A steel bar ($E = 200\\,000$ MPa, $A = 100$ mm², $L = 1000$ mm) makes 60° with the $x$ axis. What is the $k\\,c^2$ term of its global matrix?',
        },
        answer: 5000,
        tolerance: 0.01,
        unit: '\\mathrm{N/mm}',
        explanation: {
          es: '$k = 200\\,000 \\times 100/1000 = 20\\,000$ N/mm y $c = \\cos 60° = 0.5$, así que $k\\,c^2 = 20\\,000 \\times 0.25 = 5000$ N/mm. Una barra muy inclinada aporta poca rigidez horizontal.',
          en: '$k = 200\\,000 \\times 100/1000 = 20\\,000$ N/mm and $c = \\cos 60° = 0.5$, so $k\\,c^2 = 20\\,000 \\times 0.25 = 5000$ N/mm. A steeply inclined bar adds little horizontal stiffness.',
        },
      },
      {
        kind: 'numeric',
        id: 'q6-member-force',
        prompt: {
          es: 'Una barra horizontal ($c = 1$, $s = 0$) con $EA/L = 20\\,000$ N/mm tiene un extremo fijo. El otro se desplaza $(0.05,\\ -0.30)$ mm. ¿Cuál es su fuerza axial?',
          en: 'A horizontal bar ($c = 1$, $s = 0$) with $EA/L = 20\\,000$ N/mm has one end fixed. The other moves $(0.05,\\ -0.30)$ mm. What is its axial force?',
        },
        answer: 1000,
        tolerance: 0.01,
        unit: '\\mathrm{N}',
        explanation: {
          es: '$N = 20\\,000\\,[1 \\times 0.05 + 0 \\times (-0.30)] = 1000$ N (tracción). El desplazamiento vertical es perpendicular a la barra y, en pequeños desplazamientos, no la estira.',
          en: '$N = 20\\,000\\,[1 \\times 0.05 + 0 \\times (-0.30)] = 1000$ N (tension). The vertical displacement is perpendicular to the bar and, for small displacements, does not stretch it.',
        },
      },
      {
        kind: 'single',
        id: 'q7-unbalanced',
        prompt: {
          es: '**Diagnóstico.** Tras resolver un reticulado, la suma de reacciones verticales es 9500 N, pero aplicaste 10 000 N hacia abajo. ¿Qué haces?',
          en: '**Diagnosis.** After solving a truss, the vertical reactions add up to 9500 N, but you applied 10 000 N downwards. What do you do?',
        },
        options: [
          {
            text: {
              es: 'Busco un error: una carga sobre un apoyo que no incluí en $R = K_{rf}u_f - F_r$, una carga perdida o un signo cambiado.',
              en: 'I look for a mistake: a load on a support I left out of $R = K_{rf}u_f - F_r$, a lost load or a flipped sign.',
            },
            correct: true,
            feedback: {
              es: 'Correcto. En un análisis estático lineal el balance cierra hasta el redondeo; un 5 % de diferencia es un error de planteamiento o de cálculo.',
              en: 'Correct. In a linear static analysis the balance closes to round-off; a 5 % gap is a set-up or calculation mistake.',
            },
          },
          {
            text: { es: 'Lo acepto: un 5 % es un error numérico normal del MEF.', en: 'I accept it: 5 % is normal FEM numerical error.' },
            feedback: {
              es: 'El error de discretización afecta a desplazamientos y esfuerzos, no al equilibrio global de las fuerzas nodales, que el MEF cumple exactamente.',
              en: 'Discretization error affects displacements and stresses, not the global balance of nodal forces, which FEM satisfies exactly.',
            },
          },
          {
            text: { es: 'Refino la malla hasta que la diferencia baje.', en: 'I refine the mesh until the gap drops.' },
            feedback: {
              es: 'En un reticulado cada barra ya es exacta; y aunque no lo fuera, refinar no arregla un desequilibrio global.',
              en: 'In a truss each bar is already exact; and even if it weren’t, refining doesn’t fix a global imbalance.',
            },
          },
          {
            text: { es: 'Aumento el área de las barras.', en: 'I increase the bars’ area.' },
            feedback: {
              es: 'Las reacciones de un reticulado isostático no dependen del área. Cambiar datos no corrige un error de planteamiento.',
              en: 'The reactions of a determinate truss don’t depend on area. Changing data doesn’t fix a set-up mistake.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'q8-mechanism',
        prompt: {
          es: '**Diagnóstico.** Tu marco cuadrado de cuatro barras articuladas, con articulaciones en los dos nudos inferiores, no resuelve: el programa avisa de un modelo inestable. ¿Cuál es la corrección adecuada?',
          en: '**Diagnosis.** Your square frame of four pinned bars, with pins at both bottom joints, won’t solve: the program warns of an unstable model. What is the right fix?',
        },
        options: [
          {
            text: { es: 'Añadir una diagonal, como en la estructura real, para que el marco no pueda ladearse.', en: 'Add a diagonal, as in the real structure, so the frame cannot rack.' },
            correct: true,
            feedback: {
              es: 'Correcto. El marco sin diagonal es un mecanismo: se deforma como paralelogramo sin estirar barras. La diagonal forma triángulos y lo vuelve rígido.',
              en: 'Correct. The frame without a diagonal is a mechanism: it racks into a parallelogram without stretching bars. The diagonal forms triangles and makes it rigid.',
            },
          },
          {
            text: { es: 'Empotrar también los dos nudos superiores.', en: 'Also fix the two top joints.' },
            feedback: {
              es: 'Resolvería, pero inventando apoyos que no existen: es una sobrerrestricción que cambia reacciones y fuerzas.',
              en: 'It would solve, but by inventing supports that don’t exist: an over-constraint that changes reactions and forces.',
            },
          },
          {
            text: { es: 'Refinar la malla.', en: 'Refine the mesh.' },
            feedback: {
              es: 'Un mecanismo es un problema de apoyos o de topología, no de discretización.',
              en: 'A mechanism is a support or topology problem, not a discretization one.',
            },
          },
          {
            text: { es: 'Activar los resortes blandos de estabilización y reportar lo que salga.', en: 'Turn on the stabilising soft springs and report whatever comes out.' },
            feedback: {
              es: 'Esas opciones existen para casos justificados; aquí solo esconderían que el modelo no representa la estructura.',
              en: 'Those options exist for justified cases; here they would only hide that the model doesn’t represent the structure.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'q9-compatibility',
        prompt: {
          es: '¿Qué significa **compatibilidad** en un sistema ensamblado de barras?',
          en: 'What does **compatibility** mean in an assembled bar system?',
        },
        options: [
          {
            text: {
              es: 'Que los elementos unidos en un nodo comparten su desplazamiento, y el alargamiento de cada barra sale de los desplazamientos de sus extremos.',
              en: 'That elements joined at a node share its displacement, and each bar’s elongation follows from its end displacements.',
            },
            correct: true,
            feedback: {
              es: 'Correcto. El ensamblaje la impone automáticamente; comprobarla a mano (alargamiento = $NL/EA$) detecta errores en $c$, $s$ o la conectividad.',
              en: 'Correct. Assembly enforces it automatically; checking it by hand (elongation = $NL/EA$) catches mistakes in $c$, $s$ or connectivity.',
            },
          },
          {
            text: { es: 'Que las reacciones equilibran las cargas aplicadas.', en: 'That the reactions balance the applied loads.' },
            feedback: {
              es: 'Eso es el **balance de cargas** (equilibrio). Es la otra mitad del criterio, pero no es compatibilidad.',
              en: 'That is the **load balance** (equilibrium). It is the other half of the criterion, but it is not compatibility.',
            },
          },
          {
            text: { es: 'Que todas las barras tienen el mismo material.', en: 'That all bars have the same material.' },
            feedback: {
              es: 'Se pueden ensamblar materiales distintos sin problema, como en la barra escalonada de acero y aluminio.',
              en: 'Different materials assemble without any problem, as in the steel-and-aluminium stepped bar.',
            },
          },
          {
            text: { es: 'Que las unidades de todos los datos son coherentes.', en: 'That the units of all data are consistent.' },
            feedback: {
              es: 'Las unidades coherentes son imprescindibles, pero «compatibilidad» se refiere a la continuidad de los desplazamientos.',
              en: 'Consistent units are essential, but “compatibility” refers to the continuity of displacements.',
            },
          },
        ],
      },
    ],
  },
]
