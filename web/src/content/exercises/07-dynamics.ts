import type { Exercise } from '../types'

export const dynamicsExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-dyn-cantilever-frequency',
    moduleId: 'dynamics',
    lessonId: 'modal-analysis',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 15,
    title: {
      es: 'Primera frecuencia natural de un voladizo, con y sin masa en punta',
      en: 'First natural frequency of a cantilever, with and without a tip mass',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un soporte de instrumentación se modela como una pletina de acero empotrada en un extremo. Calcula su primera frecuencia natural a flexión, repite el cálculo añadiendo el instrumento (una masa concentrada en el extremo libre) y decide si el conjunto es admisible junto a un motor que gira a 1 800 rpm.',
          en: 'An instrument bracket is modelled as a steel flat bar built in at one end. Compute its first bending natural frequency, repeat the calculation with the instrument added (a concentrated mass at the free end), and decide whether the assembly is acceptable next to a motor running at 1,800 rpm.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Este es el cálculo a mano con el que se verifica cualquier análisis modal de una pieza esbelta. Si tu MEF se aleja más de un 10 % de este número, revisa el modelo antes de seguir.',
          en: 'This is the hand check against which any modal analysis of a slender part is verified. If your FEA is more than 10 % away from this number, check the model before going any further.',
        },
      },
    ],
    given: [
      { sym: 'L', value: '300\\,\\text{mm}', desc: { es: 'Longitud libre del voladizo', en: 'Free length of the cantilever' } },
      { sym: 'b \\times h', value: '25 \\times 6\\,\\text{mm}', desc: { es: 'Sección rectangular (flexión sobre el canto menor)', en: 'Rectangular section (bending about the weak axis)' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young del acero', en: 'Young’s modulus of steel' } },
      { sym: '\\rho', value: '7850\\,\\text{kg/m}^3', desc: { es: 'Densidad', en: 'Density' } },
      { sym: 'M', value: '0.15\\,\\text{kg}', desc: { es: 'Masa del instrumento en el extremo', en: 'Instrument mass at the tip' } },
      { sym: 'n', value: '1800\\,\\text{rpm}', desc: { es: 'Velocidad de giro del motor próximo', en: 'Rotation speed of the nearby motor' } },
    ],
    find: {
      es: '$f_1$ de la pletina desnuda, $f_1$ con la masa en punta, y el veredicto frente a la excitación del motor.',
      en: '$f_1$ of the bare bar, $f_1$ with the tip mass, and the verdict against the motor excitation.',
    },
    steps: [
      {
        title: { es: 'Propiedades de la sección', en: 'Section properties' },
        text: {
          es: 'Flexión sobre el eje débil, así que el canto que entra al cubo es $h = 6$ mm. Trabajamos en SI base desde el principio.',
          en: 'Bending about the weak axis, so the dimension that gets cubed is $h = 6$ mm. We work in base SI from the start.',
        },
        tex: 'I = \\frac{b\\,h^{3}}{12} = \\frac{0.025 \\times 0.006^{3}}{12} = 4.50\\times10^{-10}\\ \\mathrm{m^4}, \\qquad A = 1.5\\times10^{-4}\\ \\mathrm{m^2}',
      },
      {
        title: { es: 'Masa por unidad de longitud', en: 'Mass per unit length' },
        text: {
          es: 'La pletina desnuda es una viga continua: su masa está repartida, no concentrada. Esto es lo que hace que la fórmula lleve el coeficiente $1.875$ y no el $3$ de un sistema de un grado de libertad.',
          en: 'The bare bar is a continuous beam: its mass is distributed, not lumped. That is why the formula carries the $1.875$ coefficient rather than the $3$ of a single-DOF system.',
        },
        tex: "m' = \\rho A = 7850 \\times 1.5\\times10^{-4} = 1.1775\\ \\mathrm{kg/m}",
      },
      {
        title: { es: 'Primera frecuencia de la pletina desnuda', en: 'First frequency of the bare bar' },
        text: {
          es: 'La solución exacta del voladizo continuo usa $\\beta_1 L = 1.8751$, la primera raíz de su ecuación característica. Este número sale del mismo tipo de problema de autovalores que resuelve el MEF, pero en forma cerrada.',
          en: 'The exact continuous-cantilever solution uses $\\beta_1 L = 1.8751$, the first root of its characteristic equation. That number comes from the same kind of eigenvalue problem FEM solves, but in closed form.',
        },
        tex: "f_1 = \\frac{(\\beta_1 L)^{2}}{2\\pi}\\sqrt{\\frac{EI}{m' L^{4}}} = \\frac{3.516}{2\\pi}\\sqrt{\\frac{90}{1.1775 \\times 0.0081}} = 54.4\\ \\mathrm{Hz}",
      },
      {
        title: { es: 'Rigidez equivalente en el extremo', en: 'Equivalent tip stiffness' },
        text: {
          es: 'Para añadir la masa concentrada pasamos a un modelo de un grado de libertad. La rigidez es la de un voladizo con carga en punta, que ya conoces del análisis estático.',
          en: 'To add the concentrated mass we switch to a single-DOF model. The stiffness is that of a tip-loaded cantilever, familiar from static analysis.',
        },
        tex: 'k = \\frac{3EI}{L^{3}} = \\frac{3 \\times 90}{0.027} = 10\\,000\\ \\mathrm{N/m}',
      },
      {
        title: { es: 'Masa equivalente', en: 'Equivalent mass' },
        text: {
          es: 'No toda la masa de la pletina se mueve con la amplitud del extremo: la base no se mueve nada. La equivalencia energética de Rayleigh da un coeficiente de $0.2357$ para el voladizo. **Este término es el que suele olvidarse**, y hace que la frecuencia salga alta.',
          en: 'Not all of the bar’s mass moves with the tip amplitude: the root does not move at all. Rayleigh’s energy equivalence gives a coefficient of $0.2357$ for a cantilever. **This is the term usually forgotten**, and leaving it out pushes the frequency too high.',
        },
        tex: "m_{eq} = M + 0.2357\\,m' L = 0.15 + 0.2357 \\times 1.1775 \\times 0.3 = 0.2333\\ \\mathrm{kg}",
      },
      {
        title: { es: 'Frecuencia con el instrumento montado', en: 'Frequency with the instrument fitted' },
        text: {
          es: 'La masa en punta es el 64 % de la masa equivalente total, y la frecuencia cae un 39 %. Observa la asimetría: aligerar cuesta mucho, porque la masa entra bajo raíz cuadrada.',
          en: 'The tip mass is 64 % of the total equivalent mass, and the frequency drops by 39 %. Note the asymmetry: lightening is expensive, because mass enters under a square root.',
        },
        tex: 'f_1 = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m_{eq}}} = \\frac{1}{2\\pi}\\sqrt{\\frac{10\\,000}{0.2333}} = 32.9\\ \\mathrm{Hz}',
      },
      {
        title: { es: 'Comparar con la excitación', en: 'Compare against the excitation' },
        text: {
          es: 'El motor gira a $1800/60 = 30$ Hz, que es su primer armónico (desequilibrio). La relación de frecuencias es $r = 30/32.9 = 0.91$, **dentro de la banda prohibida** $0.8 < r < 1.25$. Con un $\\zeta$ realista del 2 %, el factor de amplificación a $r=0.91$ ya vale $D = 1/\\sqrt{(1-0.83)^2 + (2\\cdot0.02\\cdot0.91)^2} \\approx 5.7$.',
          en: 'The motor runs at $1800/60 = 30$ Hz, its first harmonic (unbalance). The frequency ratio is $r = 30/32.9 = 0.91$, **inside the forbidden band** $0.8 < r < 1.25$. With a realistic $\\zeta$ of 2 %, the magnification at $r=0.91$ is already $D = 1/\\sqrt{(1-0.83)^2 + (2\\cdot0.02\\cdot0.91)^2} \\approx 5.7$.',
        },
        tex: 'r = \\frac{f_{exc}}{f_1} = \\frac{30}{32.9} = 0.91 \\quad \\Longrightarrow \\quad \\text{no admisible}',
      },
      {
        title: { es: 'Qué cambiar', en: 'What to change' },
        text: {
          es: 'Para llevar $f_1$ por encima de $1.25 \\times 30 = 37.5$ Hz hace falta subir un 14 %, es decir aumentar $k$ un 30 %. Como $k \\propto h^3/L^3$, basta pasar el espesor de 6 a 6.6 mm, o **acortar el voladizo de 300 a 282 mm**. Acortar es casi siempre la palanca más eficaz: $k$ va con $L^{-3}$.',
          en: 'To push $f_1$ above $1.25 \\times 30 = 37.5$ Hz you need a 14 % rise, i.e. a 30 % increase in $k$. Since $k \\propto h^3/L^3$, going from 6 to 6.6 mm thickness is enough, or **shortening the cantilever from 300 to 282 mm**. Shortening is nearly always the strongest lever: $k$ scales as $L^{-3}$.',
        },
      },
    ],
    answer: {
      es: 'Pletina desnuda: $f_1 = 54.4$ Hz. Con el instrumento: $f_1 = 32.9$ Hz. Frente a una excitación de 30 Hz, $r = 0.91$ está dentro de la banda de resonancia y el diseño **no es admisible**: hay que rigidizar o acortar hasta superar los 37.5 Hz.',
      en: 'Bare bar: $f_1 = 54.4$ Hz. With the instrument: $f_1 = 32.9$ Hz. Against a 30 Hz excitation, $r = 0.91$ lies inside the resonance band and the design is **not acceptable**: stiffen or shorten until it clears 37.5 Hz.',
    },
    answerTex: 'f_{1,\\text{desnuda}} = 54.4\\ \\mathrm{Hz}, \\qquad f_{1,\\text{con masa}} = 32.9\\ \\mathrm{Hz}, \\qquad r = 0.91',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-dyn-effective-mass',
    moduleId: 'dynamics',
    lessonId: 'modal-analysis',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: '¿Cuántos modos hay que extraer?',
      en: 'How many modes must you extract?',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un equipo anclado a una bancada se analizará con el método del espectro de respuesta frente a una excitación sísmica en la dirección $X$. El modal ha devuelto los seis primeros modos con las masas efectivas de la tabla. La masa total del equipo por encima de los anclajes es de **840 kg**.',
          en: 'A unit anchored to a skid is to be analysed with the response-spectrum method against a seismic excitation in the $X$ direction. The modal run returned the first six modes with the effective masses in the table. The total unit mass above the anchors is **840 kg**.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Modo', en: 'Mode' },
          { es: '$f$ (Hz)', en: '$f$ (Hz)' },
          { es: '$M_{ef,X}$ (kg)', en: '$M_{ef,X}$ (kg)' },
          { es: 'Descripción visual', en: 'Visual description' },
        ],
        rows: [
          [{ es: '1', en: '1' }, { es: '12.4', en: '12.4' }, { es: '512', en: '512' }, { es: 'Balanceo global en $X$', en: 'Global sway in $X$' }],
          [{ es: '2', en: '2' }, { es: '15.1', en: '15.1' }, { es: '0', en: '0' }, { es: 'Balanceo global en $Y$', en: 'Global sway in $Y$' }],
          [{ es: '3', en: '3' }, { es: '21.8', en: '21.8' }, { es: '9', en: '9' }, { es: 'Torsión sobre el eje vertical', en: 'Torsion about the vertical axis' }],
          [{ es: '4', en: '4' }, { es: '38.5', en: '38.5' }, { es: '148', en: '148' }, { es: 'Segundo modo de flexión en $X$', en: 'Second bending mode in $X$' }],
          [{ es: '5', en: '5' }, { es: '44.0', en: '44.0' }, { es: '36', en: '36' }, { es: 'Flexión local de la tapa', en: 'Local bending of the cover' }],
          [{ es: '6', en: '6' }, { es: '57.2', en: '57.2' }, { es: '21', en: '21' }, { es: 'Modo de los anclajes', en: 'Anchor mode' }],
        ],
      },
    ],
    given: [
      { sym: 'M_{tot}', value: '840\\,\\text{kg}', desc: { es: 'Masa movilizable total', en: 'Total mobilisable mass' } },
      { sym: '-', value: '90\\,\\%', desc: { es: 'Masa acumulada exigida por la norma', en: 'Cumulative mass required by the code' } },
    ],
    find: {
      es: 'La masa acumulada tras cada modo, si el modal es suficiente y qué hacer con el modo 2.',
      en: 'The cumulative mass after each mode, whether the modal run is sufficient, and what to do about mode 2.',
    },
    steps: [
      {
        title: { es: 'Pasar cada masa efectiva a porcentaje', en: 'Convert each effective mass to a percentage' },
        text: {
          es: 'La masa efectiva tiene unidades de masa y no depende de la normalización de los modos, así que el porcentaje es directo.',
          en: 'Effective mass has units of mass and does not depend on mode normalisation, so the percentage is direct.',
        },
        tex: '\\frac{512}{840} = 60.9\\,\\%, \\quad 0\\,\\%, \\quad 1.1\\,\\%, \\quad 17.6\\,\\%, \\quad 4.3\\,\\%, \\quad 2.5\\,\\%',
      },
      {
        title: { es: 'Acumular', en: 'Accumulate' },
        text: {
          es: 'Lo que interesa no es la contribución individual sino la **suma**: es la fracción de la masa que el método del espectro llegará a excitar.',
          en: 'What matters is not the individual contribution but the **running sum**: it is the fraction of mass the spectrum method will actually excite.',
        },
        tex: '60.9 \\to 60.9 \\to 62.0 \\to 79.6 \\to 83.9 \\to 86.4\\ \\%',
      },
      {
        title: { es: 'Veredicto', en: 'Verdict' },
        text: {
          es: 'Con seis modos se acumula el **86.4 %**, por debajo del 90 % exigido. El análisis no es aceptable tal cual: faltaría por movilizar unos 114 kg, que en un espectro sísmico con aceleración significativa pueden representar un cortante en la base muy apreciable.',
          en: 'Six modes accumulate **86.4 %**, below the required 90 %. The analysis is not acceptable as it stands: some 114 kg remain unmobilised, which under a seismic spectrum with significant acceleration can amount to a very noticeable base shear.',
        },
        tex: '86.4\\,\\% < 90\\,\\% \\quad \\Longrightarrow \\quad \\text{insuficiente}',
      },
      {
        title: { es: 'Qué hacer: extraer más modos', en: 'What to do: extract more modes' },
        text: {
          es: 'La vía directa es ampliar el rango de extracción. Una regla fiable es extraer hasta **dos veces la frecuencia de corte del espectro** (si el espectro llega a 33 Hz, extraer hasta unos 66 Hz), o simplemente pedir 20 modos en vez de 6 — el coste adicional de un modal es despreciable.',
          en: 'The direct route is to widen the extraction range. A reliable rule is to extract up to **twice the spectrum cut-off frequency** (if the spectrum runs to 33 Hz, extract to about 66 Hz), or simply ask for 20 modes instead of 6 — the extra cost of a modal run is negligible.',
        },
      },
      {
        title: { es: 'Qué hacer: corrección de masa faltante', en: 'What to do: missing-mass correction' },
        text: {
          es: 'La alternativa estándar en análisis sísmico es la **corrección de masa faltante** o *ZPA*: la masa no capturada se trata como un bloque rígido sometido a la aceleración de periodo nulo del espectro, y esa respuesta estática se suma a la combinación modal. Todos los solvers la ofrecen; lo que **no** es aceptable es ignorar el 13.6 % y presentar el resultado.',
          en: 'The standard alternative in seismic work is the **missing-mass (ZPA) correction**: the uncaptured mass is treated as a rigid block under the spectrum’s zero-period acceleration, and that static response is added to the modal combination. Every solver offers it; what is **not** acceptable is to ignore the 13.6 % and present the result.',
        },
      },
      {
        title: { es: 'El modo 2 no es un error', en: 'Mode 2 is not an error' },
        text: {
          es: 'El modo 2 tiene masa efectiva nula en $X$ porque es un balanceo en $Y$: su forma es perpendicular a la dirección excitada y el producto $\\{\\phi\\}\\T[M]\\{r_X\\}$ se anula. No aporta nada a este análisis, pero **será el modo dominante** en el análisis con el espectro aplicado en $Y$, que hay que hacer igualmente. Lo mismo vale para el modo torsional 3, que apenas mueve el centro de masa.',
          en: 'Mode 2 has zero effective mass in $X$ because it is a sway in $Y$: its shape is perpendicular to the excited direction and the product $\\{\\phi\\}\\T[M]\\{r_X\\}$ vanishes. It contributes nothing here, but **it will be the dominant mode** in the analysis with the spectrum applied in $Y$, which must also be run. The same applies to torsional mode 3, which barely moves the centre of mass.',
        },
      },
      {
        title: { es: 'Comprobar la combinación', en: 'Check the combination' },
        text: {
          es: 'Un último detalle: los modos 1 y 2 están a 12.4 y 15.1 Hz, separados solo un 18 %. Las frecuencias próximas invalidan la hipótesis de SRSS, así que esta combinación debe hacerse con **CQC**, que incluye los términos cruzados entre modos cercanos.',
          en: 'One last detail: modes 1 and 2 sit at 12.4 and 15.1 Hz, only 18 % apart. Closely spaced frequencies invalidate the SRSS assumption, so this combination must be done with **CQC**, which includes the cross terms between neighbouring modes.',
        },
      },
    ],
    answer: {
      es: 'Acumulado: 60.9 / 60.9 / 62.0 / 79.6 / 83.9 / **86.4 %**. Insuficiente frente al 90 % exigido: hay que extraer modos hasta al menos el doble de la frecuencia de corte del espectro, o aplicar la corrección de masa faltante (ZPA). El modo 2 no está mal calculado — es el modo en $Y$, invisible para una excitación en $X$. Por la proximidad de los modos 1 y 2, la combinación debe ser CQC y no SRSS.',
      en: 'Cumulative: 60.9 / 60.9 / 62.0 / 79.6 / 83.9 / **86.4 %**. Insufficient against the 90 % requirement: extract modes to at least twice the spectrum cut-off, or apply the missing-mass (ZPA) correction. Mode 2 is not miscomputed — it is the $Y$ mode, invisible to an $X$ excitation. Because modes 1 and 2 are closely spaced, the combination must be CQC, not SRSS.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-dyn-rayleigh-fit',
    moduleId: 'dynamics',
    lessonId: 'damping',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 16,
    title: {
      es: 'Ajustar α y β de Rayleigh y ver qué se pierde',
      en: 'Fitting Rayleigh’s α and β — and seeing what it costs',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Vas a lanzar un transitorio directo (sin superposición modal, porque hay contacto) sobre una estructura atornillada. Los ensayos sobre estructuras similares indican $\\zeta = 2\\,\\%$. Los modos con masa efectiva relevante están entre 15 Hz y 120 Hz. Ajusta los coeficientes de Rayleigh y evalúa el amortiguamiento que realmente obtendrás a 42 Hz y a 400 Hz.',
          en: 'You are about to run a direct transient (no modal superposition, because there is contact) on a bolted structure. Tests on similar structures indicate $\\zeta = 2\\,\\%$. The modes with meaningful effective mass lie between 15 Hz and 120 Hz. Fit the Rayleigh coefficients and evaluate the damping you will actually get at 42 Hz and at 400 Hz.',
        },
      },
      {
        kind: 'callout',
        tone: 'tip',
        text: {
          es: 'Las unidades de $\\alpha$ y $\\beta$ son la mejor forma de no equivocarse: $\\alpha$ va en $\\mathrm{s^{-1}}$ y $\\beta$ en $\\mathrm{s}$. Si tu resultado no tiene esas unidades, has mezclado hercios con radianes por segundo.',
          en: 'The units of $\\alpha$ and $\\beta$ are the best guard against slips: $\\alpha$ is in $\\mathrm{s^{-1}}$ and $\\beta$ in $\\mathrm{s}$. If your result has different units, you have mixed hertz with radians per second.',
        },
      },
    ],
    given: [
      { sym: '\\zeta', value: '0.02', desc: { es: 'Amortiguamiento objetivo', en: 'Target damping ratio' } },
      { sym: 'f_1', value: '15\\,\\text{Hz}', desc: { es: 'Extremo inferior del rango de interés', en: 'Lower end of the band of interest' } },
      { sym: 'f_2', value: '120\\,\\text{Hz}', desc: { es: 'Extremo superior del rango de interés', en: 'Upper end of the band of interest' } },
    ],
    find: {
      es: '$\\alpha$ y $\\beta$; el $\\zeta$ efectivo a 42 Hz y a 400 Hz; y la amplificación $Q$ en el primer modo.',
      en: '$\\alpha$ and $\\beta$; the effective $\\zeta$ at 42 Hz and at 400 Hz; and the amplification $Q$ at the first mode.',
    },
    steps: [
      {
        title: { es: 'Pasar a rad/s', en: 'Convert to rad/s' },
        text: {
          es: 'Las fórmulas de Rayleigh están escritas en frecuencia circular. Éste es el paso donde se cuela el factor $2\\pi$ en la mitad de los cálculos a mano.',
          en: 'Rayleigh’s formulas are written in circular frequency. This is the step where a factor of $2\\pi$ sneaks into half of all hand calculations.',
        },
        tex: '\\omega_1 = 2\\pi(15) = 94.25\\ \\mathrm{rad/s}, \\qquad \\omega_2 = 2\\pi(120) = 753.98\\ \\mathrm{rad/s}',
      },
      {
        title: { es: 'Coeficiente proporcional a la masa', en: 'Mass-proportional coefficient' },
        text: {
          es: 'Es el término que amortigua los modos bajos. Físicamente equivale a sumergir la estructura en un fluido viscoso: la fuerza se opone a la velocidad absoluta de cada nodo.',
          en: 'This is the term that damps the low modes. Physically it is equivalent to immersing the structure in a viscous fluid: the force opposes each node’s absolute velocity.',
        },
        tex: '\\alpha = 2\\zeta\\,\\frac{\\omega_1\\omega_2}{\\omega_1+\\omega_2} = 0.04 \\times \\frac{94.25 \\times 753.98}{848.23} = 3.351\\ \\mathrm{s^{-1}}',
      },
      {
        title: { es: 'Coeficiente proporcional a la rigidez', en: 'Stiffness-proportional coefficient' },
        text: {
          es: 'Es el término que amortigua los modos altos, y el que representa de forma aproximada la histéresis interna del material y la fricción en las uniones.',
          en: 'This is the term that damps the high modes, and the one that loosely represents internal material hysteresis and joint friction.',
        },
        tex: '\\beta = \\frac{2\\zeta}{\\omega_1+\\omega_2} = \\frac{0.04}{848.23} = 4.716\\times10^{-5}\\ \\mathrm{s}',
      },
      {
        title: { es: 'El mínimo de la curva', en: 'The minimum of the curve' },
        text: {
          es: 'La curva $\\zeta(\\omega)$ tiene forma de U. Derivando e igualando a cero se obtiene su mínimo, que cae siempre entre las dos frecuencias de ajuste. Es el punto donde la estructura está **menos** amortiguada de lo que pretendías.',
          en: 'The $\\zeta(\\omega)$ curve is U-shaped. Differentiating and setting to zero gives its minimum, which always falls between the two fitting frequencies. It is the point where the structure is **less** damped than you intended.',
        },
        tex: '\\omega^{*} = \\sqrt{\\frac{\\alpha}{\\beta}} = 266.6\\ \\mathrm{rad/s} = 42.4\\ \\mathrm{Hz}, \\qquad \\zeta_{\\min} = \\sqrt{\\alpha\\beta} = 1.26\\,\\%',
      },
      {
        title: { es: 'Amortiguamiento a 42 Hz', en: 'Damping at 42 Hz' },
        text: {
          es: 'Como era de esperar, a mitad de banda estamos prácticamente en el mínimo. Obtienes un 1.26 % donde querías un 2 %: un error del 37 % por defecto, que se traduce en picos de resonancia un 59 % más altos de lo previsto.',
          en: 'As expected, mid-band we are essentially at the minimum. You get 1.26 % where you wanted 2 %: a 37 % shortfall, which translates into resonance peaks 59 % higher than intended.',
        },
        tex: '\\zeta(42\\,\\mathrm{Hz}) = \\frac{3.351}{2(263.9)} + \\frac{4.716\\times10^{-5}(263.9)}{2} = 0.00635 + 0.00622 = 1.26\\,\\%',
      },
      {
        title: { es: 'Amortiguamiento a 400 Hz', en: 'Damping at 400 Hz' },
        text: {
          es: 'Aquí está la otra cara del modelo. Fuera del rango ajustado, el término $\\beta$ crece sin control y los modos altos quedan **tres veces más amortiguados** de lo real: prácticamente eliminados de la respuesta.',
          en: 'Here is the model’s other face. Outside the fitted range the $\\beta$ term grows unchecked and the high modes end up **three times more damped** than reality: essentially removed from the response.',
        },
        tex: '\\zeta(400\\,\\mathrm{Hz}) = \\frac{3.351}{2(2513)} + \\frac{4.716\\times10^{-5}(2513)}{2} = 0.00067 + 0.05926 = 5.99\\,\\%',
      },
      {
        title: { es: 'Amplificación en el primer modo', en: 'Amplification at the first mode' },
        text: {
          es: 'En $\\omega_1 = 15$ Hz el ajuste es exacto, $\\zeta = 2\\,\\%$, así que la respuesta en resonancia será 25 veces la estática. Para que te hagas una idea de la sensibilidad: si el amortiguamiento real fuese del 1 %, el pico sería de 50 — **el doble** — con el mismo modelo y la misma malla.',
          en: 'At $\\omega_1 = 15$ Hz the fit is exact, $\\zeta = 2\\,\\%$, so the resonant response will be 25 times the static one. To gauge the sensitivity: if the real damping were 1 %, the peak would be 50 — **twice as high** — with the same model and the same mesh.',
        },
        tex: 'Q = \\frac{1}{2\\zeta} = \\frac{1}{0.04} = 25',
      },
      {
        title: { es: 'Conclusión práctica', en: 'Practical conclusion' },
        text: {
          es: 'Si la respuesta de tu modelo está dominada por un solo modo alrededor de 42 Hz, ajusta las dos frecuencias **más cerca de él** — por ejemplo 30 y 60 Hz — en lugar de abarcar todo el rango. Rayleigh solo acierta en dos puntos: elígelos donde te importa.',
            en: 'If your model’s response is dominated by a single mode around 42 Hz, fit the two frequencies **closer to it** — say 30 and 60 Hz — instead of spanning the whole range. Rayleigh is only exact at two points: put them where it matters.',
        },
      },
    ],
    answer: {
      es: '$\\alpha = 3.35\\ \\mathrm{s^{-1}}$ y $\\beta = 4.72\\times10^{-5}\\ \\mathrm{s}$. A 42 Hz se obtiene $\\zeta = 1.26\\,\\%$ (el mínimo de la curva); a 400 Hz, $\\zeta = 5.99\\,\\%$, tres veces el objetivo. En el primer modo, $Q = 25$.',
      en: '$\\alpha = 3.35\\ \\mathrm{s^{-1}}$ and $\\beta = 4.72\\times10^{-5}\\ \\mathrm{s}$. At 42 Hz you get $\\zeta = 1.26\\,\\%$ (the curve’s minimum); at 400 Hz, $\\zeta = 5.99\\,\\%$, three times the target. At the first mode, $Q = 25$.',
    },
    answerTex: '\\alpha = 3.35\\ \\mathrm{s^{-1}}, \\quad \\beta = 4.72\\times10^{-5}\\ \\mathrm{s}, \\quad \\zeta_{\\min} = 1.26\\,\\%',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-dyn-courant-timestep',
    moduleId: 'dynamics',
    lessonId: 'explicit-vs-implicit',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Paso de tiempo explícito, un elemento rebelde y escalado de masa',
      en: 'Explicit time step, one rogue element, and mass scaling',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un travesaño de parachoques de acero se simula en dinámica explícita para un impacto frontal de 120 ms. La malla de cáscaras tiene un tamaño nominal de 3 mm, pero tras un remallado local alrededor de un agujero ha aparecido un elemento con una arista mínima de 0.4 mm.',
          en: 'A steel bumper beam is run in explicit dynamics for a 120 ms frontal impact. The shell mesh has a nominal size of 3 mm, but after a local remesh around a hole one element has ended up with a minimum edge of 0.4 mm.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'Calcula el paso de tiempo estable con la malla nominal y el número de pasos del análisis.', en: 'Compute the stable time step with the nominal mesh and the number of steps in the analysis.' },
          { es: 'Repite con el elemento de 0.4 mm. ¿Cuánto se encarece el análisis?', en: 'Repeat with the 0.4 mm element. By how much does the analysis get more expensive?' },
          { es: 'Determina el factor de escalado de masa necesario para que ese elemento no mande, y comenta si es aceptable.', en: 'Determine the mass-scaling factor needed so that element no longer rules, and comment on whether it is acceptable.' },
          { es: 'Razona si en este análisis concreto el escalado de masa es defendible.', en: 'Reason about whether mass scaling is defensible in this particular analysis.' },
        ],
      },
    ],
    given: [
      { sym: 'E', value: '210\\,\\text{GPa}', desc: { es: 'Módulo de Young del acero', en: 'Young’s modulus of steel' } },
      { sym: '\\rho', value: '7850\\,\\text{kg/m}^3', desc: { es: 'Densidad del acero', en: 'Steel density' } },
      { sym: 'L_{nom}', value: '3\\,\\text{mm}', desc: { es: 'Arista nominal de la malla', en: 'Nominal mesh edge' } },
      { sym: 'L_{min}', value: '0.4\\,\\text{mm}', desc: { es: 'Arista del elemento degenerado', en: 'Edge of the degenerate element' } },
      { sym: 't_{sim}', value: '120\\,\\text{ms}', desc: { es: 'Duración simulada', en: 'Simulated duration' } },
      { sym: 'f_s', value: '0.9', desc: { es: 'Factor de seguridad del solver', en: 'Solver safety factor' } },
    ],
    find: {
      es: 'Los dos pasos de tiempo, los dos números de pasos, el factor de escalado de masa y tu veredicto.',
      en: 'Both time steps, both step counts, the mass-scaling factor, and your verdict.',
    },
    hints: [
      {
        es: 'Empieza por la velocidad de onda: $c = \\sqrt{E/\\rho}$. Para el acero debe salirte algo muy cercano a 5 170 m/s. Si te sale 5.17, has olvidado que $E$ está en pascales.',
        en: 'Start with the wave speed: $c = \\sqrt{E/\\rho}$. For steel it should come out very close to 5,170 m/s. If you get 5.17, you forgot that $E$ is in pascals.',
      },
      {
        es: 'El paso de tiempo es $\\Delta t = f_s L_{\\min}/c$ y el número de pasos es simplemente $t_{sim}/\\Delta t$. Fíjate en que el coste es **lineal** con el número de pasos: no hay sistema que factorizar.',
        en: 'The time step is $\\Delta t = f_s L_{\\min}/c$ and the number of steps is simply $t_{sim}/\\Delta t$. Note that cost is **linear** in the number of steps: there is no system to factorise.',
      },
      {
        es: 'Para el escalado: $c$ depende de $\\rho$ bajo raíz cuadrada. Si necesitas reducir $c$ en un factor $n$ para recuperar el paso original, la densidad debe multiplicarse por $n^2$.',
        en: 'For the scaling: $c$ depends on $\\rho$ under a square root. If you need to reduce $c$ by a factor $n$ to recover the original step, density must be multiplied by $n^2$.',
      },
      {
        es: 'Para la última pregunta, pregúntate qué magnitud gobierna el problema. En un impacto, lo que hay que disipar es $\\tfrac12 m v^2$. ¿Cuánta masa estás añadiendo, y sobre cuántos elementos?',
        en: 'For the last question, ask what quantity governs the problem. In an impact, what must be dissipated is $\\tfrac12 m v^2$. How much mass are you adding, and over how many elements?',
      },
    ],
    answer: {
      es: '$c = \\sqrt{210\\times10^9/7850} = 5\\,172$ m/s. **Malla nominal:** $\\Delta t = 0.9(0.003)/5172 = 5.22\\times10^{-7}$ s, es decir unos **230 000 pasos**. **Con el elemento de 0.4 mm:** $\\Delta t = 6.96\\times10^{-8}$ s, unos **1 724 000 pasos**: el análisis cuesta **7.5 veces más** por culpa de un solo elemento. **Escalado:** para recuperar el paso original hay que reducir $c$ en ese elemento un factor 7.5, luego multiplicar su densidad por $7.5^2 = 56$. Suena brutal, pero afecta a un elemento de 0.4 mm entre cientos de miles: la masa añadida al modelo completo es despreciable, muy por debajo del 1 %. **Veredicto:** el escalado selectivo es aquí claramente preferible, aunque lo correcto de verdad es arreglar la malla — un elemento de 0.4 mm en una chapa de 1.6 mm no aporta nada. Si en cambio hubiera que escalar globalmente toda la pieza, el escalado sería inadmisible: en un impacto la energía cinética **es** el problema, y añadir masa cambia la energía a disipar.',
      en: '$c = \\sqrt{210\\times10^9/7850} = 5{,}172$ m/s. **Nominal mesh:** $\\Delta t = 0.9(0.003)/5172 = 5.22\\times10^{-7}$ s, about **230,000 steps**. **With the 0.4 mm element:** $\\Delta t = 6.96\\times10^{-8}$ s, about **1,724,000 steps**: the analysis costs **7.5 times more** because of a single element. **Scaling:** to recover the original step you must reduce $c$ in that element by a factor of 7.5, so multiply its density by $7.5^2 = 56$. That sounds brutal, but it affects one 0.4 mm element among hundreds of thousands: the mass added to the whole model is negligible, far below 1 %. **Verdict:** selective scaling is clearly preferable here, although the genuinely correct fix is to repair the mesh — a 0.4 mm element in a 1.6 mm panel contributes nothing. If instead the whole part had to be scaled globally, scaling would be unacceptable: in an impact the kinetic energy **is** the problem, and adding mass changes the energy to be dissipated.',
    },
    answerTex: '\\Delta t_{nom} = 5.22\\times10^{-7}\\,\\mathrm{s}, \\quad \\Delta t_{min} = 6.96\\times10^{-8}\\,\\mathrm{s}, \\quad \\rho \\to 56\\rho',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-dyn-random-3sigma',
    moduleId: 'dynamics',
    lessonId: 'response-spectrum-random',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Vibración aleatoria: de 1σ a un veredicto',
      en: 'Random vibration: from 1σ to a verdict',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una caja de electrónica montada sobre cuatro soportes se califica frente a una PSD de ensayo plana de $0.04\\ \\mathrm{g^2/Hz}$ entre 50 y 500 Hz. El modal da un único modo dominante a 180 Hz, con el 92 % de la masa efectiva en la dirección de la excitación. El ensayo de decremento logarítmico sobre un prototipo da $\\zeta = 4.2\\,\\%$.',
          en: 'An electronics box on four mounts is qualified against a flat test PSD of $0.04\\ \\mathrm{g^2/Hz}$ between 50 and 500 Hz. The modal run gives a single dominant mode at 180 Hz, carrying 92 % of the effective mass in the excitation direction. A log-decrement test on a prototype gives $\\zeta = 4.2\\,\\%$.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'Estima la aceleración de respuesta RMS con la ecuación de Miles.', en: 'Estimate the RMS response acceleration with Miles’ equation.' },
          { es: 'El solver de vibración aleatoria devuelve un esfuerzo de von Mises de 23 MPa en el radio de acuerdo del soporte. ¿Pasa la pieza, con un material de $\\sigma_y = 240$ MPa y un coeficiente de seguridad exigido de 1.5?', en: 'The random-vibration solver reports a von Mises stress of 23 MPa at the mount fillet. Does the part pass, for a material with $\\sigma_y = 240$ MPa and a required safety factor of 1.5?' },
          { es: 'Un compañero propone rigidizar el soporte para subir el modo de 180 a 320 Hz. ¿Mejora la situación?', en: 'A colleague proposes stiffening the mount to raise the mode from 180 to 320 Hz. Does that improve matters?' },
          { es: '¿Qué pasaría si el amortiguamiento real fuese del 1 % en lugar del 4.2 %?', en: 'What would happen if the real damping were 1 % instead of 4.2 %?' },
        ],
      },
    ],
    given: [
      { sym: 'W', value: '0.04\\ \\mathrm{g^2/Hz}', desc: { es: 'PSD de entrada, plana en la banda', en: 'Input PSD, flat across the band' } },
      { sym: 'f_n', value: '180\\,\\text{Hz}', desc: { es: 'Frecuencia del modo dominante', en: 'Frequency of the dominant mode' } },
      { sym: '\\zeta', value: '0.042', desc: { es: 'Razón de amortiguamiento medida', en: 'Measured damping ratio' } },
      { sym: '\\sigma_{1\\sigma}', value: '23\\,\\text{MPa}', desc: { es: 'Esfuerzo de von Mises reportado por el solver', en: 'Von Mises stress reported by the solver' } },
      { sym: '\\sigma_y', value: '240\\,\\text{MPa}', desc: { es: 'Límite elástico del soporte', en: 'Yield strength of the mount' } },
    ],
    find: {
      es: 'La aceleración RMS, el veredicto $3\\sigma$, el efecto de rigidizar y la sensibilidad al amortiguamiento.',
      en: 'The RMS acceleration, the $3\\sigma$ verdict, the effect of stiffening, and the damping sensitivity.',
    },
    hints: [
      {
        es: 'Primero convierte $\\zeta$ en $Q$: $Q = 1/(2\\zeta)$. Con un 4.2 % debe salirte algo cercano a 12.',
        en: 'First convert $\\zeta$ into $Q$: $Q = 1/(2\\zeta)$. With 4.2 % it should come out near 12.',
      },
      {
        es: 'La ecuación de Miles es $\\sigma_a = \\sqrt{(\\pi/2)\\,f_n\\,Q\\,W}$. El resultado sale directamente en $g$ si $W$ está en $\\mathrm{g^2/Hz}$.',
        en: 'Miles’ equation is $\\sigma_a = \\sqrt{(\\pi/2)\\,f_n\\,Q\\,W}$. The result comes straight out in $g$ if $W$ is in $\\mathrm{g^2/Hz}$.',
      },
      {
        es: 'Recuerda qué nivel estadístico reporta el solver por defecto. No compares ese número directamente con un admisible: el criterio de la industria es $3\\sigma$.',
        en: 'Remember which statistical level the solver reports by default. Do not compare that number directly with an allowable: the industry criterion is $3\\sigma$.',
      },
      {
        es: 'Para la pregunta 3, mira cómo entra $f_n$ en la ecuación de Miles. Si la PSD sigue siendo plana en la nueva frecuencia, ¿la respuesta sube o baja?',
        en: 'For question 3, look at how $f_n$ enters Miles’ equation. If the PSD is still flat at the new frequency, does the response go up or down?',
      },
    ],
    answer: {
      es: '**1.** $Q = 1/(2\\times0.042) = 11.9$. Miles: $\\sigma_a = \\sqrt{1.5708 \\times 180 \\times 11.9 \\times 0.04} = \\sqrt{134.6} = \\mathbf{11.6\\ g}$ RMS ($1\\sigma$). **2.** El solver reporta $1\\sigma$: el valor de dimensionamiento es $3\\sigma = 3 \\times 23 = 69$ MPa. El admisible es $240/1.5 = 160$ MPa, así que **pasa**, con un margen real de $160/69 = 2.3$. Nota el peligro: si hubieras comparado los 23 MPa directamente, el margen aparente habría sido de 7 — tres veces optimista. **3.** No: $\\sigma_a \\propto \\sqrt{f_n}$, así que subir de 180 a 320 Hz **aumenta** la respuesta un factor $\\sqrt{320/180} = 1.33$. Con una PSD plana, rigidizar empeora las cosas. Lo que sí funciona es sacar la resonancia de la banda de PSD alta (por encima de 500 Hz) o añadir amortiguamiento. **4.** Con $\\zeta = 1\\,\\%$, $Q = 50$ y la respuesta se multiplica por $\\sqrt{50/11.9} = 2.05$: $\\sigma_a = 23.8\\ g$ y el esfuerzo $3\\sigma$ sube a 141 MPa, rozando el admisible de 160 MPa. El resultado es extremadamente sensible al amortiguamiento, que es precisamente el dato peor conocido — razón suficiente para justificar el ensayo de decremento logarítmico.',
      en: '**1.** $Q = 1/(2\\times0.042) = 11.9$. Miles: $\\sigma_a = \\sqrt{1.5708 \\times 180 \\times 11.9 \\times 0.04} = \\sqrt{134.6} = \\mathbf{11.6\\ g}$ RMS ($1\\sigma$). **2.** The solver reports $1\\sigma$: the sizing value is $3\\sigma = 3 \\times 23 = 69$ MPa. The allowable is $240/1.5 = 160$ MPa, so it **passes**, with a real margin of $160/69 = 2.3$. Note the trap: comparing the 23 MPa directly would have shown an apparent margin of 7 — three times too optimistic. **3.** No: $\\sigma_a \\propto \\sqrt{f_n}$, so moving from 180 to 320 Hz **increases** the response by a factor of $\\sqrt{320/180} = 1.33$. With a flat PSD, stiffening makes things worse. What does work is moving the resonance out of the high-PSD band (above 500 Hz) or adding damping. **4.** With $\\zeta = 1\\,\\%$, $Q = 50$ and the response is multiplied by $\\sqrt{50/11.9} = 2.05$: $\\sigma_a = 23.8\\ g$ and the $3\\sigma$ stress rises to 141 MPa, brushing the 160 MPa allowable. The result is extremely sensitive to damping, which is precisely the least well-known input — reason enough to justify the log-decrement test.',
    },
    answerTex: '\\sigma_a = 11.6\\ g\\ (1\\sigma), \\qquad \\sigma_{3\\sigma} = 69\\ \\mathrm{MPa} < 160\\ \\mathrm{MPa}',
  },
]
