import type { Module } from '../types'

export const nonlinear: Module = {
  id: 'nonlinear',
  track: 'reference',
  number: 8,
  icon: 'nonlinear',
  title: { es: 'Análisis no lineal', en: 'Nonlinear analysis' },
  summary: {
    es: 'Qué ocurre cuando la rigidez deja de ser constante: grandes desplazamientos, plasticidad, hiperelasticidad y los métodos iterativos que hacen falta para resolverlo.',
    en: 'What happens when stiffness stops being constant: large displacements, plasticity, hyperelasticity, and the iterative methods needed to solve it.',
  },
  lessons: [
    // =====================================================================
    {
      id: 'sources-of-nonlinearity',
      minutes: 14,
      title: { es: 'Fuentes de no linealidad', en: 'Sources of nonlinearity' },
      summary: {
        es: 'Las tres causas por las que $[K]$ deja de ser constante, cómo reconocer cada una y por qué la superposición muere en el instante en que aparece cualquiera de ellas.',
        en: 'The three reasons $[K]$ stops being constant, how to recognise each, and why superposition dies the instant any of them appears.',
      },
      objectives: [
        { es: 'Identificar las tres fuentes de no linealidad en un problema real.', en: 'Identify the three sources of nonlinearity in a real problem.' },
        { es: 'Explicar por qué deja de valer la superposición.', en: 'Explain why superposition stops being valid.' },
        { es: 'Entender qué significa resolver por incrementos de carga.', en: 'Understand what solving in load increments means.' },
        { es: 'Decidir si un problema necesita un análisis no lineal.', en: 'Decide whether a problem needs a nonlinear analysis.' },
      ],
      keyTerms: ['geometric-nonlinearity', 'material-nonlinearity', 'contact-nonlinearity', 'tangent-stiffness'],
      exercises: ['ex-nlin-true-stress-strain'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo el análisis lineal descansa en una sola hipótesis escondida: que $[K]$ es **constante**. Que la rigidez con la que la estructura responde al último newton aplicado es la misma con la que respondió al primero. Cuando eso falla, falla todo el aparato que has construido hasta aquí.',
            en: 'All of linear analysis rests on one hidden assumption: that $[K]$ is **constant**. That the stiffness with which the structure answers the last newton applied is the same with which it answered the first. When that fails, the entire machinery you have built so far fails with it.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-residual',
          name: { es: 'Equilibrio no lineal (residuo)', en: 'Nonlinear equilibrium (residual)' },
          tex: '\\{R(\\{u\\})\\} = \\{F^{\\text{ext}}\\} - \\{F^{\\text{int}}(\\{u\\})\\} = \\{0\\}',
          tags: ['nonlinear', 'equilibrium', 'residual'],
          caption: {
            es: 'Así se escribe realmente el equilibrio. En el caso lineal $\\{F^{int}\\} = [K]\\{u\\}$ y el problema se resuelve de un golpe. En general, $\\{F^{int}\\}$ es una función **no lineal** de $\\{u\\}$ y hay que iterar.',
            en: 'This is how equilibrium is actually written. In the linear case $\\{F^{int}\\} = [K]\\{u\\}$ and the problem is solved in one shot. In general, $\\{F^{int}\\}$ is a **nonlinear** function of $\\{u\\}$ and you must iterate.',
          },
          vars: [
            { sym: '\\{R\\}', desc: { es: 'Residuo: la fuerza que falta por equilibrar', en: 'Residual: the force still out of balance' }, unit: '\\mathrm{N}' },
            { sym: '\\{F^{\\text{int}}\\}', desc: { es: 'Fuerzas internas, calculadas elemento a elemento a partir de los esfuerzos', en: 'Internal forces, computed element by element from the stresses' }, unit: '\\mathrm{N}' },
            { sym: '\\{F^{\\text{ext}}\\}', desc: { es: 'Fuerzas externas aplicadas', en: 'Applied external forces' }, unit: '\\mathrm{N}' },
          ],
        },
        { kind: 'figure', diagram: 'nonlinear-sources', caption: {
          es: 'Las tres fuentes y su firma característica en la curva fuerza–desplazamiento. Aprende a reconocer la forma: una curva que se **endurece** sugiere geometría o contacto; una que se **ablanda** sugiere material.',
          en: 'The three sources and their characteristic signature in the force–displacement curve. Learn to read the shape: a curve that **stiffens** suggests geometry or contact; one that **softens** suggests material.',
        } },
        { kind: 'h', text: { es: '1. No linealidad geométrica', en: '1. Geometric nonlinearity' } },
        {
          kind: 'p',
          text: {
            es: 'La estructura se deforma tanto que **su geometría deja de ser la que usaste para construir $[K]$**. El análisis lineal escribe el equilibrio sobre la configuración inicial, sin deformar; si la pieza se ha movido de forma apreciable, ese equilibrio ya no es el verdadero.',
            en: 'The structure deforms so much that **its geometry is no longer the one you used to build $[K]$**. Linear analysis writes equilibrium on the initial, undeformed configuration; if the part has moved appreciably, that equilibrium is no longer the true one.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Señal de alarma:** desplazamientos del orden del espesor de una pared, o giros superiores a unos 5°.',
              en: '**Warning sign:** displacements of the order of a wall thickness, or rotations beyond about 5°.',
            },
            {
              es: '**Casos típicos:** una lámina de muelle, una membrana tensada, una antena esbelta, un cable, cualquier cosa que pandee.',
              en: '**Typical cases:** a leaf spring, a tensioned membrane, a slender antenna, a cable, anything that buckles.',
            },
            {
              es: '**Qué hace el software:** la opción *large deflection*, *NLGEOM* o *grandes desplazamientos*. En algunos códigos viene activada por defecto en análisis no lineales y en otros no - compruébalo siempre.',
              en: '**What the software calls it:** the *large deflection*, *NLGEOM* or *large displacement* switch. Some codes enable it by default in nonlinear runs and some do not - always check.',
            },
          ],
        },
        { kind: 'h', text: { es: '2. No linealidad del material', en: '2. Material nonlinearity' } },
        {
          kind: 'p',
          text: {
            es: 'La relación entre esfuerzo y deformación deja de ser una recta. El módulo que relaciona un incremento de esfuerzo con un incremento de deformación - el **módulo tangente** - pasa a depender del estado en el que se encuentre el material.',
            en: 'The relation between stress and strain stops being a straight line. The modulus relating a stress increment to a strain increment - the **tangent modulus** - comes to depend on the state the material is in.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Plasticidad:** el metal supera su límite elástico y aparece deformación permanente. Es el caso más frecuente con diferencia.',
              en: '**Plasticity:** the metal passes its yield point and permanent strain appears. By far the most frequent case.',
            },
            {
              es: '**Hiperelasticidad:** gomas y elastómeros, que se deforman cientos por ciento y vuelven. Son elásticos, pero nada lineales.',
              en: '**Hyperelasticity:** rubbers and elastomers, which stretch hundreds of percent and come back. They are elastic, but not remotely linear.',
            },
            {
              es: '**Fluencia lenta (*creep*) y viscoelasticidad:** la deformación depende del tiempo bajo carga constante. Plásticos, hormigón, metales a alta temperatura.',
              en: '**Creep and viscoelasticity:** strain depends on time under constant load. Plastics, concrete, metals at high temperature.',
            },
            {
              es: '**Daño y fisuración:** la rigidez se degrada de forma irreversible. Compuestos, hormigón, materiales frágiles.',
              en: '**Damage and cracking:** stiffness degrades irreversibly. Composites, concrete, brittle materials.',
            },
          ],
        },
        { kind: 'h', text: { es: '3. No linealidad de contorno (contacto)', en: '3. Boundary (contact) nonlinearity' } },
        {
          kind: 'p',
          text: {
            es: 'Las propias condiciones de frontera cambian durante el proceso de carga. Dos superficies que estaban separadas se tocan; una junta atornillada que transmitía carga se abre; una holgura se cierra; la fricción pasa de pegada a deslizante. Es la fuente **más brusca** de las tres: la rigidez no cambia suavemente, salta.',
            en: 'The boundary conditions themselves change during loading. Two surfaces that were apart come into contact; a bolted joint carrying load opens up; a gap closes; friction switches from sticking to sliding. It is the **most abrupt** of the three: stiffness does not change smoothly, it jumps.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El contacto es la causa número uno de no convergencia', en: 'Contact is the number one cause of non-convergence' },
          text: {
            es: 'La discontinuidad en la rigidez - infinita al cerrarse, nula al abrirse - es exactamente lo que un método basado en tangentes no sabe manejar. Si tu análisis no converge, la probabilidad de que el culpable sea el contacto está por encima del 70 %. Lo tratamos en [convergencia y diagnóstico](/learn/nonlinear/convergence-troubleshooting).',
            en: 'The discontinuity in stiffness - infinite when closing, zero when opening - is exactly what a tangent-based method cannot handle. If your analysis will not converge, the odds that contact is to blame are above 70 %. We cover this in [convergence and troubleshooting](/learn/nonlinear/convergence-troubleshooting).',
          },
        },
        { kind: 'h', text: { es: 'La consecuencia que lo cambia todo', en: 'The consequence that changes everything' } },
        {
          kind: 'math',
          id: 'nlin-superposition',
          name: { es: 'Muerte de la superposición', en: 'Death of superposition' },
          tex: '\\{u\\}(\\{F_A\\} + \\{F_B\\}) \\;\\neq\\; \\{u\\}(\\{F_A\\}) + \\{u\\}(\\{F_B\\})',
          tags: ['nonlinear', 'superposition'],
          caption: {
            es: 'En análisis lineal este signo es un igual, y esa igualdad es la que sostiene los factores de carga, las combinaciones normativas, la superposición modal y los espectros de respuesta. En no lineal, **todas** esas herramientas dejan de ser válidas.',
            en: 'In linear analysis this sign is an equals, and that equality is what underpins load factors, code combinations, modal superposition and response spectra. In nonlinear analysis **all** of those tools stop being valid.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**No puedes escalar resultados.** Duplicar la carga no duplica el esfuerzo. Si has resuelto con 10 kN y ahora te interesan 12 kN, hay que volver a resolver.',
              en: '**You cannot scale results.** Doubling the load does not double the stress. If you solved for 10 kN and now want 12 kN, you must solve again.',
            },
            {
              es: '**No puedes combinar casos de carga.** Peso propio + presión no es peso propio por un lado y presión por otro. Hay que aplicarlos **juntos y en orden**.',
              en: '**You cannot combine load cases.** Self-weight + pressure is not self-weight separately plus pressure separately. They must be applied **together and in order**.',
            },
            {
              es: '**El orden importa.** Apretar los tornillos y luego presurizar da un resultado distinto que presurizar y luego apretar. La historia de carga forma parte del problema.',
              en: '**Order matters.** Tightening the bolts then pressurising gives a different answer than pressurising then tightening. Load history is part of the problem.',
            },
            {
              es: '**El resultado depende del camino.** En plasticidad, el estado final depende de cómo se llegó a él, no solo de la carga final.',
              en: '**The result is path-dependent.** In plasticity the final state depends on how you got there, not just on the final load.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Por eso se resuelve por incrementos', en: 'This is why it is solved incrementally' },
          text: {
            es: 'Si la rigidez cambia con el estado, la única forma de avanzar es dar pasos pequeños: aplicar una fracción de la carga, encontrar el equilibrio iterando, actualizar la geometría y las propiedades, y repetir. Un análisis no lineal **no es un cálculo, es una historia**.',
            en: 'If stiffness changes with state, the only way forward is to take small steps: apply a fraction of the load, iterate to equilibrium, update the geometry and the properties, and repeat. A nonlinear analysis **is not a calculation, it is a history**.',
          },
        },
        { kind: 'h', text: { es: '¿Necesito realmente un análisis no lineal?', en: 'Do I actually need a nonlinear analysis?' } },
        {
          kind: 'p',
          text: {
            es: 'Un no lineal cuesta entre diez y mil veces más que un lineal, y falla de maneras que un lineal no conoce. Antes de activarlo conviene hacerse estas cuatro preguntas, en este orden:',
            en: 'A nonlinear run costs between ten and a thousand times more than a linear one, and fails in ways a linear one never does. Before switching it on, ask these four questions, in this order:',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: '¿El esfuerzo lineal supera el límite elástico?', en: 'Does the linear stress exceed yield?' },
              text: {
                es: 'Haz primero el lineal. Si el máximo de von Mises se queda cómodamente por debajo de $\\sigma_y$ - y no está sobre una singularidad - no hay plasticidad y no hace falta material no lineal.',
                en: 'Run the linear case first. If the von Mises peak sits comfortably below $\\sigma_y$ - and is not on a singularity - there is no plasticity and no nonlinear material is needed.',
              },
            },
            {
              title: { es: '¿Los desplazamientos son grandes frente a la geometría?', en: 'Are displacements large compared with the geometry?' },
              text: {
                es: 'Compara el desplazamiento máximo con el espesor o la dimensión menor de la pieza. Si es mayor que la mitad del espesor, la geometría no lineal es obligatoria.',
                en: 'Compare the peak displacement with the thickness or the smallest dimension. If it exceeds half the thickness, geometric nonlinearity is mandatory.',
              },
              tex: '\\frac{u_{\\max}}{t} > 0.5 \\quad \\Longrightarrow \\quad \\text{NLGEOM}',
            },
            {
              title: { es: '¿Hay piezas que se tocan o se separan?', en: 'Do parts touch or separate?' },
              text: {
                es: 'Un contacto *bonded* (pegado) es lineal y no cuesta nada. Un contacto con separación o fricción es no lineal por definición, sin excepciones.',
                en: 'A bonded contact is linear and costs nothing. A contact allowing separation or friction is nonlinear by definition, no exceptions.',
              },
            },
            {
              title: { es: '¿Qué pregunta quiero responder?', en: 'What question am I answering?' },
              text: {
                es: 'Si solo quieres comparar dos diseños, un lineal puede bastar aunque la física no lo sea, porque el error es parecido en ambos. Si quieres la carga de colapso o la deformación permanente, no hay atajo.',
                en: 'If you only want to compare two designs, a linear run may suffice even when the physics is not linear, because the error is similar in both. If you want the collapse load or the permanent set, there is no shortcut.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Lineal primero, siempre', en: 'Linear first, always' },
          text: {
            es: 'Nunca empieces un modelo directamente en no lineal. Corre primero la versión lineal: converge siempre, tarda segundos, y te permite comprobar cargas, restricciones, unidades y conectividad. Si el lineal da resultados absurdos, el no lineal dará los mismos absurdos pero después de cuatro horas.',
            en: 'Never start a model straight in nonlinear mode. Run the linear version first: it always converges, takes seconds, and lets you check loads, restraints, units and connectivity. If the linear run is nonsense, the nonlinear one will be the same nonsense - four hours later.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'geometric-nonlinearity',
      minutes: 16,
      title: { es: 'No linealidad geométrica y grandes desplazamientos', en: 'Geometric nonlinearity and large displacements' },
      summary: {
        es: 'Qué cambia cuando el equilibrio hay que plantearlo sobre la pieza deformada: rigidización por esfuerzo, cargas seguidoras y la diferencia entre grandes desplazamientos y grandes deformaciones.',
        en: 'What changes when equilibrium must be written on the deformed part: stress stiffening, follower loads, and the difference between large displacement and large strain.',
      },
      objectives: [
        { es: 'Distinguir grandes desplazamientos de grandes deformaciones.', en: 'Tell large displacement apart from large strain.' },
        { es: 'Explicar la rigidización por esfuerzo y su relación con el pandeo.', en: 'Explain stress stiffening and its relation to buckling.' },
        { es: 'Reconocer cuándo una carga es seguidora.', en: 'Recognise when a load is a follower load.' },
        { es: 'Interpretar la descomposición de la rigidez tangente.', en: 'Interpret the decomposition of the tangent stiffness.' },
      ],
      keyTerms: ['geometric-nonlinearity', 'large-displacement', 'stress-stiffening', 'follower-load', 'tangent-stiffness'],
      exercises: ['ex-nlin-newton-iterations'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un ejemplo basta para ver el problema. Toma una regla de plástico, sujétala por un extremo y empuja la punta hacia abajo con el dedo. Al principio baja fácil. Conforme desciende, la regla **se va poniendo vertical** bajo tu dedo, y la misma fuerza produce cada vez menos desplazamiento. Nada ha cambiado en el material: ha cambiado la geometría.',
            en: 'One example is enough to see the problem. Take a plastic ruler, hold one end and push the tip down with your finger. At first it moves easily. As it descends, the ruler **turns increasingly vertical** under your finger, and the same force produces less and less displacement. Nothing changed in the material: the geometry changed.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La distinción que confunde a todo el mundo', en: 'The distinction that confuses everyone' },
          text: {
            es: '**Grandes desplazamientos** significa que la pieza se mueve y gira mucho, pero cada trocito de material puede seguir estirándose muy poco. **Grandes deformaciones** significa que el propio material se estira más de un 5 % y hay que redefinir qué entendemos por deformación. Una antena de 2 m que oscila 30 cm tiene grandes desplazamientos y deformaciones diminutas. Una goma estirada al doble tiene las dos cosas.',
            en: '**Large displacement** means the part moves and rotates a lot, while each little piece of material may still stretch very little. **Large strain** means the material itself stretches by more than about 5 % and the very definition of strain must change. A 2 m antenna swinging 30 cm has large displacements and tiny strains. A rubber band stretched to double has both.',
          },
        },
        { kind: 'h', text: { es: 'Por qué la deformación ingenieril deja de valer', en: 'Why engineering strain stops working' } },
        {
          kind: 'p',
          text: {
            es: 'La medida de deformación lineal, $\\varepsilon = \\partial u/\\partial x$, tiene un defecto fatal: **no es nula en una rotación de cuerpo rígido**. Gira un elemento 30° sin estirarlo ni un micrómetro y la fórmula lineal le asigna una deformación del 13 %, y con ella un esfuerzo inventado. Para rotaciones pequeñas el error es despreciable; para grandes, es catastrófico.',
            en: 'The linear strain measure, $\\varepsilon = \\partial u/\\partial x$, has a fatal flaw: **it is not zero under a rigid-body rotation**. Rotate an element 30° without stretching it by a micrometre and the linear formula assigns it 13 % strain, and with it an invented stress. For small rotations the error is negligible; for large ones it is catastrophic.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-deformation-gradient',
          name: { es: 'Gradiente de deformación', en: 'Deformation gradient' },
          tex: '[F] = [I] + \\pd{\\mathbf{u}}{\\mathbf{X}}, \\qquad J = \\det[F]',
          tags: ['nonlinear', 'geometric', 'kinematics'],
          caption: {
            es: 'El objeto fundamental de la cinemática no lineal: cómo se transforma un vector material del estado inicial al deformado. $J$ es el cambio de volumen; $J = 1$ significa material incompresible y $J \\le 0$ significa que un elemento se ha invertido - un error fatal.',
            en: 'The fundamental object of nonlinear kinematics: how a material vector maps from the initial to the deformed state. $J$ is the volume change; $J = 1$ means incompressible material and $J \\le 0$ means an element has turned inside out - a fatal error.',
          },
          vars: [
            { sym: '[F]', desc: { es: 'Gradiente de deformación', en: 'Deformation gradient' }, unit: '-' },
            { sym: '\\mathbf{X}', desc: { es: 'Coordenadas materiales (configuración inicial)', en: 'Material coordinates (initial configuration)' }, unit: '\\mathrm{m}' },
            { sym: 'J', desc: { es: 'Jacobiano: relación entre volumen deformado e inicial', en: 'Jacobian: ratio of deformed to initial volume' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'nlin-green-lagrange',
          name: { es: 'Deformación de Green–Lagrange', en: 'Green–Lagrange strain' },
          tex: '[E] = \\tfrac{1}{2}\\left([F]\\T[F] - [I]\\right) \\;=\\; \\tfrac{1}{2}\\left(\\pd{\\mathbf{u}}{\\mathbf{X}} + \\pd{\\mathbf{u}}{\\mathbf{X}}\\T + \\pd{\\mathbf{u}}{\\mathbf{X}}\\T\\pd{\\mathbf{u}}{\\mathbf{X}}\\right)',
          tags: ['nonlinear', 'geometric', 'strain'],
          caption: {
            es: 'Los dos primeros términos son la deformación lineal de siempre. **El tercero, cuadrático, es toda la no linealidad geométrica.** Es exactamente el término que el análisis lineal desprecia, y el que hace que $[E]$ se anule ante una rotación pura.',
            en: 'The first two terms are the familiar linear strain. **The third, quadratic one is the whole of geometric nonlinearity.** It is exactly the term linear analysis drops, and the one that makes $[E]$ vanish under a pure rotation.',
          },
          vars: [
            { sym: '[E]', desc: { es: 'Tensor de deformación de Green–Lagrange', en: 'Green–Lagrange strain tensor' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Qué informa tu software', en: 'What your software reports' },
          text: {
            es: 'Con grandes deformaciones activadas, la mayoría de los códigos informan **deformación logarítmica** (de Hencky) y **esfuerzo de Cauchy** (verdadero), porque son las magnitudes que se miden físicamente. Internamente puede trabajar con Green–Lagrange y el segundo tensor de Piola–Kirchhoff. Si comparas con una fórmula de libro, asegúrate de qué par estás leyendo.',
            en: 'With large strain active, most codes report **logarithmic (Hencky) strain** and **Cauchy (true) stress**, because those are the physically measurable quantities. Internally they may work with Green–Lagrange and the second Piola–Kirchhoff stress. If you compare against a textbook formula, make sure which pair you are reading.',
          },
        },
        { kind: 'h', text: { es: 'Rigidización por esfuerzo', en: 'Stress stiffening' } },
        {
          kind: 'p',
          text: {
            es: 'Aquí está el efecto geométrico con mayor impacto práctico. Una cuerda de guitarra sin tensar no tiene prácticamente rigidez transversal: puedes moverla con el dedo. Tensada, se vuelve rígida. No ha cambiado ni su material ni su sección: el esfuerzo axial **contribuye directamente a la rigidez transversal**.',
            en: 'Here is the geometric effect with the greatest practical impact. A slack guitar string has almost no transverse stiffness: you can push it aside with a finger. Tensioned, it becomes stiff. Neither its material nor its section changed: the axial stress **contributes directly to the transverse stiffness**.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-tangent-decomposition',
          name: { es: 'Descomposición de la rigidez tangente', en: 'Decomposition of the tangent stiffness' },
          tex: '[K_T] = \\underbrace{[K_0]}_{\\text{lineal}} + \\underbrace{[K_u]}_{\\text{grandes despl.}} + \\underbrace{[K_\\sigma]}_{\\text{esfuerzo}}',
          tags: ['nonlinear', 'geometric', 'stiffness'],
          caption: {
            es: '$[K_0]$ es la rigidez de siempre. $[K_u]$ recoge el cambio de geometría. $[K_\\sigma]$, la **matriz de esfuerzos iniciales**, es la rigidización por esfuerzo: positiva en tracción, **negativa en compresión**.',
            en: '$[K_0]$ is the familiar stiffness. $[K_u]$ accounts for the geometry change. $[K_\\sigma]$, the **initial-stress matrix**, is stress stiffening: positive in tension, **negative in compression**.',
          },
          vars: [
            { sym: '[K_\\sigma]', desc: { es: 'Matriz de rigidez geométrica o de esfuerzos iniciales', en: 'Geometric (initial-stress) stiffness matrix' }, unit: '\\mathrm{N/m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'De aquí sale el pandeo', en: 'This is where buckling comes from' },
          text: {
            es: 'Si $[K_\\sigma]$ es negativa y crece con la compresión, llegará un momento en que $[K_0] + [K_\\sigma]$ se anule. **La rigidez total se hace cero y la estructura pandea.** El problema de autovalores del pandeo lineal es exactamente la búsqueda del factor de carga que anula esa suma: $([K_0] + \\lambda [K_\\sigma])\\{\\psi\\} = \\{0\\}$.',
            en: 'If $[K_\\sigma]$ is negative and grows with compression, at some point $[K_0] + [K_\\sigma]$ vanishes. **Total stiffness reaches zero and the structure buckles.** The linear buckling eigenproblem is precisely the search for the load factor that nulls that sum: $([K_0] + \\lambda [K_\\sigma])\\{\\psi\\} = \\{0\\}$.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Situación', en: 'Situation' },
            { es: 'Efecto sobre la rigidez', en: 'Effect on stiffness' },
            { es: 'Qué pasa si lo ignoras', en: 'What happens if you ignore it' },
          ],
          rows: [
            [
              { es: 'Membrana o cable tensado', en: 'Tensioned membrane or cable' },
              { es: 'Fuerte aumento: sin tracción no tiene rigidez transversal', en: 'Strong increase: with no tension there is no transverse stiffness' },
              { es: 'El lineal predice desplazamientos enormes o una matriz singular', en: 'The linear run predicts huge displacements or a singular matrix' },
            ],
            [
              { es: 'Álabe de turbina girando', en: 'Rotating turbine blade' },
              { es: 'La fuerza centrífuga rigidiza: las frecuencias **suben** con las rpm', en: 'Centrifugal force stiffens: frequencies **rise** with rpm' },
              { es: 'Las frecuencias naturales salen bajas; el diagrama de Campbell es erróneo', en: 'Natural frequencies come out low; the Campbell diagram is wrong' },
            ],
            [
              { es: 'Columna comprimida', en: 'Compressed column' },
              { es: 'Disminución: la rigidez cae hacia cero al acercarse a la carga crítica', en: 'Decrease: stiffness falls towards zero near the critical load' },
              { es: 'El lineal no ve el pandeo en absoluto', en: 'The linear run does not see buckling at all' },
            ],
            [
              { es: 'Chapa delgada flexionada mucho', en: 'Thin plate in large bending' },
              { es: 'Aumento por efecto membrana al tensarse el plano medio', en: 'Increase from membrane action as the mid-plane stretches' },
              { es: 'El lineal sobreestima la flecha, a veces por un factor 3', en: 'The linear run overestimates deflection, sometimes by a factor of 3' },
            ],
          ],
        },
        { kind: 'h', text: { es: 'Cargas seguidoras', en: 'Follower loads' } },
        {
          kind: 'p',
          text: {
            es: 'Una fuerza aplicada con un cable tira siempre en la misma dirección, aunque la pieza gire. Una **presión**, en cambio, es siempre normal a la superficie: si la superficie gira, la dirección de la carga gira con ella. Eso es una carga seguidora, y cambia la física.',
            en: 'A force applied through a cable always pulls in the same direction, even if the part rotates. A **pressure**, by contrast, is always normal to the surface: if the surface rotates, the load direction rotates with it. That is a follower load, and it changes the physics.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Son seguidoras:** presión sobre una cara, presión hidrostática, empuje de un fluido, carga centrífuga.',
              en: '**Follower:** pressure on a face, hydrostatic pressure, fluid thrust, centrifugal load.',
            },
            {
              es: '**No lo son:** gravedad, una fuerza nodal con dirección fija, una carga aplicada por un cable guiado.',
              en: '**Not follower:** gravity, a nodal force with fixed direction, a load applied through a guided cable.',
            },
            {
              es: '**Consecuencia numérica:** la contribución de una carga seguidora a $[K_T]$ es **no simétrica**. Algunos solvers la simetrizan por defecto, lo que empeora la convergencia sin avisar. Si un modelo con presión y grandes giros no converge, busca esa opción.',
              en: '**Numerical consequence:** a follower load’s contribution to $[K_T]$ is **non-symmetric**. Some solvers symmetrise it by default, which quietly hurts convergence. If a model with pressure and large rotations will not converge, look for that option.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El caso en que la diferencia es total', en: 'The case where the difference is total' },
          text: {
            es: 'Un tubo delgado sometido a presión interna que pandea: si la presión se modela como seguidora, sigue empujando hacia afuera de la pared ya abollada y **acelera** el colapso. Si se modela con dirección fija, el resultado puede ser una carga crítica muy superior y completamente irreal.',
            en: 'A thin tube under internal pressure that buckles: if the pressure is modelled as a follower load it keeps pushing outward on the already-dimpled wall and **accelerates** collapse. Modelled with a fixed direction, the result can be a far higher - and completely unreal - critical load.',
          },
        },
        { kind: 'h', text: { es: 'Formulaciones: lagrangiana total y actualizada', en: 'Formulations: total and updated Lagrangian' } },
        {
          kind: 'p',
          text: {
            es: 'Hay dos maneras de llevar la cuenta de la geometría, y conviene saber que existen aunque rara vez tengas que elegir:',
            en: 'There are two ways of keeping track of the geometry, and it is worth knowing they exist even if you rarely have to choose:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Lagrangiana total.** Todo se refiere siempre a la configuración **inicial**. Elegante y estable; es la formulación natural para hiperelasticidad, donde la configuración sin deformar está bien definida y el material no tiene memoria.',
              en: '**Total Lagrangian.** Everything always refers to the **initial** configuration. Elegant and stable; it is the natural formulation for hyperelasticity, where the undeformed configuration is well defined and the material has no memory.',
            },
            {
              es: '**Lagrangiana actualizada.** La referencia se actualiza al último estado convergido. Es la habitual en plasticidad y conformado, porque el material sí tiene historia y la configuración inicial deja de tener sentido físico tras un 300 % de deformación.',
              en: '**Updated Lagrangian.** The reference is updated to the last converged state. It is the usual choice in plasticity and forming, because the material does have history and the initial configuration loses physical meaning after 300 % strain.',
            },
            {
              es: '**ALE (arbitraria lagrangiana-euleriana).** La malla se mueve de forma independiente del material. Es lo que se usa cuando la distorsión sería inadmisible: extrusión, mecanizado, interacción fluido-estructura.',
              en: '**ALE (arbitrary Lagrangian–Eulerian).** The mesh moves independently of the material. It is what you use when distortion would be unacceptable: extrusion, machining, fluid–structure interaction.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Cómo verificar que lo necesitas', en: 'How to verify you need it' } },
        {
          kind: 'p',
          text: {
            es: 'La comprobación es trivial y la hace muy poca gente: corre el mismo modelo con y sin grandes desplazamientos y compara. Si el desplazamiento máximo difiere menos de un 2 %, el lineal te sirve y acabas de ahorrarte horas. Si difiere un 20 %, acabas de descubrir que tu resultado lineal era ficción.',
            en: 'The check is trivial and almost nobody does it: run the same model with and without large displacement and compare. If the peak displacement differs by less than 2 %, the linear run is fine and you have just saved hours. If it differs by 20 %, you have just discovered your linear result was fiction.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Un detalle que ahorra muchos disgustos: con grandes desplazamientos activados, **las restricciones también se comportan de otra forma**. Un apoyo definido como «desplazamiento nulo en $X$» sigue siendo nulo en el $X$ global, no en el $X$ que gira con la pieza. En mecanismos y piezas que rotan mucho, eso introduce rigidez parásita. Usa sistemas de coordenadas locales o elementos de unión (*joints*) si lo que quieres es un apoyo que acompañe al movimiento.',
            en: 'A detail that saves a lot of grief: with large displacement active, **restraints also behave differently**. A support defined as “zero displacement in $X$” stays zero in the *global* $X$, not in the $X$ that rotates with the part. In mechanisms and strongly rotating parts that introduces parasitic stiffness. Use local coordinate systems or joint elements if what you want is a support that follows the motion.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'plasticity',
      minutes: 18,
      title: { es: 'No linealidad del material: plasticidad', en: 'Material nonlinearity: plasticity' },
      summary: {
        es: 'Qué datos necesita de verdad un modelo plástico, por qué hay que convertir a esfuerzo verdadero y en qué se diferencian el endurecimiento isótropo y el cinemático.',
        en: 'What data a plasticity model really needs, why you must convert to true stress, and how isotropic and kinematic hardening differ.',
      },
      objectives: [
        { es: 'Convertir datos ingenieriles de ensayo a verdaderos.', en: 'Convert engineering test data to true values.' },
        { es: 'Definir un modelo bilineal y uno multilineal.', en: 'Define a bilinear and a multilinear model.' },
        { es: 'Elegir entre endurecimiento isótropo y cinemático.', en: 'Choose between isotropic and kinematic hardening.' },
        { es: 'Interpretar la deformación plástica equivalente.', en: 'Interpret equivalent plastic strain.' },
      ],
      keyTerms: ['material-nonlinearity', 'true-stress', 'yield-criterion', 'isotropic-hardening', 'kinematic-hardening', 'bauschinger-effect'],
      exercises: ['ex-nlin-true-stress-strain', 'ex-nlin-bilinear-springback'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La plasticidad es la no linealidad de material que te vas a encontrar el 90 % de las veces. Tres ideas la resumen: hay un **umbral** a partir del cual el material fluye, la deformación plástica es **irreversible**, y el umbral **cambia** conforme el material se deforma.',
            en: 'Plasticity is the material nonlinearity you will meet 90 % of the time. Three ideas summarise it: there is a **threshold** beyond which the material flows, plastic strain is **irreversible**, and the threshold **changes** as the material deforms.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-strain-decomposition',
          name: { es: 'Descomposición de la deformación', en: 'Strain decomposition' },
          tex: '\\varepsilon = \\varepsilon^{e} + \\varepsilon^{p}, \\qquad \\sigma = E\\,\\varepsilon^{e}',
          tags: ['nonlinear', 'plasticity'],
          caption: {
            es: 'La hipótesis básica: solo la parte **elástica** produce esfuerzo. Al descargar desaparece $\\varepsilon^e$ y queda $\\varepsilon^p$ - la deformación permanente que puedes medir con un calibre.',
            en: 'The basic assumption: only the **elastic** part produces stress. On unloading $\\varepsilon^e$ vanishes and $\\varepsilon^p$ remains - the permanent set you can measure with a caliper.',
          },
          vars: [
            { sym: '\\varepsilon^{e}', desc: { es: 'Deformación elástica, recuperable', en: 'Elastic strain, recoverable' }, unit: '-' },
            { sym: '\\varepsilon^{p}', desc: { es: 'Deformación plástica, permanente', en: 'Plastic strain, permanent' }, unit: '-' },
          ],
        },
        { kind: 'figure', diagram: 'stress-strain-plastic', caption: {
          es: 'Izquierda: curva real, curva ingenieril, idealización bilineal y descarga. Fíjate en que la descarga es **paralela a $E$**, no al módulo tangente: ésa es la clave de toda la recuperación elástica. Derecha: endurecimiento isótropo contra cinemático en carga invertida.',
          en: 'Left: true curve, engineering curve, bilinear idealisation and unloading. Note that unloading is **parallel to $E$**, not to the tangent modulus: that is the key to all springback. Right: isotropic versus kinematic hardening under reversed loading.',
        } },
        { kind: 'h', text: { es: 'Esfuerzo verdadero contra ingenieril', en: 'True versus engineering stress' } },
        {
          kind: 'p',
          text: {
            es: 'Una máquina de ensayo mide fuerza y alargamiento, y los divide entre el **área y la longitud iniciales**. Eso es el esfuerzo y la deformación ingenieriles, y es lo que aparece en cualquier certificado de material. El problema es que, mientras se ensaya, la probeta se estrecha: el área real es cada vez menor que la inicial.',
            en: 'A test machine measures force and elongation and divides them by the **initial area and length**. That is engineering stress and strain, and it is what appears on any material certificate. The problem is that, while testing, the specimen narrows: the real area is ever smaller than the initial one.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-true-stress',
          name: { es: 'Esfuerzo verdadero', en: 'True stress' },
          tex: '\\sigma_{t} = \\sigma_{e}\\left(1 + \\varepsilon_{e}\\right)',
          tags: ['nonlinear', 'plasticity', 'material-data'],
          caption: {
            es: 'Válida hasta la estricción (la carga máxima). Después la deformación deja de ser uniforme y esta conversión no vale: hay que recurrir a correcciones tipo Bridgman o a ajuste inverso con MEF.',
            en: 'Valid up to necking (maximum load). Beyond that, strain stops being uniform and this conversion no longer holds: you need Bridgman-type corrections or inverse FE fitting.',
          },
          vars: [
            { sym: '\\sigma_{t}', desc: { es: 'Esfuerzo verdadero (Cauchy): fuerza entre área actual', en: 'True (Cauchy) stress: force over current area' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma_{e}', desc: { es: 'Esfuerzo ingenieril: fuerza entre área inicial', en: 'Engineering stress: force over initial area' }, unit: '\\mathrm{Pa}' },
            { sym: '\\varepsilon_{e}', desc: { es: 'Deformación ingenieril', en: 'Engineering strain' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'nlin-true-strain',
          name: { es: 'Deformación verdadera (logarítmica)', en: 'True (logarithmic) strain' },
          tex: '\\varepsilon_{t} = \\ln\\left(1 + \\varepsilon_{e}\\right), \\qquad \\varepsilon^{p}_{t} = \\varepsilon_{t} - \\frac{\\sigma_{t}}{E}',
          tags: ['nonlinear', 'plasticity', 'material-data'],
          caption: {
            es: 'La segunda expresión es la que se te olvida: la tabla de endurecimiento se introduce frente a la deformación **plástica**, no la total. El primer punto de la tabla debe ser siempre $(\\sigma_y,\\ 0)$.',
            en: 'The second expression is the one you forget: the hardening table is entered against **plastic** strain, not total. The first point of the table must always be $(\\sigma_y,\\ 0)$.',
          },
          vars: [
            { sym: '\\varepsilon_{t}', desc: { es: 'Deformación verdadera total', en: 'Total true strain' }, unit: '-' },
            { sym: '\\varepsilon^{p}_{t}', desc: { es: 'Deformación plástica verdadera', en: 'True plastic strain' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error de datos más caro', en: 'The most expensive data error' },
          text: {
            es: 'Introducir la curva ingenieril en un modelo plástico hace que el material salga **más blando** de lo que es, y la diferencia crece con la deformación: a un 20 % de deformación el esfuerzo verdadero es un 20 % superior al ingenieril. En un conformado eso significa predecir una fuerza de prensa un 20 % baja. Y lo peor: el resultado converge perfectamente y parece razonable.',
            en: 'Entering the engineering curve into a plasticity model makes the material come out **softer** than it is, and the gap grows with strain: at 20 % strain the true stress is 20 % above the engineering one. In a forming job that means predicting a press force 20 % too low. And worst of all: the run converges perfectly and looks reasonable.',
          },
        },
        { kind: 'h', text: { es: 'El criterio de fluencia', en: 'The yield criterion' } },
        {
          kind: 'p',
          text: {
            es: 'Un ensayo de tracción es uniaxial; una pieza real está en un estado triaxial. El criterio de fluencia es la función que traduce ese estado complejo a un único número comparable con $\\sigma_y$.',
            en: 'A tensile test is uniaxial; a real part sits in a triaxial state. The yield criterion is the function translating that complex state into a single number comparable with $\\sigma_y$.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-yield-function',
          name: { es: 'Función de fluencia de von Mises', en: 'Von Mises yield function' },
          tex: 'f = \\sigma_{vm} - \\sigma_{y}\\!\\left(\\varepsilon^{p}_{eq}\\right) \\;\\begin{cases} < 0 & \\text{elástico} \\\\ = 0 & \\text{plastificando} \\end{cases}',
          tags: ['nonlinear', 'plasticity', 'yield'],
          caption: {
            es: 'Nunca puede ser $f > 0$: el estado de esfuerzos **no puede salirse** de la superficie de fluencia. Si la carga empuja hacia afuera, el material fluye para devolverlo a la superficie. Eso es lo que hace el algoritmo de retorno radial en cada punto de integración.',
            en: 'It can never be $f > 0$: the stress state **cannot leave** the yield surface. If the load pushes outward, the material flows to bring it back. That is what the radial-return algorithm does at every integration point.',
          },
          vars: [
            { sym: '\\sigma_{vm}', desc: { es: 'Esfuerzo equivalente de von Mises', en: 'Von Mises equivalent stress' }, unit: '\\mathrm{Pa}' },
            { sym: '\\varepsilon^{p}_{eq}', desc: { es: 'Deformación plástica equivalente acumulada', en: 'Accumulated equivalent plastic strain' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Von Mises no vale para todo', en: 'Von Mises is not universal' },
          text: {
            es: 'Von Mises supone que la presión hidrostática no influye en la fluencia, lo cual es excelente para metales dúctiles y **falso** para suelos, hormigón, espumas y polímeros, donde el confinamiento sí cambia la resistencia. Para esos usa Drucker–Prager o Mohr–Coulomb. Para chapa con anisotropía de laminación, Hill48 o Barlat.',
            en: 'Von Mises assumes hydrostatic pressure does not affect yielding, which is excellent for ductile metals and **false** for soils, concrete, foams and polymers, where confinement does change strength. For those use Drucker–Prager or Mohr–Coulomb. For sheet with rolling anisotropy, Hill48 or Barlat.',
          },
        },
        { kind: 'h', text: { es: 'Modelos de endurecimiento', en: 'Hardening models' } },
        {
          kind: 'math',
          id: 'nlin-tangent-modulus',
          name: { es: 'Modelo bilineal: módulo tangente', en: 'Bilinear model: tangent modulus' },
          tex: 'E_{T} = \\frac{\\dd\\sigma}{\\dd\\varepsilon}\\bigg|_{\\sigma > \\sigma_y} \\approx \\frac{\\sigma_{u,t} - \\sigma_{y}}{\\varepsilon_{u,t} - \\varepsilon_{y}}, \\qquad E_T \\ll E',
          tags: ['nonlinear', 'plasticity', 'hardening'],
          caption: {
            es: 'La idealización más sencilla: dos rectas. $E_T$ suele valer entre $E/100$ y $E/50$ en aceros. **Nunca pongas $E_T = 0$** (plasticidad perfecta) salvo que sepas lo que haces: la rigidez tangente se vuelve singular y la convergencia se desploma.',
            en: 'The simplest idealisation: two straight lines. $E_T$ is usually between $E/100$ and $E/50$ in steels. **Never set $E_T = 0$** (perfect plasticity) unless you know why: the tangent stiffness becomes singular and convergence collapses.',
          },
          vars: [
            { sym: 'E_{T}', desc: { es: 'Módulo tangente de la rama plástica', en: 'Tangent modulus of the plastic branch' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma_{u,t}', desc: { es: 'Esfuerzo último, en valor verdadero', en: 'Ultimate stress, in true value' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Modelo', en: 'Model' },
            { es: 'Datos que exige', en: 'Data it needs' },
            { es: 'Cuándo usarlo', en: 'When to use it' },
          ],
          rows: [
            [
              { es: '**Bilineal**', en: '**Bilinear**' },
              { es: '$E$, $\\sigma_y$, $E_T$ - tres números', en: '$E$, $\\sigma_y$, $E_T$ - three numbers' },
              { es: 'Plastificación local y limitada. Primera aproximación siempre válida', en: 'Local, limited yielding. Always a valid first pass' },
            ],
            [
              { es: '**Multilineal**', en: '**Multilinear**' },
              { es: 'Tabla $\\sigma_t$ – $\\varepsilon^p_t$ de 5 a 20 puntos', en: 'A $\\sigma_t$ – $\\varepsilon^p_t$ table of 5 to 20 points' },
              { es: 'Plastificación extendida, conformado, colapso', en: 'Extended yielding, forming, collapse' },
            ],
            [
              { es: '**Potencial (Hollomon)**', en: '**Power law (Hollomon)**' },
              { es: '$\\sigma = K(\\varepsilon^p)^{n}$: dos parámetros', en: '$\\sigma = K(\\varepsilon^p)^{n}$: two parameters' },
              { es: 'Conformado de chapa, donde $n$ es el índice de endurecimiento', en: 'Sheet forming, where $n$ is the hardening exponent' },
            ],
            [
              { es: '**Johnson–Cook**', en: '**Johnson–Cook**' },
              { es: 'Cinco parámetros: deformación, velocidad y temperatura', en: 'Five parameters: strain, rate and temperature' },
              { es: 'Impacto, balística, mecanizado - donde la velocidad importa', en: 'Impact, ballistics, machining - wherever rate matters' },
            ],
          ],
        },
        { kind: 'h', text: { es: 'Isótropo contra cinemático', en: 'Isotropic versus kinematic' } },
        {
          kind: 'p',
          text: {
            es: 'Cuando el material endurece, la superficie de fluencia cambia. La pregunta es **cómo**, y hay dos respuestas con consecuencias opuestas en carga cíclica.',
            en: 'When a material hardens, the yield surface changes. The question is **how**, and there are two answers with opposite consequences under cyclic loading.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Isótropo:** la superficie **crece** manteniendo su centro. Si traccionas hasta 450 MPa y después comprimes, el material no fluye hasta $-450$ MPa. Correcto en carga monótona, optimista en inversión.',
              en: '**Isotropic:** the surface **expands** while keeping its centre. Pull to 450 MPa then compress, and the material does not yield until $-450$ MPa. Correct for monotonic loading, optimistic under reversal.',
            },
            {
              es: '**Cinemático:** la superficie **se traslada** sin cambiar de tamaño. Si traccionas hasta 450 MPa con $\\sigma_y = 350$, el material fluirá en compresión a $-250$ MPa, no a $-450$. El diámetro elástico total se conserva en $2\\sigma_y$.',
              en: '**Kinematic:** the surface **translates** without changing size. Pull to 450 MPa with $\\sigma_y = 350$ and the material will yield in compression at $-250$ MPa, not $-450$. The total elastic span stays at $2\\sigma_y$.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'El efecto Bauschinger', en: 'The Bauschinger effect' },
          text: {
            es: 'Esa reducción del límite elástico en el sentido contrario tras haber plastificado es un fenómeno **real y medible**, no un artefacto del modelo: lo producen las tensiones residuales que quedan atrapadas en la microestructura. El endurecimiento cinemático existe precisamente para reproducirlo.',
            en: 'That reduction of the yield point in the reverse direction after yielding is a **real, measurable** phenomenon, not a modelling artefact: it comes from residual stresses locked into the microstructure. Kinematic hardening exists precisely to reproduce it.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Problema', en: 'Problem' },
            { es: 'Modelo adecuado', en: 'Appropriate model' },
          ],
          rows: [
            [
              { es: 'Carga monótona hasta colapso', en: 'Monotonic loading to collapse' },
              { es: 'Isótropo. Es más simple y converge mejor', en: 'Isotropic. Simpler and converges better' },
            ],
            [
              { es: 'Conformado de chapa en una sola pasada', en: 'Single-pass sheet forming' },
              { es: 'Isótropo, con tabla multilineal o potencial', en: 'Isotropic, with a multilinear or power-law table' },
            ],
            [
              { es: 'Fatiga de bajo ciclo, carga cíclica', en: 'Low-cycle fatigue, cyclic loading' },
              { es: '**Cinemático** (o combinado Chaboche). El isótropo da vida infinita falsa', en: '**Kinematic** (or combined Chaboche). Isotropic gives a false infinite life' },
            ],
            [
              { es: 'Conformado con inversión (doblado y enderezado)', en: 'Forming with reversal (bend and re-straighten)' },
              { es: 'Cinemático. Con isótropo la recuperación elástica sale mal', en: 'Kinematic. With isotropic the springback comes out wrong' },
            ],
            [
              { es: 'Acomodación plástica (*shakedown*), ratcheting', en: 'Shakedown, ratcheting' },
              { es: 'Combinado isótropo + cinemático, ajustado con ensayos cíclicos', en: 'Combined isotropic + kinematic, fitted to cyclic tests' },
            ],
          ],
        },
        { kind: 'h', text: { es: 'Cómo leer un resultado plástico', en: 'How to read a plastic result' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Mira la deformación plástica equivalente, no el esfuerzo.** Una vez plastificado, el esfuerzo apenas crece - está limitado por la curva. Lo que crece, y lo que mide el daño, es $\\varepsilon^p_{eq}$.',
              en: '**Look at equivalent plastic strain, not stress.** Once yielded, stress barely rises - it is capped by the curve. What rises, and what measures the damage, is $\\varepsilon^p_{eq}$.',
            },
            {
              es: '**Compara $\\varepsilon^p_{eq}$ con el alargamiento de rotura.** Si tu acero tiene un 22 % de alargamiento y el modelo predice un 18 % de deformación plástica, estás al borde de la fractura aunque el esfuerzo parezca tranquilo.',
              en: '**Compare $\\varepsilon^p_{eq}$ against the elongation at break.** If your steel has 22 % elongation and the model predicts 18 % plastic strain, you are on the edge of fracture even though the stress looks calm.',
            },
            {
              es: '**Comprueba la extensión de la zona plástica.** Una plastificación local en un radio de acuerdo es casi siempre aceptable (se redistribuye). Una banda plástica que atraviesa toda la sección es un mecanismo de colapso.',
              en: '**Check the extent of the plastic zone.** Local yielding at a fillet is nearly always acceptable (it redistributes). A plastic band crossing the whole section is a collapse mechanism.',
            },
            {
              es: '**Comprueba el final de tu tabla.** Si $\\varepsilon^p_{eq}$ supera el último punto que introdujiste, el solver **extrapola** - normalmente de forma plana. Estás trabajando fuera de los datos y no te lo ha dicho nadie.',
              en: '**Check the end of your table.** If $\\varepsilon^p_{eq}$ exceeds the last point you entered, the solver **extrapolates** - usually flat. You are working outside your data and nobody told you.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'La verificación obligatoria', en: 'The mandatory check' },
          text: {
            es: 'Descarga el modelo. Añade un paso que lleve la carga a cero y mira qué queda: deformación permanente y tensiones residuales. Si al descargar el modelo vuelve exactamente a su sitio, **no has plastificado nada** - probablemente la curva de material no se aplicó, un error sorprendentemente frecuente.',
            en: 'Unload the model. Add a step taking the load back to zero and look at what remains: permanent set and residual stress. If the model returns exactly to its original shape on unloading, **nothing yielded** - most likely the material curve was never applied, a surprisingly common error.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'hyperelasticity',
      minutes: 16,
      title: { es: 'Hiperelasticidad', en: 'Hyperelasticity' },
      summary: {
        es: 'Gomas y elastómeros: energía de deformación en lugar de módulo de Young, casi incompresibilidad y por qué estos análisis necesitan elementos mixtos.',
        en: 'Rubbers and elastomers: strain energy instead of Young’s modulus, near-incompressibility, and why these analyses need mixed elements.',
      },
      objectives: [
        { es: 'Entender qué es una función de energía de deformación.', en: 'Understand what a strain-energy function is.' },
        { es: 'Elegir entre Neo-Hooke, Mooney–Rivlin y Ogden.', en: 'Choose between Neo-Hooke, Mooney–Rivlin and Ogden.' },
        { es: 'Explicar por qué la incompresibilidad exige elementos mixtos u-P.', en: 'Explain why incompressibility demands mixed u-P elements.' },
        { es: 'Saber qué ensayos hacen falta para ajustar un modelo.', en: 'Know which tests are needed to fit a model.' },
      ],
      keyTerms: ['hyperelasticity', 'material-nonlinearity', 'large-displacement'],
      exercises: ['ex-nlin-neo-hookean'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un elastómero rompe todas las hipótesis a la vez: se estira al 400 %, vuelve a su forma sin deformación permanente, su curva esfuerzo–deformación no tiene ni un tramo recto, y su módulo volumétrico es unas **mil veces** mayor que el de cortadura. Nada de eso cabe en $E$ y $\\nu$.',
            en: 'An elastomer breaks every assumption at once: it stretches 400 %, returns with no permanent set, its stress–strain curve has not a single straight stretch, and its bulk modulus is about **a thousand times** its shear modulus. None of that fits into $E$ and $\\nu$.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La hiperelasticidad resuelve el problema cambiando el punto de partida. En lugar de postular una relación entre esfuerzo y deformación, se postula una **función de energía de deformación** $W$ que depende solo del estado de estiramiento. El esfuerzo se obtiene derivándola. Así, por construcción, el material es conservativo: devuelve toda la energía que almacena.',
            en: 'Hyperelasticity solves this by changing the starting point. Instead of postulating a relation between stress and strain, you postulate a **strain-energy function** $W$ depending only on the stretch state. Stress is obtained by differentiating it. By construction, then, the material is conservative: it returns all the energy it stores.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-strain-energy',
          name: { es: 'Esfuerzo a partir de la energía de deformación', en: 'Stress from the strain-energy function' },
          tex: '[S] = 2\\,\\pd{W}{[C]}, \\qquad [C] = [F]\\T[F]',
          tags: ['nonlinear', 'hyperelastic', 'constitutive'],
          caption: {
            es: 'Toda la ley constitutiva cabe en una derivada. Elegir un modelo hiperelástico es, literalmente, elegir la forma de $W$.',
            en: 'The whole constitutive law fits in one derivative. Choosing a hyperelastic model is, literally, choosing the form of $W$.',
          },
          vars: [
            { sym: 'W', desc: { es: 'Energía de deformación por unidad de volumen inicial', en: 'Strain energy per unit initial volume' }, unit: '\\mathrm{J/m^3}' },
            { sym: '[C]', desc: { es: 'Tensor de Cauchy–Green por la derecha', en: 'Right Cauchy–Green tensor' }, unit: '-' },
            { sym: '[S]', desc: { es: 'Segundo tensor de esfuerzos de Piola–Kirchhoff', en: 'Second Piola–Kirchhoff stress tensor' }, unit: '\\mathrm{Pa}' },
          ],
        },
        { kind: 'h', text: { es: 'Los modelos que vas a usar', en: 'The models you will actually use' } },
        {
          kind: 'math',
          id: 'nlin-neo-hookean',
          name: { es: 'Modelo Neo-Hookeano', en: 'Neo-Hookean model' },
          tex: 'W = C_{10}\\left(\\bar{I}_1 - 3\\right) + \\frac{1}{d}\\left(J-1\\right)^{2}, \\qquad C_{10} = \\frac{\\mu}{2} = \\frac{E}{6}',
          tags: ['nonlinear', 'hyperelastic', 'neo-hookean'],
          caption: {
            es: 'El más simple: **un solo parámetro**, deducible del módulo de cortadura. Captura bien hasta un 30–50 % de deformación y después se queda corto, porque no reproduce el endurecimiento final de las cadenas poliméricas.',
            en: 'The simplest: **a single parameter**, derivable from the shear modulus. It works well up to 30–50 % strain and then falls short, because it does not reproduce the final stiffening of the polymer chains.',
          },
          vars: [
            { sym: 'C_{10}', desc: { es: 'Parámetro del material; la mitad del módulo de cortadura inicial', en: 'Material parameter; half the initial shear modulus' }, unit: '\\mathrm{Pa}' },
            { sym: '\\bar{I}_1', desc: { es: 'Primer invariante desviador del tensor de Cauchy–Green', en: 'First deviatoric invariant of the Cauchy–Green tensor' }, unit: '-' },
            { sym: 'd', desc: { es: 'Parámetro de incompresibilidad, $d = 2/K$', en: 'Incompressibility parameter, $d = 2/K$' }, unit: '\\mathrm{Pa^{-1}}' },
          ],
        },
        {
          kind: 'math',
          id: 'nlin-mooney-rivlin',
          name: { es: 'Modelo de Mooney–Rivlin (2 parámetros)', en: 'Mooney–Rivlin model (2 parameters)' },
          tex: 'W = C_{10}\\left(\\bar{I}_1 - 3\\right) + C_{01}\\left(\\bar{I}_2 - 3\\right) + \\frac{1}{d}\\left(J-1\\right)^{2}',
          tags: ['nonlinear', 'hyperelastic', 'mooney-rivlin'],
          caption: {
            es: 'Añade el segundo invariante y con él mucha más flexibilidad de ajuste. Es el caballo de batalla hasta un 100–150 % de deformación. Existen versiones de 3, 5 y 9 parámetros, que ajustan mejor y **extrapolan peor**.',
            en: 'Adds the second invariant and with it far more fitting flexibility. It is the workhorse up to 100–150 % strain. There are 3-, 5- and 9-parameter versions, which fit better and **extrapolate worse**.',
          },
          vars: [
            { sym: 'C_{01}', desc: { es: 'Segundo parámetro del material', en: 'Second material parameter' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'nlin-ogden',
          name: { es: 'Modelo de Ogden', en: 'Ogden model' },
          tex: 'W = \\sum_{k=1}^{N} \\frac{\\mu_k}{\\alpha_k}\\left(\\bar{\\lambda}_1^{\\alpha_k} + \\bar{\\lambda}_2^{\\alpha_k} + \\bar{\\lambda}_3^{\\alpha_k} - 3\\right) + \\sum_{k=1}^{N}\\frac{1}{d_k}\\left(J-1\\right)^{2k}',
          tags: ['nonlinear', 'hyperelastic', 'ogden'],
          caption: {
            es: 'Se escribe directamente en estiramientos principales en vez de invariantes, y los exponentes $\\alpha_k$ no tienen por qué ser enteros. Es el único que captura bien el endurecimiento final por encima del 200 %, y es el estándar para gomas muy deformadas.',
            en: 'Written directly in principal stretches rather than invariants, with exponents $\\alpha_k$ that need not be integers. It is the only one that properly captures the final stiffening above 200 %, and the standard for heavily stretched rubbers.',
          },
          vars: [
            { sym: '\\mu_k,\\ \\alpha_k', desc: { es: 'Pares de parámetros del material; $N$ suele ser 2 o 3', en: 'Pairs of material parameters; $N$ is usually 2 or 3' }, unit: '\\mathrm{Pa},\\ -' },
            { sym: '\\bar{\\lambda}_i', desc: { es: 'Estiramientos principales desviadores', en: 'Deviatoric principal stretches' }, unit: '-' },
          ],
        },
        { kind: 'figure', diagram: 'hyperelastic-curves', caption: {
          es: 'Tensión nominal uniaxial frente al estiramiento. Los tres modelos se ajustan igual de bien a deformaciones moderadas; a partir de $\\lambda \\approx 3$ solo Ogden sigue los datos. **Ésta es la curva que explica por qué un ajuste Neo-Hookeano de una junta sobrecomprimida da fuerzas demasiado bajas.**',
          en: 'Uniaxial nominal stress versus stretch. All three models fit equally well at moderate strain; beyond $\\lambda \\approx 3$ only Ogden follows the data. **This is the curve that explains why a Neo-Hookean fit of an over-compressed seal predicts forces that are too low.**',
        } },
        {
          kind: 'math',
          id: 'nlin-uniaxial-neohookean',
          name: { es: 'Tensión uniaxial de un Neo-Hookeano incompresible', en: 'Uniaxial stress of an incompressible Neo-Hookean' },
          tex: 'P = 2\\,C_{10}\\left(\\lambda - \\lambda^{-2}\\right), \\qquad \\lambda = 1 + \\varepsilon_{e}',
          tags: ['nonlinear', 'hyperelastic', 'analytical'],
          caption: {
            es: 'La comprobación a mano de cualquier modelo hiperelástico: tracciona un cubo de un elemento y verifica que el solver devuelve esto. Si no coincide, el modelo o las unidades están mal.',
            en: 'The hand check for any hyperelastic model: pull a one-element cube and verify the solver returns this. If it does not match, either the model or the units are wrong.',
          },
          vars: [
            { sym: 'P', desc: { es: 'Tensión nominal (ingenieril): fuerza entre área inicial', en: 'Nominal (engineering) stress: force over initial area' }, unit: '\\mathrm{Pa}' },
            { sym: '\\lambda', desc: { es: 'Estiramiento: longitud actual entre longitud inicial', en: 'Stretch: current length over initial length' }, unit: '-' },
          ],
        },
        { kind: 'h', text: { es: 'Casi incompresible: el problema real', en: 'Nearly incompressible: the real problem' } },
        {
          kind: 'p',
          text: {
            es: 'Una goma cambia de forma con facilidad y de **volumen** casi nada. En números: su módulo de cortadura ronda 1 MPa y su módulo volumétrico, 2 000 MPa. El coeficiente de Poisson equivalente es $0.4999$. Y ahí es donde se rompen los elementos finitos convencionales.',
            en: 'Rubber changes shape easily and changes **volume** almost not at all. In numbers: its shear modulus is around 1 MPa and its bulk modulus around 2,000 MPa. The equivalent Poisson’s ratio is $0.4999$. And that is where conventional finite elements break.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Bloqueo volumétrico', en: 'Volumetric locking' },
          text: {
            es: 'Un elemento de desplazamientos sólo puede deformarse de las formas que sus funciones de forma permiten. Si además le exiges mantener el volumen constante en cada punto de integración, **se queda sin libertad para moverse** y sale absurdamente rígido. El síntoma es inconfundible: desplazamientos ridículamente pequeños y un patrón de esfuerzos a cuadros (*checkerboarding*) en la presión.',
            en: 'A displacement element can only deform in the ways its shape functions allow. Ask it also to keep volume constant at every integration point and **it runs out of freedom to move**, coming out absurdly stiff. The symptom is unmistakable: ridiculously small displacements and a checkerboard pattern in the pressure field.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La solución es la **formulación mixta u-P**: además de los desplazamientos, se introduce la presión hidrostática como grado de libertad independiente, interpolado con un orden menor. Así el elemento no tiene que deducir la presión diferenciando un campo que no puede representarla, y la restricción de volumen se impone de forma débil en lugar de punto por punto.',
            en: 'The fix is the **mixed u-P formulation**: besides displacements, hydrostatic pressure is introduced as an independent degree of freedom, interpolated one order lower. The element then does not have to infer pressure by differentiating a field that cannot represent it, and the volume constraint is imposed weakly rather than point by point.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: '$\\nu$ efectivo', en: 'Effective $\\nu$' },
            { es: 'Formulación necesaria', en: 'Formulation needed' },
          ],
          rows: [
            [
              { es: 'Metal elástico', en: 'Elastic metal' },
              { es: '0.27 – 0.34', en: '0.27 – 0.34' },
              { es: 'Desplazamientos puros. Sin problema', en: 'Pure displacement. No problem' },
            ],
            [
              { es: 'Metal plastificando', en: 'Yielding metal' },
              { es: '$\\to 0.5$ en la zona plástica', en: '$\\to 0.5$ in the plastic zone' },
              { es: 'Integración reducida selectiva o B-barra. Lo hacen los códigos por defecto', en: 'Selective reduced integration or B-bar. Codes do this by default' },
            ],
            [
              { es: 'Elastómero confinado', en: 'Confined elastomer' },
              { es: '0.4999', en: '0.4999' },
              { es: '**Mixta u-P obligatoria**', en: '**Mixed u-P mandatory**' },
            ],
            [
              { es: 'Espuma, elastómero compresible', en: 'Foam, compressible elastomer' },
              { es: '0.3 – 0.45', en: '0.3 – 0.45' },
              { es: 'Desplazamientos puros, con modelo específico (Ogden-Hill, Blatz-Ko)', en: 'Pure displacement, with a specific model (Ogden-Hill, Blatz-Ko)' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Nunca uses tetraedros lineales con gomas', en: 'Never use linear tets with rubber' },
          text: {
            es: 'El tetraedro lineal es el peor elemento posible para incompresibilidad: su deformación es constante, así que la restricción volumétrica lo bloquea por completo. Usa **hexaedros** siempre que puedas, y si tienes que usar tetraedros, que sean cuadráticos con formulación mixta. Es una de las pocas situaciones donde el tipo de elemento decide entre un resultado y una basura.',
            en: 'The linear tetrahedron is the worst possible element for incompressibility: its strain is constant, so the volumetric constraint locks it completely. Use **hexahedra** wherever you can, and if you must use tets, make them quadratic with a mixed formulation. It is one of the few situations where element type decides between a result and rubbish.',
          },
        },
        { kind: 'h', text: { es: 'De dónde salen los parámetros', en: 'Where the parameters come from' } },
        {
          kind: 'p',
          text: {
            es: 'Los coeficientes $C_{10}$, $C_{01}$, $\\mu_k$ no están en ningún catálogo: se **ajustan** a datos de ensayo. Y aquí está la trampa que arruina la mayoría de los análisis con gomas.',
            en: 'The coefficients $C_{10}$, $C_{01}$, $\\mu_k$ are in no catalogue: they are **fitted** to test data. And here lies the trap that ruins most rubber analyses.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Tracción uniaxial.** El ensayo fácil, el que todo el mundo tiene. Por sí solo es insuficiente.',
              en: '**Uniaxial tension.** The easy test, the one everybody has. On its own it is insufficient.',
            },
            {
              es: '**Tracción biaxial** (inflado de una membrana). Imprescindible si tu pieza se estira en dos direcciones - sellos, diafragmas, neumáticos.',
              en: '**Biaxial tension** (membrane inflation). Essential if your part stretches in two directions - seals, diaphragms, tyres.',
            },
            {
              es: '**Cortadura pura** (ensayo de tira ancha). El que mejor define el comportamiento a medio camino entre los otros dos.',
              en: '**Pure shear** (planar / wide-strip test). The one that best defines the behaviour halfway between the other two.',
            },
            {
              es: '**Compresión volumétrica.** Solo si la pieza está confinada; da el parámetro $d$.',
              en: '**Volumetric compression.** Only if the part is confined; it gives the $d$ parameter.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Un ajuste con un solo ensayo es una extrapolación', en: 'A one-test fit is an extrapolation' },
          text: {
            es: 'Ajustar Mooney–Rivlin solo con datos uniaxiales produce coeficientes que reproducen perfectamente ese ensayo y predicen **mal** la compresión y la cortadura, que es exactamente el estado en el que trabaja casi cualquier junta real. Si solo tienes un ensayo, usa Neo-Hooke: con un parámetro no puedes engañarte tanto.',
            en: 'Fitting Mooney–Rivlin from uniaxial data alone produces coefficients that reproduce that test perfectly and predict compression and shear **badly** - which is exactly the state nearly every real seal works in. If you only have one test, use Neo-Hooke: with one parameter you cannot fool yourself as much.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Comprueba la estabilidad del ajuste', en: 'Check the fit for stability' },
          text: {
            es: 'Un ajuste matemáticamente bueno puede ser **físicamente inestable**: un conjunto de coeficientes que da rigidez tangente negativa en algún rango de deformación. El solver te lo dirá con un aviso de estabilidad de Drucker, o simplemente divergirá sin explicación. Todos los códigos ofrecen una comprobación de estabilidad del material: úsala antes de lanzar el modelo completo.',
            en: 'A mathematically good fit can be **physically unstable**: a coefficient set giving negative tangent stiffness over some strain range. The solver will either warn you about Drucker stability or simply diverge with no explanation. Every code offers a material stability check: run it before launching the full model.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'newton-raphson',
      minutes: 17,
      title: { es: 'Métodos de solución: Newton-Raphson y longitud de arco', en: 'Solution methods: Newton-Raphson and arc length' },
      summary: {
        es: 'Cómo encuentra el equilibrio un solver no lineal, por qué Newton-Raphson se estrella en un punto límite y qué hace el método de Riks para pasar de largo.',
        en: 'How a nonlinear solver finds equilibrium, why Newton-Raphson crashes at a limit point, and what Riks’ method does to get past it.',
      },
      objectives: [
        { es: 'Describir una iteración completa de Newton-Raphson.', en: 'Describe one full Newton-Raphson iteration.' },
        { es: 'Distinguir NR completo, modificado e iniciar con búsqueda lineal.', en: 'Tell full NR, modified NR and line search apart.' },
        { es: 'Explicar qué es un punto límite y por qué NR falla ahí.', en: 'Explain what a limit point is and why NR fails there.' },
        { es: 'Saber cuándo activar el método de longitud de arco.', en: 'Know when to switch on the arc-length method.' },
      ],
      keyTerms: ['newton-raphson-method', 'tangent-stiffness', 'arc-length-method', 'geometric-nonlinearity'],
      exercises: ['ex-nlin-newton-iterations'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Resolver $\\{R(\\{u\\})\\} = \\{0\\}$ cuando $\\{R\\}$ es no lineal es exactamente el mismo problema que buscar la raíz de una función, y la receta de Newton de 1669 sigue siendo la mejor que hay: **linealizar, resolver, corregir, repetir**.',
            en: 'Solving $\\{R(\\{u\\})\\} = \\{0\\}$ when $\\{R\\}$ is nonlinear is exactly the problem of finding a function’s root, and Newton’s 1669 recipe is still the best one available: **linearise, solve, correct, repeat**.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-tangent-stiffness',
          name: { es: 'Matriz de rigidez tangente', en: 'Tangent stiffness matrix' },
          tex: '[K_T] = \\pd{\\{F^{\\text{int}}\\}}{\\{u\\}} = -\\pd{\\{R\\}}{\\{u\\}}',
          tags: ['nonlinear', 'newton-raphson', 'stiffness'],
          caption: {
            es: 'No es «la rigidez de la estructura»: es su **pendiente local** en el estado actual. En análisis lineal coincide con $[K]$ y por eso no hay que recalcularla nunca.',
            en: 'It is not “the structure’s stiffness”: it is its **local slope** in the current state. In linear analysis it coincides with $[K]$, which is why it never needs recomputing.',
          },
          vars: [
            { sym: '[K_T]', desc: { es: 'Rigidez tangente en el estado actual', en: 'Tangent stiffness at the current state' }, unit: '\\mathrm{N/m}' },
          ],
        },
        {
          kind: 'math',
          id: 'nlin-newton-update',
          name: { es: 'Iteración de Newton-Raphson', en: 'Newton-Raphson iteration' },
          tex: '[K_T^{(i)}]\\,\\{\\Delta u\\}^{(i)} = \\{R^{(i)}\\}, \\qquad \\{u\\}^{(i+1)} = \\{u\\}^{(i)} + \\{\\Delta u\\}^{(i)}',
          tags: ['nonlinear', 'newton-raphson'],
          caption: {
            es: 'Observa la forma: es **exactamente** $[K]\\{u\\}=\\{F\\}$, resuelto una y otra vez con una rigidez que cambia y una «carga» que es el desequilibrio que queda. Todo lo que sabes de análisis lineal sigue valiendo dentro de cada iteración.',
            en: 'Note the shape: it is **exactly** $[K]\\{u\\}=\\{F\\}$, solved over and over with a changing stiffness and a “load” that is the remaining imbalance. Everything you know about linear analysis still applies inside each iteration.',
          },
          vars: [
            { sym: '\\{\\Delta u\\}', desc: { es: 'Corrección del desplazamiento en esta iteración', en: 'Displacement correction in this iteration' }, unit: '\\mathrm{m}' },
            { sym: 'i', desc: { es: 'Contador de iteraciones dentro del incremento', en: 'Iteration counter within the increment' }, unit: '-' },
          ],
        },
        { kind: 'figure', diagram: 'newton-raphson', caption: {
          es: 'Una iteración completa. La pendiente de la tangente lleva de un desplazamiento a otro; la caída vertical hasta la curva es el nuevo residuo. Fíjate en cómo se acorta: cerca de la solución, el error se **eleva al cuadrado** en cada paso.',
          en: 'One full iteration. The tangent’s slope carries you from one displacement to the next; the vertical drop to the curve is the new residual. Watch it shrink: near the solution the error is **squared** at every step.',
        } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Aplicar un incremento de carga', en: 'Apply a load increment' },
              text: {
                es: 'No se aplica toda la carga de golpe: se divide en pasos (*substeps*). Dentro de cada paso, la carga externa está fija.',
                en: 'The whole load is not applied at once: it is split into substeps. Within each step, the external load is fixed.',
              },
            },
            {
              title: { es: 'Predecir con la tangente', en: 'Predict with the tangent' },
              text: {
                es: 'Se construye $[K_T]$ con el estado actual - geometría deformada, módulo tangente del material, estado del contacto - y se resuelve el sistema para obtener una corrección.',
                en: 'Build $[K_T]$ from the current state - deformed geometry, material tangent modulus, contact status - and solve the system for a correction.',
              },
            },
            {
              title: { es: 'Actualizar y recalcular fuerzas internas', en: 'Update and recompute internal forces' },
              text: {
                es: 'Con el nuevo $\\{u\\}$, se recorre cada elemento, se calculan las deformaciones, se integran los esfuerzos con la ley constitutiva y se ensamblan las fuerzas internas reales. **Éste es el paso caro.**',
                en: 'With the new $\\{u\\}$, loop over every element, compute strains, integrate stresses through the constitutive law and assemble the real internal forces. **This is the expensive step.**',
              },
            },
            {
              title: { es: 'Medir el residuo', en: 'Measure the residual' },
              text: {
                es: 'El desequilibrio que queda, $\\{R\\} = \\{F^{ext}\\} - \\{F^{int}\\}$, es lo que decide si hemos terminado.',
                en: 'The remaining imbalance, $\\{R\\} = \\{F^{ext}\\} - \\{F^{int}\\}$, decides whether we are done.',
              },
            },
            {
              title: { es: 'Comprobar y repetir', en: 'Check and repeat' },
              text: {
                es: 'Si el residuo está por debajo de la tolerancia, el paso ha convergido y se pasa al siguiente incremento. Si no, se vuelve a construir $[K_T]$ y se repite. Si se supera el número máximo de iteraciones, el paso se **bisecta**: se reintenta con la mitad de incremento.',
                en: 'If the residual is below tolerance, the step has converged and the next increment begins. If not, rebuild $[K_T]$ and repeat. If the iteration limit is hit, the step is **bisected**: retried with half the increment.',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Variante', en: 'Variant' },
            { es: 'Qué cambia', en: 'What changes' },
            { es: 'Compromiso', en: 'Trade-off' },
          ],
          rows: [
            [
              { es: '**NR completo**', en: '**Full NR**' },
              { es: 'Reconstruye y factoriza $[K_T]$ en cada iteración', en: 'Rebuilds and factorises $[K_T]$ every iteration' },
              { es: 'Convergencia cuadrática, pocas iteraciones, cada una cara. El defecto en casi todos los códigos', en: 'Quadratic convergence, few iterations, each expensive. The default in nearly every code' },
            ],
            [
              { es: '**NR modificado**', en: '**Modified NR**' },
              { es: 'Reutiliza la misma $[K_T]$ durante varias iteraciones', en: 'Reuses the same $[K_T]$ for several iterations' },
              { es: 'Convergencia lineal, muchas más iteraciones, cada una barata. Útil en modelos enormes', en: 'Linear convergence, many more iterations, each cheap. Useful on huge models' },
            ],
            [
              { es: '**NR inicial**', en: '**Initial-stiffness NR**' },
              { es: 'Usa siempre la rigidez elástica inicial', en: 'Always uses the initial elastic stiffness' },
              { es: 'Muy robusto y muy lento. Último recurso cuando nada converge', en: 'Very robust and very slow. Last resort when nothing converges' },
            ],
            [
              { es: '**Búsqueda lineal** (*line search*)', en: '**Line search**' },
              { es: 'Escala $\\{\\Delta u\\}$ por un factor $s$ que minimiza la energía residual', en: 'Scales $\\{\\Delta u\\}$ by a factor $s$ minimising the residual energy' },
              { es: 'Evita que una tangente mala produzca una corrección disparatada. Cuesta poco y salva muchos modelos con contacto', en: 'Stops a bad tangent producing a wild correction. Cheap, and it rescues many contact models' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Cómo leer el patrón de convergencia', en: 'How to read the convergence pattern' },
          text: {
            es: 'Con NR completo el residuo debe caer **cuadráticamente**: $10^{-1}$, $10^{-3}$, $10^{-6}$, $10^{-12}$. Si ves una caída lineal - $10^{-1}$, $10^{-2}$, $10^{-3}$ - tu tangente no es la derivada exacta del residuo: puede ser contacto con fricción (tangente no simétrica simetrizada), una carga seguidora simetrizada o un modelo de material cuya tangente consistente no está implementada. Es un diagnóstico gratuito que casi nadie usa.',
            en: 'With full NR the residual should fall **quadratically**: $10^{-1}$, $10^{-3}$, $10^{-6}$, $10^{-12}$. If you see a linear fall - $10^{-1}$, $10^{-2}$, $10^{-3}$ - your tangent is not the exact derivative of the residual: it may be frictional contact (non-symmetric tangent, symmetrised), a symmetrised follower load, or a material model whose consistent tangent is not implemented. It is a free diagnostic almost nobody uses.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Hay un detalle que conviene tener presente y que conecta todo este módulo con el anterior: **la primera iteración de cada incremento es, literalmente, un análisis lineal.** Se resuelve $[K_T]\\{\\Delta u\\} = \\{\\Delta F\\}$ con la rigidez del estado actual. Si tu modelo falla en esa primera iteración, el problema no es la no linealidad: es algo que también habría fallado en un análisis lineal - típicamente una pieza sin sujetar.',
            en: 'One detail is worth holding on to, and it ties this whole module back to the previous one: **the first iteration of every increment is, literally, a linear analysis.** It solves $[K_T]\\{\\Delta u\\} = \\{\\Delta F\\}$ with the current state’s stiffness. If your model fails on that first iteration, the problem is not nonlinearity: it is something that would have failed in a linear run too - typically an unrestrained part.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Por qué importa el estado inicial del contacto', en: 'Why the initial contact state matters' },
          text: {
            es: 'En esa primera iteración, un contacto que todavía no se ha cerrado **no aporta ninguna rigidez**. Una pieza que en el modelo real está perfectamente sujeta entre dos superficies puede estar completamente libre en el instante cero. Es el origen de la mitad de los fallos «en el paso 1» que verás en tu vida.',
            en: 'In that first iteration, a contact that has not yet closed **contributes no stiffness at all**. A part that is perfectly held between two surfaces in the real assembly can be completely free at time zero. It is the source of half the “fails at step 1” errors you will ever see.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Dos criterios más que decides sin darte cuenta cada vez que lanzas un análisis: **cuántas iteraciones** permites antes de bisectar (15–25 es razonable; menos corta iteraciones que iban a converger, más desperdicia tiempo en casos perdidos) y **cuántas bisecciones** admites antes de abandonar. Ambos valores por defecto suelen ser sensatos; cambiarlos a ciegas rara vez ayuda.',
            en: 'Two more criteria you set without noticing every time you launch a run: **how many iterations** you allow before bisecting (15–25 is reasonable; fewer cuts off iterations that were about to converge, more wastes time on lost causes) and **how many bisections** you allow before giving up. Both defaults are usually sensible; changing them blindly rarely helps.',
          },
        },

        { kind: 'h', text: { es: 'Dónde se estrella Newton-Raphson', en: 'Where Newton-Raphson crashes' } },
        {
          kind: 'p',
          text: {
            es: 'Newton-Raphson, tal como lo hemos planteado, trabaja a **carga impuesta**: tú fijas $\\{F^{ext}\\}$ y él busca el $\\{u\\}$ que equilibra. Eso funciona mientras la curva carga–desplazamiento sea creciente. Deja de funcionar en cuanto deja de serlo.',
            en: 'Newton-Raphson as posed above works under **load control**: you fix $\\{F^{ext}\\}$ and it looks for the $\\{u\\}$ that balances it. That works while the load–displacement curve is increasing. It stops working the moment it is not.',
          },
        },
        { kind: 'figure', diagram: 'arc-length', caption: {
          es: 'Un arco rebajado o una cúpula poco profunda producen esta curva. En el punto límite la tangente es horizontal: $[K_T]$ es singular. A carga impuesta, no existe ninguna solución por encima de ese nivel y el solver se detiene.',
          en: 'A shallow arch or a flat dome produces this curve. At the limit point the tangent is horizontal: $[K_T]$ is singular. Under load control there is no solution above that level and the solver halts.',
        } },
        {
          kind: 'list',
          items: [
            {
              es: '**En el punto límite**, $\\det[K_T] = 0$: el sistema no tiene solución única y la iteración diverge o devuelve un pivote nulo.',
              en: '**At the limit point**, $\\det[K_T] = 0$: the system has no unique solution and the iteration diverges or returns a zero pivot.',
            },
            {
              es: '**En la rama descendente**, $[K_T]$ tiene autovalores negativos: hay estados de equilibrio reales, pero se alcanzan **reduciendo** la carga. Un método a carga impuesta no puede retroceder.',
              en: '**On the descending branch**, $[K_T]$ has negative eigenvalues: genuine equilibrium states exist, but they are reached by **reducing** the load. A load-controlled method cannot go backwards.',
            },
            {
              es: '**Reducir el paso no ayuda.** Es el error conceptual habitual: bisectar acerca cada vez más al punto límite sin pasarlo nunca. El problema no es el tamaño del paso, es el **tipo de control**.',
              en: '**Cutting the step does not help.** This is the usual conceptual mistake: bisection creeps ever closer to the limit point without ever passing it. The problem is not step size, it is the **type of control**.',
            },
          ],
        },
        { kind: 'h', text: { es: 'Longitud de arco (Riks)', en: 'Arc length (Riks)' } },
        {
          kind: 'p',
          text: {
            es: 'La idea es desarmante: **si el problema es que la carga está impuesta, deja de imponerla**. Se convierte el factor de carga $\\lambda$ en una incógnita más y se añade una ecuación extra que controla cuánto puede avanzar la solución en cada paso.',
            en: 'The idea is disarming: **if the problem is that load is prescribed, stop prescribing it**. The load factor $\\lambda$ becomes one more unknown, and an extra equation is added to control how far the solution may advance in each step.',
          },
        },
        {
          kind: 'math',
          id: 'nlin-arc-length',
          name: { es: 'Restricción de longitud de arco', en: 'Arc-length constraint' },
          tex: '\\{\\Delta u\\}\\T\\{\\Delta u\\} + \\psi^{2}\\,\\Delta\\lambda^{2}\\,\\{\\hat{F}\\}\\T\\{\\hat{F}\\} = \\Delta l^{2}',
          tags: ['nonlinear', 'arc-length', 'riks'],
          caption: {
            es: 'En lugar de fijar la carga, se fija la **distancia recorrida** sobre la trayectoria de equilibrio. El sistema pasa a tener $n+1$ incógnitas y $n+1$ ecuaciones: $\\lambda$ queda libre para subir **o bajar**.',
            en: 'Instead of fixing the load, you fix the **distance travelled** along the equilibrium path. The system now has $n+1$ unknowns and $n+1$ equations: $\\lambda$ is free to rise **or fall**.',
          },
          vars: [
            { sym: '\\Delta l', desc: { es: 'Longitud de arco del incremento', en: 'Arc length of the increment' }, unit: '-' },
            { sym: '\\lambda', desc: { es: 'Factor de carga: ahora es una incógnita', en: 'Load factor: now an unknown' }, unit: '-' },
            { sym: '\\psi', desc: { es: 'Parámetro de escalado entre carga y desplazamiento', en: 'Scaling parameter between load and displacement' }, unit: '-' },
            { sym: '\\{\\hat{F}\\}', desc: { es: 'Patrón de carga de referencia', en: 'Reference load pattern' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Qué te da y qué te cuesta', en: 'What it gives you and what it costs' },
          text: {
            es: 'Con longitud de arco obtienes **la curva completa**: la rama ascendente, el punto límite, la rama descendente inestable y la recuperación posterior. Es la única forma de calcular una carga de colapso de verdad. A cambio: ya no controlas qué carga se alcanza en cada paso, el resultado final no corresponde a ninguna carga concreta que tú hayas pedido, y la restricción cuadrática puede tener dos raíces (hay que elegir la que no retroceda sobre lo ya recorrido).',
            en: 'Arc length gives you **the whole curve**: the rising branch, the limit point, the unstable descending branch and the later recovery. It is the only way to compute a genuine collapse load. The cost: you no longer control which load is reached at each step, the final result corresponds to no particular load you asked for, and the quadratic constraint can have two roots (you must pick the one that does not backtrack).',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Usa Newton-Raphson a carga impuesta si…', en: 'Use load-controlled Newton-Raphson if…' },
            { es: 'Usa longitud de arco si…', en: 'Use arc length if…' },
          ],
          rows: [
            [
              { es: 'La respuesta es monótona creciente', en: 'The response is monotonically increasing' },
              { es: 'Esperas *snap-through* o *snap-back*', en: 'You expect snap-through or snap-back' },
            ],
            [
              { es: 'Quieres el estado a una carga de servicio concreta', en: 'You want the state at a specific service load' },
              { es: 'Quieres la carga máxima que soporta la estructura', en: 'You want the maximum load the structure carries' },
            ],
            [
              { es: 'Hay plasticidad pero con endurecimiento positivo', en: 'There is plasticity but with positive hardening' },
              { es: 'Hay ablandamiento: daño, pandeo local, material que se degrada', en: 'There is softening: damage, local buckling, degrading material' },
            ],
            [
              { es: 'Hay contacto con muchos cambios de estado', en: 'There is contact with many status changes' },
              { es: 'No hay contacto, o es muy estable', en: 'There is no contact, or it is very stable' },
            ],
          ],
          caption: {
            es: 'La última fila importa: longitud de arco y contacto se llevan mal. Los cambios bruscos de estado de contacto hacen que la trayectoria de equilibrio no sea suave, y el método se confunde al elegir la raíz. Para colapso con contacto, muchas veces es más práctico ir a **dinámica explícita**.',
            en: 'The last row matters: arc length and contact get along badly. Abrupt contact status changes make the equilibrium path non-smooth, and the method gets confused choosing the root. For collapse with contact, going to **explicit dynamics** is often more practical.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Un apunte sobre el control por desplazamiento, que es la tercera opción y la más olvidada: si impones un desplazamiento en lugar de una fuerza, también puedes recorrer una rama descendente, porque la carga pasa a ser una reacción calculada. Es mucho más simple que la longitud de arco y funciona siempre que **un único grado de libertad** controle el fenómeno - un ensayo de compresión, un punzón. Si el colapso es global y no sabes dónde se va a producir, necesitas Riks.',
            en: 'A note on displacement control, the third option and the most overlooked: if you prescribe a displacement instead of a force you can also traverse a descending branch, because the load becomes a computed reaction. It is far simpler than arc length and works whenever **a single degree of freedom** controls the phenomenon - a compression test, a punch. If collapse is global and you do not know where it will occur, you need Riks.',
          },
        },
      ],
    },

    // =====================================================================
    {
      id: 'convergence-troubleshooting',
      minutes: 16,
      title: { es: 'Convergencia y diagnóstico', en: 'Convergence and troubleshooting' },
      summary: {
        es: 'Qué significan de verdad las tolerancias, cómo leer la gráfica de residuo y un procedimiento ordenado para rescatar un análisis que no converge.',
        en: 'What the tolerances actually mean, how to read the residual plot, and an orderly procedure for rescuing an analysis that will not converge.',
      },
      objectives: [
        { es: 'Interpretar los criterios de convergencia en fuerza y desplazamiento.', en: 'Interpret the force and displacement convergence criteria.' },
        { es: 'Diagnosticar una no convergencia a partir de la gráfica de residuo.', en: 'Diagnose non-convergence from the residual plot.' },
        { es: 'Aplicar substepping, estabilización y amortiguamiento numérico con criterio.', en: 'Apply substepping, stabilisation and numerical damping with judgement.' },
        { es: 'Verificar que la ayuda numérica no ha falseado el resultado.', en: 'Verify that the numerical help has not falsified the result.' },
      ],
      keyTerms: ['newton-raphson-method', 'contact-nonlinearity', 'tangent-stiffness', 'arc-length-method'],
      exercises: ['ex-nlin-convergence-diagnosis'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Vas a pasar más tiempo peleando con la convergencia que entendiendo la física. No es un fracaso tuyo: es la naturaleza del método. Pero la mayoría de la gente lo afronta a base de prueba y error, cuando existe un procedimiento ordenado que funciona.',
            en: 'You will spend more time fighting convergence than understanding the physics. That is not your failure: it is the nature of the method. But most people attack it by trial and error, when there is an orderly procedure that works.',
          },
        },
        { kind: 'h', text: { es: 'Qué significa «ha convergido»', en: 'What “converged” actually means' } },
        {
          kind: 'math',
          id: 'nlin-force-criterion',
          name: { es: 'Criterio de convergencia en fuerza', en: 'Force convergence criterion' },
          tex: '\\left\\|\\{R\\}\\right\\| \\;\\le\\; \\varepsilon_{R}\\,\\left\\|\\{F_{\\text{ref}}\\}\\right\\|, \\qquad \\varepsilon_{R} \\approx 0.005',
          tags: ['nonlinear', 'convergence'],
          caption: {
            es: 'El criterio principal, y el único que garantiza que hay equilibrio. La tolerancia por defecto, 0.5 %, significa que aceptas un desequilibrio de 5 N en un modelo cargado con 1 kN.',
            en: 'The primary criterion, and the only one guaranteeing equilibrium. The default tolerance of 0.5 % means you accept a 5 N imbalance in a model loaded with 1 kN.',
          },
          vars: [
            { sym: '\\varepsilon_{R}', desc: { es: 'Tolerancia relativa de fuerza', en: 'Relative force tolerance' }, unit: '-' },
            { sym: '\\{F_{\\text{ref}}\\}', desc: { es: 'Fuerza de referencia: típicamente la carga aplicada en el paso', en: 'Reference force: typically the load applied in the step' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'math',
          id: 'nlin-displacement-criterion',
          name: { es: 'Criterio de convergencia en desplazamiento', en: 'Displacement convergence criterion' },
          tex: '\\left\\|\\{\\Delta u\\}^{(i)}\\right\\| \\;\\le\\; \\varepsilon_{u}\\,\\left\\|\\{u\\}\\right\\|',
          tags: ['nonlinear', 'convergence'],
          caption: {
            es: 'Criterio **secundario**. Por sí solo es peligroso: cerca de un punto límite las correcciones se hacen diminutas sin que haya equilibrio, y el criterio se cumple con un residuo enorme. Úsalo siempre junto al de fuerza, nunca en su lugar.',
            en: 'A **secondary** criterion. On its own it is dangerous: near a limit point the corrections become tiny with no equilibrium reached, and the criterion is satisfied with a huge residual. Always use it alongside the force criterion, never instead of it.',
          },
          vars: [
            { sym: '\\varepsilon_{u}', desc: { es: 'Tolerancia relativa de desplazamiento', en: 'Relative displacement tolerance' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Nunca relajes la tolerancia para que «pase»', en: 'Never relax the tolerance to make it “pass”' },
          text: {
            es: 'Subir $\\varepsilon_R$ de 0.005 a 0.05 no resuelve ningún problema: hace que el solver acepte un desequilibrio diez veces mayor y siga adelante. Y como el error se **acumula** de paso en paso, al final del análisis tendrás un modelo que no equilibra nada y una curva perfectamente suave que no significa nada. Si no converge, hay una causa física o numérica: búscala.',
            en: 'Raising $\\varepsilon_R$ from 0.005 to 0.05 solves nothing: it makes the solver accept a ten times larger imbalance and carry on. And since the error **accumulates** step after step, by the end you have a model that balances nothing and a perfectly smooth curve that means nothing. If it will not converge there is a physical or numerical cause: find it.',
          },
        },
        { kind: 'h', text: { es: 'Leer la gráfica de residuo', en: 'Reading the residual plot' } },
        {
          kind: 'p',
          text: {
            es: 'Todo solver no lineal dibuja el residuo frente al número de iteración acumulado, con la tolerancia como línea de referencia. Esa gráfica es el **electrocardiograma** de tu análisis y dice casi siempre dónde está el problema.',
            en: 'Every nonlinear solver plots the residual against cumulative iteration number, with the tolerance as a reference line. That plot is your analysis’s **ECG**, and it nearly always says where the problem is.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Lo que ves', en: 'What you see' },
            { es: 'Lo que significa', en: 'What it means' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              { es: 'Caída limpia en 3–5 iteraciones, cada vez al cuadrado', en: 'Clean drop in 3–5 iterations, squared each time' },
              { es: 'Todo correcto. La tangente es exacta', en: 'All good. The tangent is exact' },
              { es: 'Nada. Incluso puedes **aumentar** el tamaño de paso', en: 'Nothing. You could even **increase** the step size' },
            ],
            [
              { es: 'Caída lenta pero monótona, 15–25 iteraciones', en: 'Slow but monotone fall, 15–25 iterations' },
              { es: 'Tangente aproximada o paso demasiado grande', en: 'Approximate tangent or oversized step' },
              { es: 'Reducir el incremento; activar búsqueda lineal', en: 'Cut the increment; switch on line search' },
            ],
            [
              { es: 'Oscila alrededor de la tolerancia sin bajar', en: 'Oscillates around the tolerance without dropping' },
              { es: 'Contacto cambiando de estado en cada iteración (*chattering*)', en: 'Contact flipping status every iteration (chattering)' },
              { es: 'Rigidez de contacto más baja, mayor penetración admisible, estabilización', en: 'Lower contact stiffness, larger allowed penetration, stabilisation' },
            ],
            [
              { es: 'Baja, baja y de pronto salta varios órdenes', en: 'Falls, falls, then jumps several orders' },
              { es: 'Un elemento ha colapsado o se ha invertido; o un contacto ha saltado', en: 'An element has collapsed or inverted; or a contact has snapped' },
              { es: 'Mirar la deformada del último paso convergido. Problema de malla', en: 'Look at the deformed shape of the last converged step. A mesh problem' },
            ],
            [
              { es: 'Crece desde la primera iteración', en: 'Grows from the very first iteration' },
              { es: 'El modelo es inestable: movimiento de cuerpo rígido o pandeo', en: 'The model is unstable: rigid-body motion or buckling' },
              { es: 'No es un problema de solver. Revisar restricciones; o pasar a arco/dinámica', en: 'Not a solver problem. Check restraints; or move to arc length / dynamics' },
            ],
            [
              { es: 'Converge bien hasta un paso concreto y ahí se detiene', en: 'Converges fine until one specific step, then stops' },
              { es: 'Punto límite físico: has encontrado la carga de colapso', en: 'A physical limit point: you found the collapse load' },
              { es: '**Celébralo.** Es un resultado, no un fallo. Pasa a longitud de arco', en: '**Celebrate.** That is a result, not a failure. Switch to arc length' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Dos matices sobre la fuerza de referencia que conviene conocer, porque explican resultados desconcertantes. Primero: si el único «carga» del paso es un desplazamiento impuesto, no hay fuerza externa que usar como referencia, y el solver recurre a una norma interna; eso hace que la tolerancia relativa signifique algo distinto de lo que crees. Segundo: en un modelo con precarga de tornillos, la fuerza de referencia puede ser **enorme** comparada con la carga de servicio, de modo que un 0.5 % de tolerancia equivale a aceptar un desequilibrio mayor que la propia carga que estás estudiando.',
            en: 'Two subtleties about the reference force are worth knowing, because they explain baffling results. First: if the only “load” in the step is a prescribed displacement there is no external force to use as reference, and the solver falls back on an internal norm; that makes the relative tolerance mean something other than what you think. Second: in a model with bolt preload the reference force can be **enormous** compared with the service load, so a 0.5 % tolerance amounts to accepting an imbalance larger than the load you are actually studying.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La pregunta que hay que hacerse primero', en: 'The question to ask first' },
          text: {
            es: '**¿Mi modelo no converge, o mi estructura no aguanta?** Son cosas distintas con remedios opuestos. Si la carga que pediste supera la capacidad real de la pieza, ningún ajuste de solver te salvará, y forzar la convergencia solo produciría un resultado falso. Mira la deformada del último paso convergido: casi siempre lo dice a gritos.',
            en: '**Is my model failing to converge, or is my structure failing?** They are different things with opposite remedies. If the load you asked for exceeds the part’s real capacity, no solver tweak will save you, and forcing convergence would only manufacture a false result. Look at the deformed shape of the last converged step: it usually shouts the answer.',
          },
        },
        { kind: 'h', text: { es: 'El procedimiento', en: 'The procedure' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: '1. Mira el último paso convergido', en: '1. Look at the last converged step' },
              text: {
                es: 'Antes de tocar una sola opción. ¿La deformada tiene sentido? ¿Hay una pieza volando? ¿Un elemento invertido? ¿La zona plástica atraviesa la sección? El 60 % de las no convergencias se diagnostican aquí, en treinta segundos, sin cambiar nada.',
                en: 'Before touching a single option. Does the deformed shape make sense? Is a part flying off? Is an element inverted? Does the plastic zone cross the section? 60 % of non-convergences are diagnosed here, in thirty seconds, with no changes at all.',
              },
            },
            {
              title: { es: '2. Comprueba que el modelo está sujeto', en: '2. Check the model is held down' },
              text: {
                es: 'Haz un modal libre-libre: si salen más de seis modos de cuerpo rígido, hay piezas sueltas. En no lineal, una pieza que solo está retenida por contacto **está suelta en la primera iteración**, antes de que el contacto se cierre. Ése es el clásico fallo «en el paso 1».',
                en: 'Run a free-free modal: more than six rigid-body modes means loose parts. In nonlinear analysis, a part held only by contact **is loose in the first iteration**, before contact closes. That is the classic “fails at step 1”.',
              },
            },
            {
              title: { es: '3. Reduce el incremento de carga', en: '3. Cut the load increment' },
              text: {
                es: 'El remedio más efectivo y el más barato de probar. Activa el paso automático con un mínimo razonable: si está divergiendo, el solver bisecta solo. Pero ojo - si el modelo bisecta hasta el mínimo y sigue sin converger, **el problema no es el tamaño del paso** y seguir reduciendo es tirar horas.',
                en: 'The most effective remedy and the cheapest to try. Turn on automatic stepping with a sensible minimum: if it is diverging, the solver bisects by itself. But beware - if the model bisects to the minimum and still fails, **step size is not the problem** and continuing to cut is wasted hours.',
              },
            },
            {
              title: { es: '4. Divide el análisis en pasos de carga', en: '4. Split the analysis into load steps' },
              text: {
                es: 'Aplica las cargas por separado y en orden físico: primero el apriete de tornillos, luego la gravedad, luego la presión. Además de ser más realista, cada paso parte de un estado ya equilibrado y converge mucho mejor que si lo aplicas todo a la vez.',
                en: 'Apply loads separately and in physical order: bolt preload first, then gravity, then pressure. Besides being more realistic, each step starts from an already balanced state and converges far better than applying everything at once.',
              },
            },
            {
              title: { es: '5. Ataca el contacto', en: '5. Attack the contact' },
              text: {
                es: 'Si hay contacto, es el sospechoso principal. Por orden: cierra las holguras iniciales (*adjust to touch*), reduce la rigidez normal, cambia de penalización pura a Lagrange aumentado, aumenta la detección a puntos nodales, y si hay fricción, prueba primero sin ella para aislar el problema.',
                en: 'If there is contact, it is the prime suspect. In order: close initial gaps (*adjust to touch*), lower the normal stiffness, switch from pure penalty to augmented Lagrange, change detection to nodal points, and if there is friction, try frictionless first to isolate the problem.',
              },
            },
            {
              title: { es: '6. Añade estabilización, con medida', en: '6. Add stabilisation, measured' },
              text: {
                es: 'La estabilización añade un amortiguamiento artificial proporcional a la velocidad de deformación que frena los movimientos locales inestables. Es legítima, pero **disipa energía**: si la energía de estabilización supera el 1–2 % de la energía interna, estás sosteniendo artificialmente una estructura que en realidad colapsa.',
                en: 'Stabilisation adds artificial damping proportional to the deformation rate, braking unstable local motions. It is legitimate, but it **dissipates energy**: if the stabilisation energy exceeds 1–2 % of the internal energy, you are artificially propping up a structure that really collapses.',
              },
              tex: 'E_{\\text{estab}} / E_{\\text{int}} < 0.02',
            },
            {
              title: { es: '7. Cambia de método o de física', en: '7. Change method or physics' },
              text: {
                es: 'Si el fallo es un punto límite, pasa a longitud de arco. Si es un colapso con contacto masivo, pasa a **dinámica explícita** - que nunca «no converge» - aunque el problema sea cuasi-estático. No es rendirse: es elegir la herramienta adecuada.',
                en: 'If the failure is a limit point, move to arc length. If it is collapse with heavy contact, move to **explicit dynamics** - which never “fails to converge” - even if the problem is quasi-static. That is not giving up: it is picking the right tool.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'Substepping: cuántos pasos de carga', en: 'Substepping: how many load steps' } },
        {
          kind: 'p',
          text: {
            es: 'El tamaño del incremento es la palanca con la que más vas a jugar, y conviene entender el compromiso. Pasos grandes significan pocos incrementos pero muchas iteraciones por incremento, con riesgo de divergir. Pasos pequeños convergen en dos o tres iteraciones cada uno, pero hacen falta cientos. **El óptimo no está en ninguno de los extremos**: suele estar donde cada incremento converge en 4–8 iteraciones.',
            en: 'Increment size is the lever you will pull most often, and the trade-off is worth understanding. Large steps mean few increments but many iterations each, with a risk of divergence. Small steps converge in two or three iterations apiece, but you need hundreds. **The optimum is at neither extreme**: it usually sits where each increment converges in 4–8 iterations.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Activa siempre el paso automático.** Fija un incremento inicial razonable (1/20 de la carga), un máximo (1/10) y un mínimo (1/1000). El solver crece cuando converge fácil y bisecta cuando se atasca, sin que tengas que adivinar.',
              en: '**Always enable automatic stepping.** Set a sensible initial increment (1/20 of the load), a maximum (1/10) and a minimum (1/1000). The solver grows when convergence is easy and bisects when it stalls, with no guesswork from you.',
            },
            {
              es: '**El mínimo importa más de lo que parece.** Si lo pones demasiado bajo, el solver puede pasar horas bisectando hacia un punto límite que nunca va a cruzar. Un mínimo de 1/1000 es un buen corte: si llega ahí, el problema es otro.',
              en: '**The minimum matters more than it looks.** Set it too low and the solver can spend hours bisecting towards a limit point it will never cross. A 1/1000 minimum is a good cut-off: if it gets there, the problem is something else.',
            },
            {
              es: '**En plasticidad, el paso tiene efecto físico.** El algoritmo de retorno radial integra la ley constitutiva a lo largo del incremento; con pasos grandes, esa integración acumula error incluso si converge. Verifícalo repitiendo con la mitad de incremento y comparando la deformación plástica final.',
              en: '**In plasticity the step has a physical effect.** The radial-return algorithm integrates the constitutive law over the increment; with large steps that integration accumulates error even when it converges. Verify by rerunning at half the increment and comparing the final plastic strain.',
            },
            {
              es: '**En contacto, el paso controla cuánto puede penetrar un nodo en una sola iteración.** Si un nodo recorre más que el tamaño de un elemento de la superficie contraria, la detección puede saltárselo entero.',
              en: '**In contact the step controls how far a node can travel in one iteration.** If a node moves further than one element of the opposing surface, detection can miss it entirely.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Guarda puntos de reinicio', en: 'Save restart points' },
          text: {
            es: 'Un no lineal grande puede tardar horas y fallar al 85 %. Activa los ficheros de reinicio (*restart*) desde el principio: podrás retomar desde el último paso convergido cambiando la estrategia, en lugar de volver a empezar. Cuesta espacio en disco y ahorra noches enteras.',
            en: 'A large nonlinear run can take hours and fail at 85 %. Turn on restart files from the start: you can then resume from the last converged step with a different strategy instead of starting over. It costs disk space and saves whole nights.',
          },
        },

        { kind: 'h', text: { es: 'Errores de modelado que parecen fallos de convergencia', en: 'Modelling errors that masquerade as convergence failures' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Una pieza sin sujetar hasta que el contacto cierra.** Añade un resorte débil a tierra, o un pequeño desplazamiento impuesto inicial que la ponga en contacto antes de cargar.',
              en: '**A part unheld until contact closes.** Add a weak spring to ground, or a small initial prescribed displacement that brings it into contact before loading.',
            },
            {
              es: '**Plasticidad perfecta ($E_T = 0$).** La rigidez tangente se anula en la zona plástica. Pon siempre un endurecimiento mínimo, aunque sea $E/1000$.',
              en: '**Perfect plasticity ($E_T = 0$).** The tangent stiffness vanishes in the plastic zone. Always include a minimum hardening, even $E/1000$.',
            },
            {
              es: '**Tabla de material que se acaba.** Si la deformación plástica supera el último punto, el solver extrapola plano y te encuentras con plasticidad perfecta sin saberlo. Extiende la tabla hasta una deformación mucho mayor de la que esperas.',
              en: '**A material table that runs out.** If plastic strain passes the last point, the solver extrapolates flat and you have perfect plasticity without knowing it. Extend the table well beyond the strain you expect.',
            },
            {
              es: '**Elementos muy distorsionados en la zona que se deforma.** En grandes deformaciones, un elemento que empieza aceptable puede acabar invertido. Si es inevitable, considera remallado adaptativo o una formulación ALE.',
              en: '**Badly distorted elements in the deforming region.** Under large strain an element that starts acceptable can end up inverted. If unavoidable, consider adaptive remeshing or an ALE formulation.',
            },
            {
              es: '**Rigideces que difieren en muchos órdenes.** Una goma de 2 MPa unida a un acero de 200 000 MPa da un sistema mal condicionado. No es «culpa del solver»: es el modelo.',
              en: '**Stiffnesses differing by many orders.** A 2 MPa rubber bonded to a 200,000 MPa steel gives a badly conditioned system. It is not “the solver’s fault”: it is the model.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'La verificación final, que casi nadie hace', en: 'The final check, which almost nobody runs' },
          text: {
            es: 'Cuando por fin converge, **comprueba que la ayuda numérica no ha cambiado la respuesta**. Mira el balance de energía: energía de estabilización por debajo del 2 % de la interna, sin picos de energía artificial. Y si usaste estabilización, repite con la mitad: si el resultado cambia de forma apreciable, no es un resultado, es la estabilización.',
            en: 'When it finally converges, **check that the numerical help has not changed the answer**. Look at the energy balance: stabilisation energy below 2 % of internal energy, no artificial energy spikes. And if you used stabilisation, rerun with half of it: if the result changes appreciably, it is not a result - it is the stabilisation.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un análisis no lineal que converge no está verificado. Siguen haciendo falta las mismas comprobaciones de siempre - equilibrio de reacciones, convergencia de malla, comparación con un cálculo a mano - **más** las propias del no lineal: balance de energía, extensión de la zona plástica dentro de los datos del material, y un estudio de sensibilidad al tamaño de incremento.',
            en: 'A nonlinear analysis that converges is not a verified analysis. You still need the same checks as always - reaction equilibrium, mesh convergence, comparison with a hand calculation - **plus** the nonlinear-specific ones: energy balance, plastic zone staying inside the material data, and a sensitivity study on increment size.',
          },
        },
      ],
    },
  ],
}
