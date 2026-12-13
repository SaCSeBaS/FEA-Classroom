import type { Module, VideoRef } from '../types'

/**
 * Course module 1 — Introduction to the Finite Element Method.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'PgoWwp-NSIQ',
  title: 'El método de elementos finitos explicado FÁCIL con un ejemplo',
  channel: 'Ingenieria Avanzada Ecuador',
  lang: 'es',
  summary: {
    es: 'Mientras lo ves, identifica las tres ideas que recorren todo el curso: dividir un problema continuo en **elementos**, describirlo con valores en los **nodos** y resolver un sistema $[K]\\{u\\}=\\{F\\}$. Pregúntate en qué paso entra una aproximación.',
    en: 'As you watch, pick out the three ideas that run through the whole course: splitting a continuous problem into **elements**, describing it with values at the **nodes**, and solving a system $[K]\\{u\\}=\\{F\\}$. Ask yourself at which step an approximation creeps in.',
  },
}

export const intro: Module = {
  id: 'intro',
  track: 'course',
  number: 1,
  title: { es: 'Introducción al Método de Elementos Finitos', en: 'Introduction to the Finite Element Method' },
  summary: {
    es: 'Casos de ingeniería, el proceso CAE, qué aproxima el MEF y dónde deja de ser válido. Por qué resolver no equivale a validar, y por qué comprobar es parte del trabajo desde el primer día.',
    en: 'Engineering cases, the CAE process, what FEM approximates and where it stops being valid. Why solving is not the same as validating, and why checking is part of the job from day one.',
  },
  icon: 'foundations',
  competencies: ['C1'],
  criterion: {
    es: 'Explicas por qué **resolver no equivale a validar**: dos resultados visualmente plausibles pueden ser muy distintos, y solo la verificación dice cuál merece confianza.',
    en: 'You can explain why **solving is not validating**: two visually plausible results can differ widely, and only verification tells you which one deserves trust.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Qué es el MEF, cómo funciona este curso, las cinco competencias que vas a desarrollar y por qué un mapa de colores no es todavía una respuesta.',
        en: 'What FEM is, how this course works, the five competencies you will build, and why a colour plot is not yet an answer.',
      },
      minutes: 12,
      objectives: [
        { es: 'Describes en una frase qué hace el método de elementos finitos.', en: 'You can describe in one sentence what the finite element method does.' },
        { es: 'Identificas las cinco competencias del curso y la evidencia que pide cada una.', en: 'You can identify the five course competencies and the evidence each one asks for.' },
        { es: 'Conoces el criterio de logro del módulo y cómo se trabaja cada lección.', en: 'You know the module’s achievement criterion and how each lesson is organised.' },
      ],
      hook: {
        es: 'Hoy casi cualquier pieza que diseñes pasará por una simulación antes de fabricarse. El software siempre devuelve un mapa de colores. ¿Cómo sabes si ese mapa dice la verdad?',
        en: 'Almost any part you design today will go through a simulation before it is made. The software always returns a colour plot. How do you know whether that plot is telling the truth?',
      },
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El **método de elementos finitos** (MEF; en inglés *FEM*) divide una pieza en muchos trozos simples, los **elementos**, unidos en puntos llamados **nodos**. En cada nodo calcula unos pocos números (por ejemplo, cuánto se desplaza) y con ellos reconstruye el comportamiento de toda la pieza. SOLIDWORKS Simulation, el software de este curso, hace exactamente eso.',
            en: 'The **finite element method** (FEM) splits a part into many simple pieces, the **elements**, joined at points called **nodes**. At each node it computes a few numbers (for example, how far the node moves) and uses them to rebuild the behaviour of the whole part. SOLIDWORKS Simulation, the software in this course, does exactly that.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Piensa en un caso real: una planta agroindustrial necesita un bastidor para una bomba de 250 kg. Un estudiante modela el bastidor, pulsa *Ejecutar* y obtiene un mapa de tensiones azul y verde. Se ve bien. Pero ese mapa depende de decisiones que tomó él, no el software: cómo representó los apoyos, qué material eligió, en qué unidades escribió el módulo de Young. Este curso te enseña a tomar esas decisiones y, sobre todo, a **comprobarlas**.',
            en: 'Think of a real case: an agro-industrial plant needs a frame for a 250 kg pump. A student models the frame, clicks *Run* and gets a blue-and-green stress plot. It looks fine. But that plot depends on decisions the student made, not the software: how the supports were represented, which material was chosen, which units Young’s modulus was typed in. This course teaches you to make those decisions and, above all, to **check** them.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Explicas por qué **resolver no equivale a validar**: dos resultados visualmente plausibles pueden ser muy distintos, y solo la verificación dice cuál merece confianza.',
            en: 'You can explain why **solving is not validating**: two visually plausible results can differ widely, and only verification tells you which one deserves trust.',
          },
        },
        { kind: 'h', text: { es: 'Cómo funciona este curso', en: 'How this course works' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Ocho módulos en orden.** Cada uno tiene un video elegido por el profesor y un texto completo: el video ayuda, pero toda la información necesaria está escrita.',
              en: '**Eight modules in order.** Each has a video chosen by the professor and a complete text: the video helps, but everything you need is written down.',
            },
            {
              es: '**Lecciones con la misma estructura:** pregunta motivadora, objetivos, explicación ilustrada, ejemplo resuelto a mano, aplicación en SOLIDWORKS, verificación, error frecuente, reto y síntesis.',
              en: '**Lessons with the same structure:** motivating question, objectives, illustrated explanation, hand-worked example, SOLIDWORKS application, verification, common mistake, challenge and recap.',
            },
            {
              es: '**Laboratorios interactivos** para mover un parámetro y ver qué cambia, y **ejercicios** resueltos y propuestos con pistas graduadas.',
              en: '**Interactive labs** to move a parameter and see what changes, and **exercises**, both solved and proposed with graduated hints.',
            },
            {
              es: '**Un cuestionario de autoevaluación** al final de cada módulo, con explicación en cada respuesta.',
              en: '**A self-assessment quiz** at the end of each module, with an explanation for every answer.',
            },
            {
              es: '**Un hito al final del módulo 8:** entregas una simulación sencilla con un cálculo independiente, las reacciones, la descripción de unidades, el archivo de trabajo y la discusión de tus hipótesis. Si falta la evidencia de verificación, se corrige antes de avanzar.',
              en: '**A milestone at the end of Module 8:** you hand in a simple simulation with an independent calculation, the reactions, a statement of units, the working file and a discussion of your assumptions. If the verification evidence is missing, it is fixed before you move on.',
            },
          ],
        },
        { kind: 'h', text: { es: 'Las cinco competencias', en: 'The five competencies' } },
        {
          kind: 'table',
          head: [
            { es: 'Competencia', en: 'Competency' },
            { es: 'Qué haces', en: 'What you do' },
            { es: 'Evidencia', en: 'Evidence' },
          ],
          rows: [
            [
              { es: '**C1 · Comprender**', en: '**C1 · Understand**' },
              { es: 'Explicas nodos, elementos, grados de libertad, rigidez y aproximación.', en: 'You explain nodes, elements, degrees of freedom, stiffness and approximation.' },
              { es: 'Problema manual y cuestionario conceptual', en: 'Hand problem and concept quiz' },
            ],
            [
              { es: '**C2 · Modelar**', en: '**C2 · Model**' },
              { es: 'Eliges geometría idealizada, material, elementos y condiciones de contorno.', en: 'You choose idealised geometry, material, elements and boundary conditions.' },
              { es: 'Esquema físico y ficha de hipótesis', en: 'Physical sketch and assumptions sheet' },
            ],
            [
              { es: '**C3 · Simular**', en: '**C3 · Simulate**' },
              { es: 'Construyes y resuelves un estudio en SOLIDWORKS con parámetros trazables.', en: 'You build and solve a SOLIDWORKS study with traceable parameters.' },
              { es: 'Archivo CAD/estudio y registro del solver', en: 'CAD/study file and solver log' },
            ],
            [
              { es: '**C4 · Verificar**', en: '**C4 · Verify**' },
              { es: 'Contrastas equilibrio, convergencia y una referencia independiente.', en: 'You check equilibrium, convergence and an independent reference.' },
              { es: 'Tabla de errores y gráfico de convergencia', en: 'Error table and convergence plot' },
            ],
            [
              { es: '**C5 · Decidir**', en: '**C5 · Decide**' },
              { es: 'Interpretas resultados, incertidumbre y límites; propones mejoras.', en: 'You interpret results, uncertainty and limits; you propose improvements.' },
              { es: 'Informe técnico y sustentación', en: 'Technical report and oral defence' },
            ],
          ],
          caption: {
            es: 'Este primer módulo trabaja sobre todo C1, pero desde hoy practicarás C4: las comprobaciones no se dejan para el final.',
            en: 'This first module works mainly on C1, but from today you will practise C4: checks are not left for the end.',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: '[El proceso CAE](/learn/intro/cae-process): del problema real a la decisión, con casos de la industria peruana.', en: '[The CAE process](/learn/intro/cae-process): from the real problem to the decision, with cases from Peruvian industry.' },
            { es: '[Qué aproxima el MEF](/learn/intro/approximation-limits) y en qué condiciones deja de valer.', en: '[What FEM approximates](/learn/intro/approximation-limits) and when it stops being valid.' },
            { es: '[Dos resultados plausibles que no coinciden](/learn/intro/two-plausible-results): resolver no es validar.', en: '[Two plausible results that disagree](/learn/intro/two-plausible-results): solving is not validating.' },
            { es: '[Tu lista de comprobaciones](/learn/intro/verification-checklist) y el cuestionario del módulo.', en: '[Your checklist](/learn/intro/verification-checklist) and the module quiz.' },
          ],
        },
      ],
      keyTerms: ['finite-element', 'node', 'simulation', 'verification'],
      recap: [
        { es: 'El MEF divide la pieza en elementos unidos en nodos y calcula valores en los nodos.', en: 'FEM splits the part into elements joined at nodes and computes values at the nodes.' },
        { es: 'El resultado depende de tus decisiones de modelado, no solo del software.', en: 'The result depends on your modelling decisions, not only on the software.' },
        { es: 'Las cinco competencias son comprender, modelar, simular, verificar y decidir.', en: 'The five competencies are understand, model, simulate, verify and decide.' },
      ],
      deepen: [{ moduleId: 'foundations', lessonId: 'what-is-fem' }],
    },

    // -----------------------------------------------------------------------
    {
      id: 'cae-process',
      title: { es: 'Del problema real a la decisión: el proceso CAE', en: 'From the real problem to the decision: the CAE process' },
      summary: {
        es: 'Las etapas de un análisis por computadora, qué decides en cada una, casos de la industria peruana y por qué una estimación a mano va antes que el software.',
        en: 'The stages of a computer analysis, what you decide at each one, cases from Peruvian industry, and why a hand estimate comes before the software.',
      },
      minutes: 18,
      hook: {
        es: 'Una planta agroindustrial te pide verificar el bastidor que sostiene una bomba de 250 kg. Tienes SOLIDWORKS abierto. ¿Qué haces primero: mallar o pensar?',
        en: 'An agro-industrial plant asks you to check the frame that holds a 250 kg pump. SOLIDWORKS is open. What do you do first: mesh, or think?',
      },
      objectives: [
        { es: 'Describes las etapas del proceso CAE y la decisión que tomas en cada una.', en: 'You can describe the stages of the CAE process and the decision you make at each.' },
        { es: 'Formulas la pregunta de ingeniería y la magnitud de interés antes de simular.', en: 'You can state the engineering question and the quantity of interest before simulating.' },
        { es: 'Calculas una estimación de orden de magnitud con estática básica.', en: 'You can compute an order-of-magnitude estimate with basic statics.' },
        { es: 'Ubicas en SOLIDWORKS Simulation dónde se define cada etapa.', en: 'You can locate where each stage is defined in SOLIDWORKS Simulation.' },
      ],
      prerequisites: [
        {
          es: 'Peso $W = mg$ y suma de fuerzas. Si dudas, repasa [equilibrio y unidades](/learn/review/equilibrium-units) en el Módulo 2.',
          en: 'Weight $W = mg$ and summing forces. If unsure, review [equilibrium and units](/learn/review/equilibrium-units) in Module 2.',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: '**CAE** (*Computer-Aided Engineering*, ingeniería asistida por computadora) es el uso de software para analizar un diseño antes de fabricarlo. El MEF es una de sus herramientas. Lo importante es que el software resuelve **el modelo que tú construyes**, y ese modelo nace de una cadena de decisiones.',
            en: '**CAE** (computer-aided engineering) is using software to analyse a design before it is built. FEM is one of its tools. What matters is that the software solves **the model you build**, and that model comes out of a chain of decisions.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c1-cae-process',
          caption: {
            es: 'El proceso CAE. Cada etapa tiene su propia comprobación; si alguna falla, vuelves a revisar las hipótesis, no solo la malla.',
            en: 'The CAE process. Each stage has its own check; if one fails, you go back to the assumptions, not just the mesh.',
          },
        },
        { kind: 'h', text: { es: 'Las etapas, una por una', en: 'The stages, one by one' } },
        {
          kind: 'table',
          head: [
            { es: 'Etapa', en: 'Stage' },
            { es: 'Qué decides', en: 'What you decide' },
            { es: 'Pregunta de control', en: 'Control question' },
          ],
          rows: [
            [
              { es: 'Problema real', en: 'Real problem' },
              { es: 'La pregunta de ingeniería y la magnitud de interés (una flecha, una reacción, una tensión en una sección).', en: 'The engineering question and the quantity of interest (a deflection, a reaction, a stress at a section).' },
              { es: '¿Qué número necesito y para qué decisión?', en: 'Which number do I need, and for which decision?' },
            ],
            [
              { es: 'Modelo físico', en: 'Physical model' },
              { es: 'Qué simplificas: geometría, material, apoyos, cargas.', en: 'What you simplify: geometry, material, supports, loads.' },
              { es: '¿Mis hipótesis representan el uso real?', en: 'Do my assumptions represent the real use?' },
            ],
            [
              { es: 'Modelo MEF', en: 'FE model' },
              { es: 'Tipo de estudio, malla, sujeciones y cargas en el software.', en: 'Study type, mesh, fixtures and loads in the software.' },
              { es: '¿Las unidades y los valores son los que quería?', en: 'Are the units and values what I intended?' },
            ],
            [
              { es: 'Solución', en: 'Solution' },
              { es: 'Casi nada: el solver resuelve $[K]\\{u\\}=\\{F\\}$.', en: 'Almost nothing: the solver solves $[K]\\{u\\}=\\{F\\}$.' },
              { es: '¿Terminó sin advertencias? ¿Converge al refinar?', en: 'Did it finish without warnings? Does it converge on refinement?' },
            ],
            [
              { es: 'Resultados', en: 'Results' },
              { es: 'Qué lees y dónde lo lees.', en: 'What you read and where you read it.' },
              { es: '¿Hay equilibrio? ¿Coincide con mi estimación a mano?', en: 'Is there equilibrium? Does it match my hand estimate?' },
            ],
            [
              { es: 'Decisión', en: 'Decision' },
              { es: 'Aprobar, modificar o ensayar el diseño.', en: 'Approve, modify or test the design.' },
              { es: '¿El modelo representa la realidad para este uso?', en: 'Does the model represent reality for this use?' },
            ],
          ],
        },
        { kind: 'h', text: { es: 'Casos de ingeniería en el Perú', en: 'Engineering cases in Peru' } },
        {
          kind: 'table',
          head: [
            { es: 'Sector · caso', en: 'Sector · case' },
            { es: 'Pregunta de ingeniería', en: 'Engineering question' },
            { es: 'Comprobación típica', en: 'Typical check' },
          ],
          rows: [
            [
              { es: 'Minería · diente o soporte de excavación', en: 'Mining · excavation tooth or bracket' },
              { es: '¿Dónde se concentra la carga y qué idealización es válida?', en: 'Where does the load concentrate, and which idealisation is valid?' },
              { es: 'Equilibrio; sensibilidad a la carga y al radio de entalla', en: 'Equilibrium; sensitivity to load and notch radius' },
            ],
            [
              { es: 'Metalmecánica · bastidor', en: 'Metalworking · frame' },
              { es: '¿Qué perfiles reducen desplazamiento y masa?', en: 'Which sections reduce displacement and mass?' },
              { es: 'Modelo de viga frente a sólido; reacciones', en: 'Beam model versus solid; reactions' },
            ],
            [
              { es: 'Agroindustria · soporte de equipo', en: 'Agro-industry · equipment support' },
              { es: '¿Cómo influye el apoyo real en la rigidez?', en: 'How does the real support affect stiffness?' },
              { es: 'Comparar restricciones; carga distribuida', en: 'Compare restraints; distributed load' },
            ],
            [
              { es: 'Mecánica · eje', en: 'Mechanical · shaft' },
              { es: '¿Cómo se combinan flexión y torsión?', en: 'How do bending and torsion combine?' },
              { es: 'Tensiones nominales; criterio de falla adecuado', en: 'Nominal stresses; suitable failure criterion' },
            ],
            [
              { es: 'Construcción · unión o viga', en: 'Construction · joint or beam' },
              { es: '¿Cómo se transfiere la carga en los apoyos?', en: 'How is load transferred at the supports?' },
              { es: 'Teoría estructural, equilibrio y refinamiento', en: 'Structural theory, equilibrium and refinement' },
            ],
          ],
          caption: {
            es: 'Casos docentes basados en el informe de mejora del curso. Sirven para aprender a formular preguntas y comprobaciones; no son diseños certificados para servicio.',
            en: 'Teaching cases based on the course improvement report. They are for learning to frame questions and checks; they are not designs certified for service.',
          },
        },
        { kind: 'h', text: { es: 'Ejemplo: estimar antes de simular', en: 'Example: estimate before you simulate' } },
        {
          kind: 'p',
          text: {
            es: 'Volvamos al bastidor de la bomba. Datos ilustrativos: masa de la bomba $m = 250$ kg, cuatro patas de tubo cuadrado de 30 × 30 × 2 mm, carga repartida por igual. Antes de abrir el software, calcula qué orden de magnitud esperas.',
            en: 'Back to the pump frame. Illustrative data: pump mass $m = 250$ kg, four legs made of 30 × 30 × 2 mm square tube, load shared equally. Before opening the software, work out what order of magnitude you expect.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Peso de la bomba', en: 'Weight of the pump' },
              text: { es: 'La carga es el peso. Trabaja en newtons desde el inicio.', en: 'The load is the weight. Work in newtons from the start.' },
              tex: 'W = m\\,g = 250 \\times 9.81 = 2452.5\\ \\mathrm{N}',
            },
            {
              title: { es: 'Reparto entre las patas', en: 'Share per leg' },
              text: {
                es: 'Si la bomba está centrada y las patas son iguales, cada una lleva un cuarto. Es una hipótesis: escríbela.',
                en: 'If the pump is centred and the legs are equal, each carries a quarter. That is an assumption: write it down.',
              },
              tex: 'F_{\\text{pata}} = \\frac{W}{4} = \\frac{2452.5}{4} \\approx 613\\ \\mathrm{N}',
            },
            {
              title: { es: 'Área del tubo', en: 'Tube area' },
              text: { es: 'Sección cuadrada hueca: área exterior menos área interior.', en: 'Hollow square section: outer area minus inner area.' },
              tex: 'A = 30^2 - 26^2 = 900 - 676 = 224\\ \\mathrm{mm^2}',
            },
            {
              title: { es: 'Tensión de compresión en una pata', en: 'Compressive stress in one leg' },
              text: { es: 'Con N y mm, la tensión sale directamente en MPa ($1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$).', en: 'With N and mm, stress comes out directly in MPa ($1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$).' },
              tex: '\\sigma = \\frac{F_{\\text{pata}}}{A} = \\frac{613}{224} \\approx 2.7\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Interpretar antes de simular', en: 'Interpret before you simulate' },
              text: {
                es: '2.7 MPa frente a unos 250 MPa de límite elástico de un acero estructural común: la compresión pura de las patas no es el problema. Esta estimación te dice **qué** conviene simular (las soldaduras, la placa base, la vibración del motor) y **qué** debe darte el software: la suma de reacciones verticales tiene que ser 2452.5 N.',
                en: '2.7 MPa against roughly 250 MPa yield strength for a common structural steel: plain compression of the legs is not the problem. This estimate tells you **what** is worth simulating (the welds, the base plate, motor vibration) and **what** the software must return: the vertical reactions must add up to 2452.5 N.',
              },
            },
          ],
        },
        {
          kind: 'sw-steps',
          title: { es: 'Dónde vive cada etapa en SOLIDWORKS', en: 'Where each stage lives in SOLIDWORKS' },
          steps: [
            {
              title: { es: 'Crea un estudio', en: 'Create a study' },
              text: {
                es: 'En la pestaña Simulation del CommandManager. El tipo de estudio (estático, en este curso) fija qué física se resuelve.',
                en: 'From the Simulation tab of the CommandManager. The study type (static, in this course) sets which physics is solved.',
              },
              path: { es: ['Simulation', 'Nuevo estudio'], en: ['Simulation', 'New Study'] },
              tiers: ['standard', 'professional', 'premium'],
              note: {
                es: 'En SimulationXpress no hay que crear el estudio: el asistente te lleva por pestañas (sujeciones, cargas, material, ejecutar, resultados).',
                en: 'In SimulationXpress you don’t create the study: the wizard walks you through tabs (fixtures, loads, material, run, results).',
              },
            },
            {
              title: { es: 'Asigna el material', en: 'Assign the material' },
              text: {
                es: 'Clic derecho sobre la pieza en el árbol del estudio. Revisa el módulo elástico y sus unidades antes de aceptar.',
                en: 'Right-click the part in the study tree. Check the elastic modulus and its units before accepting.',
              },
              path: { es: ['Aplicar/Editar material'], en: ['Apply/Edit Material'] },
            },
            {
              title: { es: 'Define las sujeciones', en: 'Define the fixtures' },
              text: {
                es: 'Clic derecho sobre la carpeta de sujeciones. Aquí es donde más se equivoca un modelo: piensa en cómo está apoyada la pieza real.',
                en: 'Right-click the Fixtures folder. This is where models most often go wrong: think about how the real part is supported.',
              },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
            },
            {
              title: { es: 'Aplica las cargas', en: 'Apply the loads' },
              text: {
                es: 'Desde la carpeta de cargas externas eliges el tipo (fuerza, presión, gravedad). Comprueba la dirección y si el valor es total o por entidad.',
                en: 'From the External Loads folder you pick the type (force, pressure, gravity). Check the direction and whether the value is total or per entity.',
              },
            },
            {
              title: { es: 'Malla y ejecuta', en: 'Mesh and run' },
              text: {
                es: 'Crear la malla por separado te deja ver cuántos nodos y elementos tiene antes de resolver.',
                en: 'Creating the mesh separately lets you see how many nodes and elements it has before solving.',
              },
              path: { es: ['Ejecutar', 'Crear malla'], en: ['Run', 'Create Mesh'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Comprueba las reacciones', en: 'Check the reactions' },
              text: {
                es: 'Clic derecho en Resultados. En el PropertyManager, en Opciones, elige Fuerza de reacción. La suma vertical debe igualar tu estimación a mano.',
                en: 'Right-click Results. In the PropertyManager, under Options, choose Reaction force. The vertical sum must match your hand estimate.',
              },
              path: { es: ['Resultados', 'Enumerar fuerza resultante'], en: ['Results', 'List Result Force'] },
              tiers: ['standard', 'professional', 'premium'],
            },
          ],
        },
        { kind: 'h', text: { es: 'Verificación: lo primero que miras', en: 'Verification: the first things you look at' } },
        {
          kind: 'list',
          items: [
            { es: '**Equilibrio:** la suma de reacciones es igual a la carga aplicada (aquí, 2452.5 N hacia arriba).', en: '**Equilibrium:** the reactions add up to the applied load (here, 2452.5 N upward).' },
            { es: '**Deformada:** la pieza se mueve en la dirección que esperas, y la escala de la animación no te engaña.', en: '**Deformed shape:** the part moves in the direction you expect, and the animation scale isn’t fooling you.' },
            { es: '**Orden de magnitud:** las tensiones lejos de esquinas y uniones se parecen a tu estimación de 2.7 MPa.', en: '**Order of magnitude:** stresses away from corners and joints resemble your 2.7 MPa estimate.' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: abrir el software sin una pregunta', en: 'Common mistake: opening the software without a question' },
          text: {
            es: 'Si no sabes qué número buscas ni cuánto debería valer aproximadamente, cualquier mapa de colores te parecerá razonable. Escribe la pregunta, la magnitud de interés y una estimación a mano **antes** de crear el estudio.',
            en: 'If you don’t know which number you are after or roughly what it should be, any colour plot will look reasonable. Write down the question, the quantity of interest and a hand estimate **before** you create the study.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Elige un caso de la tabla de industria. Escribe en cinco líneas: la pregunta, la magnitud de interés, tus hipótesis, una estimación a mano y la comprobación que harías. Luego intenta el [ejercicio del diente de excavación](/exercises/c1-mining-tooth-plan).',
            en: 'Pick a case from the industry table. Write five lines: the question, the quantity of interest, your assumptions, a hand estimate and the check you would run. Then try the [excavation tooth exercise](/exercises/c1-mining-tooth-plan).',
          },
        },
      ],
      keyTerms: ['cae', 'pre-processing', 'solver', 'post-processing', 'boundary-condition'],
      exercises: ['c1-pump-frame-estimate', 'c1-mining-tooth-plan'],
      recap: [
        { es: 'El proceso CAE va del problema real a una decisión, pasando por el modelo físico, el modelo MEF, la solución y los resultados.', en: 'The CAE process runs from the real problem to a decision, through the physical model, the FE model, the solution and the results.' },
        { es: 'Las decisiones importantes son tuyas: pregunta, hipótesis, apoyos, cargas, unidades.', en: 'The important decisions are yours: question, assumptions, supports, loads, units.' },
        { es: 'Una estimación a mano te dice qué simular y qué número esperar.', en: 'A hand estimate tells you what to simulate and which number to expect.' },
        { es: 'Cada etapa tiene su comprobación; la primera es el equilibrio de reacciones.', en: 'Each stage has its check; the first is reaction equilibrium.' },
      ],
      deepen: [
        { moduleId: 'foundations', lessonId: 'fea-workflow' },
        { moduleId: 'foundations', lessonId: 'cae-in-design' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'approximation-limits',
      title: { es: 'Qué aproxima el MEF y dónde deja de valer', en: 'What FEM approximates and where it stops being valid' },
      summary: {
        es: 'El MEF reemplaza un campo continuo por valores en los nodos. Vemos el error que eso introduce en un caso con solución exacta, las tres fuentes de error y las hipótesis del estudio estático lineal.',
        en: 'FEM replaces a continuous field with values at the nodes. We measure the error this introduces in a case with an exact solution, the three sources of error, and the assumptions of a linear static study.',
      },
      minutes: 20,
      hook: {
        es: 'Si el software resuelve las ecuaciones de la física, ¿por qué dos mallas distintas de la misma pieza dan dos números distintos?',
        en: 'If the software solves the equations of physics, why do two different meshes of the same part give two different numbers?',
      },
      objectives: [
        { es: 'Calculas el error de discretización en una barra con solución exacta.', en: 'You can compute the discretisation error in a bar with an exact solution.' },
        { es: 'Distingues error de modelo, error de discretización y error numérico.', en: 'You can tell modelling error, discretisation error and numerical error apart.' },
        { es: 'Identificas las hipótesis de un estudio estático lineal y cuándo se rompen.', en: 'You can identify the assumptions of a linear static study and when they break.' },
        { es: 'Justificas por qué refinar la malla no corrige un error de modelo.', en: 'You can justify why refining the mesh does not fix a modelling error.' },
      ],
      prerequisites: [
        {
          es: 'Alargamiento de una barra, $\\delta = FL/(EA)$. Repaso en [tracción y ley de Hooke](/learn/review/stress-strain).',
          en: 'Elongation of a bar, $\\delta = FL/(EA)$. Review in [tension and Hooke’s law](/learn/review/stress-strain).',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Una pieza real tiene infinitos puntos, y cada uno se desplaza un poco. El MEF no intenta calcularlos todos: calcula el desplazamiento solo en los **nodos** y, entre ellos, supone una forma sencilla (por ejemplo, una recta). Esa suposición es la aproximación. Cuantos más elementos uses, mejor se parece la forma supuesta a la real.',
            en: 'A real part has infinitely many points, and each one moves a little. FEM doesn’t try to compute them all: it computes displacement only at the **nodes** and, between them, assumes a simple shape (a straight line, for example). That assumption is the approximation. The more elements you use, the closer the assumed shape gets to the real one.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c1-tapered-bar',
          caption: {
            es: 'Una barra de sección variable (arriba) aproximada por cuatro tramos de sección constante (abajo). Los puntos son los nodos.',
            en: 'A tapered bar (top) approximated by four constant-section pieces (bottom). The dots are the nodes.',
          },
        },
        { kind: 'h', text: { es: 'Ejemplo: una barra cónica aproximada a trozos', en: 'Example: a tapered bar approximated piece by piece' } },
        {
          kind: 'p',
          text: {
            es: 'Una barra de acero de $L = 400$ mm está empotrada en un extremo y traccionada con $F = 10$ kN en el otro. Su área varía linealmente de $A_0 = 200$ mm² a $A_1 = 100$ mm², con $E = 200\\,000$ MPa. Este caso tiene solución exacta:',
            en: 'A steel bar $L = 400$ mm long is fixed at one end and pulled with $F = 10$ kN at the other. Its area varies linearly from $A_0 = 200$ mm² to $A_1 = 100$ mm², with $E = 200\\,000$ MPa. This case has an exact solution:',
          },
        },
        {
          kind: 'math',
          id: 'c1-tapered-bar-exact',
          name: { es: 'Alargamiento de una barra de área linealmente variable', en: 'Elongation of a bar with linearly varying area' },
          tex: '\\delta = \\frac{F\\,L}{E\\,(A_0 - A_1)}\\,\\ln\\frac{A_0}{A_1}',
          tags: ['axial', 'analytical', 'verification'],
          caption: {
            es: 'Sale de sumar (integrar) el alargamiento $F\\,dx/(E\\,A(x))$ de cada rebanada. Es la referencia contra la que medimos el error.',
            en: 'It comes from adding up (integrating) the elongation $F\\,dx/(E\\,A(x))$ of each slice. It is the reference we measure the error against.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Alargamiento total', en: 'Total elongation' }, unit: '\\mathrm{mm}' },
            { sym: 'F', desc: { es: 'Fuerza axial', en: 'Axial force' }, unit: '\\mathrm{N}' },
            { sym: 'L', desc: { es: 'Longitud', en: 'Length' }, unit: '\\mathrm{mm}' },
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{MPa}' },
            { sym: 'A_0,\\ A_1', desc: { es: 'Áreas en el extremo fijo y en el libre', en: 'Areas at the fixed and free ends' }, unit: '\\mathrm{mm^2}' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Valor exacto', en: 'Exact value' },
              text: { es: 'Sustituye en N, mm y MPa.', en: 'Substitute in N, mm and MPa.' },
              tex: '\\delta = \\frac{10\\,000 \\times 400}{200\\,000 \\times 100}\\,\\ln 2 = 0.2 \\times 0.6931 = 0.1386\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Un solo elemento', en: 'A single element' },
              text: {
                es: 'Un elemento de área constante: tomamos el área del centro, 150 mm². Es la aproximación más gruesa posible.',
                en: 'One constant-area element: we take the area at the centre, 150 mm². It is the coarsest possible approximation.',
              },
              tex: '\\delta_1 = \\frac{10\\,000 \\times 400}{200\\,000 \\times 150} = 0.1333\\ \\mathrm{mm} \\qquad e = 3.82\\,\\%',
            },
            {
              title: { es: 'Dos elementos', en: 'Two elements' },
              text: {
                es: 'Cada tramo mide 200 mm; sus áreas centrales son 175 y 125 mm². Los alargamientos de tramos en serie se suman.',
                en: 'Each piece is 200 mm long; their mid-areas are 175 and 125 mm². Elongations of pieces in series add up.',
              },
              tex: '\\delta_2 = \\frac{10\\,000 \\times 200}{200\\,000}\\left(\\frac{1}{175} + \\frac{1}{125}\\right) = 0.1371\\ \\mathrm{mm} \\qquad e = 1.07\\,\\%',
            },
            {
              title: { es: 'Lo que muestra la tabla', en: 'What the table shows' },
              text: {
                es: 'Con 4, 8 y 16 tramos el error baja a 0.28 %, 0.07 % y 0.02 %. Cada vez que el tamaño del elemento se reduce a la mitad, el error cae unas cuatro veces. Eso es **convergencia**: la aproximación se acerca a la solución exacta del mismo modelo.',
                en: 'With 4, 8 and 16 pieces the error drops to 0.28 %, 0.07 % and 0.02 %. Each time the element size halves, the error falls about four times. That is **convergence**: the approximation approaches the exact solution of the same model.',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Elementos', en: 'Elements' },
            { es: '$\\delta$ (mm)', en: '$\\delta$ (mm)' },
            { es: 'Error relativo', en: 'Relative error' },
          ],
          rows: [
            [{ es: '1', en: '1' }, { es: '0.13333', en: '0.13333' }, { es: '3.82 %', en: '3.82 %' }],
            [{ es: '2', en: '2' }, { es: '0.13714', en: '0.13714' }, { es: '1.07 %', en: '1.07 %' }],
            [{ es: '4', en: '4' }, { es: '0.13824', en: '0.13824' }, { es: '0.28 %', en: '0.28 %' }],
            [{ es: '8', en: '8' }, { es: '0.13853', en: '0.13853' }, { es: '0.07 %', en: '0.07 %' }],
            [{ es: 'Exacto', en: 'Exact' }, { es: '0.13863', en: '0.13863' }, { es: '—', en: '—' }],
          ],
          caption: {
            es: 'Calculado a mano con tramos de área constante (área del punto medio). La aproximación siempre queda un poco por debajo: la barra modelada es ligeramente más rígida que la real.',
            en: 'Computed by hand with constant-area pieces (mid-point area). The approximation always falls slightly short: the modelled bar is a little stiffer than the real one.',
          },
        },
        {
          kind: 'lab',
          lab: 'mesh-convergence',
          preset: { n: 4, order: 1 },
          caption: {
            es: 'Cambia el número de elementos y el orden (1 = lineal, 2 = cuadrático). Observa cómo baja el error y cuánto aumenta el costo.',
            en: 'Change the number of elements and the order (1 = linear, 2 = quadratic). Watch how the error drops and how much the cost grows.',
          },
        },
        { kind: 'h', text: { es: 'Tres fuentes de error', en: 'Three sources of error' } },
        {
          kind: 'figure',
          diagram: 'error-sources',
          caption: {
            es: 'Refinar la malla solo ataca el error de discretización. Un apoyo mal representado es un error de modelo, y ninguna malla lo arregla.',
            en: 'Refining the mesh only attacks discretisation error. A badly represented support is a modelling error, and no mesh will fix it.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Error de modelo:** la diferencia entre la realidad y el problema que planteaste (apoyos, cargas, material, geometría simplificada).',
              en: '**Modelling error:** the gap between reality and the problem you posed (supports, loads, material, simplified geometry).',
            },
            {
              es: '**Error de discretización:** la diferencia entre la solución exacta de tu modelo y la solución con una malla finita. Es el que medimos en la barra cónica.',
              en: '**Discretisation error:** the gap between the exact solution of your model and the solution on a finite mesh. It is what we measured on the tapered bar.',
            },
            {
              es: '**Error numérico:** redondeo y tolerancias del solver. En estática lineal suele ser el más pequeño de los tres.',
              en: '**Numerical error:** round-off and solver tolerances. In linear statics it is usually the smallest of the three.',
            },
          ],
        },
        { kind: 'h', text: { es: 'Las hipótesis del estudio estático lineal', en: 'The assumptions of a linear static study' } },
        {
          kind: 'table',
          head: [
            { es: 'Hipótesis', en: 'Assumption' },
            { es: 'Qué significa', en: 'What it means' },
            { es: 'Cuándo se rompe', en: 'When it breaks' },
          ],
          rows: [
            [
              { es: 'Material elástico lineal', en: 'Linear elastic material' },
              { es: 'La tensión es proporcional a la deformación ($\\sigma = E\\varepsilon$).', en: 'Stress is proportional to strain ($\\sigma = E\\varepsilon$).' },
              { es: 'Tensiones por encima del límite elástico; cauchos y plásticos blandos.', en: 'Stresses above yield; rubbers and soft plastics.' },
            ],
            [
              { es: 'Pequeños desplazamientos', en: 'Small displacements' },
              { es: 'La pieza deformada se parece a la original; la rigidez no cambia.', en: 'The deformed part looks like the original; stiffness doesn’t change.' },
              { es: 'Flechas comparables a las dimensiones de la pieza; láminas muy delgadas.', en: 'Deflections comparable to the part’s dimensions; very thin sheets.' },
            ],
            [
              { es: 'Carga estática', en: 'Static load' },
              { es: 'La carga se aplica lentamente y no depende del tiempo.', en: 'The load is applied slowly and doesn’t depend on time.' },
              { es: 'Impactos, vibración, motores desbalanceados.', en: 'Impacts, vibration, unbalanced motors.' },
            ],
            [
              { es: 'Apoyos y contactos fijos', en: 'Fixed supports and contacts' },
              { es: 'Las zonas que tocan no se separan ni deslizan durante la carga.', en: 'Touching regions don’t separate or slide during loading.' },
              { es: 'Uniones que se abren, piezas que apoyan solo en parte.', en: 'Joints that open, parts that only partly bear.' },
            ],
          ],
          caption: {
            es: 'Estas hipótesis no son defectos del software: son el tipo de estudio que elegiste. Revísalas en cada resultado.',
            en: 'These assumptions aren’t software defects: they are the study type you chose. Review them for every result.',
          },
        },
        {
          kind: 'p',
          text: {
            es: '**En SOLIDWORKS:** un estudio *estático* asume exactamente esas hipótesis. SimulationXpress va más allá en simplificación: analiza una sola pieza, con estudio estático lineal y solo materiales isotrópicos. Si tu problema rompe alguna hipótesis, el resultado puede salir sin advertencias y aun así no representar la realidad.',
            en: '**In SOLIDWORKS:** a *static* study assumes exactly these assumptions. SimulationXpress simplifies even further: it analyses a single part, with a linear static study and isotropic materials only. If your problem breaks an assumption, the result can come out with no warnings and still not represent reality.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Verificación de las hipótesis', en: 'Checking the assumptions' },
          text: {
            es: 'Después de resolver: compara la tensión máxima **confiable** (lejos de esquinas vivas) con el límite elástico, y la flecha máxima con las dimensiones de la pieza. En la barra cónica, $\\sigma_{\\max} = 10\\,000/100 = 100$ MPa < 250 MPa y $\\delta/L = 0.14/400 \\approx 0.0003$: las hipótesis lineales se cumplen.',
            en: 'After solving: compare the **trustworthy** maximum stress (away from sharp corners) with the yield strength, and the maximum deflection with the part’s dimensions. In the tapered bar, $\\sigma_{\\max} = 10\\,000/100 = 100$ MPa < 250 MPa and $\\delta/L = 0.14/400 \\approx 0.0003$: the linear assumptions hold.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: “refino hasta que salga bien”', en: 'Common mistake: “I’ll refine until it comes out right”' },
          text: {
            es: 'Refinar la malla hace converger tu modelo hacia **su** solución exacta. Si el modelo tiene un apoyo equivocado o una carga mal ubicada, una malla finísima converge, con mucha precisión, a una respuesta equivocada.',
            en: 'Refining the mesh makes your model converge towards **its** exact solution. If the model has a wrong support or a misplaced load, a very fine mesh converges, very precisely, to a wrong answer.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'En el laboratorio, encuentra el menor número de elementos lineales que da un error menor que 0.5 %. ¿Cuántos necesitas con elementos cuadráticos? Luego resuelve a mano el [ejercicio de la barra escalonada](/exercises/c1-tapered-bar-two).',
            en: 'In the lab, find the smallest number of linear elements that gives an error below 0.5 %. How many do you need with quadratic elements? Then solve the [stepped bar exercise](/exercises/c1-tapered-bar-two) by hand.',
          },
        },
      ],
      keyTerms: ['discretization-error', 'modelling-error', 'linear-static-analysis', 'small-displacement', 'mesh-convergence'],
      exercises: ['c1-tapered-bar-two'],
      recap: [
        { es: 'El MEF calcula valores en los nodos y supone una forma sencilla entre ellos: eso es la aproximación.', en: 'FEM computes values at the nodes and assumes a simple shape between them: that is the approximation.' },
        { es: 'Al refinar, el error de discretización baja; en la barra cónica, unas cuatro veces cada vez que el elemento se reduce a la mitad.', en: 'On refinement, discretisation error drops; in the tapered bar, about four times each time the element size halves.' },
        { es: 'Hay tres fuentes de error: modelo, discretización y numérica. La malla solo arregla la segunda.', en: 'There are three error sources: modelling, discretisation and numerical. The mesh only fixes the second.' },
        { es: 'Un estudio estático lineal supone material lineal, pequeños desplazamientos, carga estática y contactos fijos.', en: 'A linear static study assumes linear material, small displacements, static load and fixed contacts.' },
      ],
      deepen: [
        { moduleId: 'validation', lessonId: 'sources-of-error' },
        { moduleId: 'statics', lessonId: 'linear-static-analysis' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'two-plausible-results',
      title: { es: 'Dos resultados plausibles que no coinciden', en: 'Two plausible results that disagree' },
      summary: {
        es: 'La misma platina, la misma carga y dos hipótesis de apoyo: ambos modelos pasan las comprobaciones numéricas y aun así difieren cuatro veces. Por qué resolver no es validar.',
        en: 'The same flat bar, the same load and two support assumptions: both models pass the numerical checks and still differ by a factor of four. Why solving is not validating.',
      },
      minutes: 22,
      hook: {
        es: 'Dos compañeros simulan la misma platina de acero con la misma carga. Los dos mapas de colores se ven impecables. Uno reporta una flecha de 0.0125 mm; el otro, 0.050 mm. ¿Quién tiene razón?',
        en: 'Two classmates simulate the same steel flat bar under the same load. Both colour plots look flawless. One reports a deflection of 0.0125 mm; the other, 0.050 mm. Who is right?',
      },
      objectives: [
        { es: 'Calculas a mano la flecha y la tensión de dos idealizaciones de apoyo.', en: 'You can compute by hand the deflection and stress of two support idealisations.' },
        { es: 'Explicas por qué dos resultados pueden verse bien y diferir cuatro veces.', en: 'You can explain why two results can both look right and differ by a factor of four.' },
        { es: 'Distingues verificación (¿resolví bien el modelo?) de validación (¿es el modelo correcto?).', en: 'You can distinguish verification (did I solve the model right?) from validation (is it the right model?).' },
        { es: 'Identificas qué dato falta para decidir entre dos modelos.', en: 'You can identify which piece of data is missing to choose between two models.' },
      ],
      prerequisites: [
        {
          es: 'Momento de inercia $I = bh^3/12$ y flexión de vigas: repaso en [flexión](/learn/review/bending).',
          en: 'Second moment of area $I = bh^3/12$ and beam bending: review in [bending](/learn/review/bending).',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Una platina de acero de 20 × 10 mm y 200 mm entre apoyos sostiene un sensor de 100 N en el centro. Los extremos van atornillados a dos soportes. El estudiante A representa cada extremo con **Geometría fija** en toda la cara: empotramiento perfecto. El estudiante B piensa que los soportes dejan girar la platina y la modela **simplemente apoyada**. Ninguno cometió un error de software.',
            en: 'A 20 × 10 mm steel flat bar, 200 mm between supports, carries a 100 N sensor at mid-span. Its ends are bolted to two brackets. Student A represents each end with **Fixed Geometry** on the whole face: a perfect built-in end. Student B thinks the brackets let the bar rotate and models it **simply supported**. Neither made a software error.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c1-two-supports',
          caption: {
            es: 'Mismo perfil, misma carga, dos hipótesis de apoyo. Deformadas amplificadas; los valores salen de la teoría de vigas.',
            en: 'Same section, same load, two support assumptions. Deformed shapes are exaggerated; the values come from beam theory.',
          },
        },
        { kind: 'h', text: { es: 'Las dos respuestas, a mano', en: 'Both answers, by hand' } },
        {
          kind: 'math',
          tex: '\\delta_{A} = \\frac{F L^3}{192\\,E I}, \\quad M_{A,\\max} = \\frac{F L}{8} \\qquad\\qquad \\delta_{B} = \\frac{F L^3}{48\\,E I}, \\quad M_{B,\\max} = \\frac{F L}{4}',
          caption: {
            es: 'Viga empotrada en ambos extremos (A) y simplemente apoyada (B), con carga puntual en el centro. La tensión máxima es $\\sigma = M_{\\max}\\,c/I$ con $c = h/2$.',
            en: 'Beam fixed at both ends (A) and simply supported (B), with a central point load. Maximum stress is $\\sigma = M_{\\max}\\,c/I$ with $c = h/2$.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Momento de inercia', en: 'Second moment of area' },
              text: { es: 'Sección de 20 mm de ancho y 10 mm de alto, flexión alrededor del eje horizontal.', en: 'Section 20 mm wide and 10 mm deep, bending about the horizontal axis.' },
              tex: 'I = \\frac{b h^3}{12} = \\frac{20 \\times 10^3}{12} = 1666.67\\ \\mathrm{mm^4}',
            },
            {
              title: { es: 'Modelo A: ambos extremos empotrados', en: 'Model A: both ends fixed' },
              text: { es: 'Con $E = 200\\,000$ MPa y $L = 200$ mm.', en: 'With $E = 200\\,000$ MPa and $L = 200$ mm.' },
              tex: '\\delta_A = \\frac{100 \\times 200^3}{192 \\times 200\\,000 \\times 1666.67} = 0.0125\\ \\mathrm{mm} \\qquad \\sigma_A = \\frac{2500 \\times 5}{1666.67} = 7.5\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Modelo B: simplemente apoyada', en: 'Model B: simply supported' },
              tex: '\\delta_B = \\frac{100 \\times 200^3}{48 \\times 200\\,000 \\times 1666.67} = 0.050\\ \\mathrm{mm} \\qquad \\sigma_B = \\frac{5000 \\times 5}{1666.67} = 15\\ \\mathrm{MPa}',
              text: { es: 'El momento máximo es el doble y la flecha, cuatro veces mayor.', en: 'The maximum moment doubles and the deflection is four times larger.' },
            },
            {
              title: { es: 'Comparar', en: 'Compare' },
              text: {
                es: 'Los dos modelos están **bien resueltos**: cada uno coincide con su propia fórmula. Pero la flecha difiere 4 veces y la tensión 2 veces. La diferencia no viene del solver ni de la malla: viene de una **decisión de modelado**.',
                en: 'Both models are **correctly solved**: each matches its own formula. Yet the deflection differs by a factor of 4 and the stress by 2. The difference doesn’t come from the solver or the mesh: it comes from a **modelling decision**.',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Comprobación', en: 'Check' },
            { es: 'Modelo A', en: 'Model A' },
            { es: 'Modelo B', en: 'Model B' },
          ],
          rows: [
            [
              { es: 'Suma de reacciones = 100 N', en: 'Sum of reactions = 100 N' },
              { es: '✓ pasa', en: '✓ passes' },
              { es: '✓ pasa', en: '✓ passes' },
            ],
            [
              { es: 'Unidades y material correctos', en: 'Correct units and material' },
              { es: '✓ pasa', en: '✓ passes' },
              { es: '✓ pasa', en: '✓ passes' },
            ],
            [
              { es: 'Converge al refinar la malla', en: 'Converges on mesh refinement' },
              { es: '✓ pasa', en: '✓ passes' },
              { es: '✓ pasa', en: '✓ passes' },
            ],
            [
              { es: 'Coincide con su fórmula de viga', en: 'Matches its beam formula' },
              { es: '✓ pasa', en: '✓ passes' },
              { es: '✓ pasa', en: '✓ passes' },
            ],
            [
              { es: 'Coincide con una medición de la pieza real', en: 'Matches a measurement of the real part' },
              { es: '? sin datos', en: '? no data' },
              { es: '? sin datos', en: '? no data' },
            ],
          ],
          caption: {
            es: 'La verificación no puede elegir entre A y B: ambos son soluciones correctas de su propio modelo. Solo la última fila, la validación, puede.',
            en: 'Verification can’t choose between A and B: both are correct solutions of their own model. Only the last row, validation, can.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Resolver no es validar', en: 'Solving is not validating' },
          text: {
            es: '**Verificar** es comprobar que resolviste bien las ecuaciones de tu modelo (equilibrio, convergencia, comparación con una solución conocida). **Validar** es comprobar que tu modelo representa la realidad para el uso previsto (ensayo, medición). Un resultado puede estar perfectamente verificado y no estar validado.',
            en: '**Verifying** means checking that you solved your model’s equations correctly (equilibrium, convergence, comparison with a known solution). **Validating** means checking that your model represents reality for its intended use (test, measurement). A result can be perfectly verified and not validated.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Concepto', en: 'Concept' },
            { es: 'Pregunta que responde', en: 'Question it answers' },
            { es: 'Evidencia', en: 'Evidence' },
          ],
          rows: [
            [
              { es: 'Verificación de código', en: 'Code verification' },
              { es: '¿El programa resuelve correctamente las ecuaciones?', en: 'Does the program solve the equations correctly?' },
              { es: 'Problemas de referencia, soluciones exactas, documentación del software', en: 'Benchmarks, exact solutions, software documentation' },
            ],
            [
              { es: 'Verificación de la solución', en: 'Solution verification' },
              { es: '¿El error numérico de **este** cálculo es aceptable?', en: 'Is the numerical error of **this** calculation acceptable?' },
              { es: 'Convergencia, equilibrio, controles independientes', en: 'Convergence, equilibrium, independent checks' },
            ],
            [
              { es: 'Validación', en: 'Validation' },
              { es: '¿El modelo representa la realidad para su uso?', en: 'Does the model represent reality for its use?' },
              { es: 'Ensayo, medición, análisis de incertidumbre', en: 'Test, measurement, uncertainty analysis' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: '¿Entonces quién tiene razón? Probablemente **ninguno exactamente**. Unos soportes atornillados reales no son ni un empotramiento perfecto ni una articulación perfecta: la flecha real estará entre 0.0125 y 0.050 mm. Los dos modelos son **cotas**. Para decidir necesitas un dato que el software no tiene: cómo de rígidos son los soportes. Se puede medir la flecha con un reloj comparador, o modelar también los soportes y los pernos.',
            en: 'So who is right? Probably **neither exactly**. Real bolted brackets are neither a perfect built-in end nor a perfect hinge: the real deflection will lie between 0.0125 and 0.050 mm. The two models are **bounds**. To decide you need data the software doesn’t have: how stiff the brackets are. You can measure the deflection with a dial gauge, or also model the brackets and bolts.',
          },
        },
        {
          kind: 'lab',
          lab: 'boundary-conditions',
          caption: {
            es: 'Cambia el tipo y la posición de los apoyos. Observa cuándo la pieza queda libre de moverse como cuerpo rígido y cuándo la sobrerrestringes.',
            en: 'Change the type and position of the supports. Notice when the part is free to move as a rigid body and when you over-constrain it.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Comparar dos hipótesis de apoyo en SOLIDWORKS', en: 'Comparing two support assumptions in SOLIDWORKS' },
          steps: [
            {
              title: { es: 'Modelo A: empotra las dos caras extremas', en: 'Model A: fix both end faces' },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
            },
            {
              title: { es: 'Resuelve y lista las reacciones', en: 'Solve and list the reactions' },
              text: {
                es: 'En Opciones elige Fuerza de reacción. Deben sumar 100 N: el modelo A pasa la comprobación de equilibrio.',
                en: 'Under Options choose Reaction force. They must add up to 100 N: model A passes the equilibrium check.',
              },
              path: { es: ['Resultados', 'Enumerar fuerza resultante'], en: ['Results', 'List Result Force'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Modelo B: cambia solo los apoyos', en: 'Model B: change only the supports' },
              text: {
                es: 'Copia el estudio y reemplaza las sujeciones por unas que dejen girar los extremos (en un sólido, por ejemplo, restringiendo una línea en lugar de toda la cara). Mantén igual la malla, el material y la carga. Cómo representar apoyos en sólidos se ve en el Módulo 7.',
                en: 'Copy the study and replace the fixtures with ones that let the ends rotate (in a solid, for example, restraining a line rather than the whole face). Keep the mesh, material and load the same. How to represent supports on solids is covered in Module 7.',
              },
              note: {
                es: 'SimulationXpress tiene un solo estudio y sujeciones fijas en caras: allí solo puedes probar el modelo A. Compara con la fórmula de B a mano.',
                en: 'SimulationXpress has a single study and fixed restraints on faces: there you can only try model A. Compare with model B’s formula by hand.',
              },
            },
            {
              title: { es: 'Lee la flecha en el mismo punto en los dos estudios', en: 'Read the deflection at the same point in both studies' },
              text: {
                es: 'Usa la sonda sobre el trazado de desplazamientos en el centro de la platina.',
                en: 'Use the probe on the displacement plot at mid-span.',
              },
              path: { es: ['Simulation', 'Herramientas de resultados', 'Identificar valores'], en: ['Simulation', 'Result Tools', 'Probe'] },
              tiers: ['standard', 'professional', 'premium'],
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Con el modelo sólido 3D no obtendrás exactamente 0.0125 ni 0.050 mm: la teoría de vigas ignora la deformación por cortante y los efectos locales en los apoyos. Una diferencia de pocos por ciento es esperable; una diferencia de 4 veces, no.',
            en: 'With the 3-D solid model you won’t get exactly 0.0125 or 0.050 mm: beam theory ignores shear deformation and local effects at the supports. A difference of a few percent is expected; a factor of 4 is not.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: “Geometría fija” en todas partes', en: 'Common mistake: “Fixed Geometry” everywhere' },
          text: {
            es: 'Empotrar todo lo que toca algo parece prudente, pero **sobrerrestringe** el modelo: lo vuelve más rígido de lo real y da flechas y tensiones **menores**. Es un error del lado inseguro. El error opuesto, dejar la pieza sin suficientes apoyos, permite **movimiento de cuerpo rígido** y el solver no puede resolver.',
            en: 'Fixing everything that touches something feels safe, but it **over-constrains** the model: it becomes stiffer than reality and gives **smaller** deflections and stresses. That is an error on the unsafe side. The opposite error, too few supports, allows **rigid-body motion** and the solver cannot solve.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Un técnico midió 0.042 mm de flecha en la platina real con un reloj comparador. ¿Qué modelo está más cerca? ¿Qué cambiarías en el modelo para acercarte? Desarrolla tu respuesta en el [ejercicio de las cotas](/exercises/c1-two-supports-bounds) y en el [ejercicio de qué modelo elegir](/exercises/c1-which-model).',
            en: 'A technician measured 0.042 mm of deflection on the real bar with a dial gauge. Which model is closer? What would you change in the model to get closer? Develop your answer in the [bounds exercise](/exercises/c1-two-supports-bounds) and the [which-model exercise](/exercises/c1-which-model).',
          },
        },
      ],
      keyTerms: ['verification', 'validation', 'boundary-condition', 'over-constraint', 'rigid-body-motion'],
      exercises: ['c1-two-supports-bounds', 'c1-which-model'],
      recap: [
        { es: 'Dos modelos pueden estar bien resueltos y diferir mucho: la diferencia está en las hipótesis.', en: 'Two models can be correctly solved and differ a lot: the difference lies in the assumptions.' },
        { es: 'Empotrado–empotrado frente a simplemente apoyado: 4 veces en flecha, 2 veces en tensión.', en: 'Fixed–fixed versus simply supported: a factor of 4 in deflection, 2 in stress.' },
        { es: 'Verificar es resolver bien el modelo; validar es tener el modelo correcto.', en: 'Verifying is solving the model right; validating is having the right model.' },
        { es: 'Sobrerrestringir da resultados del lado inseguro; restringir de menos deja movimiento de cuerpo rígido.', en: 'Over-constraining gives unsafe-side results; under-constraining leaves rigid-body motion.' },
      ],
      deepen: [
        { moduleId: 'validation', lessonId: 'verification-validation' },
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'verification-checklist',
      title: { es: 'Comprobar es parte del trabajo: tu lista de control', en: 'Checking is part of the job: your checklist' },
      summary: {
        es: 'Un protocolo corto para aceptar o rechazar un resultado, el error relativo frente a una referencia y por qué las tolerancias dependen del propósito.',
        en: 'A short protocol to accept or reject a result, relative error against a reference, and why tolerances depend on purpose.',
      },
      minutes: 16,
      hook: {
        es: 'El solver terminó sin errores y el mapa de colores se ve bien. ¿Qué evidencia tienes de que el número es correcto?',
        en: 'The solver finished without errors and the colour plot looks good. What evidence do you have that the number is right?',
      },
      objectives: [
        { es: 'Aplicas una lista de comprobaciones a cualquier resultado de simulación.', en: 'You can apply a checklist to any simulation result.' },
        { es: 'Calculas el error relativo frente a una referencia.', en: 'You can compute the relative error against a reference.' },
        { es: 'Juzgas si la diferencia entre dos refinamientos es aceptable para el propósito.', en: 'You can judge whether the change between two refinements is acceptable for the purpose.' },
        { es: 'Documentas qué comprobaste y con qué resultado.', en: 'You can document what you checked and with what outcome.' },
      ],
      prerequisites: [
        {
          es: 'Las ideas de [verificación y validación](/learn/intro/two-plausible-results) de la lección anterior.',
          en: 'The ideas of [verification and validation](/learn/intro/two-plausible-results) from the previous lesson.',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Ninguna imagen de tensiones sustituye la evidencia de verificación. Antes de usar un número, recorre esta lista. Al principio tomará tiempo; con práctica se vuelve un hábito de cinco minutos.',
            en: 'No stress picture replaces verification evidence. Before you use a number, run through this list. At first it takes time; with practice it becomes a five-minute habit.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            { es: '**Magnitud de interés definida antes de resolver:** qué número, en qué lugar, para qué decisión.', en: '**Quantity of interest defined before solving:** which number, where, for which decision.' },
            { es: '**Unidades y datos:** material, módulo elástico (¿MPa o GPa?), cargas y su dirección.', en: '**Units and data:** material, elastic modulus (MPa or GPa?), loads and their direction.' },
            { es: '**Equilibrio:** la suma de reacciones iguala a las cargas aplicadas, en fuerzas y en momentos.', en: '**Equilibrium:** the reactions balance the applied loads, in forces and in moments.' },
            { es: '**Deformada razonable:** dirección correcta y escala de la animación conocida.', en: '**Reasonable deformed shape:** correct direction and a known animation scale.' },
            { es: '**Convergencia:** la magnitud de interés cambia poco entre dos refinamientos sucesivos.', en: '**Convergence:** the quantity of interest changes little between two successive refinements.' },
            { es: '**Comparación independiente:** cálculo a mano, fórmula o problema de referencia.', en: '**Independent comparison:** hand calculation, formula or benchmark.' },
            { es: '**Lugar estable:** no lees el valor en una esquina viva ni en un punto de carga concentrada.', en: '**Stable location:** you don’t read the value at a sharp corner or at a concentrated load point.' },
          ],
        },
        { kind: 'h', text: { es: 'Error relativo', en: 'Relative error' } },
        {
          kind: 'math',
          id: 'c1-relative-error',
          name: { es: 'Error relativo frente a una referencia', en: 'Relative error against a reference' },
          tex: 'e = 100 \\times \\frac{|q_{\\text{MEF}} - q_{\\text{ref}}|}{|q_{\\text{ref}}|}\\ \\ [\\%]',
          tags: ['verification', 'error'],
          caption: {
            es: 'Vale para una referencia no nula. Si la referencia es casi cero, usa la diferencia absoluta o una escala justificada físicamente.',
            en: 'Valid for a non-zero reference. If the reference is close to zero, use the absolute difference or a physically justified scale.',
          },
          vars: [
            { sym: 'q_{\\text{MEF}}', desc: { es: 'Valor obtenido con el modelo de elementos finitos', en: 'Value from the finite element model' } },
            { sym: 'q_{\\text{ref}}', desc: { es: 'Valor de referencia (solución exacta, cálculo independiente, medición)', en: 'Reference value (exact solution, independent calculation, measurement)' } },
            { sym: 'e', desc: { es: 'Error relativo', en: 'Relative error' }, unit: '\\%' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Equilibrio en el bastidor de la bomba', en: 'Equilibrium in the pump frame' },
              text: {
                es: 'Supón que la suma de reacciones verticales que lista el software es 2449 N y el peso aplicado es 2452.5 N.',
                en: 'Suppose the sum of vertical reactions listed by the software is 2449 N and the applied weight is 2452.5 N.',
              },
              tex: 'e = 100 \\times \\frac{|2449 - 2452.5|}{2452.5} = 0.14\\,\\%',
            },
            {
              title: { es: 'Interpretarlo', en: 'Interpret it' },
              text: {
                es: 'Un desbalance de 0.14 % es redondeo numérico: el modelo está en equilibrio. Un desbalance de 50 % o 100 % indicaría una carga duplicada, una carga en la dirección equivocada o un apoyo que no ves.',
                en: 'A 0.14 % imbalance is numerical round-off: the model is in equilibrium. An imbalance of 50 % or 100 % would point to a duplicated load, a load in the wrong direction or a support you can’t see.',
              },
            },
            {
              title: { es: 'Convergencia entre refinamientos', en: 'Convergence between refinements' },
              text: {
                es: 'Con los valores hipotéticos de la tabla siguiente, el cambio entre refinamientos sucesivos es 9.1 %, 2.8 % y 0.9 %. Si tu tolerancia docente es 2 %, recién el último par la cumple.',
                en: 'With the hypothetical values in the next table, the change between successive refinements is 9.1 %, 2.8 % and 0.9 %. If your teaching tolerance is 2 %, only the last pair meets it.',
              },
              tex: '\\frac{|0.799 - 0.792|}{0.799} \\times 100 = 0.88\\,\\%',
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Tamaño de elemento (mm)', en: 'Element size (mm)' },
            { es: 'Elementos*', en: 'Elements*' },
            { es: '$\\delta$ (mm)*', en: '$\\delta$ (mm)*' },
            { es: 'Error frente a 0.800 mm', en: 'Error vs 0.800 mm' },
            { es: 'Cambio respecto al anterior', en: 'Change from previous' },
          ],
          rows: [
            [{ es: '20', en: '20' }, { es: '120', en: '120' }, { es: '0.700', en: '0.700' }, { es: '12.5 %', en: '12.5 %' }, { es: '—', en: '—' }],
            [{ es: '10', en: '10' }, { es: '540', en: '540' }, { es: '0.770', en: '0.770' }, { es: '3.75 %', en: '3.75 %' }, { es: '9.1 %', en: '9.1 %' }],
            [{ es: '5', en: '5' }, { es: '3 200', en: '3 200' }, { es: '0.792', en: '0.792' }, { es: '1.00 %', en: '1.00 %' }, { es: '2.8 %', en: '2.8 %' }],
            [{ es: '2.5', en: '2.5' }, { es: '18 500', en: '18 500' }, { es: '0.799', en: '0.799' }, { es: '0.125 %', en: '0.125 %' }, { es: '0.9 %', en: '0.9 %' }],
          ],
          caption: {
            es: '*Valores **hipotéticos** con finalidad didáctica, tomados del informe del curso para la viga en voladizo de referencia ($\\delta_{\\text{ref}} = 0.800$ mm). No son resultados de un solver.',
            en: '*Values are **hypothetical**, for teaching, taken from the course report for the reference cantilever ($\\delta_{\\text{ref}} = 0.800$ mm). They are not solver results.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Las tolerancias no son universales', en: 'Tolerances are not universal' },
          text: {
            es: 'En este curso usamos tolerancias docentes explícitas: variación de desplazamiento ≤ 2 % entre dos refinamientos y balance de reacciones ≤ 1 %. No son criterios de diseño. Un 5 % no garantiza nada por sí mismo: la tolerancia se define según la finalidad, la magnitud, la incertidumbre de los datos y la referencia que tienes.',
            en: 'In this course we use explicit teaching tolerances: displacement change ≤ 2 % between two refinements and reaction balance ≤ 1 %. They are not design criteria. A 5 % threshold guarantees nothing on its own: the tolerance is set by the purpose, the quantity, the uncertainty in the data and the reference you have.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Tres comprobaciones rápidas en SOLIDWORKS', en: 'Three quick checks in SOLIDWORKS' },
          steps: [
            {
              title: { es: 'Equilibrio: lista las reacciones', en: 'Equilibrium: list the reactions' },
              text: { es: 'En Opciones, Fuerza de reacción. Compara la resultante con la carga total aplicada.', en: 'Under Options, Reaction force. Compare the resultant with the total applied load.' },
              path: { es: ['Resultados', 'Enumerar fuerza resultante'], en: ['Results', 'List Result Force'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Valor en un punto: usa la sonda', en: 'Value at a point: use the probe' },
              text: {
                es: 'Activa el trazado y lee el valor en la ubicación que definiste antes de resolver, no donde el color es más intenso.',
                en: 'Activate the plot and read the value at the location you defined before solving, not where the colour is most intense.',
              },
              path: { es: ['Simulation', 'Herramientas de resultados', 'Identificar valores'], en: ['Simulation', 'Result Tools', 'Probe'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Convergencia: refina y vuelve a resolver', en: 'Convergence: refine and solve again' },
              text: {
                es: 'Mueve el control deslizante de densidad hacia Fino (la posición extrema usa la mitad del tamaño predeterminado) y repite. Anota número de elementos y valor en cada corrida.',
                en: 'Move the density slider towards Fine (the far end uses half the default size) and repeat. Record the number of elements and the value for each run.',
              },
              path: { es: ['Ejecutar', 'Crear malla'], en: ['Run', 'Create Mesh'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Convergencia en SimulationXpress', en: 'Convergence in SimulationXpress' },
              text: {
                es: 'En la pestaña de ejecución del asistente, cambia la densidad de malla y vuelve a ejecutar la simulación. Cambiar la malla borra los resultados anteriores: anótalos antes.',
                en: 'On the wizard’s run tab, change the mesh density and run the simulation again. Changing the mesh deletes the previous results: write them down first.',
              },
              path: { es: ['Cambiar configuración', 'Cambiar densidad de malla'], en: ['Change settings', 'Change mesh density'] },
              tiers: ['xpress'],
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: el mapa de colores como prueba', en: 'Common mistake: the colour plot as proof' },
          text: {
            es: 'Un informe que solo muestra un mapa de tensiones no demuestra nada. La concordancia con una fórmula es evidencia bajo hipótesis compartidas, no una validación experimental automática. Adjunta siempre la tabla de comprobaciones: qué esperabas, qué obtuviste y si pasa.',
            en: 'A report that only shows a stress plot proves nothing. Agreement with a formula is evidence under shared assumptions, not automatic experimental validation. Always attach the checks table: what you expected, what you got, and whether it passes.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Arma una ficha de comprobaciones de cuatro columnas (comprobación, esperado, obtenido, ¿pasa?) para el bastidor de la bomba. Practica con el [ejercicio de convergencia](/exercises/c1-convergence-decision) y el [diagnóstico de reacciones](/exercises/c1-reaction-mismatch).',
            en: 'Build a four-column checks sheet (check, expected, obtained, passes?) for the pump frame. Practise with the [convergence exercise](/exercises/c1-convergence-decision) and the [reaction diagnosis](/exercises/c1-reaction-mismatch).',
          },
        },
        { kind: 'quiz', quiz: 'c1-quiz' },
      ],
      keyTerms: ['verification', 'solution-verification', 'relative-error', 'mesh-convergence', 'reaction-force', 'benchmark'],
      exercises: ['c1-convergence-decision', 'c1-reaction-mismatch'],
      recap: [
        { es: 'Define la magnitud de interés antes de resolver.', en: 'Define the quantity of interest before solving.' },
        { es: 'Revisa unidades, equilibrio, deformada, convergencia y una referencia independiente.', en: 'Check units, equilibrium, deformed shape, convergence and an independent reference.' },
        { es: 'El error relativo es $100\\,|q_{\\text{MEF}} - q_{\\text{ref}}|/|q_{\\text{ref}}|$, para referencias no nulas.', en: 'Relative error is $100\\,|q_{\\text{MEF}} - q_{\\text{ref}}|/|q_{\\text{ref}}|$, for non-zero references.' },
        { es: 'Las tolerancias dependen del propósito; las del curso son docentes.', en: 'Tolerances depend on purpose; the course ones are for teaching.' },
      ],
      deepen: [
        { moduleId: 'validation', lessonId: 'benchmarking' },
        { moduleId: 'meshing', lessonId: 'mesh-convergence' },
        { moduleId: 'validation', lessonId: 'simulation-reporting' },
      ],
    },
  ],
}
