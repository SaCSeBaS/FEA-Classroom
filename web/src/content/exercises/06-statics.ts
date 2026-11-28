import type { Exercise } from '../types'

export const staticsExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-stat-bearing-pressure',
    moduleId: 'statics',
    lessonId: 'loads-and-restraints',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 12,
    title: {
      es: 'Convertir la carga de un pasador en presión de apoyo',
      en: 'Converting a pin load into bearing pressure',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una horquilla de acero transmite 12 kN a través de un pasador de $\\varnothing 20$ mm alojado en un agujero de pared de 8 mm de espesor. No vas a modelar el pasador: quieres aplicar su efecto como carga sobre el agujero. Calcula la presión máxima con la distribución coseno y compárala con la de repartir la fuerza uniformemente sobre el área proyectada.',
          en: 'A steel clevis transmits 12 kN through a $\\varnothing 20$ mm pin housed in a hole with an 8 mm wall thickness. You are not going to model the pin: you want to apply its effect as a load on the hole. Compute the peak pressure with the cosine distribution and compare it with spreading the force uniformly over the projected area.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Esta conversión es de las pocas decisiones de carga que tienen una respuesta exacta. Vale la pena hacerla a mano una vez: te dice exactamente qué está haciendo el botón «bearing load» de tu software.',
          en: 'This conversion is one of the few load decisions with an exact answer. It is worth doing by hand once: it tells you exactly what your software’s “bearing load” button is doing.',
        },
      },
    ],
    given: [
      { sym: 'F', value: '12\\,\\text{kN}', desc: { es: 'Carga transmitida por el pasador', en: 'Load transmitted by the pin' } },
      { sym: 'd', value: '20\\,\\text{mm}', desc: { es: 'Diámetro del agujero', en: 'Hole diameter' } },
      { sym: 't', value: '8\\,\\text{mm}', desc: { es: 'Espesor de pared del agujero', en: 'Hole wall thickness' } },
    ],
    find: {
      es: 'La presión uniforme equivalente, la presión máxima de la distribución coseno y la relación entre ambas.',
      en: 'The equivalent uniform pressure, the peak pressure of the cosine distribution, and the ratio between them.',
    },
    steps: [
      {
        title: { es: 'Área proyectada', en: 'Projected area' },
        text: {
          es: 'La superficie que resiste la carga es cilíndrica, pero lo que importa para el equilibrio es su proyección sobre el plano perpendicular a la carga: un rectángulo de $d \\times t$.',
          en: 'The surface carrying the load is cylindrical, but what matters for equilibrium is its projection onto the plane perpendicular to the load: a $d \\times t$ rectangle.',
        },
        tex: 'A_{\\text{proy}} = d\\,t = (0.020)(0.008) = 1.60\\times10^{-4}\\ \\mathrm{m^2}',
      },
      {
        title: { es: 'Presión uniforme equivalente', en: 'Equivalent uniform pressure' },
        text: {
          es: 'Es el esfuerzo de aplastamiento nominal que usan las normas de uniones: fuerza partido por área proyectada. Es una **media**, no un máximo.',
          en: 'This is the nominal bearing stress used by joint design codes: force over projected area. It is a **mean**, not a maximum.',
        },
        tex: '\\sigma_b = \\frac{F}{d\\,t} = \\frac{12\\,000}{1.60\\times10^{-4}} = 75.0\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'De dónde sale el coseno', en: 'Where the cosine comes from' },
        text: {
          es: 'Un pasador rígido que entra en un agujero de su mismo diámetro comprime más donde empuja de frente y nada en los bordes a 90°. La distribución que satisface eso, y que es la hipótesis estándar, es $p(\\theta) = p_0\\cos\\theta$ sobre la mitad comprimida.',
          en: 'A rigid pin in a hole of the same diameter presses hardest where it pushes head-on and not at all at the 90° edges. The distribution satisfying that, and the standard assumption, is $p(\\theta) = p_0\\cos\\theta$ over the compressed half.',
        },
      },
      {
        title: { es: 'Integrar para obtener la resultante', en: 'Integrate to get the resultant' },
        text: {
          es: 'Solo la componente de la presión en la dirección de la carga contribuye a la resultante, de ahí el segundo coseno. El elemento de área sobre el cilindro es $(d/2)\\,t\\,\\dd\\theta$.',
          en: 'Only the component of pressure along the load direction contributes to the resultant, hence the second cosine. The area element on the cylinder is $(d/2)\\,t\\,\\dd\\theta$.',
        },
        tex: 'F = \\int_{-\\pi/2}^{\\pi/2} p_0\\cos\\theta \\cdot \\cos\\theta \\cdot \\frac{d}{2}\\,t\\,\\dd\\theta = p_0\\,\\frac{d\\,t}{2}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{4}\\,p_0\\,d\\,t',
      },
      {
        title: { es: 'Despejar la presión máxima', en: 'Solve for the peak pressure' },
        text: {
          es: 'Invirtiendo la relación anterior:',
          en: 'Inverting the relation above:',
        },
        tex: 'p_0 = \\frac{4F}{\\pi\\,d\\,t} = \\frac{4(12\\,000)}{\\pi(1.60\\times10^{-4})} = 95.5\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'La relación, que conviene memorizar', en: 'The ratio, worth memorising' },
        text: {
          es: 'La presión máxima real es exactamente $4/\\pi$ veces la nominal. Es un 27 % más, y es constante: no depende de $F$, ni de $d$, ni de $t$.',
          en: 'The true peak pressure is exactly $4/\\pi$ times the nominal. That is 27 % more, and it is constant: independent of $F$, $d$ and $t$.',
        },
        tex: '\\frac{p_0}{\\sigma_b} = \\frac{4}{\\pi} = 1.273',
      },
      {
        title: { es: 'Lo que no debes hacer', en: 'What not to do' },
        text: {
          es: 'Dos alternativas tentadoras y malas. **Aplicar los 12 kN como fuerza puntual en un nodo del agujero**: presión infinita, singularidad, esfuerzo que no converge. **Aplicar presión uniforme sobre toda la circunferencia**: la resultante sería nula por simetría y la pieza no recibiría carga neta, aunque los esfuerzos locales salgan distintos de cero. Y si lo que te interesa es el esfuerzo **en el borde del agujero**, ni siquiera la distribución coseno basta: habría que modelar el pasador con contacto, que concentra más la presión aún.',
          en: 'Two tempting, bad alternatives. **Applying the 12 kN as a point force at one node of the hole**: infinite pressure, a singularity, a stress that never converges. **Applying uniform pressure around the full circumference**: the resultant would vanish by symmetry and the part would take no net load, even though local stresses come out non-zero. And if what you care about is the stress **at the hole edge**, even the cosine distribution is not enough: you would need to model the pin with contact, which concentrates pressure further still.',
        },
      },
    ],
    answer: {
      es: '$\\sigma_b = 75.0$ MPa (nominal, área proyectada); $p_0 = 95.5$ MPa (máxima real). La relación es exactamente $4/\\pi = 1.273$, independiente de los datos.',
      en: '$\\sigma_b = 75.0$ MPa (nominal, projected area); $p_0 = 95.5$ MPa (true peak). The ratio is exactly $4/\\pi = 1.273$, independent of the data.',
    },
    answerTex: '\\sigma_b = 75.0\\ \\mathrm{MPa}, \\quad p_0 = 95.5\\ \\mathrm{MPa}, \\quad p_0/\\sigma_b = 4/\\pi',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-stat-reaction-check',
    moduleId: 'statics',
    lessonId: 'interpreting-results',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Las reacciones no cierran: encontrar la fuga',
      en: 'The reactions do not close: finding the leak',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un soporte en voladizo está atornillado a un bastidor por la cara $x = 0$ y soporta una fuerza vertical de 10 kN aplicada en $x = 150$ mm. El análisis incluye peso propio: la masa del soporte es de 24.5 kg y su centro de masa está en $x = 62$ mm. Se ha resuelto un análisis estático lineal y el post-proceso reporta las sumas de reacciones que se dan abajo. Verifica el equilibrio y diagnostica lo que falta.',
          en: 'A cantilever bracket is bolted to a frame on the $x = 0$ face and carries a 10 kN vertical force applied at $x = 150$ mm. The analysis includes self-weight: the bracket’s mass is 24.5 kg with its centre of mass at $x = 62$ mm. A linear static analysis has been solved and post-processing reports the reaction sums given below. Verify equilibrium and diagnose what is missing.',
        },
      },
      {
        kind: 'code',
        lang: 'reporte del solver',
        code:
          'Suma de reacciones    Ry = +9 480 N\n' +
          'Suma de momentos      Mz = +1 401 N·m   (respecto al origen)\n' +
          'Carga aplicada        Fy = -10 000 N  en x = 150 mm\n' +
          'Gravedad              g  = 9.81 m/s^2  (-y)',
      },
    ],
    given: [
      { sym: 'F', value: '10\\,\\text{kN}', desc: { es: 'Carga aplicada, dirección $-y$', en: 'Applied load, $-y$ direction' } },
      { sym: 'x_F', value: '150\\,\\text{mm}', desc: { es: 'Posición de la carga', en: 'Load position' } },
      { sym: 'm', value: '24.5\\,\\text{kg}', desc: { es: 'Masa del soporte', en: 'Bracket mass' } },
      { sym: 'x_{cm}', value: '62\\,\\text{mm}', desc: { es: 'Centro de masa', en: 'Centre of mass' } },
      { sym: 'R_y', value: '9\\,480\\,\\text{N}', desc: { es: 'Suma de reacciones reportada', en: 'Reported reaction sum' } },
      { sym: 'M_z', value: '1\\,401\\,\\text{N·m}', desc: { es: 'Suma de momentos reportada', en: 'Reported moment sum' } },
    ],
    find: {
      es: 'El desequilibrio de fuerza y de momento, el punto por el que se está escapando la carga, y la causa probable.',
      en: 'The force and moment imbalance, the point through which the load is escaping, and the probable cause.',
    },
    steps: [
      {
        title: { es: 'Carga total aplicada', en: 'Total applied load' },
        text: {
          es: 'Lo primero es incluir el peso propio, que es exactamente lo que más se olvida en esta comprobación.',
          en: 'First, include self-weight, which is precisely what gets forgotten in this check most often.',
        },
        tex: 'W = m\\,g = 24.5 \\times 9.81 = 240.3\\ \\mathrm{N} \\qquad \\sum F_y^{\\text{apl}} = -(10\\,000 + 240.3) = -10\\,240.3\\ \\mathrm{N}',
      },
      {
        title: { es: 'Balance de fuerzas', en: 'Force balance' },
        text: {
          es: 'La suma de reacciones debería valer exactamente $+10\\,240.3$ N. No lo hace.',
          en: 'The reaction sum should be exactly $+10{,}240.3$ N. It is not.',
        },
        tex: '\\Delta F = 10\\,240.3 - 9\\,480 = 760.3\\ \\mathrm{N} \\qquad \\frac{\\Delta F}{F_{\\text{total}}} = 7.4\\ \\%',
      },
      {
        title: { es: 'Momento aplicado respecto al origen', en: 'Applied moment about the origin' },
        text: {
          es: 'Cada carga aporta su fuerza por su brazo. Ambas son negativas en $z$ porque ambas tienden a girar el soporte en el mismo sentido.',
          en: 'Each load contributes its force times its lever arm. Both are negative in $z$ because both tend to rotate the bracket the same way.',
        },
        tex: 'M_z^{\\text{apl}} = -(10\\,000)(0.150) - (240.3)(0.062) = -1\\,500 - 14.9 = -1\\,514.9\\ \\mathrm{N\\,m}',
      },
      {
        title: { es: 'Balance de momentos', en: 'Moment balance' },
        text: {
          es: 'La reacción debería devolver $+1\\,514.9$ N·m. Reporta 1 401.',
          en: 'The reaction should return $+1{,}514.9$ N·m. It reports 1,401.',
        },
        tex: '\\Delta M = 1\\,514.9 - 1\\,401 = 113.9\\ \\mathrm{N\\,m}',
      },
      {
        title: { es: 'Localizar la fuga', en: 'Locate the leak' },
        text: {
          es: 'Aquí está el truco que convierte una comprobación en un diagnóstico. Si una fuerza de 760.3 N se está yendo por un camino no contabilizado, el momento que falta te dice **dónde** está actuando.',
          en: 'Here is the trick that turns a check into a diagnosis. If a force of 760.3 N is escaping through an unaccounted path, the missing moment tells you **where** it acts.',
        },
        tex: 'x_{\\text{fuga}} = \\frac{\\Delta M}{\\Delta F} = \\frac{113.9}{760.3} = 0.1498\\ \\mathrm{m} \\approx 150\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Interpretar el resultado', en: 'Interpret the result' },
        text: {
          es: '150 mm es exactamente el punto de aplicación de la carga. No es una coincidencia: hay **algo más** en ese punto que está sosteniendo el soporte y absorbiendo un 7.4 % de la carga. Las causas habituales, en orden de frecuencia: un *desplazamiento remoto* aplicado en lugar de una *fuerza remota*; un acoplamiento rígido anclado a tierra; un apoyo o un contacto definido en la cara cargada y olvidado; o resortes débiles automáticos colocados precisamente donde la rigidez era baja.',
          en: '150 mm is exactly the load application point. That is no coincidence: there is **something else** at that point holding the bracket and absorbing 7.4 % of the load. The usual causes, in order of frequency: a *remote displacement* applied instead of a *remote force*; a rigid coupling anchored to ground; a support or contact defined on the loaded face and forgotten; or automatic weak springs placed exactly where stiffness was low.',
        },
      },
      {
        title: { es: 'Por qué esto importa tanto', en: 'Why this matters so much' },
        text: {
          es: 'Un 7.4 % de carga perdida no parece grave hasta que te das cuenta de que ese 7.4 % **no se ha repartido proporcionalmente**: se ha ido por un único punto, cambiando el camino de carga completo. El esfuerzo en el empotramiento sale bajo, el momento flector del voladizo sale bajo, y el modelo es no conservador. Ningún refinamiento de malla lo arregla, y el contorno de von Mises se ve perfectamente razonable.',
          en: '7.4 % of lost load does not sound serious until you realise that 7.4 % **was not shed proportionally**: it left through a single point, changing the entire load path. The stress at the support comes out low, the cantilever bending moment comes out low, and the model is non-conservative. No amount of mesh refinement fixes it, and the von Mises contour looks perfectly reasonable.',
        },
      },
      {
        title: { es: 'La comprobación que cierra', en: 'The check that closes' },
        text: {
          es: 'Tras corregir el modelo, el equilibrio debe cerrar con un residuo del orden del error de redondeo: por debajo del 0.1 % en fuerza y en momento. Cualquier cosa mayor merece una explicación escrita, no un encogimiento de hombros.',
          en: 'After fixing the model, equilibrium must close with a residual at round-off level: below 0.1 % in both force and moment. Anything larger deserves a written explanation, not a shrug.',
        },
        tex: '\\left|\\frac{\\sum \\mathbf{R} + \\sum \\mathbf{F}}{\\lVert\\sum\\mathbf{F}\\rVert}\\right| < 10^{-3}',
      },
    ],
    answer: {
      es: 'Falta $\\Delta F = 760.3$ N (7.4 %) y $\\Delta M = 113.9$ N·m. El cociente sitúa la fuga en $x = 150$ mm, el propio punto de aplicación de la carga: hay una restricción o acoplamiento adicional ahí — típicamente un desplazamiento remoto puesto en lugar de una fuerza remota — que está absorbiendo parte de la carga.',
      en: 'Missing: $\\Delta F = 760.3$ N (7.4 %) and $\\Delta M = 113.9$ N·m. Their ratio places the leak at $x = 150$ mm, the load application point itself: there is an extra restraint or coupling there — typically a remote displacement used instead of a remote force — absorbing part of the load.',
    },
    answerTex: '\\Delta F = 760.3\\ \\mathrm{N}, \\quad \\Delta M = 113.9\\ \\mathrm{N\\,m}, \\quad x_{\\text{fuga}} = 150\\ \\mathrm{mm}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-stat-singularity-diagnosis',
    moduleId: 'statics',
    lessonId: 'stress-singularities',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Distinguir una singularidad de una concentración real',
      en: 'Telling a singularity from a real concentration',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Dos modelos del mismo soporte, idénticos salvo en un detalle: en el modelo **A** la esquina entrante entre el alma y la brida está viva (se borró el acuerdo al simplificar); en el modelo **B** se conserva el acuerdo real de $R = 2$ mm. Cada uno se ha resuelto con tres mallas, dividiendo por dos el tamaño local cada vez.',
          en: 'Two models of the same bracket, identical except for one detail: in model **A** the re-entrant corner between web and flange is sharp (the fillet was deleted while defeaturing); in model **B** the real $R = 2$ mm fillet is kept. Each has been solved with three meshes, halving the local size each time.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: '$h$ local', en: 'Local $h$' },
          { es: 'Modelo A — esquina viva [MPa]', en: 'Model A — sharp corner [MPa]' },
          { es: 'Modelo B — con acuerdo [MPa]', en: 'Model B — with fillet [MPa]' },
        ],
        rows: [
          [{ es: '2.0 mm', en: '2.0 mm' }, { es: '186', en: '186' }, { es: '204', en: '204' }],
          [{ es: '1.0 mm', en: '1.0 mm' }, { es: '255', en: '255' }, { es: '221', en: '221' }],
          [{ es: '0.5 mm', en: '0.5 mm' }, { es: '350', en: '350' }, { es: '227', en: '227' }],
        ],
      },
      {
        kind: 'p',
        text: {
          es: 'Demuestra numéricamente cuál de los dos converge, identifica el exponente de la singularidad y da el valor que reportarías.',
          en: 'Demonstrate numerically which of the two converges, identify the singularity exponent, and give the value you would report.',
        },
      },
    ],
    given: [
      { sym: 'r', value: '2', desc: { es: 'Factor de refinamiento', en: 'Refinement factor' } },
      { sym: 'R_B', value: '2\\,\\text{mm}', desc: { es: 'Radio del acuerdo en el modelo B', en: 'Fillet radius in model B' } },
      { sym: '\\lambda - 1', value: '-0.456', desc: { es: 'Exponente teórico de una esquina entrante a 90°', en: 'Theoretical exponent of a 90° re-entrant corner' } },
    ],
    find: {
      es: 'Si cada serie converge, el exponente observado en A, el valor extrapolado en B y la recomendación.',
      en: 'Whether each series converges, the observed exponent in A, the extrapolated value in B, and the recommendation.',
    },
    steps: [
      {
        title: { es: 'Modelo A: mirar los incrementos', en: 'Model A: look at the increments' },
        text: {
          es: 'En una serie convergente los incrementos se hacen cada vez menores. Aquí ocurre lo contrario: **crecen**.',
          en: 'In a convergent series the increments shrink. Here the opposite happens: they **grow**.',
        },
        tex: '255 - 186 = 69 \\qquad 350 - 255 = 95',
      },
      {
        title: { es: 'Modelo A: la razón es constante', en: 'Model A: the ratio is constant' },
        text: {
          es: 'La señal inequívoca de una singularidad no es que el valor suba, sino que suba **en el mismo factor** en cada refinamiento. Un pico real se frena; una singularidad escala.',
          en: 'The unmistakable sign of a singularity is not that the value rises, but that it rises **by the same factor** at each refinement. A real peak slows down; a singularity scales.',
        },
        tex: '\\frac{255}{186} = 1.371 \\qquad \\frac{350}{255} = 1.373 \\qquad \\text{constante}',
      },
      {
        title: { es: 'Modelo A: extraer el exponente', en: 'Model A: extract the exponent' },
        text: {
          es: 'Si $\\sigma \\sim r^{\\lambda-1}$ y la malla acerca el punto de medida al vértice en un factor 2 cada vez, el esfuerzo crece como $2^{1-\\lambda}$. Despejando:',
          en: 'If $\\sigma \\sim r^{\\lambda-1}$ and the mesh brings the measuring point twice as close to the vertex each time, stress grows as $2^{1-\\lambda}$. Solving:',
        },
        tex: '1 - \\lambda = \\frac{\\ln 1.372}{\\ln 2} = \\frac{0.3164}{0.6931} = 0.4565',
      },
      {
        title: { es: 'Modelo A: comparar con la teoría', en: 'Model A: compare with theory' },
        text: {
          es: 'El valor teórico de Williams para una esquina entrante de 90° (ángulo de material de 270°) es $\\lambda - 1 = -0.456$. El modelo lo reproduce con tres cifras. **Esto no es una casualidad ni un problema de malla: es la solución exacta de un problema mal planteado.** El esfuerzo en esa esquina es matemáticamente infinito y tu malla solo decide qué número finito te enseña.',
          en: 'Williams’s theoretical value for a 90° re-entrant corner (270° material angle) is $\\lambda - 1 = -0.456$. The model reproduces it to three figures. **This is neither coincidence nor a mesh problem: it is the exact solution of an ill-posed problem.** The stress at that corner is mathematically infinite and your mesh merely decides which finite number it shows you.',
        },
        tex: '-0.4565 \\;\\approx\\; -0.456 \\quad\\checkmark',
      },
      {
        title: { es: 'Modelo B: los incrementos decrecen', en: 'Model B: the increments shrink' },
        text: {
          es: 'Aquí el comportamiento es el correcto. Los incrementos se reducen casi en un factor 3, y eso permite aplicar todo el aparato de convergencia.',
          en: 'Here the behaviour is correct. Increments fall by nearly a factor of 3, which lets us apply the full convergence machinery.',
        },
        tex: '221 - 204 = 17 \\qquad 227 - 221 = 6',
      },
      {
        title: { es: 'Modelo B: orden observado', en: 'Model B: observed order' },
        text: {
          es: 'Un orden cercano a 1.5 es el esperado para un esfuerzo con elementos cuadráticos en una zona de gradiente fuerte pero **regular**.',
          en: 'An order near 1.5 is what you expect for a stress with quadratic elements in a steep but **regular** gradient zone.',
        },
        tex: 'q = \\frac{\\ln(17/6)}{\\ln 2} = \\frac{1.0415}{0.6931} = 1.503',
      },
      {
        title: { es: 'Modelo B: extrapolar', en: 'Model B: extrapolate' },
        text: {
          es: 'Con $2^{1.503} = 2.834$:',
          en: 'With $2^{1.503} = 2.834$:',
        },
        tex: '\\phi_{\\text{ext}} = 227 + \\frac{227 - 221}{2.834 - 1} = 227 + 3.3 = 230.3\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'La recomendación', en: 'The recommendation' },
        text: {
          es: 'Reportar **230 MPa**, del modelo B, con una incertidumbre numérica del orden del 2 %. El modelo A no da ningún valor reportable: sus 350 MPa son un artefacto de haber elegido 0.5 mm, y con 0.25 mm habrían sido 480 MPa. Fíjate además en la trampa práctica: con la malla más gruesa, el modelo A daba 186 MPa, **menos** que el modelo correcto. Un analista que hubiera mirado solo esa corrida habría concluido que el soporte va sobrado, y por partida doble: con una geometría equivocada y con un número que ni siquiera era conservador.',
          en: 'Report **230 MPa**, from model B, with a numerical uncertainty of about 2 %. Model A yields no reportable value: its 350 MPa is an artefact of having picked 0.5 mm, and at 0.25 mm it would have been 480 MPa. Note the practical trap too: on the coarsest mesh model A gave 186 MPa, **less** than the correct model. An analyst looking only at that run would have concluded the bracket had plenty of margin — doubly wrong: wrong geometry, and a number that was not even conservative.',
        },
      },
    ],
    answer: {
      es: 'El modelo A **no converge**: la razón entre refinamientos es constante (1.372) y el exponente observado, $-0.457$, coincide con el valor teórico $-0.456$ de una esquina entrante a 90°. El modelo B sí converge, con $q = 1.50$ y $\\phi_{\\text{ext}} = 230.3$ MPa. Se reporta 230 MPa y se descarta por completo el modelo A.',
      en: 'Model A **does not converge**: the ratio between refinements is constant (1.372) and the observed exponent, $-0.457$, matches the theoretical $-0.456$ of a 90° re-entrant corner. Model B does converge, with $q = 1.50$ and $\\phi_{\\text{ext}} = 230.3$ MPa. Report 230 MPa and discard model A entirely.',
    },
    answerTex: '\\lambda - 1 = -0.457 \\ (\\text{A, singular}), \\qquad \\phi_{\\mathrm{ext}} = 230.3\\ \\mathrm{MPa} \\ (\\text{B})',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-stat-restraint-design',
    moduleId: 'statics',
    lessonId: 'loads-and-restraints',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Sujetar lo que no está sujeto',
      en: 'Restraining what is not restrained',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada una de las cinco situaciones siguientes, propón un esquema de restricciones completo: qué restringir, en qué grados de libertad, y cómo verificarías después que la elección no ha metido carga en el modelo.',
          en: 'For each of the five situations below, propose a complete restraint scheme: what to restrain, in which degrees of freedom, and how you would afterwards verify your choice has not injected load into the model.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Un disco de freno sometido a un campo de temperatura, sin ninguna carga mecánica externa. Interesa el esfuerzo térmico.',
            en: 'A brake disc subject to a temperature field, with no external mechanical load. The thermal stress is of interest.',
          },
          {
            es: 'Un fuselaje de avión en vuelo nivelado, con sustentación en las alas y peso distribuido.',
            en: 'An aircraft fuselage in level flight, with lift on the wings and distributed weight.',
          },
          {
            es: 'Una brida atornillada con ocho pernos a un recipiente a presión, de la que solo se modela la brida.',
            en: 'A flange bolted with eight bolts to a pressure vessel, where only the flange is modelled.',
          },
          {
            es: 'Un soporte apoyado sobre una base plana por su propio peso y empujado lateralmente por una carga de 2 kN.',
            en: 'A bracket resting on a flat base under its own weight and pushed sideways by a 2 kN load.',
          },
          {
            es: 'Un eje largo apoyado en dos rodamientos, uno fijo y otro libre axialmente, con una carga transversal en el centro.',
            en: 'A long shaft on two bearings, one fixed and one axially free, with a transverse load at mid-span.',
          },
        ],
      },
    ],
    find: {
      es: 'El esquema de restricciones de cada caso, con su justificación física y su verificación.',
      en: 'The restraint scheme for each case, with its physical justification and its verification.',
    },
    hints: [
      {
        es: 'Empieza siempre contando: en 3D hay que eliminar exactamente seis movimientos de cuerpo rígido. Ni cinco (matriz singular) ni siete (rigidez artificial).',
        en: 'Always start by counting: in 3-D you must remove exactly six rigid-body motions. Not five (singular matrix), not seven (artificial stiffness).',
      },
      {
        es: 'Hay dos casos en los que la pieza está **autoequilibrada**: las cargas ya se cancelan entre sí y cualquier restricción que ponga carga está falseando el resultado. Identifícalos.',
        en: 'In two cases the part is **self-equilibrated**: the loads already cancel, and any restraint that takes load is falsifying the result. Identify them.',
      },
      {
        es: 'Un rodamiento libre axialmente no es un empotramiento: restringe el radial y deja libre el axial. Modelarlo como fijo introduce esfuerzos axiales enormes en cuanto haya dilatación térmica.',
        en: 'An axially free bearing is not a fixity: it restrains radial motion and leaves axial free. Modelling it as fixed introduces enormous axial stresses as soon as there is thermal expansion.',
      },
      {
        es: 'Cuando la pieza solo se apoya, la restricción vertical correcta es unilateral — solo compresión — y eso convierte el análisis en no lineal. Pregúntate si puedes evitarlo comprobando antes si la pieza llega a despegar.',
        en: 'When a part merely rests, the correct vertical restraint is unilateral — compression only — and that makes the analysis nonlinear. Ask whether you can avoid it by first checking whether the part actually lifts off.',
      },
      {
        es: 'La verificación es siempre la misma: las reacciones en las restricciones «numéricas» deben ser despreciables frente a las cargas aplicadas. Si no lo son, están sosteniendo la pieza.',
        en: 'The verification is always the same: reactions at “numerical” restraints must be negligible against the applied loads. If they are not, they are holding the part up.',
      },
    ],
    answer: {
      es: '**1. Disco de freno:** está autoequilibrado — un campo de temperatura no genera resultante neta. Usa **3-2-1** (o restricciones de simetría cíclica si explotas la revolución) y comprueba que las seis reacciones salen del orden del error de redondeo. Empotrar la cara de montaje sería el error clásico: inventaría esfuerzos térmicos de varias veces los reales. **2. Fuselaje:** **liberación inercial**. Las cargas aerodinámicas y el peso se equilibran por definición en vuelo nivelado; cualquier apoyo real introduciría reacciones ficticias. Hace falta un 3-2-1 de anclaje numérico, con reacciones nulas como verificación, y densidad correctamente definida en todo el modelo. **3. Brida:** restricción **cilíndrica** en cada agujero de perno (radial fija, axial controlada por la pretensión) o, mejor, pretensión de perno con contacto en la cara de junta. Empotrar la cara de contacto completa impediría la contracción de Poisson bajo presión y crearía un pico falso en el borde. Verificación: la reacción total axial debe igualar la fuerza de presión sobre el área proyectada. **4. Soporte apoyado:** la base es **solo compresión** — un contacto sin fricción o con fricción contra una superficie rígida — y la carga lateral de 2 kN exige algo que la resista: fricción, un tope, o un perno. Si no lo pones, el modelo es un mecanismo. Comprobación: si el análisis lineal con apoyo bilateral da reacciones de tracción en alguna zona de la base, esa zona despega y necesitas contacto. **5. Eje:** rodamiento fijo → restricción cilíndrica radial **más** axial en un solo punto; rodamiento libre → solo radial. Ambos dejan libre la rotación alrededor del eje, que hay que eliminar con una restricción tangencial mínima (un nodo) si no hay par aplicado. Total: 2 radiales (4 GDL) + 1 axial + 1 tangencial = 6. Verificación: las reacciones radiales deben repartirse según la regla de la palanca de un cálculo a mano.',
      en: '**1. Brake disc:** it is self-equilibrated — a temperature field produces no net resultant. Use **3-2-1** (or cyclic symmetry constraints if you exploit the revolution) and check the six reactions come out at round-off level. Fixing the mounting face is the classic mistake: it would invent thermal stresses several times the real ones. **2. Fuselage:** **inertia relief**. Aerodynamic loads and weight balance by definition in level flight; any real support would introduce fictitious reactions. A 3-2-1 numerical anchor is still needed, with zero reactions as the verification, and density correctly defined throughout. **3. Flange:** a **cylindrical** restraint at each bolt hole (radial fixed, axial controlled by preload) or, better, bolt preload with contact on the gasket face. Fixing the whole contact face would prevent Poisson contraction under pressure and create a false edge peak. Verification: total axial reaction must equal the pressure force on the projected area. **4. Resting bracket:** the base is **compression only** — frictionless or frictional contact against a rigid surface — and the 2 kN lateral load demands something to resist it: friction, a stop, or a bolt. Without it the model is a mechanism. Check: if a linear analysis with a bilateral support gives tensile reactions anywhere on the base, that region lifts off and you need contact. **5. Shaft:** fixed bearing → cylindrical radial **plus** axial restraint at a single location; free bearing → radial only. Both leave rotation about the axis free, which must be removed with one minimal tangential restraint (a single node) if no torque is applied. Total: 2 radial (4 DOF) + 1 axial + 1 tangential = 6. Verification: the radial reactions must split according to the lever rule of a hand calculation.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-stat-contact-selection',
    moduleId: 'statics',
    lessonId: 'contact-analysis',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Elegir tipo y formulación de contacto',
      en: 'Choosing contact type and formulation',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Vas a analizar un conjunto con seis interfaces. Para cada una, elige **tipo** de contacto (unido, sin separación, sin fricción, rugoso, con fricción) y **formulación** (penalización, Lagrangiano aumentado, MPC, Lagrange puro), y di si tu elección convierte el análisis en no lineal.',
          en: 'You are to analyse an assembly with six interfaces. For each one, choose the contact **type** (bonded, no separation, frictionless, rough, frictional) and the **formulation** (penalty, augmented Lagrange, MPC, pure Lagrange), and say whether your choice makes the analysis nonlinear.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'Dos chapas unidas por un cordón de soldadura continuo, con mallas no conformes.', en: 'Two plates joined by a continuous weld bead, with non-conformal meshes.' },
          { es: 'Una brida atornillada contra otra, con pretensión y carga de servicio que puede abrir la junta.', en: 'A flange bolted against another, with preload and a service load that may open the joint.' },
          { es: 'Un casquillo montado a presión (interferencia de 0.04 mm) dentro de un alojamiento.', en: 'A bush press-fitted (0.04 mm interference) into a housing.' },
          { es: 'Un pasador lubricado dentro de un agujero holgado, que gira libremente.', en: 'A lubricated pin inside a clearance hole, free to rotate.' },
          { es: 'Una junta de elastómero comprimida entre dos tapas metálicas; interesa la presión de sellado.', en: 'An elastomer gasket squeezed between two metal covers; the sealing pressure is of interest.' },
          { es: 'Un inserto metálico sobremoldeado en una pieza de plástico, sin posibilidad de despegue.', en: 'A metal insert overmoulded in a plastic part, with no possibility of debonding.' },
        ],
      },
    ],
    find: {
      es: 'Tipo, formulación y linealidad de cada una de las seis interfaces, con su justificación.',
      en: 'Type, formulation and linearity for each of the six interfaces, with justification.',
    },
    hints: [
      {
        es: 'Pregúntate primero dos cosas de cada interfaz: ¿puede **abrirse**? ¿puede **deslizar**? Esas dos respuestas determinan el tipo casi por completo.',
        en: 'Ask two questions of each interface first: can it **open**? can it **slide**? Those two answers determine the type almost entirely.',
      },
      {
        es: 'El MPC es la única formulación que mantiene el análisis **exactamente lineal**, pero solo sirve para unido y sin separación, y no tolera grandes deslizamientos.',
        en: 'MPC is the only formulation that keeps the analysis **exactly linear**, but it only serves bonded and no-separation, and it does not tolerate large sliding.',
      },
      {
        es: 'Cuando la **presión de contacto es el resultado que te piden**, la penetración deja de ser un detalle cosmético y hay que exigir precisión en la restricción.',
        en: 'When **contact pressure is the result being asked for**, penetration stops being cosmetic and you must demand accuracy in the constraint.',
      },
      {
        es: 'Un ajuste a presión se modela con interferencia inicial: el solver la resuelve en un primer paso de carga antes de aplicar nada más.',
        en: 'A press fit is modelled with initial interference: the solver resolves it in a first load step before anything else is applied.',
      },
    ],
    answer: {
      es: '**1. Soldadura:** unido, formulación **MPC**. Ata directamente los GDL de las dos mallas no conformes, es exactamente lineal y no itera. Es el caso de uso canónico del MPC. **2. Brida atornillada:** **con fricción** ($\\mu \\approx 0.2$), **Lagrangiano aumentado**. La junta puede abrirse bajo carga de servicio y la fricción es el mecanismo real de transmisión del cortante. Dos pasos de carga: pretensión, después servicio. **No lineal**. **3. Ajuste a presión:** **con fricción**, **Lagrangiano aumentado**, con interferencia inicial de 0.04 mm resuelta en un paso de carga previo. La penetración debe ser órdenes de magnitud menor que la interferencia, o estarás midiendo el ajuste equivocado. **No lineal**. **4. Pasador lubricado:** **sin fricción**, **penalización** (barata y suficiente). Puede separarse y deslizar libremente. **No lineal**. Y ojo: solo con esto el pasador es un mecanismo en rotación; habrá que eliminar ese movimiento de cuerpo rígido. **5. Junta de elastómero:** **con fricción**, **Lagrange puro** o Lagrangiano aumentado con tolerancia muy estricta, porque la presión de contacto **es** el resultado buscado y cualquier penetración la falsea. Además el elastómero exige material hiperelástico y grandes deformaciones: doblemente **no lineal**. **6. Inserto sobremoldeado:** **unido**, **MPC** si las mallas no son conformes o penalización si lo son. Por hipótesis no despega, así que es **lineal**. Advertencia: el vértice donde se encuentran metal y plástico es una singularidad de interfaz de materiales — no reportes el esfuerzo máximo ahí.',
      en: '**1. Weld:** bonded, **MPC** formulation. It ties the DOF of the two non-conformal meshes directly, is exactly linear and does not iterate. This is MPC’s canonical use case. **2. Bolted flange:** **frictional** ($\\mu \\approx 0.2$), **augmented Lagrange**. The joint can open under service load and friction is the real shear transfer mechanism. Two load steps: preload, then service. **Nonlinear**. **3. Press fit:** **frictional**, **augmented Lagrange**, with a 0.04 mm initial interference resolved in a prior load step. Penetration must be orders of magnitude smaller than the interference, or you are measuring the wrong fit. **Nonlinear**. **4. Lubricated pin:** **frictionless**, **penalty** (cheap and sufficient). It can separate and slide freely. **Nonlinear**. And beware: with this alone the pin is a mechanism in rotation; that rigid-body motion must be removed. **5. Elastomer gasket:** **frictional**, **pure Lagrange** or augmented Lagrange with a very tight tolerance, because contact pressure **is** the result sought and any penetration falsifies it. The elastomer also demands hyperelastic material and large strains: doubly **nonlinear**. **6. Overmoulded insert:** **bonded**, **MPC** if the meshes are non-conformal or penalty if they are conformal. By assumption it does not debond, so it is **linear**. Warning: the vertex where metal and plastic meet is a material-interface singularity — do not report the peak stress there.',
    },
  },
]
