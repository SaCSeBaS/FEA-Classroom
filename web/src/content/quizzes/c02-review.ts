import type { Quiz } from '../types'

/**
 * Self-assessment for course module 2 (`review`). Prediction, diagnosis and
 * model-choice questions with explanatory feedback on every option (report §13).
 */
export const reviewQuiz: Quiz[] = [
  {
    id: 'c2-quiz',
    moduleId: 'review',
    title: { es: 'Autoevaluación · Módulo 2', en: 'Self-assessment · Module 2' },
    questions: [
      {
        kind: 'numeric',
        id: 'gpa-to-mpa',
        prompt: {
          es: 'La ficha de un aluminio indica $E = 69$ GPa. ¿Qué número escribes en un campo en MPa?',
          en: 'An aluminium datasheet gives $E = 69$ GPa. What number do you type into a field in MPa?',
        },
        answer: 69000,
        tolerance: 0.005,
        unit: '\\mathrm{MPa}',
        explanation: {
          es: '$1\\ \\mathrm{GPa} = 1000\\ \\mathrm{MPa}$, así que 69 GPa = 69 000 MPa. Escribir 69 haría la pieza mil veces más flexible.',
          en: '$1\\ \\mathrm{GPa} = 1000\\ \\mathrm{MPa}$, so 69 GPa = 69 000 MPa. Typing 69 would make the part a thousand times more flexible.',
        },
      },
      {
        kind: 'single',
        id: 'unit-diagnosis',
        prompt: {
          es: 'Diagnóstico: una barra de acero da un alargamiento 1000 veces mayor que tu cálculo a mano, pero la tensión coincide. ¿Qué es lo más probable?',
          en: 'Diagnosis: a steel bar gives an elongation 1000 times larger than your hand calculation, but the stress matches. What is most likely?',
        },
        options: [
          {
            text: { es: 'La carga se aplicó en kN en lugar de N.', en: 'The load was applied in kN instead of N.' },
            feedback: {
              es: 'Si la carga estuviera mal, la tensión también estaría 1000 veces mal. Aquí la tensión coincide.',
              en: 'If the load were wrong, the stress would also be off by 1000. Here the stress matches.',
            },
          },
          {
            text: { es: 'El módulo de Young se escribió en GPa en un campo en MPa.', en: 'Young’s modulus was typed in GPa into an MPa field.' },
            correct: true,
            feedback: {
              es: 'Correcto. En una barra isostática la tensión solo depende del equilibrio ($F/A$); $E$ solo afecta a los desplazamientos. Un factor 1000 en $\\delta$ con $\\sigma$ correcta apunta a $E$.',
              en: 'Correct. In a statically determinate bar, stress depends only on equilibrium ($F/A$); $E$ only affects displacements. A factor of 1000 in $\\delta$ with the right $\\sigma$ points to $E$.',
            },
          },
          {
            text: { es: 'La malla es demasiado gruesa.', en: 'The mesh is too coarse.' },
            feedback: {
              es: 'Una barra a tracción se resuelve casi exactamente con muy pocos elementos. La malla no produce errores de 1000 veces.',
              en: 'A bar in tension is solved almost exactly with very few elements. The mesh doesn’t cause errors of a factor of 1000.',
            },
          },
          {
            text: { es: 'El material plastificó.', en: 'The material yielded.' },
            feedback: {
              es: 'Un estudio estático lineal no modela plasticidad: seguiría usando $E$. Además, la tensión coincide con un valor elástico.',
              en: 'A linear static study doesn’t model plasticity: it would still use $E$. Besides, the stress matches an elastic value.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'rod-stress',
        prompt: {
          es: 'Una barra de acero de 12 mm de diámetro soporta 15 kN de tracción. ¿Cuál es la tensión normal?',
          en: 'A 12 mm diameter steel rod carries 15 kN in tension. What is the normal stress?',
        },
        answer: 132.63,
        tolerance: 0.02,
        unit: '\\mathrm{MPa}',
        explanation: {
          es: '$A = \\pi \\cdot 12^2/4 = 113.1$ mm²; $\\sigma = 15\\,000/113.1 = 132.6$ MPa. Si usaste el radio como si fuera el diámetro, obtuviste un valor cuatro veces menor.',
          en: '$A = \\pi \\cdot 12^2/4 = 113.1$ mm²; $\\sigma = 15\\,000/113.1 = 132.6$ MPa. If you used the radius as if it were the diameter, you got a value four times smaller.',
        },
      },
      {
        kind: 'numeric',
        id: 'cantilever-double',
        prompt: {
          es: 'El voladizo de referencia (200 mm, 20 × 10 mm, acero) se carga con 200 N en lugar de 100 N. ¿Cuál es la flecha en la punta?',
          en: 'The reference cantilever (200 mm, 20 × 10 mm, steel) is loaded with 200 N instead of 100 N. What is the tip deflection?',
        },
        answer: 1.6,
        tolerance: 0.02,
        unit: '\\mathrm{mm}',
        explanation: {
          es: 'En el régimen lineal la flecha es proporcional a la carga: $2 \\times 0.800 = 1.6$ mm. Es una comprobación rápida que puedes hacer en cualquier simulación lineal.',
          en: 'In the linear regime deflection is proportional to load: $2 \\times 0.800 = 1.6$ mm. It is a quick check you can run on any linear simulation.',
        },
      },
      {
        kind: 'single',
        id: 'predict-depth',
        prompt: {
          es: 'Predicción: en ese voladizo duplicas la altura $h$ de la sección (de 10 a 20 mm), sin cambiar nada más. ¿Qué pasa con la flecha?',
          en: 'Prediction: in that cantilever you double the section depth $h$ (from 10 to 20 mm), changing nothing else. What happens to the deflection?',
        },
        options: [
          {
            text: { es: 'Se reduce a la mitad.', en: 'It halves.' },
            feedback: {
              es: 'Eso pasaría si duplicaras el ancho $b$: $I$ es lineal en $b$, pero cúbica en $h$.',
              en: 'That would happen if you doubled the width $b$: $I$ is linear in $b$, but cubic in $h$.',
            },
          },
          {
            text: { es: 'Se divide entre 4.', en: 'It divides by 4.' },
            feedback: {
              es: 'Sería así si $I$ dependiera de $h^2$. Revisa $I = bh^3/12$.',
              en: 'That would be the case if $I$ depended on $h^2$. Check $I = bh^3/12$.',
            },
          },
          {
            text: { es: 'Se divide entre 8.', en: 'It divides by 8.' },
            correct: true,
            feedback: {
              es: 'Correcto: $I \\propto h^3$, así que $I$ se multiplica por 8 y $\\delta$ se divide entre 8 (0.100 mm). Por eso las vigas se colocan “de canto”.',
              en: 'Correct: $I \\propto h^3$, so $I$ is multiplied by 8 and $\\delta$ divides by 8 (0.100 mm). That is why beams are placed on edge.',
            },
          },
          {
            text: { es: 'No cambia, porque la carga es la misma.', en: 'It doesn’t change, because the load is the same.' },
            feedback: {
              es: 'La geometría de la sección cambia la rigidez a flexión $EI$, y con ella la flecha.',
              en: 'The section geometry changes the bending stiffness $EI$, and with it the deflection.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'singular-peak',
        prompt: {
          es: 'En la simulación del voladizo, la tensión máxima en el borde del empotramiento sale 95 MPa y sube a 130 MPa al refinar. La teoría da 60 MPa. ¿Qué concluyes?',
          en: 'In the cantilever simulation, the maximum stress at the fixed edge comes out at 95 MPa and rises to 130 MPa on refinement. Theory gives 60 MPa. What do you conclude?',
        },
        options: [
          {
            text: { es: 'La teoría de vigas está mal; hay que usar 130 MPa.', en: 'Beam theory is wrong; 130 MPa should be used.' },
            feedback: {
              es: 'Un valor que crece sin límite al refinar no converge: no es una tensión física que puedas usar.',
              en: 'A value that grows without limit on refinement doesn’t converge: it isn’t a physical stress you can use.',
            },
          },
          {
            text: { es: 'Es una singularidad del empotramiento ideal; comparas en una sección alejada, como 30 MPa a media longitud.', en: 'It is a singularity of the ideal fixed end; you compare at a section away from it, like 30 MPa at mid-length.' },
            correct: true,
            feedback: {
              es: 'Correcto. El borde de una cara totalmente fija es un punto singular del modelo. La comparación válida con la teoría se hace donde el resultado converge.',
              en: 'Correct. The edge of a fully fixed face is a singular point of the model. The valid comparison with theory is made where the result converges.',
            },
          },
          {
            text: { es: 'Hay que refinar más hasta que se estabilice.', en: 'Keep refining until it settles.' },
            feedback: {
              es: 'En una singularidad no se estabiliza nunca: cuanto más fina la malla, mayor el pico.',
              en: 'At a singularity it never settles: the finer the mesh, the higher the peak.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'singular-matrix',
        prompt: {
          es: 'La matriz $\\begin{bmatrix} k & -k \\\\ -k & k \\end{bmatrix}$ tiene determinante cero. ¿Qué significa físicamente?',
          en: 'The matrix $\\begin{bmatrix} k & -k \\\\ -k & k \\end{bmatrix}$ has zero determinant. What does it mean physically?',
        },
        options: [
          {
            text: { es: 'El resorte es infinitamente rígido.', en: 'The spring is infinitely stiff.' },
            feedback: {
              es: 'No: $k$ es finito. El problema no está en la rigidez del resorte, sino en que nada lo sujeta.',
              en: 'No: $k$ is finite. The problem isn’t the spring’s stiffness but that nothing holds it.',
            },
          },
          {
            text: { es: 'El resorte puede trasladarse entero sin deformarse: falta un apoyo.', en: 'The spring can translate as a whole without deforming: a support is missing.' },
            correct: true,
            feedback: {
              es: 'Correcto. Es un movimiento de cuerpo rígido. Fijar un nodo elimina la singularidad.',
              en: 'Correct. It is a rigid-body motion. Fixing one node removes the singularity.',
            },
          },
          {
            text: { es: 'Las fuerzas aplicadas son demasiado grandes.', en: 'The applied forces are too large.' },
            feedback: {
              es: 'La singularidad es de la matriz, no depende de las fuerzas: con cualquier carga, el sistema no tiene solución única.',
              en: 'The singularity belongs to the matrix and doesn’t depend on the forces: with any load, the system has no unique solution.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'solve-2x2',
        prompt: {
          es: 'Resuelve $4u_1 - 2u_2 = 2$ y $-2u_1 + 3u_2 = 3$. ¿Cuánto vale $u_2$?',
          en: 'Solve $4u_1 - 2u_2 = 2$ and $-2u_1 + 3u_2 = 3$. What is $u_2$?',
        },
        answer: 2,
        tolerance: 0.01,
        explanation: {
          es: 'De la primera, $u_1 = (2 + 2u_2)/4$. Sustituyendo: $-(1 + u_2) + 3u_2 = 3 \\Rightarrow u_2 = 2$, y $u_1 = 1.5$. Verifica: $4(1.5) - 2(2) = 2$ ✓.',
          en: 'From the first, $u_1 = (2 + 2u_2)/4$. Substituting: $-(1 + u_2) + 3u_2 = 3 \\Rightarrow u_2 = 2$, and $u_1 = 1.5$. Check: $4(1.5) - 2(2) = 2$ ✓.',
        },
      },
      {
        kind: 'single',
        id: 'tension-word',
        prompt: {
          es: 'En la interfaz en español de SOLIDWORKS ves un trazado llamado “tensión de von Mises”. ¿Qué magnitud es?',
          en: 'In the Spanish SOLIDWORKS interface you see a plot called “tensión de von Mises”. Which quantity is it?',
        },
        options: [
          {
            text: { es: 'Un esfuerzo (stress) equivalente, en unidades de presión.', en: 'An equivalent stress, in units of pressure.' },
            correct: true,
            feedback: {
              es: 'Correcto. En SOLIDWORKS en español, “tensión” es lo que en tus libros llamas “esfuerzo”: fuerza por unidad de área, en MPa.',
              en: 'Correct. In Spanish SOLIDWORKS, “tensión” is what Peruvian textbooks call “esfuerzo”: force per unit area, in MPa.',
            },
          },
          {
            text: { es: 'Solo la tracción; la compresión aparece en otro trazado.', en: 'Tension only; compression appears in another plot.' },
            feedback: {
              es: '“Tensión” aquí no significa “tracción”. Además, von Mises es siempre positiva y no distingue tracción de compresión.',
              en: '“Tensión” here doesn’t mean “pulling”. Besides, von Mises is always positive and doesn’t distinguish tension from compression.',
            },
          },
          {
            text: { es: 'Una fuerza en newtons.', en: 'A force in newtons.' },
            feedback: {
              es: 'Es una fuerza por unidad de área, no una fuerza. Las fuerzas (reacciones) se listan aparte.',
              en: 'It is a force per unit area, not a force. Forces (reactions) are listed separately.',
            },
          },
        ],
      },
    ],
  },
]
