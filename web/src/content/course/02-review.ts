import type { Module, VideoRef } from '../types'

/**
 * Course module 2 - Fundamentals refresher.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'pMchggY_2o8',
  title: 'ESFUERZOS POR FLEXIÓN PURA + SIMULACIÓN EN SOLIDWORKS | Problema 4.11 BEER | Mecánica de Materiales',
  channel: 'IngStark',
  lang: 'es',
  summary: {
    es: 'El video resuelve un problema de flexión pura a mano y luego lo compara con una simulación. Fíjate en el orden: **primero el cálculo manual**, después el software. Anota qué magnitud se compara y con qué unidades.',
    en: 'The video solves a pure-bending problem by hand and then compares it with a simulation. Notice the order: **hand calculation first**, software second. Note which quantity is compared, and in what units.',
  },
}

export const review: Module = {
  id: 'review',
  track: 'course',
  number: 2,
  title: { es: 'Nivelación de conocimientos básicos', en: 'Fundamentals refresher' },
  summary: {
    es: 'Equilibrio, esfuerzo, deformación, elasticidad, unidades consistentes y matrices: lo que necesitas dominar sin software antes de simular. Empieza por el diagnóstico y repasa solo lo que te falte.',
    en: 'Equilibrium, stress, strain, elasticity, consistent units and matrices: what you need to master without software before you simulate. Start with the diagnostic and review only what you are missing.',
  },
  icon: 'mechanics',
  competencies: ['C1'],
  criterion: {
    es: 'Resuelves **controles básicos sin software**: tracción, flexión, equilibrio de reacciones y un sistema de unidades consistente.',
    en: 'You can solve **basic checks without software**: tension, bending, reaction equilibrium and a consistent unit system.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo y diagnóstico', en: 'Module overview and diagnostic' },
      summary: {
        es: 'Un módulo de nivelación bajo demanda: un diagnóstico de 15 minutos te dice qué lecciones repasar y cuáles puedes saltar.',
        en: 'An on-demand refresher module: a 15-minute diagnostic tells you which lessons to review and which you can skip.',
      },
      minutes: 15,
      objectives: [
        { es: 'Identificas qué conocimientos previos te faltan con un diagnóstico corto.', en: 'You can identify which prerequisites you are missing with a short diagnostic.' },
        { es: 'Eliges qué lecciones del módulo repasar.', en: 'You can choose which lessons of the module to review.' },
        { es: 'Conoces el criterio de logro del módulo.', en: 'You know the module’s achievement criterion.' },
      ],
      hook: {
        es: 'El software no sabe estática. Si tú tampoco, no podrás saber cuándo se equivoca. ¿Puedes resolver estos siete controles sin calculadora gráfica ni SOLIDWORKS?',
        en: 'The software doesn’t know statics. If you don’t either, you won’t be able to tell when it’s wrong. Can you solve these seven checks with no graphing calculator and no SOLIDWORKS?',
      },
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Este módulo es una **nivelación bajo demanda**. Cada comprobación que harás en el curso (equilibrio, unidades, una fórmula de viga, un sistema de ecuaciones) sale de aquí. No tienes que leerlo entero: haz el diagnóstico, corrige con las respuestas y repasa solo las lecciones donde fallaste.',
            en: 'This module is an **on-demand refresher**. Every check you will run in the course (equilibrium, units, a beam formula, a system of equations) comes from here. You don’t have to read all of it: take the diagnostic, mark it with the answers and review only the lessons where you slipped.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: 'Resuelves **controles básicos sin software**: tracción, flexión, equilibrio de reacciones y un sistema de unidades consistente.',
            en: 'You can solve **basic checks without software**: tension, bending, reaction equilibrium and a consistent unit system.',
          },
        },
        { kind: 'h', text: { es: 'Diagnóstico (15 minutos)', en: 'Diagnostic (15 minutes)' } },
        {
          kind: 'table',
          head: [
            { es: '#', en: '#' },
            { es: 'Control', en: 'Check' },
            { es: 'Si fallas, repasa', en: 'If you slip, review' },
          ],
          rows: [
            [
              { es: '1', en: '1' },
              { es: 'Expresa $E = 70$ GPa en MPa.', en: 'Express $E = 70$ GPa in MPa.' },
              { es: '[Equilibrio y unidades](/learn/review/equilibrium-units)', en: '[Equilibrium and units](/learn/review/equilibrium-units)' },
            ],
            [
              { es: '2', en: '2' },
              { es: 'Viga simplemente apoyada de 2000 mm con 6 kN a 500 mm del apoyo A. Calcula $R_A$ y $R_B$.', en: 'Simply supported 2000 mm beam with 6 kN at 500 mm from support A. Find $R_A$ and $R_B$.' },
              { es: '[Equilibrio y unidades](/learn/review/equilibrium-units)', en: '[Equilibrium and units](/learn/review/equilibrium-units)' },
            ],
            [
              { es: '3', en: '3' },
              { es: 'Tensión en una barra de acero de 12 mm de diámetro con 15 kN de tracción.', en: 'Stress in a 12 mm diameter steel rod under 15 kN tension.' },
              { es: '[Tracción y ley de Hooke](/learn/review/stress-strain)', en: '[Tension and Hooke’s law](/learn/review/stress-strain)' },
            ],
            [
              { es: '4', en: '4' },
              { es: 'Alargamiento de esa barra si mide 1200 mm ($E = 200\\,000$ MPa).', en: 'Elongation of that rod if it is 1200 mm long ($E = 200\\,000$ MPa).' },
              { es: '[Tracción y ley de Hooke](/learn/review/stress-strain)', en: '[Tension and Hooke’s law](/learn/review/stress-strain)' },
            ],
            [
              { es: '5', en: '5' },
              { es: 'Flecha en la punta de un voladizo: $L = 200$ mm, sección 20 × 10 mm, $F = 100$ N, acero.', en: 'Tip deflection of a cantilever: $L = 200$ mm, 20 × 10 mm section, $F = 100$ N, steel.' },
              { es: '[Flexión](/learn/review/bending)', en: '[Bending](/learn/review/bending)' },
            ],
            [
              { es: '6', en: '6' },
              { es: 'Resuelve $3000u_1 - 2000u_2 = 0$ y $-2000u_1 + 2000u_2 = 500$.', en: 'Solve $3000u_1 - 2000u_2 = 0$ and $-2000u_1 + 2000u_2 = 500$.' },
              { es: '[Matrices](/learn/review/matrices)', en: '[Matrices](/learn/review/matrices)' },
            ],
            [
              { es: '7', en: '7' },
              { es: '¿Tiene solución única $\\begin{bmatrix} k & -k \\\\ -k & k \\end{bmatrix}\\{u\\} = \\{F\\}$? ¿Qué significa físicamente?', en: 'Does $\\begin{bmatrix} k & -k \\\\ -k & k \\end{bmatrix}\\{u\\} = \\{F\\}$ have a unique solution? What does it mean physically?' },
              { es: '[Matrices](/learn/review/matrices)', en: '[Matrices](/learn/review/matrices)' },
            ],
          ],
          caption: {
            es: 'Trabaja en N, mm y MPa. Las respuestas están debajo: tápalas hasta terminar.',
            en: 'Work in N, mm and MPa. The answers are below: cover them until you finish.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Respuestas del diagnóstico', en: 'Diagnostic answers' },
          text: {
            es: '1) 70 000 MPa. 2) $R_A = 4500$ N, $R_B = 1500$ N. 3) 132.6 MPa. 4) 0.796 mm. 5) 0.800 mm. 6) $u_1 = 0.5$, $u_2 = 0.75$. 7) No: el determinante es cero; el resorte no está sujeto y puede desplazarse entero sin deformarse (movimiento de cuerpo rígido). Si acertaste todo, pasa al [Módulo 3](/learn/discretization/overview).',
            en: '1) 70 000 MPa. 2) $R_A = 4500$ N, $R_B = 1500$ N. 3) 132.6 MPa. 4) 0.796 mm. 5) 0.800 mm. 6) $u_1 = 0.5$, $u_2 = 0.75$. 7) No: the determinant is zero; the spring isn’t held and can move as a whole without deforming (rigid-body motion). If you got everything right, go on to [Module 3](/learn/discretization/overview).',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          items: [
            { es: '[Equilibrio, reacciones y unidades consistentes](/learn/review/equilibrium-units): la trampa GPa–MPa.', en: '[Equilibrium, reactions and consistent units](/learn/review/equilibrium-units): the GPa–MPa trap.' },
            { es: '[Esfuerzo, deformación y ley de Hooke](/learn/review/stress-strain): la barra a tracción.', en: '[Stress, strain and Hooke’s law](/learn/review/stress-strain): the bar in tension.' },
            { es: '[Flexión](/learn/review/bending): el voladizo de referencia y la flexión pura.', en: '[Bending](/learn/review/bending): the reference cantilever and pure bending.' },
            { es: '[Matrices](/learn/review/matrices): lo mínimo para entender $[K]\\{u\\}=\\{F\\}$, y el cuestionario del módulo.', en: '[Matrices](/learn/review/matrices): the minimum to understand $[K]\\{u\\}=\\{F\\}$, and the module quiz.' },
          ],
        },
      ],
      keyTerms: ['free-body-diagram', 'consistent-units', 'stress', 'stiffness-matrix'],
      recap: [
        { es: 'Este módulo se usa a demanda: diagnóstico primero, repaso después.', en: 'This module is used on demand: diagnostic first, review afterwards.' },
        { es: 'Cada control del diagnóstico es una comprobación que usarás en tus simulaciones.', en: 'Every diagnostic item is a check you will use in your simulations.' },
      ],
      deepen: [{ moduleId: 'mechanics', lessonId: 'stress-tensor' }],
    },

    // -----------------------------------------------------------------------
    {
      id: 'equilibrium-units',
      title: { es: 'Equilibrio, reacciones y unidades consistentes', en: 'Equilibrium, reactions and consistent units' },
      summary: {
        es: 'Diagrama de cuerpo libre, las ecuaciones de equilibrio, cálculo de reacciones y el sistema N–mm–MPa. Por qué confundir GPa con MPa cambia la rigidez mil veces.',
        en: 'Free-body diagram, the equilibrium equations, computing reactions and the N–mm–MPa system. Why mixing up GPa and MPa changes stiffness a thousandfold.',
      },
      minutes: 20,
      hook: {
        es: 'Tu simulación dice que un tirante de acero se estira 250 mm bajo 10 kN. ¿Error del software o tuyo?',
        en: 'Your simulation says a steel tie stretches 250 mm under 10 kN. The software’s mistake, or yours?',
      },
      objectives: [
        { es: 'Dibujas el diagrama de cuerpo libre de una viga con sus reacciones.', en: 'You can draw a beam’s free-body diagram with its reactions.' },
        { es: 'Calculas reacciones con $\\sum F = 0$ y $\\sum M = 0$.', en: 'You can compute reactions with $\\sum F = 0$ and $\\sum M = 0$.' },
        { es: 'Usas un sistema de unidades consistente (N–mm–MPa; t–mm–s en dinámica).', en: 'You can use a consistent unit system (N–mm–MPa; t–mm–s in dynamics).' },
        { es: 'Detectas un error de unidades por su orden de magnitud.', en: 'You can spot a units error by its order of magnitude.' },
      ],
      prerequisites: [
        { es: 'Suma de vectores y momento de una fuerza ($M = F \\cdot d$).', en: 'Adding vectors and the moment of a force ($M = F \\cdot d$).' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Una pieza en reposo está en **equilibrio**: las fuerzas y los momentos que actúan sobre ella se anulan. Para aplicarlo, aísla la pieza en un **diagrama de cuerpo libre**: dibuja solo la pieza y reemplaza cada apoyo por lo que hace (una fuerza, un momento).',
            en: 'A part at rest is in **equilibrium**: the forces and moments acting on it cancel out. To use this, isolate the part in a **free-body diagram**: draw only the part and replace each support by what it does (a force, a moment).',
          },
        },
        {
          kind: 'math',
          id: 'c2-equilibrium-2d',
          name: { es: 'Equilibrio estático en el plano', en: 'Static equilibrium in the plane' },
          tex: '\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_O = 0',
          tags: ['equilibrium', 'statics', 'reactions'],
          caption: {
            es: 'Tres ecuaciones por cuerpo en 2D. El punto $O$ es cualquiera; elígelo donde haya incógnitas para eliminarlas.',
            en: 'Three equations per body in 2-D. Point $O$ can be anywhere; choose it where unknowns act to eliminate them.',
          },
          vars: [
            { sym: 'F_x,\\ F_y', desc: { es: 'Componentes de fuerzas aplicadas y reacciones', en: 'Components of applied forces and reactions' }, unit: '\\mathrm{N}' },
            { sym: 'M_O', desc: { es: 'Momentos respecto al punto $O$', en: 'Moments about point $O$' }, unit: '\\mathrm{N\\,mm}' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'c2-cantilever-fbd',
          caption: {
            es: 'El voladizo de referencia del curso y su diagrama de cuerpo libre: el empotramiento se reemplaza por una fuerza vertical y un momento.',
            en: 'The course’s reference cantilever and its free-body diagram: the built-in end is replaced by a vertical force and a moment.',
          },
        },
        { kind: 'h', text: { es: 'Ejemplo: reacciones a mano', en: 'Example: reactions by hand' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Voladizo: fuerza vertical', en: 'Cantilever: vertical force' },
              text: { es: '100 N hacia abajo en la punta, $L = 200$ mm. La única fuerza vertical de apoyo es $R$.', en: '100 N downward at the tip, $L = 200$ mm. The only vertical support force is $R$.' },
              tex: '\\sum F_y = R - 100 = 0 \\;\\Rightarrow\\; R = 100\\ \\mathrm{N}',
            },
            {
              title: { es: 'Voladizo: momento en el empotramiento', en: 'Cantilever: moment at the wall' },
              text: { es: 'Momentos respecto al empotramiento: la carga tiene brazo $L$.', en: 'Moments about the wall: the load has lever arm $L$.' },
              tex: '\\sum M_O = M - 100 \\times 200 = 0 \\;\\Rightarrow\\; M = 20\\,000\\ \\mathrm{N\\,mm}',
            },
            {
              title: { es: 'Viga apoyada: momentos respecto a A', en: 'Supported beam: moments about A' },
              text: { es: 'Viga de 2000 mm con 6000 N a 500 mm de A. Tomar momentos en A elimina $R_A$.', en: '2000 mm beam with 6000 N at 500 mm from A. Taking moments about A eliminates $R_A$.' },
              tex: 'R_B \\times 2000 = 6000 \\times 500 \\;\\Rightarrow\\; R_B = 1500\\ \\mathrm{N}',
            },
            {
              title: { es: 'Suma de fuerzas y comprobación', en: 'Sum of forces and check' },
              text: {
                es: 'El apoyo más cercano a la carga se lleva más. Comprueba siempre con la ecuación que no usaste: momentos respecto a B, $4500 \\times 2000 = 6000 \\times 1500$. ✓',
                en: 'The support closer to the load takes more. Always check with the equation you didn’t use: moments about B, $4500 \\times 2000 = 6000 \\times 1500$. ✓',
              },
              tex: 'R_A = 6000 - 1500 = 4500\\ \\mathrm{N}',
            },
          ],
        },
        { kind: 'h', text: { es: 'Unidades consistentes', en: 'Consistent units' } },
        {
          kind: 'p',
          text: {
            es: 'SOLIDWORKS y cualquier solver multiplican números: no saben si escribiste milímetros o metros. Un sistema es **consistente** cuando las ecuaciones se cumplen sin factores de conversión. En este curso usamos **N, mm y MPa**, porque $1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$: si das fuerzas en N y longitudes en mm, las tensiones salen en MPa sin hacer nada.',
            en: 'SOLIDWORKS and any solver just multiply numbers: they don’t know whether you typed millimetres or metres. A system is **consistent** when the equations hold without conversion factors. In this course we use **N, mm and MPa**, because $1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$: give forces in N and lengths in mm, and stresses come out in MPa with no extra work.',
          },
        },
        {
          kind: 'math',
          id: 'c2-mpa-definition',
          name: { es: 'Megapascal y gigapascal', en: 'Megapascal and gigapascal' },
          tex: '1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2} = 10^{6}\\ \\mathrm{Pa}, \\qquad 1\\ \\mathrm{GPa} = 1000\\ \\mathrm{MPa}',
          tags: ['units'],
          caption: {
            es: 'El acero tiene $E \\approx 200$ GPa $= 200\\,000$ MPa. Escribir 200 donde el programa espera MPa hace la pieza mil veces más flexible.',
            en: 'Steel has $E \\approx 200$ GPa $= 200\\,000$ MPa. Typing 200 where the program expects MPa makes the part a thousand times more flexible.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Magnitud', en: 'Quantity' },
            { es: 'SI base (N–m–s)', en: 'SI base (N–m–s)' },
            { es: 'Estática (N–mm–MPa)', en: 'Statics (N–mm–MPa)' },
            { es: 'Dinámica (t–mm–s)', en: 'Dynamics (t–mm–s)' },
          ],
          rows: [
            [{ es: 'Fuerza', en: 'Force' }, { es: 'N', en: 'N' }, { es: 'N', en: 'N' }, { es: 'N', en: 'N' }],
            [{ es: 'Longitud', en: 'Length' }, { es: 'm', en: 'm' }, { es: 'mm', en: 'mm' }, { es: 'mm', en: 'mm' }],
            [{ es: 'Tensión, módulo $E$', en: 'Stress, modulus $E$' }, { es: 'Pa', en: 'Pa' }, { es: 'MPa', en: 'MPa' }, { es: 'MPa', en: 'MPa' }],
            [{ es: '$E$ del acero', en: 'Steel $E$' }, { es: '$200 \\times 10^9$ Pa', en: '$200 \\times 10^9$ Pa' }, { es: '200 000 MPa', en: '200 000 MPa' }, { es: '200 000 MPa', en: '200 000 MPa' }],
            [{ es: 'Masa', en: 'Mass' }, { es: 'kg', en: 'kg' }, { es: '(no se usa)', en: '(not used)' }, { es: 't (tonelada)', en: 't (tonne)' }],
            [{ es: 'Densidad del acero', en: 'Steel density' }, { es: '7850 kg/m³', en: '7850 kg/m³' }, { es: '(no se usa)', en: '(not used)' }, { es: '$7.85 \\times 10^{-9}$ t/mm³', en: '$7.85 \\times 10^{-9}$ t/mm³' }],
            [{ es: 'Gravedad', en: 'Gravity' }, { es: '9.81 m/s²', en: '9.81 m/s²' }, { es: '(no se usa)', en: '(not used)' }, { es: '9810 mm/s²', en: '9810 mm/s²' }],
          ],
          caption: {
            es: 'Con milímetros, la masa tiene que ir en toneladas para que $1\\ \\mathrm{N} = 1\\ \\mathrm{t \\cdot mm/s^2}$. Lo necesitarás en dinámica; en estática basta N–mm–MPa.',
            en: 'With millimetres, mass must be in tonnes so that $1\\ \\mathrm{N} = 1\\ \\mathrm{t \\cdot mm/s^2}$. You will need this in dynamics; in statics N–mm–MPa is enough.',
          },
        },
        {
          kind: 'lab',
          lab: 'axial-bar',
          preset: { E: 200000, A: 100, L: 500, F: 10000 },
          caption: {
            es: 'Barra de acero con datos correctos: $\\delta = 0.25$ mm. Ahora cambia $E$ a 200 (como si escribieras GPa en un campo en MPa) y mira el alargamiento.',
            en: 'Steel bar with correct data: $\\delta = 0.25$ mm. Now change $E$ to 200 (as if you typed GPa into a field in MPa) and look at the elongation.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Fijar y comprobar las unidades en SOLIDWORKS', en: 'Setting and checking units in SOLIDWORKS' },
          steps: [
            {
              title: { es: 'Elige el sistema de unidades del estudio', en: 'Choose the study’s unit system' },
              text: {
                es: 'En la pestaña Opciones predeterminadas, sección Unidades. Fija la longitud en mm y la presión/tensión en N/mm² (MPa) para que los resultados se lean como en tus cálculos.',
                en: 'On the Default Options tab, Units section. Set length to mm and pressure/stress to N/mm² (MPa) so results read like your hand calculations.',
              },
              path: { es: ['Simulation', 'Opciones', 'Opciones predeterminadas', 'Unidades'], en: ['Simulation', 'Options', 'Default Options', 'Units'] },
              tiers: ['standard', 'professional', 'premium'],
              note: {
                es: 'La unidad preferida es solo un valor por defecto: cada PropertyManager muestra la unidad del dato que escribes, y puedes cambiarla ahí. Míralo siempre.',
                en: 'The preferred unit is only a default: each PropertyManager shows the unit of the value you type, and you can change it there. Always look at it.',
              },
            },
            {
              title: { es: 'En SimulationXpress', en: 'In SimulationXpress' },
              text: {
                es: 'En la pantalla de bienvenida del asistente, abre Opciones y elige el sistema de unidades.',
                en: 'On the wizard’s welcome screen, open Options and choose the system of units.',
              },
              path: { es: ['Opciones', 'Sistema de unidades'], en: ['Options', 'System of units'] },
              tiers: ['xpress'],
            },
            {
              title: { es: 'Revisa el módulo elástico del material', en: 'Check the material’s elastic modulus' },
              text: {
                es: 'Al aplicar el material, mira el valor **y la unidad** del módulo elástico en el cuadro de diálogo. Para acero debe leerse unos 200 000 N/mm² (o $2 \\times 10^{11}$ N/m²).',
                en: 'When applying the material, look at the value **and the unit** of the elastic modulus in the dialog. For steel it should read about 200 000 N/mm² (or $2 \\times 10^{11}$ N/m²).',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Verificación: el orden de magnitud delata las unidades', en: 'Verification: the order of magnitude gives units away' },
          text: {
            es: 'Antes de leer un resultado, pregúntate si es físicamente posible. Un tirante de acero de 500 mm que se estira 250 mm bajo 10 kN es absurdo; 0.25 mm es razonable. Un factor exacto de 1000 casi siempre es GPa frente a MPa, o m frente a mm.',
            en: 'Before reading a result, ask whether it is physically possible. A 500 mm steel tie stretching 250 mm under 10 kN is absurd; 0.25 mm is reasonable. An exact factor of 1000 is almost always GPa versus MPa, or m versus mm.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: GPa en un campo en MPa', en: 'Common mistake: GPa in an MPa field' },
          text: {
            es: 'Las tablas dan el módulo del acero como 200 GPa. Si escribes 200 en un campo en MPa, la rigidez cae tres órdenes de magnitud y los desplazamientos se multiplican por 1000. Las tensiones de una pieza isostática **no cambian** (dependen solo del equilibrio), así que el error puede pasar inadvertido si solo miras tensiones. Registra siempre las unidades y la fuente de cada propiedad.',
            en: 'Tables give steel’s modulus as 200 GPa. If you type 200 into an MPa field, stiffness drops by three orders of magnitude and displacements are multiplied by 1000. Stresses in a statically determinate part **don’t change** (they depend only on equilibrium), so the error can go unnoticed if you only look at stresses. Always record the units and the source of every property.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Resuelve el [ejercicio de la trampa de unidades](/exercises/c2-unit-trap) y el de [reacciones con dos cargas](/exercises/c2-beam-reactions). Comprueba cada reacción con la ecuación de equilibrio que no usaste.',
            en: 'Solve the [units trap exercise](/exercises/c2-unit-trap) and the [two-load reactions](/exercises/c2-beam-reactions) one. Check each reaction with the equilibrium equation you didn’t use.',
          },
        },
      ],
      keyTerms: ['free-body-diagram', 'consistent-units', 'reaction-force', 'boundary-condition'],
      exercises: ['c2-unit-trap', 'c2-beam-reactions'],
      recap: [
        { es: 'En el diagrama de cuerpo libre, cada apoyo se reemplaza por las fuerzas y momentos que ejerce.', en: 'In a free-body diagram, every support is replaced by the forces and moments it exerts.' },
        { es: '$\\sum F = 0$ y $\\sum M = 0$; comprueba con la ecuación que no usaste.', en: '$\\sum F = 0$ and $\\sum M = 0$; check with the equation you didn’t use.' },
        { es: 'N–mm–MPa es consistente: $1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$. En dinámica con mm, masa en toneladas.', en: 'N–mm–MPa is consistent: $1\\ \\mathrm{MPa} = 1\\ \\mathrm{N/mm^2}$. In dynamics with mm, mass in tonnes.' },
        { es: '200 GPa = 200 000 MPa. Un factor 1000 en desplazamientos delata un error de unidades.', en: '200 GPa = 200 000 MPa. A factor of 1000 in displacements gives away a units error.' },
      ],
      deepen: [
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
        { moduleId: 'foundations', lessonId: 'what-is-simulation' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'stress-strain',
      title: { es: 'Esfuerzo, deformación y ley de Hooke: la barra a tracción', en: 'Stress, strain and Hooke’s law: the bar in tension' },
      summary: {
        es: 'Tensión normal, deformación unitaria, módulo de Young y coeficiente de Poisson aplicados a una barra a tracción, con el control a mano que usarás para verificar tu primera simulación.',
        en: 'Normal stress, strain, Young’s modulus and Poisson’s ratio applied to a bar in tension, with the hand check you will use to verify your first simulation.',
      },
      minutes: 18,
      hook: {
        es: 'Un tensor de acero de 12 mm sostiene 15 kN. ¿Cuánto se estira, y qué tan lejos está de fluir?',
        en: 'A 12 mm steel tie rod holds 15 kN. How much does it stretch, and how far is it from yielding?',
      },
      objectives: [
        { es: 'Calculas la tensión normal, la deformación unitaria y el alargamiento de una barra.', en: 'You can compute the normal stress, strain and elongation of a bar.' },
        { es: 'Aplicas la ley de Hooke y el coeficiente de Poisson.', en: 'You can apply Hooke’s law and Poisson’s ratio.' },
        { es: 'Justificas si el material sigue en régimen elástico.', en: 'You can justify whether the material stays elastic.' },
        { es: 'Relacionas “esfuerzo” con “tensión” en la interfaz en español de SOLIDWORKS.', en: 'You can relate “esfuerzo” to “tensión” in the Spanish SOLIDWORKS interface.' },
      ],
      prerequisites: [
        { es: '[Unidades consistentes](/learn/review/equilibrium-units): N, mm y MPa.', en: '[Consistent units](/learn/review/equilibrium-units): N, mm and MPa.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Si tiras de una barra, cada sección transversal soporta la fuerza repartida en su área. Esa fuerza por unidad de área es la **tensión normal** (en muchos libros peruanos, **esfuerzo**). La barra se alarga; el alargamiento por unidad de longitud es la **deformación unitaria**. Mientras el material sea elástico, las dos son proporcionales: es la **ley de Hooke**.',
            en: 'When you pull on a bar, every cross-section carries the force spread over its area. That force per unit area is the **normal stress**. The bar gets longer; the elongation per unit length is the **strain**. As long as the material is elastic, the two are proportional: that is **Hooke’s law**.',
          },
        },
        {
          kind: 'math',
          id: 'c2-normal-stress',
          name: { es: 'Tensión normal axial', en: 'Axial normal stress' },
          tex: '\\sigma = \\frac{F}{A}',
          tags: ['stress', 'axial'],
          caption: {
            es: 'Uniforme en la sección de una barra prismática, lejos de los extremos y de cambios de sección.',
            en: 'Uniform across the section of a prismatic bar, away from the ends and changes of section.',
          },
          vars: [
            { sym: '\\sigma', desc: { es: 'Tensión normal', en: 'Normal stress' }, unit: '\\mathrm{MPa}' },
            { sym: 'F', desc: { es: 'Fuerza axial', en: 'Axial force' }, unit: '\\mathrm{N}' },
            { sym: 'A', desc: { es: 'Área de la sección transversal', en: 'Cross-sectional area' }, unit: '\\mathrm{mm^2}' },
          ],
        },
        {
          kind: 'math',
          id: 'c2-hooke-axial',
          name: { es: 'Ley de Hooke uniaxial y efecto Poisson', en: 'Uniaxial Hooke’s law and Poisson effect' },
          tex: '\\sigma = E\\,\\varepsilon, \\qquad \\varepsilon = \\frac{\\delta}{L}, \\qquad \\varepsilon_{\\text{lat}} = -\\nu\\,\\varepsilon',
          tags: ['elasticity', 'hooke', 'axial'],
          vars: [
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{MPa}' },
            { sym: '\\varepsilon', desc: { es: 'Deformación unitaria axial', en: 'Axial strain' }, unit: '-' },
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
            { sym: '\\varepsilon_{\\text{lat}}', desc: { es: 'Deformación unitaria lateral', en: 'Lateral strain' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'c2-axial-elongation',
          name: { es: 'Alargamiento de una barra prismática', en: 'Elongation of a prismatic bar' },
          tex: '\\delta = \\frac{F\\,L}{E\\,A}',
          tags: ['axial', 'analytical', 'verification'],
          caption: {
            es: 'Combina las tres ecuaciones anteriores. Es la primera referencia de verificación del curso.',
            en: 'It combines the three equations above. It is the course’s first verification reference.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Alargamiento', en: 'Elongation' }, unit: '\\mathrm{mm}' },
            { sym: 'L', desc: { es: 'Longitud', en: 'Length' }, unit: '\\mathrm{mm}' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'stress-strain-plastic',
          caption: {
            es: 'Curva tensión–deformación de un metal dúctil. La ley de Hooke es el tramo recto inicial; todo este curso trabaja ahí, por debajo del límite elástico.',
            en: 'Stress–strain curve of a ductile metal. Hooke’s law is the initial straight part; this whole course works there, below the yield strength.',
          },
        },
        { kind: 'h', text: { es: 'Ejemplo: el tensor de acero', en: 'Example: the steel tie rod' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Área', en: 'Area' },
              tex: 'A = \\frac{\\pi d^2}{4} = \\frac{\\pi \\times 12^2}{4} = 113.1\\ \\mathrm{mm^2}',
              text: { es: 'Diámetro 12 mm. Trabaja en mm desde el inicio.', en: 'Diameter 12 mm. Work in mm from the start.' },
            },
            {
              title: { es: 'Tensión', en: 'Stress' },
              tex: '\\sigma = \\frac{15\\,000}{113.1} = 132.6\\ \\mathrm{MPa}',
              text: { es: 'N entre mm² da MPa directamente.', en: 'N over mm² gives MPa directly.' },
            },
            {
              title: { es: '¿Sigue elástico?', en: 'Still elastic?' },
              text: {
                es: 'Con un límite elástico de 250 MPa, el factor de seguridad frente a fluencia es $250/132.6 = 1.89$. Estamos en el tramo recto: Hooke vale.',
                en: 'With a 250 MPa yield strength, the factor of safety against yield is $250/132.6 = 1.89$. We are on the straight part: Hooke applies.',
              },
            },
            {
              title: { es: 'Deformación y alargamiento', en: 'Strain and elongation' },
              tex: '\\varepsilon = \\frac{132.6}{200\\,000} = 6.63 \\times 10^{-4} \\qquad \\delta = \\varepsilon L = 6.63 \\times 10^{-4} \\times 1200 = 0.796\\ \\mathrm{mm}',
              text: { es: 'Comprueba con $\\delta = FL/(EA) = 15\\,000 \\times 1200/(200\\,000 \\times 113.1)$: mismo resultado.', en: 'Check with $\\delta = FL/(EA) = 15\\,000 \\times 1200/(200\\,000 \\times 113.1)$: same result.' },
            },
            {
              title: { es: 'Efecto Poisson', en: 'Poisson effect' },
              tex: '\\varepsilon_{\\text{lat}} = -0.3 \\times 6.63 \\times 10^{-4} = -1.99 \\times 10^{-4} \\qquad \\Delta d = -1.99 \\times 10^{-4} \\times 12 = -0.0024\\ \\mathrm{mm}',
              text: { es: 'El diámetro se reduce poco más de dos micras: real, pero invisible a simple vista.', en: 'The diameter shrinks by just over two microns: real, but invisible to the eye.' },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Material (valores típicos)', en: 'Material (typical values)' },
            { es: '$E$ (MPa)', en: '$E$ (MPa)' },
            { es: '$\\nu$', en: '$\\nu$' },
          ],
          rows: [
            [{ es: 'Acero estructural', en: 'Structural steel' }, { es: '≈ 200 000', en: '≈ 200 000' }, { es: '0.30', en: '0.30' }],
            [{ es: 'Aleación de aluminio', en: 'Aluminium alloy' }, { es: '≈ 70 000', en: '≈ 70 000' }, { es: '0.33', en: '0.33' }],
            [{ es: 'Fundición gris', en: 'Grey cast iron' }, { es: '≈ 100 000 (muy variable)', en: '≈ 100 000 (highly variable)' }, { es: '≈ 0.26', en: '≈ 0.26' }],
          ],
          caption: {
            es: 'Valores orientativos para estimaciones. En un análisis real, usa la ficha del material o la biblioteca de SOLIDWORKS y registra la fuente.',
            en: 'Indicative values for estimates. In a real analysis, use the material datasheet or the SOLIDWORKS library and record the source.',
          },
        },
        {
          kind: 'lab',
          lab: 'axial-bar',
          preset: { E: 200000, A: 113.1, L: 1200, F: 15000 },
          caption: {
            es: 'El tensor del ejemplo. Duplica $F$: ¿qué pasa con $\\sigma$ y con $\\delta$? Cambia a aluminio ($E = 70\\,000$ MPa): ¿qué cambia y qué no?',
            en: 'The tie rod from the example. Double $F$: what happens to $\\sigma$ and $\\delta$? Switch to aluminium ($E = 70\\,000$ MPa): what changes and what doesn’t?',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Vocabulario: esfuerzo, tensión, stress', en: 'Vocabulary: esfuerzo, tensión, stress' },
          text: {
            es: 'En los libros de Resistencia de Materiales en Perú se dice **esfuerzo**. La interfaz en español de SOLIDWORKS dice **tensión** (por ejemplo, “tensión de von Mises”). En inglés es *stress*. Son la misma magnitud. Ojo: en SOLIDWORKS “tensión” no significa “tracción”.',
            en: 'Peruvian mechanics-of-materials textbooks say **esfuerzo**. The Spanish SOLIDWORKS interface says **tensión** (for example, “tensión de von Mises”). In English it is *stress*. They are the same quantity. Careful: in Spanish SOLIDWORKS, “tensión” doesn’t mean “tension” (pulling).',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Leer la tensión en el centro de la barra', en: 'Reading the stress at the middle of the bar' },
          steps: [
            {
              title: { es: 'Abre el trazado de tensiones', en: 'Open the stress plot' },
              text: {
                es: 'Para una barra a tracción, la componente axial y la de von Mises coinciden lejos de los extremos.',
                en: 'For a bar in tension, the axial component and von Mises coincide away from the ends.',
              },
            },
            {
              title: { es: 'Usa la sonda en la mitad de la barra', en: 'Probe the middle of the bar' },
              text: {
                es: 'Lee varios nodos de una misma sección: deben dar casi el mismo valor, cercano a $F/A$.',
                en: 'Read several nodes on the same section: they should give nearly the same value, close to $F/A$.',
              },
              path: { es: ['Simulation', 'Herramientas de resultados', 'Identificar valores'], en: ['Simulation', 'Result Tools', 'Probe'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Compara con el cálculo a mano', en: 'Compare with the hand calculation' },
              text: {
                es: 'Calcula el error relativo frente a 132.6 MPa y el alargamiento frente a 0.796 mm.',
                en: 'Compute the relative error against 132.6 MPa and the elongation against 0.796 mm.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: leer la tensión junto a la sujeción', en: 'Common mistake: reading the stress next to the fixture' },
          text: {
            es: 'Cerca de una cara con **Geometría fija** el material no puede contraerse lateralmente (Poisson), y la tensión local se aparta de $F/A$. Por el principio de Saint-Venant, a una distancia del orden del ancho de la barra el efecto desaparece. Compara en el centro, no en el extremo.',
            en: 'Near a face with **Fixed Geometry** the material can’t contract sideways (Poisson), and the local stress departs from $F/A$. By Saint-Venant’s principle, the effect fades a distance of the order of the bar’s width away. Compare at the middle, not at the end.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Sin calcular: si el tensor fuera de aluminio, ¿cambia la tensión? ¿Y el alargamiento? Comprueba tu predicción con el [ejercicio del tensor de aluminio](/exercises/c2-aluminium-tie).',
            en: 'Without computing: if the tie were aluminium, would the stress change? And the elongation? Check your prediction with the [aluminium tie exercise](/exercises/c2-aluminium-tie).',
          },
        },
      ],
      keyTerms: ['stress', 'strain', 'hookes-law', 'poissons-ratio', 'saint-venant-principle'],
      exercises: ['c2-aluminium-tie'],
      recap: [
        { es: '$\\sigma = F/A$, $\\varepsilon = \\delta/L$, $\\sigma = E\\varepsilon$, de donde $\\delta = FL/(EA)$.', en: '$\\sigma = F/A$, $\\varepsilon = \\delta/L$, $\\sigma = E\\varepsilon$, hence $\\delta = FL/(EA)$.' },
        { es: 'Antes de usar Hooke, comprueba que $\\sigma$ está por debajo del límite elástico.', en: 'Before using Hooke, check that $\\sigma$ is below the yield strength.' },
        { es: 'Esfuerzo = tensión (SOLIDWORKS en español) = stress.', en: 'Esfuerzo = tensión (Spanish SOLIDWORKS) = stress.' },
        { es: 'Compara la simulación lejos de sujeciones y cargas.', en: 'Compare the simulation away from fixtures and loads.' },
      ],
      deepen: [
        { moduleId: 'mechanics', lessonId: 'hookes-law' },
        { moduleId: 'mechanics', lessonId: 'strain-tensor' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'bending',
      title: { es: 'Flexión: el voladizo de referencia y la flexión pura', en: 'Bending: the reference cantilever and pure bending' },
      summary: {
        es: 'Momento flector, momento de inercia, la fórmula de la flexión y las flechas de vigas. Resolvemos a mano el voladizo que el curso usa como referencia y un caso de flexión pura.',
        en: 'Bending moment, second moment of area, the flexure formula and beam deflections. We solve by hand the cantilever the course uses as its reference, and a pure-bending case.',
      },
      minutes: 24,
      hook: {
        es: 'La viga de referencia del curso: 200 mm, sección 20 × 10 mm, 100 N en la punta. Antes de abrir SOLIDWORKS, ¿cuánto debe bajar la punta y qué tensión debes leer?',
        en: 'The course’s reference beam: 200 mm, 20 × 10 mm section, 100 N at the tip. Before opening SOLIDWORKS, how far should the tip drop, and what stress should you read?',
      },
      objectives: [
        { es: 'Calculas el momento de inercia de una sección rectangular.', en: 'You can compute the second moment of area of a rectangular section.' },
        { es: 'Aplicas $\\sigma = Mc/I$ en una sección elegida.', en: 'You can apply $\\sigma = Mc/I$ at a chosen section.' },
        { es: 'Calculas la flecha del voladizo de referencia y predices cómo cambia con $F$, $L$ y $h$.', en: 'You can compute the reference cantilever’s deflection and predict how it changes with $F$, $L$ and $h$.' },
        { es: 'Justificas dónde comparar la tensión de una simulación con la teoría.', en: 'You can justify where to compare a simulation’s stress with theory.' },
      ],
      prerequisites: [
        { es: '[Reacciones de un voladizo](/learn/review/equilibrium-units): $R = F$ y $M = FL$.', en: '[Reactions of a cantilever](/learn/review/equilibrium-units): $R = F$ and $M = FL$.' },
        { es: '[Ley de Hooke](/learn/review/stress-strain).', en: '[Hooke’s law](/learn/review/stress-strain).' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En una viga cargada transversalmente, cada sección soporta un **momento flector** $M$. El momento curva la viga: las fibras de un lado se acortan (compresión), las del otro se alargan (tracción) y entre ambas hay una línea sin tensión, el **eje neutro**. La tensión crece linealmente con la distancia al eje neutro.',
            en: 'In a transversely loaded beam, each section carries a **bending moment** $M$. The moment curves the beam: fibres on one side shorten (compression), on the other side lengthen (tension), and between them lies a line with no stress, the **neutral axis**. Stress grows linearly with the distance from the neutral axis.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c2-pure-bending',
          caption: {
            es: 'Flexión en cuatro puntos: entre las dos cargas el momento es constante (flexión pura). A la derecha, la distribución lineal de tensión en la sección.',
            en: 'Four-point bending: between the two loads the moment is constant (pure bending). Right: the linear stress distribution across the section.',
          },
        },
        {
          kind: 'math',
          id: 'c2-flexure-formula',
          name: { es: 'Fórmula de la flexión', en: 'Flexure formula' },
          tex: '\\sigma = \\frac{M\\,c}{I}, \\qquad I_{\\text{rect}} = \\frac{b\\,h^3}{12}',
          tags: ['bending', 'beam', 'stress'],
          caption: {
            es: 'Tensión máxima en la fibra más alejada del eje neutro, a distancia $c$ ($c = h/2$ en un rectángulo).',
            en: 'Maximum stress at the fibre farthest from the neutral axis, at distance $c$ ($c = h/2$ for a rectangle).',
          },
          vars: [
            { sym: 'M', desc: { es: 'Momento flector en la sección', en: 'Bending moment at the section' }, unit: '\\mathrm{N\\,mm}' },
            { sym: 'c', desc: { es: 'Distancia del eje neutro a la fibra extrema', en: 'Distance from the neutral axis to the extreme fibre' }, unit: '\\mathrm{mm}' },
            { sym: 'I', desc: { es: 'Momento de inercia de área', en: 'Second moment of area' }, unit: '\\mathrm{mm^4}' },
            { sym: 'b,\\ h', desc: { es: 'Ancho y altura (en la dirección de la carga)', en: 'Width and depth (in the load direction)' }, unit: '\\mathrm{mm}' },
          ],
        },
        {
          kind: 'math',
          id: 'c2-cantilever-tip-deflection',
          name: { es: 'Flecha de un voladizo con carga en la punta', en: 'Tip deflection of an end-loaded cantilever' },
          tex: '\\delta = \\frac{F\\,L^3}{3\\,E\\,I}',
          tags: ['bending', 'beam', 'analytical', 'verification'],
          caption: {
            es: 'Teoría de Euler–Bernoulli: desprecia la deformación por cortante, válida para vigas esbeltas.',
            en: 'Euler–Bernoulli theory: neglects shear deformation, valid for slender beams.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Flecha en la punta', en: 'Tip deflection' }, unit: '\\mathrm{mm}' },
            { sym: 'F', desc: { es: 'Carga en la punta', en: 'Tip load' }, unit: '\\mathrm{N}' },
            { sym: 'L', desc: { es: 'Longitud del voladizo', en: 'Cantilever length' }, unit: '\\mathrm{mm}' },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo 1: el voladizo de referencia', en: 'Example 1: the reference cantilever' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Momento de inercia', en: 'Second moment of area' },
              text: { es: 'Ancho $b = 20$ mm, altura $h = 10$ mm en la dirección de la carga.', en: 'Width $b = 20$ mm, depth $h = 10$ mm in the load direction.' },
              tex: 'I = \\frac{20 \\times 10^3}{12} = 1666.67\\ \\mathrm{mm^4}',
            },
            {
              title: { es: 'Flecha en la punta', en: 'Tip deflection' },
              tex: '\\delta = \\frac{100 \\times 200^3}{3 \\times 200\\,000 \\times 1666.67} = 0.800\\ \\mathrm{mm}',
              text: { es: '0.800 mm es el valor de referencia del curso.', en: '0.800 mm is the course’s reference value.' },
            },
            {
              title: { es: 'Momento y tensión nominal en el empotramiento', en: 'Moment and nominal stress at the wall' },
              tex: 'M = F L = 20\\,000\\ \\mathrm{N\\,mm} \\qquad \\sigma_{\\text{nom}} = \\frac{20\\,000 \\times 5}{1666.67} = 60\\ \\mathrm{MPa}',
              text: { es: 'Es la tensión **nominal** de la teoría de vigas en la sección del empotramiento.', en: 'It is the **nominal** beam-theory stress at the wall section.' },
            },
            {
              title: { es: 'Una sección más útil para comparar', en: 'A more useful section to compare at' },
              text: {
                es: 'A 100 mm del empotramiento, $M = F(L - x) = 100 \\times 100$. Ahí la simulación no tiene perturbaciones de la sujeción.',
                en: 'At 100 mm from the wall, $M = F(L - x) = 100 \\times 100$. There the simulation is free of disturbances from the fixture.',
              },
              tex: '\\sigma(x = 100) = \\frac{10\\,000 \\times 5}{1666.67} = 30\\ \\mathrm{MPa}',
            },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo 2: flexión pura', en: 'Example 2: pure bending' } },
        {
          kind: 'p',
          text: {
            es: 'Una barra de acero de sección 20 × 40 mm (40 mm de altura) se ensaya en flexión de cuatro puntos: dos cargas $P = 2$ kN a $a = 100$ mm de cada apoyo. Entre las cargas no hay cortante y el momento es constante: es **flexión pura**, el caso donde la fórmula de la flexión es más precisa.',
            en: 'A 20 × 40 mm steel bar (40 mm deep) is tested in four-point bending: two loads $P = 2$ kN at $a = 100$ mm from each support. Between the loads there is no shear and the moment is constant: it is **pure bending**, the case where the flexure formula is most accurate.',
          },
        },
        {
          kind: 'math',
          id: 'c2-curvature-moment',
          name: { es: 'Curvatura en flexión', en: 'Curvature in bending' },
          tex: '\\frac{1}{\\rho} = \\frac{M}{E\\,I}, \\qquad \\varepsilon = \\frac{y}{\\rho}',
          tags: ['bending', 'beam'],
          vars: [
            { sym: '\\rho', desc: { es: 'Radio de curvatura del eje neutro', en: 'Radius of curvature of the neutral axis' }, unit: '\\mathrm{mm}' },
            { sym: 'y', desc: { es: 'Distancia al eje neutro', en: 'Distance from the neutral axis' }, unit: '\\mathrm{mm}' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Momento en el tramo central', en: 'Moment in the central span' },
              tex: 'M = P\\,a = 2000 \\times 100 = 200\\,000\\ \\mathrm{N\\,mm}',
              text: { es: 'Cada apoyo reacciona con $P$; el momento sube linealmente hasta la carga y se queda constante.', en: 'Each support reacts with $P$; the moment rises linearly up to the load and then stays constant.' },
            },
            {
              title: { es: 'Sección', en: 'Section' },
              tex: 'I = \\frac{20 \\times 40^3}{12} = 106\\,666.7\\ \\mathrm{mm^4}, \\qquad c = 20\\ \\mathrm{mm}',
              text: { es: 'Altura 40 mm en la dirección de las cargas.', en: '40 mm depth in the load direction.' },
            },
            {
              title: { es: 'Tensión máxima', en: 'Maximum stress' },
              tex: '\\sigma = \\frac{200\\,000 \\times 20}{106\\,666.7} = 37.5\\ \\mathrm{MPa}',
              text: { es: 'Compresión en la fibra superior, tracción en la inferior.', en: 'Compression in the top fibre, tension in the bottom one.' },
            },
            {
              title: { es: 'Radio de curvatura', en: 'Radius of curvature' },
              tex: '\\rho = \\frac{E I}{M} = \\frac{200\\,000 \\times 106\\,666.7}{200\\,000} = 106\\,667\\ \\mathrm{mm} \\approx 107\\ \\mathrm{m}',
              text: {
                es: 'Comprobación cruzada: $\\varepsilon = c/\\rho = 20/106\\,667 = 1.875 \\times 10^{-4}$ y $E\\varepsilon = 37.5$ MPa. ✓',
                en: 'Cross-check: $\\varepsilon = c/\\rho = 20/106\\,667 = 1.875 \\times 10^{-4}$ and $E\\varepsilon = 37.5$ MPa. ✓',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Caso', en: 'Case' },
            { es: 'Flecha máxima', en: 'Maximum deflection' },
            { es: 'Momento máximo', en: 'Maximum moment' },
          ],
          rows: [
            [{ es: 'Voladizo, carga $F$ en la punta', en: 'Cantilever, load $F$ at the tip' }, { es: '$FL^3/(3EI)$', en: '$FL^3/(3EI)$' }, { es: '$FL$', en: '$FL$' }],
            [{ es: 'Voladizo, carga repartida $w$', en: 'Cantilever, distributed load $w$' }, { es: '$wL^4/(8EI)$', en: '$wL^4/(8EI)$' }, { es: '$wL^2/2$', en: '$wL^2/2$' }],
            [{ es: 'Simplemente apoyada, $F$ en el centro', en: 'Simply supported, $F$ at mid-span' }, { es: '$FL^3/(48EI)$', en: '$FL^3/(48EI)$' }, { es: '$FL/4$', en: '$FL/4$' }],
            [{ es: 'Simplemente apoyada, carga repartida $w$', en: 'Simply supported, distributed load $w$' }, { es: '$5wL^4/(384EI)$', en: '$5wL^4/(384EI)$' }, { es: '$wL^2/8$', en: '$wL^2/8$' }],
            [{ es: 'Empotrada en ambos extremos, $F$ en el centro', en: 'Fixed at both ends, $F$ at mid-span' }, { es: '$FL^3/(192EI)$', en: '$FL^3/(192EI)$' }, { es: '$FL/8$', en: '$FL/8$' }],
          ],
          caption: {
            es: 'Formulario mínimo de verificación (Euler–Bernoulli). $w$ en N/mm.',
            en: 'Minimum verification formulary (Euler–Bernoulli). $w$ in N/mm.',
          },
        },
        {
          kind: 'lab',
          lab: 'cantilever',
          preset: { F: 100, L: 200, b: 20, h: 10, E: 200000 },
          caption: {
            es: 'El voladizo de referencia: 0.800 mm. Duplica $F$ (la flecha se duplica), duplica $h$ (se divide entre 8), duplica $L$ (se multiplica por 8).',
            en: 'The reference cantilever: 0.800 mm. Double $F$ (deflection doubles), double $h$ (it divides by 8), double $L$ (it multiplies by 8).',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Comparar el voladizo con SOLIDWORKS', en: 'Comparing the cantilever with SOLIDWORKS' },
          steps: [
            {
              title: { es: 'Empotra la cara del extremo', en: 'Fix the end face' },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
            },
            {
              title: { es: 'Aplica 100 N hacia abajo en la cara de la punta', en: 'Apply 100 N downward on the tip face' },
              text: {
                es: 'Una fuerza repartida en la cara evita la singularidad de una carga en un solo punto.',
                en: 'A force spread over the face avoids the singularity of a load at a single point.',
              },
            },
            {
              title: { es: 'Lee la flecha en la punta y la tensión a media longitud', en: 'Read the tip deflection and the mid-length stress' },
              text: {
                es: 'Compara la flecha con 0.800 mm y la tensión en la fibra superior a 100 mm del empotramiento con 30 MPa.',
                en: 'Compare the deflection with 0.800 mm and the top-fibre stress 100 mm from the wall with 30 MPa.',
              },
              path: { es: ['Simulation', 'Herramientas de resultados', 'Identificar valores'], en: ['Simulation', 'Result Tools', 'Probe'] },
              tiers: ['standard', 'professional', 'premium'],
            },
            {
              title: { es: 'Comprueba la reacción', en: 'Check the reaction' },
              text: { es: 'En Opciones, Fuerza de reacción: debe dar 100 N.', en: 'Under Options, Reaction force: it must give 100 N.' },
              path: { es: ['Resultados', 'Enumerar fuerza resultante'], en: ['Results', 'List Result Force'] },
              tiers: ['standard', 'professional', 'premium'],
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Verificación: relaciones que debes ver', en: 'Verification: relationships you should see' },
          text: {
            es: 'Bajo las mismas hipótesis, duplicar la fuerza duplica la flecha; $\\delta \\propto L^3$ y $\\delta \\propto 1/h^3$. Si la simulación da, por ejemplo, 0.78–0.80 mm, la pequeña diferencia es razonable: el sólido 3D incluye deformación por cortante y efectos locales que la teoría de vigas ignora.',
            en: 'Under the same assumptions, doubling the force doubles the deflection; $\\delta \\propto L^3$ and $\\delta \\propto 1/h^3$. If the simulation gives, say, 0.78–0.80 mm, the small difference is reasonable: the 3-D solid includes shear deformation and local effects that beam theory ignores.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: comparar el máximo del empotramiento con 60 MPa', en: 'Common mistake: comparing the wall peak with 60 MPa' },
          text: {
            es: 'En el borde de una cara con Geometría fija, la tensión de la simulación crece cada vez que refinas la malla: es una **singularidad** del modelo, no una tensión real. No compares ese máximo con los 60 MPa nominales. Compara en una sección alejada (30 MPa a media longitud) o extrapola la distribución lineal.',
            en: 'At the edge of a face with Fixed Geometry, the simulated stress grows every time you refine the mesh: it is a **singularity** of the model, not a real stress. Don’t compare that peak with the nominal 60 MPa. Compare at a section away from it (30 MPa at mid-length) or extrapolate the linear distribution.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Gira la sección: 10 mm de ancho y 20 mm de altura. Predice la flecha antes de calcular (pista: $I$ se multiplica por 4). Luego resuelve el [voladizo de referencia completo](/exercises/c2-cantilever-reference) y el [ejercicio de flexión pura](/exercises/c2-pure-bending).',
            en: 'Rotate the section: 10 mm wide and 20 mm deep. Predict the deflection before computing (hint: $I$ is multiplied by 4). Then work through the [full reference cantilever](/exercises/c2-cantilever-reference) and the [pure-bending exercise](/exercises/c2-pure-bending).',
          },
        },
      ],
      keyTerms: ['second-moment-of-area', 'neutral-axis', 'pure-bending', 'euler-bernoulli-beam', 'stress-singularity'],
      exercises: ['c2-cantilever-reference', 'c2-pure-bending'],
      recap: [
        { es: '$\\sigma = Mc/I$ con $I = bh^3/12$ para un rectángulo; la tensión es lineal en la altura.', en: '$\\sigma = Mc/I$ with $I = bh^3/12$ for a rectangle; stress is linear through the depth.' },
        { es: 'Voladizo de referencia: $I = 1666.67$ mm⁴, $\\delta = 0.800$ mm, $\\sigma_{\\text{nom}} = 60$ MPa, $R = 100$ N, $M = 20\\,000$ N·mm.', en: 'Reference cantilever: $I = 1666.67$ mm⁴, $\\delta = 0.800$ mm, $\\sigma_{\\text{nom}} = 60$ MPa, $R = 100$ N, $M = 20\\,000$ N·mm.' },
        { es: 'En flexión pura el momento es constante y $1/\\rho = M/(EI)$.', en: 'In pure bending the moment is constant and $1/\\rho = M/(EI)$.' },
        { es: 'Compara con la simulación lejos de sujeciones; el máximo en el borde empotrado es singular.', en: 'Compare with the simulation away from fixtures; the peak at the fixed edge is singular.' },
      ],
      deepen: [
        { moduleId: 'elements', lessonId: 'bar-and-beam-elements' },
        { moduleId: 'statics', lessonId: 'stress-singularities' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'matrices',
      title: { es: 'Matrices: lo mínimo para entender [K]{u} = {F}', en: 'Matrices: the minimum to understand [K]{u} = {F}' },
      summary: {
        es: 'Producto de matrices, un sistema de 2 × 2 y otro de 3 × 3 resueltos a mano, simetría, y qué significa físicamente una matriz singular.',
        en: 'Matrix products, a 2 × 2 and a 3 × 3 system solved by hand, symmetry, and what a singular matrix means physically.',
      },
      minutes: 24,
      hook: {
        es: 'Todo estudio de SOLIDWORKS termina resolviendo un sistema $[K]\\{u\\}=\\{F\\}$ con miles de ecuaciones. ¿Qué significa que ese sistema “no tenga solución”, y por qué casi siempre es culpa de los apoyos?',
        en: 'Every SOLIDWORKS study ends up solving a system $[K]\\{u\\}=\\{F\\}$ with thousands of equations. What does it mean for that system to “have no solution”, and why is it almost always the supports’ fault?',
      },
      objectives: [
        { es: 'Multiplicas una matriz por un vector y dos matrices entre sí.', en: 'You can multiply a matrix by a vector and two matrices together.' },
        { es: 'Resuelves a mano sistemas de 2 × 2 y 3 × 3 por eliminación.', en: 'You can solve 2 × 2 and 3 × 3 systems by hand by elimination.' },
        { es: 'Reconoces una matriz simétrica y una singular.', en: 'You can recognise a symmetric and a singular matrix.' },
        { es: 'Explicas el significado físico de una matriz de rigidez singular.', en: 'You can explain the physical meaning of a singular stiffness matrix.' },
      ],
      prerequisites: [
        { es: 'Resolver dos ecuaciones con dos incógnitas por sustitución.', en: 'Solving two equations in two unknowns by substitution.' },
      ],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En el MEF, las incógnitas (los desplazamientos de los nodos) se ordenan en un vector $\\{u\\}$, las fuerzas en otro vector $\\{F\\}$, y la rigidez de la estructura en una matriz cuadrada $[K]$. Resolver la estructura es resolver un sistema lineal:',
            en: 'In FEM, the unknowns (the nodal displacements) are stacked in a vector $\\{u\\}$, the forces in another vector $\\{F\\}$, and the structure’s stiffness in a square matrix $[K]$. Solving the structure means solving a linear system:',
          },
        },
        {
          kind: 'math',
          id: 'c2-linear-system',
          name: { es: 'Sistema de equilibrio del MEF', en: 'FEM equilibrium system' },
          tex: '[K]\\{u\\} = \\{F\\}',
          tags: ['fem', 'stiffness', 'linear-algebra'],
          caption: {
            es: 'Una ecuación de equilibrio por cada grado de libertad. En un resorte, $k\\,u = F$; en el MEF, lo mismo con matrices.',
            en: 'One equilibrium equation per degree of freedom. For a spring, $k\\,u = F$; in FEM, the same with matrices.',
          },
          vars: [
            { sym: '[K]', desc: { es: 'Matriz de rigidez (cuadrada, simétrica)', en: 'Stiffness matrix (square, symmetric)' }, unit: '\\mathrm{N/mm}' },
            { sym: '\\{u\\}', desc: { es: 'Vector de desplazamientos nodales', en: 'Nodal displacement vector' }, unit: '\\mathrm{mm}' },
            { sym: '\\{F\\}', desc: { es: 'Vector de fuerzas nodales', en: 'Nodal force vector' }, unit: '\\mathrm{N}' },
          ],
        },
        { kind: 'h', text: { es: 'Producto de matrices', en: 'Matrix products' } },
        {
          kind: 'p',
          text: {
            es: 'Cada componente del resultado es una fila por una columna: multiplicas término a término y sumas. El producto de matrices **no es conmutativo**: en general $AB \\neq BA$.',
            en: 'Each entry of the result is a row times a column: multiply term by term and add. The matrix product is **not commutative**: in general $AB \\neq BA$.',
          },
        },
        {
          kind: 'math',
          tex: '\\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}\\begin{Bmatrix} 4 \\\\ 5 \\end{Bmatrix} = \\begin{Bmatrix} 2\\cdot4 + 1\\cdot5 \\\\ 1\\cdot4 + 3\\cdot5 \\end{Bmatrix} = \\begin{Bmatrix} 13 \\\\ 19 \\end{Bmatrix} \\qquad \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}\\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 & 5 \\\\ 1 & 5 \\end{bmatrix} \\neq \\begin{bmatrix} 4 & 7 \\\\ 1 & 3 \\end{bmatrix}',
          caption: {
            es: 'Izquierda: matriz por vector. Derecha: $AB$ y $BA$ son distintos.',
            en: 'Left: matrix times vector. Right: $AB$ and $BA$ differ.',
          },
        },
        { kind: 'h', text: { es: 'Un sistema de 2 × 2 a mano', en: 'A 2 × 2 system by hand' } },
        {
          kind: 'p',
          text: {
            es: 'Este sistema sale de dos resortes en serie ($k_1 = 1000$ y $k_2 = 2000$ N/mm) con el primero sujeto a una pared y 500 N en el extremo libre. Cómo se construye la matriz lo verás en el Módulo 5; aquí solo la resolvemos.',
            en: 'This system comes from two springs in series ($k_1 = 1000$ and $k_2 = 2000$ N/mm), the first attached to a wall and 500 N at the free end. How the matrix is built is covered in Module 5; here we just solve it.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'El sistema', en: 'The system' },
              tex: '\\begin{bmatrix} 3000 & -2000 \\\\ -2000 & 2000 \\end{bmatrix}\\begin{Bmatrix} u_1 \\\\ u_2 \\end{Bmatrix} = \\begin{Bmatrix} 0 \\\\ 500 \\end{Bmatrix}',
              text: { es: 'Unidades: N/mm, mm y N.', en: 'Units: N/mm, mm and N.' },
            },
            {
              title: { es: 'Elimina $u_1$', en: 'Eliminate $u_1$' },
              text: {
                es: 'De la primera ecuación, $u_1 = \\tfrac{2}{3}u_2$. Sustituye en la segunda.',
                en: 'From the first equation, $u_1 = \\tfrac{2}{3}u_2$. Substitute into the second.',
              },
              tex: '-2000\\cdot\\tfrac{2}{3}u_2 + 2000\\,u_2 = 500 \\;\\Rightarrow\\; 666.7\\,u_2 = 500 \\;\\Rightarrow\\; u_2 = 0.75\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Vuelve atrás', en: 'Back-substitute' },
              tex: 'u_1 = \\tfrac{2}{3} \\times 0.75 = 0.50\\ \\mathrm{mm}',
              text: {
                es: 'Comprobación física: el primer resorte lleva 500 N, $500/1000 = 0.5$ mm ✓; el segundo también, $500/2000 = 0.25$ mm más ✓.',
                en: 'Physical check: the first spring carries 500 N, $500/1000 = 0.5$ mm ✓; the second too, $500/2000 = 0.25$ mm more ✓.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'Un sistema de 3 × 3 por eliminación', en: 'A 3 × 3 system by elimination' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'El sistema', en: 'The system' },
              tex: '1000\\begin{bmatrix} 2 & -1 & 0 \\\\ -1 & 2 & -1 \\\\ 0 & -1 & 1 \\end{bmatrix}\\begin{Bmatrix} u_1 \\\\ u_2 \\\\ u_3 \\end{Bmatrix} = \\begin{Bmatrix} 0 \\\\ 0 \\\\ 600 \\end{Bmatrix}',
              text: {
                es: 'Tres resortes iguales de 1000 N/mm en serie, sujetos a una pared, con 600 N en el extremo. Divide todo entre 1000: el lado derecho queda $\\{0,\\ 0,\\ 0.6\\}$.',
                en: 'Three identical 1000 N/mm springs in series, attached to a wall, with 600 N at the end. Divide everything by 1000: the right-hand side becomes $\\{0,\\ 0,\\ 0.6\\}$.',
              },
            },
            {
              title: { es: 'Eliminación hacia adelante', en: 'Forward elimination' },
              text: {
                es: 'Fila 2 + ½ fila 1: $1.5u_2 - u_3 = 0$. Luego fila 3 + (1/1.5) fila 2: $(1 - 0.667)u_3 = 0.6$.',
                en: 'Row 2 + ½ row 1: $1.5u_2 - u_3 = 0$. Then row 3 + (1/1.5) row 2: $(1 - 0.667)u_3 = 0.6$.',
              },
              tex: '0.3333\\,u_3 = 0.6 \\;\\Rightarrow\\; u_3 = 1.8\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Sustitución hacia atrás', en: 'Back substitution' },
              tex: 'u_2 = \\frac{u_3}{1.5} = 1.2\\ \\mathrm{mm}, \\qquad u_1 = \\frac{u_2}{2} = 0.6\\ \\mathrm{mm}',
              text: {
                es: 'Cada resorte se estira 0.6 mm: lleva los mismos 600 N, como debe ser en serie.',
                en: 'Each spring stretches 0.6 mm: it carries the same 600 N, as it must in series.',
              },
            },
            {
              title: { es: 'Verifica sustituyendo', en: 'Verify by substitution' },
              text: { es: 'Multiplica $[K]$ por la solución y recupera $\\{F\\}$. Este es el control que hace un solver con el residuo.', en: 'Multiply $[K]$ by the solution and recover $\\{F\\}$. This is the check a solver does with the residual.' },
              tex: '1000\\,(2\\cdot0.6 - 1.2) = 0, \\quad 1000\\,(-0.6 + 2.4 - 1.8) = 0, \\quad 1000\\,(-1.2 + 1.8) = 600\\ \\checkmark',
            },
          ],
        },
        { kind: 'h', text: { es: 'Simetría y matrices singulares', en: 'Symmetry and singular matrices' } },
        {
          kind: 'p',
          text: {
            es: 'Las matrices de rigidez son **simétricas**: $K_{ij} = K_{ji}$. Físicamente, la fuerza que aparece en el nodo $i$ al mover el nodo $j$ es igual a la que aparece en $j$ al mover $i$ (reciprocidad). Fíjate que las dos matrices anteriores lo son.',
            en: 'Stiffness matrices are **symmetric**: $K_{ij} = K_{ji}$. Physically, the force that appears at node $i$ when you move node $j$ equals the one at $j$ when you move $i$ (reciprocity). Notice both matrices above are.',
          },
        },
        {
          kind: 'math',
          id: 'c2-free-spring-singular',
          name: { es: 'Matriz de un resorte libre (singular)', en: 'Matrix of a free spring (singular)' },
          tex: '[K] = \\begin{bmatrix} k & -k \\\\ -k & k \\end{bmatrix}, \\qquad \\det[K] = k^2 - k^2 = 0',
          tags: ['stiffness', 'linear-algebra', 'rigid-body'],
          caption: {
            es: 'Cualquier desplazamiento igual de los dos nodos, $u_1 = u_2 = c$, da fuerzas nulas: el resorte se traslada sin deformarse.',
            en: 'Any equal displacement of both nodes, $u_1 = u_2 = c$, gives zero forces: the spring translates without deforming.',
          },
          vars: [
            { sym: 'k', desc: { es: 'Rigidez del resorte', en: 'Spring stiffness' }, unit: '\\mathrm{N/mm}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Una matriz con determinante cero es **singular**: el sistema no tiene solución única. En el MEF esto casi siempre significa algo físico: **faltan apoyos** y la pieza puede moverse como cuerpo rígido, o hay partes que no están conectadas. Basta fijar $u_1 = 0$ para quitar ese movimiento: queda $k\\,u_2 = F$, que sí tiene solución.',
            en: 'A matrix with zero determinant is **singular**: the system has no unique solution. In FEM this almost always means something physical: **supports are missing** and the part can move as a rigid body, or some parts aren’t connected. Fixing $u_1 = 0$ removes that motion: what remains is $k\\,u_2 = F$, which does have a solution.',
          },
        },
        {
          kind: 'lab',
          lab: 'boundary-conditions',
          caption: {
            es: 'Quita apoyos hasta que la matriz se vuelva singular y observa qué movimiento de cuerpo rígido queda libre.',
            en: 'Remove supports until the matrix becomes singular and see which rigid-body motion is left free.',
          },
        },
        {
          kind: 'p',
          text: {
            es: '**En SOLIDWORKS** nunca ves $[K]$: el solver la arma y la resuelve por ti (puedes elegir entre solvers directos e iterativos, como FFEPlus). Lo que sí ves es la consecuencia de una matriz singular: el estudio falla o advierte que el modelo es inestable o no está suficientemente restringido. Cuando aparezca ese mensaje, revisa las sujeciones y las conexiones antes que la malla.',
            en: '**In SOLIDWORKS** you never see $[K]$: the solver builds and solves it for you (you can choose between direct and iterative solvers, such as FFEPlus). What you do see is the consequence of a singular matrix: the study fails or warns that the model is unstable or insufficiently constrained. When that message appears, check the fixtures and connections before the mesh.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: “arreglar” una matriz singular empotrándolo todo', en: 'Common mistake: “fixing” a singular matrix by fixing everything' },
          text: {
            es: 'Para quitar el movimiento de cuerpo rígido basta con restringir los movimientos rígidos (en 3D, seis), no todo. Añadir sujeciones de más hace que el sistema tenga solución, pero de un modelo más rígido que la realidad. Restringe lo justo y explica por qué.',
            en: 'To remove rigid-body motion you only need to restrain the rigid movements (six in 3-D), not everything. Adding extra fixtures makes the system solvable, but for a model stiffer than reality. Restrain just enough and explain why.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Resuelve el [sistema de 3 × 3 con resortes distintos](/exercises/c2-solve-3x3) y el [resorte libre](/exercises/c2-singular-spring). Después, haz el cuestionario del módulo.',
            en: 'Solve the [3 × 3 system with different springs](/exercises/c2-solve-3x3) and the [free spring](/exercises/c2-singular-spring). Then take the module quiz.',
          },
        },
        { kind: 'quiz', quiz: 'c2-quiz' },
      ],
      keyTerms: ['stiffness-matrix', 'singular-matrix', 'rigid-body-motion', 'over-constraint'],
      exercises: ['c2-solve-3x3', 'c2-singular-spring'],
      recap: [
        { es: '$[K]\\{u\\}=\\{F\\}$: una ecuación de equilibrio por grado de libertad.', en: '$[K]\\{u\\}=\\{F\\}$: one equilibrium equation per degree of freedom.' },
        { es: 'Fila por columna; en general $AB \\neq BA$.', en: 'Row times column; in general $AB \\neq BA$.' },
        { es: 'Eliminación hacia adelante y sustitución hacia atrás; verifica sustituyendo.', en: 'Forward elimination and back substitution; verify by substituting.' },
        { es: '$[K]$ es simétrica. Si es singular, faltan apoyos o conexiones: hay movimiento de cuerpo rígido.', en: '$[K]$ is symmetric. If it is singular, supports or connections are missing: there is rigid-body motion.' },
      ],
      deepen: [
        { moduleId: 'formulation', lessonId: 'global-assembly' },
        { moduleId: 'formulation', lessonId: 'element-stiffness-matrix' },
      ],
    },
  ],
}
