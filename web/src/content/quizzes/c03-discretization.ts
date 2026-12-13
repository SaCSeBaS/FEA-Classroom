import type { Quiz } from '../types'

/**
 * Self-assessment for course module 3 (`discretization`). Prediction, diagnosis
 * and model-choice questions with explanatory feedback on every option (report §13).
 */
export const discretizationQuiz: Quiz[] = [
  {
    id: 'c3-quiz',
    moduleId: 'discretization',
    title: { es: 'Autoevaluación · Módulo 3', en: 'Self-assessment · Module 3' },
    questions: [
      {
        kind: 'numeric',
        id: 'solid-dofs',
        prompt: {
          es: 'Una malla sólida 3D de SOLIDWORKS tiene 2500 nodos. ¿Cuántos grados de libertad tiene en total (antes de aplicar apoyos)?',
          en: 'A SOLIDWORKS 3-D solid mesh has 2500 nodes. How many degrees of freedom does it have in total (before applying supports)?',
        },
        answer: 7500,
        tolerance: 0.001,
        explanation: {
          es: 'Cada nodo de sólido tiene 3 traslaciones: $2500 \\times 3 = 7500$. Si contaste 6 por nodo, usaste los GDL de una viga o lámina: los nodos de sólido no tienen giros.',
          en: 'Each solid node has 3 translations: $2500 \\times 3 = 7500$. If you counted 6 per node, you used the DOF of a beam or shell: solid nodes have no rotations.',
        },
      },
      {
        kind: 'single',
        id: 'truss-free',
        prompt: {
          es: 'Una armadura plana tiene 6 nodos, un apoyo articulado y uno deslizante. ¿Cuántos GDL libres tiene?',
          en: 'A plane truss has 6 nodes, a pin support and a roller. How many free DOF does it have?',
        },
        options: [
          {
            text: { es: '12', en: '12' },
            feedback: {
              es: 'Es el total ($6 \\times 2$), pero faltan restar los GDL que fijan los apoyos.',
              en: 'That is the total ($6 \\times 2$), but you still need to subtract the DOF fixed by the supports.',
            },
          },
          {
            text: { es: '9', en: '9' },
            correct: true,
            feedback: {
              es: 'Correcto: 12 en total, menos 2 del articulado y 1 del deslizante.',
              en: 'Correct: 12 in total, minus 2 for the pin and 1 for the roller.',
            },
          },
          {
            text: { es: '8', en: '8' },
            feedback: {
              es: 'Restaste 4: un deslizante solo fija la dirección perpendicular a su superficie, 1 GDL.',
              en: 'You subtracted 4: a roller only fixes the direction normal to its surface, 1 DOF.',
            },
          },
          {
            text: { es: '18', en: '18' },
            feedback: {
              es: 'Usaste 3 GDL por nodo, como en una viga plana. Una barra de armadura solo tiene traslaciones: 2 por nodo en 2D.',
              en: 'You used 3 DOF per node, as for a plane beam. A truss bar has translations only: 2 per node in 2-D.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'touching-elements',
        prompt: {
          es: 'Diagnóstico: dos elementos se ven pegados en la pantalla, pero cada uno tiene sus propios nodos en la frontera común (nodos coincidentes con números distintos). ¿Qué ocurre?',
          en: 'Diagnosis: two elements look joined on screen, but each has its own nodes on the common boundary (coincident nodes with different numbers). What happens?',
        },
        options: [
          {
            text: { es: 'Nada: si están en la misma posición, el solver los une.', en: 'Nothing: if they are at the same position, the solver joins them.' },
            feedback: {
              es: 'El solver no mira posiciones, mira números de nodo. Si no comparten nodos, no comparten desplazamientos ni fuerzas.',
              en: 'The solver doesn’t look at positions, it looks at node numbers. If they share no nodes, they share no displacements or forces.',
            },
          },
          {
            text: { es: 'No se transmite carga entre ellos; una parte puede quedar suelta y la matriz volverse singular.', en: 'No load is transferred between them; one part may be left loose and the matrix may become singular.' },
            correct: true,
            feedback: {
              es: 'Correcto. La conectividad decide la unión. Una parte sin conexión ni apoyos tiene movimiento de cuerpo rígido.',
              en: 'Correct. Connectivity decides the joint. A part with no connection and no supports has rigid-body motion.',
            },
          },
          {
            text: { es: 'Los resultados salen el doble de rígidos.', en: 'The results come out twice as stiff.' },
            feedback: {
              es: 'Al contrario: al no estar unidos, la estructura es más flexible o directamente inestable.',
              en: 'The opposite: since they aren’t joined, the structure is more flexible or outright unstable.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'interpolate',
        prompt: {
          es: 'Un elemento lineal va de $x_1 = 0$ a $x_2 = 50$ mm con $u_1 = 0.10$ mm y $u_2 = 0.20$ mm. ¿Cuánto vale $u$ en $x = 10$ mm?',
          en: 'A linear element runs from $x_1 = 0$ to $x_2 = 50$ mm with $u_1 = 0.10$ mm and $u_2 = 0.20$ mm. What is $u$ at $x = 10$ mm?',
        },
        answer: 0.12,
        tolerance: 0.01,
        unit: '\\mathrm{mm}',
        explanation: {
          es: '$\\xi = 10/50 = 0.2$; $N_1 = 0.8$, $N_2 = 0.2$; $u = 0.8(0.10) + 0.2(0.20) = 0.12$ mm. Si obtuviste 0.18, intercambiaste las funciones de forma: el punto está cerca del nodo 1, así que $N_1$ pesa más.',
          en: '$\\xi = 10/50 = 0.2$; $N_1 = 0.8$, $N_2 = 0.2$; $u = 0.8(0.10) + 0.2(0.20) = 0.12$ mm. If you got 0.18, you swapped the shape functions: the point is near node 1, so $N_1$ weighs more.',
        },
      },
      {
        kind: 'single',
        id: 'linear-strain',
        prompt: {
          es: 'En un elemento de barra lineal de dos nodos, ¿cómo varía la deformación unitaria a lo largo del elemento?',
          en: 'In a two-node linear bar element, how does strain vary along the element?',
        },
        options: [
          {
            text: { es: 'Es constante.', en: 'It is constant.' },
            correct: true,
            feedback: {
              es: 'Correcto. El desplazamiento es una recta y su derivada es constante. Por eso hacen falta varios elementos lineales para seguir una tensión que cambia.',
              en: 'Correct. Displacement is a straight line and its derivative is constant. That is why several linear elements are needed to follow a changing stress.',
            },
          },
          {
            text: { es: 'Varía linealmente.', en: 'It varies linearly.' },
            feedback: {
              es: 'Eso ocurre en un elemento cuadrático (con nodo intermedio), cuyo desplazamiento es una parábola.',
              en: 'That happens in a quadratic element (with a mid-side node), whose displacement is a parabola.',
            },
          },
          {
            text: { es: 'Es máxima en los nodos y cero en el centro.', en: 'It is maximum at the nodes and zero at the centre.' },
            feedback: {
              es: 'No hay nada en una interpolación lineal que produzca ese patrón: la pendiente de una recta es la misma en todos sus puntos.',
              en: 'Nothing in a linear interpolation produces that pattern: a straight line has the same slope everywhere.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'predict-cost',
        prompt: {
          es: 'Predicción: en una malla 3D uniforme reduces el tamaño de elemento a la mitad. ¿Aproximadamente cuántas veces aumenta el número de elementos?',
          en: 'Prediction: in a uniform 3-D mesh you halve the element size. Roughly how many times does the number of elements increase?',
        },
        options: [
          {
            text: { es: '2 veces.', en: '2 times.' },
            feedback: { es: 'Eso sería en 1D. En 3D, el tamaño se reduce en las tres direcciones.', en: 'That would be in 1-D. In 3-D, the size shrinks in all three directions.' },
          },
          {
            text: { es: '4 veces.', en: '4 times.' },
            feedback: { es: 'Eso es en 2D. Falta la tercera dirección.', en: 'That is in 2-D. The third direction is missing.' },
          },
          {
            text: { es: '8 veces.', en: '8 times.' },
            correct: true,
            feedback: {
              es: 'Correcto: $2^3 = 8$. Y el tiempo de solución crece aún más rápido que los GDL. Por eso se refina localmente.',
              en: 'Correct: $2^3 = 8$. And solution time grows even faster than the DOF. That is why we refine locally.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'corner-diagnosis',
        prompt: {
          es: 'Diagnóstico: la tensión en una esquina entrante sin radio sube de 180 a 236, 301 y 389 MPa en cuatro refinamientos, mientras el desplazamiento ya no cambia. ¿Qué haces?',
          en: 'Diagnosis: the stress at a re-entrant corner with no fillet rises from 180 to 236, 301 and 389 MPa over four refinements, while the displacement no longer changes. What do you do?',
        },
        options: [
          {
            text: { es: 'Sigo refinando hasta que la tensión se estabilice.', en: 'Keep refining until the stress settles.' },
            feedback: {
              es: 'En una singularidad no se estabiliza nunca. Gastarás tiempo de cálculo sin obtener un número utilizable.',
              en: 'At a singularity it never settles. You will spend computing time without getting a usable number.',
            },
          },
          {
            text: { es: 'Reporto 389 MPa por ser el valor más fino.', en: 'Report 389 MPa because it is the finest value.' },
            feedback: {
              es: 'Ese número depende de la malla que elegiste, no de la pieza. Con una malla más fina habrías reportado otro.',
              en: 'That number depends on the mesh you chose, not on the part. With a finer mesh you would have reported another one.',
            },
          },
          {
            text: { es: 'Reconozco una singularidad: modelo el radio real o evalúo en una ubicación justificada, y lo documento.', en: 'Recognise a singularity: model the real radius or evaluate at a justified location, and document it.' },
            correct: true,
            feedback: {
              es: 'Correcto. Un radio real da una concentración finita que sí converge; la esquina ideal no.',
              en: 'Correct. A real radius gives a finite concentration that does converge; the ideal corner doesn’t.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'draft-high',
        prompt: {
          es: 'En SOLIDWORKS cambias la malla de calidad borrador a calidad alta sin cambiar el tamaño de elemento. ¿Qué cambia?',
          en: 'In SOLIDWORKS you switch the mesh from draft to high quality without changing element size. What changes?',
        },
        options: [
          {
            text: { es: 'Los tetraedros pasan de 4 a 10 nodos: más nodos y GDL, interpolación cuadrática.', en: 'Tetrahedra go from 4 to 10 nodes: more nodes and DOF, quadratic interpolation.' },
            correct: true,
            feedback: {
              es: 'Correcto. La calidad alta añade nodos en el medio de las aristas. Representa mejor la flexión y las superficies curvas, a mayor costo.',
              en: 'Correct. High quality adds mid-side nodes on the edges. It represents bending and curved surfaces better, at a higher cost.',
            },
          },
          {
            text: { es: 'Solo cambia la apariencia del trazado.', en: 'Only the plot’s appearance changes.' },
            feedback: {
              es: 'Cambia el elemento mismo: su número de nodos y su forma de interpolar.',
              en: 'The element itself changes: its node count and how it interpolates.',
            },
          },
          {
            text: { es: 'Los elementos se vuelven más pequeños.', en: 'The elements become smaller.' },
            feedback: {
              es: 'El tamaño lo fija la densidad de malla, no la calidad. La calidad cambia el orden del elemento.',
              en: 'Size is set by the mesh density, not by the quality. Quality changes the element order.',
            },
          },
        ],
      },
    ],
  },
]
