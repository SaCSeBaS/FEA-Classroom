import type { Module } from '../types'

export const formulation: Module = {
  id: 'formulation',
  track: 'reference',
  number: 3,
  icon: 'math',
  title: { es: 'Formulación matemática del MEF', en: 'Mathematical Formulation of FEM' },
  summary: {
    es: 'De la ecuación diferencial a la matriz de rigidez. Forma débil, Galerkin, energía potencial, funciones de forma, ensamblaje, cuadratura de Gauss y elementos isoparamétricos: todo lo que tu solver hace antes de enseñarte un color.',
    en: 'From the differential equation to the stiffness matrix. Weak form, Galerkin, potential energy, shape functions, assembly, Gauss quadrature and isoparametric elements: everything your solver does before it shows you a colour.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'governing-equations',
      minutes: 18,
      title: {
        es: 'Ecuaciones de gobierno y condiciones de frontera',
        en: 'Governing equations and boundary conditions',
      },
      summary: {
        es: 'La forma fuerte: la ecuación diferencial que se cumple punto a punto, más las condiciones que seleccionan la solución. Y por qué resolverla directamente es un callejón sin salida.',
        en: 'The strong form: the differential equation that holds point by point, plus the conditions that select the solution. And why solving it directly is a dead end.',
      },
      objectives: [
        {
          es: 'Escribir la forma fuerte de un problema elástico y de un problema de campo general.',
          en: 'Write the strong form of an elasticity problem and of a general field problem.',
        },
        {
          es: 'Distinguir condiciones esenciales de naturales y saber cuáles hacen falta.',
          en: 'Tell essential from natural boundary conditions and know which ones are needed.',
        },
        {
          es: 'Identificar el requisito de continuidad que impone la forma fuerte.',
          en: 'Identify the continuity requirement the strong form imposes.',
        },
        {
          es: 'Reconocer la misma estructura matemática en elasticidad, calor y flujo potencial.',
          en: 'Recognise the same mathematical structure in elasticity, heat and potential flow.',
        },
      ],
      keyTerms: ['strong-form', 'essential-bc', 'natural-bc'],
      exercises: ['ex-form-weak-bar'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En el [Módulo 1](/learn/foundations/what-is-fem) aceptaste $[K]\\{u\\} = \\{F\\}$ como un hecho. Este módulo lo deriva. Al terminarlo sabrás de dónde sale cada coeficiente de esa matriz, por qué es simétrica, por qué es singular antes de poner apoyos y qué integral evalúa tu software en cada punto de Gauss.',
            en: 'In [Module 1](/learn/foundations/what-is-fem) you took $[K]\\{u\\} = \\{F\\}$ on faith. This module derives it. By the end you will know where every coefficient of that matrix comes from, why it is symmetric, why it is singular before supports are applied, and what integral your software evaluates at each Gauss point.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El punto de partida es siempre el mismo: una **ecuación diferencial** válida en el interior del cuerpo y unas **condiciones en su frontera**. A ese par se le llama la **forma fuerte** del problema.',
            en: 'The starting point is always the same: a **differential equation** holding inside the body plus **conditions on its boundary**. That pair is called the **strong form** of the problem.',
          },
        },

        { kind: 'h', text: { es: 'La forma fuerte de la elasticidad', en: 'The strong form of elasticity' } },
        {
          kind: 'p',
          text: {
            es: 'Un problema elástico lineal no es una ecuación, son tres grupos de ecuaciones que se cumplen simultáneamente en cada punto del dominio $\\Omega$: equilibrio, cinemática y ley constitutiva.',
            en: 'A linear elasticity problem is not one equation but three groups of equations holding simultaneously at every point of the domain $\\Omega$: equilibrium, kinematics and the constitutive law.',
          },
        },
        {
          kind: 'math',
          id: 'form-strong-elasticity',
          name: { es: 'Forma fuerte de la elastostática', en: 'Strong form of elastostatics' },
          tex: '\\underbrace{\\nabla\\cdot\\vec{\\sigma} + \\vec{b} = \\vec{0}}_{\\text{equilibrio}} \\qquad \\underbrace{\\vec{\\varepsilon} = \\tfrac{1}{2}\\left(\\nabla\\vec{u} + \\nabla\\vec{u}\\T\\right)}_{\\text{cinemática}} \\qquad \\underbrace{\\vec{\\sigma} = \\mat{D}\\,\\vec{\\varepsilon}}_{\\text{constitutiva}} \\quad \\text{en } \\Omega',
          tags: ['elasticity', 'strong-form', 'pde'],
          caption: {
            es: 'Tres grupos de ecuaciones, una sola incógnita de fondo: el campo de desplazamientos $\\vec{u}$. Las dos últimas se sustituyen en la primera y queda una única ecuación en $\\vec{u}$.',
            en: 'Three groups of equations, one underlying unknown: the displacement field $\\vec{u}$. The last two are substituted into the first, leaving a single equation in $\\vec{u}$.',
          },
          vars: [
            { sym: '\\vec{\\sigma}', desc: { es: 'Tensor de esfuerzos de Cauchy', en: 'Cauchy stress tensor' }, unit: '\\mathrm{Pa}' },
            { sym: '\\vec{\\varepsilon}', desc: { es: 'Tensor de deformaciones infinitesimales', en: 'Infinitesimal strain tensor' }, unit: '-' },
            { sym: '\\mat{D}', desc: { es: 'Matriz constitutiva del material (Módulo 2)', en: 'Material constitutive matrix (Module 2)' }, unit: '\\mathrm{Pa}' },
            { sym: '\\vec{b}', desc: { es: 'Fuerza de cuerpo por unidad de volumen', en: 'Body force per unit volume' }, unit: '\\mathrm{N/m^3}' },
            { sym: '\\vec{u}', desc: { es: 'Campo de desplazamientos — la incógnita', en: 'Displacement field — the unknown' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Sustituyendo la cinemática en la constitutiva y ésta en el equilibrio se obtiene una sola ecuación vectorial en $\\vec{u}$, la **ecuación de Navier**:',
            en: 'Substituting kinematics into the constitutive law and that into equilibrium gives a single vector equation in $\\vec{u}$ — the **Navier equation**:',
          },
        },
        {
          kind: 'math',
          id: 'form-navier',
          name: { es: 'Ecuación de Navier–Lamé', en: 'Navier–Lamé equation' },
          tex: '(\\lambda + \\mu)\\,\\nabla(\\nabla\\cdot\\vec{u}) + \\mu\\,\\nabla^2\\vec{u} + \\vec{b} = \\vec{0}',
          tags: ['elasticity', 'strong-form', 'pde'],
          caption: {
            es: 'Tres ecuaciones diferenciales de **segundo orden** acopladas. Nadie las integra a mano salvo en geometrías de libro: ése es exactamente el problema que el MEF viene a resolver.',
            en: 'Three coupled **second-order** differential equations. Nobody integrates them by hand except on textbook geometry: that is precisely the problem FEM exists to solve.',
          },
          vars: [
            { sym: '\\lambda,\\ \\mu', desc: { es: 'Constantes de Lamé; $\\mu = G$ es el módulo de corte', en: 'Lamé constants; $\\mu = G$ is the shear modulus' }, unit: '\\mathrm{Pa}' },
            { sym: '\\nabla^2', desc: { es: 'Operador laplaciano', en: 'Laplacian operator' }, unit: '\\mathrm{m^{-2}}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Por qué «fuerte»', en: 'Why “strong”' },
          text: {
            es: 'Se llama forma **fuerte** porque exige que la ecuación se cumpla *exactamente, en cada punto* del dominio. Es una exigencia severa: obliga a que $\\vec{u}$ sea derivable dos veces en todas partes. Veremos en la próxima sesión que se puede pedir bastante menos y seguir resolviendo el mismo problema.',
            en: 'It is called the **strong** form because it demands the equation hold *exactly, at every point* of the domain. That is a severe demand: it forces $\\vec{u}$ to be twice differentiable everywhere. In the next session we will see you can ask for considerably less and still solve the same problem.',
          },
        },

        { kind: 'h', text: { es: 'El caso 1D que usaremos todo el módulo', en: 'The 1-D case we will use all module' } },
        {
          kind: 'p',
          text: {
            es: 'Toda la maquinaria del MEF cabe en un problema de una sola dimensión: una **barra** de sección $A$ y módulo $E$ sometida a una carga axial distribuida $q(x)$. Lo usaremos como banco de pruebas hasta el final del módulo porque permite hacer cada paso a mano sin perder nada esencial.',
            en: 'The whole FEM machinery fits inside a one-dimensional problem: a **bar** of area $A$ and modulus $E$ under a distributed axial load $q(x)$. We will use it as a test bench right through the module because it lets you do every step by hand without losing anything essential.',
          },
        },
        {
          kind: 'math',
          id: 'form-strong-bar',
          name: { es: 'Forma fuerte de la barra axial', en: 'Strong form of the axial bar' },
          tex: '\\frac{\\dd}{\\dd x}\\!\\left(EA\\,\\frac{\\dd u}{\\dd x}\\right) + q(x) = 0 \\qquad 0 < x < L',
          tags: ['bar', 'strong-form', 'pde'],
          caption: {
            es: 'Equilibrio de una rebanada diferencial: la variación de la fuerza interna $N = EA\\,u\'$ compensa la carga aplicada. Si $EA$ es constante se reduce a $EA\\,u\'\' + q = 0$.',
            en: 'Equilibrium of a differential slice: the change in internal force $N = EA\\,u\'$ balances the applied load. If $EA$ is constant it reduces to $EA\\,u\'\' + q = 0$.',
          },
          vars: [
            { sym: 'u(x)', desc: { es: 'Desplazamiento axial', en: 'Axial displacement' }, unit: '\\mathrm{m}' },
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{Pa}' },
            { sym: 'A', desc: { es: 'Área de la sección', en: 'Cross-sectional area' }, unit: '\\mathrm{m^2}' },
            { sym: 'q(x)', desc: { es: 'Carga axial distribuida por unidad de longitud', en: 'Distributed axial load per unit length' }, unit: '\\mathrm{N/m}' },
            { sym: 'L', desc: { es: 'Longitud de la barra', en: 'Length of the bar' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Esa ecuación sale de aislar una rebanada de longitud $\\dd x$ y escribir $\\sum F_x = 0$: la fuerza interna entra por la izquierda como $N$, sale por la derecha como $N + \\dd N$, y la carga distribuida aporta $q\\,\\dd x$. Dividiendo entre $\\dd x$ aparece la derivada. **No hay nada en ella que no sea estática de primer curso.**',
            en: 'That equation comes from isolating a slice of length $\\dd x$ and writing $\\sum F_x = 0$: the internal force enters on the left as $N$, leaves on the right as $N + \\dd N$, and the distributed load contributes $q\\,\\dd x$. Dividing by $\\dd x$ produces the derivative. **There is nothing in it beyond first-year statics.**',
          },
        },

        { kind: 'h', text: { es: 'Condiciones esenciales y naturales', en: 'Essential and natural conditions' } },
        {
          kind: 'p',
          text: {
            es: 'La ecuación diferencial sola tiene infinitas soluciones: para la barra, cualquier $u(x)$ que difiera en una constante y una recta sigue cumpliéndola. Lo que selecciona **la** solución son las condiciones de frontera, y vienen en dos sabores que conviene no confundir nunca.',
            en: 'The differential equation alone has infinitely many solutions: for the bar, any $u(x)$ differing by a constant and a linear term still satisfies it. What selects *the* solution are the boundary conditions, and they come in two flavours you should never mix up.',
          },
        },
        {
          kind: 'math',
          id: 'form-bc-pair',
          name: { es: 'Condiciones esenciales y naturales', en: 'Essential and natural boundary conditions' },
          tex: '\\underbrace{u = \\bar{u} \\ \\text{ en } \\Gamma_u}_{\\text{esencial (Dirichlet)}} \\qquad\\qquad \\underbrace{EA\\,\\frac{\\dd u}{\\dd x} = \\bar{N} \\ \\text{ en } \\Gamma_t}_{\\text{natural (Neumann)}}',
          tags: ['boundary-conditions', 'strong-form'],
          caption: {
            es: 'La esencial impone el **valor** de la incógnita; la natural impone su **derivada**, es decir una fuerza. $\\Gamma_u$ y $\\Gamma_t$ cubren toda la frontera y no se solapan.',
            en: 'The essential one prescribes the **value** of the unknown; the natural one prescribes its **derivative**, i.e. a force. $\\Gamma_u$ and $\\Gamma_t$ cover the whole boundary and do not overlap.',
          },
          vars: [
            { sym: '\\bar{u}', desc: { es: 'Desplazamiento impuesto (a menudo cero)', en: 'Prescribed displacement (often zero)' }, unit: '\\mathrm{m}' },
            { sym: '\\bar{N}', desc: { es: 'Fuerza axial impuesta en el extremo', en: 'Prescribed axial force at the end' }, unit: '\\mathrm{N}' },
            { sym: '\\Gamma_u,\\ \\Gamma_t', desc: { es: 'Porciones de frontera con desplazamiento y con carga impuestos', en: 'Boundary portions with prescribed displacement and prescribed load' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Tipo', en: 'Type' },
            { es: 'Qué impone', en: 'What it prescribes' },
            { es: 'En elasticidad', en: 'In elasticity' },
            { es: 'En el software', en: 'In the software' },
          ],
          rows: [
            [
              { es: '**Esencial** (Dirichlet)', en: '**Essential** (Dirichlet)' },
              { es: 'El valor de la incógnita, $u = \\bar{u}$', en: 'The value of the unknown, $u = \\bar{u}$' },
              { es: 'Apoyos, empotramientos, desplazamiento impuesto', en: 'Supports, fixities, prescribed displacement' },
              { es: '*Fixed support*, *displacement*', en: '*Fixed support*, *displacement*' },
            ],
            [
              { es: '**Natural** (Neumann)', en: '**Natural** (Neumann)' },
              { es: 'La derivada, $\\vec{\\sigma}\\cdot\\vec{n} = \\bar{\\vec{t}}$', en: 'The derivative, $\\vec{\\sigma}\\cdot\\vec{n} = \\bar{\\vec{t}}$' },
              { es: 'Presiones, tracciones, superficies libres', en: 'Pressures, tractions, free surfaces' },
              { es: '*Pressure*, *force*, *traction*', en: '*Pressure*, *force*, *traction*' },
            ],
            [
              { es: '**Mixta** (Robin)', en: '**Mixed** (Robin)' },
              { es: 'Una combinación, $\\alpha u + \\beta u\' = \\gamma$', en: 'A combination, $\\alpha u + \\beta u\' = \\gamma$' },
              { es: 'Apoyo elástico, cimentación de Winkler', en: 'Elastic support, Winkler foundation' },
              { es: '*Elastic support*, *spring*', en: '*Elastic support*, *spring*' },
            ],
          ],
          caption: {
            es: 'La misma clasificación vale en térmico: temperatura impuesta es esencial, flujo de calor es natural y convección es Robin (Módulo 10).',
            en: 'The same classification holds in thermal problems: prescribed temperature is essential, heat flux is natural, and convection is Robin (Module 10).',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Los nombres no son arbitrarios', en: 'The names are not arbitrary' },
          text: {
            es: 'Se llaman **naturales** porque, al pasar a la forma débil, aparecen *solas* dentro de la formulación: no hay que imponerlas, salen del propio desarrollo. Las **esenciales**, en cambio, hay que imponerlas a mano sobre el espacio de funciones admisibles. Esa asimetría explica medio comportamiento de tu software — por ejemplo, por qué una cara libre no necesita que definas nada.',
            en: 'They are called **natural** because, when you move to the weak form, they appear *by themselves* inside the formulation: you never impose them, they fall out of the derivation. **Essential** conditions, by contrast, must be imposed by hand on the space of admissible functions. That asymmetry explains half of your software’s behaviour — for instance, why a free face needs no definition at all.',
          },
        },

        { kind: 'h', text: { es: '¿Cuántas condiciones hacen falta?', en: 'How many conditions are needed?' } },
        {
          kind: 'p',
          text: {
            es: 'Una ecuación de orden $2m$ necesita $2m$ condiciones de frontera, repartidas entre ambos extremos. Para la barra ($m = 1$) son dos; para una viga ($m = 2$, ecuación de cuarto orden) son cuatro, dos en cada extremo.',
            en: 'An equation of order $2m$ needs $2m$ boundary conditions, split between the ends. For the bar ($m = 1$) that is two; for a beam ($m = 2$, a fourth-order equation) it is four, two at each end.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: 'Se puede imponer **la esencial o la natural** en cada punto de la frontera, pero **nunca las dos a la vez**: fijar el desplazamiento *y* la fuerza en el mismo punto sobre-determina el problema. Si lo haces en un solver, o bien ignora una o bien falla.',
              en: 'At each boundary point you may impose **either the essential or the natural** condition, but **never both**: fixing displacement *and* force at the same point over-determines the problem. Do it in a solver and it will either ignore one or fail.',
            },
            {
              es: 'Hace falta **al menos una condición esencial** por cada movimiento de cuerpo rígido. Sin ella la solución queda indeterminada salvo una traslación — matemáticamente, el operador tiene núcleo no trivial.',
              en: 'You need **at least one essential condition** per rigid-body motion. Without it the solution is undetermined up to a translation — mathematically, the operator has a non-trivial null space.',
            },
            {
              es: 'Si **todas** las condiciones son naturales (problema de Neumann puro), la solución existe sólo si las cargas están en equilibrio global, y aun así es única salvo movimiento de cuerpo rígido.',
              en: 'If **all** conditions are natural (a pure Neumann problem), a solution exists only if the loads are in global equilibrium — and even then it is unique only up to rigid-body motion.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Aquí nace el «pivote nulo»', en: 'This is where “zero pivot” is born' },
          text: {
            es: 'El error de matriz singular que viste en el [Módulo 1](/learn/foundations/degrees-of-freedom) es exactamente el problema de Neumann puro, traducido al álgebra. No es un fallo del solver ni de la malla: es que el problema continuo que planteaste **no tiene solución única**. Ninguna cantidad de refinamiento lo arregla.',
            en: 'The singular-matrix error you met in [Module 1](/learn/foundations/degrees-of-freedom) is exactly the pure Neumann problem, translated into algebra. It is not a solver bug nor a mesh problem: the continuous problem you posed simply **has no unique solution**. No amount of refinement fixes it.',
          },
        },

        { kind: 'h', text: { es: 'La misma estructura en toda la física', en: 'The same structure across physics' } },
        {
          kind: 'p',
          text: {
            es: 'Antes de seguir, conviene ver que la barra no es un caso particular sino el representante de una familia enorme. Casi todos los problemas de campo estacionarios se escriben así:',
            en: 'Before moving on, it is worth seeing that the bar is not a special case but the representative of a huge family. Almost every steady field problem is written like this:',
          },
        },
        {
          kind: 'math',
          id: 'form-generic-bvp',
          name: { es: 'Problema de campo de segundo orden', en: 'Second-order field problem' },
          tex: '-\\frac{\\dd}{\\dd x}\\!\\left(k(x)\\,\\frac{\\dd \\phi}{\\dd x}\\right) = f(x) \\qquad\\text{o, en 3D,}\\qquad -\\nabla\\cdot\\left(k\\,\\nabla\\phi\\right) = f',
          tags: ['field-problem', 'strong-form', 'pde'],
          caption: {
            es: 'Un flujo proporcional a un gradiente, que se conserva. Cambia el nombre de $\\phi$, de $k$ y de $f$ según la física; la matemática — y el código — son idénticos.',
            en: 'A flux proportional to a gradient, which is conserved. The names of $\\phi$, $k$ and $f$ change with the physics; the mathematics — and the code — are identical.',
          },
          vars: [
            { sym: '\\phi', desc: { es: 'Variable de campo: desplazamiento, temperatura, potencial', en: 'Field variable: displacement, temperature, potential' }, unit: '-' },
            { sym: 'k', desc: { es: 'Propiedad del material: rigidez, conductividad, permeabilidad', en: 'Material property: stiffness, conductivity, permeability' }, unit: '-' },
            { sym: 'f', desc: { es: 'Fuente distribuida: carga, generación de calor, caudal', en: 'Distributed source: load, heat generation, flow rate' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Física', en: 'Physics' },
            { es: 'Variable φ', en: 'Variable φ' },
            { es: 'Propiedad k', en: 'Property k' },
            { es: 'Condición esencial', en: 'Essential condition' },
            { es: 'Condición natural', en: 'Natural condition' },
          ],
          rows: [
            [
              { es: 'Barra axial', en: 'Axial bar' },
              { es: 'Desplazamiento $u$', en: 'Displacement $u$' },
              { es: '$EA$', en: '$EA$' },
              { es: 'Apoyo', en: 'Support' },
              { es: 'Fuerza axial', en: 'Axial force' },
            ],
            [
              { es: 'Conducción de calor', en: 'Heat conduction' },
              { es: 'Temperatura $T$', en: 'Temperature $T$' },
              { es: 'Conductividad $\\kappa$', en: 'Conductivity $\\kappa$' },
              { es: 'Temperatura impuesta', en: 'Prescribed temperature' },
              { es: 'Flujo de calor', en: 'Heat flux' },
            ],
            [
              { es: 'Torsión de Saint-Venant', en: 'Saint-Venant torsion' },
              { es: 'Función de alabeo', en: 'Warping function' },
              { es: '$G$', en: '$G$' },
              { es: 'Contorno fijado', en: 'Fixed contour' },
              { es: 'Tensión tangencial', en: 'Shear stress' },
            ],
            [
              { es: 'Flujo en medio poroso', en: 'Porous-media flow' },
              { es: 'Carga hidráulica $h$', en: 'Hydraulic head $h$' },
              { es: 'Permeabilidad $K$', en: 'Permeability $K$' },
              { es: 'Nivel impuesto', en: 'Prescribed head' },
              { es: 'Caudal', en: 'Flow rate' },
            ],
            [
              { es: 'Electrostática', en: 'Electrostatics' },
              { es: 'Potencial $V$', en: 'Potential $V$' },
              { es: 'Permitividad $\\epsilon$', en: 'Permittivity $\\epsilon$' },
              { es: 'Voltaje impuesto', en: 'Prescribed voltage' },
              { es: 'Carga superficial', en: 'Surface charge' },
            ],
          ],
          caption: {
            es: 'Por eso un mismo código de elementos finitos resuelve estructuras, calor y campos: sólo cambian los nombres de las variables.',
            en: 'This is why one finite element code solves structures, heat and fields alike: only the variable names change.',
          },
        },

        { kind: 'h', text: { es: 'El callejón sin salida', en: 'The dead end' } },
        {
          kind: 'p',
          text: {
            es: 'Supón que quisieras resolver la forma fuerte numéricamente de forma directa, proponiendo una función aproximada $\\tilde{u}$ y pidiéndole que cumpla la ecuación. Te topas con dos muros.',
            en: 'Suppose you wanted to solve the strong form numerically head-on, proposing an approximate function $\\tilde{u}$ and asking it to satisfy the equation. You hit two walls.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Continuidad.** La ecuación contiene $u\'\'$. Tu función aproximada tiene que ser derivable dos veces en *todo* el dominio. Una interpolación lineal a trozos — justo lo que el MEF quiere usar — tiene un pico en cada nodo: su segunda derivada no existe ahí. Queda descalificada de entrada.',
              en: '**Continuity.** The equation contains $u\'\'$. Your approximate function must be twice differentiable across the *whole* domain. A piecewise-linear interpolation — exactly what FEM wants to use — has a kink at every node: its second derivative does not exist there. Disqualified from the start.',
            },
            {
              es: '**Exigencia puntual.** Pedir que se cumpla en cada uno de los infinitos puntos del dominio es imposible con un número finito de incógnitas. Hay que relajar «en todo punto» a algo más débil, pero que siga siendo equivalente.',
              en: '**Pointwise demand.** Asking it to hold at every one of infinitely many points is impossible with finitely many unknowns. “Everywhere” has to be relaxed to something weaker — yet still equivalent.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Las dos objeciones se resuelven con **un solo truco**, que además es el mismo que usabas en resistencia de materiales sin saberlo: multiplicar por una función e integrar por partes. Eso es [la forma débil](/learn/formulation/weak-form).',
            en: 'Both objections dissolve with **one single trick**, which happens to be the same one you were already using in strength of materials without knowing it: multiply by a function and integrate by parts. That is [the weak form](/learn/formulation/weak-form).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'weak-form',
      minutes: 22,
      title: { es: 'De la forma fuerte a la forma débil', en: 'From the strong form to the weak form' },
      summary: {
        es: 'Multiplicar por una función de peso, integrar y repartir una derivada mediante integración por partes. El paso que hace posible todo el MEF.',
        en: 'Multiply by a weight function, integrate, and shift one derivative across by integration by parts. The step that makes all of FEM possible.',
      },
      objectives: [
        {
          es: 'Derivar la forma débil de la barra paso a paso.',
          en: 'Derive the weak form of the bar step by step.',
        },
        {
          es: 'Explicar por qué la forma débil sólo exige continuidad $C^0$.',
          en: 'Explain why the weak form only requires $C^0$ continuity.',
        },
        {
          es: 'Ver cómo la condición natural aparece sola en el término de frontera.',
          en: 'See how the natural condition appears on its own in the boundary term.',
        },
        {
          es: 'Reconocer la forma débil como el principio de los trabajos virtuales.',
          en: 'Recognise the weak form as the principle of virtual work.',
        },
      ],
      keyTerms: ['weak-form', 'strong-form', 'weight-function', 'natural-bc'],
      exercises: ['ex-form-weak-bar'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La forma fuerte pide que el residuo sea cero en cada punto. La forma débil pide algo más modesto: que el residuo sea cero **en promedio ponderado**, para una familia suficientemente rica de pesos. Resulta que, si la familia de pesos es *arbitraria*, ambas exigencias son **exactamente equivalentes** — no se pierde nada.',
            en: 'The strong form demands the residual vanish at every point. The weak form asks something more modest: that the residual vanish **in a weighted average sense**, for a rich enough family of weights. It turns out that if the family of weights is *arbitrary*, both demands are **exactly equivalent** — nothing is lost.',
          },
        },

        { kind: 'h', text: { es: 'La derivación, paso a paso', en: 'The derivation, step by step' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Escribir el residuo', en: 'Write the residual' },
              text: {
                es: 'Si $u$ no es la solución exacta, al sustituirla en la ecuación de gobierno queda un sobrante: el **residuo** $R(x)$. La solución exacta es la única para la que $R \\equiv 0$.',
                en: 'If $u$ is not the exact solution, substituting it into the governing equation leaves a leftover: the **residual** $R(x)$. The exact solution is the only one for which $R \\equiv 0$.',
              },
              tex: 'R(x) = \\frac{\\dd}{\\dd x}\\!\\left(EA\\,\\frac{\\dd u}{\\dd x}\\right) + q(x)',
            },
            {
              title: { es: 'Multiplicar por una función de peso e integrar', en: 'Multiply by a weight function and integrate' },
              text: {
                es: 'Elegimos una función $w(x)$ **arbitraria**, salvo una condición: debe anularse donde el desplazamiento está impuesto. Multiplicamos e integramos sobre todo el dominio. Si esto vale para *toda* $w$ admisible, entonces $R \\equiv 0$ — es el lema fundamental del cálculo variacional.',
                en: 'Pick an **arbitrary** function $w(x)$, subject to one condition: it must vanish wherever the displacement is prescribed. Multiply and integrate over the whole domain. If this holds for *every* admissible $w$, then $R \\equiv 0$ — that is the fundamental lemma of the calculus of variations.',
              },
              tex: '\\int_0^L w(x)\\left[\\frac{\\dd}{\\dd x}\\!\\left(EA\\,\\frac{\\dd u}{\\dd x}\\right) + q\\right]\\dd x = 0',
            },
            {
              title: { es: 'Integrar por partes', en: 'Integrate by parts' },
              text: {
                es: 'Éste es **el** paso. Aplicamos $\\int w\\,(EAu\')\' \\dd x = \\left[w\\,EAu\'\\right]_0^L - \\int w\'\\,EAu\'\\,\\dd x$. Una derivada se traslada de $u$ a $w$: donde había $u\'\'$ ahora sólo hay $u\'$, y aparece un término de frontera de regalo.',
                en: 'This is **the** step. Apply $\\int w\\,(EAu\')\' \\dd x = \\left[w\\,EAu\'\\right]_0^L - \\int w\'\\,EAu\'\\,\\dd x$. One derivative moves from $u$ onto $w$: where there was $u\'\'$ there is now only $u\'$, and a boundary term appears as a bonus.',
              },
              tex: '\\left[w\\,EA\\frac{\\dd u}{\\dd x}\\right]_0^L - \\int_0^L \\frac{\\dd w}{\\dd x}\\,EA\\,\\frac{\\dd u}{\\dd x}\\,\\dd x + \\int_0^L w\\,q\\,\\dd x = 0',
            },
            {
              title: { es: 'Usar la condición de frontera', en: 'Use the boundary condition' },
              text: {
                es: 'En $x = 0$ el desplazamiento está impuesto, así que $w(0) = 0$ por construcción y ese extremo del corchete desaparece. En $x = L$ la condición natural dice $EA\\,u\'(L) = \\bar{N}$, y la fuerza del extremo entra directamente en la ecuación. **La condición natural se incorporó sola.**',
                en: 'At $x = 0$ the displacement is prescribed, so $w(0) = 0$ by construction and that end of the bracket vanishes. At $x = L$ the natural condition says $EA\\,u\'(L) = \\bar{N}$, and the end force enters the equation directly. **The natural condition built itself in.**',
              },
              tex: '\\left[w\\,EA\\frac{\\dd u}{\\dd x}\\right]_0^L = w(L)\\,\\bar{N}',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Reordenando queda la **forma débil** de la barra, que es la ecuación sobre la que se construye todo lo que viene después:',
            en: 'Rearranging gives the **weak form** of the bar, the equation everything that follows is built on:',
          },
        },
        {
          kind: 'math',
          id: 'form-weak-form',
          name: { es: 'Forma débil de la barra axial', en: 'Weak form of the axial bar' },
          tex: '\\int_0^L \\frac{\\dd w}{\\dd x}\\,EA\\,\\frac{\\dd u}{\\dd x}\\,\\dd x \\;=\\; \\int_0^L w\\,q\\,\\dd x \\;+\\; w(L)\\,\\bar{N} \\qquad \\forall\\, w \\text{ admisible}',
          tags: ['weak-form', 'bar', 'variational'],
          caption: {
            es: 'Izquierda: **trabajo interno**, bilineal y simétrica en $u$ y $w$ — de ahí saldrá una matriz de rigidez simétrica. Derecha: **trabajo externo** de las cargas distribuidas y puntuales.',
            en: 'Left: **internal work**, bilinear and symmetric in $u$ and $w$ — this is where a symmetric stiffness matrix comes from. Right: **external work** of the distributed and point loads.',
          },
          vars: [
            { sym: 'u', desc: { es: 'Función de prueba (*trial*): la solución buscada', en: 'Trial function: the solution sought' }, unit: '\\mathrm{m}' },
            { sym: 'w', desc: { es: 'Función de peso (*test*), arbitraria y nula en $\\Gamma_u$', en: 'Weight (test) function, arbitrary and zero on $\\Gamma_u$' }, unit: '-' },
            { sym: '\\bar{N}', desc: { es: 'Fuerza axial aplicada en el extremo libre', en: 'Axial force applied at the free end' }, unit: '\\mathrm{N}' },
          ],
        },
        { kind: 'figure', diagram: 'strong-weak-form', caption: {
          es: 'La forma fuerte exige una curva suave que cumpla la ecuación punto a punto. La débil admite una poligonal con picos en los nodos: su derivada es constante a trozos, y eso es todo lo que la integral necesita.',
          en: 'The strong form demands a smooth curve satisfying the equation point by point. The weak form accepts a polyline with kinks at the nodes: its derivative is piecewise constant, and that is all the integral needs.',
        } },

        { kind: 'h', text: { es: 'Qué ganamos exactamente', en: 'Exactly what we gained' } },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Forma fuerte', en: 'Strong form' },
            { es: 'Forma débil', en: 'Weak form' },
          ],
          rows: [
            [
              { es: 'Derivada máxima sobre $u$', en: 'Highest derivative on $u$' },
              { es: '$u\'\'$ — segunda', en: '$u\'\'$ — second' },
              { es: '$u\'$ — primera', en: '$u\'$ — first' },
            ],
            [
              { es: 'Continuidad exigida', en: 'Continuity required' },
              { es: '$C^1$ (derivada continua)', en: '$C^1$ (continuous derivative)' },
              { es: '$C^0$ (sólo la función continua)', en: '$C^0$ (function continuous only)' },
            ],
            [
              { es: 'Cómo se cumple', en: 'How it is satisfied' },
              { es: 'En cada punto', en: 'At every point' },
              { es: 'En promedio ponderado', en: 'In a weighted average' },
            ],
            [
              { es: 'Condición natural', en: 'Natural condition' },
              { es: 'Hay que imponerla aparte', en: 'Must be imposed separately' },
              { es: 'Aparece sola en el desarrollo', en: 'Appears by itself in the derivation' },
            ],
            [
              { es: 'Condición esencial', en: 'Essential condition' },
              { es: 'Se impone', en: 'Imposed' },
              { es: 'Se impone igual, sobre $u$ y sobre $w$', en: 'Still imposed, on both $u$ and $w$' },
            ],
            [
              { es: 'Admite interpolación lineal a trozos', en: 'Admits piecewise-linear interpolation' },
              { es: 'No', en: 'No' },
              { es: 'Sí — y ahí está todo el MEF', en: 'Yes — and that is the whole of FEM' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Por qué baja el requisito de continuidad', en: 'Why the continuity requirement drops' },
          text: {
            es: 'Una función «sombrero» lineal a trozos tiene derivada **escalonada**: discontinua, pero perfectamente integrable. Su segunda derivada sería una delta de Dirac — infinita — y por eso la forma fuerte la rechaza. La forma débil sólo necesita que $\\int (u\')^2\\,\\dd x$ sea finita, y lo es. **La integral tolera lo que la derivada puntual no.**',
            en: 'A piecewise-linear “hat” function has a **step** derivative: discontinuous, but perfectly integrable. Its second derivative would be a Dirac delta — infinite — which is why the strong form rejects it. The weak form only needs $\\int (u\')^2\\,\\dd x$ to be finite, and it is. **The integral tolerates what the pointwise derivative cannot.**',
          },
        },
        {
          kind: 'math',
          id: 'form-admissible-space',
          name: { es: 'Espacio de funciones admisibles', en: 'Space of admissible functions' },
          tex: 'u \\in \\mathcal{U} = \\left\\{ u \\ \\Big|\\ \\int_\\Omega \\left(\\nabla u\\right)^2 \\dd\\Omega < \\infty,\\ \\ u = \\bar{u} \\text{ en } \\Gamma_u \\right\\}',
          tags: ['weak-form', 'functional-analysis'],
          caption: {
            es: 'El espacio $H^1$: funciones de **energía finita**. Es el espacio natural del MEF, y las poligonales continuas pertenecen a él. $w$ vive en el mismo espacio pero con $w = 0$ en $\\Gamma_u$.',
            en: 'The space $H^1$: functions of **finite energy**. It is the natural home of FEM, and continuous polylines belong to it. $w$ lives in the same space but with $w = 0$ on $\\Gamma_u$.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Las vigas son otra historia', en: 'Beams are a different story' },
          text: {
            es: 'La ecuación de la viga de Euler–Bernoulli es de cuarto orden, $EI\\,v^{(4)} = p$. Integrando por partes **dos veces** queda $\\int EI\\,v\'\'\\,w\'\'\\,\\dd x$: todavía con segundas derivadas. Por eso los elementos de viga clásicos exigen continuidad $C^1$ — deben compartir con sus vecinos el desplazamiento **y** el giro — y por eso sus funciones de forma son polinomios de Hermite cúbicos y no rectas (Módulo 4).',
            en: 'The Euler–Bernoulli beam equation is fourth order, $EI\\,v^{(4)} = p$. Integrating by parts **twice** leaves $\\int EI\\,v\'\'\\,w\'\'\\,\\dd x$: still second derivatives. That is why classical beam elements require $C^1$ continuity — they must share displacement **and** rotation with their neighbours — and why their shape functions are cubic Hermite polynomials rather than straight lines (Module 4).',
          },
        },

        { kind: 'h', text: { es: 'La forma débil en 3D son los trabajos virtuales', en: 'The 3-D weak form is virtual work' } },
        {
          kind: 'p',
          text: {
            es: 'Repitiendo exactamente el mismo procedimiento sobre la ecuación de equilibrio tridimensional — multiplicar por un campo vectorial de peso, integrar sobre $\\Omega$ y aplicar el teorema de la divergencia en lugar de la integración por partes — se llega a:',
            en: 'Repeating exactly the same procedure on the three-dimensional equilibrium equation — multiply by a vector weight field, integrate over $\\Omega$ and apply the divergence theorem instead of integration by parts — leads to:',
          },
        },
        {
          kind: 'math',
          id: 'form-weak-form-3d',
          name: { es: 'Forma débil de la elastostática', en: 'Weak form of elastostatics' },
          tex: '\\int_\\Omega \\vec{\\varepsilon}(\\vec{w})\\T\\,\\mat{D}\\,\\vec{\\varepsilon}(\\vec{u})\\,\\dd\\Omega \\;=\\; \\int_\\Omega \\vec{w}\\T\\vec{b}\\,\\dd\\Omega \\;+\\; \\int_{\\Gamma_t} \\vec{w}\\T\\bar{\\vec{t}}\\,\\dd\\Gamma',
          tags: ['weak-form', 'elasticity', 'virtual-work'],
          caption: {
            es: 'La ecuación madre del MEF estructural. Toda matriz de rigidez de todo elemento de todo código comercial sale de aquí.',
            en: 'The parent equation of structural FEM. Every stiffness matrix of every element in every commercial code comes from here.',
          },
          vars: [
            { sym: '\\vec{w}', desc: { es: 'Campo de pesos = desplazamiento virtual', en: 'Weight field = virtual displacement' }, unit: '\\mathrm{m}' },
            { sym: '\\vec{\\varepsilon}(\\vec{w})', desc: { es: 'Deformación virtual asociada a $\\vec{w}$', en: 'Virtual strain associated with $\\vec{w}$' }, unit: '-' },
            { sym: '\\bar{\\vec{t}}', desc: { es: 'Tracción impuesta sobre $\\Gamma_t$', en: 'Prescribed traction on $\\Gamma_t$' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Ya conocías esta ecuación', en: 'You already knew this equation' },
          text: {
            es: 'Interpreta $\\vec{w}$ como un **desplazamiento virtual** $\\delta\\vec{u}$: un movimiento imaginario, pequeño y compatible con los apoyos. Entonces la ecuación dice *trabajo virtual interno = trabajo virtual externo*. Es el **principio de los trabajos virtuales** que usabas en estructuras, y es literalmente la forma débil. El MEF no inventó nada nuevo: lo discretizó.',
            en: 'Read $\\vec{w}$ as a **virtual displacement** $\\delta\\vec{u}$: an imaginary, small motion compatible with the supports. The equation then says *internal virtual work = external virtual work*. That is the **principle of virtual work** you used in structures, and it is literally the weak form. FEM invented nothing new: it discretised it.',
          },
        },

        { kind: 'h', text: { es: 'Tres consecuencias prácticas', en: 'Three practical consequences' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Una cara libre no se define.** Si no asignas nada a una superficie, el término $\\int_{\\Gamma_t}\\vec{w}\\T\\bar{\\vec{t}}\\,\\dd\\Gamma$ vale cero y la superficie queda *automáticamente* libre de tracciones. En la literatura se la llama *do-nothing boundary condition*, y es el motivo de que sólo tengas que definir las caras cargadas.',
              en: '**A free face needs no definition.** If you assign nothing to a surface, the term $\\int_{\\Gamma_t}\\vec{w}\\T\\bar{\\vec{t}}\\,\\dd\\Gamma$ is zero and the surface is *automatically* traction-free. The literature calls it the “do-nothing” boundary condition, and it is why you only ever define the loaded faces.',
            },
            {
              es: '**Las cargas nunca se imponen, se integran.** Una presión no se aplica a un nodo: se convierte en fuerzas nodales equivalentes mediante esa integral. Lo veremos con número y sorpresa en la sesión de la [matriz de rigidez](/learn/formulation/element-stiffness-matrix).',
              en: '**Loads are never imposed, they are integrated.** A pressure is not applied to a node: it is turned into equivalent nodal forces by that integral. We will see it with numbers, and a surprise, in the [element stiffness](/learn/formulation/element-stiffness-matrix) session.',
            },
            {
              es: '**La simetría de $[K]$ está aquí.** El miembro izquierdo trata a $\\vec{u}$ y $\\vec{w}$ de forma idéntica. Esa simetría de la forma bilineal, heredada de que $\\mat{D}$ es simétrica, se transmite intacta a la matriz de rigidez.',
              en: '**The symmetry of $[K]$ lives here.** The left-hand side treats $\\vec{u}$ and $\\vec{w}$ identically. That symmetry of the bilinear form, inherited from the symmetry of $\\mat{D}$, passes untouched into the stiffness matrix.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error conceptual más repetido', en: 'The most repeated conceptual error' },
          text: {
            es: 'La forma débil **no es una aproximación**. Es exactamente equivalente a la fuerte si $w$ es arbitraria. La aproximación llega después, cuando restringimos $u$ y $w$ a un espacio de dimensión finita — las funciones de forma. Confundir ambos pasos lleva a creer que el MEF «suaviza la física», y no es así: el MEF restringe el espacio de soluciones, no la física.',
            en: 'The weak form **is not an approximation**. It is exactly equivalent to the strong form as long as $w$ is arbitrary. The approximation comes later, when we restrict $u$ and $w$ to a finite-dimensional space — the shape functions. Conflating the two steps leads people to believe FEM “smooths the physics”, which it does not: FEM restricts the solution space, not the physics.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Queda una pregunta abierta: ¿qué funciones de peso $w$ elegimos cuando pasemos a dimensión finita? Hay varias respuestas razonables, y una que gana. Es [el método de Galerkin](/learn/formulation/weighted-residuals).',
            en: 'One question is still open: which weight functions $w$ do we choose once we go finite-dimensional? There are several reasonable answers, and one that wins. That is [the Galerkin method](/learn/formulation/weighted-residuals).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'weighted-residuals',
      minutes: 20,
      title: { es: 'Residuos ponderados y el método de Galerkin', en: 'Weighted residuals and the Galerkin method' },
      summary: {
        es: 'La familia de métodos que genera el MEF, y por qué Galerkin elige las funciones de peso iguales a las de forma. Con un ejemplo resuelto de una línea.',
        en: 'The family of methods that produces FEM, and why Galerkin takes the weight functions equal to the shape functions. With a one-line worked example.',
      },
      objectives: [
        { es: 'Plantear un método de residuos ponderados genérico.', en: 'Set up a generic weighted-residual method.' },
        { es: 'Comparar colocación, subdominios, mínimos cuadrados y Galerkin.', en: 'Compare collocation, subdomain, least squares and Galerkin.' },
        { es: 'Justificar la elección de Galerkin por simetría y optimalidad.', en: 'Justify the Galerkin choice by symmetry and optimality.' },
        { es: 'Resolver un problema de barra con una sola función de prueba.', en: 'Solve a bar problem with a single trial function.' },
      ],
      keyTerms: ['weighted-residuals', 'galerkin-method', 'weight-function'],
      exercises: ['ex-form-weak-bar'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La forma débil admite cualquier $w$. Para resolverla numéricamente hay que elegir un conjunto **finito** de funciones de peso, y esa elección define el método. El MEF es un miembro de esa familia: el que elige Galerkin.',
            en: 'The weak form admits any $w$. To solve it numerically you must choose a **finite** set of weight functions, and that choice defines the method. FEM is one member of that family: the one that chooses Galerkin.',
          },
        },

        { kind: 'h', text: { es: 'El planteamiento general', en: 'The general setup' } },
        {
          kind: 'p',
          text: {
            es: 'Se propone una **función de prueba** como combinación lineal de funciones conocidas con coeficientes desconocidos:',
            en: 'We propose a **trial function** as a linear combination of known functions with unknown coefficients:',
          },
        },
        {
          kind: 'math',
          id: 'form-trial-expansion',
          name: { es: 'Función de prueba aproximada', en: 'Approximate trial function' },
          tex: '\\tilde{u}(x) = \\sum_{j=1}^{n} a_j\\,\\phi_j(x)',
          tags: ['weighted-residuals', 'approximation'],
          caption: {
            es: 'Las $\\phi_j$ las eliges tú y son conocidas; los $a_j$ son las incógnitas. En el MEF las $\\phi_j$ serán las funciones de forma y los $a_j$ los desplazamientos nodales.',
            en: 'You choose the $\\phi_j$ and they are known; the $a_j$ are the unknowns. In FEM the $\\phi_j$ become the shape functions and the $a_j$ the nodal displacements.',
          },
          vars: [
            { sym: '\\phi_j', desc: { es: 'Funciones base conocidas, linealmente independientes', en: 'Known, linearly independent basis functions' }, unit: '-' },
            { sym: 'a_j', desc: { es: 'Coeficientes a determinar — $n$ incógnitas', en: 'Coefficients to be determined — $n$ unknowns' }, unit: '\\mathrm{m}' },
            { sym: 'n', desc: { es: 'Dimensión del espacio de aproximación', en: 'Dimension of the approximation space' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Como $\\tilde{u}$ casi nunca es la solución exacta, deja un residuo. Lo que hace el método es **obligar al residuo a ser ortogonal a $n$ funciones de peso**, lo que da $n$ ecuaciones para $n$ incógnitas:',
            en: 'Since $\\tilde{u}$ is almost never the exact solution, it leaves a residual. What the method does is **force the residual to be orthogonal to $n$ weight functions**, giving $n$ equations for $n$ unknowns:',
          },
        },
        {
          kind: 'math',
          id: 'form-weighted-residuals',
          name: { es: 'Método de los residuos ponderados', en: 'Method of weighted residuals' },
          tex: '\\int_\\Omega W_i(x)\\,R(x)\\,\\dd\\Omega = 0 \\qquad i = 1,\\dots,n',
          tags: ['weighted-residuals', 'galerkin'],
          caption: {
            es: 'No se pide $R = 0$, se pide que $R$ sea **ortogonal** a cada función de peso. Cada elección de $W_i$ da un método numérico distinto.',
            en: 'We do not ask $R = 0$; we ask that $R$ be **orthogonal** to each weight function. Each choice of $W_i$ yields a different numerical method.',
          },
          vars: [
            { sym: 'R', desc: { es: 'Residuo de la ecuación de gobierno con $\\tilde{u}$', en: 'Residual of the governing equation with $\\tilde{u}$' }, unit: '-' },
            { sym: 'W_i', desc: { es: 'Función de peso $i$-ésima', en: '$i$-th weight function' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Las cuatro elecciones clásicas', en: 'The four classical choices' } },
        {
          kind: 'table',
          head: [
            { es: 'Método', en: 'Method' },
            { es: 'Función de peso Wᵢ', en: 'Weight function Wᵢ' },
            { es: 'Qué impone', en: 'What it enforces' },
            { es: 'Veredicto', en: 'Verdict' },
          ],
          rows: [
            [
              { es: '**Colocación**', en: '**Collocation**' },
              { es: '$\\delta(x - x_i)$ (delta de Dirac)', en: '$\\delta(x - x_i)$ (Dirac delta)' },
              { es: 'Residuo nulo en $n$ puntos elegidos', en: 'Zero residual at $n$ chosen points' },
              { es: 'Trivial de programar; muy sensible a dónde pongas los puntos', en: 'Trivial to code; very sensitive to where you put the points' },
            ],
            [
              { es: '**Subdominios**', en: '**Subdomain**' },
              { es: '$1$ dentro de $\\Omega_i$, $0$ fuera', en: '$1$ inside $\\Omega_i$, $0$ outside' },
              { es: 'Residuo de media nula en cada subdominio', en: 'Zero mean residual over each subdomain' },
              { es: 'Es el germen del método de **volúmenes finitos**', en: 'It is the seed of the **finite volume** method' },
            ],
            [
              { es: '**Mínimos cuadrados**', en: '**Least squares**' },
              { es: '$\\partial R / \\partial a_i$', en: '$\\partial R / \\partial a_i$' },
              { es: 'Minimiza $\\int R^2\\,\\dd\\Omega$', en: 'Minimises $\\int R^2\\,\\dd\\Omega$' },
              { es: 'Siempre simétrico y definido positivo, pero duplica el orden de derivación', en: 'Always symmetric positive definite, but doubles the differentiation order' },
            ],
            [
              { es: '**Galerkin**', en: '**Galerkin**' },
              { es: '$W_i = \\phi_i$ — ¡las mismas funciones base!', en: '$W_i = \\phi_i$ — the very same basis functions!' },
              { es: 'Residuo ortogonal al espacio de aproximación', en: 'Residual orthogonal to the approximation space' },
              { es: '**El que usa el MEF.** Simétrico y óptimo en energía', en: '**The one FEM uses.** Symmetric and energy-optimal' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Galerkin: la elección', en: 'Galerkin: the choice' } },
        {
          kind: 'math',
          id: 'form-galerkin',
          name: { es: 'Elección de Galerkin', en: 'Galerkin choice' },
          tex: 'W_i(x) \\;=\\; \\phi_i(x) \\qquad\\Longrightarrow\\qquad \\int_\\Omega \\phi_i\\,R\\,\\dd\\Omega = 0 \\quad i = 1,\\dots,n',
          tags: ['galerkin', 'weighted-residuals'],
          caption: {
            es: 'Las funciones de peso son las mismas que las funciones de prueba. En el MEF esto significa: **las funciones de peso son las funciones de forma**.',
            en: 'The weight functions are the same as the trial functions. In FEM this means: **the weight functions are the shape functions**.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Parece una elección arbitraria, casi perezosa. No lo es. Tiene tres justificaciones, y las tres importan en la práctica.',
            en: 'It looks arbitrary, almost lazy. It is not. There are three justifications, and all three matter in practice.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Simetría.** Si $u$ y $w$ se expanden en la *misma* base, la forma bilineal $\\int w\'\\,EA\\,u\'\\,\\dd x$ produce una matriz con $K_{ij} = K_{ji}$. Eso ahorra la mitad de la memoria, permite factorización de Cholesky y garantiza autovalores reales en análisis modal (Módulo 7). Cualquier otra elección rompe la simetría.',
              en: '**Symmetry.** If $u$ and $w$ are expanded in the *same* basis, the bilinear form $\\int w\'\\,EA\\,u\'\\,\\dd x$ produces a matrix with $K_{ij} = K_{ji}$. That halves the memory, enables Cholesky factorisation and guarantees real eigenvalues in modal analysis (Module 7). Any other choice destroys symmetry.',
            },
            {
              es: '**Optimalidad.** Para operadores autoadjuntos — elasticidad, conducción, todo lo que tiene un principio variacional — la solución de Galerkin es la **mejor aproximación posible** dentro del espacio elegido, medida en la norma de energía. Ninguna otra combinación de las mismas $\\phi_j$ se acerca más.',
              en: '**Optimality.** For self-adjoint operators — elasticity, conduction, anything with a variational principle — the Galerkin solution is the **best possible approximation** within the chosen space, measured in the energy norm. No other combination of the same $\\phi_j$ gets closer.',
            },
            {
              es: '**Equivalencia variacional.** Galerkin coincide exactamente con minimizar la energía potencial. Es la conexión que veremos en [la próxima sesión](/learn/formulation/minimum-potential-energy), y da una lectura física a cada operación algebraica.',
              en: '**Variational equivalence.** Galerkin coincides exactly with minimising potential energy. That is the connection we take up in [the next session](/learn/formulation/minimum-potential-energy), and it gives a physical reading to every algebraic operation.',
            },
          ],
        },
        {
          kind: 'math',
          id: 'form-galerkin-orthogonality',
          name: { es: 'Ortogonalidad de Galerkin', en: 'Galerkin orthogonality' },
          tex: 'a\\!\\left(u - u_h,\\; v_h\\right) = 0 \\qquad \\forall\\, v_h \\in \\mathcal{V}_h',
          tags: ['galerkin', 'error', 'convergence'],
          caption: {
            es: 'El **error** $u - u_h$ es ortogonal, en energía, a todo el espacio de elementos finitos. Geométricamente: la solución MEF es la proyección ortogonal de la solución exacta sobre el espacio de la malla.',
            en: 'The **error** $u - u_h$ is orthogonal, in energy, to the entire finite element space. Geometrically: the FEM solution is the orthogonal projection of the exact solution onto the mesh space.',
          },
          vars: [
            { sym: 'a(\\cdot,\\cdot)', desc: { es: 'Forma bilineal de energía, $\\int \\nabla v\\T \\mat{D} \\nabla u\\,\\dd\\Omega$', en: 'Energy bilinear form, $\\int \\nabla v\\T \\mat{D} \\nabla u\\,\\dd\\Omega$' }, unit: '-' },
            { sym: 'u_h', desc: { es: 'Solución de elementos finitos', en: 'Finite element solution' }, unit: '\\mathrm{m}' },
            { sym: '\\mathcal{V}_h', desc: { es: 'Espacio generado por las funciones de forma de la malla', en: 'Space spanned by the mesh shape functions' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Esta propiedad es la raíz matemática de todo el comportamiento de convergencia que verás en el Módulo 5. Si la solución exacta *pertenece* al espacio de la malla, el error es cero: por eso una barra con carga puntual sale exacta con un solo elemento lineal. Si no pertenece, el MEF te da lo más cerca que ese espacio permite estar.',
            en: 'This property is the mathematical root of all the convergence behaviour you will meet in Module 5. If the exact solution *belongs* to the mesh space, the error is zero: that is why a bar with an end load comes out exact with a single linear element. If it does not belong, FEM gives you the closest that space allows.',
          },
        },

        { kind: 'h', text: { es: 'Galerkin con una sola función: la barra con peso propio', en: 'Galerkin with one function: a bar under self-weight' } },
        {
          kind: 'p',
          text: {
            es: 'Un ejemplo completo en cinco líneas, sin mallas todavía. Barra empotrada en $x = 0$, libre en $x = L$, carga distribuida uniforme $q$, rigidez $EA$ constante. Solución exacta: $u(x) = \\frac{q}{EA}\\left(Lx - \\frac{x^2}{2}\\right)$.',
            en: 'A complete example in five lines, with no mesh yet. Bar fixed at $x = 0$, free at $x = L$, uniform distributed load $q$, constant $EA$. Exact solution: $u(x) = \\frac{q}{EA}\\left(Lx - \\frac{x^2}{2}\\right)$.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Elegir la función de prueba', en: 'Choose the trial function' },
              text: {
                es: 'Una sola función, lo más pobre posible: $\\phi_1 = x$. Cumple la condición esencial $u(0) = 0$, que es obligatorio. Es, ni más ni menos, **un elemento lineal de dos nodos**.',
                en: 'A single function, as poor as it gets: $\\phi_1 = x$. It satisfies the essential condition $u(0) = 0$, which is mandatory. It is, neither more nor less, **a two-node linear element**.',
              },
              tex: '\\tilde{u}(x) = a_1\\,x, \\qquad \\tilde{u}\' = a_1',
            },
            {
              title: { es: 'Función de peso por Galerkin', en: 'Galerkin weight function' },
              text: {
                es: 'La misma: $w = \\phi_1 = x$, luego $w\' = 1$. Observa que $w(0) = 0$ automáticamente, como exige la forma débil.',
                en: 'The same: $w = \\phi_1 = x$, so $w\' = 1$. Note $w(0) = 0$ automatically, as the weak form requires.',
              },
            },
            {
              title: { es: 'Sustituir en la forma débil', en: 'Substitute into the weak form' },
              text: {
                es: 'No hay fuerza en el extremo, así que el término de frontera es nulo. Las dos integrales son elementales.',
                en: 'There is no end force, so the boundary term vanishes. Both integrals are elementary.',
              },
              tex: '\\int_0^L (1)\\,EA\\,(a_1)\\,\\dd x = \\int_0^L q\\,x\\,\\dd x \\;\\Longrightarrow\\; EA\\,a_1\\,L = \\frac{qL^2}{2}',
            },
            {
              title: { es: 'Resolver', en: 'Solve' },
              text: {
                es: 'Una ecuación, una incógnita.',
                en: 'One equation, one unknown.',
              },
              tex: 'a_1 = \\frac{qL}{2EA} \\qquad\\Longrightarrow\\qquad \\tilde{u}(x) = \\frac{qL}{2EA}\\,x',
            },
            {
              title: { es: 'Comparar con la solución exacta', en: 'Compare with the exact solution' },
              text: {
                es: 'En el extremo: $\\tilde{u}(L) = qL^2/(2EA)$, que es **exactamente** el valor real. Pero el esfuerzo aproximado es constante, $\\sigma = E a_1 = qL/2$, mientras que el real varía linealmente de $qL/A$ a cero. El valor aproximado es la **media** del real.',
                en: 'At the end: $\\tilde{u}(L) = qL^2/(2EA)$, which is **exactly** the true value. But the approximate stress is constant, $\\sigma = E a_1 = qL/2$, whereas the true one varies linearly from $qL/A$ down to zero. The approximate value is the **average** of the true one.',
              },
              tex: '\\tilde{u}(L) = \\frac{qL^2}{2EA} = u_{\\text{exacta}}(L) \\qquad\\text{pero}\\qquad \\tilde{\\sigma} = \\frac{qL}{2} \\neq \\sigma(x)',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Lo que acabas de ver, en pequeño', en: 'What you just saw, in miniature' },
          text: {
            es: 'Dos hechos centrales del MEF aparecen ya en este ejemplo de juguete. Primero: **los desplazamientos nodales son mucho más precisos que el campo interior** — aquí son exactos. En 1D esto es un teorema (superconvergencia nodal), y en 2D y 3D sigue siendo cierto en tendencia. Segundo: **el esfuerzo del elemento es una media**, no un valor puntual, y por eso aparece discontinuo entre elementos y necesita promediarse en los nodos.',
            en: 'Two central facts of FEM already show up in this toy example. First: **nodal displacements are far more accurate than the interior field** — here they are exact. In 1-D this is a theorem (nodal superconvergence), and in 2-D and 3-D it still holds as a trend. Second: **element stress is an average**, not a point value, which is why it comes out discontinuous between elements and needs nodal averaging.',
          },
        },

        { kind: 'h', text: { es: 'Cuándo Galerkin deja de ser la mejor opción', en: 'When Galerkin stops being the best choice' } },
        {
          kind: 'p',
          text: {
            es: 'La optimalidad de Galerkin depende de que el operador sea **autoadjunto**. Elasticidad, conducción y difusión lo son. La convección no: el término $\\rho c\\,\\vec{v}\\cdot\\nabla T$ es antisimétrico, y con él Galerkin puro produce oscilaciones espurias cuando la convección domina sobre la difusión.',
            en: 'Galerkin optimality depends on the operator being **self-adjoint**. Elasticity, conduction and diffusion are. Convection is not: the term $\\rho c\\,\\vec{v}\\cdot\\nabla T$ is antisymmetric, and with it plain Galerkin produces spurious oscillations once convection dominates diffusion.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          text: {
            es: 'Para esos casos se usa **Petrov–Galerkin**: funciones de peso distintas de las de forma, sesgadas aguas arriba. La variante estándar es SUPG (*streamline-upwind Petrov–Galerkin*), y es lo que hay detrás de casi todo el MEF aplicado a fluidos (Módulo 12). Si alguna vez ves oscilaciones en diente de sierra en un campo de temperaturas con flujo, el culpable es exactamente éste.',
            en: 'For those cases one uses **Petrov–Galerkin**: weight functions different from the shape functions, biased upstream. The standard variant is SUPG (streamline-upwind Petrov–Galerkin), and it sits behind nearly all FEM applied to fluids (Module 12). If you ever see saw-tooth oscillations in a temperature field with flow, this is exactly the culprit.',
          },
        },
      ],
    },
    // =======================================================================
    {
      id: 'minimum-potential-energy',
      minutes: 20,
      title: { es: 'El principio de energía potencial mínima', en: 'The principle of minimum potential energy' },
      summary: {
        es: 'El mismo MEF, por el camino de la energía. De aquí salen la simetría de la matriz de rigidez, su positividad y la razón de que una malla gruesa salga siempre demasiado rígida.',
        en: 'The same FEM, by the energy road. This is where the symmetry of the stiffness matrix, its positive-definiteness and the reason a coarse mesh always comes out too stiff all come from.',
      },
      objectives: [
        { es: 'Escribir la energía potencial total de un sólido elástico.', en: 'Write the total potential energy of an elastic solid.' },
        { es: 'Demostrar que hacerla estacionaria devuelve la forma débil.', en: 'Show that making it stationary recovers the weak form.' },
        { es: 'Aplicar el método de Rayleigh–Ritz y reconocerlo en el MEF.', en: 'Apply the Rayleigh–Ritz method and recognise it inside FEM.' },
        { es: 'Explicar por qué el MEF converge por debajo en desplazamientos.', en: 'Explain why FEM converges from below in displacements.' },
      ],
      keyTerms: ['potential-energy', 'rayleigh-ritz', 'weak-form', 'element-stiffness'],
      exercises: ['ex-form-bar-stiffness'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Hay dos caminos para llegar al MEF, y ambos terminan en la misma ecuación. El de Galerkin es más general: sirve para cualquier ecuación diferencial, tenga o no sentido energético. El de la energía es más limitado pero **mucho más intuitivo**, y es el que explica la mayoría de las rarezas prácticas que encontrarás en el software.',
            en: 'There are two roads to FEM and both end at the same equation. The Galerkin road is more general: it works for any differential equation, energetic or not. The energy road is narrower but **far more intuitive**, and it explains most of the practical oddities you will meet in the software.',
          },
        },

        { kind: 'h', text: { es: 'La energía potencial total', en: 'Total potential energy' } },
        {
          kind: 'p',
          text: {
            es: 'Un sólido cargado almacena energía al deformarse y, a la vez, las cargas pierden potencial al desplazarse. La diferencia entre ambas es la energía potencial total:',
            en: 'A loaded solid stores energy as it deforms while the loads lose potential as they move. The difference between the two is the total potential energy:',
          },
        },
        {
          kind: 'math',
          id: 'form-potential-energy',
          name: { es: 'Energía potencial total', en: 'Total potential energy' },
          tex: '\\Pi(\\vec{u}) \\;=\\; \\underbrace{\\frac{1}{2}\\int_\\Omega \\vec{\\varepsilon}\\T\\mat{D}\\,\\vec{\\varepsilon}\\,\\dd\\Omega}_{U:\\ \\text{energía de deformación}} \\;-\\; \\underbrace{\\int_\\Omega \\vec{u}\\T\\vec{b}\\,\\dd\\Omega - \\int_{\\Gamma_t}\\vec{u}\\T\\bar{\\vec{t}}\\,\\dd\\Gamma}_{W:\\ \\text{trabajo de las cargas}}',
          tags: ['energy', 'variational', 'elasticity'],
          caption: {
            es: '$\\Pi$ es un **funcional**: come una función ($\\vec{u}$) y devuelve un número (joules). El factor $\\tfrac{1}{2}$ aparece en $U$ porque la carga crece gradualmente; en $W$ no, porque las cargas externas ya están aplicadas por completo.',
            en: '$\\Pi$ is a **functional**: it eats a function ($\\vec{u}$) and returns a number (joules). The factor $\\tfrac{1}{2}$ appears in $U$ because the load builds up gradually; it does not appear in $W$, because the external loads are already fully applied.',
          },
          vars: [
            { sym: '\\Pi', desc: { es: 'Energía potencial total del sistema', en: 'Total potential energy of the system' }, unit: '\\mathrm{J}' },
            { sym: 'U', desc: { es: 'Energía de deformación elástica almacenada', en: 'Stored elastic strain energy' }, unit: '\\mathrm{J}' },
            { sym: 'W', desc: { es: 'Trabajo realizado por las cargas aplicadas', en: 'Work done by the applied loads' }, unit: '\\mathrm{J}' },
          ],
        },
        {
          kind: 'math',
          id: 'form-strain-energy-bar',
          name: { es: 'Energía potencial de una barra', en: 'Potential energy of a bar' },
          tex: '\\Pi(u) = \\frac{1}{2}\\int_0^L EA\\left(\\frac{\\dd u}{\\dd x}\\right)^{2}\\dd x \\;-\\; \\int_0^L q\\,u\\,\\dd x \\;-\\; \\bar{N}\\,u(L)',
          tags: ['energy', 'bar', 'variational'],
          caption: {
            es: 'La versión 1D que usaremos. Compara término a término con la forma débil: son los mismos ingredientes, pero aquí $u$ aparece al cuadrado en lugar de emparejada con $w$.',
            en: 'The 1-D version we will use. Compare it term by term with the weak form: the same ingredients, but here $u$ appears squared instead of paired with $w$.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'El enunciado del principio', en: 'The statement of the principle' },
          text: {
            es: 'De todos los campos de desplazamiento **cinemáticamente admisibles** — continuos y que respetan los apoyos —, el que ocurre en la realidad es el que hace **estacionaria** (y en elasticidad lineal, mínima) la energía potencial total. Es el mismo principio que hace que una pelota ruede al fondo de un cuenco, escrito para un continuo con infinitos grados de libertad.',
            en: 'Of all **kinematically admissible** displacement fields — continuous and respecting the supports — the one that actually occurs makes total potential energy **stationary** (and, in linear elasticity, minimum). It is the same principle that sends a ball to the bottom of a bowl, written for a continuum with infinitely many degrees of freedom.',
          },
        },

        { kind: 'h', text: { es: 'Estacionariedad devuelve la forma débil', en: 'Stationarity gives back the weak form' } },
        {
          kind: 'p',
          text: {
            es: 'Esto no es un segundo método: es el mismo. Veámoslo con la barra, perturbando la solución y exigiendo que $\\Pi$ no cambie a primer orden.',
            en: 'This is not a second method: it is the same one. Let us see it on the bar, perturbing the solution and demanding $\\Pi$ not change to first order.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Perturbar el campo', en: 'Perturb the field' },
              text: {
                es: 'Tomamos $u + \\epsilon\\,v$, donde $v$ es cualquier variación admisible — continua y nula donde hay apoyo — y $\\epsilon$ un escalar pequeño. Sustituimos en $\\Pi$ y desarrollamos el cuadrado.',
                en: 'Take $u + \\epsilon\\,v$, where $v$ is any admissible variation — continuous and zero at supports — and $\\epsilon$ a small scalar. Substitute into $\\Pi$ and expand the square.',
              },
              tex: '\\Pi(u + \\epsilon v) = \\frac{1}{2}\\int_0^L EA\\,(u\' + \\epsilon v\')^2\\,\\dd x - \\int_0^L q\\,(u + \\epsilon v)\\,\\dd x - \\bar{N}\\,(u+\\epsilon v)(L)',
            },
            {
              title: { es: 'Derivar respecto de ε y anular en ε = 0', en: 'Differentiate in ε and set ε = 0' },
              text: {
                es: 'La condición de estacionariedad es $\\left.\\dfrac{\\dd\\Pi}{\\dd\\epsilon}\\right|_{\\epsilon=0} = 0$. El término cuadrático en $\\epsilon$ desaparece al evaluar en cero, y queda un término lineal en $v$.',
                en: 'Stationarity means $\\left.\\dfrac{\\dd\\Pi}{\\dd\\epsilon}\\right|_{\\epsilon=0} = 0$. The $\\epsilon^2$ term dies when evaluated at zero, leaving a term linear in $v$.',
              },
              tex: '\\int_0^L EA\\,u\'\\,v\'\\,\\dd x - \\int_0^L q\\,v\\,\\dd x - \\bar{N}\\,v(L) = 0',
            },
            {
              title: { es: 'Comparar', en: 'Compare' },
              text: {
                es: 'Renombra $v$ como $w$ y tienes, carácter por carácter, la [forma débil](/learn/formulation/weak-form) de la sesión anterior. **La variación $\\delta u$ y la función de peso $w$ son el mismo objeto.** Por eso al desplazamiento virtual del principio de trabajos virtuales se le llama también variación.',
                en: 'Rename $v$ as $w$ and you have, character for character, the [weak form](/learn/formulation/weak-form) from the previous session. **The variation $\\delta u$ and the weight function $w$ are the same object.** That is why the virtual displacement in the principle of virtual work is also called a variation.',
              },
              tex: '\\delta\\Pi = 0 \\quad\\Longleftrightarrow\\quad \\text{forma débil} \\quad\\Longleftrightarrow\\quad \\text{trabajos virtuales}',
            },
          ],
        },
        {
          kind: 'math',
          id: 'form-stationarity',
          name: { es: 'Condición de estacionariedad', en: 'Stationarity condition' },
          tex: '\\delta\\Pi = \\delta U - \\delta W = 0 \\qquad\\text{con}\\qquad \\delta^2\\Pi > 0 \\ \\text{(mínimo)}',
          tags: ['energy', 'variational'],
          caption: {
            es: 'La primera variación nula da la ecuación de equilibrio; la segunda variación positiva garantiza que es un **mínimo** y no un punto de silla. Cuando $\\delta^2\\Pi$ deja de ser positiva, el equilibrio se vuelve inestable: eso es **pandeo** (Módulo 9).',
            en: 'A vanishing first variation gives the equilibrium equation; a positive second variation guarantees it is a **minimum** rather than a saddle. When $\\delta^2\\Pi$ stops being positive the equilibrium turns unstable: that is **buckling** (Module 9).',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Para problemas autoadjuntos — toda la elastostática lineal — **Galerkin y Rayleigh–Ritz dan exactamente el mismo sistema de ecuaciones**. No son métodos rivales: son dos lecturas de la misma operación. Galerkin existe porque hay problemas (convección, plasticidad no asociada) que carecen de funcional de energía; en los que sí lo tienen, la energía da la intuición.',
            en: 'For self-adjoint problems — all of linear elastostatics — **Galerkin and Rayleigh–Ritz give exactly the same system of equations**. They are not rival methods but two readings of the same operation. Galerkin exists because some problems (convection, non-associated plasticity) have no energy functional; for those that do, energy supplies the intuition.',
          },
        },

        { kind: 'h', text: { es: 'Rayleigh–Ritz: de funcional a matriz', en: 'Rayleigh–Ritz: from functional to matrix' } },
        {
          kind: 'p',
          text: {
            es: 'El método de Ritz hace lo mismo que Galerkin pero sobre la energía: propone $\\tilde{u} = \\sum a_j\\phi_j$ y, en lugar de buscar una función que minimice $\\Pi$ entre infinitas, busca los **números** $a_j$ que minimizan $\\Pi$ dentro de esa familia. El cálculo de variaciones se convierte en cálculo ordinario.',
            en: 'The Ritz method does what Galerkin does but on the energy: it proposes $\\tilde{u} = \\sum a_j\\phi_j$ and, instead of hunting a minimising function among infinitely many, hunts the **numbers** $a_j$ that minimise $\\Pi$ within that family. Calculus of variations becomes ordinary calculus.',
          },
        },
        {
          kind: 'math',
          id: 'form-ritz-system',
          name: { es: 'Condición de mínimo de Rayleigh–Ritz', en: 'Rayleigh–Ritz minimum condition' },
          tex: '\\frac{\\partial \\Pi}{\\partial a_i} = 0 \\qquad i = 1,\\dots,n',
          tags: ['energy', 'ritz', 'variational'],
          caption: {
            es: 'Minimizar una función de $n$ variables: anular sus $n$ derivadas parciales. Esto genera $n$ ecuaciones algebraicas lineales — el sistema del MEF.',
            en: 'Minimising a function of $n$ variables: set its $n$ partial derivatives to zero. This generates $n$ linear algebraic equations — the FEM system.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Si sustituimos la interpolación en $\\Pi$, la energía de deformación se vuelve una forma cuadrática en los desplazamientos nodales y el trabajo externo una forma lineal:',
            en: 'Substituting the interpolation into $\\Pi$, the strain energy becomes a quadratic form in the nodal displacements and the external work a linear one:',
          },
        },
        {
          kind: 'math',
          id: 'form-discrete-potential',
          name: { es: 'Energía potencial discretizada', en: 'Discretised potential energy' },
          tex: '\\Pi(\\{u\\}) = \\tfrac{1}{2}\\{u\\}\\T[K]\\{u\\} - \\{u\\}\\T\\{F\\} \\qquad\\xrightarrow{\\ \\partial\\Pi/\\partial\\{u\\} = 0\\ }\\qquad [K]\\{u\\} = \\{F\\}',
          tags: ['energy', 'fem', 'stiffness'],
          caption: {
            es: 'El resultado central del módulo. $[K]\\{u\\}=\\{F\\}$ **no es una ley física postulada**: es la condición de mínimo de una parábola $n$-dimensional. Resolver el sistema es encontrar el fondo del cuenco.',
            en: 'The central result of the module. $[K]\\{u\\}=\\{F\\}$ **is not a postulated physical law**: it is the minimum condition of an $n$-dimensional paraboloid. Solving the system is finding the bottom of the bowl.',
          },
          vars: [
            { sym: '\\{u\\}', desc: { es: 'Vector de grados de libertad nodales', en: 'Vector of nodal degrees of freedom' }, unit: '\\mathrm{m}' },
            { sym: '[K]', desc: { es: 'Matriz de rigidez global, simétrica', en: 'Global stiffness matrix, symmetric' }, unit: '\\mathrm{N/m}' },
            { sym: '\\{F\\}', desc: { es: 'Vector de fuerzas nodales equivalentes', en: 'Vector of equivalent nodal forces' }, unit: '\\mathrm{N}' },
          ],
        },

        { kind: 'h', text: { es: 'Lo que la energía te regala', en: 'What energy hands you for free' } },
        {
          kind: 'table',
          head: [
            { es: 'Propiedad de Π', en: 'Property of Π' },
            { es: 'Consecuencia algebraica', en: 'Algebraic consequence' },
            { es: 'Lo que ves en el software', en: 'What you see in the software' },
          ],
          rows: [
            [
              { es: '$\\Pi$ es cuadrática en $\\{u\\}$', en: '$\\Pi$ is quadratic in $\\{u\\}$' },
              { es: '$[K]$ constante; el sistema es lineal', en: '$[K]$ constant; the system is linear' },
              { es: 'Un análisis estático lineal se resuelve de una vez', en: 'A linear static analysis solves in one shot' },
            ],
            [
              { es: 'La derivada cruzada $\\partial^2\\Pi/\\partial u_i\\partial u_j$ es simétrica', en: 'The cross derivative $\\partial^2\\Pi/\\partial u_i\\partial u_j$ is symmetric' },
              { es: '$K_{ij} = K_{ji}$', en: '$K_{ij} = K_{ji}$' },
              { es: 'Se almacena medio $[K]$; Cholesky en vez de LU', en: 'Half of $[K]$ is stored; Cholesky instead of LU' },
            ],
            [
              { es: 'La energía de deformación es positiva para toda deformación no nula', en: 'Strain energy is positive for any non-zero strain' },
              { es: '$[K]$ semidefinida positiva; definida tras aplicar apoyos', en: '$[K]$ positive semi-definite; definite once supports are applied' },
              { es: 'Solución única; pivotes positivos en la factorización', en: 'Unique solution; positive pivots in the factorisation' },
            ],
            [
              { es: 'Un movimiento de cuerpo rígido no cuesta energía', en: 'A rigid-body motion costs no energy' },
              { es: '$[K]$ singular, con núcleo de dimensión 6', en: '$[K]$ singular, with a 6-dimensional null space' },
              { es: 'El temido mensaje de **pivote nulo**', en: 'The dreaded **zero pivot** message' },
            ],
            [
              { es: '$\\delta^2\\Pi$ deja de ser positiva', en: '$\\delta^2\\Pi$ stops being positive' },
              { es: 'Aparece un autovalor nulo de $[K + K_\\sigma]$', en: 'A zero eigenvalue of $[K + K_\\sigma]$ appears' },
              { es: 'Carga crítica de pandeo (Módulo 9)', en: 'Critical buckling load (Module 9)' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Por qué el MEF sale demasiado rígido', en: 'Why FEM comes out too stiff' } },
        {
          kind: 'p',
          text: {
            es: 'Aquí está el resultado práctico más útil de toda la sesión. La solución exacta minimiza $\\Pi$ sobre **todas** las funciones admisibles. El MEF la minimiza sólo sobre las que la malla puede representar, que son un **subconjunto**. Minimizar sobre menos opciones nunca puede dar un valor menor:',
            en: 'Here is the most practically useful result of the whole session. The exact solution minimises $\\Pi$ over **all** admissible functions. FEM minimises it only over those the mesh can represent, which are a **subset**. Minimising over fewer options can never return a smaller value:',
          },
        },
        {
          kind: 'math',
          id: 'form-energy-bound',
          name: { es: 'Cota de la energía de deformación', en: 'Strain energy bound' },
          tex: '\\Pi_h \\;\\geq\\; \\Pi_{\\text{exacta}} \\qquad\\Longrightarrow\\qquad U_h \\;\\leq\\; U_{\\text{exacta}}',
          tags: ['energy', 'convergence', 'fem'],
          caption: {
            es: 'El modelo de elementos finitos **subestima la energía de deformación**, es decir, es **más rígido** que la realidad. Al refinar, la cota se aprieta y los desplazamientos crecen hasta converger.',
            en: 'The finite element model **underestimates strain energy**, i.e. it is **stiffer** than reality. Refining tightens the bound and displacements grow until they converge.',
          },
          vars: [
            { sym: '\\Pi_h,\\ U_h', desc: { es: 'Energía potencial y de deformación del modelo discreto', en: 'Potential and strain energy of the discrete model' }, unit: '\\mathrm{J}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Úsalo como criterio de convergencia', en: 'Use it as a convergence criterion' },
          text: {
            es: 'Si refinas la malla y el desplazamiento **crece monótonamente** hacia un valor, estás viendo exactamente este teorema en acción y puedes extrapolar con confianza. Si el desplazamiento **oscila o decrece**, algo rompe la hipótesis: elementos no conformes, integración reducida, contacto o carga que cambia con la malla. Vale la pena averiguar cuál antes de confiar en el número.',
            en: 'If you refine the mesh and the displacement **grows monotonically** towards a value, you are watching this theorem at work and can extrapolate with confidence. If the displacement **oscillates or decreases**, something breaks the hypothesis: non-conforming elements, reduced integration, contact, or a load that changes with the mesh. It is worth finding out which before trusting the number.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La cota tiene letra pequeña', en: 'The bound has fine print' },
          text: {
            es: 'Sólo vale para elementos **compatibles** (continuidad $C^0$ garantizada entre elementos), basados en desplazamientos y con integración **exacta**. La integración reducida, los modos incompatibles y las formulaciones mixtas están diseñados precisamente para *romper* esta cota y compensar el exceso de rigidez — por eso funcionan, y por eso a veces dan resultados que convergen desde arriba (Módulo 4).',
            en: 'It only holds for **compatible** elements ($C^0$ continuity guaranteed between elements), displacement-based, with **exact** integration. Reduced integration, incompatible modes and mixed formulations are designed precisely to *break* this bound and offset the excess stiffness — that is why they work, and why they sometimes converge from above (Module 4).',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Hasta aquí todo ha sido continuo: funciones $\\phi_j$ definidas sobre el dominio entero. El salto al MEF de verdad consiste en elegir esas funciones de una manera muy concreta — locales, a trozos y con un nodo cada una. Eso son [las funciones de forma](/learn/formulation/shape-functions).',
            en: 'Everything so far has been continuous: functions $\\phi_j$ defined over the whole domain. The jump to real FEM consists in choosing those functions in a very specific way — local, piecewise, one per node. Those are [the shape functions](/learn/formulation/shape-functions).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'shape-functions',
      minutes: 22,
      title: { es: 'Funciones de forma e interpolación', en: 'Shape functions and interpolation' },
      summary: {
        es: 'Las funciones que convierten valores nodales en un campo continuo. Sus tres propiedades obligatorias, y cómo su orden determina qué puede representar un elemento.',
        en: 'The functions that turn nodal values into a continuous field. Their three mandatory properties, and how their order dictates what an element can represent.',
      },
      objectives: [
        { es: 'Escribir la interpolación de un elemento en coordenadas naturales.', en: 'Write an element’s interpolation in natural coordinates.' },
        { es: 'Verificar delta de Kronecker, partición de la unidad y completitud.', en: 'Check the Kronecker delta, partition of unity and completeness.' },
        { es: 'Construir funciones de forma lineales y cuadráticas en 1D.', en: 'Build linear and quadratic shape functions in 1-D.' },
        { es: 'Predecir el campo de esfuerzos que un elemento puede representar.', en: 'Predict the stress field an element is able to represent.' },
      ],
      keyTerms: ['partition-of-unity', 'kronecker-delta-property', 'shape-function'],
      exercises: ['ex-form-quadratic-shape'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El MEF es Rayleigh–Ritz con una elección astuta de funciones base: en lugar de polinomios globales sobre toda la pieza, usa funciones **locales** que valen cero en casi todo el dominio y sólo son distintas de cero alrededor de un nodo. De esa localidad salen la matriz dispersa, el ensamblaje y la capacidad de mallar cualquier geometría.',
            en: 'FEM is Rayleigh–Ritz with a clever choice of basis functions: instead of global polynomials over the whole part, it uses **local** functions that are zero almost everywhere and non-zero only around one node. From that locality come the sparse matrix, the assembly process and the ability to mesh any geometry.',
          },
        },
        {
          kind: 'math',
          id: 'form-interpolation',
          name: { es: 'Interpolación con funciones de forma', en: 'Shape function interpolation' },
          tex: 'u^{(e)}(x) = \\sum_{i=1}^{n_{\\text{nod}}} N_i(x)\\,u_i = \\mat{N}\\,\\{u\\}^{(e)}',
          tags: ['shape-function', 'interpolation', 'fem'],
          caption: {
            es: 'El campo dentro del elemento queda determinado por completo por los valores de sus nodos. Las $N_i$ son conocidas y fijas; los $u_i$ son las incógnitas del problema.',
            en: 'The field inside the element is fully determined by its nodal values. The $N_i$ are known and fixed; the $u_i$ are the unknowns of the problem.',
          },
          vars: [
            { sym: 'N_i', desc: { es: 'Función de forma asociada al nodo $i$', en: 'Shape function associated with node $i$' }, unit: '-' },
            { sym: 'u_i', desc: { es: 'Valor de la incógnita en el nodo $i$', en: 'Value of the unknown at node $i$' }, unit: '\\mathrm{m}' },
            { sym: '\\mat{N}', desc: { es: 'Matriz de funciones de forma del elemento', en: 'Element shape function matrix' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Las tres propiedades obligatorias', en: 'The three mandatory properties' } },
        {
          kind: 'p',
          text: {
            es: 'No cualquier conjunto de funciones sirve. Tres condiciones separan unas funciones de forma válidas de un generador de resultados falsos.',
            en: 'Not any set of functions will do. Three conditions separate valid shape functions from a generator of false results.',
          },
        },
        {
          kind: 'math',
          id: 'form-kronecker-delta',
          name: { es: 'Propiedad delta de Kronecker', en: 'Kronecker delta property' },
          tex: 'N_i(x_j) = \\delta_{ij} = \\begin{cases} 1 & i = j \\\\ 0 & i \\neq j \\end{cases}',
          tags: ['shape-function', 'interpolation'],
          caption: {
            es: 'Cada función vale 1 en su propio nodo y 0 en todos los demás. Gracias a esto el coeficiente $u_i$ **es** el desplazamiento del nodo $i$, con significado físico directo, y no un coeficiente abstracto.',
            en: 'Each function equals 1 at its own node and 0 at all others. Thanks to this the coefficient $u_i$ **is** the displacement of node $i$, with direct physical meaning, rather than an abstract coefficient.',
          },
        },
        {
          kind: 'math',
          id: 'form-partition-unity',
          name: { es: 'Partición de la unidad', en: 'Partition of unity' },
          tex: '\\sum_{i=1}^{n_{\\text{nod}}} N_i(x) = 1 \\qquad \\forall\\,x \\in \\Omega^{(e)}',
          tags: ['shape-function', 'convergence'],
          caption: {
            es: 'La suma de todas las funciones de forma vale 1 en cualquier punto del elemento. Sin esto, un movimiento de cuerpo rígido generaría deformaciones ficticias: el elemento se auto-tensionaría al trasladarse.',
            en: 'All shape functions sum to 1 at any point of the element. Without it, a rigid-body motion would generate fictitious strains: the element would stress itself merely by translating.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La prueba es inmediata: si todos los nodos se desplazan lo mismo, $u_i = c$, entonces $u(x) = \\sum N_i\\,c = c\\sum N_i$. Para que el elemento se traslade rígidamente sin deformarse hace falta $u(x) = c$, es decir $\\sum N_i = 1$. **Una función de forma que incumple la partición de la unidad produce esfuerzos a partir de la nada**, y eso es indetectable en una gráfica de colores.',
            en: 'The proof is immediate: if all nodes move alike, $u_i = c$, then $u(x) = \\sum N_i\\,c = c\\sum N_i$. For the element to translate rigidly without straining we need $u(x) = c$, that is $\\sum N_i = 1$. **A shape function violating the partition of unity manufactures stress out of nothing**, and that is undetectable on a colour plot.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Completitud.** El polinomio debe contener todos los términos hasta el orden $m$ de la derivada que aparece en la forma débil. Para elasticidad ($m=1$) eso significa poder representar exactamente cualquier campo **constante** y cualquier campo **lineal** — es decir, movimiento de cuerpo rígido y deformación constante.',
              en: '**Completeness.** The polynomial must contain every term up to order $m$, the derivative order appearing in the weak form. For elasticity ($m=1$) that means exactly representing any **constant** field and any **linear** field — rigid-body motion and constant strain.',
            },
            {
              es: '**Compatibilidad.** El campo debe ser continuo al cruzar la frontera entre elementos: continuidad $C^0$ para sólidos, $C^1$ para vigas y placas clásicas. Si no, aparecen huecos o solapes en la deformada y la energía de los bordes se pierde.',
              en: '**Compatibility.** The field must be continuous across element boundaries: $C^0$ for solids, $C^1$ for classical beams and plates. Otherwise gaps or overlaps appear in the deformed shape and the edge energy is lost.',
            },
            {
              es: '**Isotropía geométrica.** El comportamiento no debe depender de cómo orientes los ejes locales. Se consigue usando polinomios completos del triángulo de Pascal, no términos sueltos.',
              en: '**Geometric isotropy.** Behaviour must not depend on how you orient the local axes. You get it by using complete polynomials from Pascal’s triangle rather than cherry-picked terms.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Completitud + compatibilidad = convergencia', en: 'Completeness + compatibility = convergence' },
          text: {
            es: 'Éste es el teorema de convergencia del MEF, y es muy corto: si las funciones de forma son completas y compatibles, la solución converge a la exacta al refinar la malla. La verificación práctica se llama ***patch test***: impones un campo de deformación constante sobre un parche de elementos cualquiera y compruebas que el elemento lo reproduce exactamente. Todo elemento nuevo lo pasa antes de salir al mercado.',
            en: 'This is the FEM convergence theorem, and it is very short: if the shape functions are complete and compatible, the solution converges to the exact one as the mesh is refined. The practical check is the ***patch test***: impose a constant strain field on an arbitrary patch of elements and verify the element reproduces it exactly. Every new element passes it before shipping.',
          },
        },

        { kind: 'h', text: { es: 'Coordenadas naturales', en: 'Natural coordinates' } },
        {
          kind: 'p',
          text: {
            es: 'Las funciones de forma no se escriben en $x$ sino en una coordenada adimensional $\\xi$ que recorre $[-1, 1]$ dentro de cualquier elemento, sea cual sea su longitud o posición. Así se escriben **una vez** y valen para todos los elementos de la malla.',
            en: 'Shape functions are not written in $x$ but in a dimensionless coordinate $\\xi$ running over $[-1, 1]$ inside any element, whatever its length or position. They are therefore written **once** and serve every element in the mesh.',
          },
        },
        {
          kind: 'math',
          id: 'form-shape-linear-1d',
          name: { es: 'Funciones de forma lineales 1D', en: 'Linear 1-D shape functions' },
          tex: 'N_1(\\xi) = \\frac{1-\\xi}{2}, \\qquad N_2(\\xi) = \\frac{1+\\xi}{2}, \\qquad \\xi \\in [-1, 1]',
          tags: ['shape-function', 'bar', 'interpolation'],
          caption: {
            es: 'El elemento de barra de dos nodos. Comprueba las propiedades: $N_1(-1)=1$, $N_1(+1)=0$, y $N_1 + N_2 = 1$ para cualquier $\\xi$. En coordenadas físicas serían $N_1 = (x_2-x)/L$ y $N_2 = (x-x_1)/L$.',
            en: 'The two-node bar element. Check the properties: $N_1(-1)=1$, $N_1(+1)=0$, and $N_1 + N_2 = 1$ for any $\\xi$. In physical coordinates these would be $N_1 = (x_2-x)/L$ and $N_2 = (x-x_1)/L$.',
          },
          vars: [
            { sym: '\\xi', desc: { es: 'Coordenada natural: $-1$ en el nodo 1, $+1$ en el nodo 2', en: 'Natural coordinate: $-1$ at node 1, $+1$ at node 2' }, unit: '-' },
          ],
        },
        { kind: 'figure', diagram: 'shape-functions-1d', caption: {
          es: 'Arriba, el elemento lineal de dos nodos: dos rectas. Abajo, el cuadrático de tres nodos: tres parábolas. En ambos casos cada función vale 1 en su nodo, 0 en los demás, y todas suman 1 en cualquier punto.',
          en: 'Top, the two-node linear element: two straight lines. Bottom, the three-node quadratic: three parabolas. In both cases each function is 1 at its own node, 0 at the others, and they all sum to 1 at any point.',
        } },
        {
          kind: 'math',
          id: 'form-shape-quadratic-1d',
          name: { es: 'Funciones de forma cuadráticas 1D', en: 'Quadratic 1-D shape functions' },
          tex: 'N_1 = \\tfrac{1}{2}\\xi(\\xi-1), \\qquad N_2 = 1-\\xi^2, \\qquad N_3 = \\tfrac{1}{2}\\xi(\\xi+1)',
          tags: ['shape-function', 'interpolation', 'quadratic'],
          caption: {
            es: 'Elemento de tres nodos, con el nodo 2 en el centro ($\\xi = 0$). Observa que $N_1$ y $N_3$ son **negativas** en parte del elemento: no es un error, es lo que permite que valgan cero en los otros dos nodos.',
            en: 'Three-node element with node 2 at the centre ($\\xi = 0$). Note that $N_1$ and $N_3$ go **negative** over part of the element: that is not a mistake, it is what lets them vanish at the other two nodes.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Estas funciones se construyen con la fórmula de interpolación de **Lagrange**: $N_i = \\prod_{j\\neq i} \\dfrac{\\xi - \\xi_j}{\\xi_i - \\xi_j}$. La propiedad delta de Kronecker es automática por construcción, lo cual es toda la gracia del asunto.',
            en: 'These functions are built with the **Lagrange** interpolation formula: $N_i = \\prod_{j\\neq i} \\dfrac{\\xi - \\xi_j}{\\xi_i - \\xi_j}$. The Kronecker delta property is automatic by construction, which is the whole point.',
          },
        },

        { kind: 'h', text: { es: 'En dos dimensiones', en: 'In two dimensions' } },
        {
          kind: 'math',
          id: 'form-shape-bilinear-q4',
          name: { es: 'Funciones de forma bilineales (Q4)', en: 'Bilinear shape functions (Q4)' },
          tex: 'N_i(\\xi,\\eta) = \\tfrac{1}{4}\\left(1 + \\xi_i\\,\\xi\\right)\\left(1 + \\eta_i\\,\\eta\\right), \\qquad i = 1,\\dots,4',
          tags: ['shape-function', 'quadrilateral', '2d'],
          caption: {
            es: 'El cuadrilátero de cuatro nodos, el caballo de batalla del MEF en 2D. Una sola fórmula para los cuatro nodos: basta sustituir las coordenadas nodales $(\\xi_i, \\eta_i) = (\\pm1, \\pm1)$.',
            en: 'The four-node quadrilateral, the workhorse of 2-D FEM. One formula for all four nodes: just substitute the nodal coordinates $(\\xi_i, \\eta_i) = (\\pm1, \\pm1)$.',
          },
          vars: [
            { sym: '\\xi_i,\\ \\eta_i', desc: { es: 'Coordenadas naturales del nodo $i$, siempre $\\pm 1$', en: 'Natural coordinates of node $i$, always $\\pm 1$' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: '«Bilineal» no significa lineal', en: '“Bilinear” does not mean linear' },
          text: {
            es: 'Desarrollando el producto aparece el término $\\xi\\eta$: el campo es $a + b\\xi + c\\eta + d\\,\\xi\\eta$. Es lineal a lo largo de cada lado — por eso los lados del elemento se mantienen rectos y encajan con los vecinos — pero el interior se alabea. Consecuencia directa: la deformación $\\partial u/\\partial x$ es **constante en $x$ pero varía linealmente en $y$**. Un Q4 puede representar flexión, pero mal; de ahí vienen el *shear locking* y los trucos de integración reducida del Módulo 4.',
            en: 'Expanding the product produces the $\\xi\\eta$ term: the field is $a + b\\xi + c\\eta + d\\,\\xi\\eta$. It is linear along each edge — which is why element sides stay straight and match their neighbours — but the interior warps. Direct consequence: the strain $\\partial u/\\partial x$ is **constant in $x$ but varies linearly in $y$**. A Q4 can represent bending, but badly; hence shear locking and the reduced-integration tricks of Module 4.',
          },
        },
        {
          kind: 'math',
          id: 'form-shape-triangle-area',
          name: { es: 'Coordenadas de área del triángulo (CST)', en: 'Triangle area coordinates (CST)' },
          tex: 'N_1 = L_1, \\quad N_2 = L_2, \\quad N_3 = L_3, \\qquad L_i = \\frac{A_i}{A}, \\qquad L_1 + L_2 + L_3 = 1',
          tags: ['shape-function', 'triangle', '2d'],
          caption: {
            es: 'El triángulo lineal de tres nodos. $A_i$ es el área del subtriángulo opuesto al nodo $i$. La partición de la unidad es, literalmente, que las tres áreas suman el total.',
            en: 'The three-node linear triangle. $A_i$ is the area of the sub-triangle opposite node $i$. The partition of unity is, literally, the three sub-areas summing to the total.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El triángulo lineal: útil para mallar, inútil para esfuerzos', en: 'The linear triangle: useful for meshing, useless for stress' },
          text: {
            es: 'Si el campo de desplazamientos es lineal, la deformación — su derivada — es **constante** en todo el elemento. De ahí el nombre CST (*constant strain triangle*). El esfuerzo es un único número por elemento, y para capturar un gradiente hacen falta cantidades absurdas de elementos. Nunca lo uses para calcular esfuerzos en producción: usa triángulos cuadráticos de 6 nodos o cuadriláteros.',
            en: 'If the displacement field is linear, the strain — its derivative — is **constant** over the element. Hence the name CST (constant strain triangle). The stress is one single number per element, and capturing a gradient takes absurd numbers of elements. Never use it for production stress work: use 6-node quadratic triangles or quadrilaterals.',
          },
        },

        { kind: 'h', text: { es: 'Derivar las funciones de forma es obtener deformaciones', en: 'Differentiating shape functions gives strains' } },
        {
          kind: 'p',
          text: {
            es: 'Como los $u_i$ son constantes, derivar la interpolación sólo toca a las $N_i$. Ahí está el origen del escalón de precisión entre desplazamientos y esfuerzos que te persigue en cualquier análisis.',
            en: 'Since the $u_i$ are constants, differentiating the interpolation only touches the $N_i$. That is the origin of the accuracy gap between displacements and stresses that follows you through every analysis.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Orden del elemento', en: 'Element order' },
            { es: 'Desplazamiento', en: 'Displacement' },
            { es: 'Deformación y esfuerzo', en: 'Strain and stress' },
            { es: 'Consecuencia práctica', en: 'Practical consequence' },
          ],
          rows: [
            [
              { es: 'Lineal (2 nodos, T3, Q4, Tet4)', en: 'Linear (2-node, T3, Q4, Tet4)' },
              { es: 'Lineal', en: 'Linear' },
              { es: 'Constante por elemento', en: 'Constant per element' },
              { es: 'Necesita muchos elementos; muy rígido en flexión', en: 'Needs many elements; very stiff in bending' },
            ],
            [
              { es: 'Cuadrático (3 nodos, T6, Q8, Tet10)', en: 'Quadratic (3-node, T6, Q8, Tet10)' },
              { es: 'Cuadrático', en: 'Quadratic' },
              { es: 'Lineal dentro del elemento', en: 'Linear within the element' },
              { es: 'Captura gradientes y curvatura; el estándar en esfuerzos', en: 'Captures gradients and curvature; the standard for stress' },
            ],
            [
              { es: 'Cúbico y superior', en: 'Cubic and above' },
              { es: 'Cúbico', en: 'Cubic' },
              { es: 'Cuadrático', en: 'Quadratic' },
              { es: 'Convergencia $p$; raro fuera de códigos especializados', en: '$p$-convergence; rare outside specialised codes' },
            ],
          ],
          caption: {
            es: 'Regla a memorizar: **el esfuerzo siempre es un orden polinómico menos que el desplazamiento.** Por eso una malla que da desplazamientos convergidos todavía puede dar esfuerzos malos.',
            en: 'Rule to memorise: **stress is always one polynomial order below displacement.** That is why a mesh giving converged displacements can still give poor stresses.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Es la justificación cuantitativa del consejo del Módulo 5: ante un gradiente de esfuerzos fuerte — un acuerdo, un agujero — **subir el orden del elemento suele rendir más que partir elementos en dos.** Un Tet10 no es «un Tet4 con más nodos»: representa una familia de campos de esfuerzo estrictamente más rica.',
            en: 'This is the quantitative justification for the Module 5 advice: facing a steep stress gradient — a fillet, a hole — **raising the element order usually pays more than halving the element size.** A Tet10 is not “a Tet4 with extra nodes”: it represents a strictly richer family of stress fields.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'element-stiffness-matrix',
      minutes: 22,
      title: { es: 'La matriz de rigidez del elemento', en: 'The element stiffness matrix' },
      summary: {
        es: 'La integral de BᵀDB sobre el volumen del elemento: de dónde sale, qué hay dentro de B y por qué toda la biblioteca de elementos de cualquier código es esa misma fórmula.',
        en: 'The integral of BᵀDB over the element volume: where it comes from, what lives inside B, and why every element library in every code is that one formula.',
      },
      objectives: [
        { es: 'Construir la matriz $\\mat{B}$ de deformación–desplazamiento.', en: 'Build the strain–displacement matrix $\\mat{B}$.' },
        { es: 'Derivar la matriz de rigidez de la barra desde la forma débil.', en: 'Derive the bar stiffness matrix from the weak form.' },
        { es: 'Calcular fuerzas nodales equivalentes consistentes.', en: 'Compute consistent equivalent nodal forces.' },
        { es: 'Interpretar las propiedades de $[k]$ y recuperar esfuerzos.', en: 'Interpret the properties of $[k]$ and recover stresses.' },
      ],
      keyTerms: ['b-matrix', 'element-stiffness', 'weak-form'],
      exercises: ['ex-form-bar-stiffness', 'ex-form-assembly-penalty'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Tenemos la forma débil y tenemos funciones de forma. Sustituir las segundas en la primera produce la matriz de rigidez del elemento. Este es el paso en el que la física se convierte en números dentro de un archivo.',
            en: 'We have the weak form and we have shape functions. Substituting the latter into the former produces the element stiffness matrix. This is the step where physics becomes numbers inside a file.',
          },
        },

        { kind: 'h', text: { es: 'La matriz B de deformación–desplazamiento', en: 'The strain–displacement matrix B' } },
        {
          kind: 'p',
          text: {
            es: 'La deformación es la derivada del desplazamiento. Como el desplazamiento se interpola con las $N_i$, la deformación se obtiene derivándolas. A la matriz de esas derivadas se la llama $\\mat{B}$, y es el objeto más importante de la formulación después de las propias $N_i$.',
            en: 'Strain is the derivative of displacement. Since displacement is interpolated with the $N_i$, strain follows from differentiating them. The matrix of those derivatives is called $\\mat{B}$, and it is the most important object of the formulation after the $N_i$ themselves.',
          },
        },
        {
          kind: 'math',
          id: 'form-strain-displacement',
          name: { es: 'Relación deformación–desplazamiento discreta', en: 'Discrete strain–displacement relation' },
          tex: '\\vec{\\varepsilon} = \\mat{B}\\,\\{u\\}^{(e)}, \\qquad \\mat{B} = \\mat{L}\\,\\mat{N}',
          tags: ['b-matrix', 'strain', 'fem'],
          caption: {
            es: '$\\mat{L}$ es el operador diferencial que convierte desplazamientos en deformaciones (Módulo 2). $\\mat{B}$ relaciona directamente los **desplazamientos nodales** con las **deformaciones en un punto** del elemento.',
            en: '$\\mat{L}$ is the differential operator turning displacements into strains (Module 2). $\\mat{B}$ relates the **nodal displacements** directly to the **strains at a point** inside the element.',
          },
          vars: [
            { sym: '\\mat{B}', desc: { es: 'Matriz deformación–desplazamiento; filas = componentes de deformación, columnas = GDL', en: 'Strain–displacement matrix; rows = strain components, columns = DOF' }, unit: '\\mathrm{m^{-1}}' },
            { sym: '\\{u\\}^{(e)}', desc: { es: 'Vector de desplazamientos nodales del elemento', en: 'Vector of the element’s nodal displacements' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'math',
          id: 'form-b-matrix',
          name: { es: 'Matriz B de la barra de dos nodos', en: 'B matrix of the two-node bar' },
          tex: '\\mat{B} = \\begin{bmatrix} \\dfrac{\\dd N_1}{\\dd x} & \\dfrac{\\dd N_2}{\\dd x} \\end{bmatrix} = \\begin{bmatrix} -\\dfrac{1}{L} & \\dfrac{1}{L} \\end{bmatrix}',
          tags: ['b-matrix', 'bar', 'strain'],
          caption: {
            es: 'Constante: el elemento lineal tiene deformación uniforme. Fíjate en que $\\mat{B}\\{u\\} = (u_2-u_1)/L$ es exactamente la definición elemental de deformación axial.',
            en: 'Constant: the linear element has uniform strain. Note that $\\mat{B}\\{u\\} = (u_2-u_1)/L$ is exactly the elementary definition of axial strain.',
          },
        },

        { kind: 'h', text: { es: 'La derivación de la matriz del elemento', en: 'Deriving the element matrix' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Sustituir en la forma débil', en: 'Substitute into the weak form' },
              text: {
                es: 'Interpolamos $u$ y, por Galerkin, también $w$ con las mismas funciones. Las derivadas se escriben con $\\mat{B}$. Nota la transpuesta: $w$ es un escalar, luego su versión interpolada aparece transpuesta al multiplicar.',
                en: 'We interpolate $u$ and, by Galerkin, also $w$ with the same functions. The derivatives are written with $\\mat{B}$. Note the transpose: $w$ is a scalar, so its interpolated version appears transposed in the product.',
              },
              tex: 'u = \\mat{N}\\{u\\}, \\quad w = \\mat{N}\\{w\\} \\;\\Longrightarrow\\; u\' = \\mat{B}\\{u\\}, \\quad w\' = \\mat{B}\\{w\\}',
            },
            {
              title: { es: 'Reescribir la integral', en: 'Rewrite the integral' },
              text: {
                es: 'El integrando $w\'\\,EA\\,u\'$ se convierte en $\\{w\\}\\T\\mat{B}\\T\\,EA\\,\\mat{B}\\{u\\}$. Los vectores nodales son constantes y salen fuera de la integral; sólo $\\mat{B}$ y $EA$ se integran.',
                en: 'The integrand $w\'\\,EA\\,u\'$ becomes $\\{w\\}\\T\\mat{B}\\T\\,EA\\,\\mat{B}\\{u\\}$. The nodal vectors are constants and come outside the integral; only $\\mat{B}$ and $EA$ are integrated.',
              },
              tex: '\\{w\\}\\T\\left[\\int_0^L \\mat{B}\\T EA\\,\\mat{B}\\,\\dd x\\right]\\{u\\} = \\{w\\}\\T\\left[\\int_0^L \\mat{N}\\T q\\,\\dd x\\right]',
            },
            {
              title: { es: 'Usar que el vector de pesos es arbitrario', en: 'Use that the weight vector is arbitrary' },
              text: {
                es: 'La igualdad vale para **cualquier** vector $\\{w\\}$ admisible. Si $\\{w\\}\\T\\mat{A} = \\{w\\}\\T\\mat{c}$ para todo $\\{w\\}$, entonces $\\mat{A} = \\mat{c}$. Los pesos se cancelan y queda el sistema del elemento.',
                en: 'The equality holds for **any** admissible vector $\\{w\\}$. If $\\{w\\}\\T\\mat{A} = \\{w\\}\\T\\mat{c}$ for all $\\{w\\}$, then $\\mat{A} = \\mat{c}$. The weights cancel and the element system remains.',
              },
              tex: '[k]\\,\\{u\\}^{(e)} = \\{f\\}^{(e)}',
            },
            {
              title: { es: 'Evaluar para la barra', en: 'Evaluate for the bar' },
              text: {
                es: 'Con $\\mat{B}$ constante y $EA$ uniforme, la integral es trivial: el integrando no depende de $x$ y basta multiplicar por $L$.',
                en: 'With constant $\\mat{B}$ and uniform $EA$ the integral is trivial: the integrand does not depend on $x$, so just multiply by $L$.',
              },
              tex: '[k] = \\int_0^L \\begin{Bmatrix} -1/L \\\\ 1/L \\end{Bmatrix} EA \\begin{bmatrix} -1/L & 1/L \\end{bmatrix}\\dd x = \\frac{EA}{L}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}',
            },
          ],
        },
        {
          kind: 'math',
          id: 'form-element-stiffness',
          name: { es: 'Matriz de rigidez del elemento', en: 'Element stiffness matrix' },
          tex: '[k]^{(e)} = \\int_{\\Omega^{(e)}} \\mat{B}\\T\\,\\mat{D}\\,\\mat{B}\\,\\dd\\Omega',
          tags: ['stiffness', 'fem', 'element'],
          caption: {
            es: '**La fórmula del módulo.** Barra, viga, cáscara, sólido, térmico, axisimétrico: en todos los casos es ésta. Lo único que cambia entre un elemento y otro son $\\mat{B}$ (la cinemática) y $\\mat{D}$ (el material).',
            en: '**The formula of the module.** Bar, beam, shell, solid, thermal, axisymmetric: it is this one every time. All that changes between elements is $\\mat{B}$ (the kinematics) and $\\mat{D}$ (the material).',
          },
          vars: [
            { sym: '[k]^{(e)}', desc: { es: 'Matriz de rigidez del elemento, $n_{\\text{gdl}}\\times n_{\\text{gdl}}$', en: 'Element stiffness matrix, $n_{\\text{dof}}\\times n_{\\text{dof}}$' }, unit: '\\mathrm{N/m}' },
            { sym: '\\mat{D}', desc: { es: 'Matriz constitutiva (Módulo 2): isótropa, ortótropa, plano esfuerzo…', en: 'Constitutive matrix (Module 2): isotropic, orthotropic, plane stress…' }, unit: '\\mathrm{Pa}' },
            { sym: '\\Omega^{(e)}', desc: { es: 'Volumen del elemento', en: 'Volume of the element' }, unit: '\\mathrm{m^3}' },
          ],
        },
        {
          kind: 'math',
          id: 'form-bar-stiffness',
          name: { es: 'Rigidez del elemento barra', en: 'Bar element stiffness' },
          tex: '[k] = \\frac{EA}{L}\\begin{bmatrix} \\ \\ 1 & -1 \\\\ -1 & \\ \\ 1 \\end{bmatrix}',
          tags: ['stiffness', 'bar', 'element'],
          caption: {
            es: 'La misma matriz del resorte del [Módulo 1](/learn/foundations/what-is-fem), con $k = EA/L$. Ahora sabes que no era una analogía: es el resultado exacto de $\\int\\mat{B}\\T\\mat{D}\\mat{B}\\,\\dd\\Omega$.',
            en: 'The same spring matrix from [Module 1](/learn/foundations/what-is-fem), with $k = EA/L$. Now you know it was not an analogy: it is the exact result of $\\int\\mat{B}\\T\\mat{D}\\mat{B}\\,\\dd\\Omega$.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Si entiendes esta integral, entiendes todas las bibliotecas de elementos que existen. Un Q8 de plano esfuerzo, un Tet10, una cáscara de Mindlin y un elemento de conducción térmica son la misma línea de código con un $\\mat{B}$ y un $\\mat{D}$ distintos. Lo único genuinamente nuevo que añaden los elementos avanzados es **cómo se evalúa esa integral** — que es la [cuadratura de Gauss](/learn/formulation/gauss-quadrature).',
            en: 'If you understand this integral, you understand every element library in existence. A plane-stress Q8, a Tet10, a Mindlin shell and a thermal conduction element are the same line of code with a different $\\mat{B}$ and $\\mat{D}$. The only genuinely new thing advanced elements add is **how that integral is evaluated** — which is [Gauss quadrature](/learn/formulation/gauss-quadrature).',
          },
        },

        { kind: 'h', text: { es: 'Qué hay dentro de B en 2D', en: 'What is inside B in 2-D' } },
        {
          kind: 'math',
          id: 'form-b-matrix-plane',
          name: { es: 'Matriz B en elasticidad plana', en: 'B matrix in plane elasticity' },
          tex: '\\mat{B} = \\begin{bmatrix} \\pd{N_1}{x} & 0 & \\pd{N_2}{x} & 0 & \\cdots \\\\[4pt] 0 & \\pd{N_1}{y} & 0 & \\pd{N_2}{y} & \\cdots \\\\[4pt] \\pd{N_1}{y} & \\pd{N_1}{x} & \\pd{N_2}{y} & \\pd{N_2}{x} & \\cdots \\end{bmatrix}',
          tags: ['b-matrix', '2d', 'strain'],
          caption: {
            es: 'Tres filas porque hay tres componentes de deformación plana: $\\varepsilon_x$, $\\varepsilon_y$, $\\gamma_{xy}$. Dos columnas por nodo, una por cada GDL. Para un Q4, $\\mat{B}$ es $3\\times8$ y $[k]$ es $8\\times8$.',
            en: 'Three rows because plane strain has three components: $\\varepsilon_x$, $\\varepsilon_y$, $\\gamma_{xy}$. Two columns per node, one per DOF. For a Q4, $\\mat{B}$ is $3\\times8$ and $[k]$ is $8\\times8$.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La estructura es siempre la misma: **cada fila es una componente de deformación, cada columna un grado de libertad.** La tercera fila mezcla $\\partial N/\\partial x$ y $\\partial N/\\partial y$ porque la distorsión angular $\\gamma_{xy}$ depende de ambos desplazamientos. Si cuentas dimensiones, el producto $\\mat{B}\\T\\mat{D}\\mat{B}$ es $(8\\times3)(3\\times3)(3\\times8) = 8\\times8$: cuadra.',
            en: 'The structure is always the same: **each row is a strain component, each column a degree of freedom.** The third row mixes $\\partial N/\\partial x$ and $\\partial N/\\partial y$ because the shear distortion $\\gamma_{xy}$ depends on both displacements. Count dimensions: the product $\\mat{B}\\T\\mat{D}\\mat{B}$ is $(8\\times3)(3\\times3)(3\\times8) = 8\\times8$. It checks out.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'GDL', en: 'DOF' },
            { es: 'Tamaño de B', en: 'Size of B' },
            { es: 'Tamaño de [k]', en: 'Size of [k]' },
          ],
          rows: [
            [
              { es: 'Barra 1D, 2 nodos', en: '1-D bar, 2 nodes' },
              { es: '2', en: '2' },
              { es: '$1\\times2$', en: '$1\\times2$' },
              { es: '$2\\times2$', en: '$2\\times2$' },
            ],
            [
              { es: 'Triángulo T3 (plano)', en: 'Triangle T3 (plane)' },
              { es: '6', en: '6' },
              { es: '$3\\times6$', en: '$3\\times6$' },
              { es: '$6\\times6$', en: '$6\\times6$' },
            ],
            [
              { es: 'Cuadrilátero Q4 (plano)', en: 'Quadrilateral Q4 (plane)' },
              { es: '8', en: '8' },
              { es: '$3\\times8$', en: '$3\\times8$' },
              { es: '$8\\times8$', en: '$8\\times8$' },
            ],
            [
              { es: 'Hexaedro de 8 nodos', en: '8-node hexahedron' },
              { es: '24', en: '24' },
              { es: '$6\\times24$', en: '$6\\times24$' },
              { es: '$24\\times24$', en: '$24\\times24$' },
            ],
            [
              { es: 'Tetraedro cuadrático Tet10', en: 'Quadratic tetrahedron Tet10' },
              { es: '30', en: '30' },
              { es: '$6\\times30$', en: '$6\\times30$' },
              { es: '$30\\times30$', en: '$30\\times30$' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Fuerzas nodales equivalentes', en: 'Equivalent nodal forces' } },
        {
          kind: 'p',
          text: {
            es: 'El lado derecho de la forma débil también se discretiza, y el resultado es menos obvio de lo que parece. Las cargas repartidas se convierten en fuerzas en los nodos mediante una integral ponderada por las propias funciones de forma:',
            en: 'The right-hand side of the weak form is discretised too, and the result is less obvious than it looks. Distributed loads turn into nodal forces through an integral weighted by the shape functions themselves:',
          },
        },
        {
          kind: 'math',
          id: 'form-consistent-load',
          name: { es: 'Vector de fuerzas nodales consistentes', en: 'Consistent nodal force vector' },
          tex: '\\{f\\}^{(e)} = \\int_{\\Omega^{(e)}} \\mat{N}\\T\\vec{b}\\,\\dd\\Omega \\;+\\; \\int_{\\Gamma^{(e)}_t} \\mat{N}\\T\\bar{\\vec{t}}\\,\\dd\\Gamma',
          tags: ['loads', 'fem', 'element'],
          caption: {
            es: 'Se llaman **consistentes** porque usan las mismas $\\mat{N}$ que la rigidez. Es la única repartición que conserva el trabajo exacto de la carga real.',
            en: 'They are called **consistent** because they use the same $\\mat{N}$ as the stiffness. It is the only distribution that preserves the exact work of the real load.',
          },
          vars: [
            { sym: '\\{f\\}^{(e)}', desc: { es: 'Fuerzas nodales equivalentes del elemento', en: 'Element equivalent nodal forces' }, unit: '\\mathrm{N}' },
            { sym: '\\vec{b}', desc: { es: 'Fuerza de volumen (peso propio, inercia)', en: 'Body force (self-weight, inertia)' }, unit: '\\mathrm{N/m^3}' },
            { sym: '\\bar{\\vec{t}}', desc: { es: 'Tracción o presión sobre la cara del elemento', en: 'Traction or pressure on the element face' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento y carga', en: 'Element and load' },
            { es: 'Reparto consistente', en: 'Consistent distribution' },
            { es: 'Reparto «de sentido común»', en: '“Common sense” distribution' },
          ],
          rows: [
            [
              { es: 'Barra lineal, carga uniforme $q$', en: 'Linear bar, uniform load $q$' },
              { es: '$\\tfrac{qL}{2}$ y $\\tfrac{qL}{2}$', en: '$\\tfrac{qL}{2}$ and $\\tfrac{qL}{2}$' },
              { es: 'Coincide ✓', en: 'Agrees ✓' },
            ],
            [
              { es: 'Barra cuadrática (3 nodos), carga uniforme', en: 'Quadratic bar (3 nodes), uniform load' },
              { es: '$\\tfrac{qL}{6}$, $\\tfrac{2qL}{3}$, $\\tfrac{qL}{6}$', en: '$\\tfrac{qL}{6}$, $\\tfrac{2qL}{3}$, $\\tfrac{qL}{6}$' },
              { es: '$qL/3$ cada uno — **incorrecto**', en: '$qL/3$ each — **wrong**' },
            ],
            [
              { es: 'Cara de Q8, presión uniforme', en: 'Q8 face, uniform pressure' },
              { es: 'Nodos esquina $-\\tfrac{1}{12}$, nodos medios $\\tfrac{1}{3}$ del total', en: 'Corner nodes $-\\tfrac{1}{12}$, mid-side nodes $\\tfrac{1}{3}$ of the total' },
              { es: 'Reparto igual — **muy incorrecto**', en: 'Equal split — **very wrong**' },
            ],
            [
              { es: 'Viga, carga uniforme $p$', en: 'Beam, uniform load $p$' },
              { es: '$\\tfrac{pL}{2}$ y momentos $\\pm\\tfrac{pL^2}{12}$', en: '$\\tfrac{pL}{2}$ and moments $\\pm\\tfrac{pL^2}{12}$' },
              { es: 'Olvidar los momentos — error del 20 % en flecha', en: 'Forgetting the moments — 20 % error in deflection' },
            ],
          ],
          caption: {
            es: 'La tercera fila es famosa: en un elemento cuadrático, los nodos esquina reciben una fuerza **negativa** bajo presión uniforme. Es correcto, y es la razón de que nunca debas repartir una presión a mano entre los nodos de una cara.',
            en: 'The third row is notorious: in a quadratic element the corner nodes receive a **negative** force under uniform pressure. It is correct, and it is why you must never distribute a pressure over a face’s nodes by hand.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'No repartas cargas a ojo', en: 'Do not split loads by eye' },
          text: {
            es: 'Aplicar una fuerza total dividida entre el número de nodos de una cara es un error clásico en elementos de orden superior, y produce una distribución de presión ondulada que contamina el campo de esfuerzos cerca de la carga. Usa siempre la opción de **presión** o **fuerza sobre superficie** del software y deja que integre.',
            en: 'Applying a total force split by the number of nodes on a face is a classic mistake with higher-order elements, and it produces a wavy pressure distribution that contaminates the stress field near the load. Always use the software’s **pressure** or **surface force** option and let it integrate.',
          },
        },

        { kind: 'h', text: { es: 'Propiedades de la matriz y recuperación de esfuerzos', en: 'Properties of the matrix and stress recovery' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Simétrica**, porque $\\mat{D}$ lo es y el producto $\\mat{B}\\T\\mat{D}\\mat{B}$ conserva la simetría.',
              en: '**Symmetric**, because $\\mat{D}$ is and the product $\\mat{B}\\T\\mat{D}\\mat{B}$ preserves symmetry.',
            },
            {
              es: '**Singular**, siempre. El déficit de rango es exactamente el número de movimientos de cuerpo rígido del elemento: 1 en la barra, 3 en un elemento plano, 6 en un sólido 3D. Un elemento suelto puede flotar.',
              en: '**Singular**, always. The rank deficiency equals exactly the element’s rigid-body modes: 1 for the bar, 3 for a plane element, 6 for a 3-D solid. A loose element can float.',
            },
            {
              es: '**Semidefinida positiva**: $\\{u\\}\\T[k]\\{u\\} = 2U \\geq 0$, porque es el doble de la energía de deformación, que nunca es negativa.',
              en: '**Positive semi-definite**: $\\{u\\}\\T[k]\\{u\\} = 2U \\geq 0$, because it is twice the strain energy, which is never negative.',
            },
            {
              es: '**Las filas suman cero** en los GDL de traslación. Es equilibrio: un desplazamiento unitario de todos los nodos no genera fuerzas. Es la comprobación más rápida de que tu matriz no tiene errores de signo.',
              en: '**Rows sum to zero** over translational DOF. That is equilibrium: a unit displacement of every node generates no forces. It is the fastest check that your matrix has no sign errors.',
            },
          ],
        },
        {
          kind: 'math',
          id: 'form-stress-recovery',
          name: { es: 'Recuperación de esfuerzos', en: 'Stress recovery' },
          tex: '\\vec{\\sigma}(\\xi,\\eta) = \\mat{D}\\,\\mat{B}(\\xi,\\eta)\\,\\{u\\}^{(e)}',
          tags: ['stress', 'post-processing', 'fem'],
          caption: {
            es: 'Los esfuerzos se calculan **después** de resolver, elemento por elemento, derivando el campo de desplazamientos. De ahí que sean menos precisos y que salgan discontinuos entre elementos vecinos.',
            en: 'Stresses are computed **after** solving, element by element, by differentiating the displacement field. Hence they are less accurate and come out discontinuous between neighbouring elements.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'De dónde viene el promediado nodal', en: 'Where nodal averaging comes from' },
          text: {
            es: 'Cada elemento que toca un nodo calcula su propio esfuerzo allí, y no coinciden. El post-procesador promedia esos valores para dibujar un contorno suave. Esa diferencia **antes** de promediar es un excelente indicador de error: si los esfuerzos no promediados discrepan mucho de los promediados en una zona, la malla no está convergida ahí. Muchos códigos lo exponen como *stress error* o *error energy norm* — y es una herramienta mucho mejor que mirar el color (Módulos 5 y 13).',
            en: 'Each element touching a node computes its own stress there, and they disagree. The post-processor averages those values to draw a smooth contour. That disagreement **before** averaging is an excellent error indicator: if unaveraged and averaged stresses differ a lot in a region, the mesh is not converged there. Many codes expose it as *stress error* or *error energy norm* — a far better tool than staring at colours (Modules 5 and 13).',
          },
        },
      ],
    },
    // =======================================================================
    {
      id: 'global-assembly',
      minutes: 20,
      title: { es: 'Ensamblaje global y condiciones de frontera', en: 'Global assembly and boundary conditions' },
      summary: {
        es: 'Cómo las matrices de elemento se superponen en una sola matriz global dispersa, y las dos formas de imponer un apoyo: eliminación y penalización.',
        en: 'How element matrices superpose into one sparse global matrix, and the two ways to impose a support: elimination and penalty.',
      },
      objectives: [
        { es: 'Ensamblar una matriz global a partir de conectividades.', en: 'Assemble a global matrix from connectivity.' },
        { es: 'Explicar el origen de la dispersidad y del ancho de banda.', en: 'Explain the origin of sparsity and bandwidth.' },
        { es: 'Imponer condiciones esenciales por eliminación y por penalización.', en: 'Impose essential conditions by elimination and by penalty.' },
        { es: 'Recuperar las reacciones en los apoyos.', en: 'Recover the support reactions.' },
      ],
      keyTerms: ['assembly', 'penalty-constraint', 'essential-bc'],
      exercises: ['ex-form-assembly-penalty'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El ensamblaje es la operación más simple de todo el MEF y la que más intimida escrita en notación matricial. En una frase: **cada elemento suma su contribución en las filas y columnas de sus propios grados de libertad.** Nada más.',
            en: 'Assembly is the simplest operation in all of FEM and the most intimidating one written in matrix notation. In one sentence: **each element adds its contribution into the rows and columns of its own degrees of freedom.** That is all.',
          },
        },
        { kind: 'figure', diagram: 'global-assembly', caption: {
          es: 'Tres elementos de barra en serie. Cada matriz $2\\times2$ se deposita en la diagonal de la matriz global $4\\times4$, solapándose con la siguiente en el GDL que comparten: ahí los términos se **suman**.',
          en: 'Three bar elements in series. Each $2\\times2$ matrix drops onto the diagonal of the global $4\\times4$ matrix, overlapping the next one at the shared DOF: there the terms are **added**.',
        } },
        {
          kind: 'math',
          id: 'form-assembly',
          name: { es: 'Ensamblaje de la matriz global', en: 'Global matrix assembly' },
          tex: '[K] = \\sum_{e=1}^{n_{\\text{elem}}} \\mat{A}^{(e)\\mathsf{T}}\\,[k]^{(e)}\\,\\mat{A}^{(e)}, \\qquad \\{F\\} = \\sum_{e=1}^{n_{\\text{elem}}} \\mat{A}^{(e)\\mathsf{T}}\\,\\{f\\}^{(e)}',
          tags: ['assembly', 'fem', 'stiffness'],
          caption: {
            es: 'Notación formal del «deposita y suma». $\\mat{A}^{(e)}$ es una matriz booleana de incidencia que selecciona los GDL del elemento $e$. **Ningún código la construye nunca**: se usa el vector de conectividad como índice directo.',
            en: 'Formal notation for “drop in and add”. $\\mat{A}^{(e)}$ is a boolean incidence matrix selecting element $e$’s DOF. **No code ever builds it**: the connectivity vector is used as a direct index.',
          },
          vars: [
            { sym: '\\mat{A}^{(e)}', desc: { es: 'Matriz de incidencia (conectividad) del elemento $e$', en: 'Incidence (connectivity) matrix of element $e$' }, unit: '-' },
            { sym: '[k]^{(e)}', desc: { es: 'Matriz de rigidez del elemento', en: 'Element stiffness matrix' }, unit: '\\mathrm{N/m}' },
            { sym: '[K]', desc: { es: 'Matriz de rigidez global, dispersa y simétrica', en: 'Global stiffness matrix, sparse and symmetric' }, unit: '\\mathrm{N/m}' },
          ],
        },
        {
          kind: 'code',
          lang: 'pseudocódigo',
          code:
            'K = zeros(ndof, ndof)\n' +
            'F = zeros(ndof)\n' +
            '\n' +
            'para cada elemento e:\n' +
            '    k_e, f_e = matriz_y_fuerzas_del_elemento(e)\n' +
            '    gdl      = conectividad[e]          # p.ej. [4, 5, 10, 11]\n' +
            '\n' +
            '    para i en 0..len(gdl)-1:\n' +
            '        F[gdl[i]] += f_e[i]\n' +
            '        para j en 0..len(gdl)-1:\n' +
            '            K[gdl[i], gdl[j]] += k_e[i, j]   # <-- el ensamblaje entero',
          caption: {
            es: 'El ensamblaje real, en seis líneas útiles. El `+=` es el corazón del método: superposición de contribuciones en los GDL compartidos.',
            en: 'Real assembly, in six useful lines. The `+=` is the heart of the method: superposition of contributions at the shared DOF.',
          },
        },

        { kind: 'h', text: { es: 'Dispersidad y ancho de banda', en: 'Sparsity and bandwidth' } },
        {
          kind: 'p',
          text: {
            es: 'El coeficiente $K_{ij}$ sólo puede ser distinto de cero si los GDL $i$ y $j$ pertenecen **al mismo elemento**. Como cada nodo pertenece a un puñado de elementos y hay cientos de miles de nodos, la inmensa mayoría de los coeficientes son cero: típicamente, menos del 0.01 % son no nulos.',
            en: 'The coefficient $K_{ij}$ can only be non-zero if DOF $i$ and $j$ belong to **the same element**. Since each node belongs to a handful of elements while there are hundreds of thousands of nodes, the vast majority of coefficients are zero: typically fewer than 0.01 % are non-zero.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: 'Un modelo de un millón de GDL tendría $10^{12}$ coeficientes densos — ocho terabytes. Guardado como matriz dispersa ocupa menos de un gigabyte. **La dispersidad no es una optimización, es la condición de existencia del MEF.**',
              en: 'A million-DOF model would have $10^{12}$ dense coefficients — eight terabytes. Stored sparsely it takes under a gigabyte. **Sparsity is not an optimisation, it is what makes FEM possible at all.**',
            },
            {
              es: 'El **ancho de banda** — la distancia máxima entre números de nodo conectados — determina el coste de la factorización. Depende de cómo estén numerados los nodos, no de la física.',
              en: 'The **bandwidth** — the largest gap between connected node numbers — sets the factorisation cost. It depends on how nodes are numbered, not on the physics.',
            },
            {
              es: 'Por eso todo solver renumera internamente antes de factorizar, con algoritmos como Cuthill–McKee inverso o disección anidada. Es invisible para ti, y puede cambiar el tiempo de cálculo por un factor de diez.',
              en: 'This is why every solver renumbers internally before factorising, with algorithms like reverse Cuthill–McKee or nested dissection. It is invisible to you, and it can change solve time by a factor of ten.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Si alguna vez has visto que un modelo con la misma malla tarda muy distinto según cómo se generó, casi siempre es esto: la numeración de nodos heredada del mallador produce anchos de banda distintos. Es también la razón de que los solvers iterativos (gradiente conjugado precondicionado) ganen en modelos muy grandes, donde la factorización directa se vuelve inviable.',
            en: 'If you have ever seen two models with the same mesh take wildly different times, this is usually why: the node numbering inherited from the mesher produces different bandwidths. It is also why iterative solvers (preconditioned conjugate gradient) win on very large models, where direct factorisation becomes impractical.',
          },
        },

        { kind: 'h', text: { es: 'Imponer las condiciones esenciales', en: 'Imposing the essential conditions' } },
        {
          kind: 'p',
          text: {
            es: 'Tras ensamblar, $[K]$ es singular: todavía no hemos dicho dónde está sujeta la estructura. Se parte el sistema en grados de libertad **libres** ($f$, de *free*) y **prescritos** ($p$):',
            en: 'After assembly, $[K]$ is singular: we have not yet said where the structure is held. The system is partitioned into **free** ($f$) and **prescribed** ($p$) degrees of freedom:',
          },
        },
        {
          kind: 'math',
          id: 'form-partition-system',
          name: { es: 'Sistema particionado', en: 'Partitioned system' },
          tex: '\\begin{bmatrix} [K_{ff}] & [K_{fp}] \\\\ [K_{pf}] & [K_{pp}] \\end{bmatrix} \\begin{Bmatrix} \\{u_f\\} \\\\ \\{u_p\\} \\end{Bmatrix} = \\begin{Bmatrix} \\{F_f\\} \\\\ \\{R_p\\} \\end{Bmatrix}',
          tags: ['assembly', 'boundary-conditions', 'fem'],
          caption: {
            es: 'Arriba: incógnitas $\\{u_f\\}$, cargas conocidas $\\{F_f\\}$. Abajo: desplazamientos conocidos $\\{u_p\\}$, reacciones desconocidas $\\{R_p\\}$. **Cada ecuación tiene exactamente una incógnita por fila.**',
            en: 'Top: unknowns $\\{u_f\\}$, known loads $\\{F_f\\}$. Bottom: known displacements $\\{u_p\\}$, unknown reactions $\\{R_p\\}$. **Each row has exactly one unknown.**',
          },
          vars: [
            { sym: '\\{u_f\\}', desc: { es: 'Desplazamientos libres — lo que el solver calcula', en: 'Free displacements — what the solver computes' }, unit: '\\mathrm{m}' },
            { sym: '\\{u_p\\}', desc: { es: 'Desplazamientos impuestos, a menudo cero', en: 'Prescribed displacements, often zero' }, unit: '\\mathrm{m}' },
            { sym: '\\{R_p\\}', desc: { es: 'Reacciones en los apoyos', en: 'Support reactions' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'math',
          id: 'form-reduced-system',
          name: { es: 'Sistema reducido (eliminación)', en: 'Reduced system (elimination)' },
          tex: '[K_{ff}]\\,\\{u_f\\} = \\{F_f\\} - [K_{fp}]\\,\\{u_p\\}',
          tags: ['assembly', 'boundary-conditions', 'solver'],
          caption: {
            es: '$[K_{ff}]$ **sí** es invertible, siempre que los apoyos eliminen todos los movimientos de cuerpo rígido. El término $[K_{fp}]\\{u_p\\}$ convierte un desplazamiento impuesto no nulo en una fuerza equivalente — por eso un asiento de apoyo se modela igual que una carga.',
            en: '$[K_{ff}]$ **is** invertible, provided the supports remove every rigid-body motion. The term $[K_{fp}]\\{u_p\\}$ turns a non-zero prescribed displacement into an equivalent force — which is why a support settlement is modelled just like a load.',
          },
        },
        {
          kind: 'math',
          id: 'form-reaction-recovery',
          name: { es: 'Recuperación de reacciones', en: 'Reaction recovery' },
          tex: '\\{R_p\\} = [K_{pf}]\\,\\{u_f\\} + [K_{pp}]\\,\\{u_p\\}',
          tags: ['assembly', 'post-processing', 'fem'],
          caption: {
            es: 'Las filas eliminadas no se tiran: se usan **después** para calcular las reacciones. Su suma debe igualar a la carga aplicada; es la verificación más barata que existe.',
            en: 'The deleted rows are not thrown away: they are used **afterwards** to compute the reactions. Their sum must equal the applied load; it is the cheapest verification there is.',
          },
        },

        { kind: 'h', text: { es: 'El método de penalización', en: 'The penalty method' } },
        {
          kind: 'p',
          text: {
            es: 'La eliminación obliga a reordenar y reducir la matriz, lo que es incómodo cuando las restricciones cambian durante el cálculo — por ejemplo, en contacto. La alternativa es no tocar el tamaño del sistema y, en su lugar, **añadir un resorte rigidísimo** en el grado de libertad que se quiere fijar.',
            en: 'Elimination forces you to reorder and shrink the matrix, which is awkward when the restraints change during the solve — in contact, for instance. The alternative keeps the system size and instead **adds an extremely stiff spring** at the degree of freedom to be fixed.',
          },
        },
        {
          kind: 'math',
          id: 'form-penalty-bc',
          name: { es: 'Imposición por penalización', en: 'Penalty imposition' },
          tex: 'K_{ii} \\leftarrow K_{ii} + \\alpha, \\qquad F_i \\leftarrow F_i + \\alpha\\,\\bar{u}_i, \\qquad \\alpha \\gg \\max\\left(K_{jj}\\right)',
          tags: ['boundary-conditions', 'penalty', 'solver'],
          caption: {
            es: 'La ecuación $i$ se convierte casi en $\\alpha\\,u_i = \\alpha\\,\\bar{u}_i$, forzando $u_i \\approx \\bar{u}_i$. La restricción se cumple **de forma aproximada**: el error es del orden de $K_{ii}/\\alpha$.',
            en: 'Equation $i$ becomes almost $\\alpha\\,u_i = \\alpha\\,\\bar{u}_i$, forcing $u_i \\approx \\bar{u}_i$. The constraint is satisfied **approximately**: the error is of order $K_{ii}/\\alpha$.',
          },
          vars: [
            { sym: '\\alpha', desc: { es: 'Parámetro de penalización; típicamente $10^{4}$–$10^{8}$ veces la diagonal máxima', en: 'Penalty parameter; typically $10^{4}$–$10^{8}$ times the largest diagonal' }, unit: '\\mathrm{N/m}' },
            { sym: '\\bar{u}_i', desc: { es: 'Valor que se quiere imponer en el GDL $i$', en: 'Value to be prescribed at DOF $i$' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El compromiso de la penalización', en: 'The penalty trade-off' },
          text: {
            es: '$\\alpha$ pequeño: la restricción se incumple y el apoyo «cede». $\\alpha$ enorme: el número de condición de $[K]$ se dispara, la factorización pierde dígitos significativos y aparecen resultados con ruido numérico o reacciones absurdas. No hay valor universalmente bueno; los códigos lo escalan con la diagonal de la matriz. Si ves reacciones que no equilibran la carga por un 0.1 %, sospecha de la penalización antes que de la malla.',
            en: 'Small $\\alpha$: the constraint leaks and the support “gives”. Huge $\\alpha$: the condition number of $[K]$ explodes, the factorisation loses significant digits, and you get numerical noise or absurd reactions. There is no universally good value; codes scale it with the matrix diagonal. If reactions fail to balance the load by 0.1 %, suspect the penalty before the mesh.',
          },
        },
        {
          kind: 'math',
          id: 'form-lagrange-mpc',
          name: { es: 'Restricciones por multiplicadores de Lagrange', en: 'Constraints by Lagrange multipliers' },
          tex: '\\begin{bmatrix} [K] & \\mat{C}\\T \\\\ \\mat{C} & \\mat{0} \\end{bmatrix} \\begin{Bmatrix} \\{u\\} \\\\ \\{\\lambda\\} \\end{Bmatrix} = \\begin{Bmatrix} \\{F\\} \\\\ \\{g\\} \\end{Bmatrix}',
          tags: ['boundary-conditions', 'constraints', 'solver'],
          caption: {
            es: 'La restricción $\\mat{C}\\{u\\} = \\{g\\}$ se cumple **exactamente**, a costa de añadir incógnitas $\\{\\lambda\\}$ — que son, físicamente, las fuerzas necesarias para mantenerla. El precio: la matriz deja de ser definida positiva y aparecen ceros en la diagonal.',
            en: 'The constraint $\\mat{C}\\{u\\} = \\{g\\}$ is satisfied **exactly**, at the cost of extra unknowns $\\{\\lambda\\}$ — which are, physically, the forces needed to maintain it. The price: the matrix stops being positive definite and zeros appear on the diagonal.',
          },
          vars: [
            { sym: '\\mat{C}', desc: { es: 'Matriz de coeficientes de las ecuaciones de restricción', en: 'Coefficient matrix of the constraint equations' }, unit: '-' },
            { sym: '\\{\\lambda\\}', desc: { es: 'Multiplicadores de Lagrange = fuerzas de restricción', en: 'Lagrange multipliers = constraint forces' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Método', en: 'Method' },
            { es: 'Exactitud', en: 'Exactness' },
            { es: 'Tamaño del sistema', en: 'System size' },
            { es: 'Dónde lo encuentras', en: 'Where you meet it' },
          ],
          rows: [
            [
              { es: '**Eliminación**', en: '**Elimination**' },
              { es: 'Exacta', en: 'Exact' },
              { es: 'Se reduce', en: 'Shrinks' },
              { es: 'Apoyos fijos estándar en estático lineal', en: 'Standard fixed supports in linear statics' },
            ],
            [
              { es: '**Penalización**', en: '**Penalty**' },
              { es: 'Aproximada; condicionamiento peor', en: 'Approximate; worse conditioning' },
              { es: 'No cambia', en: 'Unchanged' },
              { es: 'Contacto, uniones atornilladas, restricciones cambiantes', en: 'Contact, bolted joints, changing restraints' },
            ],
            [
              { es: '**Lagrange**', en: '**Lagrange**' },
              { es: 'Exacta', en: 'Exact' },
              { es: 'Crece', en: 'Grows' },
              { es: 'MPC, uniones rígidas, acoplamientos cinemáticos', en: 'MPCs, rigid links, kinematic couplings' },
            ],
            [
              { es: '**Lagrange aumentado**', en: '**Augmented Lagrange**' },
              { es: 'Exacta tras iterar', en: 'Exact after iterating' },
              { es: 'No cambia', en: 'Unchanged' },
              { es: 'Contacto en Abaqus/Ansys: lo mejor de ambos', en: 'Contact in Abaqus/Ansys: the best of both' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Ahora puedes releer el error de «matriz singular» con todo el contexto: $[K_{ff}]$ sigue siendo singular porque las restricciones que definiste **no eliminan todos los movimientos de cuerpo rígido**. El solver no está roto; tu problema de valores en la frontera está mal planteado desde la primera sesión de este módulo.',
            en: 'You can now re-read the “singular matrix” error with full context: $[K_{ff}]$ is still singular because the restraints you defined **do not remove every rigid-body motion**. The solver is not broken; your boundary value problem has been ill-posed since the first session of this module.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'gauss-quadrature',
      minutes: 20,
      title: { es: 'Integración numérica: cuadratura de Gauss', en: 'Numerical integration: Gauss quadrature' },
      summary: {
        es: 'Las integrales de la matriz de rigidez no se resuelven simbólicamente en elementos distorsionados. Se evalúan en unos pocos puntos elegidos con una precisión asombrosa.',
        en: 'The stiffness integrals cannot be done symbolically on distorted elements. They are evaluated at a few cleverly chosen points with astonishing accuracy.',
      },
      objectives: [
        { es: 'Aplicar las reglas de Gauss de 1, 2 y 3 puntos.', en: 'Apply the 1-, 2- and 3-point Gauss rules.' },
        { es: 'Usar la regla de exactitud $2n-1$ para elegir el orden.', en: 'Use the $2n-1$ exactness rule to pick the order.' },
        { es: 'Extender la cuadratura a 2D y 3D por producto tensorial.', en: 'Extend quadrature to 2-D and 3-D by tensor product.' },
        { es: 'Distinguir integración completa de reducida y sus riesgos.', en: 'Tell full from reduced integration and know the risks.' },
      ],
      keyTerms: ['gauss-quadrature', 'element-stiffness'],
      exercises: ['ex-form-gauss-2pt'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La integral $\\int\\mat{B}\\T\\mat{D}\\mat{B}\\,\\dd\\Omega$ sólo tiene forma cerrada en elementos de geometría perfecta. En cuanto un cuadrilátero deja de ser un rectángulo, el integrando se convierte en un cociente de polinomios que ni siquiera es polinómico. La salida es integrar **numéricamente**, y hacerlo con el mínimo número posible de evaluaciones.',
            en: 'The integral $\\int\\mat{B}\\T\\mat{D}\\mat{B}\\,\\dd\\Omega$ only has a closed form on perfectly shaped elements. The moment a quadrilateral stops being a rectangle, the integrand becomes a ratio of polynomials that is not even polynomial. The way out is to integrate **numerically**, with as few evaluations as possible.',
          },
        },
        {
          kind: 'math',
          id: 'form-quadrature-rule',
          name: { es: 'Regla de cuadratura numérica', en: 'Numerical quadrature rule' },
          tex: '\\int_{-1}^{1} f(\\xi)\\,\\dd\\xi \\;\\approx\\; \\sum_{i=1}^{n} w_i\\,f(\\xi_i)',
          tags: ['quadrature', 'numerical-integration'],
          caption: {
            es: 'Evaluar la función en $n$ puntos y sumar con pesos. Todo el arte está en elegir dónde están los puntos y cuánto vale cada peso.',
            en: 'Evaluate the function at $n$ points and sum with weights. All the art lies in choosing where the points are and what each weight is.',
          },
          vars: [
            { sym: '\\xi_i', desc: { es: 'Abscisas o puntos de Gauss, en coordenadas naturales', en: 'Abscissae or Gauss points, in natural coordinates' }, unit: '-' },
            { sym: 'w_i', desc: { es: 'Pesos de la cuadratura', en: 'Quadrature weights' }, unit: '-' },
            { sym: 'n', desc: { es: 'Número de puntos de integración', en: 'Number of integration points' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Newton–Cotes — trapecio, Simpson — fija los puntos *a priori* en posiciones equiespaciadas y sólo optimiza los pesos: con $n$ puntos integra exactamente polinomios de grado $n-1$. Gauss deja libres **también las posiciones**, con lo que tiene $2n$ parámetros en vez de $n$ y duplica el grado exacto.',
            en: 'Newton–Cotes — trapezoid, Simpson — fixes the points *a priori* at equal spacing and only optimises the weights: with $n$ points it integrates polynomials of degree $n-1$ exactly. Gauss leaves **the positions free too**, giving $2n$ parameters instead of $n$ and doubling the exact degree.',
          },
        },
        {
          kind: 'math',
          id: 'form-gauss-exactness',
          name: { es: 'Regla de exactitud de Gauss', en: 'Gauss exactness rule' },
          tex: '\\text{con } n \\text{ puntos, la cuadratura es exacta para polinomios de grado} \\le 2n - 1',
          tags: ['quadrature', 'numerical-integration', 'accuracy'],
          caption: {
            es: 'El resultado más rentable de todo el análisis numérico aplicado al MEF: **dos** puntos integran exactamente una cúbica; **tres** puntos, una quíntica. Memorízalo.',
            en: 'The highest-value result in all of numerical analysis applied to FEM: **two** points integrate a cubic exactly; **three** points, a quintic. Memorise it.',
          },
        },
        { kind: 'figure', diagram: 'gauss-quadrature', caption: {
          es: 'La regla de dos puntos. Las abscisas $\\xi = \\pm 1/\\sqrt{3}$ no están en los extremos ni equiespaciadas: están donde los errores por exceso y por defecto se cancelan exactamente para cualquier cúbica.',
          en: 'The two-point rule. The abscissae $\\xi = \\pm 1/\\sqrt{3}$ are neither at the ends nor equally spaced: they sit where the over- and under-estimates cancel exactly for any cubic.',
        } },

        { kind: 'h', text: { es: 'De dónde salen los puntos', en: 'Where the points come from' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Plantear las incógnitas', en: 'Set up the unknowns' },
              text: {
                es: 'Con dos puntos hay cuatro incógnitas: $\\xi_1$, $\\xi_2$, $w_1$, $w_2$. Cuatro incógnitas permiten imponer cuatro condiciones, así que exigimos exactitud para $f = 1,\\ \\xi,\\ \\xi^2,\\ \\xi^3$.',
                en: 'With two points there are four unknowns: $\\xi_1$, $\\xi_2$, $w_1$, $w_2$. Four unknowns allow four conditions, so we demand exactness for $f = 1,\\ \\xi,\\ \\xi^2,\\ \\xi^3$.',
              },
            },
            {
              title: { es: 'Escribir las cuatro ecuaciones', en: 'Write the four equations' },
              text: {
                es: 'Para cada monomio, la suma ponderada debe igualar la integral exacta sobre $[-1,1]$.',
                en: 'For each monomial, the weighted sum must equal the exact integral over $[-1,1]$.',
              },
              tex: 'w_1 + w_2 = 2, \\quad w_1\\xi_1 + w_2\\xi_2 = 0, \\quad w_1\\xi_1^2 + w_2\\xi_2^2 = \\tfrac{2}{3}, \\quad w_1\\xi_1^3 + w_2\\xi_2^3 = 0',
            },
            {
              title: { es: 'Resolver por simetría', en: 'Solve by symmetry' },
              text: {
                es: 'Las condiciones impares sugieren $\\xi_2 = -\\xi_1$ y $w_1 = w_2$. La primera da $w_1 = w_2 = 1$; la tercera da $2\\xi_1^2 = 2/3$.',
                en: 'The odd conditions suggest $\\xi_2 = -\\xi_1$ and $w_1 = w_2$. The first gives $w_1 = w_2 = 1$; the third gives $2\\xi_1^2 = 2/3$.',
              },
              tex: '\\xi_{1,2} = \\mp\\frac{1}{\\sqrt{3}} = \\mp 0.577350269, \\qquad w_1 = w_2 = 1',
            },
            {
              title: { es: 'Comprobar el grado 4', en: 'Check degree 4' },
              text: {
                es: 'Con $f = \\xi^4$: la cuadratura da $2\\cdot(1/3)^2 = 2/9 = 0.2222$, mientras que el valor exacto es $2/5 = 0.4$. Falla, como anuncia la regla $2n-1 = 3$. El error es grande porque la cuarta potencia está fuera de su alcance.',
                en: 'With $f = \\xi^4$: quadrature gives $2\\cdot(1/3)^2 = 2/9 = 0.2222$, whereas the exact value is $2/5 = 0.4$. It fails, exactly as the rule $2n-1 = 3$ predicts. The error is large because the fourth power is outside its reach.',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Puntos n', en: 'Points n' },
            { es: 'Abscisas ξᵢ', en: 'Abscissae ξᵢ' },
            { es: 'Pesos wᵢ', en: 'Weights wᵢ' },
            { es: 'Grado exacto', en: 'Exact degree' },
          ],
          rows: [
            [
              { es: '1', en: '1' },
              { es: '$0$', en: '$0$' },
              { es: '$2$', en: '$2$' },
              { es: '1 (lineal)', en: '1 (linear)' },
            ],
            [
              { es: '2', en: '2' },
              { es: '$\\pm 1/\\sqrt{3} = \\pm 0.5773503$', en: '$\\pm 1/\\sqrt{3} = \\pm 0.5773503$' },
              { es: '$1,\\ 1$', en: '$1,\\ 1$' },
              { es: '3 (cúbica)', en: '3 (cubic)' },
            ],
            [
              { es: '3', en: '3' },
              { es: '$0,\\ \\pm\\sqrt{3/5} = \\pm 0.7745967$', en: '$0,\\ \\pm\\sqrt{3/5} = \\pm 0.7745967$' },
              { es: '$8/9,\\ 5/9,\\ 5/9$', en: '$8/9,\\ 5/9,\\ 5/9$' },
              { es: '5 (quíntica)', en: '5 (quintic)' },
            ],
            [
              { es: '4', en: '4' },
              { es: '$\\pm 0.3399810,\\ \\pm 0.8611363$', en: '$\\pm 0.3399810,\\ \\pm 0.8611363$' },
              { es: '$0.6521452,\\ 0.3478548$', en: '$0.6521452,\\ 0.3478548$' },
              { es: '7', en: '7' },
            ],
          ],
          caption: {
            es: 'Estos números están cableados en todos los códigos de elementos finitos del mundo. Son las raíces de los polinomios de Legendre, de ahí el nombre completo: cuadratura de Gauss–Legendre.',
            en: 'These numbers are hard-coded into every finite element code on the planet. They are the roots of the Legendre polynomials, hence the full name: Gauss–Legendre quadrature.',
          },
        },
        {
          kind: 'math',
          id: 'form-gauss-1pt',
          name: { es: 'Regla de Gauss de 1 punto', en: '1-point Gauss rule' },
          tex: '\\int_{-1}^{1} f(\\xi)\\,\\dd\\xi \\approx 2\\,f(0)',
          tags: ['quadrature', 'numerical-integration'],
          caption: {
            es: 'La regla del punto medio. Exacta para rectas, y es la base de la integración reducida de los elementos lineales.',
            en: 'The midpoint rule. Exact for straight lines, and the basis of reduced integration in linear elements.',
          },
        },
        {
          kind: 'math',
          id: 'form-gauss-2pt',
          name: { es: 'Regla de Gauss de 2 puntos', en: '2-point Gauss rule' },
          tex: '\\int_{-1}^{1} f(\\xi)\\,\\dd\\xi \\approx f\\!\\left(-\\tfrac{1}{\\sqrt{3}}\\right) + f\\!\\left(+\\tfrac{1}{\\sqrt{3}}\\right)',
          tags: ['quadrature', 'numerical-integration'],
          caption: {
            es: 'Dos evaluaciones, exactitud hasta grado 3. Es la regla estándar para integrar elementos lineales de forma completa.',
            en: 'Two evaluations, exact to degree 3. It is the standard rule for fully integrating linear elements.',
          },
        },
        {
          kind: 'math',
          id: 'form-gauss-3pt',
          name: { es: 'Regla de Gauss de 3 puntos', en: '3-point Gauss rule' },
          tex: '\\int_{-1}^{1} f(\\xi)\\,\\dd\\xi \\approx \\tfrac{5}{9}f\\!\\left(-\\sqrt{\\tfrac{3}{5}}\\right) + \\tfrac{8}{9}f(0) + \\tfrac{5}{9}f\\!\\left(\\sqrt{\\tfrac{3}{5}}\\right)',
          tags: ['quadrature', 'numerical-integration'],
          caption: {
            es: 'Exacta hasta grado 5. La regla por defecto para elementos cuadráticos en cada dirección.',
            en: 'Exact to degree 5. The default rule for quadratic elements in each direction.',
          },
        },
        {
          kind: 'math',
          id: 'form-gauss-interval-map',
          name: { es: 'Cambio a un intervalo cualquiera', en: 'Mapping to an arbitrary interval' },
          tex: '\\int_a^b g(x)\\,\\dd x = \\frac{b-a}{2}\\int_{-1}^{1} g\\!\\left(\\frac{a+b}{2} + \\frac{b-a}{2}\\xi\\right)\\dd\\xi',
          tags: ['quadrature', 'numerical-integration'],
          caption: {
            es: 'El factor $(b-a)/2$ es el jacobiano del cambio de variable en 1D. Es exactamente el mismo objeto que aparecerá generalizado en [elementos isoparamétricos](/learn/formulation/isoparametric-elements).',
            en: 'The factor $(b-a)/2$ is the Jacobian of the 1-D change of variable. It is exactly the same object that will reappear, generalised, in [isoparametric elements](/learn/formulation/isoparametric-elements).',
          },
        },

        { kind: 'h', text: { es: 'En 2D y 3D: producto tensorial', en: 'In 2-D and 3-D: tensor product' } },
        {
          kind: 'math',
          id: 'form-gauss-2d',
          name: { es: 'Cuadratura de Gauss en 2D', en: '2-D Gauss quadrature' },
          tex: '\\int_{-1}^{1}\\!\\!\\int_{-1}^{1} f(\\xi,\\eta)\\,\\dd\\xi\\,\\dd\\eta \\;\\approx\\; \\sum_{i=1}^{n}\\sum_{j=1}^{n} w_i\\,w_j\\,f(\\xi_i,\\eta_j)',
          tags: ['quadrature', 'numerical-integration', '2d'],
          caption: {
            es: 'Se aplica la regla 1D en cada dirección y se multiplican los pesos. Una regla $2\\times2$ usa 4 puntos; $3\\times3$, nueve; en 3D, $2\\times2\\times2 = 8$ y $3\\times3\\times3 = 27$.',
            en: 'Apply the 1-D rule in each direction and multiply the weights. A $2\\times2$ rule uses 4 points; $3\\times3$, nine; in 3-D, $2\\times2\\times2 = 8$ and $3\\times3\\times3 = 27$.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Triángulos y tetraedros van aparte', en: 'Triangles and tetrahedra are different' },
          text: {
            es: 'El producto tensorial sólo funciona sobre dominios cuadrados. Para triángulos y tetraedros se usan reglas específicas en coordenadas de área o volumen: 1 punto en el centroide (exacta hasta grado 1), 3 puntos (grado 2), 7 puntos (grado 5). Son tablas distintas, pero la idea es idéntica.',
            en: 'The tensor product only works on square domains. Triangles and tetrahedra use dedicated rules in area or volume coordinates: 1 centroid point (exact to degree 1), 3 points (degree 2), 7 points (degree 5). Different tables, identical idea.',
          },
        },

        { kind: 'h', text: { es: 'Integración completa y reducida', en: 'Full and reduced integration' } },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Completa', en: 'Full' },
            { es: 'Reducida', en: 'Reduced' },
            { es: 'Consecuencia', en: 'Consequence' },
          ],
          rows: [
            [
              { es: 'Q4 (bilineal)', en: 'Q4 (bilinear)' },
              { es: '$2\\times2$ = 4 puntos', en: '$2\\times2$ = 4 points' },
              { es: '$1\\times1$ = 1 punto', en: '$1\\times1$ = 1 point' },
              { es: 'Reducida cura el *shear locking* pero abre modos de reloj de arena', en: 'Reduced cures shear locking but opens hourglass modes' },
            ],
            [
              { es: 'Q8 (cuadrático)', en: 'Q8 (quadratic)' },
              { es: '$3\\times3$ = 9 puntos', en: '$3\\times3$ = 9 points' },
              { es: '$2\\times2$ = 4 puntos', en: '$2\\times2$ = 4 points' },
              { es: 'Reducida es la opción habitual: más rápida y sin *locking*', en: 'Reduced is the usual choice: faster and no locking' },
            ],
            [
              { es: 'Hexaedro de 8 nodos', en: '8-node hexahedron' },
              { es: '$2^3$ = 8 puntos', en: '$2^3$ = 8 points' },
              { es: '1 punto', en: '1 point' },
              { es: 'Base de los elementos explícitos (Módulo 8): barato pero exige control de *hourglass*', en: 'Basis of explicit elements (Module 8): cheap but needs hourglass control' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Modos de energía nula', en: 'Zero-energy modes' },
          text: {
            es: 'Si integras con menos puntos de los necesarios, existen patrones de deformación que valen cero **en todos los puntos de Gauss** y por tanto no producen energía: el elemento no se opone a ellos. En la deformada aparecen como un enrejado ondulado — el característico *hourglassing*. No es un problema de malla sino de integración, y el remedio es activar el control de hourglass o usar integración completa (Módulo 4).',
            en: 'If you integrate with fewer points than required, there exist deformation patterns that are zero **at every Gauss point** and therefore produce no energy: the element does not resist them. In the deformed shape they appear as a wavy lattice — the characteristic hourglassing. It is not a mesh problem but an integration one, and the fix is to switch on hourglass control or use full integration (Module 4).',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Los puntos de Gauss son los mejores puntos de esfuerzo', en: 'Gauss points are the best stress points' },
          text: {
            es: 'No es casualidad que tu software calcule esfuerzos en los puntos de Gauss y luego los extrapole a los nodos. En esos puntos la derivada de la solución MEF es **superconvergente**: tiene un orden más de precisión que en cualquier otro punto del elemento. Se los conoce como puntos de Barlow. Por eso un esfuerzo leído en el centroide es más fiable que uno leído en una esquina.',
            en: 'It is no accident that your software computes stresses at the Gauss points and then extrapolates to the nodes. At those points the derivative of the FEM solution is **superconvergent**: one order more accurate than anywhere else in the element. They are known as Barlow points. This is why a stress read at the centroid is more trustworthy than one read at a corner.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'isoparametric-elements',
      minutes: 22,
      title: { es: 'Elementos isoparamétricos y el Jacobiano', en: 'Isoparametric elements and the Jacobian' },
      summary: {
        es: 'La idea que permite mallar geometría real: usar las mismas funciones de forma para interpolar la geometría y el desplazamiento. Y el precio que se paga, que se llama Jacobiano.',
        en: 'The idea that lets you mesh real geometry: use the same shape functions to interpolate geometry and displacement. And the price, which is called the Jacobian.',
      },
      objectives: [
        { es: 'Escribir el mapeo isoparamétrico entre elemento padre y real.', en: 'Write the isoparametric map between parent and real element.' },
        { es: 'Calcular el Jacobiano y usarlo para transformar derivadas.', en: 'Compute the Jacobian and use it to transform derivatives.' },
        { es: 'Montar el algoritmo completo de cálculo de $[k]$.', en: 'Put together the complete algorithm for computing $[k]$.' },
        { es: 'Interpretar físicamente un Jacobiano nulo o negativo.', en: 'Physically interpret a zero or negative Jacobian.' },
      ],
      keyTerms: ['isoparametric', 'jacobian-matrix', 'gauss-quadrature'],
      exercises: ['ex-form-jacobian-quad'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo lo anterior se escribió en coordenadas naturales $(\\xi,\\eta)$ sobre un cuadrado perfecto. Las piezas reales no se mallan con cuadrados perfectos. El puente entre ambos mundos es la idea isoparamétrica, y es probablemente la más elegante de todo el método.',
            en: 'Everything so far was written in natural coordinates $(\\xi,\\eta)$ on a perfect square. Real parts are not meshed with perfect squares. The bridge between the two worlds is the isoparametric idea, and it is probably the most elegant one in the whole method.',
          },
        },
        { kind: 'figure', diagram: 'isoparametric-mapping', caption: {
          es: 'El elemento padre vive siempre en el cuadrado $[-1,1]^2$; el elemento real puede estar girado, estirado y distorsionado. Las mismas funciones de forma hacen las dos cosas: mapear la geometría e interpolar el desplazamiento.',
          en: 'The parent element always lives on the square $[-1,1]^2$; the real element may be rotated, stretched and distorted. The same shape functions do both jobs: mapping the geometry and interpolating the displacement.',
        } },
        {
          kind: 'math',
          id: 'form-isoparametric-map',
          name: { es: 'Mapeo isoparamétrico', en: 'Isoparametric mapping' },
          tex: 'x(\\xi,\\eta) = \\sum_{i} N_i(\\xi,\\eta)\\,x_i, \\qquad y(\\xi,\\eta) = \\sum_{i} N_i(\\xi,\\eta)\\,y_i',
          tags: ['isoparametric', 'mapping', 'fem'],
          caption: {
            es: 'Compara con $u = \\sum N_i u_i$: son la misma fórmula. De ahí el nombre — *iso*, igual; *paramétrico*, parámetros de interpolación. La geometría se interpola como si fuese un campo más.',
            en: 'Compare with $u = \\sum N_i u_i$: it is the same formula. Hence the name — *iso*, same; *parametric*, interpolation parameters. The geometry is interpolated as if it were just another field.',
          },
          vars: [
            { sym: 'x_i,\\ y_i', desc: { es: 'Coordenadas reales del nodo $i$', en: 'Real coordinates of node $i$' }, unit: '\\mathrm{m}' },
            { sym: '\\xi,\\ \\eta', desc: { es: 'Coordenadas naturales en el elemento padre, $[-1,1]$', en: 'Natural coordinates on the parent element, $[-1,1]$' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Familia', en: 'Family' },
            { es: 'Geometría frente a campo', en: 'Geometry versus field' },
            { es: 'Uso típico', en: 'Typical use' },
          ],
          rows: [
            [
              { es: '**Subparamétrico**', en: '**Subparametric**' },
              { es: 'Geometría de orden menor que el campo', en: 'Geometry of lower order than the field' },
              { es: 'Elemento cuadrático de lados rectos', en: 'Quadratic element with straight sides' },
            ],
            [
              { es: '**Isoparamétrico**', en: '**Isoparametric**' },
              { es: 'El mismo orden en ambos', en: 'The same order for both' },
              { es: 'Prácticamente todo el MEF moderno', en: 'Practically all modern FEM' },
            ],
            [
              { es: '**Superparamétrico**', en: '**Superparametric**' },
              { es: 'Geometría de orden mayor que el campo', en: 'Geometry of higher order than the field' },
              { es: 'Raro; puede fallar el *patch test*', en: 'Rare; may fail the patch test' },
            ],
          ],
          caption: {
            es: 'Un elemento cuadrático isoparamétrico puede tener **lados curvos**, porque la geometría se interpola con parábolas. Por eso un Q8 o un Tet10 siguen la superficie de un agujero mucho mejor que sus equivalentes lineales.',
            en: 'A quadratic isoparametric element can have **curved sides**, because the geometry is interpolated with parabolas. That is why a Q8 or a Tet10 follows the surface of a hole far better than its linear equivalent.',
          },
        },

        { kind: 'h', text: { es: 'El Jacobiano', en: 'The Jacobian' } },
        {
          kind: 'p',
          text: {
            es: 'Hay un problema: $\\mat{B}$ necesita derivadas respecto de $x$ e $y$, pero las funciones de forma están escritas en $\\xi$ y $\\eta$. La regla de la cadena da la relación, y su matriz de coeficientes es el Jacobiano.',
            en: 'There is a problem: $\\mat{B}$ needs derivatives with respect to $x$ and $y$, but the shape functions are written in $\\xi$ and $\\eta$. The chain rule gives the relation, and its coefficient matrix is the Jacobian.',
          },
        },
        {
          kind: 'math',
          id: 'form-jacobian',
          name: { es: 'Matriz jacobiana del mapeo', en: 'Jacobian matrix of the mapping' },
          tex: '\\mat{J} = \\begin{bmatrix} \\pd{x}{\\xi} & \\pd{y}{\\xi} \\\\[6pt] \\pd{x}{\\eta} & \\pd{y}{\\eta} \\end{bmatrix} = \\begin{bmatrix} \\sum_i \\pd{N_i}{\\xi}x_i & \\sum_i \\pd{N_i}{\\xi}y_i \\\\[6pt] \\sum_i \\pd{N_i}{\\eta}x_i & \\sum_i \\pd{N_i}{\\eta}y_i \\end{bmatrix}',
          tags: ['jacobian', 'isoparametric', 'mapping'],
          caption: {
            es: 'Mide cuánto se estira y se gira el elemento padre al convertirse en el real. Se calcula **en cada punto de Gauss**, porque en un elemento distorsionado cambia de un punto a otro.',
            en: 'It measures how much the parent element is stretched and rotated to become the real one. It is computed **at every Gauss point**, because on a distorted element it changes from point to point.',
          },
          vars: [
            { sym: '\\mat{J}', desc: { es: 'Matriz jacobiana, $2\\times2$ en 2D y $3\\times3$ en 3D', en: 'Jacobian matrix, $2\\times2$ in 2-D and $3\\times3$ in 3-D' }, unit: '\\mathrm{m}' },
            { sym: '\\det\\mat{J}', desc: { es: 'Determinante: factor de escala de área (o volumen)', en: 'Determinant: area (or volume) scale factor' }, unit: '\\mathrm{m^2}' },
          ],
        },
        {
          kind: 'math',
          id: 'form-derivative-transform',
          name: { es: 'Transformación de derivadas', en: 'Derivative transformation' },
          tex: '\\begin{Bmatrix} \\pd{N_i}{x} \\\\[6pt] \\pd{N_i}{y} \\end{Bmatrix} = \\mat{J}^{-1} \\begin{Bmatrix} \\pd{N_i}{\\xi} \\\\[6pt] \\pd{N_i}{\\eta} \\end{Bmatrix}',
          tags: ['jacobian', 'isoparametric', 'b-matrix'],
          caption: {
            es: 'Aquí se construye $\\mat{B}$ realmente. Y aquí está el peligro: **si $\\mat{J}$ no es invertible, no hay $\\mat{B}$ y no hay elemento.**',
            en: 'This is where $\\mat{B}$ is actually built. And this is where the danger lies: **if $\\mat{J}$ is not invertible, there is no $\\mat{B}$ and no element.**',
          },
        },
        {
          kind: 'math',
          id: 'form-jacobian-area',
          name: { es: 'Transformación del diferencial de área', en: 'Area differential transformation' },
          tex: '\\dd\\Omega = \\dd x\\,\\dd y = \\det\\mat{J}\\;\\dd\\xi\\,\\dd\\eta',
          tags: ['jacobian', 'isoparametric', 'quadrature'],
          caption: {
            es: 'Para un elemento 1D de longitud $L$, $\\det\\mat{J} = L/2$: exactamente el factor $(b-a)/2$ del cambio de intervalo de la sesión anterior.',
            en: 'For a 1-D element of length $L$, $\\det\\mat{J} = L/2$: exactly the $(b-a)/2$ factor from the interval change in the previous session.',
          },
        },
        {
          kind: 'math',
          id: 'form-element-stiffness-iso',
          name: { es: 'Rigidez isoparamétrica evaluada por Gauss', en: 'Isoparametric stiffness evaluated by Gauss' },
          tex: '[k]^{(e)} = \\int_{-1}^{1}\\!\\!\\int_{-1}^{1} \\mat{B}\\T\\mat{D}\\,\\mat{B}\\;t\\,\\det\\mat{J}\\;\\dd\\xi\\,\\dd\\eta \\;\\approx\\; \\sum_{i=1}^{n}\\sum_{j=1}^{n} w_i w_j\\, \\mat{B}\\T\\mat{D}\\,\\mat{B}\\;t\\,\\det\\mat{J}\\Big|_{(\\xi_i,\\eta_j)}',
          tags: ['stiffness', 'isoparametric', 'quadrature', 'fem'],
          caption: {
            es: '**La ecuación que tu solver ejecuta millones de veces.** Todo el módulo converge aquí: forma débil, Galerkin, funciones de forma, matriz $\\mat{B}$, cuadratura de Gauss y Jacobiano, en una sola línea.',
            en: '**The equation your solver runs millions of times.** The whole module converges here: weak form, Galerkin, shape functions, the $\\mat{B}$ matrix, Gauss quadrature and the Jacobian, all in one line.',
          },
          vars: [
            { sym: 't', desc: { es: 'Espesor del elemento plano (1 en deformación plana)', en: 'Thickness of the plane element (1 in plane strain)' }, unit: '\\mathrm{m}' },
          ],
        },

        { kind: 'h', text: { es: 'El algoritmo completo', en: 'The complete algorithm' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Recorrer los puntos de Gauss', en: 'Loop over the Gauss points' },
              text: {
                es: 'Para un Q4 con integración completa son cuatro: $(\\pm 1/\\sqrt{3},\\ \\pm 1/\\sqrt{3})$, todos con peso 1. Todo lo que sigue se repite en cada uno.',
                en: 'For a fully integrated Q4 there are four: $(\\pm 1/\\sqrt{3},\\ \\pm 1/\\sqrt{3})$, all with weight 1. Everything that follows repeats at each one.',
              },
            },
            {
              title: { es: 'Evaluar las derivadas naturales', en: 'Evaluate the natural derivatives' },
              text: {
                es: 'Se calculan $\\partial N_i/\\partial\\xi$ y $\\partial N_i/\\partial\\eta$ en ese punto. Son expresiones cerradas y baratísimas: para el Q4, $\\partial N_i/\\partial\\xi = \\tfrac{1}{4}\\xi_i(1+\\eta_i\\eta)$.',
                en: 'Compute $\\partial N_i/\\partial\\xi$ and $\\partial N_i/\\partial\\eta$ at that point. They are closed-form and dirt cheap: for the Q4, $\\partial N_i/\\partial\\xi = \\tfrac{1}{4}\\xi_i(1+\\eta_i\\eta)$.',
              },
            },
            {
              title: { es: 'Construir J y su determinante', en: 'Build J and its determinant' },
              text: {
                es: 'Se multiplican esas derivadas por las coordenadas nodales reales. Aquí es donde entra la geometría concreta del elemento, y donde el solver comprueba el signo del determinante.',
                en: 'Multiply those derivatives by the real nodal coordinates. This is where the element’s actual geometry enters, and where the solver checks the sign of the determinant.',
              },
              tex: '\\det\\mat{J} = \\pd{x}{\\xi}\\pd{y}{\\eta} - \\pd{y}{\\xi}\\pd{x}{\\eta}',
            },
            {
              title: { es: 'Invertir J y armar B', en: 'Invert J and assemble B' },
              text: {
                es: 'Con $\\mat{J}^{-1}$ se pasan las derivadas a $x$ e $y$ y se colocan en las filas y columnas correspondientes de $\\mat{B}$. Para un $2\\times2$ la inversa es inmediata.',
                en: 'With $\\mat{J}^{-1}$ the derivatives move to $x$ and $y$ and are placed in the right rows and columns of $\\mat{B}$. For a $2\\times2$ the inverse is immediate.',
              },
            },
            {
              title: { es: 'Acumular', en: 'Accumulate' },
              text: {
                es: 'Se suma la contribución del punto a la matriz del elemento. Al terminar los cuatro puntos, $[k]$ está completa y lista para ensamblar.',
                en: 'Add the point’s contribution to the element matrix. After all four points, $[k]$ is complete and ready for assembly.',
              },
              tex: '[k] \\mathrel{+}= w_i\\,w_j\\;\\mat{B}\\T\\mat{D}\\,\\mat{B}\\;t\\;\\det\\mat{J}',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Esos cinco pasos son, literalmente, el bucle interno de cualquier código de elementos finitos. Un modelo de 500 000 hexaedros con integración completa ejecuta este bucle cuatro millones de veces sólo para montar $[K]$ — y eso ocurre antes de que empiece a resolver.',
            en: 'Those five steps are, literally, the inner loop of any finite element code. A model of 500,000 fully integrated hexahedra runs this loop four million times just to build $[K]$ — and that happens before it starts solving.',
          },
        },

        { kind: 'h', text: { es: 'Jacobiano nulo y negativo', en: 'Zero and negative Jacobian' } },
        {
          kind: 'p',
          text: {
            es: 'El determinante del Jacobiano es un factor de escala de área. Su signo y su magnitud dicen cosas muy concretas sobre la forma del elemento:',
            en: 'The Jacobian determinant is an area scale factor. Its sign and magnitude say very concrete things about the element’s shape:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Valor de det J', en: 'Value of det J' },
            { es: 'Significado geométrico', en: 'Geometric meaning' },
            { es: 'Qué hace el solver', en: 'What the solver does' },
          ],
          rows: [
            [
              { es: 'Constante y positivo', en: 'Constant and positive' },
              { es: 'Elemento sin distorsión (paralelogramo o rectángulo)', en: 'Undistorted element (parallelogram or rectangle)' },
              { es: 'Precisión óptima', en: 'Optimal accuracy' },
            ],
            [
              { es: 'Positivo pero variable', en: 'Positive but varying' },
              { es: 'Elemento distorsionado; la razón máx/mín es el *Jacobian ratio*', en: 'Distorted element; the max/min ratio is the Jacobian ratio' },
              { es: 'Advertencia de calidad si la razón supera ~5–10', en: 'Quality warning if the ratio exceeds about 5–10' },
            ],
            [
              { es: 'Cero en algún punto', en: 'Zero somewhere' },
              { es: 'El mapeo colapsa: dos puntos distintos del padre van al mismo punto real', en: 'The map collapses: two distinct parent points land on the same real point' },
              { es: '$\\mat{J}^{-1}$ no existe; error fatal', en: '$\\mat{J}^{-1}$ does not exist; fatal error' },
            ],
            [
              { es: 'Negativo', en: 'Negative' },
              { es: 'El elemento está **invertido o plegado** sobre sí mismo', en: 'The element is **inverted or folded** on itself' },
              { es: '«Negative Jacobian»: el análisis se detiene', en: '“Negative Jacobian”: the analysis stops' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Físicamente, un Jacobiano negativo significa que el mapeo **ha dejado de ser biunívoco**: el elemento real tiene volumen negativo en esa zona, como un calcetín vuelto del revés. Las causas habituales son un ángulo interior mayor de 180° (cuadrilátero cóncavo), un nodo intermedio desplazado demasiado lejos del centro del lado, o una malla deformada por grandes desplazamientos en un análisis no lineal.',
            en: 'Physically, a negative Jacobian means the map **has stopped being one-to-one**: the real element has negative volume there, like a sock turned inside out. Usual causes are an interior angle above 180° (concave quadrilateral), a mid-side node moved too far from the edge centre, or a mesh distorted by large displacements in a nonlinear analysis.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La regla del cuarto de lado', en: 'The quarter-point rule' },
          text: {
            es: 'En un elemento cuadrático, el nodo intermedio debe estar dentro del **cuarto central** de su lado. Si lo desplazas exactamente al cuarto, $\\det\\mat{J} = 0$ en el nodo esquina; si lo pasas, el Jacobiano se vuelve negativo. Esto es también una herramienta deliberada: el **elemento de punto en cuarto** se usa en mecánica de fractura para reproducir la singularidad $1/\\sqrt{r}$ del frente de grieta (Módulo 11).',
            en: 'In a quadratic element the mid-side node must sit within the **middle half** of its edge. Move it exactly to the quarter point and $\\det\\mat{J} = 0$ at the corner node; move it further and the Jacobian turns negative. This is also a deliberate tool: the **quarter-point element** is used in fracture mechanics to reproduce the $1/\\sqrt{r}$ crack-tip singularity (Module 11).',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Si el error aparece al mallar**, la geometría tiene caras delgadas, aristas muy cortas o superficies casi tangentes. Se arregla simplificando el CAD o refinando localmente (Módulo 5).',
              en: '**If the error appears while meshing**, the geometry has sliver faces, very short edges or nearly tangent surfaces. Fix it by simplifying the CAD or refining locally (Module 5).',
            },
            {
              es: '**Si aparece a mitad de un análisis no lineal**, la malla se ha distorsionado al deformarse. Se arregla con pasos de carga menores, remallado adaptativo o una malla inicial pre-distorsionada en sentido contrario (Módulo 8).',
              en: '**If it appears mid-way through a nonlinear analysis**, the mesh has distorted as it deformed. Fix it with smaller load steps, adaptive remeshing, or an initial mesh pre-distorted the other way (Module 8).',
            },
            {
              es: '**Nunca se arregla bajando la tolerancia de calidad.** El elemento no está «un poco mal»: es matemáticamente inválido.',
              en: '**It is never fixed by lowering the quality tolerance.** The element is not “slightly bad”: it is mathematically invalid.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La cadena completa', en: 'The complete chain' },
          text: {
            es: 'Cierra el módulo recorriéndola entera: **ecuación diferencial** → multiplicar por un peso e integrar por partes → **forma débil** → elegir $w = N$ (**Galerkin**, equivalente a minimizar la **energía potencial**) → interpolar con **funciones de forma** → derivar para obtener $\\mat{B}$ → integrar $\\mat{B}\\T\\mat{D}\\mat{B}$ por **cuadratura de Gauss** sobre el elemento **isoparamétrico** → **ensamblar** → imponer condiciones esenciales → resolver $[K]\\{u\\}=\\{F\\}$. Cada mensaje de error que verás en tu carrera apunta a uno de estos eslabones.',
            en: 'Close the module by walking the whole chain: **differential equation** → multiply by a weight and integrate by parts → **weak form** → choose $w = N$ (**Galerkin**, equivalent to minimising **potential energy**) → interpolate with **shape functions** → differentiate to get $\\mat{B}$ → integrate $\\mat{B}\\T\\mat{D}\\mat{B}$ by **Gauss quadrature** over the **isoparametric** element → **assemble** → impose essential conditions → solve $[K]\\{u\\}=\\{F\\}$. Every error message you will meet in your career points at one of these links.',
          },
        },
      ],
    },
  ],
}
