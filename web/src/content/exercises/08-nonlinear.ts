import type { Exercise } from '../types'

export const nonlinearExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-nlin-true-stress-strain',
    moduleId: 'nonlinear',
    lessonId: 'plasticity',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 14,
    title: {
      es: 'Preparar una curva de material a partir de un certificado',
      en: 'Preparing a material curve from a mill certificate',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Tienes el certificado de un acero S355 con tres puntos de su ensayo de tracción, todos en valores **ingenieriles**. Conviértelos a verdaderos, construye la tabla de endurecimiento multilineal que espera el solver y calcula el módulo tangente de la idealización bilineal equivalente.',
          en: 'You have the mill certificate of an S355 steel with three points from its tensile test, all in **engineering** values. Convert them to true values, build the multilinear hardening table the solver expects, and compute the tangent modulus of the equivalent bilinear idealisation.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Punto', en: 'Point' },
          { es: '$\\sigma_e$ (MPa)', en: '$\\sigma_e$ (MPa)' },
          { es: '$\\varepsilon_e$', en: '$\\varepsilon_e$' },
        ],
        rows: [
          [{ es: 'Límite elástico', en: 'Yield' }, { es: '345', en: '345' }, { es: '0.00168', en: '0.00168' }],
          [{ es: 'Intermedio', en: 'Intermediate' }, { es: '480', en: '480' }, { es: '0.060', en: '0.060' }],
          [{ es: 'Carga máxima', en: 'Maximum load' }, { es: '510', en: '510' }, { es: '0.140', en: '0.140' }],
        ],
      },
      {
        kind: 'callout',
        tone: 'warning',
        text: {
          es: 'Este ejercicio parece aritmética elemental, y lo es. También es el error de modelado no lineal más frecuente del mundo: introducir el certificado tal cual en el cuadro de diálogo del material.',
          en: 'This exercise looks like elementary arithmetic, and it is. It is also the most frequent nonlinear modelling error in the world: typing the certificate straight into the material dialogue.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '205\\,\\text{GPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: '\\sigma_{e,y}', value: '345\\,\\text{MPa}', desc: { es: 'Límite elástico ingenieril', en: 'Engineering yield strength' } },
      { sym: '\\sigma_{e,u}', value: '510\\,\\text{MPa}', desc: { es: 'Resistencia última ingenieril', en: 'Engineering ultimate strength' } },
      { sym: '\\varepsilon_{e,u}', value: '0.140', desc: { es: 'Alargamiento uniforme (carga máxima)', en: 'Uniform elongation (maximum load)' } },
    ],
    find: {
      es: 'La tabla $(\\sigma_t,\\ \\varepsilon^p_t)$ para el solver y el módulo tangente bilineal equivalente.',
      en: 'The $(\\sigma_t,\\ \\varepsilon^p_t)$ table for the solver and the equivalent bilinear tangent modulus.',
    },
    steps: [
      {
        title: { es: 'Convertir el punto de fluencia', en: 'Convert the yield point' },
        text: {
          es: 'A deformaciones tan pequeñas la corrección es despreciable — un 0.17 % — pero hazla de todas formas: acostúmbrate a que **todos** los puntos pasen por la misma conversión.',
          en: 'At such small strains the correction is negligible — 0.17 % — but do it anyway: get used to **every** point going through the same conversion.',
        },
        tex: '\\sigma_t = 345(1.00168) = 345.6\\ \\mathrm{MPa}, \\qquad \\varepsilon_t = \\ln(1.00168) = 0.00168',
      },
      {
        title: { es: 'Deformación plástica en el punto de fluencia', en: 'Plastic strain at the yield point' },
        text: {
          es: 'Por definición, en el límite elástico toda la deformación es elástica, así que la plástica es cero. **El primer punto de la tabla de endurecimiento siempre debe ser $(\\sigma_y,\\ 0)$.** Si tu primer punto tiene deformación plástica no nula, has desplazado el límite elástico sin querer.',
          en: 'By definition, at the yield point all strain is elastic, so the plastic part is zero. **The first point of the hardening table must always be $(\\sigma_y,\\ 0)$.** If your first point has non-zero plastic strain you have accidentally shifted the yield point.',
        },
        tex: '\\varepsilon^p_t = 0.00168 - \\frac{345.6}{205\\,000} = 0.00168 - 0.00169 \\approx 0',
      },
      {
        title: { es: 'Convertir el punto intermedio', en: 'Convert the intermediate point' },
        text: {
          es: 'Aquí la corrección ya se nota: el esfuerzo verdadero es un 6 % mayor que el ingenieril, y seguirá creciendo con la deformación.',
          en: 'Here the correction is already visible: true stress is 6 % above engineering, and the gap keeps growing with strain.',
        },
        tex: '\\sigma_t = 480(1.060) = 508.8\\ \\mathrm{MPa}, \\quad \\varepsilon_t = \\ln(1.060) = 0.0583, \\quad \\varepsilon^p_t = 0.0583 - \\frac{508.8}{205\\,000} = 0.0558',
      },
      {
        title: { es: 'Convertir el punto de carga máxima', en: 'Convert the maximum-load point' },
        text: {
          es: 'El salto es espectacular: 510 MPa ingenieriles son **581 MPa verdaderos**, un 14 % más. Ésa es exactamente la rigidez que estarías regalando si introdujeras la curva sin convertir.',
          en: 'The jump is dramatic: 510 engineering MPa is **581 true MPa**, 14 % higher. That is exactly the strength you would be throwing away by entering the curve unconverted.',
        },
        tex: '\\sigma_t = 510(1.140) = 581.4\\ \\mathrm{MPa}, \\quad \\varepsilon_t = \\ln(1.140) = 0.1310, \\quad \\varepsilon^p_t = 0.1310 - \\frac{581.4}{205\\,000} = 0.1282',
      },
      {
        title: { es: 'La tabla final', en: 'The final table' },
        text: {
          es: 'Tres puntos, en el orden y las unidades que espera el solver. Observa que la curva verdadera **sigue subiendo** en el punto de carga máxima: el máximo de la curva ingenieril no es un máximo de resistencia, es el inicio de la estricción.',
          en: 'Three points, in the order and units the solver expects. Note that the true curve **is still rising** at maximum load: the engineering curve’s peak is not a strength maximum, it is the onset of necking.',
        },
        tex: '\\begin{array}{c|c} \\varepsilon^p_t & \\sigma_t\\ (\\mathrm{MPa}) \\\\ \\hline 0 & 345.6 \\\\ 0.0558 & 508.8 \\\\ 0.1282 & 581.4 \\end{array}',
      },
      {
        title: { es: 'Módulo tangente bilineal equivalente', en: 'Equivalent bilinear tangent modulus' },
        text: {
          es: 'Si prefieres la idealización bilineal, se traza la recta entre el primer y el último punto de la tabla verdadera. Fíjate en el orden de magnitud: $E/E_T \\approx 111$. Esa es la razón de que un análisis plástico sea tan sensible al paso de carga.',
          en: 'If you prefer the bilinear idealisation, draw the straight line between the first and last points of the true table. Note the order of magnitude: $E/E_T \\approx 111$. That is why a plastic analysis is so sensitive to load stepping.',
        },
        tex: 'E_T = \\frac{581.4 - 345.6}{0.1282 - 0} = 1839\\ \\mathrm{MPa} \\approx 1.84\\ \\mathrm{GPa}',
      },
      {
        title: { es: 'Hasta dónde extender la tabla', en: 'How far to extend the table' },
        text: {
          es: 'El último punto está en $\\varepsilon^p = 0.128$. Si tu análisis alcanza deformaciones plásticas mayores — muy probable en un conformado o en una zona de concentración — el solver extrapolará plano y estarás trabajando con plasticidad perfecta sin saberlo. En ese caso hay que extender la tabla con datos corregidos de estricción o con un ajuste potencial, y **vigilar siempre** el máximo de $\\varepsilon^p_{eq}$ en el resultado.',
          en: 'The last point is at $\\varepsilon^p = 0.128$. If your analysis reaches larger plastic strains — very likely in forming or at a concentration — the solver will extrapolate flat and you will be running perfect plasticity without knowing it. In that case extend the table with necking-corrected data or a power-law fit, and **always watch** the peak $\\varepsilon^p_{eq}$ in the result.',
        },
      },
    ],
    answer: {
      es: 'Tabla verdadera: $(0,\\ 345.6)$, $(0.0558,\\ 508.8)$, $(0.1282,\\ 581.4)$ MPa. Módulo tangente bilineal equivalente $E_T = 1.84$ GPa, unas 111 veces menor que $E$. El esfuerzo último verdadero supera al ingenieril en un 14 %.',
      en: 'True table: $(0,\\ 345.6)$, $(0.0558,\\ 508.8)$, $(0.1282,\\ 581.4)$ MPa. Equivalent bilinear tangent modulus $E_T = 1.84$ GPa, about 111 times smaller than $E$. The true ultimate stress exceeds the engineering one by 14 %.',
    },
    answerTex: '\\sigma_{t,u} = 581.4\\ \\mathrm{MPa}, \\quad \\varepsilon^p_{t,u} = 0.1282, \\quad E_T = 1.84\\ \\mathrm{GPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-nlin-bilinear-springback',
    moduleId: 'nonlinear',
    lessonId: 'plasticity',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Carga, descarga y recuperación elástica en un material bilineal',
      en: 'Loading, unloading and springback in a bilinear material',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de acero bilineal se estira hasta una deformación total del 2 % y después se descarga por completo. Calcula el esfuerzo alcanzado, la deformación permanente que queda y, a continuación, el esfuerzo al que volvería a fluir si se la comprimiera, según se use endurecimiento isótropo o cinemático.',
          en: 'A bilinear steel bar is stretched to a total strain of 2 % and then fully unloaded. Compute the stress reached, the permanent set left behind and, next, the stress at which it would yield again in compression, under isotropic versus kinematic hardening.',
        },
      },
      {
        kind: 'callout',
        tone: 'key',
        text: {
          es: 'La clave de todo este ejercicio cabe en una frase: **la descarga es elástica y usa $E$, no $E_T$.** Si dibujas la descarga paralela a la rama plástica, todo lo demás saldrá mal.',
          en: 'The whole exercise hinges on one sentence: **unloading is elastic and uses $E$, not $E_T$.** Draw the unloading parallel to the plastic branch and everything else goes wrong.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: '\\sigma_y', value: '250\\,\\text{MPa}', desc: { es: 'Límite elástico verdadero', en: 'True yield strength' } },
      { sym: 'E_T', value: '2\\,\\text{GPa}', desc: { es: 'Módulo tangente de la rama plástica', en: 'Tangent modulus of the plastic branch' } },
      { sym: '\\varepsilon', value: '0.020', desc: { es: 'Deformación total alcanzada', en: 'Total strain reached' } },
    ],
    find: {
      es: 'El esfuerzo máximo, la deformación plástica, la deformación permanente tras descargar y el límite elástico en compresión para ambos modelos de endurecimiento.',
      en: 'The peak stress, the plastic strain, the permanent set after unloading, and the compressive yield point for both hardening models.',
    },
    steps: [
      {
        title: { es: 'Deformación de fluencia', en: 'Yield strain' },
        text: {
          es: 'Dónde acaba el tramo elástico. Un número pequeño: en los aceros estructurales la fluencia llega al 0.1–0.2 % de deformación, veinte veces antes de lo que la intuición sugiere.',
          en: 'Where the elastic branch ends. A small number: in structural steels yield arrives at 0.1–0.2 % strain, twenty times sooner than intuition suggests.',
        },
        tex: '\\varepsilon_y = \\frac{\\sigma_y}{E} = \\frac{250}{200\\,000} = 0.00125',
      },
      {
        title: { es: 'Deformación plástica acumulada', en: 'Accumulated plastic strain' },
        text: {
          es: 'Todo lo que pasa de $\\varepsilon_y$ dentro de la rama plástica es, en esencia, deformación plástica. (Rigurosamente, el reparto exacto se hace con $\\sigma/E$ al final; lo verás en el paso siguiente.)',
          en: 'Everything past $\\varepsilon_y$ on the plastic branch is, in essence, plastic strain. (Strictly, the exact split is made with $\\sigma/E$ at the end; you will see that in the next step.)',
        },
        tex: '\\varepsilon^p \\approx \\varepsilon - \\varepsilon_y = 0.020 - 0.00125 = 0.01875',
      },
      {
        title: { es: 'Esfuerzo alcanzado', en: 'Stress reached' },
        text: {
          es: 'Se recorre la segunda recta partiendo del límite elástico. Observa que un 1 500 % más de deformación solo sube el esfuerzo un 15 %: una vez que un metal fluye, **el esfuerzo deja de ser la variable interesante**.',
          en: 'You travel the second straight line starting from the yield point. Note that 1,500 % more strain raises the stress by only 15 %: once a metal yields, **stress stops being the interesting variable**.',
        },
        tex: '\\sigma = \\sigma_y + E_T\\,\\varepsilon^p = 250 + 2000 \\times 0.01875 = 287.5\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Recuperación elástica al descargar', en: 'Elastic recovery on unloading' },
        text: {
          es: 'Al quitar la carga, la barra recorre hacia abajo una recta de pendiente $E$ — la rigidez elástica original, intacta. La deformación que recupera es simplemente la parte elástica del estado final.',
          en: 'When the load is removed, the bar travels back down a line of slope $E$ — the original elastic stiffness, intact. The strain it recovers is just the elastic part of the final state.',
        },
        tex: '\\varepsilon^{e} = \\frac{\\sigma}{E} = \\frac{287.5}{200\\,000} = 0.0014375',
      },
      {
        title: { es: 'Deformación permanente', en: 'Permanent set' },
        text: {
          es: 'Esto es lo que mides con un calibre después del ensayo. En una barra de 500 mm, el alargamiento permanente es de 9.28 mm — y la recuperación, de solo 0.72 mm.',
          en: 'This is what you measure with a caliper after the test. On a 500 mm bar the permanent elongation is 9.28 mm — and the springback only 0.72 mm.',
        },
        tex: '\\varepsilon^{p}_{\\text{final}} = 0.020 - 0.0014375 = 0.018563 = 1.856\\,\\%',
      },
      {
        title: { es: 'Fluencia en compresión: endurecimiento isótropo', en: 'Compressive yield: isotropic hardening' },
        text: {
          es: 'La superficie de fluencia ha **crecido** de 250 a 287.5 MPa manteniendo su centro en cero. En compresión, el material aguantará hasta $-287.5$ MPa antes de volver a fluir. El rango elástico total es ahora de 575 MPa.',
          en: 'The yield surface has **grown** from 250 to 287.5 MPa with its centre still at zero. In compression the material will hold to $-287.5$ MPa before yielding again. The total elastic span is now 575 MPa.',
        },
        tex: '\\sigma_{y}^{-} = -287.5\\ \\mathrm{MPa}, \\qquad \\Delta\\sigma_{\\text{elástico}} = 575\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Fluencia en compresión: endurecimiento cinemático', en: 'Compressive yield: kinematic hardening' },
        text: {
          es: 'Ahora la superficie **no ha crecido**: se ha trasladado. Su diámetro sigue siendo $2\\sigma_y = 500$ MPa, con el centro desplazado hasta $287.5 - 250 = 37.5$ MPa. El material fluirá en compresión a $-212.5$ MPa — **un 26 % antes** que con el modelo isótropo.',
          en: 'Now the surface **has not grown**: it has translated. Its diameter is still $2\\sigma_y = 500$ MPa, with the centre shifted to $287.5 - 250 = 37.5$ MPa. The material will yield in compression at $-212.5$ MPa — **26 % sooner** than with the isotropic model.',
        },
        tex: '\\sigma_{y}^{-} = \\sigma - 2\\sigma_y = 287.5 - 500 = -212.5\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Qué modelo elegir', en: 'Which model to choose' },
        text: {
          es: '75 MPa de diferencia entre un modelo y otro — un 35 % — en un problema de carga invertida. Si la pieza va a sufrir ciclos, el isótropo predice que nunca vuelve a plastificar y te regala una vida infinita que no existe. El efecto Bauschinger es real y el modelo cinemático es el que lo reproduce. Para carga monótona, en cambio, los dos dan exactamente lo mismo y el isótropo converge mejor.',
          en: '75 MPa between the two models — 35 % — in a reversed-loading problem. If the part will see cycles, isotropic predicts it never yields again and hands you an infinite life that does not exist. The Bauschinger effect is real and the kinematic model is the one that reproduces it. Under monotonic loading, by contrast, the two give exactly the same answer and isotropic converges better.',
        },
      },
    ],
    answer: {
      es: '$\\sigma = 287.5$ MPa, $\\varepsilon^p = 1.856\\,\\%$ permanente tras la descarga (recuperación elástica del 0.144 %). Fluencia en compresión: $-287.5$ MPa con endurecimiento isótropo y $-212.5$ MPa con cinemático — una diferencia del 35 % que decide por completo un análisis de fatiga de bajo ciclo.',
      en: '$\\sigma = 287.5$ MPa, $\\varepsilon^p = 1.856\\,\\%$ permanent after unloading (0.144 % elastic recovery). Compressive yield: $-287.5$ MPa with isotropic hardening and $-212.5$ MPa with kinematic — a 35 % difference that entirely decides a low-cycle fatigue analysis.',
    },
    answerTex: '\\sigma = 287.5\\ \\mathrm{MPa}, \\quad \\varepsilon^p_{\\text{final}} = 1.856\\,\\%, \\quad \\sigma_y^{-} = -287.5\\ /\\ -212.5\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-nlin-newton-iterations',
    moduleId: 'nonlinear',
    lessonId: 'newton-raphson',
    kind: 'solved',
    difficulty: 'advanced',
    minutes: 25,
    title: {
      es: 'Newton-Raphson a mano: cuatro iteraciones sobre un resorte no lineal',
      en: 'Newton-Raphson by hand: four iterations on a nonlinear spring',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un resorte de un solo grado de libertad tiene una ley fuerza–desplazamiento que se ablanda con el desplazamiento: $F^{int}(u) = k_1 u - c\\,u^{2}$. Resuelve el equilibrio frente a una carga aplicada de 400 N con Newton-Raphson completo, partiendo de $u_0 = 0$, y compara con lo que habría predicho un análisis lineal y con lo que tardaría un NR modificado.',
          en: 'A single-degree-of-freedom spring has a force–displacement law that softens with displacement: $F^{int}(u) = k_1 u - c\\,u^{2}$. Solve equilibrium against an applied load of 400 N with full Newton-Raphson, starting from $u_0 = 0$, and compare against what a linear analysis would have predicted and how long modified NR would take.',
        },
      },
      {
        kind: 'callout',
        tone: 'key',
        text: {
          es: 'Éste es, en una sola incógnita, **exactamente** lo que hace tu solver en cada incremento de un modelo de dos millones de grados de libertad. La única diferencia es que ahí $[K_T]$ es una matriz y la división es una factorización.',
          en: 'With one unknown, this is **exactly** what your solver does in each increment of a two-million-DOF model. The only difference is that there $[K_T]$ is a matrix and the division is a factorisation.',
        },
      },
    ],
    given: [
      { sym: 'k_1', value: '1000\\,\\text{N/m}', desc: { es: 'Rigidez inicial (pendiente en el origen)', en: 'Initial stiffness (slope at the origin)' } },
      { sym: 'c', value: '500\\,\\text{N/m}^2', desc: { es: 'Coeficiente de ablandamiento', en: 'Softening coefficient' } },
      { sym: 'F^{ext}', value: '400\\,\\text{N}', desc: { es: 'Carga aplicada', en: 'Applied load' } },
      { sym: '\\varepsilon_R', value: '0.005', desc: { es: 'Tolerancia relativa de fuerza', en: 'Relative force tolerance' } },
    ],
    find: {
      es: 'La solución exacta, la secuencia de iteraciones de NR completo, el residuo en cada una y la comparación con el resultado lineal.',
      en: 'The exact solution, the full-NR iteration sequence, the residual at each one, and the comparison against the linear result.',
    },
    steps: [
      {
        title: { es: 'La rigidez tangente', en: 'The tangent stiffness' },
        text: {
          es: 'Derivando la ley de fuerzas internas. Fíjate en que **disminuye** con $u$: el sistema se ablanda. En $u = 1$ m la rigidez tangente sería cero — ahí estaría el punto límite.',
          en: 'Differentiate the internal force law. Note it **decreases** with $u$: the system softens. At $u = 1$ m the tangent stiffness would be zero — that is where the limit point sits.',
        },
        tex: 'K_T(u) = \\frac{\\dd F^{int}}{\\dd u} = k_1 - 2c\\,u = 1000 - 1000\\,u',
      },
      {
        title: { es: 'La solución exacta, para poder juzgar', en: 'The exact solution, so we can judge' },
        text: {
          es: 'En este caso particular podemos resolver la cuadrática a mano. De las dos raíces, la física es la menor: la otra está en la rama descendente, más allá del punto límite.',
          en: 'In this particular case we can solve the quadratic by hand. Of the two roots, the physical one is the smaller: the other lies on the descending branch, beyond the limit point.',
        },
        tex: '500u^2 - 1000u + 400 = 0 \\;\\Rightarrow\\; u = 1 - \\sqrt{0.2} = 0.55279\\ \\mathrm{m}',
      },
      {
        title: { es: 'Iteración 0: la predicción lineal', en: 'Iteration 0: the linear prediction' },
        text: {
          es: 'En $u_0 = 0$ las fuerzas internas son nulas, así que el residuo es toda la carga. La tangente es la rigidez inicial, y el primer paso es **exactamente el análisis lineal**: $u = F/k_1$.',
          en: 'At $u_0 = 0$ the internal forces vanish, so the residual is the entire load. The tangent is the initial stiffness, and the first step is **exactly the linear analysis**: $u = F/k_1$.',
        },
        tex: 'R_0 = 400\\ \\mathrm{N}, \\quad K_T = 1000, \\quad \\Delta u = 0.400 \\;\\Rightarrow\\; u_1 = 0.400\\ \\mathrm{m}',
      },
      {
        title: { es: 'Iteración 1', en: 'Iteration 1' },
        text: {
          es: 'Recalculamos las fuerzas internas en el nuevo estado — el paso caro en un modelo real, donde hay que recorrer todos los elementos — y medimos lo que falta por equilibrar.',
          en: 'Recompute the internal forces in the new state — the expensive step in a real model, where every element must be traversed — and measure what remains unbalanced.',
        },
        tex: 'F^{int} = 400 - 80 = 320, \\quad R_1 = 80, \\quad K_T = 600, \\quad \\Delta u = 0.13333 \\;\\Rightarrow\\; u_2 = 0.53333',
      },
      {
        title: { es: 'Iteración 2', en: 'Iteration 2' },
        text: {
          es: 'El residuo ha caído de 80 a 8.9 N. Observa el patrón: cada residuo es aproximadamente proporcional al **cuadrado** del anterior, normalizado. Eso es la convergencia cuadrática de Newton.',
          en: 'The residual has fallen from 80 to 8.9 N. Watch the pattern: each residual is roughly proportional to the **square** of the previous one, normalised. That is Newton’s quadratic convergence.',
        },
        tex: 'F^{int} = 533.33 - 142.22 = 391.11, \\quad R_2 = 8.889, \\quad K_T = 466.67, \\quad \\Delta u = 0.01905 \\;\\Rightarrow\\; u_3 = 0.55238',
      },
      {
        title: { es: 'Iteración 3: convergido', en: 'Iteration 3: converged' },
        text: {
          es: 'El residuo relativo es $0.1814/400 = 4.5\\times10^{-4}$, por debajo de la tolerancia de $5\\times10^{-3}$. **El paso ha convergido en cuatro iteraciones**, que es exactamente lo que debe ocurrir con una tangente exacta.',
          en: 'The relative residual is $0.1814/400 = 4.5\\times10^{-4}$, below the $5\\times10^{-3}$ tolerance. **The step converged in four iterations**, which is exactly what an exact tangent should deliver.',
        },
        tex: 'F^{int} = 399.819, \\quad R_3 = 0.181, \\quad \\Delta u = 0.000405 \\;\\Rightarrow\\; u_4 = 0.552786',
      },
      {
        title: { es: 'La firma de la convergencia cuadrática', en: 'The signature of quadratic convergence' },
        text: {
          es: 'Pon los residuos en fila: **400, 80, 8.89, 0.181, 0.00008**. El número de cifras correctas se duplica en cada iteración. Ésta es la gráfica que debes ver en el log de tu solver, y cuando no la ves, sabes que la tangente no es exacta.',
          en: 'Line the residuals up: **400, 80, 8.89, 0.181, 0.00008**. The number of correct digits doubles at every iteration. This is the plot you should see in your solver log, and when you do not see it, you know the tangent is not exact.',
        },
        tex: '\\frac{R_{i+1}}{R_i} : \\quad 0.200 \\;\\to\\; 0.111 \\;\\to\\; 0.020 \\;\\to\\; 0.0005',
      },
      {
        title: { es: 'Qué habría dicho un análisis lineal', en: 'What a linear analysis would have said' },
        text: {
          es: 'El análisis lineal se queda en la primera iteración: $u = 0.400$ m frente a los $0.553$ m reales. **Subestima el desplazamiento un 28 %** — y en un sistema que se ablanda, subestimar es exactamente la dirección peligrosa.',
          en: 'The linear analysis stops at the first iteration: $u = 0.400$ m against the real $0.553$ m. It **underestimates the displacement by 28 %** — and in a softening system, underestimating is precisely the dangerous direction.',
        },
        tex: '\\frac{0.553 - 0.400}{0.553} = 28\\,\\%',
      },
      {
        title: { es: 'Y con Newton-Raphson modificado', en: 'And with modified Newton-Raphson' },
        text: {
          es: 'Si en vez de recalcular la tangente la congelamos en $K_T = 1000$, las correcciones son $0.080$, $0.0352$, $0.0175$… cada una algo menor que la mitad de la anterior. La convergencia es **lineal**, no cuadrática, y hacen falta del orden de doce iteraciones en lugar de cuatro. A cambio, no se factoriza la matriz ni una sola vez más: en un modelo de millones de grados de libertad ese intercambio puede merecer la pena.',
          en: 'If instead of recomputing the tangent we freeze it at $K_T = 1000$, the corrections are $0.080$, $0.0352$, $0.0175$… each a little under half the previous one. Convergence is **linear**, not quadratic, and about twelve iterations are needed instead of four. In exchange, the matrix is never factorised again: on a model with millions of DOF that trade can be worth it.',
        },
      },
    ],
    answer: {
      es: '$u = 0.5528$ m, alcanzado en cuatro iteraciones con residuos 400 → 80 → 8.89 → 0.181 N (convergencia cuadrática). El análisis lineal predice 0.400 m, un 28 % por debajo. NR modificado llegaría al mismo sitio en unas doce iteraciones con convergencia lineal.',
      en: '$u = 0.5528$ m, reached in four iterations with residuals 400 → 80 → 8.89 → 0.181 N (quadratic convergence). The linear analysis predicts 0.400 m, 28 % low. Modified NR would reach the same place in about twelve iterations with linear convergence.',
    },
    answerTex: 'u = 0.5528\\ \\mathrm{m} \\quad\\text{vs}\\quad u_{\\text{lineal}} = 0.400\\ \\mathrm{m}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-nlin-neo-hookean',
    moduleId: 'nonlinear',
    lessonId: 'hyperelasticity',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Un tope de goma: hiperelástico contra lineal',
      en: 'A rubber bump stop: hyperelastic versus linear',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un tope de goma natural se va a modelar como Neo-Hookeano incompresible. El fabricante da únicamente el módulo de cortadura inicial, $\\mu = 0.8$ MPa. Antes de montar el modelo completo, quieres comprobar los números sobre un cubo de un solo elemento.',
          en: 'A natural-rubber bump stop is to be modelled as an incompressible Neo-Hookean solid. The supplier gives only the initial shear modulus, $\\mu = 0.8$ MPa. Before setting up the full model you want to sanity-check the numbers on a one-element cube.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'Obtén $C_{10}$ y el módulo de Young equivalente para deformaciones infinitesimales.', en: 'Obtain $C_{10}$ and the equivalent Young’s modulus for infinitesimal strain.' },
          { es: 'Calcula la tensión nominal a un estiramiento $\\lambda = 2$ (100 % de deformación) y compárala con lo que predeciría un modelo lineal elástico con ese mismo $E$.', en: 'Compute the nominal stress at a stretch of $\\lambda = 2$ (100 % strain) and compare it with what a linear elastic model with the same $E$ would predict.' },
          { es: 'Obtén el esfuerzo verdadero (de Cauchy) a $\\lambda = 2$.', en: 'Obtain the true (Cauchy) stress at $\\lambda = 2$.' },
          { es: 'Calcula la tensión nominal a $\\lambda = 0.5$ (compresión a la mitad) y comenta la asimetría.', en: 'Compute the nominal stress at $\\lambda = 0.5$ (compressed to half) and comment on the asymmetry.' },
          { es: 'Con $\\nu = 0.4999$, estima el módulo volumétrico y la relación $K/\\mu$. ¿Qué implica para la elección de elemento?', en: 'With $\\nu = 0.4999$, estimate the bulk modulus and the $K/\\mu$ ratio. What does that imply for element choice?' },
        ],
      },
    ],
    given: [
      { sym: '\\mu', value: '0.8\\,\\text{MPa}', desc: { es: 'Módulo de cortadura inicial', en: 'Initial shear modulus' } },
      { sym: '\\nu', value: '0.4999', desc: { es: 'Coeficiente de Poisson efectivo', en: 'Effective Poisson’s ratio' } },
      { sym: '\\lambda', value: '2\\ \\text{y}\\ 0.5', desc: { es: 'Estiramientos de interés', en: 'Stretches of interest' } },
    ],
    find: {
      es: '$C_{10}$, $E$, $P(\\lambda=2)$, $\\sigma(\\lambda=2)$, $P(\\lambda=0.5)$, $K/\\mu$ y la conclusión sobre el tipo de elemento.',
      en: '$C_{10}$, $E$, $P(\\lambda=2)$, $\\sigma(\\lambda=2)$, $P(\\lambda=0.5)$, $K/\\mu$, and the conclusion on element type.',
    },
    hints: [
      {
        es: 'Para un Neo-Hookeano, $C_{10} = \\mu/2$. Y para un material incompresible, $E = 3\\mu$ — no $2\\mu(1+\\nu)$ con $\\nu = 0.3$, que es el reflejo habitual.',
        en: 'For a Neo-Hookean, $C_{10} = \\mu/2$. And for an incompressible material, $E = 3\\mu$ — not $2\\mu(1+\\nu)$ with $\\nu = 0.3$, which is the usual reflex.',
      },
      {
        es: 'La tensión nominal uniaxial es $P = 2C_{10}(\\lambda - \\lambda^{-2})$. El estiramiento se relaciona con la deformación ingenieril por $\\lambda = 1 + \\varepsilon_e$.',
        en: 'The uniaxial nominal stress is $P = 2C_{10}(\\lambda - \\lambda^{-2})$. Stretch relates to engineering strain by $\\lambda = 1 + \\varepsilon_e$.',
      },
      {
        es: 'La tensión nominal usa el área inicial; la de Cauchy, la actual. En tracción uniaxial incompresible el área se reduce en un factor $\\lambda$, así que $\\sigma = P\\,\\lambda$.',
        en: 'Nominal stress uses the initial area; Cauchy stress the current one. In incompressible uniaxial tension the area shrinks by a factor $\\lambda$, so $\\sigma = P\\,\\lambda$.',
      },
      {
        es: 'Para el módulo volumétrico, $K = E/[3(1-2\\nu)]$. Con $\\nu = 0.4999$ el denominador es $0.0006$: prepárate para un número muy grande.',
        en: 'For the bulk modulus, $K = E/[3(1-2\\nu)]$. With $\\nu = 0.4999$ the denominator is $0.0006$: brace yourself for a very large number.',
      },
    ],
    answer: {
      es: '**1.** $C_{10} = \\mu/2 = 0.4$ MPa; $E = 3\\mu = 2.4$ MPa. **2.** $P = 2(0.4)(2 - 0.25) = \\mathbf{1.40\\ \\mathrm{MPa}}$. El modelo lineal con $\\varepsilon = 1.0$ daría $\\sigma = E\\varepsilon = 2.4$ MPa: **un 71 % por encima**. Al 100 % de deformación el Neo-Hookeano es mucho más blando que su tangente inicial, porque el término $-\\lambda^{-2}$ pierde peso. **3.** $\\sigma = P\\lambda = 2.80$ MPa. **4.** $P = 0.8(0.5 - 4) = \\mathbf{-2.80\\ \\mathrm{MPa}}$. El mismo cambio de longitud en compresión produce el **doble** de tensión que en tracción: la goma se endurece muchísimo al comprimirse, y por eso los topes funcionan. Un modelo lineal, simétrico por construcción, no captura nada de esto. **5.** $K = 2.4/(3 \\times 0.0002) = 4000$ MPa, así que $K/\\mu = 5000$. Esa relación hace que cualquier elemento de desplazamientos puros se bloquee volumétricamente: hay que usar **formulación mixta u-P**, y preferiblemente hexaedros. Un tetraedro lineal daría una pieza entre diez y cien veces más rígida de lo real.',
      en: '**1.** $C_{10} = \\mu/2 = 0.4$ MPa; $E = 3\\mu = 2.4$ MPa. **2.** $P = 2(0.4)(2 - 0.25) = \\mathbf{1.40\\ \\mathrm{MPa}}$. A linear model at $\\varepsilon = 1.0$ would give $\\sigma = E\\varepsilon = 2.4$ MPa: **71 % too high**. At 100 % strain the Neo-Hookean is far softer than its initial tangent, because the $-\\lambda^{-2}$ term loses weight. **3.** $\\sigma = P\\lambda = 2.80$ MPa. **4.** $P = 0.8(0.5 - 4) = \\mathbf{-2.80\\ \\mathrm{MPa}}$. The same length change in compression produces **twice** the stress it does in tension: rubber stiffens enormously under compression, which is exactly why bump stops work. A linear model, symmetric by construction, captures none of this. **5.** $K = 2.4/(3 \\times 0.0002) = 4000$ MPa, so $K/\\mu = 5000$. That ratio makes any pure-displacement element lock volumetrically: you must use a **mixed u-P formulation**, and preferably hexahedra. A linear tetrahedron would make the part ten to a hundred times stiffer than reality.',
    },
    answerTex: 'C_{10} = 0.4\\ \\mathrm{MPa}, \\quad P(\\lambda{=}2) = 1.40\\ \\mathrm{MPa}, \\quad P(\\lambda{=}0.5) = -2.80\\ \\mathrm{MPa}, \\quad K/\\mu = 5000',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-nlin-convergence-diagnosis',
    moduleId: 'nonlinear',
    lessonId: 'convergence-troubleshooting',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Cuatro análisis que no convergen',
      en: 'Four analyses that will not converge',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Te llegan cuatro modelos no lineales que se han detenido. Para cada uno, identifica la causa más probable a partir de los síntomas, di qué comprobarías **primero** y qué remedio aplicarías. Ojo: en uno de ellos el remedio correcto es no aplicar ninguno.',
          en: 'Four nonlinear models land on your desk, all halted. For each, identify the most likely cause from the symptoms, say what you would check **first**, and what remedy you would apply. Careful: in one of them the right remedy is no remedy at all.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: '**Modelo A.** Un soporte con un pasador. El análisis falla en la primera iteración del primer paso, con el mensaje «pivote nulo» y un desplazamiento máximo de $4\\times10^{7}$ mm. El modelo tiene definido un contacto sin fricción entre el pasador y su alojamiento, con una holgura de 0.1 mm.',
            en: '**Model A.** A clevis with a pin. The analysis fails on the first iteration of the first step with a “zero pivot” message and a peak displacement of $4\\times10^{7}$ mm. The model has frictionless contact defined between pin and bore, with a 0.1 mm clearance.',
          },
          {
            es: '**Modelo B.** Una chapa estampada. Converge sin problemas hasta el 60 % de la carga. A partir de ahí el residuo oscila alrededor de la tolerancia sin bajar, el solver bisecta hasta el paso mínimo y abandona. El log muestra cientos de cambios de estado de contacto por iteración.',
            en: '**Model B.** A stamped panel. It converges fine to 60 % of the load. From there the residual oscillates around the tolerance without dropping, the solver bisects to the minimum step and gives up. The log shows hundreds of contact status changes per iteration.',
          },
          {
            es: '**Modelo C.** Una cúpula poco profunda bajo presión. Converge perfectamente, con tres iteraciones por paso, hasta el 78 % de la carga. En ese punto el residuo crece de golpe, bisecta cinco veces y se detiene. La deformada del último paso convergido es razonable y simétrica.',
            en: '**Model C.** A shallow dome under pressure. It converges perfectly, three iterations per step, up to 78 % of the load. At that point the residual jumps, it bisects five times and stops. The deformed shape of the last converged step is reasonable and symmetric.',
          },
          {
            es: '**Modelo D.** Un conformado de un tubo de aluminio. Converge hasta el final, pero la curva fuerza–desplazamiento sale extrañamente suave y la fuerza de prensa predicha es un 25 % inferior a la medida en taller. El análisis usó un material multilineal cuyo último punto está en $\\varepsilon^p = 0.08$, y el resultado muestra zonas con $\\varepsilon^p_{eq} = 0.31$.',
            en: '**Model D.** Forming of an aluminium tube. It converges all the way, but the force–displacement curve comes out oddly smooth and the predicted press force is 25 % below what the shop floor measured. The run used a multilinear material whose last point is at $\\varepsilon^p = 0.08$, and the result shows regions at $\\varepsilon^p_{eq} = 0.31$.',
          },
        ],
      },
    ],
    find: {
      es: 'La causa, la primera comprobación y el remedio para cada uno de los cuatro casos.',
      en: 'The cause, the first check, and the remedy for each of the four cases.',
    },
    hints: [
      {
        es: 'Para A, pregúntate qué sujeta el pasador **antes** de que el contacto llegue a cerrarse. En la primera iteración, un contacto abierto no aporta ninguna rigidez.',
        en: 'For A, ask what holds the pin **before** contact ever closes. In the first iteration an open contact contributes no stiffness whatsoever.',
      },
      {
        es: 'Para B, la palabra clave está en el log: cientos de cambios de estado por iteración tienen nombre propio en la jerga del contacto.',
        en: 'For B, the keyword is in the log: hundreds of status changes per iteration has its own name in contact jargon.',
      },
      {
        es: 'Para C, fíjate en que todo iba bien y la deformada es razonable. Repasa la figura de la longitud de arco: ¿qué le pasa a $[K_T]$ en un punto límite, y por qué bisectar no sirve de nada ahí?',
        en: 'For C, note that everything was fine and the deformed shape is sensible. Revisit the arc-length figure: what happens to $[K_T]$ at a limit point, and why does bisecting not help there?',
      },
      {
        es: 'Para D el análisis **sí** convergió, así que el problema no es numérico. Compara el último punto de la tabla de material con la deformación plástica alcanzada.',
        en: 'For D the analysis **did** converge, so the problem is not numerical. Compare the last point of the material table against the plastic strain actually reached.',
      },
    ],
    answer: {
      es: '**A — Movimiento de cuerpo rígido.** Con una holgura de 0.1 mm, en la primera iteración el contacto está abierto y el pasador no está sujeto por nada: la matriz es singular. Comprobación: un modal libre-libre, que mostrará modos de cuerpo rígido de más. Remedio: cerrar la holgura con *adjust to touch*, o añadir un resorte débil a tierra, o un pequeño desplazamiento impuesto inicial que ponga las superficies en contacto antes de cargar. **B — *Chattering* de contacto.** Los nodos entran y salen del contacto en iteraciones sucesivas, así que la tangente cambia constantemente y el residuo nunca baja. Comprobación: el número de cambios de estado por iteración y la penetración máxima. Remedio: bajar la rigidez normal de contacto, pasar a Lagrange aumentado, admitir más penetración, activar búsqueda lineal y, si hace falta, estabilización de contacto. Reducir el paso **no** ayuda aquí. **C — Punto límite.** Esto no es un fallo: es un resultado. Has encontrado la carga de colapso por *snap-through*, el 78 % de la carga que pediste. En el punto límite $[K_T]$ es singular y, a carga impuesta, **no existe solución** por encima; por eso bisectar solo acerca al punto sin pasarlo. Remedio: pasar al método de longitud de arco (Riks), o a control por desplazamiento si hay un GDL que gobierne el fenómeno. **D — Tabla de material agotada.** Convergió porque numéricamente todo estaba bien; lo que falla son los datos. A partir de $\\varepsilon^p = 0.08$ el solver extrapoló plano, es decir trabajó con **plasticidad perfecta** en casi todas las zonas interesantes, y por eso la fuerza sale baja y la curva suave. Comprobación: el máximo de $\\varepsilon^p_{eq}$ frente al último punto de la tabla — una comparación de diez segundos. Remedio: extender la tabla hasta $\\varepsilon^p \\approx 0.5$ con datos corregidos de estricción o un ajuste potencial, y volver a lanzar.',
      en: '**A — Rigid-body motion.** With a 0.1 mm clearance, on the first iteration contact is open and the pin is held by nothing: the matrix is singular. Check: a free-free modal, which will show extra rigid-body modes. Remedy: close the gap with *adjust to touch*, or add a weak spring to ground, or a small initial prescribed displacement that brings the surfaces together before loading. **B — Contact chattering.** Nodes enter and leave contact on successive iterations, so the tangent changes constantly and the residual never drops. Check: the number of status changes per iteration and the maximum penetration. Remedy: lower the normal contact stiffness, switch to augmented Lagrange, allow more penetration, turn on line search and, if needed, contact stabilisation. Cutting the step does **not** help here. **C — A limit point.** This is not a failure: it is a result. You have found the snap-through collapse load, 78 % of the load you requested. At the limit point $[K_T]$ is singular and, under load control, **no solution exists** above it; that is why bisecting only creeps towards the point without passing it. Remedy: switch to the arc-length (Riks) method, or to displacement control if one DOF governs the phenomenon. **D — Exhausted material table.** It converged because numerically everything was fine; the data is what failed. Beyond $\\varepsilon^p = 0.08$ the solver extrapolated flat, i.e. ran **perfect plasticity** across most of the interesting regions, which is why the force is low and the curve smooth. Check: peak $\\varepsilon^p_{eq}$ against the last table point — a ten-second comparison. Remedy: extend the table to $\\varepsilon^p \\approx 0.5$ with necking-corrected data or a power-law fit, and rerun.',
    },
  },
]
