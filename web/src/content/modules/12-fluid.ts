import type { Module } from '../types'

export const fluid: Module = {
  id: 'fluid',
  track: 'reference',
  number: 12,
  icon: 'fluid',
  title: { es: 'Dinámica de fluidos computacional (CFD)', en: 'Computational Fluid Dynamics (CFD)' },
  summary: {
    es: 'Las ecuaciones de Navier-Stokes, por qué el término convectivo lo complica todo, cómo se modela la turbulencia y qué significa realmente mallar bien una pared.',
    en: 'The Navier–Stokes equations, why the convective term ruins everything, how turbulence is modelled, and what meshing a wall properly actually means.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'navier-stokes',
      minutes: 18,
      title: { es: 'Las ecuaciones de Navier-Stokes', en: 'The Navier–Stokes equations' },
      summary: {
        es: 'Conservación de masa, cantidad de movimiento y energía escritas sobre un volumen de control. Un solo término no lineal explica por qué el CFD es difícil.',
        en: 'Conservation of mass, momentum and energy written over a control volume. A single nonlinear term explains why CFD is hard.',
      },
      objectives: [
        { es: 'Escribir las tres leyes de conservación y nombrar cada término físicamente.', en: 'Write the three conservation laws and name each term physically.' },
        { es: 'Explicar por qué el término convectivo es no lineal y qué consecuencias tiene.', en: 'Explain why the convective term is nonlinear and what follows from that.' },
        { es: 'Interpretar el número de Reynolds como una relación de fuerzas.', en: 'Interpret the Reynolds number as a ratio of forces.' },
        { es: 'Decidir si un flujo es laminar o turbulento antes de abrir el software.', en: 'Decide whether a flow is laminar or turbulent before opening the software.' },
      ],
      keyTerms: ['navier-stokes-equations', 'continuity-equation', 'convective-term', 'reynolds-number', 'turbulence'],
      exercises: ['ex-cfd-reynolds-regime'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En [Fundamentos](/learn/foundations/what-is-simulation) viste que todo análisis estructural se reduce a una ecuación de equilibrio más condiciones de frontera. En fluidos la estructura es la misma, pero hay **tres** leyes de conservación en lugar de una, y el dominio ya no se mueve con el material: se queda quieto mientras el fluido lo atraviesa.',
            en: 'In [Foundations](/learn/foundations/what-is-simulation) you saw that every structural analysis reduces to one equilibrium equation plus boundary conditions. In fluids the structure is the same, but there are **three** conservation laws instead of one, and the domain no longer moves with the material: it stays put while the fluid flows through it.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Ese cambio de punto de vista — de seguir a una partícula (*lagrangiano*) a mirar un volumen fijo (*euleriano*) — es el origen de todo lo que sigue, incluida la dificultad.',
            en: 'That change of viewpoint — from following a particle (*Lagrangian*) to watching a fixed volume (*Eulerian*) — is the origin of everything that follows, difficulty included.',
          },
        },
        {
          kind: 'figure',
          diagram: 'navier-stokes-control-volume',
          caption: {
            es: 'Un volumen de control fijo en el seno del flujo. Cada término de la ecuación de cantidad de movimiento actúa sobre una cara concreta: la convección entra y sale, la presión empuja, la viscosidad arrastra tangencialmente y la gravedad actúa sobre todo el volumen.',
            en: 'A control volume held fixed in the flow. Every term of the momentum equation acts on a specific face: convection enters and leaves, pressure pushes, viscosity drags tangentially, and gravity acts on the whole volume.',
          },
        },

        { kind: 'h', text: { es: 'Conservación de masa', en: 'Conservation of mass' } },
        {
          kind: 'p',
          text: {
            es: 'La masa no se crea ni se destruye. Sobre un volumen fijo eso significa: lo que se acumula dentro es exactamente lo que entra menos lo que sale.',
            en: 'Mass is neither created nor destroyed. Over a fixed volume that means: what accumulates inside is exactly what comes in minus what goes out.',
          },
        },
        {
          kind: 'math',
          id: 'cfd-continuity',
          name: { es: 'Ecuación de continuidad', en: 'Continuity equation' },
          tex: '\\pd{\\rho}{t} + \\nabla \\cdot (\\rho\\, \\vec{u}) = 0',
          tags: ['cfd', 'conservation', 'mass'],
          caption: {
            es: 'Acumulación más divergencia del flujo másico igual a cero. Es la versión diferencial de «lo que entra menos lo que sale».',
            en: 'Accumulation plus the divergence of the mass flux equals zero. It is the differential form of “in minus out”.',
          },
          vars: [
            { sym: '\\rho', desc: { es: 'Densidad del fluido', en: 'Fluid density' }, unit: '\\mathrm{kg/m^3}' },
            { sym: '\\vec{u}', desc: { es: 'Campo de velocidad', en: 'Velocity field' }, unit: '\\mathrm{m/s}' },
            { sym: 't', desc: { es: 'Tiempo', en: 'Time' }, unit: '\\mathrm{s}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Si la densidad es constante — líquidos, y gases por debajo de $\\mathrm{Ma} \\approx 0.3$ — la ecuación colapsa a una restricción puramente cinemática sobre el campo de velocidad:',
            en: 'If density is constant — liquids, and gases below $\\mathrm{Ma} \\approx 0.3$ — the equation collapses to a purely kinematic constraint on the velocity field:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-continuity-incompressible',
          name: { es: 'Continuidad incompresible', en: 'Incompressible continuity' },
          tex: '\\nabla \\cdot \\vec{u} = 0',
          tags: ['cfd', 'conservation', 'incompressible'],
          caption: {
            es: 'El campo de velocidad es solenoidal: ningún punto es fuente ni sumidero. Esta inocente ecuación es la que obliga a los algoritmos tipo SIMPLE o PISO, porque la presión ya no tiene ecuación propia — aparece sólo como el multiplicador que **impone** esta restricción.',
            en: 'The velocity field is solenoidal: no point is a source or a sink. This innocent equation is what forces SIMPLE- or PISO-type algorithms, because pressure no longer has an equation of its own — it appears only as the multiplier that **enforces** this constraint.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: '¿Dónde está la ecuación de la presión?', en: 'Where is the pressure equation?' },
          text: {
            es: 'No existe. En flujo incompresible la presión no es una variable termodinámica sino un multiplicador de Lagrange que fuerza $\\nabla \\cdot \\vec{u} = 0$. Por eso todo solver incompresible resuelve una **ecuación de corrección de presión** derivada, y por eso los residuos de continuidad suelen ser los últimos en bajar.',
            en: 'There isn’t one. In incompressible flow, pressure is not a thermodynamic variable but a Lagrange multiplier enforcing $\\nabla \\cdot \\vec{u} = 0$. That is why every incompressible solver solves a derived **pressure-correction equation**, and why continuity residuals are usually the last to drop.',
          },
        },

        { kind: 'h', text: { es: 'La derivada material', en: 'The material derivative' } },
        {
          kind: 'p',
          text: {
            es: 'Antes de escribir la cantidad de movimiento hace falta un operador. La segunda ley de Newton se aplica a una **partícula de fluido**, pero nosotros miramos un punto fijo del espacio. El puente entre ambos es la derivada material:',
            en: 'Before writing momentum we need one operator. Newton’s second law applies to a **fluid particle**, but we are watching a fixed point in space. The bridge between the two is the material derivative:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-material-derivative',
          name: { es: 'Derivada material', en: 'Material derivative' },
          tex: '\\frac{D\\phi}{Dt} \\;=\\; \\underbrace{\\pd{\\phi}{t}}_{\\text{local}} \\;+\\; \\underbrace{(\\vec{u}\\cdot\\nabla)\\,\\phi}_{\\text{convectivo}}',
          tags: ['cfd', 'kinematics'],
          caption: {
            es: 'La tasa de cambio que **siente la partícula** es la variación local en el punto más la que experimenta por desplazarse a una región distinta. Un flujo puede ser estacionario ($\\partial\\phi/\\partial t = 0$) y aun así acelerar: eso ocurre en cualquier tobera.',
            en: 'The rate of change **the particle feels** is the local variation at the point plus what it picks up by moving into a different region. A flow can be steady ($\\partial\\phi/\\partial t = 0$) and still accelerate: that happens in any nozzle.',
          },
          vars: [
            { sym: '\\phi', desc: { es: 'Cualquier propiedad transportada (velocidad, temperatura, especie)', en: 'Any transported property (velocity, temperature, species)' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Conservación de cantidad de movimiento', en: 'Conservation of momentum' } },
        {
          kind: 'p',
          text: {
            es: 'Ahora sí: $\\vec{F} = m\\vec{a}$ escrita por unidad de volumen, con la derivada material a la izquierda y todas las fuerzas a la derecha. Éstas son las ecuaciones de Navier-Stokes.',
            en: 'Now for it: $\\vec{F} = m\\vec{a}$ written per unit volume, with the material derivative on the left and every force on the right. These are the Navier–Stokes equations.',
          },
        },
        {
          kind: 'math',
          id: 'cfd-momentum',
          name: { es: 'Ecuaciones de Navier-Stokes (cantidad de movimiento)', en: 'Navier–Stokes equations (momentum)' },
          tex: '\\underbrace{\\rho\\,\\pd{\\vec{u}}{t}}_{\\text{transitorio}} + \\underbrace{\\rho\\,(\\vec{u}\\cdot\\nabla)\\,\\vec{u}}_{\\text{convectivo}} \\;=\\; \\underbrace{-\\nabla p}_{\\text{presión}} + \\underbrace{\\mu \\nabla^{2}\\vec{u}}_{\\text{viscoso}} + \\underbrace{\\rho\\,\\vec{g}}_{\\text{fuerza másica}}',
          tags: ['cfd', 'navier-stokes', 'momentum'],
          caption: {
            es: 'Forma incompresible con viscosidad constante. De izquierda a derecha: lo que cambia en el punto, lo que el flujo arrastra consigo, el empuje de la presión, el rozamiento interno y el peso.',
            en: 'Incompressible form with constant viscosity. Left to right: what changes at the point, what the flow carries with it, the push of pressure, internal friction, and weight.',
          },
          vars: [
            { sym: 'p', desc: { es: 'Presión', en: 'Pressure' }, unit: '\\mathrm{Pa}' },
            { sym: '\\mu', desc: { es: 'Viscosidad dinámica', en: 'Dynamic viscosity' }, unit: '\\mathrm{Pa\\,s}' },
            { sym: '\\vec{g}', desc: { es: 'Aceleración de las fuerzas másicas (gravedad, flotación, Coriolis)', en: 'Body-force acceleration (gravity, buoyancy, Coriolis)' }, unit: '\\mathrm{m/s^2}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Término', en: 'Term' },
            { es: 'Qué representa', en: 'What it represents' },
            { es: 'Cuándo domina', en: 'When it dominates' },
          ],
          rows: [
            [
              { es: '$\\rho\\,\\partial\\vec{u}/\\partial t$ — **transitorio**', en: '$\\rho\\,\\partial\\vec{u}/\\partial t$ — **transient**' },
              { es: 'Inercia por variación temporal en el punto', en: 'Inertia from temporal variation at the point' },
              { es: 'Arranques, pulsaciones, desprendimiento de vórtices', en: 'Start-ups, pulsations, vortex shedding' },
            ],
            [
              { es: '$\\rho\\,(\\vec{u}\\cdot\\nabla)\\vec{u}$ — **convectivo**', en: '$\\rho\\,(\\vec{u}\\cdot\\nabla)\\vec{u}$ — **convective**' },
              { es: 'Inercia por transporte: el fluido se lleva su propia cantidad de movimiento', en: 'Transport inertia: the fluid carries its own momentum along' },
              { es: 'Siempre que $\\mathrm{Re}$ es alto. **Es el término no lineal**', en: 'Whenever $\\mathrm{Re}$ is high. **This is the nonlinear term**' },
            ],
            [
              { es: '$-\\nabla p$ — **presión**', en: '$-\\nabla p$ — **pressure**' },
              { es: 'Fuerza normal por unidad de volumen', en: 'Normal force per unit volume' },
              { es: 'Siempre; es el motor de casi todo flujo interno', en: 'Always; it drives nearly every internal flow' },
            ],
            [
              { es: '$\\mu \\nabla^{2}\\vec{u}$ — **viscoso**', en: '$\\mu \\nabla^{2}\\vec{u}$ — **viscous**' },
              { es: 'Difusión de cantidad de movimiento por rozamiento interno', en: 'Momentum diffusion by internal friction' },
              { es: 'Cerca de las paredes y a $\\mathrm{Re}$ bajo (lubricación, microfluídica)', en: 'Near walls and at low $\\mathrm{Re}$ (lubrication, microfluidics)' },
            ],
            [
              { es: '$\\rho\\,\\vec{g}$ — **fuerza másica**', en: '$\\rho\\,\\vec{g}$ — **body force**' },
              { es: 'Peso, flotación, fuerzas centrífugas en marco rotante', en: 'Weight, buoyancy, centrifugal forces in a rotating frame' },
              { es: 'Convección natural, superficie libre, separadores', en: 'Natural convection, free surfaces, separators' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Aquí está toda la dificultad del CFD', en: 'All of CFD’s difficulty is right here' },
          text: {
            es: 'El término convectivo contiene la incógnita **multiplicada por su propia derivada**: $u\\,\\partial u/\\partial x$. Es cuadrático en $\\vec{u}$, y por tanto **no lineal**. Esa única palabra tiene tres consecuencias que vas a pagar en cada simulación: no hay superposición (no puedes sumar casos de carga como en el [Módulo 6](/learn/statics)), el sistema discreto hay que resolverlo **iterando**, y para $\\mathrm{Re}$ grande la solución deja de ser estable y única — eso se llama turbulencia.',
            en: 'The convective term contains the unknown **multiplied by its own derivative**: $u\\,\\partial u/\\partial x$. It is quadratic in $\\vec{u}$, hence **nonlinear**. That single word has three consequences you will pay for in every simulation: no superposition (you cannot add load cases the way you do in [Module 6](/learn/statics)), the discrete system must be solved by **iteration**, and at large $\\mathrm{Re}$ the solution stops being stable and unique — that is turbulence.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Compáralo con el análisis estático lineal: allí $[K]\\{u\\}=\\{F\\}$ se resuelve **una vez**. Aquí la matriz depende de la solución, así que hay que construirla, resolver, actualizar y repetir, igual que en el [Módulo 8](/learn/nonlinear) — pero con miles de iteraciones en lugar de decenas.',
            en: 'Compare that with linear statics: there, $[K]\\{u\\}=\\{F\\}$ is solved **once**. Here the matrix depends on the solution, so you build it, solve, update and repeat — just as in [Module 8](/learn/nonlinear), but with thousands of iterations instead of tens.',
          },
        },

        { kind: 'h', text: { es: 'Conservación de energía', en: 'Conservation of energy' } },
        {
          kind: 'p',
          text: {
            es: 'La tercera ley sólo hace falta cuando hay transferencia de calor, flujo compresible o propiedades que dependen de la temperatura. Es la ecuación del [Módulo 10](/learn/thermal) con un término convectivo añadido:',
            en: 'The third law is needed only when there is heat transfer, compressible flow, or temperature-dependent properties. It is the equation from [Module 10](/learn/thermal) with a convective term added:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-energy',
          name: { es: 'Ecuación de la energía (forma térmica)', en: 'Energy equation (thermal form)' },
          tex: '\\rho c_p \\left( \\pd{T}{t} + \\vec{u}\\cdot\\nabla T \\right) = \\nabla\\cdot(k\\,\\nabla T) + \\Phi + \\dot{q}',
          tags: ['cfd', 'conservation', 'energy', 'thermal'],
          caption: {
            es: 'Convección a la izquierda, conducción y generación a la derecha. $\\Phi$ es la disipación viscosa: calor generado por el propio rozamiento del fluido, despreciable salvo en flujos muy rápidos o muy viscosos.',
            en: 'Convection on the left, conduction and generation on the right. $\\Phi$ is viscous dissipation: heat generated by the fluid’s own friction, negligible except in very fast or very viscous flows.',
          },
          vars: [
            { sym: 'T', desc: { es: 'Temperatura', en: 'Temperature' }, unit: '\\mathrm{K}' },
            { sym: 'c_p', desc: { es: 'Calor específico a presión constante', en: 'Specific heat at constant pressure' }, unit: '\\mathrm{J/(kg\\,K)}' },
            { sym: 'k', desc: { es: 'Conductividad térmica', en: 'Thermal conductivity' }, unit: '\\mathrm{W/(m\\,K)}' },
            { sym: '\\Phi', desc: { es: 'Disipación viscosa', en: 'Viscous dissipation' }, unit: '\\mathrm{W/m^3}' },
            { sym: '\\dot{q}', desc: { es: 'Generación volumétrica de calor', en: 'Volumetric heat generation' }, unit: '\\mathrm{W/m^3}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Si tu problema es isotermo e incompresible, **no actives la ecuación de energía**. Cada ecuación adicional es otra variable por celda, otro residuo que vigilar y otra fuente de divergencia. En CFD la disciplina de resolver sólo lo necesario vale más que en ninguna otra disciplina del curso.',
            en: 'If your problem is isothermal and incompressible, **do not switch on the energy equation**. Every extra equation is another variable per cell, another residual to watch and another source of divergence. In CFD the discipline of solving only what you need pays off more than anywhere else in this course.',
          },
        },

        { kind: 'h', text: { es: 'El número de Reynolds', en: 'The Reynolds number' } },
        {
          kind: 'p',
          text: {
            es: 'Antes de tocar el software, el número más importante de todo el módulo. Sale de comparar el término convectivo con el viscoso: $\\rho U^2/L$ frente a $\\mu U/L^2$.',
            en: 'Before you touch the software, the most important number in this whole module. It comes from comparing the convective term with the viscous one: $\\rho U^2/L$ against $\\mu U/L^2$.',
          },
        },
        {
          kind: 'math',
          id: 'cfd-reynolds',
          name: { es: 'Número de Reynolds', en: 'Reynolds number' },
          tex: '\\mathrm{Re} = \\frac{\\rho\\,U\\,L}{\\mu} = \\frac{U\\,L}{\\nu} = \\frac{\\text{fuerzas de inercia}}{\\text{fuerzas viscosas}}',
          tags: ['cfd', 'dimensionless', 'turbulence'],
          caption: {
            es: 'Adimensional. $L$ es la **longitud característica** que corresponda al problema: el diámetro en una tubería, la cuerda en un perfil, la distancia al borde de ataque en una placa plana. Cambiar de $L$ cambia el valor y el criterio de transición — conviene decir siempre cuál usaste.',
            en: 'Dimensionless. $L$ is whichever **characteristic length** the problem calls for: diameter in a pipe, chord on an aerofoil, distance from the leading edge on a flat plate. Changing $L$ changes both the value and the transition criterion — always state which one you used.',
          },
          vars: [
            { sym: 'U', desc: { es: 'Velocidad característica del flujo', en: 'Characteristic flow velocity' }, unit: '\\mathrm{m/s}' },
            { sym: 'L', desc: { es: 'Longitud característica', en: 'Characteristic length' }, unit: '\\mathrm{m}' },
            { sym: '\\nu', desc: { es: 'Viscosidad cinemática, $\\nu = \\mu/\\rho$', en: 'Kinematic viscosity, $\\nu = \\mu/\\rho$' }, unit: '\\mathrm{m^2/s}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Configuración', en: 'Configuration' },
            { es: 'Longitud $L$', en: 'Length $L$' },
            { es: 'Laminar', en: 'Laminar' },
            { es: 'Turbulento', en: 'Turbulent' },
          ],
          rows: [
            [
              { es: 'Tubería interna', en: 'Internal pipe flow' },
              { es: 'Diámetro $D$', en: 'Diameter $D$' },
              { es: '$\\mathrm{Re} < 2300$', en: '$\\mathrm{Re} < 2300$' },
              { es: '$\\mathrm{Re} > 4000$', en: '$\\mathrm{Re} > 4000$' },
            ],
            [
              { es: 'Placa plana', en: 'Flat plate' },
              { es: 'Distancia $x$ al borde', en: 'Distance $x$ from the edge' },
              { es: '$\\mathrm{Re}_x < 5\\times10^{5}$', en: '$\\mathrm{Re}_x < 5\\times10^{5}$' },
              { es: '$\\mathrm{Re}_x > 10^{6}$', en: '$\\mathrm{Re}_x > 10^{6}$' },
            ],
            [
              { es: 'Cilindro / esfera', en: 'Cylinder / sphere' },
              { es: 'Diámetro $D$', en: 'Diameter $D$' },
              { es: '$\\mathrm{Re} < 1$ (Stokes)', en: '$\\mathrm{Re} < 1$ (Stokes)' },
              { es: 'Estela turbulenta desde $\\mathrm{Re}\\approx 400$', en: 'Turbulent wake from $\\mathrm{Re}\\approx 400$' },
            ],
            [
              { es: 'Convección natural', en: 'Natural convection' },
              { es: 'Altura $H$ (usar Rayleigh)', en: 'Height $H$ (use Rayleigh)' },
              { es: '$\\mathrm{Ra} < 10^{9}$', en: '$\\mathrm{Ra} < 10^{9}$' },
              { es: '$\\mathrm{Ra} > 10^{9}$', en: '$\\mathrm{Ra} > 10^{9}$' },
            ],
          ],
          caption: {
            es: 'Entre laminar y turbulento hay una franja de **transición** que ningún modelo RANS estándar predice bien. Si tu caso cae ahí, dilo en el informe: es una limitación, no un resultado.',
            en: 'Between laminar and turbulent lies a **transitional** band that no standard RANS model predicts well. If your case falls there, say so in the report: it is a limitation, not a result.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error de arranque más caro', en: 'The most expensive start-up mistake' },
          text: {
            es: 'Calcula $\\mathrm{Re}$ **a mano, antes de mallar**. Determina si necesitas modelo de turbulencia, qué modelo, cuántas celdas de capa límite y si el caso es estacionario o no. Mallar primero y pensar después significa, casi siempre, volver a mallar.',
            en: 'Compute $\\mathrm{Re}$ **by hand, before meshing**. It decides whether you need a turbulence model, which one, how many boundary-layer cells, and whether the case is steady at all. Meshing first and thinking afterwards almost always means meshing again.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Nadie ha demostrado todavía que las ecuaciones de Navier-Stokes en 3D tengan solución suave para todo tiempo — es uno de los problemas del milenio, con un millón de dólares esperando. Mientras tanto, nosotros las resolvemos numéricamente todos los días. Cómo se discretizan es lo que viene en la [siguiente sesión](/learn/fluid/fvm-vs-fem).',
            en: 'Nobody has yet proved that the 3-D Navier–Stokes equations admit a smooth solution for all time — it is one of the Millennium Prize problems, with a million dollars waiting. Meanwhile we solve them numerically every day. How they get discretised is the [next session](/learn/fluid/fvm-vs-fem).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'fvm-vs-fem',
      minutes: 15,
      title: { es: 'Volúmenes finitos contra elementos finitos', en: 'Finite volumes versus finite elements' },
      summary: {
        es: 'Por qué el CFD comercial se construyó sobre volúmenes finitos y la mecánica de sólidos sobre elementos finitos. No es historia: es conservación local.',
        en: 'Why commercial CFD was built on finite volumes and solid mechanics on finite elements. It is not history — it is local conservation.',
      },
      objectives: [
        { es: 'Explicar qué conserva exactamente el método de volúmenes finitos.', en: 'Explain what the finite volume method conserves exactly.' },
        { es: 'Contrastar dónde viven las incógnitas en MVF y en MEF.', en: 'Contrast where the unknowns live in FVM and in FEM.' },
        { es: 'Reconocer el papel del esquema de interpolación de flujos (upwind, central).', en: 'Recognise the role of the flux interpolation scheme (upwind, central).' },
        { es: 'Relacionar la difusión numérica con el orden del esquema y la calidad de malla.', en: 'Relate numerical diffusion to scheme order and mesh quality.' },
      ],
      keyTerms: ['finite-volume-method', 'control-volume', 'convective-term'],
      exercises: ['ex-cfd-reynolds-regime'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Los dos métodos parten del mismo problema y acaban en un sistema algebraico. La diferencia está en **qué se impone exactamente y qué sólo en promedio**, y en un flujo esa diferencia tiene consecuencias físicas inmediatas.',
            en: 'Both methods start from the same problem and end in an algebraic system. The difference is **what gets enforced exactly and what only on average** — and in a flow that difference has immediate physical consequences.',
          },
        },
        {
          kind: 'figure',
          diagram: 'fvm-vs-fem',
          caption: {
            es: 'Izquierda: en MVF la incógnita es el **valor medio en la celda** y el flujo a través de la cara compartida se calcula una sola vez. Derecha: en MEF la incógnita vive en los nodos y la solución se interpola dentro del elemento con funciones de forma.',
            en: 'Left: in FVM the unknown is the **cell-average value**, and the flux through the shared face is computed exactly once. Right: in FEM the unknown lives at the nodes and the solution is interpolated inside the element with shape functions.',
          },
        },

        { kind: 'h', text: { es: 'El balance que resuelve el MVF', en: 'The balance FVM solves' } },
        {
          kind: 'p',
          text: {
            es: 'El MVF no discretiza la forma diferencial. Integra la ley de conservación sobre cada celda y aplica el teorema de la divergencia, de modo que todas las derivadas espaciales se convierten en **flujos a través de caras**:',
            en: 'FVM does not discretise the differential form. It integrates the conservation law over each cell and applies the divergence theorem, so every spatial derivative becomes a **flux through faces**:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-fvm-balance',
          name: { es: 'Balance integral sobre un volumen de control', en: 'Integral balance over a control volume' },
          tex: '\\frac{\\partial}{\\partial t}\\int_{V} \\rho\\phi \\,\\dd V \\;+\\; \\oint_{S} \\rho\\phi\\, \\vec{u}\\cdot\\vec{n}\\, \\dd S \\;=\\; \\oint_{S} \\Gamma\\,\\nabla\\phi\\cdot\\vec{n}\\, \\dd S \\;+\\; \\int_{V} S_\\phi \\,\\dd V',
          tags: ['cfd', 'fvm', 'conservation'],
          caption: {
            es: 'Acumulación + convección = difusión + fuentes. Obsérvese que es **exacta**: no se ha aproximado nada todavía. La discretización aparece sólo al evaluar las integrales de cara.',
            en: 'Accumulation + convection = diffusion + sources. Note that it is **exact**: nothing has been approximated yet. Discretisation enters only when the face integrals are evaluated.',
          },
          vars: [
            { sym: '\\phi', desc: { es: 'Variable transportada por unidad de masa ($1$ para masa, $u_i$ para cantidad de movimiento, $h$ para entalpía)', en: 'Transported variable per unit mass ($1$ for mass, $u_i$ for momentum, $h$ for enthalpy)' }, unit: '-' },
            { sym: '\\Gamma', desc: { es: 'Coeficiente de difusión ($\\mu$, $k/c_p$, …)', en: 'Diffusion coefficient ($\\mu$, $k/c_p$, …)' }, unit: '\\mathrm{kg/(m\\,s)}' },
            { sym: 'S_\\phi', desc: { es: 'Término fuente por unidad de volumen', en: 'Source term per unit volume' }, unit: '-' },
            { sym: '\\vec{n}', desc: { es: 'Normal exterior a la cara', en: 'Outward face normal' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Al discretizar, la integral de superficie se convierte en una suma sobre las caras de la celda:',
            en: 'On discretisation the surface integral becomes a sum over the cell’s faces:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-fvm-discrete',
          name: { es: 'Balance discreto de celda', en: 'Discrete cell balance' },
          tex: '\\frac{(\\rho\\phi)_P^{n+1} - (\\rho\\phi)_P^{n}}{\\Delta t}\\,V_P \\;+\\; \\sum_{f} F_f\\,\\phi_f \\;=\\; \\sum_{f} \\Gamma_f \\,\\frac{\\phi_N - \\phi_P}{d_{PN}}\\,A_f \\;+\\; S_P V_P',
          tags: ['cfd', 'fvm', 'discretization'],
          caption: {
            es: 'El flujo másico $F_f$ de una cara es **uno solo**: entra en el balance de la celda $P$ con un signo y en el de su vecina $N$ con el opuesto. Esa simetría es la conservación exacta.',
            en: 'A face’s mass flux $F_f$ is **a single number**: it enters cell $P$’s balance with one sign and its neighbour $N$’s with the opposite. That symmetry is exact conservation.',
          },
          vars: [
            { sym: 'F_f', desc: { es: 'Flujo másico a través de la cara $f$', en: 'Mass flux through face $f$' }, unit: '\\mathrm{kg/s}' },
            { sym: '\\phi_f', desc: { es: 'Valor de $\\phi$ interpolado en la cara — **aquí está el esquema**', en: 'Value of $\\phi$ interpolated at the face — **this is where the scheme lives**' }, unit: '-' },
            { sym: 'd_{PN}', desc: { es: 'Distancia entre centroides vecinos', en: 'Distance between neighbouring centroids' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Por qué esto importa en un fluido', en: 'Why this matters in a fluid' },
          text: {
            es: 'Como el flujo de cara es idéntico para las dos celdas vecinas, al sumar el balance de **todas** las celdas los términos internos se cancelan y queda exactamente el balance global: lo que entra por la entrada sale por la salida, hasta el último dígito, con malla gruesa o fina. En un problema donde el caudal, el empuje o la potencia térmica son el resultado, esa garantía no es un detalle: es el motivo por el que el CFD industrial se construyó sobre MVF.',
            en: 'Because the face flux is identical for the two neighbouring cells, summing the balance over **all** cells cancels the interior terms and leaves exactly the global balance: what enters the inlet leaves the outlet, to the last digit, on a coarse mesh or a fine one. In a problem whose answer *is* the flow rate, the thrust or the heat duty, that guarantee is not a detail — it is why industrial CFD was built on FVM.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El MEF también conserva, pero **en sentido integral y global**, por construcción de la forma débil (ver [Módulo 3](/learn/formulation/weak-form)). Un elemento aislado no cumple su propio balance: sólo el ensamblaje completo lo hace. En sólidos eso da igual, porque lo que te interesa es el campo de desplazamientos. En fluidos, donde los errores de conservación se acumulan aguas abajo a lo largo de toda la malla, importa muchísimo.',
            en: 'FEM conserves too, but **in an integral, global sense**, by construction of the weak form (see [Module 3](/learn/formulation/weak-form)). An isolated element does not satisfy its own balance: only the full assembly does. In solids that is irrelevant, because what you want is the displacement field. In fluids, where conservation errors accumulate downstream across the whole mesh, it matters enormously.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Volúmenes finitos (MVF)', en: 'Finite volumes (FVM)' },
            { es: 'Elementos finitos (MEF)', en: 'Finite elements (FEM)' },
          ],
          rows: [
            [
              { es: 'Punto de partida', en: 'Starting point' },
              { es: 'Forma **integral** de la conservación', en: '**Integral** form of conservation' },
              { es: 'Forma **débil** (residuos ponderados)', en: '**Weak** form (weighted residuals)' },
            ],
            [
              { es: 'Dónde vive la incógnita', en: 'Where the unknown lives' },
              { es: 'Valor medio en el centroide de la celda', en: 'Cell-average value at the centroid' },
              { es: 'Valores nodales + funciones de forma', en: 'Nodal values + shape functions' },
            ],
            [
              { es: 'Conservación local', en: 'Local conservation' },
              { es: '**Exacta**, celda a celda', en: '**Exact**, cell by cell' },
              { es: 'Sólo global (elemento a elemento, no)', en: 'Global only (not element by element)' },
            ],
            [
              { es: 'Orden alto', en: 'High order' },
              { es: 'Difícil en mallas no estructuradas', en: 'Awkward on unstructured meshes' },
              { es: 'Natural: basta subir el orden polinómico', en: 'Natural: just raise the polynomial order' },
            ],
            [
              { es: 'Convección dominante', en: 'Convection-dominated flow' },
              { es: 'Se trata con esquemas *upwind*', en: 'Handled with *upwind* schemes' },
              { es: 'Necesita estabilización (SUPG, GLS)', en: 'Needs stabilisation (SUPG, GLS)' },
            ],
            [
              { es: 'Dominio habitual', en: 'Usual domain' },
              { es: 'Fluidos, combustión, multifásico', en: 'Fluids, combustion, multiphase' },
              { es: 'Sólidos, estructuras, electromagnetismo', en: 'Solids, structures, electromagnetics' },
            ],
          ],
          caption: {
            es: 'La frontera no es tan nítida como parece: COMSOL resuelve fluidos con MEF estabilizado y algunos códigos estructurales explícitos usan ideas de volúmenes. Pero la tendencia es clara, y las razones son las de esta tabla.',
            en: 'The boundary is less sharp than it looks: COMSOL solves fluids with stabilised FEM, and some explicit structural codes borrow volume ideas. But the trend is clear, and the reasons are in this table.',
          },
        },

        { kind: 'h', text: { es: 'El verdadero problema: interpolar el flujo en la cara', en: 'The real problem: interpolating the face value' } },
        {
          kind: 'p',
          text: {
            es: 'La ecuación discreta es exacta salvo por un detalle: $\\phi_f$, el valor en la cara, no se conoce. Sólo se conocen los valores en los centroides. Cómo se estima ese valor define el **esquema de discretización**, y es la decisión numérica que más condiciona tu resultado.',
            en: 'The discrete equation is exact but for one detail: $\\phi_f$, the face value, is not known. Only centroid values are. How you estimate it defines the **discretisation scheme**, and it is the numerical decision that most shapes your result.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Diferencias centradas (CDS).** $\\phi_f$ es el promedio de los dos vecinos. Segundo orden, exacto para difusión pura, pero **inestable** cuando domina la convección: produce oscilaciones no físicas (velocidades negativas, temperaturas por debajo de la mínima del dominio).',
              en: '**Central differencing (CDS).** $\\phi_f$ is the average of the two neighbours. Second order, exact for pure diffusion, but **unstable** when convection dominates: it produces unphysical wiggles (negative velocities, temperatures below the domain minimum).',
            },
            {
              es: '**Upwind de primer orden (UDS).** $\\phi_f$ se toma de la celda situada **aguas arriba**. Incondicionalmente estable, siempre acotado, y por eso el valor por defecto de arranque. Precio: introduce **difusión numérica** — un término de difusión artificial que alisa gradientes reales y puede borrar una estela entera.',
              en: '**First-order upwind (UDS).** $\\phi_f$ is taken from the **upstream** cell. Unconditionally stable, always bounded, which is why it is the default for start-up. Price: it introduces **numerical diffusion** — an artificial diffusion term that smears real gradients and can erase an entire wake.',
            },
            {
              es: '**Upwind de segundo orden / QUICK / limitadores.** Usan dos celdas aguas arriba, o una mezcla limitada de centrado y upwind. Es el **estándar de calidad**: con lo que debes presentar tus resultados finales.',
              en: '**Second-order upwind / QUICK / limited schemes.** They use two upstream cells, or a limited blend of central and upwind. This is the **quality standard**: it is what final results should be run with.',
            },
          ],
        },
        {
          kind: 'math',
          id: 'cfd-cell-peclet',
          name: { es: 'Número de Péclet de celda', en: 'Cell Péclet number' },
          tex: '\\mathrm{Pe}_{\\Delta} = \\frac{\\rho\\, u\\, \\Delta x}{\\Gamma}',
          tags: ['cfd', 'fvm', 'dimensionless', 'stability'],
          caption: {
            es: 'Convección frente a difusión **dentro de una celda**. Con diferencias centradas, $\\mathrm{Pe}_\\Delta > 2$ garantiza oscilaciones. En CFD industrial $\\mathrm{Pe}_\\Delta$ vale cientos o miles, lo que explica por qué nadie usa centrado puro para la convección.',
            en: 'Convection versus diffusion **inside one cell**. With central differencing, $\\mathrm{Pe}_\\Delta > 2$ guarantees oscillations. In industrial CFD $\\mathrm{Pe}_\\Delta$ is in the hundreds or thousands, which is why nobody uses pure central differencing for convection.',
          },
          vars: [
            { sym: '\\Delta x', desc: { es: 'Tamaño de celda en la dirección del flujo', en: 'Cell size along the flow direction' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Difusión numérica: el engaño que converge', en: 'Numerical diffusion: the lie that converges' },
          text: {
            es: 'Un caso corrido en upwind de primer orden **converge mejor**, da campos suaves y tiene buena pinta. También puede haber duplicado la viscosidad efectiva del fluido sin avisarte, con lo que la estela se recompone antes de tiempo y la pérdida de carga sale baja. La difusión numérica crece con el tamaño de celda y con el ángulo entre el flujo y las caras: malla alineada con el flujo y esquema de segundo orden son las dos defensas.',
            en: 'A case run in first-order upwind **converges better**, gives smooth fields and looks fine. It may also have silently doubled the fluid’s effective viscosity, so the wake recovers too early and the pressure drop comes out low. Numerical diffusion grows with cell size and with the angle between the flow and the faces: a flow-aligned mesh and a second-order scheme are the two defences.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Arranca en primer orden', en: 'Start in first order' },
              text: {
                es: 'Primeras 200–500 iteraciones en upwind de primer orden. Es robusto y te lleva a un campo razonable desde una condición inicial pobre.',
                en: 'First 200–500 iterations in first-order upwind. It is robust and carries you to a reasonable field from a poor initial condition.',
              },
            },
            {
              title: { es: 'Cambia a segundo orden', en: 'Switch to second order' },
              text: {
                es: 'Una vez estabilizado, cambia el esquema de convección a segundo orden y vuelve a converger. Los residuos subirán momentáneamente: es normal, no es un fallo.',
                en: 'Once it settles, switch the convection scheme to second order and converge again. Residuals will jump momentarily: that is expected, not a failure.',
              },
            },
            {
              title: { es: 'Verifica el balance global', en: 'Check the global balance' },
              text: {
                es: 'Comprueba en el post-proceso que el caudal másico de entrada y el de salida coinciden dentro del 0.1 %, y lo mismo con la potencia térmica si resolviste energía. Es el equivalente en CFD de comprobar las reacciones en un análisis estructural.',
                en: 'In post-processing, confirm that the inlet and outlet mass flow rates agree within 0.1 %, and likewise the heat duty if you solved energy. It is the CFD equivalent of checking reactions in a structural analysis.',
              },
              tex: '\\left| \\dot{m}_{\\text{in}} - \\dot{m}_{\\text{out}} \\right| \\big/ \\dot{m}_{\\text{in}} < 10^{-3}',
            },
            {
              title: { es: 'Refina y repite', en: 'Refine and repeat' },
              text: {
                es: 'Si el resultado cambia al pasar de primer a segundo orden más de lo que cambia al refinar la malla, tu malla es demasiado gruesa para el esquema. Esto se cuantifica formalmente en el [Módulo 13](/learn/validation/benchmarking).',
                en: 'If the result changes more when going from first to second order than it changes when you refine the mesh, your mesh is too coarse for the scheme. This is quantified formally in [Module 13](/learn/validation/benchmarking).',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Los residuos **no** son una medida de precisión. Un residuo de $10^{-6}$ sólo dice que el sistema algebraico está resuelto; no dice nada sobre si las ecuaciones discretas representan bien la física. Vigila siempre, además de los residuos, una magnitud de ingeniería (la fuerza sobre el cuerpo, la pérdida de carga) y declara convergencia cuando **esa** magnitud se estabilice.',
            en: 'Residuals are **not** a measure of accuracy. A residual of $10^{-6}$ only says the algebraic system is solved; it says nothing about whether the discrete equations represent the physics. Alongside residuals, always monitor an engineering quantity (force on the body, pressure drop) and declare convergence when **that** quantity flattens.',
          },
        },

        { kind: 'h', text: { es: 'Acoplamiento presión-velocidad', en: 'Pressure–velocity coupling' } },
        {
          kind: 'p',
          text: {
            es: 'Queda una pieza que no existe en el MEF estructural. En flujo incompresible la presión no tiene ecuación propia, así que no se puede resolver la cantidad de movimiento y después «calcular la presión»: hay que construir una ecuación para ella a partir de la continuidad. De ahí salen los algoritmos que verás en el menú de tu solver.',
            en: 'One piece remains that has no counterpart in structural FEM. In incompressible flow pressure has no equation of its own, so you cannot solve momentum and then “compute the pressure”: an equation for it must be built out of continuity. That is where the algorithms in your solver’s menu come from.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**SIMPLE** (y su variante SIMPLEC). Segregado: resuelve cantidad de movimiento con una presión supuesta, corrige la presión para que se cumpla la continuidad, repite. Barato en memoria y el caballo de batalla de los casos estacionarios. Necesita sub-relajación y muchas iteraciones.',
              en: '**SIMPLE** (and its SIMPLEC variant). Segregated: solve momentum with a guessed pressure, correct the pressure to enforce continuity, repeat. Cheap in memory and the workhorse for steady cases. It needs under-relaxation and many iterations.',
            },
            {
              es: '**PISO.** Añade correcciones de presión adicionales por iteración. Pensado para transitorios, donde interesa avanzar en el tiempo con pocas iteraciones por paso.',
              en: '**PISO.** Adds extra pressure corrections per iteration. Designed for transients, where you want to advance in time with few iterations per step.',
            },
            {
              es: '**Acoplado (*coupled*).** Resuelve presión y velocidad en un único sistema. Converge en muchas menos iteraciones pero necesita del orden del doble de memoria. Si tienes RAM, suele ser la opción más rápida en tiempo de reloj.',
              en: '**Coupled.** Solves pressure and velocity as a single system. It converges in far fewer iterations but needs roughly twice the memory. If you have the RAM, it is usually the fastest in wall-clock time.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Si un caso estacionario con SIMPLE se estanca con los residuos planos pero altos, baja la sub-relajación de la presión (de 0.3 a 0.2) antes de tocar nada más. Si lo que hace es oscilar y divergir, el problema suele estar en la malla o en las condiciones de frontera, no en el algoritmo.',
            en: 'If a steady SIMPLE case stalls with flat but high residuals, lower the pressure under-relaxation (from 0.3 to 0.2) before touching anything else. If instead it oscillates and diverges, the problem is usually the mesh or the boundary conditions, not the algorithm.',
          },
        },

        { kind: 'h', text: { es: 'Calidad de malla: las métricas propias del MVF', en: 'Mesh quality: the metrics FVM cares about' } },
        {
          kind: 'p',
          text: {
            es: 'Las métricas del [Módulo 5](/learn/meshing) siguen valiendo, pero el MVF añade dos que en estructuras ni se miran, y que son las que de verdad rompen un caso de CFD:',
            en: 'The metrics from [Module 5](/learn/meshing) still apply, but FVM adds two that nobody looks at in structures — and they are the ones that actually break a CFD case:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Métrica', en: 'Metric' },
            { es: 'Qué mide', en: 'What it measures' },
            { es: 'Límite práctico', en: 'Practical limit' },
          ],
          rows: [
            [
              { es: '**No ortogonalidad**', en: '**Non-orthogonality**' },
              { es: 'Ángulo entre la línea que une dos centroides y la normal de su cara común', en: 'Angle between the centroid-to-centroid line and the shared face normal' },
              { es: '< 70° aceptable, < 40° bueno. Por encima de 85° el término difusivo necesita correcciones que degradan la convergencia', en: '< 70° acceptable, < 40° good. Above 85° the diffusion term needs corrections that degrade convergence' },
            ],
            [
              { es: '**Asimetría de celda (*skewness*)**', en: '**Cell skewness**' },
              { es: 'Desviación de la cara respecto de su forma ideal; desplaza el punto de interpolación', en: 'Deviation of the face from its ideal shape; it shifts the interpolation point' },
              { es: '< 0.95 obligatorio, < 0.85 recomendable', en: '< 0.95 mandatory, < 0.85 advisable' },
            ],
            [
              { es: '**Relación de aspecto**', en: '**Aspect ratio**' },
              { es: 'Alargamiento de la celda', en: 'Cell elongation' },
              { es: 'Hasta 1000 es **normal y deseable** en la capa límite; problemático en el núcleo', en: 'Up to 1000 is **normal and desirable** in the boundary layer; problematic in the core' },
            ],
            [
              { es: '**Razón de expansión**', en: '**Expansion ratio**' },
              { es: 'Salto de volumen entre celdas vecinas', en: 'Volume jump between neighbouring cells' },
              { es: '< 1.2 en zonas de gradiente; un salto brusco inyecta difusión numérica', en: '< 1.2 in gradient regions; an abrupt jump injects numerical diffusion' },
            ],
          ],
          caption: {
            es: 'Fíjate en la relación de aspecto: en un análisis estructural, 1000 sería un elemento inaceptable. En CFD es exactamente lo que quieres junto a la pared, porque el gradiente es enorme en la dirección normal y prácticamente nulo en la tangencial. La métrica no es mala — el criterio depende de la física.',
            en: 'Note the aspect ratio: in a structural analysis, 1000 would be an unacceptable element. In CFD it is exactly what you want at the wall, because the gradient is enormous normal to it and nearly zero along it. The metric is not wrong — the criterion depends on the physics.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La peor celda manda', en: 'The worst cell rules' },
          text: {
            es: 'En CFD basta **una** celda con asimetría de 0.99 — típicamente en una esquina de la capa de inflación o donde dos superficies se cortan en ángulo agudo — para que un caso entero diverja sin un mensaje de error útil. El promedio de calidad de la malla no te sirve de nada: mira siempre el **máximo** y localiza dónde está.',
            en: 'In CFD a **single** cell with 0.99 skewness — typically in a corner of the inflation layer, or where two surfaces meet at an acute angle — is enough to diverge an entire case with no useful error message. The mesh’s average quality tells you nothing: always look at the **maximum** and find out where it is.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'turbulence-models',
      minutes: 18,
      title: { es: 'Modelos de turbulencia', en: 'Turbulence models' },
      summary: {
        es: 'RANS, LES y DNS; el problema de cierre de los esfuerzos de Reynolds; y por qué k-ε y k-ω SST no son intercambiables.',
        en: 'RANS, LES and DNS; the Reynolds-stress closure problem; and why k-ε and k-ω SST are not interchangeable.',
      },
      objectives: [
        { es: 'Describir la turbulencia como un fenómeno multiescala y estimar su costo.', en: 'Describe turbulence as a multiscale phenomenon and estimate its cost.' },
        { es: 'Derivar el problema de cierre a partir de la descomposición de Reynolds.', en: 'Derive the closure problem from the Reynolds decomposition.' },
        { es: 'Elegir entre k-ε y k-ω SST con un criterio físico.', en: 'Choose between k-ε and k-ω SST on physical grounds.' },
        { es: 'Saber cuándo RANS no basta y hay que pasar a LES.', en: 'Know when RANS is not enough and LES is required.' },
      ],
      keyTerms: ['turbulence', 'rans', 'large-eddy-simulation', 'reynolds-stress', 'eddy-viscosity'],
      exercises: ['ex-cfd-dns-cost'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Prácticamente todo flujo de interés industrial es turbulento. Y la turbulencia no es ruido: es una solución perfectamente determinista de Navier-Stokes que resulta ser **caótica, tridimensional, transitoria y multiescala**. Las ecuaciones ya la contienen. El problema es que resolverlas tal cual es inasequible.',
            en: 'Practically every flow of industrial interest is turbulent. And turbulence is not noise: it is a perfectly deterministic solution of Navier–Stokes that happens to be **chaotic, three-dimensional, unsteady and multiscale**. The equations already contain it. The problem is that solving them as they stand is unaffordable.',
          },
        },
        {
          kind: 'figure',
          diagram: 'turbulence-models',
          caption: {
            es: 'Las tres estrategias. RANS promedia y modela toda la turbulencia; LES resuelve los remolinos grandes y modela sólo los pequeños; DNS no modela nada. El costo crece seis órdenes de magnitud de izquierda a derecha.',
            en: 'The three strategies. RANS averages and models all of the turbulence; LES resolves the large eddies and models only the small ones; DNS models nothing. Cost grows six orders of magnitude from left to right.',
          },
        },

        { kind: 'h', text: { es: 'La cascada de energía y por qué la DNS es inviable', en: 'The energy cascade and why DNS is unaffordable' } },
        {
          kind: 'p',
          text: {
            es: 'La energía entra en los remolinos grandes, del tamaño del dominio $L$, y se transfiere a remolinos cada vez menores hasta la escala de Kolmogorov $\\eta$, donde la viscosidad la disipa en calor. La separación entre ambas escalas crece con el Reynolds:',
            en: 'Energy enters at the large eddies, of the size of the domain $L$, and cascades down to ever smaller ones until the Kolmogorov scale $\\eta$, where viscosity dissipates it as heat. The separation between the two scales grows with Reynolds number:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-kolmogorov-scale',
          name: { es: 'Separación de escalas de Kolmogorov', en: 'Kolmogorov scale separation' },
          tex: '\\frac{L}{\\eta} \\sim \\mathrm{Re}^{3/4} \\qquad\\Longrightarrow\\qquad N_{\\text{celdas}} \\sim \\left(\\frac{L}{\\eta}\\right)^{3} \\sim \\mathrm{Re}^{9/4}',
          tags: ['cfd', 'turbulence', 'dns', 'cost'],
          caption: {
            es: 'Para resolver **todas** las escalas hace falta una celda por cada remolino disipativo, en las tres direcciones. Incluir el paso de tiempo eleva el costo total a $\\sim\\mathrm{Re}^{3}$.',
            en: 'Resolving **every** scale needs one cell per dissipative eddy, in all three directions. Including the time step raises the total cost to $\\sim\\mathrm{Re}^{3}$.',
          },
          vars: [
            { sym: '\\eta', desc: { es: 'Escala de Kolmogorov: el remolino más pequeño antes de que la viscosidad lo disipe', en: 'Kolmogorov scale: the smallest eddy before viscosity dissipates it' }, unit: '\\mathrm{m}' },
            { sym: 'N_{\\text{celdas}}', desc: { es: 'Número de celdas necesario para una DNS', en: 'Cell count needed for a DNS' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Pon números: el aire alrededor de un automóvil tiene $\\mathrm{Re} \\approx 5\\times10^{6}$. Eso da $N \\sim (5\\times10^{6})^{9/4} \\approx 10^{15}$ celdas. No hay — ni habrá en décadas — una máquina que guarde eso. La DNS es una herramienta de investigación sobre geometrías elementales a $\\mathrm{Re}$ modesto; no es una opción de ingeniería.',
            en: 'Put numbers on it: air around a car is at $\\mathrm{Re} \\approx 5\\times10^{6}$. That gives $N \\sim (5\\times10^{6})^{9/4} \\approx 10^{15}$ cells. No machine stores that, and none will for decades. DNS is a research tool for elementary geometries at modest $\\mathrm{Re}$; it is not an engineering option.',
          },
        },

        { kind: 'h', text: { es: 'RANS y el problema de cierre', en: 'RANS and the closure problem' } },
        {
          kind: 'p',
          text: {
            es: 'Si no puedes resolver las fluctuaciones, promédialas. Reynolds descompuso cada variable en una parte media y una fluctuante:',
            en: 'If you cannot resolve the fluctuations, average them. Reynolds split every variable into a mean part and a fluctuating one:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-reynolds-decomposition',
          name: { es: 'Descomposición de Reynolds', en: 'Reynolds decomposition' },
          tex: 'u_i(\\mathbf{x},t) = \\overline{u_i}(\\mathbf{x}) + u_i\'(\\mathbf{x},t), \\qquad \\overline{u_i\'} = 0',
          tags: ['cfd', 'turbulence', 'rans'],
          caption: {
            es: 'La media de la fluctuación es cero por definición. Lo que **no** es cero es la media de un producto de fluctuaciones, y ahí empieza el problema.',
            en: 'The mean of the fluctuation is zero by definition. What is **not** zero is the mean of a product of fluctuations — and that is where the trouble starts.',
          },
          vars: [
            { sym: '\\overline{u_i}', desc: { es: 'Velocidad media (lo que calcula RANS)', en: 'Mean velocity (what RANS computes)' }, unit: '\\mathrm{m/s}' },
            { sym: "u_i'", desc: { es: 'Fluctuación turbulenta', en: 'Turbulent fluctuation' }, unit: '\\mathrm{m/s}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Al sustituir y promediar la ecuación de cantidad de movimiento, todos los términos lineales sobreviven intactos. El **convectivo no**: por ser cuadrático deja un residuo que no se puede expresar con las variables medias.',
            en: 'Substituting and averaging the momentum equation, every linear term survives untouched. The **convective one does not**: being quadratic it leaves behind a residue that cannot be written in terms of the mean variables.',
          },
        },
        {
          kind: 'math',
          id: 'cfd-rans-momentum',
          name: { es: 'Ecuación RANS y esfuerzos de Reynolds', en: 'RANS equation and Reynolds stresses' },
          tex: '\\rho\\,\\overline{u_j}\\,\\pd{\\overline{u_i}}{x_j} = -\\pd{\\overline{p}}{x_i} + \\pd{}{x_j}\\left( \\mu\\,\\pd{\\overline{u_i}}{x_j} \\;\\underbrace{-\\; \\rho\\,\\overline{u_i\'u_j\'}}_{\\text{esfuerzos de Reynolds}} \\right)',
          tags: ['cfd', 'turbulence', 'rans', 'closure'],
          caption: {
            es: 'El tensor $-\\rho\\,\\overline{u_i\'u_j\'}$ tiene 6 componentes independientes nuevas y **ninguna ecuación propia**. Eso es el *problema de cierre*: 4 ecuaciones, 10 incógnitas. Todo modelo de turbulencia es una receta para inventar esas 6 componentes.',
            en: 'The tensor $-\\rho\\,\\overline{u_i\'u_j\'}$ brings 6 new independent components and **no equations of its own**. That is the *closure problem*: 4 equations, 10 unknowns. Every turbulence model is a recipe for inventing those 6 components.',
          },
          vars: [
            { sym: "\\overline{u_i'u_j'}", desc: { es: 'Tensor de esfuerzos de Reynolds (por unidad de densidad)', en: 'Reynolds stress tensor (per unit density)' }, unit: '\\mathrm{m^2/s^2}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Esto es lo que debes recordar', en: 'This is the thing to remember' },
          text: {
            es: 'Promediar Navier-Stokes **no simplifica el problema: lo abre**. Genera más incógnitas que ecuaciones. Un modelo de turbulencia no es una aproximación numérica mejorable refinando la malla; es **física inventada**, calibrada sobre un puñado de flujos canónicos. Cuando tu geometría se aleja de esos flujos, el modelo falla, y refinar no lo arregla.',
            en: 'Averaging Navier–Stokes **does not simplify the problem: it opens it up**. It creates more unknowns than equations. A turbulence model is not a numerical approximation you can improve by refining the mesh; it is **invented physics**, calibrated on a handful of canonical flows. When your geometry departs from those flows the model fails, and refining will not fix it.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La receta más extendida es la **hipótesis de Boussinesq**: suponer que la turbulencia se comporta como una viscosidad extra, análoga a la molecular pero mucho mayor.',
            en: 'The most widespread recipe is the **Boussinesq hypothesis**: assume turbulence behaves like an extra viscosity, analogous to the molecular one but far larger.',
          },
        },
        {
          kind: 'math',
          id: 'cfd-boussinesq',
          name: { es: 'Hipótesis de Boussinesq (viscosidad turbulenta)', en: 'Boussinesq hypothesis (eddy viscosity)' },
          tex: '-\\rho\\,\\overline{u_i\'u_j\'} = \\mu_t \\left( \\pd{\\overline{u_i}}{x_j} + \\pd{\\overline{u_j}}{x_i} \\right) - \\frac{2}{3}\\rho k\\,\\delta_{ij}',
          tags: ['cfd', 'turbulence', 'closure'],
          caption: {
            es: 'Reduce 6 incógnitas a 1: la viscosidad turbulenta $\\mu_t$. El precio es una hipótesis fuerte — que los esfuerzos de Reynolds están alineados con el gradiente de velocidad media — que falla en flujos con curvatura, rotación o chorros en impacto.',
            en: 'It reduces 6 unknowns to 1: the eddy viscosity $\\mu_t$. The price is a strong assumption — that the Reynolds stresses align with the mean velocity gradient — which fails in flows with curvature, rotation or impinging jets.',
          },
          vars: [
            { sym: '\\mu_t', desc: { es: 'Viscosidad turbulenta: **no es una propiedad del fluido**, es una propiedad del flujo', en: 'Eddy viscosity: **not a fluid property**, a property of the flow' }, unit: '\\mathrm{Pa\\,s}' },
            { sym: 'k', desc: { es: 'Energía cinética turbulenta, $k = \\tfrac{1}{2}\\overline{u_i\'u_i\'}$', en: 'Turbulent kinetic energy, $k = \\tfrac{1}{2}\\overline{u_i\'u_i\'}$' }, unit: '\\mathrm{m^2/s^2}' },
            { sym: '\\delta_{ij}', desc: { es: 'Delta de Kronecker', en: 'Kronecker delta' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'k-ε contra k-ω SST', en: 'k-ε versus k-ω SST' } },
        {
          kind: 'p',
          text: {
            es: 'Los modelos de dos ecuaciones calculan $\\mu_t$ resolviendo dos transportes adicionales. El clásico $k$-$\\varepsilon$ transporta la energía cinética turbulenta y su tasa de disipación:',
            en: 'Two-equation models compute $\\mu_t$ by solving two extra transport equations. The classic $k$-$\\varepsilon$ transports turbulent kinetic energy and its dissipation rate:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-eddy-viscosity-ke',
          name: { es: 'Viscosidad turbulenta en k-ε', en: 'Eddy viscosity in k-ε' },
          tex: '\\mu_t = \\rho\\, C_\\mu \\frac{k^{2}}{\\varepsilon}, \\qquad C_\\mu = 0.09',
          tags: ['cfd', 'turbulence', 'k-epsilon'],
          caption: {
            es: 'Las constantes ($C_\\mu = 0.09$, $C_{1\\varepsilon}=1.44$, …) se ajustaron en los años 70 contra flujos de cortadura libre. Son universales por decreto, no por derivación.',
            en: 'The constants ($C_\\mu = 0.09$, $C_{1\\varepsilon}=1.44$, …) were fitted in the 1970s against free shear flows. They are universal by decree, not by derivation.',
          },
          vars: [
            { sym: '\\varepsilon', desc: { es: 'Tasa de disipación de energía cinética turbulenta', en: 'Dissipation rate of turbulent kinetic energy' }, unit: '\\mathrm{m^2/s^3}' },
            { sym: 'C_\\mu', desc: { es: 'Constante de calibración del modelo', en: 'Model calibration constant' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Modelo', en: 'Model' },
            { es: 'Ecuaciones', en: 'Equations' },
            { es: 'Fuerte en', en: 'Strong at' },
            { es: 'Falla en', en: 'Fails at' },
          ],
          rows: [
            [
              { es: '**Spalart-Allmaras**', en: '**Spalart–Allmaras**' },
              { es: '1 (transporte de $\\tilde\\nu$)', en: '1 (transport of $\\tilde\\nu$)' },
              { es: 'Aerodinámica externa adherida; muy barato y robusto', en: 'Attached external aerodynamics; very cheap and robust' },
              { es: 'Flujos con separación masiva, chorros, recirculación', en: 'Massively separated flows, jets, recirculation' },
            ],
            [
              { es: '**k-ε realizable**', en: '**Realizable k-ε**' },
              { es: '2', en: '2' },
              { es: 'Flujo libre lejos de paredes, mezcladores, HVAC, chorros', en: 'Free stream away from walls, mixers, HVAC, jets' },
              { es: 'Gradiente de presión adverso: **retrasa la separación**', en: 'Adverse pressure gradient: **delays separation**' },
            ],
            [
              { es: '**k-ω estándar**', en: '**Standard k-ω**' },
              { es: '2', en: '2' },
              { es: 'Capa límite y subcapa viscosa; integra hasta la pared', en: 'Boundary layer and viscous sublayer; integrates to the wall' },
              { es: 'Sensible al valor de $\\omega$ en la corriente libre', en: 'Sensitive to the free-stream value of $\\omega$' },
            ],
            [
              { es: '**k-ω SST**', en: '**k-ω SST**' },
              { es: '2', en: '2' },
              { es: 'Separación, gradiente adverso, álabes, perfiles. **La opción por defecto razonable**', en: 'Separation, adverse gradients, blades, aerofoils. **The sensible default**' },
              { es: 'Caro en capa límite: exige $y^+ \\approx 1$ para explotarlo', en: 'Costly near walls: needs $y^+ \\approx 1$ to pay off' },
            ],
            [
              { es: '**RSM** (esfuerzos de Reynolds)', en: '**RSM** (Reynolds stress)' },
              { es: '7', en: '7' },
              { es: 'Ciclones, flujo con rotación fuerte, curvatura cerrada', en: 'Cyclones, strongly swirling flow, tight curvature' },
              { es: 'Convergencia difícil, muy sensible a la malla', en: 'Hard to converge, very mesh-sensitive' },
            ],
          ],
          caption: {
            es: 'El SST de Menter hace exactamente lo que su nombre sugiere: usa $k$-$\\omega$ cerca de la pared, donde es superior, y conmuta a $k$-$\\varepsilon$ lejos de ella, donde $k$-$\\omega$ es inestable. Esa mezcla, más un limitador del esfuerzo cortante, es lo que lo hizo el estándar industrial.',
            en: 'Menter’s SST does exactly what its name suggests: it uses $k$-$\\omega$ near the wall, where it is superior, and blends to $k$-$\\varepsilon$ far from it, where $k$-$\\omega$ is unstable. That blend, plus a shear-stress limiter, is what made it the industrial standard.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'k-ε y separación', en: 'k-ε and separation' },
          text: {
            es: 'El fallo clásico de $k$-$\\varepsilon$: sobreestima $\\mu_t$ bajo gradiente de presión adverso, lo que mantiene la capa límite adherida más de lo debido. El resultado práctico es una resistencia aerodinámica baja, una zona de recirculación pequeña y una pérdida de carga optimista. Si tu problema trata sobre **dónde se separa el flujo**, $k$-$\\varepsilon$ no es una elección conservadora: es una elección equivocada.',
            en: 'The classic $k$-$\\varepsilon$ failure: it overestimates $\\mu_t$ under an adverse pressure gradient, keeping the boundary layer attached longer than it should. The practical outcome is low drag, a short recirculation zone and an optimistic pressure drop. If your problem is about **where the flow separates**, $k$-$\\varepsilon$ is not a conservative choice — it is the wrong one.',
          },
        },

        { kind: 'h', text: { es: 'Cuándo RANS no basta', en: 'When RANS is not enough' } },
        {
          kind: 'p',
          text: {
            es: 'RANS da el campo **medio**. Si tu pregunta se refiere al campo medio — fuerza, caudal, temperatura media de salida — RANS suele bastar. Si tu pregunta involucra las fluctuaciones, RANS no puede responderla por principio, no por falta de malla.',
            en: 'RANS gives the **mean** field. If your question concerns the mean field — force, flow rate, mean outlet temperature — RANS is usually enough. If your question involves the fluctuations, RANS cannot answer it in principle, not for want of mesh.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Ruido aerodinámico (aeroacústica).** El sonido *son* las fluctuaciones de presión. RANS las promedió a cero.',
              en: '**Aerodynamic noise (aeroacoustics).** The sound *is* the pressure fluctuation. RANS averaged it to zero.',
            },
            {
              es: '**Fatiga por carga turbulenta.** El espectro de carga sobre el sólido lo necesitas para el [Módulo 11](/learn/fatigue); RANS te da sólo su media.',
              en: '**Fatigue under turbulent loading.** You need the load spectrum on the solid for [Module 11](/learn/fatigue); RANS gives you only its mean.',
            },
            {
              es: '**Mezcla y combustión.** La tasa de reacción depende de forma no lineal de las fluctuaciones de concentración y temperatura.',
              en: '**Mixing and combustion.** Reaction rate depends nonlinearly on concentration and temperature fluctuations.',
            },
            {
              es: '**Desprendimiento de vórtices y *buffeting*.** Estructuras coherentes transitorias que RANS estacionario elimina. (URANS las recupera parcialmente si la frecuencia está bien separada del promedio.)',
              en: '**Vortex shedding and buffeting.** Coherent unsteady structures that steady RANS removes. (URANS recovers them partly when the frequency is well separated from the averaging scale.)',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La respuesta es **LES**: filtrar espacialmente en lugar de promediar temporalmente, resolver los remolinos mayores que el tamaño de celda y modelar sólo los menores — que son más isótropos y universales, y por tanto mucho más fáciles de modelar bien. El costo típico es de 10 a 100 veces el de un RANS equivalente, porque LES es **inherentemente transitorio y tridimensional**: no existe un LES 2D ni un LES estacionario.',
            en: 'The answer is **LES**: filter in space instead of averaging in time, resolve the eddies larger than the cell and model only the smaller ones — which are more isotropic and universal, and therefore far easier to model well. Typical cost is 10 to 100 times an equivalent RANS, because LES is **inherently unsteady and three-dimensional**: there is no 2-D LES and no steady LES.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'El término medio: DES / SBES', en: 'The middle ground: DES / SBES' },
          text: {
            es: 'Los modelos híbridos resuelven RANS en la capa límite — donde LES sería ruinoso — y conmutan a LES en las regiones separadas, donde está la física interesante. DES, DDES, SBES: para aerodinámica de vehículos y estelas de obstáculos es hoy la relación calidad/precio más razonable. Exigen, eso sí, malla fina **y** paso de tiempo controlado por el número de Courant.',
            en: 'Hybrid models run RANS in the boundary layer — where LES would be ruinous — and switch to LES in the separated regions, where the interesting physics is. DES, DDES, SBES: for vehicle aerodynamics and bluff-body wakes this is today the best value for money. They do demand a fine mesh **and** a Courant-controlled time step.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Cualquiera que sea el modelo, todos comparten un punto débil común: la pared. Ahí es donde se genera la turbulencia, donde se calcula la fricción y donde más fácil es arruinar un cálculo correcto. Eso es la [siguiente sesión](/learn/fluid/boundary-layer-yplus).',
            en: 'Whatever the model, they all share one weak point: the wall. That is where turbulence is generated, where friction is computed, and where it is easiest to ruin an otherwise correct calculation. That is the [next session](/learn/fluid/boundary-layer-yplus).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'boundary-layer-yplus',
      minutes: 17,
      title: { es: 'Capa límite y mallado de pared (y⁺)', en: 'Boundary layer and wall meshing (y⁺)' },
      summary: {
        es: 'La estructura universal de la capa límite turbulenta, qué mide y⁺, y las dos únicas estrategias válidas para mallar una pared.',
        en: 'The universal structure of a turbulent boundary layer, what y⁺ measures, and the only two valid strategies for meshing a wall.',
      },
      objectives: [
        { es: 'Describir las capas de la región de pared y la ley logarítmica.', en: 'Describe the layers of the near-wall region and the log law.' },
        { es: 'Calcular y⁺ a partir de un flujo dado y de una altura de primera celda.', en: 'Compute y⁺ from a given flow and a first-cell height.' },
        { es: 'Elegir entre resolver la pared y usar funciones de pared, de forma coherente con el modelo.', en: 'Choose between resolving the wall and using wall functions, consistently with the model.' },
        { es: 'Dimensionar una capa de inflación completa, no sólo la primera celda.', en: 'Size a complete inflation layer, not just the first cell.' },
      ],
      keyTerms: ['boundary-layer', 'y-plus', 'wall-function'],
      exercises: ['ex-cfd-first-cell-height', 'ex-cfd-yplus-check'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En la pared la velocidad del fluido es cero. A pocos milímetros puede valer 30 m/s. Todo el gradiente, toda la fricción y buena parte de la producción de turbulencia ocurren en esa franja finísima. Si no la mallas bien, da igual lo cuidadoso que hayas sido con el resto del dominio.',
            en: 'At the wall the fluid velocity is zero. A few millimetres away it can be 30 m/s. The entire gradient, all the friction and much of the turbulence production happen in that very thin strip. If you do not mesh it properly, nothing you did carefully elsewhere matters.',
          },
        },
        {
          kind: 'figure',
          diagram: 'boundary-layer-yplus',
          caption: {
            es: 'La capa límite en variables de pared es **universal**: la misma curva sirve para aire sobre un ala y para agua en una tubería. Abajo, las dos mallas admisibles. La franja roja es la zona de transición, donde no vale ni $u^+ = y^+$ ni la ley logarítmica.',
            en: 'In wall units the boundary layer is **universal**: the same curve serves for air over a wing and water in a pipe. Below, the two admissible meshes. The red band is the buffer layer, where neither $u^+ = y^+$ nor the log law holds.',
          },
        },

        { kind: 'h', text: { es: 'Variables de pared', en: 'Wall units' } },
        {
          kind: 'p',
          text: {
            es: 'La escala de velocidad relevante cerca de la pared no es la velocidad de la corriente libre, sino la que se construye con el esfuerzo cortante en la pared:',
            en: 'The relevant velocity scale near the wall is not the free-stream velocity but the one built from the wall shear stress:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-friction-velocity',
          name: { es: 'Velocidad de fricción', en: 'Friction velocity' },
          tex: 'u_\\tau = \\sqrt{\\frac{\\tau_w}{\\rho}}, \\qquad \\tau_w = \\mu \\left.\\pd{u}{y}\\right|_{y=0}',
          tags: ['cfd', 'boundary-layer', 'wall'],
          caption: {
            es: 'No es una velocidad que puedas medir con un tubo de Pitot: es una escala. Típicamente $u_\\tau \\approx 0.03$–$0.05\\,U_\\infty$.',
            en: 'It is not a velocity you can measure with a Pitot tube: it is a scale. Typically $u_\\tau \\approx 0.03$–$0.05\\,U_\\infty$.',
          },
          vars: [
            { sym: 'u_\\tau', desc: { es: 'Velocidad de fricción', en: 'Friction velocity' }, unit: '\\mathrm{m/s}' },
            { sym: '\\tau_w', desc: { es: 'Esfuerzo cortante en la pared', en: 'Wall shear stress' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'cfd-yplus',
          name: { es: 'Distancia adimensional a la pared (y⁺)', en: 'Dimensionless wall distance (y⁺)' },
          tex: 'y^{+} = \\frac{\\rho\\, u_\\tau\\, y}{\\mu} = \\frac{u_\\tau\\, y}{\\nu}',
          tags: ['cfd', 'boundary-layer', 'meshing', 'wall'],
          caption: {
            es: 'Es un **número de Reynolds local** construido sobre la distancia a la pared. Mide a qué capa pertenece un punto, no cuántos milímetros está. Por eso la misma malla puede tener $y^+ = 0.8$ en el borde de ataque y $y^+ = 40$ aguas abajo.',
            en: 'It is a **local Reynolds number** built on the distance from the wall. It measures which layer a point belongs to, not how many millimetres away it is. That is why one mesh can have $y^+ = 0.8$ at the leading edge and $y^+ = 40$ downstream.',
          },
          vars: [
            { sym: 'y', desc: { es: 'Distancia normal a la pared del **centroide** de la primera celda', en: 'Normal distance from the wall to the first cell **centroid**' }, unit: '\\mathrm{m}' },
            { sym: 'y^{+}', desc: { es: 'Distancia adimensional a la pared', en: 'Dimensionless wall distance' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Centroide, no altura de celda', en: 'Centroid, not cell height' },
          text: {
            es: 'En un solver de volúmenes finitos centrado en celda, $y$ es la distancia de la pared al **centroide** de la primera celda, es decir **la mitad de su altura**. Si apuntas a $y^+ = 1$ y calculas $y = 15\\ \\mu$m, la primera celda debe tener $30\\ \\mu$m de alto. Confundir ambas cosas es el error de factor 2 más repetido del CFD.',
            en: 'In a cell-centred finite volume solver, $y$ is the distance from the wall to the first cell **centroid** — that is, **half its height**. If you target $y^+ = 1$ and compute $y = 15\\ \\mu$m, the first cell must be $30\\ \\mu$m tall. Confusing the two is the most repeated factor-of-two error in CFD.',
          },
        },

        { kind: 'h', text: { es: 'La estructura de la región de pared', en: 'The structure of the near-wall region' } },
        {
          kind: 'table',
          head: [
            { es: 'Capa', en: 'Layer' },
            { es: 'Rango de $y^+$', en: '$y^+$ range' },
            { es: 'Física dominante', en: 'Dominant physics' },
            { es: 'Perfil', en: 'Profile' },
          ],
          rows: [
            [
              { es: '**Subcapa viscosa**', en: '**Viscous sublayer**' },
              { es: '$y^+ < 5$', en: '$y^+ < 5$' },
              { es: 'Viscosidad molecular; turbulencia prácticamente nula', en: 'Molecular viscosity; turbulence essentially absent' },
              { es: '$u^+ = y^+$ (lineal)', en: '$u^+ = y^+$ (linear)' },
            ],
            [
              { es: '**Capa de transición (*buffer*)**', en: '**Buffer layer**' },
              { es: '$5 < y^+ < 30$', en: '$5 < y^+ < 30$' },
              { es: 'Viscosidad y turbulencia comparables; **producción máxima de $k$**', en: 'Viscosity and turbulence comparable; **peak production of $k$**' },
              { es: 'Ninguna ley simple sirve', en: 'No simple law applies' },
            ],
            [
              { es: '**Capa logarítmica**', en: '**Log layer**' },
              { es: '$30 < y^+ < 300$ (hasta $\\sim 0.2\\,\\delta$)', en: '$30 < y^+ < 300$ (up to $\\sim 0.2\\,\\delta$)' },
              { es: 'Turbulencia dominante; esfuerzo cortante casi constante', en: 'Turbulence dominant; shear stress nearly constant' },
              { es: 'Ley logarítmica', en: 'Logarithmic law' },
            ],
            [
              { es: '**Región exterior**', en: '**Outer region**' },
              { es: '$y^+ > 300$', en: '$y^+ > 300$' },
              { es: 'Controlada por la corriente libre y la historia del gradiente de presión', en: 'Governed by the free stream and the pressure-gradient history' },
              { es: 'Ley de estela', en: 'Wake law' },
            ],
          ],
        },
        {
          kind: 'math',
          id: 'cfd-law-of-the-wall',
          name: { es: 'Ley logarítmica de la pared', en: 'Logarithmic law of the wall' },
          tex: 'u^{+} = \\frac{\\overline{u}}{u_\\tau} = \\frac{1}{\\kappa}\\ln y^{+} + B, \\qquad \\kappa \\approx 0.41,\\; B \\approx 5.0',
          tags: ['cfd', 'boundary-layer', 'wall'],
          caption: {
            es: 'Válida sólo para $30 \\lesssim y^+ \\lesssim 300$, pared lisa y gradiente de presión moderado. Es la base de **todas** las funciones de pared, y por eso las funciones de pared heredan esas tres limitaciones.',
            en: 'Valid only for $30 \\lesssim y^+ \\lesssim 300$, a smooth wall and a moderate pressure gradient. It is the basis of **every** wall function, which is why wall functions inherit all three limitations.',
          },
          vars: [
            { sym: 'u^{+}', desc: { es: 'Velocidad media adimensionalizada con $u_\\tau$', en: 'Mean velocity non-dimensionalised by $u_\\tau$' }, unit: '-' },
            { sym: '\\kappa', desc: { es: 'Constante de von Kármán', en: 'von Kármán constant' }, unit: '-' },
            { sym: 'B', desc: { es: 'Constante de pared lisa (disminuye con la rugosidad)', en: 'Smooth-wall constant (decreases with roughness)' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Las dos estrategias (y sólo dos)', en: 'The two strategies (and only two)' } },
        {
          kind: 'table',
          head: [
            { es: '', en: '' },
            { es: 'A · Resolver la pared', en: 'A · Resolve the wall' },
            { es: 'B · Funciones de pared', en: 'B · Wall functions' },
          ],
          rows: [
            [
              { es: '$y^+$ objetivo', en: 'Target $y^+$' },
              { es: '$\\approx 1$ (aceptable hasta 5)', en: '$\\approx 1$ (up to 5 is acceptable)' },
              { es: '$30 \\le y^+ \\le 300$', en: '$30 \\le y^+ \\le 300$' },
            ],
            [
              { es: 'Qué hace el solver', en: 'What the solver does' },
              { es: 'Integra las ecuaciones hasta la pared', en: 'Integrates the equations down to the wall' },
              { es: 'Puentea la región viscosa con la ley logarítmica', en: 'Bridges the viscous region with the log law' },
            ],
            [
              { es: 'Capas de inflación', en: 'Inflation layers' },
              { es: '15–30, crecimiento 1.1–1.3', en: '15–30, growth 1.1–1.3' },
              { es: '5–10, crecimiento 1.2–1.3', en: '5–10, growth 1.2–1.3' },
            ],
            [
              { es: 'Modelo compatible', en: 'Compatible model' },
              { es: '$k$-$\\omega$, SST, SA, LES', en: '$k$-$\\omega$, SST, SA, LES' },
              { es: '$k$-$\\varepsilon$ con funciones de pared', en: '$k$-$\\varepsilon$ with wall functions' },
            ],
            [
              { es: 'Úsala cuando', en: 'Use it when' },
              { es: 'Importan separación, transferencia de calor o fricción', en: 'Separation, heat transfer or friction matter' },
              { es: 'Flujo adherido, pérdida de carga global, HVAC, presupuesto limitado', en: 'Attached flow, global pressure drop, HVAC, limited budget' },
            ],
            [
              { es: 'Costo relativo', en: 'Relative cost' },
              { es: 'Alto: multiplica las celdas de pared', en: 'High: multiplies wall cells' },
              { es: 'Bajo', en: 'Low' },
            ],
          ],
          caption: {
            es: 'Los códigos modernos ofrecen funciones de pared *escalables* o *todo-$y^+$* que conmutan automáticamente. Son una red de seguridad útil, no una licencia para ignorar $y^+$: la precisión sigue degradándose en la franja intermedia.',
            en: 'Modern codes offer *scalable* or *all-$y^+$* wall treatments that switch automatically. They are a useful safety net, not a licence to ignore $y^+$: accuracy still degrades in the intermediate band.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La regla que no se negocia', en: 'The rule you do not negotiate' },
          text: {
            es: '**Nunca dejes el primer nodo entre $y^+ = 5$ y $y^+ = 30$.** Allí no vale la relación lineal ni la logarítmica: el solver aplicará una u otra y ambas estarán equivocadas en ese punto. Es el único tramo del problema donde una malla *más fina* puede dar un resultado **peor** que una más gruesa — refinar desde $y^+=50$ hasta $y^+=10$ empeora el cálculo. O bajas hasta 1, o te quedas por encima de 30.',
            en: '**Never leave the first node between $y^+ = 5$ and $y^+ = 30$.** Neither the linear relation nor the logarithmic one holds there: the solver will apply one of them and both are wrong at that point. It is the one place in the problem where a *finer* mesh can give a **worse** answer than a coarser one — refining from $y^+=50$ to $y^+=10$ makes the calculation worse. Either go down to 1, or stay above 30.',
          },
        },

        { kind: 'h', text: { es: 'Dimensionar la primera celda antes de mallar', en: 'Sizing the first cell before you mesh' } },
        {
          kind: 'p',
          text: {
            es: 'Hay un problema circular: $y^+$ depende de $\\tau_w$, que sólo conoces después de resolver. La salida es una correlación empírica para estimar $\\tau_w$ a priori. Para placa plana o perfiles poco cargados:',
            en: 'There is a circularity: $y^+$ depends on $\\tau_w$, which you only know after solving. The way out is an empirical correlation to estimate $\\tau_w$ beforehand. For a flat plate or a lightly loaded aerofoil:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-skin-friction',
          name: { es: 'Coeficiente de fricción (placa plana turbulenta)', en: 'Skin friction coefficient (turbulent flat plate)' },
          tex: 'C_f \\approx 0.058\\,\\mathrm{Re}_L^{-1/5}, \\qquad \\tau_w = \\tfrac{1}{2}\\,C_f\\,\\rho\\,U_\\infty^{2}',
          tags: ['cfd', 'boundary-layer', 'correlation'],
          caption: {
            es: 'Correlación de Schlichting, válida para $5\\times10^{5} < \\mathrm{Re}_L < 10^{7}$. Para tubería usa $C_f = 0.079\\,\\mathrm{Re}_D^{-1/4}$ (Blasius). Sirven para **dimensionar la malla**, no como resultado.',
            en: 'Schlichting’s correlation, valid for $5\\times10^{5} < \\mathrm{Re}_L < 10^{7}$. For pipes use $C_f = 0.079\\,\\mathrm{Re}_D^{-1/4}$ (Blasius). These are for **sizing the mesh**, not for reporting as results.',
          },
          vars: [
            { sym: 'C_f', desc: { es: 'Coeficiente de fricción superficial', en: 'Skin friction coefficient' }, unit: '-' },
            { sym: 'U_\\infty', desc: { es: 'Velocidad de la corriente libre', en: 'Free-stream velocity' }, unit: '\\mathrm{m/s}' },
          ],
        },
        {
          kind: 'math',
          id: 'cfd-first-cell-height',
          name: { es: 'Altura de la primera celda', en: 'First cell height' },
          tex: '\\Delta y_1 = 2\\,y = \\frac{2\\, y^{+}_{\\text{objetivo}}\\, \\nu}{u_\\tau}',
          tags: ['cfd', 'meshing', 'boundary-layer'],
          caption: {
            es: 'El factor 2 convierte la distancia al centroide en la altura de la celda. Después de resolver, **comprueba el $y^+$ real** sobre toda la superficie y corrige: la correlación puede equivocarse con facilidad en un factor 2 o 3.',
            en: 'The factor of 2 converts centroid distance into cell height. After solving, **check the actual $y^+$** over the whole surface and correct: the correlation can easily be off by a factor of 2 or 3.',
          },
          vars: [
            { sym: '\\Delta y_1', desc: { es: 'Altura de la primera celda de inflación', en: 'Height of the first inflation cell' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Acertar con la primera celda no basta. La capa de inflación completa debe **cubrir toda la capa límite**, o el último elemento prismático acabará dentro del gradiente y la transición brusca a tetraedros generará un salto no físico.',
            en: 'Getting the first cell right is not enough. The complete inflation stack must **span the entire boundary layer**, or the last prism will end inside the gradient and the abrupt jump to tetrahedra will generate an unphysical step.',
          },
        },
        {
          kind: 'math',
          id: 'cfd-inflation-total',
          name: { es: 'Espesor total de una capa de inflación', en: 'Total thickness of an inflation layer' },
          tex: 'h_{\\text{total}} = \\Delta y_1 \\,\\frac{g^{\\,n} - 1}{g - 1} \\;\\gtrsim\\; \\delta \\approx \\frac{0.37\\,L}{\\mathrm{Re}_L^{1/5}}',
          tags: ['cfd', 'meshing', 'boundary-layer'],
          caption: {
            es: 'Suma de una progresión geométrica. Con $\\Delta y_1$ fijado por $y^+$, el número de capas $n$ queda determinado por el espesor de capa límite $\\delta$ que hay que cubrir. Es habitual necesitar 25–35 capas para $y^+ \\approx 1$.',
            en: 'A geometric series. With $\\Delta y_1$ fixed by $y^+$, the layer count $n$ follows from the boundary-layer thickness $\\delta$ you must cover. Needing 25–35 layers for $y^+ \\approx 1$ is routine.',
          },
          vars: [
            { sym: 'g', desc: { es: 'Tasa de crecimiento entre capas (1.1–1.3)', en: 'Growth rate between layers (1.1–1.3)' }, unit: '-' },
            { sym: 'n', desc: { es: 'Número de capas de inflación', en: 'Number of inflation layers' }, unit: '-' },
            { sym: '\\delta', desc: { es: 'Espesor de la capa límite turbulenta', en: 'Turbulent boundary layer thickness' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Transición al núcleo de la malla', en: 'Transition to the mesh core' },
          text: {
            es: 'La última capa de inflación debe tener una altura parecida al tamaño del tetraedro o hexaedro adyacente — una relación de 1 : 1.5 es sana, 1 : 5 no. Un salto brusco ahí introduce difusión numérica justo donde más daño hace. Este criterio es idéntico al de transición de tamaños del [Módulo 5](/learn/meshing).',
            en: 'The last inflation layer should be of a height comparable to the adjacent tetrahedron or hexahedron — a 1 : 1.5 ratio is healthy, 1 : 5 is not. An abrupt jump there injects numerical diffusion exactly where it does most harm. This criterion is identical to the size-transition rule of [Module 5](/learn/meshing).',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Calcula $\\mathrm{Re}_L$', en: 'Compute $\\mathrm{Re}_L$' },
              text: {
                es: 'Con la longitud característica adecuada. Decide de paso si el flujo es turbulento y qué modelo usarás.',
                en: 'With the right characteristic length. While you are there, decide whether the flow is turbulent and which model you will use.',
              },
            },
            {
              title: { es: 'Estima $\\tau_w$ y $u_\\tau$', en: 'Estimate $\\tau_w$ and $u_\\tau$' },
              text: {
                es: 'Con la correlación de fricción apropiada. No busques precisión: buscas el orden de magnitud correcto.',
                en: 'With the appropriate friction correlation. Do not chase precision: you want the right order of magnitude.',
              },
              tex: 'u_\\tau = \\sqrt{\\tfrac{1}{2} C_f}\\; U_\\infty',
            },
            {
              title: { es: 'Fija $\\Delta y_1$', en: 'Fix $\\Delta y_1$' },
              text: {
                es: 'Elige la estrategia (A o B), aplica la fórmula de la primera celda y **no olvides el factor 2**.',
                en: 'Pick the strategy (A or B), apply the first-cell formula, and **do not forget the factor of 2**.',
              },
            },
            {
              title: { es: 'Fija $n$ y $g$', en: 'Fix $n$ and $g$' },
              text: {
                es: 'Elige el crecimiento entre 1.1 y 1.3 y saca el número de capas que hace falta para cubrir $\\delta$. Si sale un número que te incomoda, tu estrategia era la otra.',
                en: 'Choose a growth between 1.1 and 1.3 and derive the layer count needed to cover $\\delta$. If the number makes you uncomfortable, your strategy was the other one.',
              },
            },
            {
              title: { es: 'Resuelve y verifica el $y^+$ real', en: 'Solve and check the real $y^+$' },
              text: {
                es: 'Grafica $y^+$ sobre **toda** la superficie, no en un punto. Mira el máximo y el mínimo. Si una parte importante cae en la franja 5–30, remalla esa región: no es negociable.',
                en: 'Plot $y^+$ over the **whole** surface, not at one point. Look at the maximum and the minimum. If a meaningful fraction lands in the 5–30 band, re-mesh that region: it is not negotiable.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'La transferencia de calor es todavía más sensible que la fricción. El número de Prandtl del agua o de un aceite hace que la subcapa térmica sea **más delgada** que la viscosa, así que un $y^+$ que basta para calcular el arrastre puede no bastar para calcular un coeficiente de película. Si el resultado del [Módulo 10](/learn/thermal) depende de la convección, resuelve la pared.',
            en: 'Heat transfer is even more sensitive than friction. The Prandtl number of water or an oil makes the thermal sublayer **thinner** than the viscous one, so a $y^+$ good enough for drag may not be good enough for a film coefficient. If a [Module 10](/learn/thermal) result depends on convection, resolve the wall.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'fluid-structure-interaction',
      minutes: 15,
      title: { es: 'Interacción fluido-estructura (FSI)', en: 'Fluid–structure interaction (FSI)' },
      summary: {
        es: 'Cuándo el sólido le devuelve algo al fluido, cómo se acopla, y por qué la masa añadida rompe los esquemas particionados.',
        en: 'When the solid talks back to the fluid, how the coupling is done, and why added mass breaks partitioned schemes.',
      },
      objectives: [
        { es: 'Distinguir acoplamiento unidireccional y bidireccional con un criterio.', en: 'Distinguish one-way and two-way coupling with a criterion.' },
        { es: 'Enunciar las condiciones de acoplamiento en la interfaz.', en: 'State the coupling conditions at the interface.' },
        { es: 'Reconocer y evitar la inestabilidad por masa añadida.', en: 'Recognise and avoid the added-mass instability.' },
        { es: 'Decidir cuándo un análisis FSI completo no está justificado.', en: 'Decide when a full FSI analysis is not justified.' },
      ],
      keyTerms: ['fluid-structure-interaction', 'reynolds-number', 'turbulence'],
      exercises: ['ex-cfd-fsi-choice'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Hasta aquí el sólido ha sido una pared rígida. En la realidad se deforma, y a veces se deforma lo suficiente como para cambiar el flujo que lo está deformando. Ese lazo es la **interacción fluido-estructura**.',
            en: 'So far the solid has been a rigid wall. In reality it deflects, and sometimes it deflects enough to change the very flow that is deflecting it. That loop is **fluid–structure interaction**.',
          },
        },
        {
          kind: 'figure',
          diagram: 'fsi-coupling',
          caption: {
            es: 'Arriba, acoplamiento unidireccional: el CFD manda cargas al FEA y se acabó. Abajo, bidireccional: el FEA devuelve desplazamientos que mueven la malla del fluido, y hay que sub-iterar dentro de cada paso de tiempo hasta que ambos solvers estén de acuerdo.',
            en: 'Top, one-way coupling: CFD hands loads to FEA and that is that. Bottom, two-way: FEA returns displacements that move the fluid mesh, and you must sub-iterate within each time step until both solvers agree.',
          },
        },

        { kind: 'h', text: { es: 'Las condiciones de interfaz', en: 'The interface conditions' } },
        {
          kind: 'p',
          text: {
            es: 'En la superficie mojada deben cumplirse dos condiciones, una cinemática y una dinámica. Son la definición formal del acoplamiento:',
            en: 'Two conditions must hold on the wetted surface, one kinematic and one dynamic. They are the formal definition of the coupling:',
          },
        },
        {
          kind: 'math',
          id: 'cfd-fsi-interface',
          name: { es: 'Condiciones de acoplamiento en la interfaz', en: 'Interface coupling conditions' },
          tex: '\\underbrace{\\vec{u}_f = \\dot{\\vec{d}}_s}_{\\text{cinemática}} \\qquad\\qquad \\underbrace{\\mat{\\sigma}_f \\cdot \\vec{n} = \\mat{\\sigma}_s \\cdot \\vec{n}}_{\\text{dinámica}} \\qquad \\text{en } \\Gamma_{fs}',
          tags: ['cfd', 'fsi', 'multiphysics'],
          caption: {
            es: 'Izquierda: el fluido se pega a la pared y la sigue (no deslizamiento sobre una pared que se mueve). Derecha: tercera ley de Newton — la tracción que el fluido ejerce sobre el sólido es la que el sólido ejerce sobre el fluido.',
            en: 'Left: the fluid sticks to the wall and follows it (no slip on a moving wall). Right: Newton’s third law — the traction the fluid exerts on the solid equals the one the solid exerts on the fluid.',
          },
          vars: [
            { sym: '\\vec{u}_f', desc: { es: 'Velocidad del fluido en la interfaz', en: 'Fluid velocity at the interface' }, unit: '\\mathrm{m/s}' },
            { sym: '\\dot{\\vec{d}}_s', desc: { es: 'Velocidad de la superficie del sólido', en: 'Velocity of the solid surface' }, unit: '\\mathrm{m/s}' },
            { sym: '\\mat{\\sigma}_f', desc: { es: 'Tensor de esfuerzos del fluido: presión más esfuerzo viscoso', en: 'Fluid stress tensor: pressure plus viscous stress' }, unit: '\\mathrm{Pa}' },
            { sym: '\\Gamma_{fs}', desc: { es: 'Superficie mojada común a ambos dominios', en: 'Wetted surface shared by both domains' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'En la práctica, las mallas de fluido y de sólido rara vez coinciden nodo a nodo, así que el código **interpola** cargas y desplazamientos entre ellas. Esa interpolación debe ser **conservativa en fuerza**: la resultante transferida al sólido tiene que igualar la integral de presión del fluido. Comprobarlo es la primera verificación de todo modelo FSI.',
            en: 'In practice the fluid and solid meshes rarely match node for node, so the code **interpolates** loads and displacements between them. That interpolation must be **force-conservative**: the resultant transferred to the solid must equal the fluid’s pressure integral. Checking it is the first verification of any FSI model.',
          },
        },

        { kind: 'h', text: { es: 'Unidireccional contra bidireccional', en: 'One-way versus two-way' } },
        {
          kind: 'table',
          head: [
            { es: '', en: '' },
            { es: 'Unidireccional', en: 'One-way' },
            { es: 'Bidireccional', en: 'Two-way' },
          ],
          rows: [
            [
              { es: 'Qué se transfiere', en: 'What is transferred' },
              { es: 'Presión y cortante → fuerzas nodales', en: 'Pressure and shear → nodal forces' },
              { es: 'Lo mismo, **más** desplazamientos de vuelta', en: 'The same, **plus** displacements back' },
            ],
            [
              { es: 'Malla del fluido', en: 'Fluid mesh' },
              { es: 'Fija', en: 'Fixed' },
              { es: 'Móvil (ALE, *morphing*, remallado)', en: 'Moving (ALE, morphing, remeshing)' },
            ],
            [
              { es: 'Costo', en: 'Cost' },
              { es: 'Un CFD + un FEA, en serie', en: 'One CFD plus one FEA, in sequence' },
              { es: '10–100× más: ambos solvers por paso de tiempo, sub-iterando', en: '10–100× more: both solvers per time step, sub-iterating' },
            ],
            [
              { es: 'Válido si', en: 'Valid when' },
              { es: 'La deformación no altera el campo de flujo', en: 'The deflection does not alter the flow field' },
              { es: 'La deformación cambia la geometría que ve el fluido', en: 'The deflection changes the geometry the fluid sees' },
            ],
            [
              { es: 'Ejemplos típicos', en: 'Typical examples' },
              { es: 'Carcasa de una bomba, colector de escape, soporte en un conducto', en: 'Pump casing, exhaust manifold, bracket in a duct' },
              { es: 'Válvula de lengüeta, vela, álabe esbelto, arteria, *flutter*', en: 'Reed valve, sail, slender blade, artery, flutter' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'El criterio práctico', en: 'The practical criterion' },
          text: {
            es: 'Corre primero un caso **unidireccional**. Lleva el campo de presión al FEA, obtén el desplazamiento máximo y compáralo con una dimensión característica del paso de flujo — la altura del canal, el espesor de la capa límite, el radio del conducto. Si el desplazamiento es menor que un 1–2 % de esa dimensión, el acoplamiento unidireccional ya ha respondido tu pregunta y no necesitas más. Si es mayor, no te queda más remedio que bidireccional.',
            en: 'Run a **one-way** case first. Map the pressure field to FEA, get the peak displacement and compare it with a characteristic dimension of the flow passage — channel height, boundary-layer thickness, duct radius. If the displacement is under 1–2 % of that dimension, the one-way coupling has already answered your question and you need nothing more. If it is larger, two-way is unavoidable.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Hay una excepción importante: un desplazamiento pequeño puede importar muchísimo si es **oscilatorio y sincronizado** con el flujo. Un mástil esbelto se mueve milímetros, pero si la frecuencia de desprendimiento de vórtices coincide con su primer modo del [Módulo 7](/learn/dynamics), entra en resonancia (*lock-in*) y la amplitud crece hasta el fallo. Ahí hace falta bidireccional aunque el criterio del 1 % diga que no.',
            en: 'There is one important exception: a small displacement can matter enormously if it is **oscillatory and synchronised** with the flow. A slender mast moves millimetres, but if the vortex-shedding frequency matches its first mode from [Module 7](/learn/dynamics), it locks in and the amplitude grows to failure. Two-way is needed there even though the 1 % criterion says otherwise.',
          },
        },
        {
          kind: 'math',
          id: 'cfd-strouhal',
          name: { es: 'Número de Strouhal', en: 'Strouhal number' },
          tex: '\\mathrm{St} = \\frac{f_s\\, D}{U} \\approx 0.21 \\;\\text{ para un cilindro con } 300 < \\mathrm{Re} < 2\\times10^{5}',
          tags: ['cfd', 'dimensionless', 'fsi', 'dynamics'],
          caption: {
            es: 'Da la frecuencia de desprendimiento de vórtices. Compárala **siempre** con las frecuencias naturales de la estructura antes de decidir que un cuerpo esbelto en una corriente no necesita FSI.',
            en: 'It gives the vortex-shedding frequency. **Always** compare it with the structure’s natural frequencies before deciding that a slender body in a stream does not need FSI.',
          },
          vars: [
            { sym: 'f_s', desc: { es: 'Frecuencia de desprendimiento de vórtices', en: 'Vortex-shedding frequency' }, unit: '\\mathrm{Hz}' },
            { sym: 'D', desc: { es: 'Dimensión transversal del cuerpo', en: 'Cross-stream dimension of the body' }, unit: '\\mathrm{m}' },
          ],
        },

        { kind: 'h', text: { es: 'El efecto de masa añadida', en: 'The added-mass effect' } },
        {
          kind: 'p',
          text: {
            es: 'Cuando una estructura acelera dentro de un fluido, tiene que acelerar también el fluido que la rodea. Esa inercia extra se comporta como masa adicional de la estructura, y aparece en la ecuación dinámica del [Módulo 7](/learn/dynamics):',
            en: 'When a structure accelerates inside a fluid it must accelerate the surrounding fluid too. That extra inertia behaves like additional structural mass, and shows up in the dynamic equation from [Module 7](/learn/dynamics):',
          },
        },
        {
          kind: 'math',
          id: 'cfd-added-mass',
          name: { es: 'Masa añadida y criterio de estabilidad particionada', en: 'Added mass and the partitioned stability criterion' },
          tex: '(\\mat{M}_s + \\mat{M}_a)\\,\\ddot{\\vec{d}} + \\mat{C}\\,\\dot{\\vec{d}} + \\mat{K}\\,\\vec{d} = \\vec{F}_f, \\qquad \\frac{\\|\\mat{M}_a\\|}{\\|\\mat{M}_s\\|} \\sim \\frac{\\rho_f}{\\rho_s}\\,\\frac{L}{h}',
          tags: ['cfd', 'fsi', 'dynamics', 'stability'],
          caption: {
            es: 'Cuando la razón se acerca o supera la unidad, el esquema particionado explícito — resolver CFD, luego FEA, y pasar al siguiente paso de tiempo — **diverge incondicionalmente**: reducir el paso de tiempo lo empeora, no lo mejora.',
            en: 'When that ratio approaches or exceeds unity, the explicit partitioned scheme — solve CFD, then FEA, then step on — **diverges unconditionally**: reducing the time step makes it worse, not better.',
          },
          vars: [
            { sym: '\\mat{M}_a', desc: { es: 'Matriz de masa añadida aportada por el fluido', en: 'Added-mass matrix contributed by the fluid' }, unit: '\\mathrm{kg}' },
            { sym: '\\rho_f/\\rho_s', desc: { es: 'Razón de densidades fluido/sólido', en: 'Fluid-to-solid density ratio' }, unit: '-' },
            { sym: 'L/h', desc: { es: 'Esbeltez de la estructura (longitud sobre espesor)', en: 'Structural slenderness (length over thickness)' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El síntoma que debes reconocer', en: 'The symptom to recognise' },
          text: {
            es: 'Un FSI bidireccional que diverge a los pocos pasos de tiempo, con desplazamientos que oscilan creciendo exponencialmente y **empeora al reducir $\\Delta t$**, casi siempre es masa añadida, no un error de malla ni de condiciones de frontera. Ocurre con cualquier líquido sobre una estructura delgada: agua en una tubería de pared fina, sangre en una arteria, aceite en una membrana.',
            en: 'A two-way FSI that diverges after a handful of time steps, with displacements oscillating and growing exponentially, and that **gets worse when you reduce $\\Delta t$**, is almost always added mass — not a mesh or boundary-condition error. It happens with any liquid on a thin structure: water in a thin-walled pipe, blood in an artery, oil on a membrane.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Sub-iterar dentro del paso de tiempo** (acoplamiento implícito o *fuerte*): repetir CFD↔FEA hasta que el desplazamiento de la interfaz converja antes de avanzar. Es lo primero que hay que activar.',
              en: '**Sub-iterate within the time step** (implicit or *strong* coupling): repeat CFD↔FEA until the interface displacement converges before advancing. This is the first thing to switch on.',
            },
            {
              es: '**Relajación bajo (*under-relaxation*)**, o mejor relajación adaptativa tipo Aitken, sobre el desplazamiento transferido. Factores de 0.1–0.3 son habituales y perfectamente legítimos.',
              en: '**Under-relaxation**, or better adaptive Aitken relaxation, on the transferred displacement. Factors of 0.1–0.3 are usual and perfectly legitimate.',
            },
            {
              es: '**Formulación monolítica**: resolver fluido y sólido en un único sistema. Inmune al problema, pero disponible sólo en algunos códigos y mucho más caro de montar.',
              en: '**Monolithic formulation**: solve fluid and solid in a single system. Immune to the problem, but available only in some codes and far more work to set up.',
            },
            {
              es: '**Reformular el problema.** Si lo único que te interesa es cómo se mueve la estructura, a veces basta añadir una matriz de masa añadida *analítica* al modelo estructural y no resolver CFD en absoluto.',
              en: '**Reformulate the problem.** If all you care about is how the structure moves, adding an *analytical* added-mass matrix to the structural model and not solving CFD at all is sometimes enough.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Cómo se mueve la malla del fluido', en: 'How the fluid mesh moves' } },
        {
          kind: 'p',
          text: {
            es: 'En un acoplamiento bidireccional el dominio del fluido cambia de forma en cada paso. Hay cuatro maneras de conseguirlo, y elegir mal es la segunda causa de fracaso de un FSI después de la masa añadida.',
            en: 'In two-way coupling the fluid domain changes shape every step. There are four ways to achieve that, and choosing badly is the second cause of FSI failure after added mass.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Deformación de malla (ALE / *morphing*).** Los nodos interiores se desplazan resolviendo una analogía elástica o de difusión. Barato y limpio, pero la calidad de celda se degrada; sólo sirve para desplazamientos moderados.',
              en: '**Mesh morphing (ALE).** Interior nodes are displaced by solving an elastic or diffusion analogy. Cheap and clean, but cell quality degrades; it only works for moderate displacements.',
            },
            {
              es: '**Remallado local.** Cuando una celda cae por debajo del umbral de calidad, se vuelve a mallar esa región. Permite desplazamientos grandes, a costa de interpolar la solución a la malla nueva — lo que introduce difusión y puede romper la conservación.',
              en: '**Local remeshing.** When a cell drops below the quality threshold, that region is re-meshed. It allows large displacements, at the cost of interpolating the solution onto the new mesh — which injects diffusion and can break conservation.',
            },
            {
              es: '**Capas deslizantes o interfaces no conformes.** La solución estándar cuando el movimiento es sobre todo de traslación o rotación: válvulas, turbomáquinas.',
              en: '**Sliding layers or non-conformal interfaces.** The standard solution when the motion is mostly translation or rotation: valves, turbomachinery.',
            },
            {
              es: '**Malla superpuesta (*overset* / chimera).** Una malla del cuerpo que se mueve rígidamente sobre una malla de fondo fija. Muy robusta para desplazamientos grandes, cara en interpolación y delicada en conservación.',
              en: '**Overset (chimera) mesh.** A body mesh moving rigidly over a fixed background mesh. Very robust for large displacements, expensive in interpolation and delicate in conservation.',
            },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Verifica cada dominio por separado', en: 'Verify each domain separately' },
              text: {
                es: 'Antes de acoplar nada: un CFD rígido convergido con su estudio de $y^+$, y un FEA estático verificado contra un cálculo a mano. Si alguno de los dos está mal, el acoplado no tiene arreglo posible.',
                en: 'Before coupling anything: a converged rigid-wall CFD with its $y^+$ study, and a static FEA verified against a hand calculation. If either is wrong, the coupled case is beyond saving.',
              },
            },
            {
              title: { es: 'Corre el unidireccional', en: 'Run the one-way case' },
              text: {
                es: 'Transfiere el campo de presión al FEA y comprueba que la fuerza resultante interpolada coincide con la integral de presión del CFD. Si no coinciden, el mapeo entre mallas no es conservativo y nada de lo que venga después servirá.',
                en: 'Map the pressure field onto the FEA and check that the interpolated resultant force matches the CFD pressure integral. If they disagree, the mesh-to-mesh mapping is not conservative and nothing downstream will be valid.',
              },
              tex: '\\left| \\textstyle\\sum \\vec{F}_{\\text{FEA}} - \\int_{\\Gamma_{fs}} \\mat{\\sigma}_f\\cdot\\vec{n}\\,\\dd\\Gamma \\right| \\big/ \\left| \\vec{F} \\right| < 10^{-3}',
            },
            {
              title: { es: 'Decide si hace falta ir más lejos', en: 'Decide whether to go further' },
              text: {
                es: 'Aplica el criterio del 1–2 % **y** comprueba el Strouhal contra las frecuencias naturales. Si ambos dan tranquilidad, has terminado el análisis y te has ahorrado dos semanas.',
                en: 'Apply the 1–2 % criterion **and** check the Strouhal number against the natural frequencies. If both come back clean, the analysis is finished and you have saved two weeks.',
              },
            },
            {
              title: { es: 'Monta el bidireccional con sub-iteraciones desde el principio', en: 'Set up two-way with sub-iterations from the start' },
              text: {
                es: 'Acoplamiento implícito, relajación de Aitken activa y un paso de tiempo que resuelva al menos 20 puntos del periodo más rápido que te interese. Empezar con acoplamiento explícito «a ver si tira» es perder un día.',
                en: 'Implicit coupling, Aitken relaxation on, and a time step resolving at least 20 points of the fastest period you care about. Starting with explicit coupling “to see if it holds” costs you a day.',
              },
            },
            {
              title: { es: 'Vigila la calidad de malla durante la corrida', en: 'Watch mesh quality during the run' },
              text: {
                es: 'Monitoriza la asimetría máxima y el volumen mínimo de celda paso a paso. Un FSI que diverge en el paso 300 casi siempre tenía una celda invertida en el paso 290.',
                en: 'Monitor maximum skewness and minimum cell volume step by step. An FSI that diverges at step 300 almost always had an inverted cell at step 290.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Antes de montar un FSI', en: 'Before you set up an FSI' },
          text: {
            es: 'Un análisis FSI bidireccional combina **todas** las fuentes de incertidumbre del curso a la vez: modelo de turbulencia, calidad de malla de pared, no linealidad geométrica, amortiguamiento estructural y un esquema de acoplamiento. Verificarlo es difícil y validarlo sin ensayo, imposible. Monta uno sólo cuando puedas justificar por escrito que el unidireccional no responde la pregunta — y documenta esa justificación en el informe, como se explica en el [Módulo 13](/learn/validation/simulation-reporting).',
            en: 'A two-way FSI combines **every** uncertainty source in this course at once: turbulence model, near-wall mesh quality, geometric nonlinearity, structural damping, and a coupling scheme. Verifying it is hard and validating it without a test is impossible. Build one only when you can justify in writing that one-way does not answer the question — and record that justification in the report, as explained in [Module 13](/learn/validation/simulation-reporting).',
          },
        },
      ],
    },
  ],
}
