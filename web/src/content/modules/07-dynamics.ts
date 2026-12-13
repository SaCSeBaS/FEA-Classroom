import type { Module } from '../types'

export const dynamics: Module = {
  id: 'dynamics',
  track: 'reference',
  number: 7,
  icon: 'dynamics',
  title: { es: 'Dinámica y análisis modal', en: 'Dynamics and modal analysis' },
  summary: {
    es: 'Qué pasa cuando la carga deja de ser lenta: frecuencias naturales, resonancia, respuesta en frecuencia, integración en el tiempo y amortiguamiento.',
    en: 'What happens when the load stops being slow: natural frequencies, resonance, frequency response, time integration and damping.',
  },
  lessons: [
    // =====================================================================
    {
      id: 'modal-analysis',
      minutes: 18,
      title: { es: 'Análisis modal: frecuencias naturales y modos', en: 'Modal analysis: natural frequencies and modes' },
      summary: {
        es: 'El análisis más barato y más mal interpretado del MEF. Qué calcula realmente, por qué las amplitudes no significan nada y cuántos modos necesitas.',
        en: 'The cheapest and most misread analysis in FEM. What it actually computes, why the amplitudes mean nothing, and how many modes you need.',
      },
      objectives: [
        { es: 'Plantear el problema de autovalores a partir de la ecuación del movimiento.', en: 'Set up the eigenvalue problem from the equation of motion.' },
        { es: 'Interpretar correctamente una forma modal y su amplitud.', en: 'Correctly interpret a mode shape and its amplitude.' },
        { es: 'Usar un modal libre-libre como verificación del modelo.', en: 'Use a free-free modal run as a model check.' },
        { es: 'Decidir cuántos modos extraer con la masa efectiva.', en: 'Decide how many modes to extract using effective mass.' },
      ],
      keyTerms: ['natural-frequency', 'mode-shape', 'eigenvalue-problem', 'mass-normalization', 'participation-factor', 'effective-mass'],
      exercises: ['ex-dyn-cantilever-frequency', 'ex-dyn-effective-mass'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo lo que has visto hasta ahora supone que la carga se aplica **despacio**: tan despacio que la estructura pasa por una sucesión de estados de equilibrio y la inercia nunca interviene. En cuanto la carga varía deprisa frente a la velocidad a la que la estructura «responde», esa hipótesis se cae y hay que añadir dos términos.',
            en: 'Everything you have seen so far assumes the load is applied **slowly**: so slowly that the structure walks through a succession of equilibrium states and inertia never gets a say. As soon as the load varies fast compared with how quickly the structure can respond, that assumption collapses and two terms must be added.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-eom',
          name: { es: 'Ecuación del movimiento', en: 'Equation of motion' },
          tex: '[M]\\,\\{\\ddot{u}\\} + [C]\\,\\{\\dot{u}\\} + [K]\\,\\{u\\} = \\{F(t)\\}',
          tags: ['dynamics', 'equilibrium', 'fem'],
          caption: {
            es: 'La segunda ley de Newton escrita para todos los grados de libertad a la vez. Si $\\{\\ddot{u}\\}$ y $\\{\\dot{u}\\}$ son despreciables, se reduce al $[K]\\{u\\}=\\{F\\}$ estático.',
            en: 'Newton’s second law written for every degree of freedom at once. If $\\{\\ddot{u}\\}$ and $\\{\\dot{u}\\}$ are negligible it collapses back to the static $[K]\\{u\\}=\\{F\\}$.',
          },
          vars: [
            { sym: '[M]', desc: { es: 'Matriz de masa: la inercia del modelo', en: 'Mass matrix: the model’s inertia' }, unit: '\\mathrm{kg}' },
            { sym: '[C]', desc: { es: 'Matriz de amortiguamiento: disipación', en: 'Damping matrix: dissipation' }, unit: '\\mathrm{N\\,s/m}' },
            { sym: '[K]', desc: { es: 'Matriz de rigidez', en: 'Stiffness matrix' }, unit: '\\mathrm{N/m}' },
            { sym: '\\{\\ddot{u}\\}', desc: { es: 'Aceleraciones nodales', en: 'Nodal accelerations' }, unit: '\\mathrm{m/s^2}' },
            { sym: '\\{F(t)\\}', desc: { es: 'Carga nodal, función del tiempo', en: 'Nodal load, a function of time' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El **análisis modal** se obtiene quitando las dos cosas que complican esa ecuación: no hay carga ($\\{F\\}=\\{0\\}$) y se desprecia el amortiguamiento ($[C]=[0]$). Queda la pregunta más limpia que se le puede hacer a una estructura: *si la golpeo y la suelto, ¿cómo vibra por su cuenta?*',
            en: 'A **modal analysis** comes from removing the two things that complicate that equation: there is no load ($\\{F\\}=\\{0\\}$) and damping is dropped ($[C]=[0]$). What remains is the cleanest question you can ask a structure: *if I hit it and let go, how does it vibrate on its own?*',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La vibración libre de un sistema elástico es armónica, así que proponemos $\\{u(t)\\} = \\{\\phi\\}\\sin(\\omega t)$ — una **forma fija** $\\{\\phi\\}$ que oscila con una amplitud que cambia en el tiempo. Derivando dos veces, $\\{\\ddot{u}\\} = -\\omega^2\\{\\phi\\}\\sin(\\omega t)$, y sustituyendo:',
            en: 'Free vibration of an elastic system is harmonic, so we propose $\\{u(t)\\} = \\{\\phi\\}\\sin(\\omega t)$ — a **fixed shape** $\\{\\phi\\}$ oscillating with a time-varying amplitude. Differentiating twice, $\\{\\ddot{u}\\} = -\\omega^2\\{\\phi\\}\\sin(\\omega t)$, and substituting:',
          },
        },
        {
          kind: 'math',
          id: 'dyn-eigenproblem',
          name: { es: 'Problema de autovalores generalizado', en: 'Generalised eigenvalue problem' },
          tex: '\\left([K] - \\omega_i^{2}\\,[M]\\right)\\{\\phi_i\\} = \\{0\\}',
          tags: ['dynamics', 'modal', 'eigenvalue'],
          caption: {
            es: 'La ecuación central del análisis modal. Observa lo que **no** aparece: ninguna carga. Las frecuencias naturales son una propiedad de la estructura, no de lo que le hagas.',
            en: 'The central equation of modal analysis. Notice what does **not** appear: any load. Natural frequencies are a property of the structure, not of what you do to it.',
          },
          vars: [
            { sym: '\\omega_i', desc: { es: 'Frecuencia natural circular del modo $i$', en: 'Circular natural frequency of mode $i$' }, unit: '\\mathrm{rad/s}' },
            { sym: '\\{\\phi_i\\}', desc: { es: 'Forma modal (autovector) del modo $i$', en: 'Mode shape (eigenvector) of mode $i$' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La solución trivial $\\{\\phi\\}=\\{0\\}$ siempre existe y no interesa. Para que haya una solución **no trivial**, la matriz entre paréntesis tiene que ser singular:',
            en: 'The trivial solution $\\{\\phi\\}=\\{0\\}$ always exists and is of no interest. For a **non-trivial** solution the bracketed matrix must be singular:',
          },
        },
        {
          kind: 'math',
          id: 'dyn-char-equation',
          name: { es: 'Ecuación característica', en: 'Characteristic equation' },
          tex: '\\det\\!\\left([K] - \\omega^{2}[M]\\right) = 0',
          tags: ['dynamics', 'modal', 'eigenvalue'],
          caption: {
            es: 'Un polinomio de grado $n$ en $\\omega^2$, donde $n$ es el número de grados de libertad. Un modelo con un millón de GDL tiene un millón de frecuencias naturales — por eso nunca se calculan todas.',
            en: 'A degree-$n$ polynomial in $\\omega^2$, where $n$ is the number of degrees of freedom. A million-DOF model has a million natural frequencies — which is why you never compute them all.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-frequency-hz',
          name: { es: 'De rad/s a hercios', en: 'From rad/s to hertz' },
          tex: 'f_i = \\frac{\\omega_i}{2\\pi}',
          tags: ['dynamics', 'modal'],
          caption: {
            es: 'El solver trabaja internamente en $\\mathrm{rad/s}$ y casi siempre te reporta $\\mathrm{Hz}$. Confundirlos introduce un factor $2\\pi \\approx 6.28$ — un error sorprendentemente frecuente en cálculos a mano.',
            en: 'The solver works internally in $\\mathrm{rad/s}$ and nearly always reports $\\mathrm{Hz}$. Mixing them up introduces a factor of $2\\pi \\approx 6.28$ — a surprisingly common slip in hand checks.',
          },
          vars: [
            { sym: 'f_i', desc: { es: 'Frecuencia natural en ciclos por segundo', en: 'Natural frequency in cycles per second' }, unit: '\\mathrm{Hz}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Qué calcula un análisis modal', en: 'What a modal analysis computes' },
          text: {
            es: 'Un par por cada modo: un **autovalor** $\\omega_i^2$, que da la frecuencia, y un **autovector** $\\{\\phi_i\\}$, que da la forma. Solo necesita $[K]$ y $[M]$. No necesita cargas, y por tanto **no puede darte esfuerzos reales**.',
            en: 'One pair per mode: an **eigenvalue** $\\omega_i^2$, giving the frequency, and an **eigenvector** $\\{\\phi_i\\}$, giving the shape. It needs only $[K]$ and $[M]$. It needs no loads — and therefore **cannot give you real stresses**.',
          },
        },
        {
          kind: 'figure',
          diagram: 'mode-shapes',
          caption: {
            es: 'Los tres primeros modos de flexión de un voladizo. Fíjate en que el modo $i$ tiene $i-1$ nodos internos: ésa es la regla que usas para comprobar de un vistazo que el solver no se ha saltado ningún modo.',
            en: 'The first three bending modes of a cantilever. Note that mode $i$ has $i-1$ interior nodes: that is the rule you use to check at a glance that the solver hasn’t skipped a mode.',
          },
        },
        { kind: 'h', text: { es: 'La amplitud modal no significa nada', en: 'Modal amplitude means nothing' } },
        {
          kind: 'p',
          text: {
            es: 'Éste es **el** error clásico, y lo cometen tanto estudiantes como ingenieros con años de experiencia. Abres el resultado modal, ves un contorno de desplazamientos con un máximo de $1.0$ y lees «1 mm». O peor: ves un contorno de esfuerzos con un pico de 480 MPa y concluyes que la pieza falla.',
            en: 'This is **the** classic error, and it catches students and experienced engineers alike. You open the modal result, see a displacement contour peaking at $1.0$, and read “1 mm”. Or worse: you see a stress contour peaking at 480 MPa and conclude the part fails.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Mira otra vez la ecuación: si $\\{\\phi\\}$ es solución, $17\\{\\phi\\}$ y $-0.003\\{\\phi\\}$ también lo son, porque el lado derecho es cero. Un autovector **solo define una dirección en el espacio de desplazamientos**, no una magnitud. El número que ves es el que el solver eligió al normalizar.',
            en: 'Look at the equation again: if $\\{\\phi\\}$ is a solution, so are $17\\{\\phi\\}$ and $-0.003\\{\\phi\\}$, because the right-hand side is zero. An eigenvector **defines only a direction in displacement space**, not a magnitude. The number you see is whatever the solver picked when it normalised.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Nunca dimensiones con un resultado modal', en: 'Never size a part from a modal result' },
          text: {
            es: 'Los esfuerzos modales son reales *como patrón* — te dicen **dónde** se concentra la deformación en ese modo — pero su valor numérico es arbitrario. Para obtener un esfuerzo con unidades hace falta una excitación: [respuesta armónica](/learn/dynamics/harmonic-response), [transitorio](/learn/dynamics/transient-dynamics) o [espectro](/learn/dynamics/response-spectrum-random).',
            en: 'Modal stresses are real *as a pattern* — they tell you **where** strain concentrates in that mode — but their numerical value is arbitrary. To get a stress with units you need an excitation: [harmonic response](/learn/dynamics/harmonic-response), [transient](/learn/dynamics/transient-dynamics) or [spectrum](/learn/dynamics/response-spectrum-random).',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Hay dos convenciones de normalización habituales, y conviene saber cuál usa tu software porque cambia todos los números que verás:',
            en: 'There are two usual normalisation conventions, and it pays to know which one your software uses because it changes every number you will see:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Normalización al máximo unitario.** Se escala el modo para que su componente mayor valga 1. Es la más legible para inspeccionar formas, y la que usan por defecto los visores de SolidWorks o Inventor.',
              en: '**Unit-maximum normalisation.** The mode is scaled so its largest component equals 1. It’s the most readable for inspecting shapes, and the default in SolidWorks or Inventor viewers.',
            },
            {
              es: '**Normalización por masa.** Se escala para que $\\{\\phi\\}\\T[M]\\{\\phi\\} = 1$. Es la convención por defecto de Ansys, Abaqus y Nastran, y la única con la que las fórmulas de superposición modal funcionan sin factores extra.',
              en: '**Mass normalisation.** Scaled so that $\\{\\phi\\}\\T[M]\\{\\phi\\} = 1$. It is the default in Ansys, Abaqus and Nastran, and the only one for which modal superposition formulas work without extra factors.',
            },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-mass-normalization',
          name: { es: 'Normalización por masa', en: 'Mass normalisation' },
          tex: '\\{\\phi_i\\}\\T [M] \\{\\phi_i\\} = 1 \\qquad \\Longrightarrow \\qquad \\{\\phi_i\\}\\T [K] \\{\\phi_i\\} = \\omega_i^{2}',
          tags: ['dynamics', 'modal', 'normalization'],
          caption: {
            es: 'Con esta convención, la masa modal vale 1 y la rigidez modal vale $\\omega_i^2$. Es lo que convierte el sistema acoplado de $n$ ecuaciones en $n$ osciladores de un grado de libertad independientes.',
            en: 'With this convention, modal mass is 1 and modal stiffness is $\\omega_i^2$. That is what turns the coupled system of $n$ equations into $n$ independent single-DOF oscillators.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Ortogonalidad', en: 'Orthogonality' },
          text: {
            es: 'Dos modos distintos cumplen $\\{\\phi_i\\}\\T[M]\\{\\phi_j\\} = 0$ para $i \\neq j$. Esa ortogonalidad respecto a la masa es la propiedad que permite tratar cada modo por separado: ningún modo «se contagia» a otro. Es la base de toda la superposición modal.',
            en: 'Two distinct modes satisfy $\\{\\phi_i\\}\\T[M]\\{\\phi_j\\} = 0$ for $i \\neq j$. That mass-orthogonality is the property that lets each mode be treated separately: no mode “leaks” into another. It underpins all of modal superposition.',
          },
        },
        { kind: 'h', text: { es: 'El modal libre-libre como verificación', en: 'Free-free modal as a model check' } },
        {
          kind: 'p',
          text: {
            es: 'Un análisis modal **no necesita restricciones**. A diferencia del estático, donde una matriz singular detiene el solver, aquí una estructura sin sujetar da una respuesta perfectamente válida: se mueve como cuerpo rígido, sin deformarse, con energía de deformación nula y por tanto con $\\omega = 0$.',
            en: 'A modal analysis **needs no restraints**. Unlike the static case, where a singular matrix stops the solver, here an unrestrained structure gives a perfectly valid answer: it moves as a rigid body, without deforming, with zero strain energy and therefore $\\omega = 0$.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'En 3D hay exactamente seis movimientos de cuerpo rígido — tres traslaciones y tres rotaciones — así que un modelo libre-libre debe producir **seis modos de frecuencia prácticamente nula** antes del primer modo elástico. Numéricamente nunca salen cero exacto; salen valores diminutos que arrastran el error de redondeo.',
            en: 'In 3-D there are exactly six rigid-body motions — three translations and three rotations — so a free-free model must produce **six near-zero modes** before the first elastic one. Numerically they are never exactly zero; they come out as tiny values carrying round-off error.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Lo que observas', en: 'What you observe' },
            { es: 'Lo que significa', en: 'What it means' },
          ],
          rows: [
            [
              { es: '6 modos con $f \\ll f_7$, p. ej. $10^{-4}$ Hz frente a 85 Hz', en: '6 modes with $f \\ll f_7$, e.g. $10^{-4}$ Hz against 85 Hz' },
              { es: 'Modelo sano: todo está conectado y la masa está bien repartida', en: 'Healthy model: everything is connected and mass is properly distributed' },
            ],
            [
              { es: '**Más** de 6 modos casi nulos', en: '**More** than 6 near-zero modes' },
              { es: 'Hay partes desconectadas. Cada cuerpo suelto añade otros 6 — el fallo de malla o de contacto más común', en: 'There are disconnected parts. Each loose body adds another 6 — the commonest mesh or contact failure' },
            ],
            [
              { es: 'Modos con frecuencia *negativa* o imaginaria', en: 'Modes with *negative* or imaginary frequency' },
              { es: 'Matrices mal condicionadas: elementos degenerados, rigideces que difieren en $10^{12}$, o masa nula en algún GDL', en: 'Badly conditioned matrices: degenerate elements, stiffnesses differing by $10^{12}$, or zero mass at some DOF' },
            ],
            [
              { es: 'Modos elásticos a una frecuencia absurdamente baja', en: 'Elastic modes at an absurdly low frequency' },
              { es: 'Casi siempre un problema de unidades en $E$ o en $\\rho$ — revisa antes de buscar nada más', en: 'Nearly always a unit problem in $E$ or $\\rho$ — check that before looking anywhere else' },
            ],
          ],
          caption: {
            es: 'Un modal libre-libre cuesta minutos y detecta en una sola pasada los errores que arruinarían cualquier análisis posterior.',
            en: 'A free-free modal run costs minutes and catches, in one pass, the errors that would wreck every later analysis.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Hazlo siempre, en cualquier modelo', en: 'Always do it, on any model' },
          text: {
            es: 'Antes de un transitorio de 40 horas, lanza un modal libre-libre de dos minutos y cuenta los modos de cuerpo rígido. Es la verificación de conectividad más barata que existe, y funciona igual de bien en un modelo que al final vas a analizar en estático.',
            en: 'Before a 40-hour transient, run a two-minute free-free modal and count the rigid-body modes. It is the cheapest connectivity check there is, and it works just as well on a model you ultimately intend to run statically.',
          },
        },
        { kind: 'h', text: { es: 'Participación y masa efectiva', en: 'Participation and effective mass' } },
        {
          kind: 'p',
          text: {
            es: 'Un modelo real tiene miles de modos. ¿Cuántos hay que extraer? La respuesta no es «los diez primeros porque sí»: la da la **masa efectiva**, que mide cuánta masa moviliza cada modo en cada dirección.',
            en: 'A real model has thousands of modes. How many should you extract? The answer isn’t “the first ten, because ten”: it is given by the **effective mass**, which measures how much mass each mode mobilises in each direction.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-participation-factor',
          name: { es: 'Factor de participación modal', en: 'Modal participation factor' },
          tex: '\\Gamma_i = \\frac{\\{\\phi_i\\}\\T [M] \\{r\\}}{\\{\\phi_i\\}\\T [M] \\{\\phi_i\\}}',
          tags: ['dynamics', 'modal', 'participation'],
          caption: {
            es: 'Mide el acoplamiento entre el modo $i$ y un movimiento rígido de la base en una dirección. Si el modo es antisimétrico respecto a esa dirección, $\\Gamma_i = 0$ y la excitación simplemente no lo ve.',
            en: 'It measures the coupling between mode $i$ and a rigid base motion in one direction. If the mode is antisymmetric about that direction, $\\Gamma_i = 0$ and the excitation simply does not see it.',
          },
          vars: [
            { sym: '\\{r\\}', desc: { es: 'Vector de influencia: desplazamiento unitario de todos los GDL en la dirección estudiada', en: 'Influence vector: unit displacement of every DOF in the direction studied' }, unit: '-' },
            { sym: '\\Gamma_i', desc: { es: 'Factor de participación del modo $i$', en: 'Participation factor of mode $i$' }, unit: '\\mathrm{kg^{1/2}}' },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-effective-mass',
          name: { es: 'Masa efectiva modal', en: 'Modal effective mass' },
          tex: 'M_{\\mathrm{ef},i} = \\frac{\\left(\\{\\phi_i\\}\\T [M] \\{r\\}\\right)^{2}}{\\{\\phi_i\\}\\T [M] \\{\\phi_i\\}} \\qquad\\quad \\sum_{i=1}^{n} M_{\\mathrm{ef},i} = M_{\\text{total}}',
          tags: ['dynamics', 'modal', 'participation'],
          caption: {
            es: 'A diferencia del factor de participación, la masa efectiva tiene unidades de masa y **no depende de la normalización**. Por eso es la magnitud con la que se decide cuántos modos bastan.',
            en: 'Unlike the participation factor, effective mass has units of mass and is **independent of normalisation**. That is why it is the quantity used to decide how many modes are enough.',
          },
          vars: [
            { sym: 'M_{\\mathrm{ef},i}', desc: { es: 'Masa que el modo $i$ moviliza en la dirección estudiada', en: 'Mass that mode $i$ mobilises in the direction studied' }, unit: '\\mathrm{kg}' },
            { sym: 'M_{\\text{total}}', desc: { es: 'Masa total del modelo (sin contar la que está sobre apoyos)', en: 'Total model mass (excluding mass sitting on supports)' }, unit: '\\mathrm{kg}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Modo', en: 'Mode' },
            { es: '$f$ (Hz)', en: '$f$ (Hz)' },
            { es: '$M_{ef,X}$ (%)', en: '$M_{ef,X}$ (%)' },
            { es: 'Acumulado $X$ (%)', en: 'Cumulative $X$ (%)' },
            { es: 'Lectura', en: 'Reading' },
          ],
          rows: [
            [{ es: '1', en: '1' }, { es: '42.1', en: '42.1' }, { es: '61.4', en: '61.4' }, { es: '61.4', en: '61.4' }, { es: 'Modo dominante en $X$', en: 'Dominant mode in $X$' }],
            [{ es: '2', en: '2' }, { es: '58.7', en: '58.7' }, { es: '0.0', en: '0.0' }, { es: '61.4', en: '61.4' }, { es: 'Flexión en $Y$: invisible para una excitación en $X$', en: 'Bending in $Y$: invisible to an $X$ excitation' }],
            [{ es: '3', en: '3' }, { es: '96.3', en: '96.3' }, { es: '0.2', en: '0.2' }, { es: '61.6', en: '61.6' }, { es: 'Torsión: casi no aporta', en: 'Torsion: contributes almost nothing' }],
            [{ es: '4', en: '4' }, { es: '154.0', en: '154.0' }, { es: '21.8', en: '21.8' }, { es: '83.4', en: '83.4' }, { es: 'Se cruza el 80 %', en: 'The 80 % threshold is crossed' }],
            [{ es: '5–9', en: '5–9' }, { es: '180–410', en: '180–410' }, { es: '7.1', en: '7.1' }, { es: '90.5', en: '90.5' }, { es: 'Aquí se puede parar', en: 'You can stop here' }],
          ],
          caption: {
            es: 'Tabla de masa participativa típica. El criterio de la industria — y lo que exigen los códigos sísmicos — es acumular al menos el **80–90 %** de la masa en cada dirección de interés.',
            en: 'A typical participating-mass table. The industry criterion — and what seismic codes require — is to accumulate at least **80–90 %** of the mass in each direction of interest.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Los modos «vacíos» no son errores', en: '“Empty” modes are not errors' },
          text: {
            es: 'Un modo con masa efectiva nula en $X$ no está mal calculado: simplemente no responde a una excitación en $X$. Un modo torsional puro o un modo local de una chapa no mueven el centro de masa, y por eso no aparecen. Pero ojo: **ese mismo modo puede ser crítico** frente a una excitación en otra dirección, o frente a una carga aplicada localmente sobre esa chapa.',
            en: 'A mode with zero effective mass in $X$ is not miscomputed: it simply does not respond to an $X$ excitation. A pure torsional mode, or a local panel mode, does not move the centre of mass and so never shows up. But beware: **that same mode may be critical** under excitation in another direction, or under a load applied locally on that panel.',
          },
        },
        { kind: 'h', text: { es: 'Por qué esto importa: resonancia', en: 'Why this matters: resonance' } },
        {
          kind: 'p',
          text: {
            es: 'La razón de ser del análisis modal es anticipar la **resonancia**. Si una excitación periódica — un motor desequilibrado, un ventilador, el paso de personas, un álabe pasando — coincide con una frecuencia natural, la respuesta se amplifica enormemente y lo único que la limita es el amortiguamiento.',
            en: 'The whole point of modal analysis is to anticipate **resonance**. If a periodic excitation — an unbalanced motor, a fan, footfall, a passing blade — coincides with a natural frequency, the response is hugely amplified and the only thing limiting it is damping.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-sdof-frequency',
          name: { es: 'Frecuencia natural de un oscilador simple', en: 'Natural frequency of a simple oscillator' },
          tex: 'f_n = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}',
          tags: ['dynamics', 'modal', 'analytical'],
          caption: {
            es: 'El caso de un grado de libertad, que sigue siendo tu mejor comprobación a mano. Nota la consecuencia de diseño: para subir una frecuencia hay que **rigidizar**, porque la masa solo entra bajo raíz cuadrada y aligerar siempre sale caro.',
            en: 'The single-DOF case, still your best hand check. Note the design consequence: to raise a frequency you must **stiffen**, because mass only enters under a square root and lightening is always expensive.',
          },
          vars: [
            { sym: 'k', desc: { es: 'Rigidez equivalente', en: 'Equivalent stiffness' }, unit: '\\mathrm{N/m}' },
            { sym: 'm', desc: { es: 'Masa equivalente', en: 'Equivalent mass' }, unit: '\\mathrm{kg}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La regla práctica habitual es separar la primera frecuencia natural al menos un **25 %** de cualquier frecuencia de excitación presente, lo que se escribe como $f_1 > 1.25\\,f_{exc}$ o $f_1 < 0.8\\,f_{exc}$. Cuanto menor sea el amortiguamiento, más margen hace falta.',
            en: 'The usual rule of thumb is to separate the first natural frequency by at least **25 %** from any excitation frequency present, written as $f_1 > 1.25\\,f_{exc}$ or $f_1 < 0.8\\,f_{exc}$. The lower the damping, the more margin you need.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'El modal es un cribado, no un resultado', en: 'Modal is a screening tool, not a result' },
          text: {
            es: 'Un análisis modal te dice **dónde mirar**: qué frecuencias son peligrosas y qué zonas se deforman en esos modos. No te dice cuánto se mueve ni cuánto esfuerzo aparece. Es rápido, barato y obligatorio antes de cualquier análisis dinámico — pero siempre es el primer paso, nunca el último.',
            en: 'A modal analysis tells you **where to look**: which frequencies are dangerous and which regions deform in those modes. It does not tell you how much it moves or how much stress appears. It is fast, cheap and mandatory before any dynamic analysis — but it is always the first step, never the last.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'harmonic-response',
      minutes: 16,
      title: { es: 'Respuesta armónica', en: 'Harmonic response' },
      summary: {
        es: 'Qué amplitud alcanza realmente la estructura cuando la excitas a cada frecuencia, y por qué la respuesta tiene fase además de magnitud.',
        en: 'What amplitude the structure really reaches when you excite it at each frequency, and why the response has phase as well as magnitude.',
      },
      objectives: [
        { es: 'Plantear el problema armónico en el dominio de la frecuencia.', en: 'Set up the harmonic problem in the frequency domain.' },
        { es: 'Leer una función de transferencia: magnitud, fase y zonas de comportamiento.', en: 'Read a transfer function: magnitude, phase and behaviour regions.' },
        { es: 'Cuantificar la amplificación en resonancia a partir del amortiguamiento.', en: 'Quantify resonant amplification from the damping.' },
        { es: 'Elegir entre superposición modal y solución directa.', en: 'Choose between modal superposition and a full (direct) solution.' },
      ],
      keyTerms: ['harmonic-analysis', 'resonance', 'damping-ratio', 'natural-frequency'],
      exercises: ['ex-dyn-rayleigh-fit'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El análisis modal te dice que hay un problema a 42 Hz. No te dice si la amplitud a 42 Hz será de 0.02 mm o de 8 mm. Para eso hay que aplicar una carga real y preguntar por el **régimen permanente**: lo que pasa después de que los transitorios iniciales se hayan amortiguado.',
            en: 'A modal analysis tells you there is trouble at 42 Hz. It does not tell you whether the amplitude at 42 Hz will be 0.02 mm or 8 mm. For that you must apply a real load and ask about the **steady state**: what happens after the initial transients have died out.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La hipótesis del análisis armónico es que la carga es senoidal y que, tras el transitorio, **toda la estructura oscila a esa misma frecuencia**. Lo único desconocido en cada GDL es la amplitud y el desfase. Eso permite escribir la carga y la respuesta como números complejos y eliminar el tiempo por completo:',
            en: 'The assumption of harmonic analysis is that the load is sinusoidal and that, after the transient, **the whole structure oscillates at that same frequency**. The only unknowns at each DOF are amplitude and phase lag. That lets you write load and response as complex numbers and eliminate time entirely:',
          },
        },
        {
          kind: 'math',
          id: 'dyn-harmonic-eom',
          name: { es: 'Ecuación armónica en el dominio de la frecuencia', en: 'Harmonic equation in the frequency domain' },
          tex: '\\left(-\\Omega^{2}[M] + i\\,\\Omega\\,[C] + [K]\\right)\\{U\\} = \\{F_0\\}',
          tags: ['dynamics', 'harmonic', 'frequency-domain'],
          caption: {
            es: 'No hay derivadas temporales: es un sistema algebraico **complejo** que se resuelve una vez por cada frecuencia del barrido. Por eso un armónico con 200 frecuencias cuesta como 200 análisis estáticos complejos.',
            en: 'No time derivatives: it is a **complex** algebraic system, solved once per frequency in the sweep. That is why a harmonic run with 200 frequencies costs about as much as 200 complex static analyses.',
          },
          vars: [
            { sym: '\\Omega', desc: { es: 'Frecuencia de excitación (la que tú impones)', en: 'Excitation frequency (the one you impose)' }, unit: '\\mathrm{rad/s}' },
            { sym: '\\{U\\}', desc: { es: 'Amplitud compleja de los desplazamientos: módulo y fase', en: 'Complex displacement amplitude: magnitude and phase' }, unit: '\\mathrm{m}' },
            { sym: '\\{F_0\\}', desc: { es: 'Amplitud compleja de la carga aplicada', en: 'Complex amplitude of the applied load' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Qué no captura un armónico', en: 'What a harmonic run cannot capture' },
          text: {
            es: 'Régimen permanente significa exactamente eso: el análisis **ignora el arranque**. Si tu máquina pasa por una resonancia al acelerar y pasa rápido, la amplitud real puede ser muy inferior a la que predice el armónico. Para eso hace falta un [transitorio](/learn/dynamics/transient-dynamics).',
            en: 'Steady state means exactly that: the analysis **ignores start-up**. If your machine sweeps through a resonance while running up and passes quickly, the real amplitude can be far below the harmonic prediction. For that you need a [transient](/learn/dynamics/transient-dynamics).',
          },
        },
        { kind: 'h', text: { es: 'La función de transferencia', en: 'The transfer function' } },
        {
          kind: 'p',
          text: {
            es: 'Para un solo grado de libertad, dividir la respuesta entre la carga da la función de transferencia, que es la forma más compacta de describir el comportamiento dinámico de un sistema:',
            en: 'For a single degree of freedom, dividing response by load gives the transfer function, the most compact way of describing a system’s dynamic behaviour:',
          },
        },
        {
          kind: 'math',
          id: 'dyn-transfer-function',
          name: { es: 'Función de transferencia (1 GDL)', en: 'Transfer function (1 DOF)' },
          tex: 'H(\\Omega) = \\frac{U(\\Omega)}{F(\\Omega)} = \\frac{1}{k}\\cdot\\frac{1}{\\left(1-r^{2}\\right) + i\\,2\\zeta r}, \\qquad r = \\frac{\\Omega}{\\omega_n}',
          tags: ['dynamics', 'harmonic', 'transfer-function'],
          caption: {
            es: 'Todo el comportamiento dinámico de un sistema de un grado de libertad cabe en dos números adimensionales: la relación de frecuencias $r$ y la razón de amortiguamiento $\\zeta$.',
            en: 'The entire dynamic behaviour of a single-DOF system fits into two dimensionless numbers: the frequency ratio $r$ and the damping ratio $\\zeta$.',
          },
          vars: [
            { sym: 'r', desc: { es: 'Relación entre frecuencia de excitación y frecuencia natural', en: 'Ratio of excitation frequency to natural frequency' }, unit: '-' },
            { sym: '\\zeta', desc: { es: 'Razón de amortiguamiento', en: 'Damping ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-magnification',
          name: { es: 'Factor de amplificación dinámica', en: 'Dynamic magnification factor' },
          tex: 'D(r) = \\frac{|U|}{U_{\\text{est}}} = \\frac{1}{\\sqrt{\\left(1-r^{2}\\right)^{2} + \\left(2\\zeta r\\right)^{2}}}',
          tags: ['dynamics', 'harmonic', 'resonance'],
          caption: {
            es: 'Cuánto se multiplica el desplazamiento respecto al que daría la misma carga aplicada estáticamente, $U_{\\text{est}} = F_0/k$. Es el número que convierte un resultado estático en uno dinámico.',
            en: 'How much the displacement is multiplied relative to the same load applied statically, $U_{\\text{est}} = F_0/k$. It is the number that turns a static result into a dynamic one.',
          },
          vars: [
            { sym: 'D', desc: { es: 'Factor de amplificación dinámica', en: 'Dynamic magnification factor' }, unit: '-' },
            { sym: 'U_{\\text{est}}', desc: { es: 'Desplazamiento estático equivalente $F_0/k$', en: 'Equivalent static displacement $F_0/k$' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'harmonic-response',
          caption: {
            es: 'Barrido de frecuencia sobre una estructura con tres modos. Arriba, la magnitud de la respuesta; abajo, el desfase, que salta 180° en cada resonancia. Compara las dos curvas de amortiguamiento: **el amortiguamiento solo importa cerca de los picos**.',
            en: 'A frequency sweep over a structure with three modes. Above, the response magnitude; below, the phase lag, which jumps 180° at every resonance. Compare the two damping curves: **damping only matters near the peaks**.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Zona', en: 'Region' },
            { es: 'Condición', en: 'Condition' },
            { es: 'Qué domina', en: 'What dominates' },
            { es: 'Comportamiento', en: 'Behaviour' },
          ],
          rows: [
            [
              { es: 'Cuasi-estática', en: 'Quasi-static' },
              { es: '$r \\ll 1$', en: '$r \\ll 1$' },
              { es: 'La rigidez $[K]$', en: 'Stiffness $[K]$' },
              { es: '$D \\to 1$: el resultado coincide con el estático, en fase con la carga', en: '$D \\to 1$: the result matches the static one, in phase with the load' },
            ],
            [
              { es: 'Resonante', en: 'Resonant' },
              { es: '$r \\approx 1$', en: '$r \\approx 1$' },
              { es: 'El amortiguamiento $[C]$', en: 'Damping $[C]$' },
              { es: '$D \\approx 1/(2\\zeta)$: amplificación enorme, 90° de desfase', en: '$D \\approx 1/(2\\zeta)$: huge amplification, 90° out of phase' },
            ],
            [
              { es: 'Inercial', en: 'Inertial' },
              { es: '$r \\gg 1$', en: '$r \\gg 1$' },
              { es: 'La masa $[M]$', en: 'Mass $[M]$' },
              { es: '$D \\to 0$: la estructura no puede seguir la carga, 180° de desfase', en: '$D \\to 0$: the structure cannot follow the load, 180° out of phase' },
            ],
          ],
          caption: {
            es: 'Las tres zonas de cualquier respuesta en frecuencia. La zona inercial es el principio de funcionamiento de los aisladores de vibración: se diseña el apoyo blando para que $r \\gg 1$.',
            en: 'The three regions of any frequency response. The inertial region is the operating principle of vibration isolators: the mount is made soft so that $r \\gg 1$.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-phase',
          name: { es: 'Desfase de la respuesta', en: 'Response phase lag' },
          tex: '\\tan\\varphi = \\frac{2\\zeta r}{1-r^{2}}',
          tags: ['dynamics', 'harmonic', 'phase'],
          caption: {
            es: 'En resonancia exacta, $r=1$, el denominador se anula y $\\varphi = 90°$ **independientemente del amortiguamiento**. Ése es el criterio experimental para identificar una resonancia en un ensayo modal.',
            en: 'At exact resonance, $r=1$, the denominator vanishes and $\\varphi = 90°$ **regardless of damping**. That is the experimental criterion for identifying a resonance in a modal test.',
          },
          vars: [
            { sym: '\\varphi', desc: { es: 'Retraso de la respuesta respecto a la carga', en: 'Lag of the response behind the load' }, unit: '\\mathrm{rad}' },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-q-factor',
          name: { es: 'Factor de calidad (amplificación en resonancia)', en: 'Quality factor (resonant amplification)' },
          tex: 'Q = D\\big|_{r=1} = \\frac{1}{2\\zeta}',
          tags: ['dynamics', 'harmonic', 'resonance', 'damping'],
          caption: {
            es: 'Con $\\zeta = 2\\%$, la respuesta en resonancia es **25 veces** la estática. Con $\\zeta = 0.5\\%$, típico de una pieza de aluminio sin uniones, es **100 veces**. Ésa es la escala del problema.',
            en: 'With $\\zeta = 2\\%$ the resonant response is **25 times** the static one. With $\\zeta = 0.5\\%$, typical of a monolithic aluminium part, it is **100 times**. That is the scale of the problem.',
          },
          vars: [
            { sym: 'Q', desc: { es: 'Factor de calidad; amplificación en el pico', en: 'Quality factor; amplification at the peak' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El amortiguamiento deja de ser un detalle', en: 'Damping stops being a detail' },
          text: {
            es: 'En un análisis estático el amortiguamiento no existe. En un armónico cerca de resonancia **es lo único que fija la respuesta**: duplicar $\\zeta$ divide el pico por dos. Si pones un $\\zeta$ inventado, tu resultado en resonancia es igual de inventado. Ver [amortiguamiento](/learn/dynamics/damping).',
            en: 'In a static analysis damping does not exist. In a harmonic run near resonance **it is the only thing setting the response**: doubling $\\zeta$ halves the peak. If you enter a made-up $\\zeta$, your resonant result is equally made up. See [damping](/learn/dynamics/damping).',
          },
        },
        { kind: 'h', text: { es: 'Superposición modal frente a solución directa', en: 'Modal superposition versus direct solution' } },
        {
          kind: 'p',
          text: {
            es: 'Hay dos formas de resolver el sistema armónico, y la elección cambia el tiempo de cálculo por órdenes de magnitud.',
            en: 'There are two ways to solve the harmonic system, and the choice changes the runtime by orders of magnitude.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-modal-superposition',
          name: { es: 'Superposición modal', en: 'Modal superposition' },
          tex: '\\{u(t)\\} = \\sum_{i=1}^{m} \\{\\phi_i\\}\\, q_i(t), \\qquad m \\ll n',
          tags: ['dynamics', 'modal', 'superposition'],
          caption: {
            es: 'La respuesta se escribe como combinación de unos pocos modos. El sistema de $n$ ecuaciones acopladas se convierte en $m$ osciladores independientes de un grado de libertad — gracias a la ortogonalidad.',
            en: 'The response is written as a combination of a few modes. The system of $n$ coupled equations becomes $m$ independent single-DOF oscillators — thanks to orthogonality.',
          },
          vars: [
            { sym: 'q_i', desc: { es: 'Coordenada modal: cuánto participa el modo $i$ en cada instante', en: 'Modal coordinate: how much mode $i$ participates at each instant' }, unit: '-' },
            { sym: 'm', desc: { es: 'Número de modos retenidos', en: 'Number of retained modes' }, unit: '-' },
            { sym: 'n', desc: { es: 'Número total de grados de libertad', en: 'Total number of degrees of freedom' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Superposición modal', en: 'Modal superposition' },
            { es: 'Solución directa', en: 'Direct (full) solution' },
          ],
          rows: [
            [
              { es: 'Qué hace', en: 'What it does' },
              { es: 'Resuelve un modal y combina $m$ modos', en: 'Runs a modal and combines $m$ modes' },
              { es: 'Factoriza la matriz compleja en cada frecuencia', en: 'Factorises the complex matrix at every frequency' },
            ],
            [
              { es: 'Coste', en: 'Cost' },
              { es: 'Muy bajo: un modal + aritmética trivial', en: 'Very low: one modal + trivial arithmetic' },
              { es: 'Alto: proporcional al número de frecuencias', en: 'High: proportional to the number of frequencies' },
            ],
            [
              { es: 'Amortiguamiento admitido', en: 'Damping allowed' },
              { es: 'Solo modal o proporcional (Rayleigh)', en: 'Modal or proportional (Rayleigh) only' },
              { es: 'Cualquiera, incluso amortiguadores localizados', en: 'Anything, including discrete dampers' },
            ],
            [
              { es: 'Limitación', en: 'Limitation' },
              { es: 'Pierde lo que no capturan los $m$ modos', en: 'Loses whatever the $m$ modes miss' },
              { es: 'Ninguna conceptual; solo tiempo', en: 'None conceptually; only time' },
            ],
            [
              { es: 'Cuándo usarla', en: 'When to use it' },
              { es: 'Casi siempre: barridos largos y muchas frecuencias', en: 'Nearly always: long sweeps, many frequencies' },
              { es: 'Amortiguamiento no proporcional o material dependiente de la frecuencia', en: 'Non-proportional damping or frequency-dependent material' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Extiende el rango de modos', en: 'Extend the mode range' },
          text: {
            es: 'Si tu barrido llega hasta 500 Hz, extrae modos hasta al menos **750 Hz** (1.5 veces el máximo). Los modos por encima del rango de excitación siguen aportando rigidez estática a la respuesta; truncarlos justo en 500 Hz hace que la estructura salga artificialmente blanda al final del barrido.',
            en: 'If your sweep runs to 500 Hz, extract modes up to at least **750 Hz** (1.5× the maximum). Modes above the excitation range still contribute static stiffness to the response; truncating exactly at 500 Hz makes the structure come out artificially soft at the top of the sweep.',
          },
        },
        { kind: 'h', text: { es: 'Cómo se monta un barrido útil', en: 'Setting up a sweep that is actually useful' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Haz primero el modal', en: 'Run the modal first' },
              text: {
                es: 'Necesitas saber dónde están los picos antes de decidir dónde muestrear. Lanzar un armónico sin modal previo es gastar horas de cómputo a ciegas.',
                en: 'You need to know where the peaks are before deciding where to sample. Running a harmonic without a prior modal is burning compute blind.',
              },
            },
            {
              title: { es: 'Define el rango por la física, no por costumbre', en: 'Set the range from the physics, not from habit' },
              text: {
                es: 'Un motor a 1 800 rpm excita a 30 Hz su primer armónico, pero también a 60, 90 y 120 Hz. Un ventilador de 7 álabes a 1 200 rpm excita a $20 \\times 7 = 140$ Hz. El rango lo fija la excitación real, incluidos sus armónicos.',
                en: 'A motor at 1,800 rpm excites 30 Hz at its first harmonic, but also 60, 90 and 120 Hz. A 7-blade fan at 1,200 rpm excites at $20 \\times 7 = 140$ Hz. The range is set by the real excitation, harmonics included.',
              },
            },
            {
              title: { es: 'Refina el muestreo alrededor de cada pico', en: 'Cluster the sampling around each peak' },
              text: {
                es: 'Un pico con $\\zeta = 1\\%$ tiene un ancho de banda de apenas el 2 % de su frecuencia. Con un muestreo uniforme de 5 Hz **te lo saltas entero** y el barrido te dirá que todo está bien. Usa el *clustering* alrededor de las frecuencias naturales que ofrece tu software.',
                en: 'A peak with $\\zeta = 1\\%$ is barely 2 % of its frequency wide. With uniform 5 Hz sampling you **miss it completely** and the sweep will tell you everything is fine. Use the clustering-around-natural-frequencies option your software offers.',
              },
              tex: '\\Delta f_{\\text{banda}} \\approx 2\\zeta f_n',
            },
            {
              title: { es: 'Aplica la carga con su fase', en: 'Apply the load with its phase' },
              text: {
                es: 'Un desequilibrio rotatorio son dos fuerzas iguales desfasadas 90°, no una. Si introduces una sola componente, obtendrás una respuesta plana en lugar de una órbita.',
                en: 'A rotating unbalance is two equal forces 90° apart, not one. Enter a single component and you get a planar response instead of an orbit.',
              },
              tex: 'F_{\\text{des}} = m_{u}\\,e\\,\\Omega^{2}',
            },
            {
              title: { es: 'Lee amplitud **y** fase', en: 'Read amplitude **and** phase' },
              text: {
                es: 'La fase te dice qué modo domina en cada tramo y si dos partes de la estructura se mueven juntas o en oposición. Es información gratuita que casi nadie mira.',
                en: 'Phase tells you which mode dominates in each band and whether two parts of the structure move together or in opposition. It is free information almost nobody looks at.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'El resultado de un armónico son **amplitudes**, no valores instantáneos. Un esfuerzo armónico de 60 MPa significa que el esfuerzo oscila entre $-60$ y $+60$ MPa a esa frecuencia: un rango de 120 MPa completamente alternante. Es exactamente el dato que necesita un análisis de fatiga de alto ciclo.',
            en: 'A harmonic result gives **amplitudes**, not instantaneous values. A harmonic stress of 60 MPa means the stress swings between $-60$ and $+60$ MPa at that frequency: a fully reversed 120 MPa range. That is precisely the input a high-cycle fatigue analysis needs.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'transient-dynamics',
      minutes: 15,
      title: { es: 'Análisis dinámico transitorio', en: 'Transient dynamic analysis' },
      summary: {
        es: 'Integrar la ecuación del movimiento paso a paso cuando la carga es arbitraria. Cómo elegir el paso de tiempo y qué hacer con las condiciones iniciales.',
        en: 'Integrating the equation of motion step by step when the load is arbitrary. How to pick the time step and what to do about initial conditions.',
      },
      objectives: [
        { es: 'Decidir cuándo hace falta un transitorio en lugar de un estático o un armónico.', en: 'Decide when a transient is needed instead of a static or harmonic run.' },
        { es: 'Entender qué hace el esquema de Newmark.', en: 'Understand what the Newmark scheme does.' },
        { es: 'Elegir un paso de tiempo defendible.', en: 'Choose a defensible time step.' },
        { es: 'Plantear correctamente las condiciones iniciales.', en: 'Set initial conditions correctly.' },
      ],
      keyTerms: ['implicit-integration', 'natural-frequency', 'rayleigh-damping', 'resonance'],
      exercises: ['ex-dyn-courant-timestep'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El armónico supone carga senoidal y régimen permanente. En cuanto la carga es un escalón, una rampa, un impacto o un registro medido, ya no hay atajo en frecuencia: hay que **integrar la ecuación del movimiento en el tiempo**, instante a instante.',
            en: 'A harmonic analysis assumes a sinusoidal load and steady state. As soon as the load is a step, a ramp, an impact or a measured record, there is no frequency-domain shortcut left: you must **integrate the equation of motion in time**, instant by instant.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Antes de pagar ese precio, conviene hacerse la pregunta correcta. La regla práctica compara el tiempo de subida de la carga con el periodo del primer modo:',
            en: 'Before paying that price, ask the right question. The rule of thumb compares the load’s rise time with the period of the first mode:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Relación', en: 'Ratio' },
            { es: 'Régimen', en: 'Regime' },
            { es: 'Análisis adecuado', en: 'Appropriate analysis' },
          ],
          rows: [
            [
              { es: '$t_{\\text{subida}} > 3\\,T_1$', en: '$t_{\\text{rise}} > 3\\,T_1$' },
              { es: 'La estructura sigue la carga sin inercia apreciable', en: 'The structure follows the load with no appreciable inertia' },
              { es: 'Estático. No pierdas el tiempo con dinámica', en: 'Static. Don’t waste time on dynamics' },
            ],
            [
              { es: '$0.3\\,T_1 < t_{\\text{subida}} < 3\\,T_1$', en: '$0.3\\,T_1 < t_{\\text{rise}} < 3\\,T_1$' },
              { es: 'Zona de amplificación dinámica', en: 'Dynamic amplification zone' },
              { es: 'Transitorio. Es donde aparece el factor de impacto', en: 'Transient. This is where the impact factor shows up' },
            ],
            [
              { es: '$t_{\\text{subida}} < 0.3\\,T_1$', en: '$t_{\\text{rise}} < 0.3\\,T_1$' },
              { es: 'Impulso: la estructura recibe cantidad de movimiento', en: 'Impulse: the structure receives momentum' },
              { es: 'Transitorio, y si es muy corto, [explícito](/learn/dynamics/explicit-vs-implicit)', en: 'Transient, and if very short, [explicit](/learn/dynamics/explicit-vs-implicit)' },
            ],
          ],
          caption: {
            es: 'El caso límite más conocido: una carga aplicada súbitamente (escalón perfecto) sobre un sistema sin amortiguar produce **el doble** del desplazamiento estático. El famoso factor de impacto de 2.',
            en: 'The best-known limiting case: a suddenly applied (perfect step) load on an undamped system produces **twice** the static displacement. The famous impact factor of 2.',
          },
        },
        { kind: 'h', text: { es: 'Cómo avanza el solver en el tiempo', en: 'How the solver marches in time' } },
        {
          kind: 'p',
          text: {
            es: 'El esquema estándar de la dinámica estructural implícita es el de **Newmark**. La idea es sencilla: suponer cómo varía la aceleración dentro del paso y, con esa suposición, escribir el desplazamiento y la velocidad al final del paso.',
            en: 'The standard scheme in implicit structural dynamics is **Newmark**’s. The idea is simple: assume how acceleration varies within the step and, with that assumption, write displacement and velocity at the end of the step.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-newmark',
          name: { es: 'Integración de Newmark', en: 'Newmark integration' },
          tex: '\\begin{aligned} \\{u\\}_{n+1} &= \\{u\\}_n + \\Delta t\\,\\{\\dot{u}\\}_n + \\Delta t^{2}\\left[\\left(\\tfrac{1}{2}-\\beta\\right)\\{\\ddot{u}\\}_n + \\beta\\,\\{\\ddot{u}\\}_{n+1}\\right] \\\\[4pt] \\{\\dot{u}\\}_{n+1} &= \\{\\dot{u}\\}_n + \\Delta t\\left[\\left(1-\\gamma\\right)\\{\\ddot{u}\\}_n + \\gamma\\,\\{\\ddot{u}\\}_{n+1}\\right] \\end{aligned}',
          tags: ['dynamics', 'transient', 'integration'],
          caption: {
            es: 'Con $\\gamma = \\tfrac{1}{2}$ y $\\beta = \\tfrac{1}{4}$ (aceleración media constante) el esquema es **incondicionalmente estable** y conserva la energía: es el que usan por defecto todos los solvers implícitos.',
            en: 'With $\\gamma = \\tfrac{1}{2}$ and $\\beta = \\tfrac{1}{4}$ (constant average acceleration) the scheme is **unconditionally stable** and energy-conserving: it is the default in every implicit solver.',
          },
          vars: [
            { sym: '\\Delta t', desc: { es: 'Paso de tiempo', en: 'Time step' }, unit: '\\mathrm{s}' },
            { sym: '\\beta,\\ \\gamma', desc: { es: 'Parámetros del esquema; controlan estabilidad y disipación numérica', en: 'Scheme parameters; they control stability and numerical dissipation' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Lo decisivo es que $\\{\\ddot{u}\\}_{n+1}$ aparece en el lado derecho: el estado futuro depende de sí mismo. Por eso el esquema es **implícito** y hay que resolver un sistema de ecuaciones en cada paso. A cambio, la estabilidad no impone ningún límite al paso de tiempo.',
            en: 'The decisive feature is that $\\{\\ddot{u}\\}_{n+1}$ appears on the right-hand side: the future state depends on itself. That is what makes the scheme **implicit**, and why a system of equations must be solved at every step. In exchange, stability imposes no limit on the time step.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Estable no es lo mismo que exacto', en: 'Stable is not the same as accurate' },
          text: {
            es: 'Que el esquema sea incondicionalmente estable significa que **no explotará** con un paso grande, no que el resultado sea correcto. Con un paso excesivo obtendrás una respuesta suave, creíble y equivocada: los modos altos salen con la frecuencia mal y la amplitud artificialmente reducida.',
            en: 'Unconditional stability means the scheme **will not blow up** with a large step, not that the answer is right. With an oversized step you get a smooth, plausible, wrong response: high modes come out at the wrong frequency with artificially reduced amplitude.',
          },
        },
        { kind: 'h', text: { es: 'Elegir el paso de tiempo', en: 'Choosing the time step' } },
        {
          kind: 'math',
          id: 'dyn-timestep-implicit',
          name: { es: 'Paso de tiempo en dinámica implícita', en: 'Time step in implicit dynamics' },
          tex: '\\Delta t \\;\\le\\; \\frac{1}{20\\,f_{\\max}} \\;=\\; \\frac{T_{\\min}}{20}',
          tags: ['dynamics', 'transient', 'integration'],
          caption: {
            es: 'Veinte puntos por ciclo del modo más alto que te interesa capturar. Con diez el error de periodo ya ronda el 2 %; con cinco, la respuesta es decorativa.',
            en: 'Twenty points per cycle of the highest mode you care about capturing. With ten, the period error is already around 2 %; with five, the response is decorative.',
          },
          vars: [
            { sym: 'f_{\\max}', desc: { es: 'Frecuencia más alta que debe quedar bien representada', en: 'Highest frequency that must be well represented' }, unit: '\\mathrm{Hz}' },
            { sym: 'T_{\\min}', desc: { es: 'Periodo correspondiente, $1/f_{\\max}$', en: 'The corresponding period, $1/f_{\\max}$' }, unit: '\\mathrm{s}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Ojo con el matiz: $f_{\\max}$ **no** es la frecuencia más alta del modelo, que puede estar en los megahercios por culpa de un elemento diminuto. Es la frecuencia más alta que contribuye de verdad a tu respuesta. Dos criterios compiten y gana el más restrictivo:',
            en: 'Mind the subtlety: $f_{\\max}$ is **not** the model’s highest frequency, which may sit in the megahertz because of one tiny element. It is the highest frequency that genuinely contributes to your response. Two criteria compete and the stricter one wins:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Contenido de la respuesta.** La frecuencia del último modo con masa efectiva relevante. Si el 90 % de la masa está cubierto a 300 Hz, $\\Delta t \\le 1/6000 \\approx 0.17$ ms.',
              en: '**Response content.** The frequency of the last mode with meaningful effective mass. If 90 % of the mass is covered by 300 Hz, $\\Delta t \\le 1/6000 \\approx 0.17$ ms.',
            },
            {
              es: '**Contenido de la carga.** Si la carga tiene un flanco de 2 ms, hacen falta al menos 20 pasos para describir ese flanco: $\\Delta t \\le 0.1$ ms. Una carga mal muestreada arruina el resultado aunque la estructura esté perfectamente integrada.',
              en: '**Load content.** If the load has a 2 ms rise, you need at least 20 steps to describe that ramp: $\\Delta t \\le 0.1$ ms. A badly sampled load ruins the result no matter how well the structure is integrated.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Verificación del paso de tiempo', en: 'Time-step verification' },
          text: {
            es: 'Exactamente la misma lógica que la convergencia de malla: repite con $\\Delta t/2$ y compara. Si el pico de respuesta cambia menos de un 2 %, el paso es suficiente. Es la única justificación defendible en un informe, y cuesta una ejecución adicional.',
            en: 'Exactly the same logic as mesh convergence: rerun with $\\Delta t/2$ and compare. If the peak response changes by less than 2 %, the step is adequate. It is the only defensible justification in a report, and it costs one extra run.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Problema', en: 'Problem' },
            { es: 'Qué fija $f_{\\max}$', en: 'What sets $f_{\\max}$' },
            { es: 'Orden de magnitud de $\\Delta t$', en: 'Order of magnitude of $\\Delta t$' },
          ],
          rows: [
            [
              { es: 'Sismo sobre un edificio o una bancada', en: 'Earthquake on a building or skid' },
              { es: 'El contenido del acelerograma, típicamente 25–33 Hz', en: 'The accelerogram content, typically 25–33 Hz' },
              { es: '1–5 ms', en: '1–5 ms' },
            ],
            [
              { es: 'Arranque y parada de una máquina rotativa', en: 'Start-up and run-down of rotating machinery' },
              { es: 'El último armónico relevante del desequilibrio', en: 'The last relevant unbalance harmonic' },
              { es: '0.1–1 ms', en: '0.1–1 ms' },
            ],
            [
              { es: 'Caída de un equipo desde 1 m', en: 'Drop test of a unit from 1 m' },
              { es: 'La duración del pulso de contacto, unos pocos ms', en: 'The contact pulse duration, a few ms' },
              { es: '1–10 µs', en: '1–10 µs' },
            ],
            [
              { es: 'Golpe de ariete en una tubería', en: 'Water hammer in a pipeline' },
              { es: 'El tiempo de cierre de la válvula y la velocidad de la onda', en: 'Valve closing time and wave speed' },
              { es: '0.1–1 ms', en: '0.1–1 ms' },
            ],
          ],
          caption: {
            es: 'Fíjate en el salto de tres órdenes de magnitud entre un sismo y un impacto. Cuando $\\Delta t$ baja a microsegundos, el número de pasos hace que el implícito deje de ser competitivo y conviene plantearse el [explícito](/learn/dynamics/explicit-vs-implicit).',
            en: 'Note the three-order jump between an earthquake and an impact. Once $\\Delta t$ drops into microseconds, the step count makes implicit uncompetitive and it is worth considering [explicit](/learn/dynamics/explicit-vs-implicit).',
          },
        },

        { kind: 'h', text: { es: 'Condiciones iniciales y disipación numérica', en: 'Initial conditions and numerical dissipation' } },
        {
          kind: 'p',
          text: {
            es: 'Un transitorio necesita un punto de partida: $\\{u\\}_0$ y $\\{\\dot{u}\\}_0$. Aquí se cuela un error muy común. Si la pieza ya soporta su propio peso antes del evento, empezar desde $\\{u\\}_0 = \\{0\\}$ equivale a **soltarla en caída libre** en el instante cero: el resultado incluye una oscilación gravitatoria espuria que no existe en la realidad.',
            en: 'A transient needs a starting point: $\\{u\\}_0$ and $\\{\\dot{u}\\}_0$. A very common error slips in here. If the part already carries its own weight before the event, starting from $\\{u\\}_0 = \\{0\\}$ amounts to **dropping it** at time zero: the result contains a spurious gravity oscillation that does not exist in reality.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Precarga estática.** Resuelve primero un estático con el peso propio y la pretensión, y arranca el transitorio desde ese estado. Es lo correcto en el 90 % de los casos.',
              en: '**Static preload.** Solve a static step with self-weight and preload first, then start the transient from that state. This is the right choice in 90 % of cases.',
            },
            {
              es: '**Rampa suave.** Si no puedes precargar, aplica la gravedad en rampa durante varios periodos del primer modo. Más caro y menos limpio, pero sirve.',
              en: '**Smooth ramp.** If you cannot preload, ramp gravity in over several periods of the first mode. More expensive and less clean, but it works.',
            },
            {
              es: '**Velocidad inicial.** En impactos es casi siempre mejor **lanzar el proyectil con velocidad** que modelar su caída: ahorras miles de pasos en los que no ocurre nada.',
              en: '**Initial velocity.** For impacts it is nearly always better to **launch the projectile with a velocity** than to model its fall: you save thousands of steps in which nothing happens.',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Por último, un detalle que explica muchos resultados ruidosos: los esquemas con $\\gamma > \\tfrac{1}{2}$ — o las variantes HHT-$\\alpha$ y Bossak — introducen **disipación numérica** deliberada. Su función es matar las oscilaciones espurias de alta frecuencia que no significan nada físico pero sí estropean la convergencia del contacto.',
            en: 'Finally, a detail that explains many noisy results: schemes with $\\gamma > \\tfrac{1}{2}$ — or the HHT-$\\alpha$ and Bossak variants — introduce deliberate **numerical dissipation**. Its job is to kill spurious high-frequency oscillations that mean nothing physically but do wreck contact convergence.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La disipación numérica no es amortiguamiento', en: 'Numerical dissipation is not damping' },
          text: {
            es: 'Es una muleta del algoritmo, no una propiedad del material. Úsala para estabilizar el contacto, con la mínima cantidad que funcione, y **nunca** como sustituto de un $\\zeta$ bien justificado. Si tu pico de respuesta cambia al variar el parámetro $\\alpha$, estás amortiguando física real.',
            en: 'It is an algorithmic crutch, not a material property. Use it to stabilise contact, with the smallest amount that works, and **never** as a substitute for a properly justified $\\zeta$. If your peak response changes when you vary the $\\alpha$ parameter, you are damping real physics.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un transitorio genera un resultado por paso de tiempo. Con 20 000 pasos y un modelo de 500 000 GDL, guardar todo son terabytes. Define desde el principio **qué** vas a guardar y **cada cuánto**: la historia completa solo en unos pocos nodos de control, y los campos completos únicamente en unos pocos instantes elegidos.',
            en: 'A transient produces one result per time step. With 20,000 steps and a 500,000-DOF model, saving everything means terabytes. Decide up front **what** you will save and **how often**: full time history at a handful of control nodes only, and full field output at just a few chosen instants.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'response-spectrum-random',
      minutes: 16,
      title: { es: 'Espectro de respuesta y vibración aleatoria', en: 'Response spectrum and random vibration' },
      summary: {
        es: 'Dos métodos estadísticos para excitaciones que no se pueden describir instante a instante: sismos y vibración ambiental.',
        en: 'Two statistical methods for excitations that cannot be described instant by instant: earthquakes and ambient vibration.',
      },
      objectives: [
        { es: 'Entender qué es un espectro de respuesta y cómo se usa.', en: 'Understand what a response spectrum is and how it is used.' },
        { es: 'Combinar contribuciones modales con SRSS y CQC.', en: 'Combine modal contributions with SRSS and CQC.' },
        { es: 'Interpretar una PSD y el resultado $1\\sigma$ de una vibración aleatoria.', en: 'Interpret a PSD and the $1\\sigma$ result of a random vibration run.' },
        { es: 'Aplicar la regla $3\\sigma$ al dimensionamiento.', en: 'Apply the $3\\sigma$ rule when sizing.' },
      ],
      keyTerms: ['response-spectrum', 'power-spectral-density', 'effective-mass', 'resonance'],
      exercises: ['ex-dyn-random-3sigma'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Hay excitaciones que nadie puede escribir como una función del tiempo. Nadie sabe qué acelerograma tendrá el próximo sismo, ni qué vibración exacta soportará un equipo montado en un camión durante 400 km de carretera. Lo que sí se conoce es su **descripción estadística**, y hay dos formas de usarla.',
            en: 'Some excitations cannot be written as a function of time by anyone. Nobody knows the accelerogram of the next earthquake, nor the exact vibration a unit bolted into a lorry will see over 400 km of road. What *is* known is their **statistical description**, and there are two ways to use it.',
          },
        },
        { kind: 'h', text: { es: 'Espectro de respuesta', en: 'Response spectrum' } },
        {
          kind: 'p',
          text: {
            es: 'Un espectro de respuesta es un gráfico engañosamente sencillo: para cada frecuencia natural, **la respuesta máxima que alcanzaría un oscilador de un grado de libertad** sometido a la excitación. Se construye una vez, integrando miles de osciladores frente a registros reales, y después se reutiliza sin volver a integrar nada.',
            en: 'A response spectrum is a deceptively simple plot: for each natural frequency, **the peak response a single-degree-of-freedom oscillator would reach** under the excitation. It is built once, by integrating thousands of oscillators against real records, and then reused without any further integration.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Modal previo', en: 'Modal first' },
              text: {
                es: 'Se extraen modos hasta acumular el 90 % de la masa efectiva en las direcciones excitadas. Sin eso, el método no tiene sentido.',
                en: 'Extract modes until 90 % of the effective mass is accumulated in the excited directions. Without that, the method is meaningless.',
              },
            },
            {
              title: { es: 'Leer el espectro en cada frecuencia', en: 'Read the spectrum at each frequency' },
              text: {
                es: 'Para el modo $i$, con frecuencia $f_i$, se entra en la curva y se obtiene su aceleración espectral $S_a(f_i)$. Es una simple lectura de tabla.',
                en: 'For mode $i$, at frequency $f_i$, you read the curve and take its spectral acceleration $S_a(f_i)$. It is a table lookup, nothing more.',
              },
            },
            {
              title: { es: 'Escalar el modo', en: 'Scale the mode' },
              text: {
                es: 'La respuesta máxima de ese modo es su forma modal multiplicada por el factor de participación y por la aceleración espectral. **Aquí es donde el modo adquiere por fin unidades físicas.**',
                en: 'That mode’s peak response is its shape times the participation factor times the spectral acceleration. **This is where the mode finally acquires physical units.**',
              },
              tex: '\\{u_i\\}_{\\max} = \\Gamma_i\\,\\frac{S_a(f_i)}{\\omega_i^{2}}\\,\\{\\phi_i\\}',
            },
            {
              title: { es: 'Combinar los modos', en: 'Combine the modes' },
              text: {
                es: 'Y aquí está la trampa: los máximos de cada modo **no ocurren en el mismo instante**. Sumarlos directamente sería absurdamente conservador. Se combinan estadísticamente.',
                en: 'And here is the catch: the peaks of each mode **do not occur at the same instant**. Adding them directly would be absurdly conservative. They are combined statistically.',
              },
            },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-srss',
          name: { es: 'Combinación SRSS', en: 'SRSS combination' },
          tex: 'R \\;\\approx\\; \\sqrt{\\sum_{i=1}^{m} R_i^{2}}',
          tags: ['dynamics', 'spectrum', 'combination'],
          caption: {
            es: 'Raíz cuadrada de la suma de los cuadrados. Válida cuando las frecuencias están bien separadas (más de un 10 %). Si hay modos próximos — muy habitual en estructuras simétricas — hay que usar **CQC**, que incluye los términos cruzados.',
            en: 'Square root of the sum of squares. Valid when frequencies are well separated (more than 10 % apart). If modes are closely spaced — very common in symmetric structures — you must use **CQC**, which includes the cross terms.',
          },
          vars: [
            { sym: 'R_i', desc: { es: 'Contribución del modo $i$ a la magnitud de interés', en: 'Contribution of mode $i$ to the quantity of interest' }, unit: '-' },
            { sym: 'R', desc: { es: 'Valor combinado estimado como máximo probable', en: 'Combined value, estimated as a probable maximum' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Los resultados pierden el signo', en: 'The results lose their sign' },
          text: {
            es: 'Al elevar al cuadrado y extraer la raíz, **todo sale positivo**. Un desplazamiento combinado de 12 mm puede ser $+12$ o $-12$; un esfuerzo de 80 MPa puede ser tracción o compresión. Por eso un resultado de espectro no sirve directamente para combinar con otras cargas sin aplicar las reglas de signo que indique la norma.',
            en: 'Squaring and taking the root makes **everything positive**. A combined displacement of 12 mm could be $+12$ or $-12$; an 80 MPa stress could be tension or compression. That is why a spectrum result cannot be combined with other loads directly without applying the sign rules the governing code prescribes.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Cuándo usar SRSS y cuándo CQC no es una cuestión de gusto. La regla operativa es sencilla: si dos frecuencias consecutivas difieren menos de un **10 %**, están acopladas y SRSS las subestima. En estructuras simétricas — torres, recipientes, bancadas — los modos aparecen casi siempre en parejas muy próximas, así que **CQC debería ser tu opción por defecto**. SRSS es el caso particular de CQC cuando no hay modos próximos.',
            en: 'Choosing SRSS or CQC is not a matter of taste. The working rule is simple: if two consecutive frequencies differ by less than **10 %** they are coupled, and SRSS underestimates them. In symmetric structures — towers, vessels, skids — modes nearly always arrive in closely spaced pairs, so **CQC should be your default**. SRSS is simply the special case of CQC when no modes are close.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Las tres direcciones, y cómo se combinan', en: 'The three directions, and how they combine' },
          text: {
            es: 'Un sismo no actúa en una sola dirección. Se corren tres análisis — $X$, $Y$ y $Z$ — y después se combinan entre sí, normalmente con SRSS direccional o con la regla **100–30–30** que usan muchas normativas: el 100 % de una dirección más el 30 % de cada una de las otras dos, probando las tres permutaciones. No es lo mismo que la combinación modal dentro de cada dirección; son dos niveles distintos de combinación.',
            en: 'An earthquake does not act in a single direction. You run three analyses — $X$, $Y$ and $Z$ — and then combine them, usually with directional SRSS or the **100–30–30** rule many codes use: 100 % of one direction plus 30 % of each of the other two, trying all three permutations. This is not the same as modal combination within each direction; they are two distinct levels of combination.',
          },
        },

        { kind: 'h', text: { es: 'Vibración aleatoria: la PSD', en: 'Random vibration: the PSD' } },
        {
          kind: 'p',
          text: {
            es: 'La segunda familia describe la excitación por su **densidad espectral de potencia**: cuánta energía contiene por unidad de frecuencia. Una PSD de ensayo típica de calificación de electrónica es una curva por tramos en $\\mathrm{g^2/Hz}$ entre 20 y 2 000 Hz, y es lo que define cualquier norma de vibración (MIL-STD-810, ISO 16750, ECSS).',
            en: 'The second family describes the excitation by its **power spectral density**: how much energy it contains per unit frequency. A typical electronics qualification PSD is a piecewise curve in $\\mathrm{g^2/Hz}$ between 20 and 2,000 Hz, and it is what every vibration standard specifies (MIL-STD-810, ISO 16750, ECSS).',
          },
        },
        {
          kind: 'math',
          id: 'dyn-psd-response',
          name: { es: 'PSD de la respuesta', en: 'Response PSD' },
          tex: 'G_u(f) = \\left|H(f)\\right|^{2}\\,G_F(f)',
          tags: ['dynamics', 'random', 'psd'],
          caption: {
            es: 'La estructura actúa como un filtro: multiplica la PSD de entrada por el cuadrado de su función de transferencia. Donde haya una resonancia, **la energía de entrada se amplifica por $Q^2$**.',
            en: 'The structure acts as a filter: it multiplies the input PSD by the squared magnitude of its transfer function. Wherever there is a resonance, **the input energy is amplified by $Q^2$**.',
          },
          vars: [
            { sym: 'G_F(f)', desc: { es: 'PSD de la excitación', en: 'PSD of the excitation' }, unit: '\\mathrm{N^2/Hz}' },
            { sym: 'G_u(f)', desc: { es: 'PSD de la respuesta', en: 'PSD of the response' }, unit: '\\mathrm{m^2/Hz}' },
            { sym: 'H(f)', desc: { es: 'Función de transferencia de la estructura', en: 'Structure’s transfer function' }, unit: '\\mathrm{m/N}' },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-rms',
          name: { es: 'Valor RMS de la respuesta', en: 'RMS value of the response' },
          tex: '\\sigma_u = \\sqrt{\\int_0^{\\infty} G_u(f)\\,\\dd f}',
          tags: ['dynamics', 'random', 'psd', 'statistics'],
          caption: {
            es: 'El área bajo la PSD de respuesta es la varianza. Su raíz es la desviación típica $\\sigma$ — el valor RMS. **Esto es lo que tu solver reporta como resultado de un análisis aleatorio: un valor $1\\sigma$.**',
            en: 'The area under the response PSD is the variance. Its square root is the standard deviation $\\sigma$ — the RMS value. **This is what your solver reports as the result of a random analysis: a $1\\sigma$ value.**',
          },
          vars: [
            { sym: '\\sigma_u', desc: { es: 'Desviación típica (RMS) de la respuesta', en: 'Standard deviation (RMS) of the response' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Un resultado aleatorio es una distribución, no un número', en: 'A random result is a distribution, not a number' },
          text: {
            es: 'La respuesta de un sistema lineal a una excitación gaussiana es gaussiana. El solver te da $\\sigma$; lo que hagas con él depende de qué probabilidad de supervivencia necesitas.',
            en: 'The response of a linear system to a Gaussian excitation is Gaussian. The solver gives you $\\sigma$; what you do with it depends on what survival probability you need.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Nivel', en: 'Level' },
            { es: 'Valor', en: 'Value' },
            { es: '% del tiempo por debajo', en: '% of time below' },
            { es: 'Uso típico', en: 'Typical use' },
          ],
          rows: [
            [
              { es: '$1\\sigma$', en: '$1\\sigma$' },
              { es: 'Lo que reporta el solver', en: 'What the solver reports' },
              { es: '68.3 %', en: '68.3 %' },
              { es: 'Referencia; **nunca** para dimensionar', en: 'Reference only; **never** for sizing' },
            ],
            [
              { es: '$2\\sigma$', en: '$2\\sigma$' },
              { es: '$2 \\times$ el valor reportado', en: '$2 \\times$ the reported value' },
              { es: '95.4 %', en: '95.4 %' },
              { es: 'Comprobaciones de holgura y desplazamiento', en: 'Clearance and displacement checks' },
            ],
            [
              { es: '$3\\sigma$', en: '$3\\sigma$' },
              { es: '$3 \\times$ el valor reportado', en: '$3 \\times$ the reported value' },
              { es: '99.7 %', en: '99.7 %' },
              { es: '**El criterio estándar** para esfuerzo admisible', en: '**The standard criterion** for allowable stress' },
            ],
          ],
          caption: {
            es: 'La regla $3\\sigma$ es tan universal que muchos informes ni la mencionan. Si lees «esfuerzo aleatorio 42 MPa» sin especificar el nivel, pregunta: la diferencia entre aprobar y suspender es un factor de tres.',
            en: 'The $3\\sigma$ rule is so universal that many reports do not even mention it. If you read “random stress 42 MPa” with no level stated, ask: the difference between passing and failing is a factor of three.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Entorno', en: 'Environment' },
            { es: 'Norma habitual', en: 'Usual standard' },
            { es: 'Nivel global típico', en: 'Typical overall level' },
          ],
          rows: [
            [
              { es: 'Transporte por carretera', en: 'Road transport' },
              { es: 'ISO 13355, ASTM D4169', en: 'ISO 13355, ASTM D4169' },
              { es: '0.5–1.5 g RMS, 3–200 Hz', en: '0.5–1.5 g RMS, 3–200 Hz' },
            ],
            [
              { es: 'Equipo embarcado en vehículo militar', en: 'Equipment on a military vehicle' },
              { es: 'MIL-STD-810, método 514', en: 'MIL-STD-810, method 514' },
              { es: '2–8 g RMS, 10–500 Hz', en: '2–8 g RMS, 10–500 Hz' },
            ],
            [
              { es: 'Electrónica de automoción', en: 'Automotive electronics' },
              { es: 'ISO 16750-3', en: 'ISO 16750-3' },
              { es: '1–3 g RMS, 10–2000 Hz', en: '1–3 g RMS, 10–2000 Hz' },
            ],
            [
              { es: 'Lanzamiento espacial', en: 'Launch environment' },
              { es: 'ECSS-E-ST-10-03, NASA-STD-7001', en: 'ECSS-E-ST-10-03, NASA-STD-7001' },
              { es: '8–20 g RMS, 20–2000 Hz', en: '8–20 g RMS, 20–2000 Hz' },
            ],
          ],
          caption: {
            es: 'El nivel global en $g$ RMS es la raíz del área bajo la PSD, y es la cifra que se usa para hablar del ensayo. Pero **el daño no lo hace el nivel global**: lo hace la energía que cae justo encima de tus frecuencias naturales.',
            en: 'The overall level in $g$ RMS is the square root of the area under the PSD, and it is the figure people quote. But **damage is not done by the overall level**: it is done by the energy landing right on top of your natural frequencies.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-miles',
          name: { es: 'Ecuación de Miles', en: 'Miles’ equation' },
          tex: '\\sigma_a = \\sqrt{\\frac{\\pi}{2}\\,f_n\\,Q\\;W(f_n)}',
          tags: ['dynamics', 'random', 'psd', 'analytical'],
          caption: {
            es: 'Estimación de la aceleración RMS de respuesta de un sistema de un grado de libertad dominado por un único modo. Es **la** comprobación a mano de cualquier análisis aleatorio: si tu resultado se aleja un factor dos de Miles, algo pasa.',
            en: 'An estimate of the RMS response acceleration of a single-DOF system dominated by one mode. It is **the** hand check for any random analysis: if your result is off from Miles by a factor of two, something is wrong.',
          },
          vars: [
            { sym: 'W(f_n)', desc: { es: 'PSD de entrada a la frecuencia natural', en: 'Input PSD at the natural frequency' }, unit: '\\mathrm{g^2/Hz}' },
            { sym: 'Q', desc: { es: 'Factor de amplificación, $1/(2\\zeta)$', en: 'Amplification factor, $1/(2\\zeta)$' }, unit: '-' },
            { sym: '\\sigma_a', desc: { es: 'Aceleración de respuesta RMS ($1\\sigma$)', en: 'RMS ($1\\sigma$) response acceleration' }, unit: '\\mathrm{g}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Qué dice Miles sobre el diseño', en: 'What Miles tells you about design' },
          text: {
            es: 'Mira la fórmula: la respuesta crece con $\\sqrt{f_n}$ y con $\\sqrt{Q}$. Subir la frecuencia natural de un equipo **no siempre lo salva** — si la PSD es plana, subir $f_n$ empeora las cosas. Lo que siempre ayuda es sacar la resonancia de la zona de PSD alta, o añadir amortiguamiento.',
            en: 'Look at the formula: the response grows as $\\sqrt{f_n}$ and as $\\sqrt{Q}$. Raising a unit’s natural frequency **does not always save it** — with a flat PSD, raising $f_n$ makes things worse. What always helps is moving the resonance out of the high-PSD band, or adding damping.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Para fatiga, una vibración aleatoria no se cuenta como «un ciclo»: se estima el número de cruces por cero por segundo y se aplica un método de conteo estadístico (Steinberg reparte el daño entre los niveles $1\\sigma$, $2\\sigma$ y $3\\sigma$ con pesos 68.3 %, 27.1 % y 4.33 %). Es el puente natural hacia el módulo de fatiga (Módulo 11).',
            en: 'For fatigue, random vibration does not count as “one cycle”: you estimate the zero-crossing rate and apply a statistical counting method (Steinberg splits the damage across the $1\\sigma$, $2\\sigma$ and $3\\sigma$ levels with weights of 68.3 %, 27.1 % and 4.33 %). It is the natural bridge to the fatigue module (Module 11).',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Todo esto exige linealidad', en: 'All of this requires linearity' },
          text: {
            es: 'Tanto el espectro como la vibración aleatoria se apoyan en la superposición modal, y por tanto en que la estructura sea **lineal**. Con contacto, holguras, plasticidad o grandes desplazamientos, estos métodos dejan de ser válidos y no hay más remedio que ir a un transitorio no lineal. Ver [fuentes de no linealidad](/learn/nonlinear/sources-of-nonlinearity).',
            en: 'Both spectrum and random vibration rest on modal superposition, and therefore on the structure being **linear**. With contact, gaps, plasticity or large displacements these methods stop being valid and there is no alternative to a nonlinear transient. See [sources of nonlinearity](/learn/nonlinear/sources-of-nonlinearity).',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'explicit-vs-implicit',
      minutes: 15,
      title: { es: 'Dinámica explícita contra implícita', en: 'Explicit versus implicit dynamics' },
      summary: {
        es: 'Dos maneras de avanzar en el tiempo con filosofías opuestas. Cuál usar para un choque, cuál para un conformado y por qué la condición de Courant lo decide casi todo.',
        en: 'Two ways of marching in time with opposite philosophies. Which to use for a crash, which for a forming job, and why the Courant condition decides almost everything.',
      },
      objectives: [
        { es: 'Explicar la diferencia algorítmica entre explícito e implícito.', en: 'Explain the algorithmic difference between explicit and implicit.' },
        { es: 'Calcular el paso de tiempo estable de un análisis explícito.', en: 'Compute the stable time step of an explicit analysis.' },
        { es: 'Elegir el esquema adecuado para un problema dado.', en: 'Choose the right scheme for a given problem.' },
        { es: 'Usar y controlar el escalado de masa.', en: 'Use and control mass scaling.' },
      ],
      keyTerms: ['explicit-integration', 'implicit-integration', 'courant-condition'],
      exercises: ['ex-dyn-courant-timestep'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La diferencia entre ambos esquemas cabe en una frase: **el implícito resuelve un sistema de ecuaciones en cada paso; el explícito no resuelve ninguno.** Todo lo demás — coste, estabilidad, tipo de problema, tamaño del paso — es consecuencia de eso.',
            en: 'The difference between the two schemes fits in one sentence: **implicit solves a system of equations at every step; explicit solves none.** Everything else — cost, stability, problem type, step size — follows from that.',
          },
        },
        {
          kind: 'figure',
          diagram: 'explicit-vs-implicit',
          caption: {
            es: 'Mismo intervalo de tiempo, dos estrategias opuestas. El implícito da pasos grandes y caros, iterando hasta el equilibrio. El explícito da millones de pasos ridículamente baratos y nunca itera.',
            en: 'The same time interval, two opposite strategies. Implicit takes large, expensive steps, iterating to equilibrium. Explicit takes millions of ridiculously cheap steps and never iterates.',
          },
        },
        { kind: 'h', text: { es: 'El esquema explícito', en: 'The explicit scheme' } },
        {
          kind: 'p',
          text: {
            es: 'El explícito usa diferencias centradas: despeja la aceleración directamente de la ecuación del movimiento en el instante **actual**, donde todo es conocido, y avanza.',
            en: 'Explicit uses central differences: it solves the acceleration straight out of the equation of motion at the **current** instant, where everything is known, and marches on.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-central-difference',
          name: { es: 'Diferencias centradas (explícito)', en: 'Central difference (explicit)' },
          tex: '\\{\\ddot{u}\\}_n = [M]^{-1}\\left(\\{F^{\\text{ext}}\\}_n - \\{F^{\\text{int}}\\}_n\\right), \\qquad \\{\\dot u\\}_{n+1/2} = \\{\\dot u\\}_{n-1/2} + \\Delta t\\,\\{\\ddot u\\}_n',
          tags: ['dynamics', 'explicit', 'integration'],
          caption: {
            es: 'La clave está en $[M]^{-1}$. Con una **matriz de masa concentrada** (diagonal), invertirla es dividir entre un número en cada GDL. No hay factorización, no hay ensamblaje de $[K]$, no hay iteraciones.',
            en: 'The key is $[M]^{-1}$. With a **lumped mass matrix** (diagonal), inverting it means one division per DOF. No factorisation, no assembly of $[K]$, no iterations.',
          },
          vars: [
            { sym: '\\{F^{\\text{int}}\\}', desc: { es: 'Fuerzas internas, evaluadas elemento a elemento', en: 'Internal forces, evaluated element by element' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Esto parece demasiado bueno. Y lo es: el precio es la **estabilidad condicional**. La información física del modelo viaja como una onda elástica, y el paso de tiempo no puede ser mayor que el tiempo que esa onda tarda en cruzar el elemento más pequeño. Si lo fuera, el esquema «se saltaría» elementos y la solución divergiría en pocos pasos.',
            en: 'This sounds too good. It is: the price is **conditional stability**. Physical information travels through the model as an elastic wave, and the time step cannot exceed the time that wave takes to cross the smallest element. If it did, the scheme would “skip over” elements and the solution would diverge within a few steps.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-wave-speed',
          name: { es: 'Velocidad de onda elástica', en: 'Elastic wave speed' },
          tex: 'c = \\sqrt{\\frac{E}{\\rho}}',
          tags: ['dynamics', 'explicit', 'wave'],
          caption: {
            es: 'En acero, $c \\approx 5\\,100$ m/s. En aluminio, $\\approx 5\\,100$ m/s también. En un elastómero puede bajar a $50$ m/s — lo que, curiosamente, **relaja** mucho el paso de tiempo.',
            en: 'In steel, $c \\approx 5{,}100$ m/s. In aluminium, also $\\approx 5{,}100$ m/s. In an elastomer it can drop to $50$ m/s — which, curiously, **relaxes** the time step enormously.',
          },
          vars: [
            { sym: 'c', desc: { es: 'Velocidad de propagación de ondas longitudinales', en: 'Longitudinal wave propagation speed' }, unit: '\\mathrm{m/s}' },
            { sym: '\\rho', desc: { es: 'Densidad del material', en: 'Material density' }, unit: '\\mathrm{kg/m^3}' },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-courant',
          name: { es: 'Condición de Courant (CFL)', en: 'Courant condition (CFL)' },
          tex: '\\Delta t \\;\\le\\; f_s\\,\\frac{L_{\\min}}{c}, \\qquad f_s \\approx 0.8 - 0.9',
          tags: ['dynamics', 'explicit', 'stability'],
          caption: {
            es: 'El elemento **más pequeño de toda la malla** dicta el paso de tiempo de todo el modelo. Un solo elemento degenerado de 0.05 mm puede multiplicar por veinte el tiempo de cálculo de un modelo de un millón de elementos.',
            en: 'The **smallest element in the entire mesh** dictates the time step for the whole model. One degenerate 0.05 mm element can multiply the runtime of a million-element model by twenty.',
          },
          vars: [
            { sym: 'L_{\\min}', desc: { es: 'Longitud característica del elemento más pequeño', en: 'Characteristic length of the smallest element' }, unit: '\\mathrm{m}' },
            { sym: 'f_s', desc: { es: 'Factor de seguridad del solver', en: 'Solver safety factor' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Hagamos el número. Una chapa de acero con elementos de 2 mm: $\\Delta t \\le 0.9 \\times 0.002/5100 = 3.5\\times10^{-7}$ s. Para simular 80 ms de un choque hacen falta **unos 230 000 pasos**. Y es completamente normal: así se simulan todos los choques de automóvil del mundo.',
            en: 'Run the number. A steel panel with 2 mm elements: $\\Delta t \\le 0.9 \\times 0.002/5100 = 3.5\\times10^{-7}$ s. To simulate 80 ms of a crash you need **about 230,000 steps**. And that is entirely normal: it is how every car crash in the world is simulated.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Mira siempre qué elemento manda', en: 'Always check which element rules' },
          text: {
            es: 'Todo solver explícito imprime cuál es el elemento que controla el paso de tiempo. Es lo **primero** que hay que mirar: casi siempre es un elemento mal formado que se puede arreglar en dos minutos y que, por sí solo, está multiplicando el coste de tu análisis.',
            en: 'Every explicit solver prints which element controls the time step. It is the **first** thing to look at: it is nearly always a badly shaped element that takes two minutes to fix and that, on its own, is multiplying the cost of your analysis.',
          },
        },
        { kind: 'h', text: { es: 'Escalado de masa', en: 'Mass scaling' } },
        {
          kind: 'p',
          text: {
            es: 'Como $c = \\sqrt{E/\\rho}$, aumentar artificialmente la densidad de los elementos problemáticos reduce $c$ y relaja el paso de tiempo. Eso es el **escalado de masa**, y es una herramienta legítima y universalmente usada... siempre que no cambies la física.',
            en: 'Since $c = \\sqrt{E/\\rho}$, artificially raising the density of the problem elements reduces $c$ and relaxes the time step. That is **mass scaling**, a legitimate and universally used tool… provided you do not change the physics.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Regla práctica:** la masa añadida al modelo completo no debería superar el **1–3 %**. Todo solver reporta ese porcentaje; si no lo has mirado, no has hecho el análisis.',
              en: '**Rule of thumb:** the mass added to the whole model should stay under **1–3 %**. Every solver reports that percentage; if you have not looked at it, you have not done the analysis.',
            },
            {
              es: '**Escalado selectivo.** Mucho mejor que el global: solo se escala la masa de los elementos cuyo $\\Delta t$ está por debajo de un objetivo. Afecta a unos pocos elementos en vez de a toda la pieza.',
              en: '**Selective scaling.** Far better than global: only elements whose $\\Delta t$ falls below a target get scaled. It touches a handful of elements instead of the whole part.',
            },
            {
              es: '**Verificación de energía.** Si la energía cinética artificial supera el 5 % de la energía interna, el escalado está inventando inercia y los resultados ya no valen.',
              en: '**Energy check.** If artificial kinetic energy exceeds 5 % of the internal energy, the scaling is inventing inertia and the results no longer stand.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Nunca escales masa en un problema de inercia', en: 'Never mass-scale an inertia-driven problem' },
          text: {
            es: 'En un choque, la energía cinética del vehículo **es** el problema: $E_c = \\tfrac12 m v^2$. Añadir masa cambia la energía que hay que disipar. En un conformado cuasi-estático, en cambio, la inercia es irrelevante y el escalado agresivo es la práctica habitual.',
            en: 'In a crash, the vehicle’s kinetic energy **is** the problem: $E_k = \\tfrac12 m v^2$. Adding mass changes the energy to be dissipated. In quasi-static forming, by contrast, inertia is irrelevant and aggressive scaling is standard practice.',
          },
        },
        { kind: 'h', text: { es: 'El balance de energía', en: 'The energy balance' } },
        {
          kind: 'p',
          text: {
            es: 'Como el explícito nunca se detiene, necesitas un criterio propio para decidir si el resultado es creíble. Ese criterio es el **balance de energía**, y es tan obligatorio en explícito como el estudio de convergencia de malla lo es en estático.',
            en: 'Because explicit never halts, you need your own criterion for deciding whether a result is believable. That criterion is the **energy balance**, and it is as mandatory in explicit as a mesh convergence study is in statics.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Energía total constante.** Cinética + interna + disipada por contacto y fricción debe igualar el trabajo externo en todo instante. Una deriva superior al 5 % significa que el modelo está creando o perdiendo energía: paso de tiempo inestable, contacto mal definido o elementos degenerados.',
              en: '**Constant total energy.** Kinetic + internal + contact and friction dissipation must equal the external work at every instant. A drift above 5 % means the model is creating or losing energy: unstable time step, badly defined contact, or degenerate elements.',
            },
            {
              es: '**Energía de hourglass por debajo del 5 % de la interna.** Los elementos de integración reducida pueden deformarse en modos de energía nula; el control de hourglass los frena, pero si está haciendo mucho trabajo, tu malla está deformándose de forma no física.',
              en: '**Hourglass energy below 5 % of internal energy.** Reduced-integration elements can deform in zero-energy modes; hourglass control restrains them, but if it is doing a lot of work your mesh is deforming unphysically.',
            },
            {
              es: '**Masa añadida controlada.** Ya lo vimos: por debajo del 1–3 %, y comprobando además que la energía cinética artificial que introduce es despreciable.',
              en: '**Controlled added mass.** As seen above: below 1–3 %, and also checking that the artificial kinetic energy it introduces is negligible.',
            },
            {
              es: '**Energía de contacto no negativa.** Una energía de contacto negativa significa penetraciones iniciales que el solver ha tenido que empujar hacia afuera: revisa el ajuste de superficies antes de creer nada.',
              en: '**Non-negative contact energy.** Negative contact energy means initial penetrations the solver had to push apart: check surface fit-up before believing anything.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Cómo saber si un explícito es «cuasi-estático»', en: 'How to tell whether an explicit run is “quasi-static”' },
          text: {
            es: 'Compara la energía cinética con la interna. En un conformado que pretende ser cuasi-estático, $E_c$ debe mantenerse **por debajo del 5 %** de $E_{int}$ durante todo el proceso. Si sube de ahí, estás lanzando la chapa contra el punzón en lugar de conformarla: hay que ralentizar el evento o reducir el escalado de masa.',
            en: 'Compare kinetic against internal energy. In a forming run that claims to be quasi-static, $E_k$ must stay **below 5 %** of $E_{int}$ throughout. If it climbs above that, you are throwing the blank at the punch rather than forming it: slow the event down or cut the mass scaling.',
          },
        },

        { kind: 'h', text: { es: 'Cuál usar', en: 'Which one to use' } },
        {
          kind: 'table',
          head: [
            { es: 'Criterio', en: 'Criterion' },
            { es: 'Implícito', en: 'Implicit' },
            { es: 'Explícito', en: 'Explicit' },
          ],
          rows: [
            [
              { es: 'Duración del evento', en: 'Event duration' },
              { es: 'Segundos, minutos, horas', en: 'Seconds, minutes, hours' },
              { es: 'Milisegundos', en: 'Milliseconds' },
            ],
            [
              { es: 'Coste por paso', en: 'Cost per step' },
              { es: 'Alto: factoriza $[K_T]$ e itera', en: 'High: factorises $[K_T]$ and iterates' },
              { es: 'Mínimo: un bucle sobre elementos', en: 'Minimal: one loop over elements' },
            ],
            [
              { es: 'Número de pasos', en: 'Number of steps' },
              { es: 'Decenas a miles', en: 'Tens to thousands' },
              { es: '$10^{5}$ a $10^{7}$', en: '$10^{5}$ to $10^{7}$' },
            ],
            [
              { es: 'Memoria', en: 'Memory' },
              { es: 'Alta: guarda la matriz factorizada', en: 'High: stores the factorised matrix' },
              { es: 'Baja: solo vectores', en: 'Low: vectors only' },
            ],
            [
              { es: 'Contacto complejo', en: 'Complex contact' },
              { es: 'Difícil; es la causa número uno de no convergencia', en: 'Hard; it is the number one cause of non-convergence' },
              { es: 'Natural: se resuelve paso a paso sin iterar', en: 'Natural: resolved step by step with no iteration' },
            ],
            [
              { es: 'Modos de fallo', en: 'Failure modes' },
              { es: 'Se detiene sin converger', en: 'Stops without converging' },
              { es: 'Nunca se detiene; devuelve basura si el paso es malo', en: 'Never stops; returns garbage if the step is wrong' },
            ],
            [
              { es: 'Aplicaciones típicas', en: 'Typical applications' },
              { es: 'Estático no lineal, conformado lento, térmico, modal, sismo', en: 'Nonlinear static, slow forming, thermal, modal, seismic' },
              { es: 'Choque, impacto balístico, caída, estampado, explosión, fragmentación', en: 'Crash, ballistic impact, drop test, stamping, blast, fragmentation' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'El fallo silencioso del explícito', en: 'Explicit’s silent failure' },
          text: {
            es: 'Un implícito que no converge **te avisa**: se para y escribe un error. Un explícito nunca se para: si tu modelo está mal, te entrega una animación espectacular de algo que no ocurre. Por eso en explícito la verificación obligatoria es el **balance de energía**: energía total constante, hourglass por debajo del 5 % de la interna y masa añadida controlada.',
            en: 'An implicit run that fails to converge **tells you**: it halts and writes an error. An explicit run never halts: if your model is wrong it hands you a spectacular animation of something that does not happen. That is why the mandatory check in explicit is the **energy balance**: constant total energy, hourglass energy below 5 % of internal energy, and controlled added mass.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Un último apunte práctico: el explícito y el implícito **se combinan**. Lo habitual en conformado es estampar en explícito y después calcular la recuperación elástica (*springback*) en implícito, que es un problema cuasi-estático donde el explícito sería absurdamente caro. Casi todos los códigos comerciales permiten esa transferencia de estado.',
            en: 'One last practical note: explicit and implicit **combine**. Standard practice in forming is to stamp explicitly and then compute springback implicitly, a quasi-static problem where explicit would be absurdly expensive. Nearly every commercial code supports that state transfer.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'damping',
      minutes: 14,
      title: { es: 'Amortiguamiento', en: 'Damping' },
      summary: {
        es: 'El parámetro peor medido y más influyente de la dinámica estructural. Qué modelos hay, cómo se ajustan y de dónde sacar un valor defendible.',
        en: 'The worst-measured and most influential parameter in structural dynamics. What models exist, how to fit them, and where to get a defensible value.',
      },
      objectives: [
        { es: 'Definir la razón de amortiguamiento y el amortiguamiento crítico.', en: 'Define damping ratio and critical damping.' },
        { es: 'Ajustar los coeficientes de Rayleigh a partir de dos frecuencias.', en: 'Fit the Rayleigh coefficients from two frequencies.' },
        { es: 'Elegir entre amortiguamiento modal, de Rayleigh y estructural.', en: 'Choose between modal, Rayleigh and structural damping.' },
        { es: 'Estimar $\\zeta$ a partir de un ensayo.', en: 'Estimate $\\zeta$ from a test.' },
      ],
      keyTerms: ['damping-ratio', 'rayleigh-damping', 'resonance', 'harmonic-analysis'],
      exercises: ['ex-dyn-rayleigh-fit'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El amortiguamiento es el parámetro más incómodo de la dinámica estructural: casi nunca se puede calcular desde primeros principios, se mide con dificultad, y sin embargo **fija por completo la respuesta en resonancia**. Es también, con diferencia, el que más gente copia de otro informe sin pensar.',
            en: 'Damping is the most uncomfortable parameter in structural dynamics: it can almost never be computed from first principles, it is hard to measure, and yet it **completely sets the resonant response**. It is also, by a wide margin, the one most often copied from someone else’s report without thinking.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La razón de fondo es que la energía no se disipa por un solo mecanismo. En una estructura real se pierde por fricción en uniones atornilladas, por microdeslizamiento en soldaduras, por histéresis interna del material, por radiación acústica, por el aire que desplaza la pieza y por los apoyos. Modelar eso en detalle es imposible, así que se agrupa todo en un parámetro equivalente.',
            en: 'The underlying reason is that energy is not dissipated by one mechanism. In a real structure it is lost to friction in bolted joints, micro-slip at welds, internal material hysteresis, acoustic radiation, air displaced by the part, and the supports. Modelling that in detail is impossible, so it is all lumped into one equivalent parameter.',
          },
        },
        {
          kind: 'math',
          id: 'dyn-critical-damping',
          name: { es: 'Amortiguamiento crítico y razón de amortiguamiento', en: 'Critical damping and damping ratio' },
          tex: 'c_{cr} = 2\\sqrt{km} = 2\\,m\\,\\omega_n, \\qquad \\zeta = \\frac{c}{c_{cr}}',
          tags: ['dynamics', 'damping'],
          caption: {
            es: 'El amortiguamiento crítico es el valor justo que impide que el sistema oscile: vuelve al reposo en el menor tiempo posible sin pasarse. $\\zeta$ es la fracción de ese valor.',
            en: 'Critical damping is the exact value that stops the system oscillating: it returns to rest in the shortest possible time without overshooting. $\\zeta$ is the fraction of that value.',
          },
          vars: [
            { sym: 'c_{cr}', desc: { es: 'Coeficiente de amortiguamiento crítico', en: 'Critical damping coefficient' }, unit: '\\mathrm{N\\,s/m}' },
            { sym: '\\zeta', desc: { es: 'Razón de amortiguamiento, adimensional', en: 'Damping ratio, dimensionless' }, unit: '-' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'damping-types',
          caption: {
            es: 'Izquierda: los tres regímenes de vibración libre. Casi toda la ingeniería estructural vive en $\\zeta < 0.1$, muy a la izquierda del caso crítico. Derecha: cómo el modelo de Rayleigh reparte el amortiguamiento con la frecuencia.',
            en: 'Left: the three free-vibration regimes. Nearly all structural engineering lives at $\\zeta < 0.1$, far to the left of the critical case. Right: how the Rayleigh model distributes damping with frequency.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Sistema', en: 'System' },
            { es: '$\\zeta$ típico', en: 'Typical $\\zeta$' },
            { es: '$Q = 1/2\\zeta$', en: '$Q = 1/2\\zeta$' },
          ],
          rows: [
            [{ es: 'Pieza metálica monolítica, sin uniones', en: 'Monolithic metal part, no joints' }, { es: '0.1 – 0.5 %', en: '0.1 – 0.5 %' }, { es: '100 – 500', en: '100 – 500' }],
            [{ es: 'Estructura de acero soldada', en: 'Welded steel structure' }, { es: '0.5 – 2 %', en: '0.5 – 2 %' }, { es: '25 – 100', en: '25 – 100' }],
            [{ es: 'Estructura atornillada o remachada', en: 'Bolted or riveted structure' }, { es: '2 – 5 %', en: '2 – 5 %' }, { es: '10 – 25', en: '10 – 25' }],
            [{ es: 'Hormigón armado fisurado', en: 'Cracked reinforced concrete' }, { es: '5 – 10 %', en: '5 – 10 %' }, { es: '5 – 10', en: '5 – 10' }],
            [{ es: 'Elastómero, material viscoelástico', en: 'Elastomer, viscoelastic material' }, { es: '10 – 30 %', en: '10 – 30 %' }, { es: '1.7 – 5', en: '1.7 – 5' }],
          ],
          caption: {
            es: 'Fíjate en el rango: entre una pieza monolítica y una atornillada hay un factor veinte en la amplificación en resonancia. **El amortiguamiento lo ponen las uniones, no el material.**',
            en: 'Note the range: between a monolithic part and a bolted one there is a factor of twenty in resonant amplification. **Damping comes from the joints, not from the material.**',
          },
        },
        { kind: 'h', text: { es: 'Amortiguamiento de Rayleigh', en: 'Rayleigh damping' } },
        {
          kind: 'p',
          text: {
            es: 'La ecuación del movimiento necesita una matriz $[C]$, pero nadie sabe construir la matriz de amortiguamiento de una estructura real. El truco de Rayleigh es suponerla **combinación lineal de las dos matrices que sí conocemos**:',
            en: 'The equation of motion needs a $[C]$ matrix, but nobody knows how to build the damping matrix of a real structure. Rayleigh’s trick is to assume it is a **linear combination of the two matrices we do know**:',
          },
        },
        {
          kind: 'math',
          id: 'dyn-rayleigh',
          name: { es: 'Amortiguamiento de Rayleigh (proporcional)', en: 'Rayleigh (proportional) damping' },
          tex: '[C] = \\alpha\\,[M] + \\beta\\,[K]',
          tags: ['dynamics', 'damping', 'rayleigh'],
          caption: {
            es: 'No tiene justificación física: es una conveniencia matemática. Su virtud es que preserva la **ortogonalidad** de los modos, y por tanto permite seguir usando superposición modal.',
            en: 'It has no physical justification: it is a mathematical convenience. Its virtue is that it preserves the modes’ **orthogonality**, and therefore lets you keep using modal superposition.',
          },
          vars: [
            { sym: '\\alpha', desc: { es: 'Coeficiente proporcional a la masa; amortigua las frecuencias bajas', en: 'Mass-proportional coefficient; damps low frequencies' }, unit: '\\mathrm{s^{-1}}' },
            { sym: '\\beta', desc: { es: 'Coeficiente proporcional a la rigidez; amortigua las altas', en: 'Stiffness-proportional coefficient; damps high frequencies' }, unit: '\\mathrm{s}' },
          ],
        },
        {
          kind: 'math',
          id: 'dyn-rayleigh-zeta',
          name: { es: 'Amortiguamiento modal resultante de Rayleigh', en: 'Modal damping resulting from Rayleigh' },
          tex: '\\zeta_i = \\frac{\\alpha}{2\\,\\omega_i} + \\frac{\\beta\\,\\omega_i}{2}',
          tags: ['dynamics', 'damping', 'rayleigh'],
          caption: {
            es: 'La forma de U que ves en la figura. El término $\\alpha$ domina a baja frecuencia y el $\\beta$ a alta. **El amortiguamiento resultante no es constante**, y ésa es la limitación fundamental del modelo.',
            en: 'The U shape in the figure. The $\\alpha$ term dominates at low frequency and the $\\beta$ term at high. **The resulting damping is not constant**, and that is the model’s fundamental limitation.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Dos incógnitas, así que puedes imponer el $\\zeta$ objetivo en exactamente **dos** frecuencias. Igualando $\\zeta_1 = \\zeta_2 = \\zeta$ en $\\omega_1$ y $\\omega_2$ y resolviendo el sistema:',
            en: 'Two unknowns, so you can impose the target $\\zeta$ at exactly **two** frequencies. Setting $\\zeta_1 = \\zeta_2 = \\zeta$ at $\\omega_1$ and $\\omega_2$ and solving the pair:',
          },
        },
        {
          kind: 'math',
          id: 'dyn-rayleigh-fit',
          name: { es: 'Ajuste de los coeficientes de Rayleigh', en: 'Fitting the Rayleigh coefficients' },
          tex: '\\alpha = 2\\zeta\\,\\frac{\\omega_1\\,\\omega_2}{\\omega_1+\\omega_2}, \\qquad\\quad \\beta = \\frac{2\\zeta}{\\omega_1+\\omega_2}',
          tags: ['dynamics', 'damping', 'rayleigh'],
          caption: {
            es: 'Elige $\\omega_1$ y $\\omega_2$ como los extremos del rango de frecuencias que **realmente** participan en la respuesta. Entre ellas el amortiguamiento queda ligeramente por debajo del objetivo; fuera, se dispara.',
            en: 'Pick $\\omega_1$ and $\\omega_2$ as the ends of the frequency band that **actually** participates in the response. Between them the damping sits slightly below target; outside, it shoots up.',
          },
          vars: [
            { sym: '\\omega_1,\\ \\omega_2', desc: { es: 'Frecuencias donde se impone el amortiguamiento objetivo', en: 'Frequencies where the target damping is imposed' }, unit: '\\mathrm{rad/s}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error de usar solo $\\beta$', en: 'The mistake of using $\\beta$ alone' },
          text: {
            es: 'Es tentador poner solo amortiguamiento proporcional a la rigidez, porque se escribe en una línea. Pero $\\zeta$ crece **linealmente** con la frecuencia: si ajustas 2 % a 50 Hz, a 500 Hz tendrás un 20 % y los modos altos estarán prácticamente muertos. En un transitorio con contacto eso puede ser útil; en un armónico, falsifica el resultado.',
            en: 'It is tempting to use stiffness-proportional damping alone, because it fits on one line. But $\\zeta$ grows **linearly** with frequency: fit 2 % at 50 Hz and at 500 Hz you will have 20 %, with the high modes essentially dead. In a transient with contact that can be useful; in a harmonic run it falsifies the result.',
          },
        },
        { kind: 'h', text: { es: 'Las otras opciones', en: 'The other options' } },
        {
          kind: 'table',
          head: [
            { es: 'Modelo', en: 'Model' },
            { es: 'Qué hace', en: 'What it does' },
            { es: 'Dónde usarlo', en: 'Where to use it' },
          ],
          rows: [
            [
              { es: '**Modal** ($\\zeta_i$ por modo)', en: '**Modal** ($\\zeta_i$ per mode)' },
              { es: 'Asigna un $\\zeta$ a cada modo directamente, sin construir $[C]$', en: 'Assigns a $\\zeta$ to each mode directly, with no $[C]$ built' },
              { es: 'La mejor opción siempre que uses superposición modal. Es lo que ajusta un ensayo modal', en: 'The best option whenever you use modal superposition. It is what a modal test fits' },
            ],
            [
              { es: '**Rayleigh** ($\\alpha$, $\\beta$)', en: '**Rayleigh** ($\\alpha$, $\\beta$)' },
              { es: 'Construye $[C]$ explícitamente', en: 'Builds $[C]$ explicitly' },
              { es: 'Obligatorio en transitorios directos y en no lineal, donde no hay modos', en: 'Mandatory in direct transients and in nonlinear runs, where there are no modes' },
            ],
            [
              { es: '**Estructural / histerético** ($\\eta$)', en: '**Structural / hysteretic** ($\\eta$)' },
              { es: 'Pérdida proporcional al desplazamiento, no a la velocidad: $\\eta \\approx 2\\zeta$', en: 'Loss proportional to displacement, not velocity: $\\eta \\approx 2\\zeta$' },
              { es: 'Solo en el dominio de la frecuencia. Es el modelo físicamente correcto para metales', en: 'Frequency domain only. It is the physically correct model for metals' },
            ],
            [
              { es: '**Amortiguadores discretos**', en: '**Discrete dampers**' },
              { es: 'Elementos de amortiguamiento localizados, con su $c$ real', en: 'Localised damper elements with their real $c$' },
              { es: 'Cuando hay un amortiguador físico: silentblocks, apoyos viscoelásticos, TMD', en: 'When a physical damper exists: bushings, viscoelastic mounts, TMDs' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Rayleigh en no lineal y en explícito', en: 'Rayleigh in nonlinear and explicit analysis' },
          text: {
            es: 'En un análisis no lineal no hay modos, así que el amortiguamiento modal no existe como opción: te quedas con Rayleigh. Y ahí $[K]$ es la rigidez **tangente**, que cambia en cada paso — si la estructura plastifica, la rigidez baja y con ella el amortiguamiento proporcional a $\\beta$. En explícito, además, el término $\\beta$ **reduce el paso de tiempo estable**, a veces drásticamente. Por eso en explícito se usa casi siempre solo $\\alpha$, o amortiguamiento de volumen (*bulk viscosity*).',
            en: 'In a nonlinear analysis there are no modes, so modal damping is not on the menu: you are left with Rayleigh. And there $[K]$ is the **tangent** stiffness, which changes every step — if the structure yields, stiffness falls and so does the $\\beta$-proportional damping. In explicit, moreover, the $\\beta$ term **reduces the stable time step**, sometimes drastically. That is why explicit runs nearly always use $\\alpha$ alone, or bulk viscosity.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Un apunte que conviene interiorizar: **el amortiguamiento no cambia apreciablemente las frecuencias naturales.** La frecuencia amortiguada es $\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$, así que con $\\zeta = 5\\%$ la diferencia es del 0.13 %. Por eso un análisis modal ignora el amortiguamiento sin remordimiento alguno. Lo que el amortiguamiento cambia es la **amplitud**, y la cambia muchísimo.',
            en: 'One point worth internalising: **damping does not appreciably change the natural frequencies.** The damped frequency is $\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$, so with $\\zeta = 5\\%$ the difference is 0.13 %. That is why modal analysis ignores damping without a second thought. What damping does change is the **amplitude**, and it changes it enormously.',
          },
        },

        { kind: 'h', text: { es: 'De dónde sacar un número defendible', en: 'Where to get a defensible number' } },
        {
          kind: 'p',
          text: {
            es: 'La única fuente fiable es un ensayo sobre la estructura real o una muy parecida. Dos métodos clásicos, ambos sencillos:',
            en: 'The only reliable source is a test on the real structure or a close relative. Two classic methods, both simple:',
          },
        },
        {
          kind: 'math',
          id: 'dyn-log-decrement',
          name: { es: 'Decremento logarítmico', en: 'Logarithmic decrement' },
          tex: '\\delta = \\ln\\frac{x_n}{x_{n+1}} = \\frac{2\\pi\\zeta}{\\sqrt{1-\\zeta^{2}}} \\;\\approx\\; 2\\pi\\zeta',
          tags: ['dynamics', 'damping', 'experimental'],
          caption: {
            es: 'Se golpea la estructura, se registra la vibración libre y se mide cuánto cae la amplitud entre picos consecutivos. Para mayor precisión se usan $n$ ciclos: $\\delta = \\tfrac{1}{n}\\ln(x_0/x_n)$.',
            en: 'Hit the structure, record the free vibration and measure how much the amplitude drops between consecutive peaks. For accuracy use $n$ cycles: $\\delta = \\tfrac{1}{n}\\ln(x_0/x_n)$.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Decremento logarítmico', en: 'Logarithmic decrement' }, unit: '-' },
            { sym: 'x_n', desc: { es: 'Amplitud del pico $n$ de la vibración libre', en: 'Amplitude of peak $n$ of the free vibration' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Método del ancho de banda a media potencia', en: 'Half-power bandwidth method' },
          text: {
            es: 'Sobre una FRF medida, se localiza el pico y se buscan las dos frecuencias donde la amplitud cae a $1/\\sqrt{2}$ del máximo (−3 dB). Entonces $\\zeta \\approx (f_2-f_1)/(2 f_n)$. Es el método estándar en análisis modal experimental y solo necesita un barrido.',
            en: 'On a measured FRF, locate the peak and find the two frequencies where the amplitude drops to $1/\\sqrt{2}$ of the maximum (−3 dB). Then $\\zeta \\approx (f_2-f_1)/(2 f_n)$. It is the standard method in experimental modal analysis and needs only one sweep.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Qué hacer cuando no tienes ningún dato', en: 'What to do when you have no data at all' },
          text: {
            es: 'Lo honesto no es elegir el valor «correcto», porque no lo sabes: es hacer un **estudio de sensibilidad**. Corre con $\\zeta = 1\\%$ y con $\\zeta = 5\\%$ y presenta el rango de respuesta. Si la conclusión de diseño no cambia, el amortiguamiento no es crítico y puedes seguir. Si cambia, acabas de descubrir que necesitas un ensayo — y eso también es un resultado de ingeniería.',
            en: 'The honest move is not to pick the “right” value, because you do not know it: it is to run a **sensitivity study**. Run with $\\zeta = 1\\%$ and with $\\zeta = 5\\%$ and present the response range. If the design conclusion does not change, damping is not critical and you can move on. If it does change, you have just discovered you need a test — and that is an engineering result too.',
          },
        },
      ],
    },
  ],
}
