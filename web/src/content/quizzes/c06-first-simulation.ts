import type { Quiz } from '../types'

/**
 * Self-assessment for course module 6 (`first-simulation`). Prediction, diagnosis and
 * model-choice questions with explanatory feedback on every option (report §13).
 */
export const firstSimulationQuiz: Quiz[] = [
  {
    id: 'c6-quiz',
    moduleId: 'first-simulation',
    title: { es: 'Autoevaluación: primera simulación en SOLIDWORKS', en: 'Self-check: first simulation in SOLIDWORKS' },
    questions: [
      {
        kind: 'single',
        id: 'predict-depth',
        prompt: {
          es: 'Antes de ejecutar: duplicas la altura $h$ de la sección del voladizo (de 10 a 20 mm), sin cambiar nada más. ¿Qué le pasa a la deflexión del extremo?',
          en: 'Before running: you double the section depth $h$ of the cantilever (from 10 to 20 mm), changing nothing else. What happens to the tip deflection?',
        },
        options: [
          {
            text: { es: 'Se reduce a la mitad.', en: 'It halves.' },
            feedback: {
              es: 'Eso pasaría si la rigidez fuera proporcional a $h$, como en una barra axial ($EA/L$). En flexión manda $I = bh^3/12$.',
              en: 'That would happen if stiffness were proportional to $h$, as in an axial bar ($EA/L$). In bending, $I = bh^3/12$ rules.',
            },
          },
          {
            text: { es: 'Se reduce a la cuarta parte.', en: 'It drops to a quarter.' },
            feedback: {
              es: 'Ése es el factor de la **tensión** ($Mc/I \\propto 1/h^2$), no de la deflexión.',
              en: 'That is the factor for the **stress** ($Mc/I \\propto 1/h^2$), not for the deflection.',
            },
          },
          {
            text: { es: 'Se reduce a la octava parte.', en: 'It drops to an eighth.' },
            correct: true,
            feedback: {
              es: 'Correcto: $\\delta = FL^3/(3EI)$ e $I \\propto h^3$, así que pasa de 0.800 a 0.100 mm. Predecirlo antes de resolver te da una referencia para juzgar el resultado.',
              en: 'Correct: $\\delta = FL^3/(3EI)$ and $I \\propto h^3$, so it goes from 0.800 to 0.100 mm. Predicting it before you solve gives you a reference to judge the result.',
            },
          },
          {
            text: { es: 'No cambia, porque la carga es la misma.', en: 'It does not change, because the load is the same.' },
            feedback: {
              es: 'La carga y las reacciones no cambian, pero la rigidez a flexión sí: la deflexión depende de $EI$.',
              en: 'The load and reactions do not change, but the bending stiffness does: deflection depends on $EI$.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'aluminium-deflection',
        prompt: {
          es: 'Misma práctica (L = 200 mm, sección 20 × 10 mm, F = 100 N) pero con $E = 70\\,000\\ \\mathrm{MPa}$. ¿Cuál es la deflexión del extremo según Euler-Bernoulli?',
          en: 'Same practice (L = 200 mm, 20 × 10 mm section, F = 100 N) but with $E = 70\\,000\\ \\mathrm{MPa}$. What is the Euler–Bernoulli tip deflection?',
        },
        answer: 2.2857,
        tolerance: 0.02,
        unit: '\\mathrm{mm}',
        explanation: {
          es: '$\\delta \\propto 1/E$: $0.800 \\times 200\\,000 / 70\\,000 = 2.29\\ \\mathrm{mm}$. La tensión no cambia: el voladizo es isostático.',
          en: '$\\delta \\propto 1/E$: $0.800 \\times 200\\,000 / 70\\,000 = 2.29\\ \\mathrm{mm}$. The stress does not change: the cantilever is statically determinate.',
        },
      },
      {
        kind: 'single',
        id: 'diagnose-root-peak',
        prompt: {
          es: 'El máximo de von Mises aparece en el borde del empotramiento y **sube cada vez que refinas** la malla, muy por encima de 60 MPa. La deflexión del extremo, en cambio, apenas cambia. ¿Qué haces?',
          en: 'The von Mises maximum sits on the edge of the fixed face and **rises every time you refine** the mesh, well above 60 MPa. The tip deflection, however, barely changes. What do you do?',
        },
        options: [
          {
            text: { es: 'Sigo refinando hasta que el máximo se estabilice.', en: 'Keep refining until the maximum settles.' },
            feedback: {
              es: 'No se estabilizará: en una arista donde todo el desplazamiento está impedido la tensión teórica es infinita. Refinar solo hace crecer el pico.',
              en: 'It will not settle: at an edge where all displacement is blocked the theoretical stress is infinite. Refining only makes the peak grow.',
            },
          },
          {
            text: {
              es: 'Lo reconozco como singularidad del empotramiento idealizado y comparo la tensión nominal $\\sigma_x$ en una sección alejada, por ejemplo a media luz.',
              en: 'I recognise it as a singularity of the idealised built-in end and compare the nominal $\\sigma_x$ at a section away from it, at mid-span for example.',
            },
            correct: true,
            feedback: {
              es: 'Correcto. Documenta la exclusión del máximo no convergente y compara donde la teoría de vigas es válida: a $x = 100\\ \\mathrm{mm}$ debes leer unos 30 MPa.',
              en: 'Correct. Document that you excluded the non-converging peak, and compare where beam theory is valid: at $x = 100\\ \\mathrm{mm}$ you should read about 30 MPa.',
            },
          },
          {
            text: { es: 'El acero está fluyendo: cambio a un estudio no lineal.', en: 'The steel is yielding: switch to a nonlinear study.' },
            feedback: {
              es: 'El valor no es físico, es numérico: la tensión nominal es 60 MPa, muy por debajo de la fluencia de un acero. Un estudio no lineal no arregla una idealización singular.',
              en: 'The value is numerical, not physical: the nominal stress is 60 MPa, far below a steel’s yield strength. A nonlinear study does not fix a singular idealisation.',
            },
          },
          {
            text: { es: 'Reporto el máximo de la malla más fina, por seguridad.', en: 'Report the maximum from the finest mesh, to be safe.' },
            feedback: {
              es: 'Ese número depende de la malla que elegiste, no de la pieza: no es una medida conservadora, es una medida sin significado.',
              en: 'That number depends on the mesh you chose, not on the part: it is not a conservative measure, it is a meaningless one.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'load-application',
        prompt: {
          es: 'Para representar los 100 N del extremo libre, ¿qué aplicación de carga es la más coherente con la referencia de vigas?',
          en: 'To represent the 100 N at the free end, which load application is most consistent with the beam reference?',
        },
        options: [
          {
            text: { es: 'Fuerza de 100 N en un vértice de la cara extrema.', en: 'A 100 N force on one vertex of the end face.' },
            feedback: {
              es: 'Una fuerza finita sobre un punto crea una singularidad local: la tensión allí crece sin límite al refinar.',
              en: 'A finite force on a point creates a local singularity: the stress there grows without bound as you refine.',
            },
          },
          {
            text: { es: 'Fuerza total de 100 N repartida en la cara extrema, en la dirección vertical.', en: 'A total force of 100 N spread over the end face, in the vertical direction.' },
            correct: true,
            feedback: {
              es: 'Correcto: misma resultante que en la teoría, sin singularidad en el punto de carga. Lejos de la cara, la forma exacta de aplicarla apenas importa (Saint-Venant).',
              en: 'Correct: the same resultant as the theory, with no singularity at the load. Away from the face, the exact way it is applied barely matters (Saint-Venant).',
            },
          },
          {
            text: { es: 'Fuerza de 100 N en la cara extrema con dirección normal a la cara.', en: 'A 100 N force on the end face, normal to the face.' },
            feedback: {
              es: 'La normal de la cara extrema apunta a lo largo de la viga: eso es tracción axial, no flexión. La viga se estiraría micras y no se flectaría.',
              en: 'The end face’s normal points along the beam: that is axial tension, not bending. The beam would stretch by microns and not bend.',
            },
          },
          {
            text: { es: 'Presión de 100 MPa en la cara superior.', en: 'A pressure of 100 MPa on the top face.' },
            feedback: {
              es: 'Otro caso de carga distinto (carga repartida a lo largo de la viga) y con una resultante enorme: 100 MPa × 4 000 mm² = 400 kN.',
              en: 'A different load case (load spread along the beam) with a huge resultant: 100 MPa × 4,000 mm² = 400 kN.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'diagnose-800mm',
        prompt: {
          es: 'Tu estudio da una deflexión de unos 800 mm, pero la tensión a media luz sale cerca de 30 MPa, como esperabas. ¿Cuál es la causa más probable?',
          en: 'Your study gives a deflection of about 800 mm, yet the mid-span stress comes out near 30 MPa, as expected. What is the most likely cause?',
        },
        options: [
          {
            text: { es: 'La malla es demasiado gruesa.', en: 'The mesh is too coarse.' },
            feedback: {
              es: 'Una malla gruesa da una viga algo **más rígida**, con error de unos porcentajes, no mil veces más flexible.',
              en: 'A coarse mesh gives a slightly **stiffer** beam, a few percent off, not a beam a thousand times more flexible.',
            },
          },
          {
            text: { es: 'Falta una sujeción y la viga se mueve como cuerpo rígido.', en: 'A fixture is missing and the beam moves as a rigid body.' },
            feedback: {
              es: 'Sin sujeción suficiente el solver avisa de inestabilidad o no resuelve; además las reacciones no equilibrarían la carga.',
              en: 'Without enough fixtures the solver warns about instability or fails to solve; also the reactions would not balance the load.',
            },
          },
          {
            text: { es: 'Se introdujo $E = 200$ con las unidades en MPa (se pensó en GPa).', en: '$E = 200$ was typed with units in MPa (GPa was meant).' },
            correct: true,
            feedback: {
              es: 'Correcto: la rigidez cae mil veces y $\\delta$ sube de 0.8 a 800 mm. La tensión no lo delata porque en un voladizo isostático no depende de $E$. Registra siempre $E$ con unidad y fuente.',
              en: 'Correct: stiffness drops a thousandfold and $\\delta$ rises from 0.8 to 800 mm. The stress does not reveal it because in a statically determinate cantilever it does not depend on $E$. Always record $E$ with its unit and source.',
            },
          },
          {
            text: { es: 'El coeficiente de Poisson está mal.', en: 'Poisson’s ratio is wrong.' },
            feedback: {
              es: '$\\nu$ apenas influye en la deflexión de una viga esbelta, y no puede estar fuera de 0–0.5 en un material isótropo.',
              en: '$\\nu$ hardly affects the deflection of a slender beam, and it cannot lie outside 0–0.5 for an isotropic material.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'root-moment',
        prompt: {
          es: 'Equilibrio: ¿de qué magnitud debe ser el momento de reacción en el empotramiento de la práctica (F = 100 N, L = 200 mm)?',
          en: 'Equilibrium: what magnitude must the reaction moment at the practice’s fixed end have (F = 100 N, L = 200 mm)?',
        },
        answer: 20000,
        tolerance: 0.01,
        unit: '\\mathrm{N\\cdot mm}',
        explanation: {
          es: '$M = FL = 100 \\times 200 = 20\\,000\\ \\mathrm{N\\cdot mm}$. En el modelo sólido aparece como un par de fuerzas axiales en la cara empotrada (tracción arriba, compresión abajo) cuya suma es casi cero.',
          en: '$M = FL = 100 \\times 200 = 20\\,000\\ \\mathrm{N\\cdot mm}$. In the solid model it shows up as a couple of axial forces on the fixed face (tension at the top, compression at the bottom) that sum to almost zero.',
        },
      },
      {
        kind: 'numeric',
        id: 'midspan-stress',
        prompt: {
          es: '¿Qué tensión nominal $\\sigma_x$ esperas en la fibra superior a $x = 100\\ \\mathrm{mm}$ del empotramiento?',
          en: 'What nominal $\\sigma_x$ do you expect on the top fibre at $x = 100\\ \\mathrm{mm}$ from the root?',
        },
        answer: 30,
        tolerance: 0.02,
        unit: '\\mathrm{MPa}',
        explanation: {
          es: '$M = F(L - x) = 10\\,000\\ \\mathrm{N\\cdot mm}$ y $\\sigma = Mc/I = 10\\,000 \\times 5 / 1\\,666.67 = 30\\ \\mathrm{MPa}$ (tracción).',
          en: '$M = F(L - x) = 10\\,000\\ \\mathrm{N\\cdot mm}$ and $\\sigma = Mc/I = 10\\,000 \\times 5 / 1\\,666.67 = 30\\ \\mathrm{MPa}$ (tension).',
        },
      },
      {
        kind: 'numeric',
        id: 'refinement-change',
        prompt: {
          es: 'Con datos ilustrativos: dos refinamientos sucesivos dan $\\delta = 0.792$ y $0.799\\ \\mathrm{mm}$. ¿Cuál es la variación relativa $\\Delta = 100\\,|q_k - q_{k-1}|/|q_k|$, en %?',
          en: 'With illustrative data: two successive refinements give $\\delta = 0.792$ and $0.799\\ \\mathrm{mm}$. What is the relative change $\\Delta = 100\\,|q_k - q_{k-1}|/|q_k|$, in %?',
        },
        answer: 0.876,
        tolerance: 0.05,
        unit: '\\%',
        explanation: {
          es: '$100 \\times 0.007 / 0.799 = 0.88\\ \\%$, por debajo de la tolerancia docente de 2 %: aceptas esa malla para el desplazamiento.',
          en: '$100 \\times 0.007 / 0.799 = 0.88\\ \\%$, below the 2 % teaching tolerance: you accept that mesh for the displacement.',
        },
      },
      {
        kind: 'single',
        id: 'tier-choice',
        prompt: {
          es: 'Solo tienes SimulationXpress. ¿Qué parte de esta práctica puedes hacer con él?',
          en: 'You only have SimulationXpress. Which part of this practice can you do with it?',
        },
        options: [
          {
            text: { es: 'Nada: SimulationXpress no hace análisis estáticos.', en: 'None: SimulationXpress does not run static analyses.' },
            feedback: {
              es: 'Al contrario: SimulationXpress es justamente un asistente de análisis estático lineal para un sólido.',
              en: 'On the contrary: SimulationXpress is precisely a linear static analysis wizard for one solid.',
            },
          },
          {
            text: {
              es: 'El estudio estático básico de la viga (material, sujeción, carga, resultados), sabiendo que el estudio de convergencia completo pide el complemento Simulation.',
              en: 'The basic static study of the beam (material, fixture, load, results), knowing that the full convergence study needs the Simulation add-in.',
            },
            correct: true,
            feedback: {
              es: 'Correcto: la viga es una sola pieza con un estudio estático lineal, justo lo que cubre el asistente. El control de malla y el listado de reacciones del procedimiento completo pertenecen al complemento; si no lo tienes, completa esa parte con los resultados de referencia de la lección.',
              en: 'Correct: the beam is a single part with a linear static study, exactly what the wizard covers. The mesh control and reaction listing of the full procedure belong to the add-in; if you do not have it, complete that part with the lesson’s reference results.',
            },
          },
          {
            text: { es: 'Todo, incluido un estudio de pandeo de la viga.', en: 'Everything, including a buckling study of the beam.' },
            feedback: {
              es: 'El pandeo no está en SimulationXpress ni en Simulation Standard; según la tabla de licencias del curso aparece desde Simulation Professional.',
              en: 'Buckling is in neither SimulationXpress nor Simulation Standard; according to the course’s licence table it appears from Simulation Professional.',
            },
          },
          {
            text: { es: 'Solo el análisis de flujo, porque Xpress es parte de Flow Simulation.', en: 'Only the flow analysis, because Xpress is part of Flow Simulation.' },
            feedback: {
              es: 'Flow Simulation es otra herramienta (CFD), con su propia licencia; SimulationXpress es estructural.',
              en: 'Flow Simulation is a different tool (CFD) with its own licence; SimulationXpress is structural.',
            },
          },
        ],
      },
    ],
  },
]
