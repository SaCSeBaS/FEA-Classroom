import type { Exercise } from '../types'

/** Exercises for course module 6 (`first-simulation`). Ids are global — prefix them `c6-`. */
export const firstSimulationExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'c6-reference-solution',
    moduleId: 'first-simulation',
    lessonId: 'model-and-study',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 12,
    title: { es: 'La referencia analítica del voladizo', en: 'The cantilever’s analytical reference' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Antes de abrir SOLIDWORKS calcula a mano todo lo que vas a comparar: la deflexión del extremo, la tensión nominal de flexión en el empotramiento y a media luz, y las reacciones. Es la práctica modelo del curso.',
          en: 'Before you open SOLIDWORKS, work out by hand everything you are going to compare: the tip deflection, the nominal bending stress at the root and at mid-span, and the reactions. This is the course’s model practice.',
        },
      },
      { kind: 'figure', diagram: 'c6-cantilever-setup' },
    ],
    given: [
      { sym: 'L', value: '200\\,\\text{mm}', desc: { es: 'Longitud', en: 'Length' } },
      { sym: 'b', value: '20\\,\\text{mm}', desc: { es: 'Ancho de la sección', en: 'Section width' } },
      { sym: 'h', value: '10\\,\\text{mm}', desc: { es: 'Altura de la sección (en la dirección de la carga)', en: 'Section depth (in the load direction)' } },
      { sym: 'F', value: '100\\,\\text{N}', desc: { es: 'Fuerza en el extremo libre', en: 'Force at the free end' } },
      { sym: 'E', value: '200\\,000\\,\\text{MPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: '\\nu', value: '0.30', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' } },
    ],
    find: {
      es: '$I$, $\\delta$ en el extremo, $\\sigma$ nominal en $x = 0$ y en $x = 100\\ \\mathrm{mm}$, y las reacciones $R$ y $M$ en el empotramiento.',
      en: '$I$, the tip $\\delta$, the nominal $\\sigma$ at $x = 0$ and at $x = 100\\ \\mathrm{mm}$, and the root reactions $R$ and $M$.',
    },
    answer: {
      es: '$I = 1\\,666.67\\ \\mathrm{mm^4}$, $\\delta = 0.800\\ \\mathrm{mm}$, $\\sigma_0 = 60\\ \\mathrm{MPa}$, $\\sigma_{100} = 30\\ \\mathrm{MPa}$, $R = 100\\ \\mathrm{N}$, $M = 20\\,000\\ \\mathrm{N\\cdot mm}$.',
      en: '$I = 1\\,666.67\\ \\mathrm{mm^4}$, $\\delta = 0.800\\ \\mathrm{mm}$, $\\sigma_0 = 60\\ \\mathrm{MPa}$, $\\sigma_{100} = 30\\ \\mathrm{MPa}$, $R = 100\\ \\mathrm{N}$, $M = 20\\,000\\ \\mathrm{N\\cdot mm}$.',
    },
    steps: [
      {
        title: { es: 'Momento de inercia de la sección', en: 'Second moment of area' },
        text: {
          es: 'La carga es vertical, así que la altura que cuenta es $h = 10\\ \\mathrm{mm}$ (la dimensión en la dirección de la carga). Trabajamos en N, mm y MPa: así $E$ entra como 200 000 y no hay potencias de diez que perder.',
          en: 'The load is vertical, so the depth that matters is $h = 10\\ \\mathrm{mm}$ (the dimension in the load direction). We work in N, mm and MPa: $E$ goes in as 200 000 and there are no powers of ten to lose.',
        },
        tex: 'I = \\frac{b h^3}{12} = \\frac{20 \\times 10^3}{12} = 1\\,666.67\\ \\mathrm{mm^4}',
      },
      {
        title: { es: 'Deflexión del extremo (Euler-Bernoulli)', en: 'Tip deflection (Euler–Bernoulli)' },
        text: {
          es: 'La fórmula clásica del voladizo con carga en el extremo. Comprueba el orden de magnitud: $\\delta/L = 0.004$, muy pequeño, así que la hipótesis de pequeños desplazamientos se cumple.',
          en: 'The classic formula for an end-loaded cantilever. Check the order of magnitude: $\\delta/L = 0.004$, very small, so the small-displacement assumption holds.',
        },
        tex: '\\delta = \\frac{F L^3}{3 E I} = \\frac{100 \\times 200^3}{3 \\times 200\\,000 \\times 1\\,666.67} = 0.800\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Reacciones por equilibrio', en: 'Reactions from equilibrium' },
        text: {
          es: 'El empotramiento debe equilibrar la fuerza y su momento. Estos dos números son la comprobación más barata del modelo de SOLIDWORKS.',
          en: 'The built-in end must balance the force and its moment. These two numbers are the cheapest check on the SOLIDWORKS model.',
        },
        tex: 'R = F = 100\\ \\mathrm{N} \\qquad M = F L = 100 \\times 200 = 20\\,000\\ \\mathrm{N\\cdot mm}',
      },
      {
        title: { es: 'Tensión nominal en el empotramiento', en: 'Nominal stress at the root' },
        text: {
          es: 'Con $c = h/2 = 5\\ \\mathrm{mm}$. Es tracción en la fibra superior y compresión en la inferior. Es un valor **nominal**: el modelo sólido no lo reproduce justo en el borde empotrado, donde hay una singularidad.',
          en: 'With $c = h/2 = 5\\ \\mathrm{mm}$. It is tension on the top fibre and compression on the bottom one. It is a **nominal** value: the solid model does not reproduce it right at the fixed edge, where there is a singularity.',
        },
        tex: '\\sigma_{0} = \\frac{M c}{I} = \\frac{20\\,000 \\times 5}{1\\,666.67} = 60\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Tensión nominal a media luz', en: 'Nominal stress at mid-span' },
        text: {
          es: 'A $x = 100\\ \\mathrm{mm}$ del empotramiento el momento es $F(L - x)$. Esta sección está lejos del apoyo y de la carga (principio de Saint-Venant), así que es donde el sólido 3D y la viga deben coincidir: **compara aquí**.',
          en: 'At $x = 100\\ \\mathrm{mm}$ from the root the moment is $F(L - x)$. This section is far from both the support and the load (Saint-Venant’s principle), so it is where the 3D solid and the beam must agree: **compare here**.',
        },
        tex: '\\sigma_{100} = \\frac{F (L - x)\\, c}{I} = \\frac{100 \\times 100 \\times 5}{1\\,666.67} = 30\\ \\mathrm{MPa}',
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'c6-convergence-table',
    moduleId: 'first-simulation',
    lessonId: 'verify-and-report',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 12,
    title: { es: 'Leer una tabla de convergencia (datos ilustrativos)', en: 'Reading a convergence table (illustrative data)' },
    statement: [
      {
        kind: 'callout',
        tone: 'warning',
        title: { es: 'Datos ilustrativos', en: 'Illustrative data' },
        text: {
          es: 'Los valores de esta tabla son **hipotéticos, con finalidad didáctica**: no son resultados de un solver. Sirven para practicar el cálculo del error y la decisión de aceptación; tus números saldrán de tu propio estudio.',
          en: 'The values in this table are **hypothetical, for teaching**: they are not solver results. They are for practising the error calculation and the acceptance decision; your numbers will come from your own study.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Tamaño $h$ (mm)', en: 'Size $h$ (mm)' },
          { es: 'Elementos (ilustrativo)', en: 'Elements (illustrative)' },
          { es: '$\\delta$ (mm, ilustrativo)', en: '$\\delta$ (mm, illustrative)' },
        ],
        rows: [
          [{ es: '20', en: '20' }, { es: '120', en: '120' }, { es: '0.700', en: '0.700' }],
          [{ es: '10', en: '10' }, { es: '540', en: '540' }, { es: '0.770', en: '0.770' }],
          [{ es: '5', en: '5' }, { es: '3 200', en: '3,200' }, { es: '0.792', en: '0.792' }],
          [{ es: '2.5', en: '2.5' }, { es: '18 500', en: '18,500' }, { es: '0.799', en: '0.799' }],
        ],
        caption: {
          es: 'Valores ilustrativos de la deflexión del extremo frente al tamaño nominal de elemento.',
          en: 'Illustrative tip deflections against nominal element size.',
        },
      },
    ],
    find: {
      es: 'El error frente a la referencia de 0.800 mm en cada fila, la variación entre refinamientos sucesivos y la malla que aceptarías con la tolerancia docente de 2 %.',
      en: 'The error against the 0.800 mm reference in each row, the change between successive refinements, and the mesh you would accept with the 2 % teaching tolerance.',
    },
    answer: {
      es: 'Errores: 12.50 %, 3.75 %, 1.00 % y 0.125 %. Variaciones: 9.09 %, 2.78 % y 0.88 %. Se acepta la malla de 2.5 mm (primera variación ≤ 2 %), con datos ilustrativos.',
      en: 'Errors: 12.50 %, 3.75 %, 1.00 % and 0.125 %. Changes: 9.09 %, 2.78 % and 0.88 %. The 2.5 mm mesh is accepted (first change ≤ 2 %), with illustrative data.',
    },
    steps: [
      {
        title: { es: 'Error frente a la referencia', en: 'Error against the reference' },
        text: {
          es: 'Aplica la métrica a cada fila: 12.50 %, 3.75 %, 1.00 % y 0.125 %. Fíjate en que el valor se acerca a la referencia **por debajo**: un modelo de desplazamientos es más rígido que la realidad matemática que aproxima.',
          en: 'Apply the metric to each row: 12.50 %, 3.75 %, 1.00 % and 0.125 %. Note that the value approaches the reference **from below**: a displacement-based model is stiffer than the mathematical reality it approximates.',
        },
        tex: 'e = 100\\,\\frac{|0.792 - 0.800|}{0.800} = 1.00\\ \\%',
      },
      {
        title: { es: 'Variación entre refinamientos', en: 'Change between refinements' },
        text: {
          es: 'Esta comprobación no necesita referencia, y es la que podrás hacer en problemas reales sin fórmula. Entre 20 y 10 mm: 9.09 %; entre 10 y 5 mm: 2.78 %; entre 5 y 2.5 mm: 0.88 %.',
          en: 'This check needs no reference, and it is the one you can still make on real problems without a formula. From 20 to 10 mm: 9.09 %; from 10 to 5 mm: 2.78 %; from 5 to 2.5 mm: 0.88 %.',
        },
        tex: '\\Delta_k = 100\\,\\frac{|q_k - q_{k-1}|}{|q_k|} = 100\\,\\frac{|0.799 - 0.792|}{0.799} = 0.88\\ \\%',
      },
      {
        title: { es: 'Decisión', en: 'Decision' },
        text: {
          es: 'Con la tolerancia docente de 2 % entre dos refinamientos, el par 5 → 2.5 mm es el primero que la cumple: reportas $\\delta \\approx 0.799\\ \\mathrm{mm}$ con la malla de 2.5 mm. La tolerancia es un acuerdo de la práctica, no un criterio universal de diseño.',
          en: 'With the 2 % teaching tolerance between two refinements, the 5 → 2.5 mm pair is the first to meet it: you report $\\delta \\approx 0.799\\ \\mathrm{mm}$ with the 2.5 mm mesh. The tolerance is an agreement for this practice, not a universal design criterion.',
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'c6-units-trap',
    moduleId: 'first-simulation',
    lessonId: 'model-and-study',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 8,
    title: { es: 'La trampa GPa / MPa', en: 'The GPa / MPa trap' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un compañero modela el voladizo de la práctica. En el cuadro de material, con las unidades en N/mm² (MPa), escribe **200** para el módulo elástico porque «el acero tiene 200». Su deflexión en el extremo sale cerca de 800 mm, y la tensión a media luz sale correcta. ¿Qué pasó y cómo lo habría detectado antes?',
          en: 'A classmate models the practice cantilever. In the material dialog, with units set to N/mm² (MPa), they type **200** for the elastic modulus because “steel is 200”. Their tip deflection comes out near 800 mm, and the mid-span stress comes out right. What happened, and how could they have caught it sooner?',
        },
      },
    ],
    find: {
      es: 'La deflexión que da $E = 200\\ \\mathrm{MPa}$, por qué la tensión no delata el error y qué control lo habría detectado.',
      en: 'The deflection that $E = 200\\ \\mathrm{MPa}$ gives, why the stress does not reveal the mistake, and which check would have caught it.',
    },
    answer: {
      es: '$\\delta = 800\\ \\mathrm{mm}$ (mil veces la referencia); la tensión no cambia porque no depende de $E$. Lo delata el orden de magnitud del desplazamiento ($\\delta/L = 4$).',
      en: '$\\delta = 800\\ \\mathrm{mm}$ (a thousand times the reference); the stress does not change because it does not depend on $E$. The order of magnitude of the displacement gives it away ($\\delta/L = 4$).',
    },
    steps: [
      {
        title: { es: 'La deflexión con el módulo equivocado', en: 'The deflection with the wrong modulus' },
        text: {
          es: '200 GPa son 200 000 MPa. Escribir 200 en un campo en MPa hace la viga **mil veces** más flexible.',
          en: '200 GPa is 200 000 MPa. Typing 200 into a field in MPa makes the beam **a thousand times** more flexible.',
        },
        tex: '\\delta = \\frac{100 \\times 200^3}{3 \\times 200 \\times 1\\,666.67} = 800\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Por qué la tensión no cambia', en: 'Why the stress does not change' },
        text: {
          es: 'El voladizo es isostático: las reacciones y los momentos salen solo del equilibrio, y $\\sigma = Mc/I$ no depende de $E$. Por eso **revisar solo el mapa de tensiones no detecta este error**.',
          en: 'The cantilever is statically determinate: reactions and moments come from equilibrium alone, and $\\sigma = Mc/I$ does not depend on $E$. That is why **checking only the stress plot does not catch this mistake**.',
        },
      },
      {
        title: { es: 'El control que lo detecta', en: 'The check that catches it' },
        text: {
          es: 'El orden de magnitud del desplazamiento: 800 mm en una viga de 200 mm ($\\delta/L = 4$) es absurdo para un estudio lineal de pequeños desplazamientos. Además, anotar $E$ con su unidad y su fuente en la ficha del estudio, antes de ejecutar, evita el error de raíz.',
          en: 'The order of magnitude of the displacement: 800 mm on a 200 mm beam ($\\delta/L = 4$) is absurd for a linear small-displacement study. On top of that, writing $E$ down with its unit and source on the study sheet, before running, prevents the mistake at the root.',
        },
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'c6-deeper-beam',
    moduleId: 'first-simulation',
    lessonId: 'verify-and-report',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 8,
    title: { es: 'Predice antes de resolver: viga el doble de alta', en: 'Predict before you solve: a beam twice as deep' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Cambias la altura de la sección de la práctica de $h = 10$ a $h = 20\\ \\mathrm{mm}$ (mismo $b$, $L$, $F$ y material). **Antes de ejecutar**, predice la deflexión del extremo y la tensión nominal en el empotramiento y a media luz. Luego compruébalo en SOLIDWORKS o en el laboratorio del voladizo.',
          en: 'You change the practice section depth from $h = 10$ to $h = 20\\ \\mathrm{mm}$ (same $b$, $L$, $F$ and material). **Before running**, predict the tip deflection and the nominal stress at the root and at mid-span. Then check it in SOLIDWORKS or in the cantilever lab.',
        },
      },
    ],
    find: { es: '$\\delta$, $\\sigma_0$ y $\\sigma_{100}$ con $h = 20\\ \\mathrm{mm}$.', en: '$\\delta$, $\\sigma_0$ and $\\sigma_{100}$ with $h = 20\\ \\mathrm{mm}$.' },
    hints: [
      { es: '¿Cómo depende $I$ de $h$? ¿Y $c$?', en: 'How does $I$ depend on $h$? And $c$?' },
      { es: '$I$ crece con $h^3$, así que $\\delta \\propto 1/h^3$. La tensión $Mc/I$ va como $h/h^3 = 1/h^2$.', en: '$I$ grows as $h^3$, so $\\delta \\propto 1/h^3$. The stress $Mc/I$ goes as $h/h^3 = 1/h^2$.' },
      { es: 'Duplicar $h$ divide $\\delta$ entre 8 y la tensión entre 4.', en: 'Doubling $h$ divides $\\delta$ by 8 and the stress by 4.' },
    ],
    answer: {
      es: '$I = 13\\,333.3\\ \\mathrm{mm^4}$, $\\delta = 0.100\\ \\mathrm{mm}$, $\\sigma_0 = 15\\ \\mathrm{MPa}$, $\\sigma_{100} = 7.5\\ \\mathrm{MPa}$. Las reacciones no cambian: 100 N y 20 000 N·mm.',
      en: '$I = 13\\,333.3\\ \\mathrm{mm^4}$, $\\delta = 0.100\\ \\mathrm{mm}$, $\\sigma_0 = 15\\ \\mathrm{MPa}$, $\\sigma_{100} = 7.5\\ \\mathrm{MPa}$. The reactions do not change: 100 N and 20 000 N·mm.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'c6-aluminium-beam',
    moduleId: 'first-simulation',
    lessonId: 'model-and-study',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 6,
    title: { es: 'Cambiar el material: aluminio', en: 'Change the material: aluminium' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Repites la práctica con un aluminio de $E = 70\\,000\\ \\mathrm{MPa}$ y $\\nu = 0.33$ (registra siempre la fuente de las propiedades que uses). Predice qué cambia y qué no.',
          en: 'You repeat the practice with an aluminium of $E = 70\\,000\\ \\mathrm{MPa}$ and $\\nu = 0.33$ (always record the source of the properties you use). Predict what changes and what does not.',
        },
      },
    ],
    find: { es: 'La deflexión del extremo y la tensión nominal a media luz.', en: 'The tip deflection and the nominal stress at mid-span.' },
    hints: [
      { es: '¿En qué fórmulas aparece $E$?', en: 'Which formulas contain $E$?' },
      { es: '$\\delta \\propto 1/E$; la tensión de un voladizo isostático no depende de $E$ ni de $\\nu$.', en: '$\\delta \\propto 1/E$; the stress in a statically determinate cantilever depends on neither $E$ nor $\\nu$.' },
    ],
    answer: {
      es: '$\\delta = 0.800 \\times 200\\,000 / 70\\,000 = 2.29\\ \\mathrm{mm}$. La tensión a media luz sigue siendo 30 MPa (y la nominal en el empotramiento, 60 MPa).',
      en: '$\\delta = 0.800 \\times 200\\,000 / 70\\,000 = 2.29\\ \\mathrm{mm}$. The mid-span stress is still 30 MPa (and the nominal root stress, 60 MPa).',
    },
    answerTex: '\\delta = 2.29\\ \\mathrm{mm}, \\quad \\sigma_{100} = 30\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c6-moment-from-probe',
    moduleId: 'first-simulation',
    lessonId: 'verify-and-report',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 10,
    title: { es: 'Comprobar el momento a partir de un sondeo', en: 'Checking the moment from a probe' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Con elementos sólidos, SOLIDWORKS no te da el momento flector de una sección como un número directo. Supón que sondeas la tensión normal $\\sigma_x$ en la fibra superior a $x = 50\\ \\mathrm{mm}$ del empotramiento y lees **45 MPa** (lectura hipotética para el ejercicio). ¿Es coherente con el equilibrio?',
          en: 'With solid elements, SOLIDWORKS does not hand you a section’s bending moment as a single number. Suppose you probe the normal stress $\\sigma_x$ on the top fibre at $x = 50\\ \\mathrm{mm}$ from the root and read **45 MPa** (a hypothetical reading for this exercise). Is it consistent with equilibrium?',
        },
      },
    ],
    find: { es: 'El momento implícito en la lectura y el que exige el equilibrio en esa sección.', en: 'The moment implied by the reading and the one equilibrium requires at that section.' },
    hints: [
      { es: 'Despeja $M$ de $\\sigma = Mc/I$.', en: 'Solve $\\sigma = Mc/I$ for $M$.' },
      { es: 'Por equilibrio del tramo libre, $M(x) = F(L - x)$.', en: 'From equilibrium of the free segment, $M(x) = F(L - x)$.' },
    ],
    answer: {
      es: '$M = \\sigma I / c = 45 \\times 1\\,666.67 / 5 = 15\\,000\\ \\mathrm{N\\cdot mm}$, igual a $F(L - x) = 100 \\times 150 = 15\\,000\\ \\mathrm{N\\cdot mm}$: coherente.',
      en: '$M = \\sigma I / c = 45 \\times 1\\,666.67 / 5 = 15\\,000\\ \\mathrm{N\\cdot mm}$, equal to $F(L - x) = 100 \\times 150 = 15\\,000\\ \\mathrm{N\\cdot mm}$: consistent.',
    },
    answerTex: 'M = 15\\,000\\ \\mathrm{N\\cdot mm}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'c6-shear-short-beam',
    moduleId: 'first-simulation',
    lessonId: 'mesh-run-results',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 12,
    title: { es: 'Cuándo importa la deformación por cortante', en: 'When shear deformation matters' },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'La teoría de Euler-Bernoulli ignora la deformación por cortante; un modelo sólido 3D la incluye. Una estimación de Timoshenko añade $\\delta_s = FL/(\\kappa G A)$ con $\\kappa = 5/6$ para sección rectangular y $G = E / [2(1 + \\nu)]$. Calcula qué porcentaje añade a la deflexión de flexión con $L = 200\\ \\mathrm{mm}$ y con $L = 50\\ \\mathrm{mm}$ (misma sección, carga y material).',
          en: 'Euler–Bernoulli theory ignores shear deformation; a 3D solid model includes it. A Timoshenko estimate adds $\\delta_s = FL/(\\kappa G A)$ with $\\kappa = 5/6$ for a rectangular section and $G = E / [2(1 + \\nu)]$. Work out what percentage it adds to the bending deflection with $L = 200\\ \\mathrm{mm}$ and with $L = 50\\ \\mathrm{mm}$ (same section, load and material).',
        },
      },
    ],
    find: { es: '$\\delta_s / \\delta_b$ en % para los dos largos.', en: '$\\delta_s / \\delta_b$ in % for both lengths.' },
    hints: [
      { es: '$G = 200\\,000 / 2.6 = 76\\,923\\ \\mathrm{MPa}$ y $A = 200\\ \\mathrm{mm^2}$.', en: '$G = 200\\,000 / 2.6 = 76\\,923\\ \\mathrm{MPa}$ and $A = 200\\ \\mathrm{mm^2}$.' },
      { es: '$\\delta_b$ va con $L^3$ y $\\delta_s$ con $L$: su cociente va con $1/L^2$.', en: '$\\delta_b$ scales with $L^3$ and $\\delta_s$ with $L$: their ratio scales as $1/L^2$.' },
      { es: 'Con $L = 50$: $\\delta_b = 0.0125\\ \\mathrm{mm}$.', en: 'With $L = 50$: $\\delta_b = 0.0125\\ \\mathrm{mm}$.' },
    ],
    answer: {
      es: '$L = 200$: $\\delta_s = 0.00156\\ \\mathrm{mm}$, un 0.20 % de 0.800 mm (despreciable). $L = 50$: $\\delta_s = 0.00039\\ \\mathrm{mm}$ frente a $\\delta_b = 0.0125\\ \\mathrm{mm}$, un 3.1 %: en vigas cortas la diferencia entre sólido y viga deja de ser despreciable.',
      en: '$L = 200$: $\\delta_s = 0.00156\\ \\mathrm{mm}$, 0.20 % of 0.800 mm (negligible). $L = 50$: $\\delta_s = 0.00039\\ \\mathrm{mm}$ against $\\delta_b = 0.0125\\ \\mathrm{mm}$, 3.1 %: in short beams the difference between solid and beam stops being negligible.',
    },
  },
]
