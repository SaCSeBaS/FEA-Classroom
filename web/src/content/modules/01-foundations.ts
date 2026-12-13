import type { Module } from '../types'

export const foundations: Module = {
  id: 'foundations',
  track: 'reference',
  number: 1,
  icon: 'foundations',
  title: { es: 'Fundamentos', en: 'Foundations' },
  summary: {
    es: 'Qué es simular, qué resuelve realmente el método de elementos finitos y cómo encaja en el trabajo de un ingeniero de diseño.',
    en: 'What simulation is, what the finite element method actually solves, and where it fits in a design engineer’s work.',
  },
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'what-is-simulation',
      minutes: 12,
      title: {
        es: '¿Qué es la simulación por computadora?',
        en: 'What is computer simulation?',
      },
      summary: {
        es: 'Simular es resolver las ecuaciones de la física sobre una geometría concreta. Vemos por qué casi nunca se puede hacer a mano y qué significa eso para ti.',
        en: 'Simulating means solving the equations of physics on a specific geometry. We look at why that can almost never be done by hand, and what that means for you.',
      },
      objectives: [
        {
          es: 'Distinguir entre una solución analítica y una solución numérica.',
          en: 'Tell an analytical solution apart from a numerical one.',
        },
        {
          es: 'Explicar por qué la geometría real exige métodos numéricos.',
          en: 'Explain why real geometry demands numerical methods.',
        },
        {
          es: 'Ubicar el MEF entre las grandes familias de métodos numéricos.',
          en: 'Place FEM among the main families of numerical methods.',
        },
        {
          es: 'Reconocer qué puede y qué no puede darte una simulación.',
          en: 'Recognise what a simulation can and cannot give you.',
        },
      ],
      keyTerms: ['simulation', 'analytical-solution', 'numerical-method', 'boundary-value-problem'],
      exercises: ['ex-bar-elongation', 'ex-why-numerical'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Toda la mecánica de sólidos se reduce a una pregunta: **dado un cuerpo, un material, unas cargas y unos apoyos, ¿cómo se deforma y qué esfuerzos aparecen dentro?** La física que responde esa pregunta se conoce desde el siglo XIX. El problema nunca ha sido la física: ha sido la geometría.',
            en: 'All of solid mechanics reduces to one question: **given a body, a material, some loads and some supports, how does it deform and what stresses appear inside?** The physics that answers this has been known since the nineteenth century. The physics was never the problem - the geometry was.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Simular por computadora significa resolver numéricamente esas ecuaciones sobre *tu* geometría, con *tus* cargas, en lugar de sobre una viga idealizada de libro de texto.',
            en: 'Computer simulation means solving those equations numerically on *your* geometry, with *your* loads, instead of on an idealised textbook beam.',
          },
        },

        { kind: 'h', text: { es: 'El problema de valores en la frontera', en: 'The boundary value problem' } },
        {
          kind: 'p',
          text: {
            es: 'El equilibrio de un sólido deformable se escribe como una ecuación diferencial en derivadas parciales. En cada punto interior del cuerpo, las fuerzas deben equilibrarse:',
            en: 'Equilibrium of a deformable solid is written as a partial differential equation. At every interior point of the body, forces must balance:',
          },
        },
        {
          kind: 'math',
          id: 'fund-equilibrium-pde',
          name: { es: 'Ecuación de equilibrio (forma fuerte)', en: 'Equilibrium equation (strong form)' },
          tex: '\\nabla \\cdot \\boldsymbol{\\sigma} + \\mathbf{b} = \\mathbf{0} \\quad \\text{en } \\Omega',
          tags: ['equilibrium', 'elasticity', 'pde'],
          caption: {
            es: 'La divergencia del tensor de esfuerzos más las fuerzas de cuerpo es nula en todo punto del dominio $\\Omega$.',
            en: 'The divergence of the stress tensor plus the body forces vanishes at every point of the domain $\\Omega$.',
          },
          vars: [
            {
              sym: '\\boldsymbol{\\sigma}',
              desc: { es: 'Tensor de esfuerzos de Cauchy', en: 'Cauchy stress tensor' },
              unit: '\\mathrm{Pa}',
            },
            {
              sym: '\\mathbf{b}',
              desc: {
                es: 'Fuerza de cuerpo por unidad de volumen (peso propio, inercia)',
                en: 'Body force per unit volume (self-weight, inertia)',
              },
              unit: '\\mathrm{N/m^3}',
            },
            {
              sym: '\\Omega',
              desc: { es: 'Dominio: el volumen que ocupa el cuerpo', en: 'Domain: the volume the body occupies' },
              unit: '-',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Esa ecuación por sí sola tiene infinitas soluciones. Lo que selecciona *la* solución son las **condiciones de frontera**: dónde está sujeto el cuerpo y dónde está cargado.',
            en: 'That equation alone has infinitely many solutions. What selects *the* solution is the **boundary conditions**: where the body is held and where it is loaded.',
          },
        },
        {
          kind: 'math',
          id: 'fund-boundary-conditions',
          name: { es: 'Condiciones de frontera', en: 'Boundary conditions' },
          tex: '\\mathbf{u} = \\bar{\\mathbf{u}} \\ \\text{ en } \\Gamma_u \\qquad\\qquad \\boldsymbol{\\sigma}\\cdot\\mathbf{n} = \\bar{\\mathbf{t}} \\ \\text{ en } \\Gamma_t',
          tags: ['boundary-conditions', 'elasticity'],
          caption: {
            es: 'Izquierda: condición **esencial** (desplazamiento impuesto, un apoyo). Derecha: condición **natural** (tracción impuesta, una carga).',
            en: 'Left: an **essential** condition (prescribed displacement - a support). Right: a **natural** condition (prescribed traction - a load).',
          },
          vars: [
            { sym: '\\mathbf{u}', desc: { es: 'Campo de desplazamientos', en: 'Displacement field' }, unit: '\\mathrm{m}' },
            {
              sym: '\\Gamma_u,\\ \\Gamma_t',
              desc: {
                es: 'Porciones de la frontera con desplazamiento y con tracción impuestos',
                en: 'Portions of the boundary with prescribed displacement and prescribed traction',
              },
              unit: '-',
            },
            { sym: '\\mathbf{n}', desc: { es: 'Normal exterior a la superficie', en: 'Outward surface normal' }, unit: '-' },
            { sym: '\\bar{\\mathbf{t}}', desc: { es: 'Tracción aplicada', en: 'Applied traction' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Esto es todo el juego', en: 'This is the whole game' },
          text: {
            es: 'Una ecuación de equilibrio en el interior, más condiciones en la frontera. Todo lo demás en este curso - mallas, funciones de forma, matrices de rigidez - existe únicamente para resolver ese par cuando la geometría es demasiado complicada para el lápiz.',
            en: 'One equilibrium equation in the interior, plus conditions on the boundary. Everything else in this course - meshes, shape functions, stiffness matrices - exists purely to solve that pair when the geometry is too awkward for a pencil.',
          },
        },

        { kind: 'h', text: { es: 'Analítico contra numérico', en: 'Analytical versus numerical' } },
        {
          kind: 'p',
          text: {
            es: 'Para geometrías muy simples, el par anterior se resuelve exactamente. Una barra prismática traccionada axialmente da la fórmula que ya conoces:',
            en: 'For very simple geometries, the pair above can be solved exactly. A prismatic bar in axial tension gives the formula you already know:',
          },
        },
        {
          kind: 'math',
          id: 'fund-bar-elongation',
          name: { es: 'Alargamiento de una barra', en: 'Elongation of a bar' },
          tex: '\\delta = \\frac{PL}{AE}',
          tags: ['elasticity', 'analytical'],
          caption: {
            es: 'Solución **exacta**: vale para cualquier $P$, $L$, $A$ y $E$, con error cero.',
            en: 'An **exact** solution: valid for any $P$, $L$, $A$ and $E$, with zero error.',
          },
          vars: [
            { sym: '\\delta', desc: { es: 'Alargamiento total', en: 'Total elongation' }, unit: '\\mathrm{m}' },
            { sym: 'P', desc: { es: 'Carga axial aplicada', en: 'Applied axial load' }, unit: '\\mathrm{N}' },
            { sym: 'L', desc: { es: 'Longitud original', en: 'Original length' }, unit: '\\mathrm{m}' },
            { sym: 'A', desc: { es: 'Área de la sección transversal', en: 'Cross-sectional area' }, unit: '\\mathrm{m^2}' },
            { sym: 'E', desc: { es: 'Módulo de elasticidad (Young)', en: 'Modulus of elasticity (Young’s)' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Hay un puñado de casos así, y conviene conocerlos de memoria porque son las **referencias de verificación**: con ellos comprobarás si tu modelo numérico es creíble. El más usado de todos es la viga en voladizo con carga en el extremo.',
            en: 'There is a handful of cases like this, and they are worth memorising because they are the **verification benchmarks**: you will use them to check whether your numerical model is believable. The most used of all is the cantilever with an end load.',
          },
        },
        {
          kind: 'figure',
          diagram: 'cantilever-intro',
          caption: {
            es: 'La viga en voladizo: flecha en el extremo $\\delta = PL^3/3EI$. La volverás a encontrar como caso de verificación en el [Módulo 13](/learn/validation/benchmarking).',
            en: 'The cantilever beam: tip deflection $\\delta = PL^3/3EI$. You’ll meet it again as a verification case in [Module 13](/learn/validation/benchmarking).',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Ahora haz un agujero en esa barra. Añade un chaflán. Hazla de sección variable. Pon dos materiales. **La solución exacta desaparece** - no porque la física cambie, sino porque nadie sabe integrar esa ecuación sobre esa forma.',
            en: 'Now put a hole in that bar. Add a fillet. Make the section vary. Bond two materials together. **The exact solution disappears** - not because the physics changed, but because nobody can integrate that equation over that shape.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Solución analítica', en: 'Analytical solution' },
            { es: 'Solución numérica', en: 'Numerical solution' },
          ],
          rows: [
            [
              { es: 'Geometría admitida', en: 'Geometry allowed' },
              { es: 'Solo formas idealizadas', en: 'Idealised shapes only' },
              { es: 'Prácticamente cualquiera', en: 'Practically any' },
            ],
            [
              { es: 'Resultado', en: 'Result' },
              { es: 'Fórmula válida para todo el rango', en: 'A formula valid over the whole range' },
              { es: 'Números para *un* caso concreto', en: 'Numbers for *one* specific case' },
            ],
            [
              { es: 'Error', en: 'Error' },
              { es: 'Cero (dentro de sus hipótesis)', en: 'Zero (within its assumptions)' },
              { es: 'Pequeño pero no nulo; depende de la malla', en: 'Small but non-zero; mesh-dependent' },
            ],
            [
              { es: 'Costo', en: 'Cost' },
              { es: 'Minutos con lápiz', en: 'Minutes with a pencil' },
              { es: 'Segundos a días de cómputo', en: 'Seconds to days of compute' },
            ],
            [
              { es: 'Uso en este curso', en: 'Use in this course' },
              { es: 'Para **verificar** la simulación', en: 'To **verify** the simulation' },
              { es: 'Para resolver el problema real', en: 'To solve the real problem' },
            ],
          ],
          caption: {
            es: 'No compiten: la solución analítica es la vara con la que mides si tu modelo numérico es creíble. Volveremos a esto en el Módulo 13.',
            en: 'They don’t compete: the analytical solution is the yardstick that tells you whether your numerical model is believable. We return to this in Module 13.',
          },
        },

        { kind: 'h', text: { es: 'Las tres grandes familias', en: 'The three big families' } },
        {
          kind: 'p',
          text: {
            es: 'Todos los métodos numéricos comparten la misma estrategia: **reemplazar un problema continuo, con infinitas incógnitas, por un problema discreto con un número finito de ellas.** Se diferencian en cómo hacen ese reemplazo.',
            en: 'Every numerical method shares the same strategy: **replace a continuous problem with infinitely many unknowns by a discrete one with a finite number of them.** They differ in how they make that swap.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Método', en: 'Method' },
            { es: 'Idea', en: 'Idea' },
            { es: 'Dominio habitual', en: 'Typical domain' },
          ],
          rows: [
            [
              { es: '**Diferencias finitas** (MDF)', en: '**Finite differences** (FDM)' },
              {
                es: 'Aproxima las derivadas por cocientes sobre una rejilla regular',
                en: 'Approximates derivatives by quotients on a regular grid',
              },
              { es: 'Geometrías simples, propagación de ondas', en: 'Simple geometries, wave propagation' },
            ],
            [
              { es: '**Volúmenes finitos** (MVF)', en: '**Finite volumes** (FVM)' },
              {
                es: 'Impone conservación exacta sobre cada celda de control',
                en: 'Enforces exact conservation over each control cell',
              },
              { es: 'Fluidos, transferencia de calor (ver Módulo 12)', en: 'Fluids, heat transfer (see Module 12)' },
            ],
            [
              { es: '**Elementos finitos** (MEF)', en: '**Finite elements** (FEM)' },
              {
                es: 'Aproxima la *solución* por trozos polinómicos sobre elementos',
                en: 'Approximates the *solution* piecewise with polynomials over elements',
              },
              { es: 'Sólidos y estructuras - el tema de este curso', en: 'Solids and structures - this course’s subject' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'El MEF domina en mecánica de sólidos porque maneja geometrías irregulares y condiciones de frontera complicadas con naturalidad, que es exactamente donde fallan las diferencias finitas.',
            en: 'FEM dominates solid mechanics because it handles irregular geometry and awkward boundary conditions naturally - exactly where finite differences struggle.',
          },
        },

        { kind: 'h', text: { es: 'Qué no te da una simulación', en: 'What a simulation will not give you' } },
        {
          kind: 'p',
          text: {
            es: 'Un solver siempre devuelve colores. Devuelve colores incluso cuando el modelo no tiene ningún sentido físico. Esta es la parte incómoda del oficio:',
            en: 'A solver always returns colours. It returns colours even when the model makes no physical sense at all. This is the uncomfortable part of the craft:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**No valida tus hipótesis.** Si supusiste material lineal y la pieza plastifica, el resultado será precioso y falso.',
              en: '**It doesn’t validate your assumptions.** If you assumed linear material and the part yields, the result will be beautiful and wrong.',
            },
            {
              es: '**No conoce tus cargas reales.** El error más caro en simulación casi nunca está en el solver; está en el valor de la carga que escribiste.',
              en: '**It doesn’t know your real loads.** The most expensive error in simulation is almost never in the solver; it’s in the load value you typed.',
            },
            {
              es: '**No sustituye al criterio.** Te dice *qué* pasa, no *si importa*. Eso lo decide la norma, el factor de seguridad y tú.',
              en: '**It doesn’t replace judgement.** It tells you *what* happens, not *whether it matters*. The code, the safety factor and you decide that.',
            },
            {
              es: '**No es exacta.** Siempre hay error de discretización. El Módulo 5 te enseña a acotarlo.',
              en: '**It isn’t exact.** There is always discretisation error. Module 5 teaches you how to bound it.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Basura entra, basura sale - en colores', en: 'Garbage in, garbage out - in colour' },
          text: {
            es: 'La simulación es la única herramienta de ingeniería que hace que un error se vea profesional. Por eso en este curso cada análisis termina con una verificación, no con una imagen.',
            en: 'Simulation is the one engineering tool that makes a mistake look professional. That’s why in this course every analysis ends with a verification, not with a picture.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'En la siguiente sesión veremos la idea concreta que convierte esa ecuación diferencial imposible en un sistema de ecuaciones algebraicas que una computadora sí sabe resolver: [el método de elementos finitos](/learn/foundations/what-is-fem).',
            en: 'In the next session we’ll look at the specific idea that turns that impossible differential equation into a system of algebraic equations a computer can actually solve: [the finite element method](/learn/foundations/what-is-fem).',
          },
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'what-is-fem',
      minutes: 16,
      title: {
        es: 'El método de elementos finitos: la idea central',
        en: 'The finite element method: the core idea',
      },
      summary: {
        es: 'Dividir, aproximar por trozos, ensamblar y resolver. Toda la maquinaria del MEF sale de estos cuatro movimientos.',
        en: 'Divide, approximate piecewise, assemble and solve. The entire machinery of FEM comes out of these four moves.',
      },
      objectives: [
        {
          es: 'Explicar la discretización con tus propias palabras.',
          en: 'Explain discretisation in your own words.',
        },
        {
          es: 'Describir qué representan los nodos y qué los elementos.',
          en: 'Describe what nodes represent and what elements represent.',
        },
        {
          es: 'Entender de dónde sale el sistema $[K]\\{u\\} = \\{F\\}$.',
          en: 'Understand where the system $[K]\\{u\\} = \\{F\\}$ comes from.',
        },
        {
          es: 'Interpretar físicamente la matriz de rigidez.',
          en: 'Interpret the stiffness matrix physically.',
        },
      ],
      keyTerms: ['finite-element', 'node', 'mesh', 'stiffness-matrix', 'shape-function'],
      exercises: ['ex-spring-assembly', 'ex-count-dof'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El MEF resuelve un problema imposible convirtiéndolo en muchos problemas fáciles. Son cuatro movimientos, y conviene que los memorices ahora porque todo el curso es una ampliación de ellos.',
            en: 'FEM solves an impossible problem by turning it into many easy ones. There are four moves, and it’s worth memorising them now because the whole course is an expansion of them.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Dividir el dominio', en: 'Divide the domain' },
              text: {
                es: 'Se parte el cuerpo en trozos pequeños de forma simple - triángulos, cuadriláteros, tetraedros - llamados **elementos**. Se tocan únicamente en puntos compartidos llamados **nodos**. Al conjunto se le llama **malla**.',
                en: 'The body is cut into small, simple-shaped pieces - triangles, quads, tetrahedra - called **elements**. They touch only at shared points called **nodes**. The collection is the **mesh**.',
              },
            },
            {
              title: { es: 'Aproximar dentro de cada elemento', en: 'Approximate inside each element' },
              text: {
                es: 'Dentro de un elemento, el desplazamiento se supone de forma sencilla (lineal, por ejemplo) interpolando entre los valores nodales. Las **funciones de forma** $N_i$ hacen esa interpolación.',
                en: 'Inside one element, the displacement is assumed to vary simply (linearly, say), interpolating between the nodal values. The **shape functions** $N_i$ do that interpolation.',
              },
              tex: '\\mathbf{u}(x,y,z) \\approx \\sum_{i=1}^{n} N_i(x,y,z)\\, \\mathbf{u}_i',
            },
            {
              title: { es: 'Ensamblar', en: 'Assemble' },
              text: {
                es: 'Cada elemento aporta una pequeña relación entre las fuerzas y los desplazamientos de *sus* nodos. Sumando la contribución de todos los elementos en los nodos que comparten se obtiene un único sistema global.',
                en: 'Each element contributes a small relation between the forces and displacements of *its* nodes. Summing every element’s contribution at the nodes they share produces a single global system.',
              },
            },
            {
              title: { es: 'Resolver', en: 'Solve' },
              text: {
                es: 'El resultado es un sistema de ecuaciones algebraicas lineales. Eso una computadora lo resuelve sin esfuerzo, aunque tenga millones de incógnitas.',
                en: 'The result is a system of linear algebraic equations. A computer solves that effortlessly, even with millions of unknowns.',
              },
              tex: '[K]\\{u\\} = \\{F\\}',
            },
          ],
        },
        { kind: 'figure', diagram: 'discretization', caption: {
          es: 'La discretización: el cuerpo continuo de la izquierda tiene infinitos puntos materiales; la malla de la derecha tiene un número **finito** de incógnitas, una por cada grado de libertad de cada nodo.',
          en: 'Discretisation: the continuous body on the left has infinitely many material points; the mesh on the right has a **finite** number of unknowns, one per degree of freedom at each node.',
        } },

        { kind: 'h', text: { es: 'El sistema global', en: 'The global system' } },
        {
          kind: 'p',
          text: {
            es: 'Esta es la ecuación que resuelve todo análisis estático lineal, y la verás una y otra vez durante el curso:',
            en: 'This is the equation every linear static analysis solves, and you will see it again and again throughout the course:',
          },
        },
        {
          kind: 'math',
          id: 'fund-global-system',
          name: { es: 'Sistema global de equilibrio', en: 'Global equilibrium system' },
          tex: '[K]\\,\\{u\\} = \\{F\\}',
          tags: ['fem', 'stiffness', 'linear-static'],
          caption: {
            es: 'Rigidez por desplazamiento igual a fuerza. Es la ley de Hooke de un resorte, $F = kx$, escrita para millones de grados de libertad a la vez.',
            en: 'Stiffness times displacement equals force. It is a spring’s Hooke law, $F = kx$, written for millions of degrees of freedom at once.',
          },
          vars: [
            {
              sym: '[K]',
              desc: {
                es: 'Matriz de rigidez global: cómo resiste la estructura. Depende de geometría y material',
                en: 'Global stiffness matrix: how the structure resists. Depends on geometry and material',
              },
              unit: '\\mathrm{N/m}',
            },
            {
              sym: '\\{u\\}',
              desc: {
                es: 'Vector de desplazamientos nodales - **las incógnitas**',
                en: 'Vector of nodal displacements - **the unknowns**',
              },
              unit: '\\mathrm{m}',
            },
            {
              sym: '\\{F\\}',
              desc: { es: 'Vector de fuerzas nodales equivalentes', en: 'Vector of equivalent nodal forces' },
              unit: '\\mathrm{N}',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Fíjate en el orden en que se obtiene todo: el solver calcula **desplazamientos** primero. Los esfuerzos - lo que realmente te interesa - se derivan después, diferenciando los desplazamientos. Por eso los esfuerzos siempre son menos precisos que los desplazamientos en una misma malla.',
            en: 'Notice the order in which things are obtained: the solver computes **displacements** first. Stresses - the thing you actually care about - are derived afterwards by differentiating the displacements. That’s why stresses are always less accurate than displacements on the same mesh.',
          },
        },

        { kind: 'h', text: { es: 'Qué significa la matriz de rigidez', en: 'What the stiffness matrix means' } },
        {
          kind: 'p',
          text: {
            es: 'La matriz $[K]$ no es un objeto abstracto. Cada coeficiente tiene una lectura física directa:',
            en: 'The matrix $[K]$ is not an abstract object. Every coefficient has a direct physical reading:',
          },
        },
        {
          kind: 'math',
          id: 'fund-stiffness-meaning',
          name: { es: 'Significado de un coeficiente de rigidez', en: 'Meaning of a stiffness coefficient' },
          tex: 'K_{ij} = \\left. \\frac{\\partial F_i}{\\partial u_j} \\right|_{u_k = 0,\\ k \\neq j}',
          tags: ['stiffness', 'fem'],
          caption: {
            es: '$K_{ij}$ es la fuerza que aparece en el grado de libertad $i$ cuando se impone un desplazamiento unitario en el grado de libertad $j$ y se mantienen todos los demás fijos.',
            en: '$K_{ij}$ is the force appearing at degree of freedom $i$ when a unit displacement is imposed at degree of freedom $j$ while all others are held fixed.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'De esa lectura salen tres propiedades que conviene conocer, porque explican el comportamiento de cualquier solver:',
            en: 'Three properties follow from that reading, and they’re worth knowing because they explain how any solver behaves:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Simétrica.** $K_{ij} = K_{ji}$, por el teorema de reciprocidad de Maxwell–Betti. Los solvers guardan solo media matriz y ahorran la mitad de memoria.',
              en: '**Symmetric.** $K_{ij} = K_{ji}$, by the Maxwell–Betti reciprocal theorem. Solvers store only half the matrix and save half the memory.',
            },
            {
              es: '**Dispersa (*sparse*).** Un nodo solo interactúa con los nodos de sus propios elementos, así que la inmensa mayoría de los coeficientes son cero. Sin aprovechar esto, un modelo de un millón de GDL necesitaría $10^{12}$ números.',
              en: '**Sparse.** A node only interacts with nodes in its own elements, so the vast majority of coefficients are zero. Without exploiting that, a million-DOF model would need $10^{12}$ numbers.',
            },
            {
              es: '**Singular antes de aplicar apoyos.** Sin restricciones la estructura puede flotar libremente, y $[K]$ no tiene inversa. Un error de *pivote nulo* o *singularidad* en tu solver casi siempre significa: falta sujetar algo.',
              en: '**Singular before supports are applied.** With no restraints the structure can float freely and $[K]$ has no inverse. A *zero pivot* or *singularity* error in your solver almost always means: something isn’t held down.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'El error más común del principiante', en: 'The most common beginner error' },
          text: {
            es: 'Si tu análisis falla con «matriz singular» o «movimiento de cuerpo rígido», no busques un problema de malla. Casi siempre es que faltan restricciones: la pieza puede trasladarse o girar libremente en alguna dirección.',
            en: 'If your analysis fails with “singular matrix” or “rigid body motion”, don’t go hunting for a mesh problem. It’s nearly always missing restraints: the part can freely translate or rotate in some direction.',
          },
        },

        { kind: 'h', text: { es: 'Por qué funciona', en: 'Why it works' } },
        {
          kind: 'p',
          text: {
            es: 'Queda una pregunta honesta: ¿por qué una aproximación lineal a trozos, que claramente no es la solución real, acaba dando resultados útiles?',
            en: 'One honest question remains: why does a piecewise-linear approximation, which is clearly not the real solution, end up giving useful results?',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La respuesta es el **principio de energía potencial mínima**: de todos los campos de desplazamiento compatibles con los apoyos, el que realmente ocurre es el que minimiza la energía potencial total. El MEF busca ese mínimo dentro del conjunto restringido de formas que la malla puede representar. Conforme los elementos se hacen más pequeños, ese conjunto se acerca al espacio real de soluciones, y la respuesta **converge**.',
            en: 'The answer is the **principle of minimum potential energy**: of all displacement fields compatible with the supports, the one that actually occurs is the one minimising total potential energy. FEM looks for that minimum within the restricted set of shapes the mesh can represent. As elements get smaller, that set approaches the true solution space, and the answer **converges**.',
          },
        },
        {
          kind: 'math',
          id: 'fund-min-potential-energy',
          name: { es: 'Principio de energía potencial mínima', en: 'Principle of minimum potential energy' },
          tex: '\\Pi = \\underbrace{\\frac{1}{2}\\int_\\Omega \\boldsymbol{\\varepsilon}\\T \\boldsymbol{\\sigma}\\, \\dd\\Omega}_{\\text{energía de deformación}} - \\underbrace{\\int_\\Omega \\mathbf{u}\\T\\mathbf{b}\\, \\dd\\Omega - \\int_{\\Gamma_t} \\mathbf{u}\\T\\bar{\\mathbf{t}}\\, \\dd\\Gamma}_{\\text{trabajo de las cargas}} \\ \\longrightarrow\\ \\delta\\Pi = 0',
          tags: ['energy', 'variational', 'fem'],
          caption: {
            es: 'La solución verdadera hace estacionaria la energía potencial total $\\Pi$. Lo desarrollamos en detalle en el [Módulo 3](/learn/formulation/minimum-potential-energy).',
            en: 'The true solution makes total potential energy $\\Pi$ stationary. We develop this in detail in [Module 3](/learn/formulation/minimum-potential-energy).',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Consecuencia práctica muy útil: como el MEF busca el mínimo dentro de un espacio *restringido*, una malla gruesa es casi siempre **más rígida** que la realidad. Los desplazamientos salen por debajo y convergen hacia arriba al refinar. Lo usaremos en el Módulo 5 para saber cuándo parar.',
            en: 'A very useful practical consequence: because FEM minimises within a *restricted* space, a coarse mesh is nearly always **stiffer** than reality. Displacements come out low and converge upward as you refine. We use this in Module 5 to know when to stop.',
          },
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'fea-workflow',
      minutes: 14,
      title: { es: 'El flujo de trabajo de un análisis FEA', en: 'The FEA workflow' },
      summary: {
        es: 'Pre-proceso, solución y post-proceso: qué decisiones tomas en cada etapa y cuáles de ellas determinan si el resultado sirve.',
        en: 'Pre-processing, solving and post-processing: what you decide at each stage, and which of those decisions determine whether the result is any good.',
      },
      objectives: [
        { es: 'Enumerar las etapas de un análisis y qué se decide en cada una.', en: 'List the stages of an analysis and what gets decided in each.' },
        { es: 'Identificar las decisiones que más afectan al resultado.', en: 'Identify the decisions that most affect the result.' },
        { es: 'Construir un hábito de verificación desde el primer modelo.', en: 'Build a verification habit from your very first model.' },
      ],
      keyTerms: ['pre-processing', 'solver', 'post-processing', 'mesh', 'boundary-condition'],
      exercises: ['ex-workflow-order'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo análisis, en cualquier software - Ansys, Abaqus, SolidWorks Simulation, Nastran, COMSOL - recorre las mismas tres etapas. Cambia la interfaz, no el método.',
            en: 'Every analysis, in any software - Ansys, Abaqus, SolidWorks Simulation, Nastran, COMSOL - walks the same three stages. The interface changes; the method doesn’t.',
          },
        },
        { kind: 'figure', diagram: 'fea-workflow', caption: {
          es: 'Las tres etapas y el lazo de refinamiento. El lazo no es opcional: sin él no sabes si tu resultado depende de la malla.',
          en: 'The three stages and the refinement loop. The loop is not optional: without it you don’t know whether your result depends on the mesh.',
        } },

        { kind: 'h', text: { es: '1. Pre-proceso', en: '1. Pre-processing' } },
        {
          kind: 'p',
          text: {
            es: 'Aquí se gasta el 80 % del tiempo y se comete el 95 % de los errores. Cinco decisiones:',
            en: 'This is where 80 % of the time goes and 95 % of the mistakes happen. Five decisions:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Geometría.** Partir del CAD y *simplificarlo*: quitar redondeos, roscas y tornillos que no afecten al resultado. Un detalle irrelevante puede multiplicar por diez el tamaño de la malla (Módulo 5).',
              en: '**Geometry.** Start from CAD and *simplify* it: remove fillets, threads and fasteners that don’t affect the result. One irrelevant detail can make the mesh ten times bigger (Module 5).',
            },
            {
              es: '**Material.** Como mínimo $E$ y $\\nu$ para un análisis estático lineal. Densidad $\\rho$ si hay dinámica o peso propio. Curva $\\sigma$–$\\varepsilon$ si hay plasticidad (Módulo 8).',
              en: '**Material.** At minimum $E$ and $\\nu$ for a linear static analysis. Density $\\rho$ if there is dynamics or self-weight. A $\\sigma$–$\\varepsilon$ curve if there is plasticity (Module 8).',
            },
            {
              es: '**Tipo de elemento.** Sólido, cáscara o viga. Elegir mal aquí es irreparable después: una chapa delgada mallada con sólidos lineales puede dar una rigidez absurda (Módulo 4).',
              en: '**Element type.** Solid, shell or beam. Getting this wrong is unrecoverable later: a thin sheet meshed with linear solids can report absurd stiffness (Module 4).',
            },
            {
              es: '**Malla.** Tamaño, orden y refinamiento local donde el gradiente de esfuerzos sea alto.',
              en: '**Mesh.** Size, order, and local refinement wherever the stress gradient is steep.',
            },
            {
              es: '**Cargas y restricciones.** La etapa más delicada: traducir cómo se sujeta y se carga la pieza *en la realidad* a condiciones de frontera matemáticas.',
              en: '**Loads and restraints.** The most delicate stage: translating how the part is actually held and loaded *in reality* into mathematical boundary conditions.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Donde se pierden los análisis', en: 'Where analyses go wrong' },
          text: {
            es: 'Empotrar una cara completa («fixed support») porque es cómodo es el atajo más caro del MEF. En la realidad casi nada está perfectamente empotrado, y esa restricción artificial genera concentraciones de esfuerzo que no existen. Lo tratamos a fondo en el Módulo 6.',
            en: 'Fully fixing an entire face because it’s convenient is the most expensive shortcut in FEM. In reality almost nothing is perfectly built in, and that artificial restraint creates stress concentrations that don’t exist. We cover this thoroughly in Module 6.',
          },
        },

        { kind: 'h', text: { es: '2. Solución', en: '2. Solving' } },
        {
          kind: 'p',
          text: {
            es: 'Aquí tú no haces casi nada, y esa es la idea. El solver ensambla $[K]$, aplica las restricciones y resuelve. Lo único que conviene entender es qué hace cuando falla.',
            en: 'Here you do almost nothing, and that’s the point. The solver assembles $[K]$, applies the restraints and solves. The only thing worth understanding is what it does when it fails.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Mensaje típico', en: 'Typical message' },
            { es: 'Qué significa realmente', en: 'What it actually means' },
          ],
          rows: [
            [
              { es: 'Matriz singular / pivote nulo', en: 'Singular matrix / zero pivot' },
              { es: 'Falta restringir algún movimiento de cuerpo rígido', en: 'Some rigid-body motion is unrestrained' },
            ],
            [
              { es: 'Movimiento de cuerpo rígido insuficientemente restringido', en: 'Insufficiently constrained rigid-body motion' },
              { es: 'Lo mismo, dicho más amablemente', en: 'The same thing, said more politely' },
            ],
            [
              { es: 'No converge (análisis no lineal)', en: 'Not converging (nonlinear analysis)' },
              { es: 'Pasos de carga muy grandes, contacto inestable o material mal definido (Módulo 8)', en: 'Load steps too large, unstable contact, or badly defined material (Module 8)' },
            ],
            [
              { es: 'Jacobiano negativo', en: 'Negative Jacobian' },
              { es: 'Hay elementos distorsionados o invertidos en la malla (Módulo 5)', en: 'Distorted or inverted elements in the mesh (Module 5)' },
            ],
          ],
        },

        { kind: 'h', text: { es: '3. Post-proceso', en: '3. Post-processing' } },
        {
          kind: 'p',
          text: {
            es: 'La tentación es abrir el contorno de von Mises, leer el máximo y cerrar. Resiste. El orden que de verdad funciona es este:',
            en: 'The temptation is to open the von Mises contour, read the maximum and close. Resist. The order that actually works is this:',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Mira la deformada, exagerada', en: 'Look at the deformed shape, exaggerated' },
              text: {
                es: '¿Se deforma como esperabas? ¿Gira algo que no debería? Este paso de diez segundos detecta la mayoría de los errores de condiciones de frontera.',
                en: 'Does it deform the way you expected? Is something rotating that shouldn’t? This ten-second step catches most boundary-condition errors.',
              },
            },
            {
              title: { es: 'Comprueba las reacciones', en: 'Check the reactions' },
              text: {
                es: 'La suma de las reacciones en los apoyos debe igualar a la carga aplicada. Si no lo hace, algo está mal definido. Es la verificación más barata y la más ignorada.',
                en: 'The reactions at the supports must sum to the applied load. If they don’t, something is defined wrong. It’s the cheapest verification there is, and the most ignored.',
              },
              tex: '\\textstyle\\sum \\mathbf{R} = \\sum \\mathbf{F}_{\\text{aplicadas}}',
            },
            {
              title: { es: 'Compara con un cálculo a mano', en: 'Compare against a hand calculation' },
              text: {
                es: 'Idealiza la pieza como una viga o una barra y estima el orden de magnitud. Si el MEF te da algo diez veces mayor, el problema está en el modelo, no en la realidad.',
                en: 'Idealise the part as a beam or a bar and estimate the order of magnitude. If FEM gives you something ten times larger, the problem is in the model, not in reality.',
              },
            },
            {
              title: { es: 'Ahora sí, lee los esfuerzos', en: 'Now, finally, read the stresses' },
              text: {
                es: 'Y pregúntate siempre si el máximo está en una singularidad - una arista viva o un punto de carga - en cuyo caso **ese número no significa nada** (Módulo 6).',
                en: 'And always ask whether the maximum sits on a singularity - a sharp edge or a point load - in which case **that number means nothing** (Module 6).',
              },
            },
            {
              title: { es: 'Refina y repite', en: 'Refine and repeat' },
              text: {
                es: 'Vuelve a mallar más fino y comprueba que el resultado apenas cambia. Sin este paso no tienes un análisis, tienes una opinión.',
                en: 'Re-mesh finer and check that the result barely changes. Without this step you don’t have an analysis, you have an opinion.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un análisis sin estudio de convergencia de malla no está terminado. Es la diferencia entre «el software dijo 180 MPa» y «el esfuerzo es 180 MPa ± 3 %».',
            en: 'An analysis without a mesh convergence study is not finished. It’s the difference between “the software said 180 MPa” and “the stress is 180 MPa ± 3 %”.',
          },
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'degrees-of-freedom',
      minutes: 11,
      title: { es: 'Grados de libertad y el tamaño del problema', en: 'Degrees of freedom and problem size' },
      summary: {
        es: 'Los GDL son las incógnitas reales del análisis. Determinan el costo, la memoria y qué física puede capturar tu modelo.',
        en: 'DOF are the analysis’s real unknowns. They set the cost, the memory, and what physics your model can capture at all.',
      },
      objectives: [
        { es: 'Definir grado de libertad y contarlos en un modelo.', en: 'Define a degree of freedom and count them in a model.' },
        { es: 'Relacionar el tipo de elemento con los GDL por nodo.', en: 'Relate element type to DOF per node.' },
        { es: 'Estimar el costo computacional de un modelo.', en: 'Estimate a model’s computational cost.' },
      ],
      keyTerms: ['degree-of-freedom', 'node', 'constraint', 'rigid-body-motion'],
      exercises: ['ex-count-dof'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un **grado de libertad** (GDL, o *DOF* en inglés) es una componente independiente del movimiento de un nodo. Son, literalmente, las incógnitas del vector $\\{u\\}$ que el solver calcula.',
            en: 'A **degree of freedom** (DOF) is one independent component of a node’s motion. They are, literally, the unknowns in the vector $\\{u\\}$ that the solver computes.',
          },
        },
        { kind: 'figure', diagram: 'dof-element', caption: {
          es: 'Los GDL por nodo dependen del tipo de elemento, no del tamaño del modelo. Un nodo de cáscara lleva rotaciones porque la cáscara necesita saber cómo gira la normal; uno de sólido no.',
          en: 'DOF per node depend on element type, not on model size. A shell node carries rotations because the shell needs to know how its normal turns; a solid node doesn’t.',
        } },
        {
          kind: 'table',
          head: [
            { es: 'Tipo de elemento', en: 'Element type' },
            { es: 'GDL por nodo', en: 'DOF per node' },
            { es: 'Cuáles', en: 'Which ones' },
          ],
          rows: [
            [
              { es: 'Barra (*truss*)', en: 'Truss' },
              { es: '1–3', en: '1–3' },
              { es: 'Solo traslaciones; no transmite momento', en: 'Translations only; carries no moment' },
            ],
            [
              { es: 'Viga (*beam*)', en: 'Beam' },
              { es: '6', en: '6' },
              { es: '$u, v, w, \\theta_x, \\theta_y, \\theta_z$', en: '$u, v, w, \\theta_x, \\theta_y, \\theta_z$' },
            ],
            [
              { es: 'Sólido 2D', en: '2-D solid' },
              { es: '2', en: '2' },
              { es: '$u, v$', en: '$u, v$' },
            ],
            [
              { es: 'Sólido 3D', en: '3-D solid' },
              { es: '3', en: '3' },
              { es: '$u, v, w$ - sin rotaciones', en: '$u, v, w$ - no rotations' },
            ],
            [
              { es: 'Cáscara (*shell*)', en: 'Shell' },
              { es: '5–6', en: '5–6' },
              { es: '3 traslaciones + 2 o 3 rotaciones', en: '3 translations + 2 or 3 rotations' },
            ],
            [
              { es: 'Térmico', en: 'Thermal' },
              { es: '1', en: '1' },
              { es: 'Temperatura $T$ (Módulo 10)', en: 'Temperature $T$ (Module 10)' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La trampa del sólido 3D', en: 'The 3-D solid trap' },
          text: {
            es: 'Un nodo de sólido 3D **no tiene rotaciones**. Si aplicas un momento directamente sobre un nodo de una malla sólida, el solver lo ignorará o fallará. Para introducir un momento hay que repartirlo como un par de fuerzas o usar un elemento de acoplamiento rígido.',
            en: 'A 3-D solid node **has no rotational DOF**. If you apply a moment directly to a node in a solid mesh, the solver will ignore it or fail. To introduce a moment you must distribute it as a force couple or use a rigid coupling element.',
          },
        },

        { kind: 'h', text: { es: 'Contar los GDL', en: 'Counting DOF' } },
        {
          kind: 'math',
          id: 'fund-dof-count',
          name: { es: 'Número de grados de libertad', en: 'Number of degrees of freedom' },
          tex: 'n_{\\mathrm{GDL}} = n_{\\mathrm{nodos}} \\times d_{\\mathrm{nodo}} - n_{\\mathrm{restricciones}}',
          tags: ['fem', 'dof'],
          caption: {
            es: 'El tamaño del sistema que hay que resolver. Las restricciones *reducen* las incógnitas, por eso restan.',
            en: 'The size of the system to be solved. Restraints *remove* unknowns, which is why they subtract.',
          },
          vars: [
            { sym: 'n_{\\mathrm{nodos}}', desc: { es: 'Número total de nodos de la malla', en: 'Total number of nodes in the mesh' }, unit: '-' },
            { sym: 'd_{\\mathrm{nodo}}', desc: { es: 'GDL por nodo, según el tipo de elemento', en: 'DOF per node, set by element type' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Un ejemplo concreto: un soporte mallado con 200 000 tetraedros cuadráticos tiene del orden de 300 000 nodos. A 3 GDL cada uno, el solver resuelve un sistema de **900 000 incógnitas**. Ese es el verdadero tamaño del problema, y es la razón por la que la elección del tipo de elemento importa tanto.',
            en: 'A concrete example: a bracket meshed with 200,000 quadratic tetrahedra has on the order of 300,000 nodes. At 3 DOF each, the solver handles a system of **900,000 unknowns**. That’s the real size of the problem, and it’s why element-type choice matters so much.',
          },
        },

        { kind: 'h', text: { es: 'GDL y costo computacional', en: 'DOF and computational cost' } },
        {
          kind: 'p',
          text: {
            es: 'El costo de un solver directo no crece de forma lineal con los GDL. Para matrices dispersas típicas de modelos 3D:',
            en: 'A direct solver’s cost does not grow linearly with DOF. For the sparse matrices typical of 3-D models:',
          },
        },
        {
          kind: 'math',
          id: 'fund-solver-cost',
          name: { es: 'Costo de un solver directo', en: 'Direct solver cost' },
          tex: '\\text{tiempo} \\;\\sim\\; \\mathcal{O}\\!\\left(n_{\\mathrm{GDL}}^{\\,2}\\right) \\quad\\text{a}\\quad \\mathcal{O}\\!\\left(n_{\\mathrm{GDL}}^{\\,3}\\right)',
          tags: ['fem', 'solver', 'cost'],
          caption: {
            es: 'Duplicar los GDL puede multiplicar el tiempo por cuatro u ocho. Por eso se refina **localmente** donde hace falta, no en toda la pieza.',
            en: 'Doubling the DOF can multiply the time by four or eight. That’s why you refine **locally** where it matters, not across the whole part.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Antes de mallar fino toda una pieza, pregúntate si puedes idealizarla. Una chapa de 2 mm modelada con cáscaras en vez de sólidos puede pasar de 800 000 GDL a 30 000 - con **mejor** precisión en flexión, no peor. Lo veremos en el Módulo 4.',
            en: 'Before finely meshing a whole part, ask whether you can idealise it. A 2 mm sheet modelled with shells instead of solids can drop from 800,000 DOF to 30,000 - with **better** bending accuracy, not worse. We’ll see this in Module 4.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Movimientos de cuerpo rígido', en: 'Rigid body motions' },
          text: {
            es: 'Un cuerpo libre en 3D tiene 6 movimientos de cuerpo rígido: 3 traslaciones y 3 rotaciones. En 2D son 3. Tus restricciones deben eliminar **todos** ellos - ni uno menos (matriz singular) ni más de la cuenta (esfuerzos artificiales).',
            en: 'A free body in 3-D has 6 rigid-body motions: 3 translations and 3 rotations. In 2-D there are 3. Your restraints must remove **all** of them - no fewer (singular matrix) and no more than necessary (artificial stresses).',
          },
        },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'cae-in-design',
      minutes: 10,
      title: { es: 'CAE en el proceso de diseño', en: 'CAE in the design process' },
      summary: {
        es: 'Cuándo simular, cuándo ensayar y cuándo calcular a mano. La simulación es una herramienta de decisión, no un trámite.',
        en: 'When to simulate, when to test, and when to hand-calculate. Simulation is a decision tool, not a formality.',
      },
      objectives: [
        { es: 'Situar la simulación dentro del ciclo de desarrollo de producto.', en: 'Place simulation within the product development cycle.' },
        { es: 'Decidir entre cálculo a mano, simulación y ensayo.', en: 'Decide between hand calculation, simulation and physical testing.' },
        { es: 'Entender qué exige la validación frente a un ensayo real.', en: 'Understand what validation against a real test demands.' },
      ],
      keyTerms: ['cae', 'validation', 'verification', 'design-cycle'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La simulación no existe para producir informes bonitos. Existe porque **iterar en una computadora es órdenes de magnitud más barato que iterar en un taller.**',
            en: 'Simulation doesn’t exist to produce pretty reports. It exists because **iterating on a computer is orders of magnitude cheaper than iterating in a workshop.**',
          },
        },
        { kind: 'figure', diagram: 'cae-design-cycle', caption: {
          es: 'La simulación se sitúa antes del prototipo. Cuanto más tarde se detecta un problema de diseño, más cuesta corregirlo - la regla empírica habitual es un factor de diez por cada etapa.',
          en: 'Simulation sits before the prototype. The later a design problem is found, the more it costs to fix - the usual rule of thumb is a factor of ten per stage.',
        } },

        { kind: 'h', text: { es: 'Las tres herramientas', en: 'The three tools' } },
        {
          kind: 'table',
          head: [
            { es: 'Herramienta', en: 'Tool' },
            { es: 'Úsala cuando', en: 'Use it when' },
            { es: 'Limitación', en: 'Limitation' },
          ],
          rows: [
            [
              { es: '**Cálculo a mano**', en: '**Hand calculation**' },
              {
                es: 'Necesitas un orden de magnitud, dimensionar rápido o **verificar** una simulación',
                en: 'You need an order of magnitude, a quick size estimate, or to **verify** a simulation',
              },
              { es: 'Solo geometrías idealizadas', en: 'Idealised geometry only' },
            ],
            [
              { es: '**Simulación (CAE)**', en: '**Simulation (CAE)**' },
              {
                es: 'La geometría es real, quieres comparar variantes o ver *dónde* falla',
                en: 'Geometry is real, you want to compare variants, or see *where* it fails',
              },
              { es: 'Depende por completo de tus hipótesis y datos', en: 'Entirely dependent on your assumptions and data' },
            ],
            [
              { es: '**Ensayo físico**', en: '**Physical testing**' },
              {
                es: 'Hay que certificar, el material es incierto o la física es demasiado compleja',
                en: 'You must certify, the material is uncertain, or the physics is too complex',
              },
              { es: 'Caro, lento, y mide solo lo que instrumentaste', en: 'Expensive, slow, and measures only what you instrumented' },
            ],
          ],
          caption: {
            es: 'En la práctica profesional se usan las tres: se dimensiona a mano, se optimiza simulando y se certifica ensayando.',
            en: 'In professional practice you use all three: size it by hand, optimise it by simulation, certify it by test.',
          },
        },

        { kind: 'h', text: { es: 'Verificación y validación', en: 'Verification and validation' } },
        {
          kind: 'p',
          text: {
            es: 'Dos palabras que suenan parecidas y significan cosas distintas. La distinción es el estándar de la industria y la retomaremos a fondo en el [Módulo 13](/learn/validation/verification-validation):',
            en: 'Two words that sound alike and mean different things. The distinction is the industry standard, and we return to it in depth in [Module 13](/learn/validation/verification-validation):',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Verificación** - ¿estoy resolviendo *bien* las ecuaciones? Es un asunto matemático: convergencia de malla, calidad de elementos, balance de reacciones. No necesita ningún ensayo.',
              en: '**Verification** - am I solving the equations *right*? This is a mathematical matter: mesh convergence, element quality, reaction balance. It needs no physical test.',
            },
            {
              es: '**Validación** - ¿estoy resolviendo las ecuaciones *correctas*? Es un asunto físico: ¿representa mi modelo la realidad? Solo se responde comparando con un ensayo.',
              en: '**Validation** - am I solving the *right* equations? This is a physical matter: does my model represent reality? It can only be answered by comparing against a test.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un modelo puede estar perfectamente verificado y ser completamente inválido. Malla convergida, elementos impecables, reacciones equilibradas... y un material supuesto lineal que en realidad plastifica. Matemáticas impecables, física equivocada.',
            en: 'A model can be perfectly verified and completely invalid. Converged mesh, impeccable elements, balanced reactions… and an assumed-linear material that actually yields. Flawless mathematics, wrong physics.',
          },
        },

        { kind: 'h', text: { es: 'Qué esperar de este curso', en: 'What to expect from this course' } },
        {
          kind: 'p',
          text: {
            es: 'A partir de aquí el curso se abre en tres frentes que avanzan en paralelo:',
            en: 'From here the course opens into three fronts that advance in parallel:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**La teoría** (Módulos 2 y 3): de dónde salen las matrices. Sin esto, el software es una caja negra.',
              en: '**The theory** (Modules 2 and 3): where the matrices come from. Without it, the software is a black box.',
            },
            {
              es: '**El oficio** (Módulos 4, 5 y 13): elegir elementos, mallar y verificar. Es lo que separa un resultado creíble de uno bonito.',
              en: '**The craft** (Modules 4, 5 and 13): choosing elements, meshing and verifying. This is what separates a credible result from a pretty one.',
            },
            {
              es: '**Los análisis** (Módulos 6 a 12): estático, modal, no lineal, pandeo, térmico, fatiga y fluidos. Cada uno responde una pregunta distinta - las comparamos todas en [Tipos de análisis](/analysis-types).',
              en: '**The analyses** (Modules 6 to 12): static, modal, nonlinear, buckling, thermal, fatigue and fluids. Each answers a different question - we compare them all in [Analysis types](/analysis-types).',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Usa el tutor', en: 'Use the tutor' },
          text: {
            es: 'En cualquier sesión puedes abrir el **tutor IA** y preguntarle sobre lo que estés leyendo: conoce todas las sesiones, ecuaciones y ejercicios de esta aula, y te señalará de dónde sale cada respuesta. Pídele que te explique un paso, que te proponga un ejemplo o que te ponga a prueba.',
            en: 'On any session you can open the **AI tutor** and ask about what you’re reading: it knows every session, equation and exercise in this classroom, and will point you to where each answer comes from. Ask it to explain a step, give you an example, or quiz you.',
          },
        },
      ],
    },
  ],
}
