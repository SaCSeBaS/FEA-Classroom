import type { Module } from '../types'

export const meshing: Module = {
  id: 'meshing',
  track: 'reference',
  number: 5,
  icon: 'mesh',
  title: { es: 'Mallado', en: 'Meshing' },
  summary: {
    es: 'La malla es la única parte del modelo donde tú decides cuánta realidad puede representar el resultado. Calidad, convergencia, refinamiento local y simplificación de la geometría.',
    en: 'The mesh is the one part of the model where you decide how much reality the result is allowed to carry. Quality, convergence, local refinement and geometry simplification.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'meshing-fundamentals',
      minutes: 16,
      title: { es: 'Fundamentos del mallado', en: 'Meshing fundamentals' },
      summary: {
        es: 'Qué cambia realmente cuando cambias el tamaño de elemento, y por qué una malla estructurada y una libre no son la misma herramienta.',
        en: 'What actually changes when you change element size, and why a structured mesh and a free mesh are not the same tool.',
      },
      objectives: [
        { es: 'Relacionar el tamaño de elemento con el error de discretización.', en: 'Relate element size to discretisation error.' },
        { es: 'Distinguir malla estructurada de no estructurada, y mallado mapeado de libre.', en: 'Tell a structured mesh from an unstructured one, and mapped meshing from free meshing.' },
        { es: 'Elegir la forma de elemento adecuada al problema.', en: 'Choose the element shape appropriate to the problem.' },
        { es: 'Estimar cuántos elementos va a costar una decisión de tamaño.', en: 'Estimate how many elements a sizing decision will cost.' },
      ],
      keyTerms: ['structured-mesh', 'unstructured-mesh', 'mapped-meshing', 'discretization-error'],
      exercises: ['ex-mesh-element-count'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La malla no es un trámite entre el CAD y el botón de calcular. Es **la única parte del modelo donde tú decides cuánta realidad puede representar el resultado**. Las ecuaciones las pone la física; el material lo pone el proveedor; las cargas las pone el pliego. El espacio de soluciones que el solver tiene permitido explorar lo pones tú, cuando eliges dónde van los nodos.',
            en: 'The mesh is not a formality between the CAD model and the solve button. It is **the one part of the model where you decide how much reality the result is allowed to carry**. Physics supplies the equations; the supplier supplies the material; the specification supplies the loads. The space of solutions the solver is allowed to explore is supplied by you, when you decide where the nodes go.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'De todas las decisiones del pre-proceso, el **tamaño de elemento** $h$ es la que más consecuencias tiene por unidad de esfuerzo. Conviene entender exactamente qué controla.',
            en: 'Of all the pre-processing decisions, **element size** $h$ carries the most consequence per unit of effort. It is worth understanding exactly what it controls.',
          },
        },

        { kind: 'h', text: { es: 'Qué controla el tamaño de elemento', en: 'What element size controls' } },
        {
          kind: 'p',
          text: {
            es: 'Dentro de cada elemento, el campo de desplazamientos se interpola con un polinomio de grado $p$. Si la solución real no es ese polinomio —y nunca lo es—, queda un error. La teoría de aproximación lo acota:',
            en: 'Inside each element the displacement field is interpolated by a polynomial of degree $p$. If the true solution is not that polynomial — and it never is — an error remains. Approximation theory bounds it:',
          },
        },
        {
          kind: 'math',
          id: 'mesh-interpolation-error',
          name: { es: 'Cota del error de discretización', en: 'Discretisation error bound' },
          tex: '\\lVert u - u_h \\rVert_{E} \\;\\le\\; C\\, h^{\\,p}\\, \\lvert u \\rvert_{p+1}',
          tags: ['meshing', 'error', 'convergence'],
          caption: {
            es: 'En norma energética, el error del MEF decae como $h^p$. En desplazamientos decae como $h^{p+1}$; en esfuerzos, que son derivadas, como $h^{p}$. **Por eso los esfuerzos siempre van un orden por detrás.**',
            en: 'In the energy norm, FEM error decays as $h^p$. In displacements it decays as $h^{p+1}$; in stresses, which are derivatives, as $h^{p}$. **That is why stresses always lag one order behind.**',
          },
          vars: [
            { sym: 'u,\\ u_h', desc: { es: 'Solución exacta y solución de elementos finitos', en: 'Exact solution and finite element solution' }, unit: '\\mathrm{m}' },
            { sym: 'h', desc: { es: 'Tamaño característico de elemento', en: 'Characteristic element size' }, unit: '\\mathrm{m}' },
            { sym: 'p', desc: { es: 'Grado del polinomio del elemento (1 lineal, 2 cuadrático)', en: 'Polynomial degree of the element (1 linear, 2 quadratic)' }, unit: '-' },
            { sym: 'C', desc: { es: 'Constante que depende de la forma del elemento, no de su tamaño', en: 'Constant depending on element shape, not size' }, unit: '-' },
            { sym: '\\lvert u \\rvert_{p+1}', desc: { es: 'Seminorma de la solución: mide cuánto se curva el campo real', en: 'Seminorm of the solution: measures how much the true field curves' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Lee la fórmula al revés, que es como se usa en la práctica. El error es grande donde $\\lvert u \\rvert_{p+1}$ es grande, es decir **donde la solución se curva mucho**: entallas, acuerdos, bordes de contacto, puntos de aplicación de carga. Y ahí —solo ahí— reducir $h$ paga. En una zona donde el campo es casi lineal, dividir $h$ por dos multiplica el costo y no mejora nada.',
            en: 'Read the formula backwards, which is how it is used in practice. The error is large where $\\lvert u \\rvert_{p+1}$ is large — that is, **where the solution curves sharply**: notches, fillets, contact edges, load application points. And there, and only there, cutting $h$ pays. In a region where the field is nearly linear, halving $h$ multiplies the cost and improves nothing.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La malla gruesa miente siempre en la misma dirección', en: 'A coarse mesh always lies in the same direction' },
          text: {
            es: 'El MEF busca el mínimo de energía potencial dentro del espacio *restringido* que la malla puede describir ([Módulo 1](/learn/foundations/what-is-fem)). Un espacio restringido no puede deformarse tan libremente como el real, así que **la malla gruesa sale demasiado rígida**: los desplazamientos salen cortos y suben al refinar. Esto no es una curiosidad teórica: es la razón por la que un estudio de convergencia tiene una forma reconocible, y por la que una curva que baja al refinar debe hacerte sospechar del modelo.',
            en: 'FEM seeks minimum potential energy within the *restricted* space the mesh can describe ([Module 1](/learn/foundations/what-is-fem)). A restricted space cannot deform as freely as the real one, so **a coarse mesh comes out too stiff**: displacements come out short and rise as you refine. This is not a theoretical curiosity: it is why a convergence study has a recognisable shape, and why a curve that *falls* under refinement should make you suspect the model.',
          },
        },

        { kind: 'h', text: { es: 'Estructurada contra no estructurada', en: 'Structured versus unstructured' } },
        {
          kind: 'p',
          text: {
            es: 'La distinción es topológica, no visual. En una malla **estructurada** cada nodo interior tiene siempre el mismo número de vecinos y la conectividad se puede escribir con índices $(i,j,k)$. En una **no estructurada**, no: la conectividad hay que almacenarla elemento a elemento.',
            en: 'The distinction is topological, not visual. In a **structured** mesh every interior node has the same number of neighbours and connectivity can be written with indices $(i,j,k)$. In an **unstructured** mesh it cannot: connectivity has to be stored element by element.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Estructurada (mapeada)', en: 'Structured (mapped)' },
            { es: 'No estructurada (libre)', en: 'Unstructured (free)' },
          ],
          rows: [
            [
              { es: 'Formas típicas', en: 'Typical shapes' },
              { es: 'Hexaedros, cuadriláteros', en: 'Hexahedra, quadrilaterals' },
              { es: 'Tetraedros, triángulos', en: 'Tetrahedra, triangles' },
            ],
            [
              { es: 'Geometría admitida', en: 'Geometry allowed' },
              { es: 'Bloques, revoluciones, extrusiones', en: 'Blocks, revolutions, extrusions' },
              { es: 'Cualquiera, incluido CAD importado', en: 'Anything, including imported CAD' },
            ],
            [
              { es: 'Esfuerzo humano', en: 'Human effort' },
              { es: 'Alto: hay que partir el sólido en bloques mallables', en: 'High: the solid must be split into meshable blocks' },
              { es: 'Casi nulo: un botón', en: 'Almost none: one button' },
            ],
            [
              { es: 'Elementos para la misma precisión', en: 'Elements for equal accuracy' },
              { es: 'Referencia (×1)', en: 'Baseline (×1)' },
              { es: '×4 a ×10 con tetraedros cuadráticos', en: '×4 to ×10 with quadratic tetrahedra' },
            ],
            [
              { es: 'Alineación con el flujo de esfuerzos', en: 'Alignment with stress flow' },
              { es: 'Controlable: puedes orientar los elementos', en: 'Controllable: you can orient the elements' },
              { es: 'Aleatoria', en: 'Random' },
            ],
            [
              { es: 'Cuándo usarla', en: 'When to use it' },
              { es: 'Piezas repetitivas, no lineal, contacto, modelos que se correrán cien veces', en: 'Repetitive parts, nonlinear, contact, models that will run a hundred times' },
              { es: 'Geometría compleja de una sola vez', en: 'Complex one-off geometry' },
            ],
          ],
          caption: {
            es: 'La elección casi nunca es técnica: es económica. ¿Cuántas veces vas a correr este modelo?',
            en: 'The choice is almost never technical: it is economic. How many times are you going to run this model?',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El **mallado mapeado** exige que la cara o el volumen tenga una topología reconocible —cuatro lados, seis caras— y que las divisiones de lados opuestos coincidan. El **mallado libre** rellena lo que le des. Entre ambos está el **barrido** (*sweep*): se malla una cara fuente con cuadriláteros y se extruye a lo largo del cuerpo. Es la mejor relación calidad/esfuerzo que existe para piezas prismáticas, tubos, ejes y cualquier cosa con sección constante.',
            en: '**Mapped meshing** requires the face or volume to have a recognisable topology — four sides, six faces — with matching divisions on opposite sides. **Free meshing** fills whatever you give it. Between the two sits **sweeping**: mesh a source face with quads and extrude it along the body. It is the best quality-per-effort ratio there is for prismatic parts, tubes, shafts and anything with a constant section.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'El truco que más tiempo ahorra', en: 'The single biggest time-saver' },
          text: {
            es: 'Antes de pelearte con el mallador, **parte la geometría**. Un corte bien puesto convierte un sólido imposible en dos barridos triviales. En la mayoría de los preprocesadores esto se llama *slice*, *partition* o *imprint*. Veinte minutos partiendo el sólido pueden ahorrarte un millón de tetraedros.',
            en: 'Before fighting the mesher, **cut the geometry up**. One well-placed slice turns an impossible solid into two trivial sweeps. Most pre-processors call it *slice*, *partition* or *imprint*. Twenty minutes splitting the solid can save you a million tetrahedra.',
          },
        },

        { kind: 'h', text: { es: 'La familia de formas', en: 'The family of shapes' } },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Nodos', en: 'Nodes' },
            { es: 'Veredicto práctico', en: 'Practical verdict' },
          ],
          rows: [
            [
              { es: 'Tetraedro lineal (Tet4)', en: 'Linear tetrahedron (Tet4)' },
              { es: '4', en: '4' },
              { es: '**No lo uses para esfuerzos.** Deformación constante: bloqueo en flexión, rigidez muy sobrestimada', en: '**Do not use it for stress.** Constant strain: locks in bending, grossly over-stiff' },
            ],
            [
              { es: 'Tetraedro cuadrático (Tet10)', en: 'Quadratic tetrahedron (Tet10)' },
              { es: '10', en: '10' },
              { es: 'El caballo de batalla del mallado libre. Correcto en flexión; caro', en: 'The workhorse of free meshing. Correct in bending; expensive' },
            ],
            [
              { es: 'Hexaedro lineal (Hex8)', en: 'Linear hexahedron (Hex8)' },
              { es: '8', en: '8' },
              { es: 'Excelente si está poco distorsionado y usa integración reducida con control de *hourglass*', en: 'Excellent when little-distorted and using reduced integration with hourglass control' },
            ],
            [
              { es: 'Hexaedro cuadrático (Hex20)', en: 'Quadratic hexahedron (Hex20)' },
              { es: '20', en: '20' },
              { es: 'La referencia de precisión. Caro y exige geometría partida', en: 'The accuracy benchmark. Expensive, and demands partitioned geometry' },
            ],
            [
              { es: 'Cuña / prisma (Wedge6, 15)', en: 'Wedge / prism (Wedge6, 15)' },
              { es: '6 / 15', en: '6 / 15' },
              { es: 'Transición y capas de inflación. Aceptable si no está retorcido', en: 'Transitions and inflation layers. Fine if not twisted' },
            ],
            [
              { es: 'Pirámide (Pyr5, 13)', en: 'Pyramid (Pyr5, 13)' },
              { es: '5 / 13', en: '5 / 13' },
              { es: 'Solo como pegamento entre hexaedros y tetraedros. Nunca en la zona de interés', en: 'Only as glue between hexes and tets. Never in the zone of interest' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error de malla más caro que existe', en: 'The most expensive meshing mistake there is' },
          text: {
            es: 'Mallar con **tetraedros lineales** y leer esfuerzos. El Tet4 tiene deformación constante en todo su volumen: no puede representar flexión, así que la finge con esfuerzo cortante y sale entre dos y cinco veces más rígido de lo real. Es el ejemplo clásico de *shear locking* del [Módulo 4](/learn/elements/element-pathologies). Si tu mallador te ofrece tetraedros, pide **cuadráticos**.',
            en: 'Meshing with **linear tetrahedra** and then reading stresses. The Tet4 has constant strain throughout its volume: it cannot represent bending, so it fakes it with shear and comes out two to five times stiffer than reality. It is the textbook case of *shear locking* from [Module 4](/learn/elements/element-pathologies). If your mesher offers tetrahedra, ask for **quadratic** ones.',
          },
        },

        { kind: 'h', text: { es: '¿Cuántos elementos va a costar esto?', en: 'How many elements is this going to cost?' } },
        {
          kind: 'math',
          id: 'mesh-element-count-scaling',
          name: { es: 'Escalado del número de elementos', en: 'Element count scaling' },
          tex: 'N_e \\;\\approx\\; \\kappa\\,\\frac{V}{h^{3}} \\qquad\\Longrightarrow\\qquad \\frac{N_e^{\\,\\text{nuevo}}}{N_e^{\\,\\text{viejo}}} = \\left(\\frac{h_{\\text{viejo}}}{h_{\\text{nuevo}}}\\right)^{3}',
          tags: ['meshing', 'cost'],
          caption: {
            es: 'En 3D, **dividir el tamaño de elemento por dos multiplica por ocho** el número de elementos. Con un solver directo cuyo costo va entre $\\mathcal{O}(n^2)$ y $\\mathcal{O}(n^3)$, eso son entre 64 y 512 veces más tiempo.',
            en: 'In 3-D, **halving the element size multiplies the element count by eight**. With a direct solver costing between $\\mathcal{O}(n^2)$ and $\\mathcal{O}(n^3)$, that is 64 to 512 times the runtime.',
          },
          vars: [
            { sym: 'N_e', desc: { es: 'Número de elementos', en: 'Number of elements' }, unit: '-' },
            { sym: 'V', desc: { es: 'Volumen mallado', en: 'Meshed volume' }, unit: '\\mathrm{m^3}' },
            { sym: 'h', desc: { es: 'Tamaño global de elemento', en: 'Global element size' }, unit: '\\mathrm{m}' },
            { sym: '\\kappa', desc: { es: 'Factor de forma: ≈1 para hexaedros, ≈5–6 para tetraedros', en: 'Shape factor: ≈1 for hexahedra, ≈5–6 for tetrahedra' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Tamaño global $h$', en: 'Global size $h$' },
            { es: 'Elementos (tet)', en: 'Elements (tet)' },
            { es: 'GDL aprox. (Tet10)', en: 'Approx. DOF (Tet10)' },
            { es: 'Tiempo relativo', en: 'Relative time' },
          ],
          rows: [
            [{ es: '8 mm', en: '8 mm' }, { es: '≈ 10 000', en: '≈ 10,000' }, { es: '≈ 55 000', en: '≈ 55,000' }, { es: '1×', en: '1×' }],
            [{ es: '4 mm', en: '4 mm' }, { es: '≈ 80 000', en: '≈ 80,000' }, { es: '≈ 400 000', en: '≈ 400,000' }, { es: '≈ 50×', en: '≈ 50×' }],
            [{ es: '2 mm', en: '2 mm' }, { es: '≈ 640 000', en: '≈ 640,000' }, { es: '≈ 3 000 000', en: '≈ 3,000,000' }, { es: '≈ 2 500×', en: '≈ 2,500×' }],
            [{ es: '1 mm', en: '1 mm' }, { es: '≈ 5 100 000', en: '≈ 5,100,000' }, { es: '≈ 24 000 000', en: '≈ 24,000,000' }, { es: 'inviable en una estación de trabajo', en: 'not viable on a workstation' }],
          ],
          caption: {
            es: 'Un soporte de $100 \\times 80 \\times 40$ mm. Fíjate en la última columna antes de teclear «1 mm» en el tamaño global.',
            en: 'A $100 \\times 80 \\times 40$ mm bracket. Look at the last column before typing “1 mm” into the global size box.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'La conclusión operativa es sencilla: **el tamaño global se elige para describir la *geometría*, no para calcular los esfuerzos**. La precisión en esfuerzos se compra con refinamiento local, que cuesta una fracción. Lo vemos en [Refinamiento local](/learn/meshing/local-refinement).',
            en: 'The operational conclusion is simple: **the global size is chosen to describe the *geometry*, not to compute the stresses**. Stress accuracy is bought with local refinement, which costs a fraction. We cover it in [Local refinement](/learn/meshing/local-refinement).',
          },
        },

        { kind: 'h', text: { es: 'Un flujo de mallado que funciona', en: 'A meshing workflow that works' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Simplifica la geometría primero', en: 'Simplify the geometry first' },
              text: {
                es: 'Nunca malles un CAD de fabricación tal cual. Roscas, grabados y chaflanes de medio milímetro multiplican el conteo sin cambiar el resultado. Es el tema de [Simplificación e idealización](/learn/meshing/geometry-defeaturing).',
                en: 'Never mesh a manufacturing CAD model as-is. Threads, engravings and half-millimetre chamfers multiply the count without changing the result. That is the subject of [Defeaturing and idealisation](/learn/meshing/geometry-defeaturing).',
              },
            },
            {
              title: { es: 'Decide la dimensión del modelo', en: 'Decide the model dimension' },
              text: {
                es: '¿Sólido, cáscara o viga? ¿Hay simetría o axisimetría explotable? Esta decisión cambia el tamaño del problema en uno o dos órdenes de magnitud; ninguna decisión de malla posterior se le acerca.',
                en: 'Solid, shell or beam? Is there exploitable symmetry or axisymmetry? This decision changes problem size by one or two orders of magnitude; no later meshing decision comes close.',
              },
            },
            {
              title: { es: 'Parte el sólido y busca barridos', en: 'Partition the solid and look for sweeps' },
              text: {
                es: 'Cada región que puedas barrer con hexaedros es una región que vas a resolver mejor y más barata. Deja los tetraedros para lo que de verdad no se deja.',
                en: 'Every region you can sweep with hexahedra is a region you will solve better and cheaper. Leave tetrahedra for what genuinely resists.',
              },
            },
            {
              title: { es: 'Malla grueso y mira la deformada', en: 'Mesh coarse and look at the deformed shape' },
              text: {
                es: 'Una primera corrida basta para detectar condiciones de frontera mal puestas, que es el 90 % de los errores. No tiene sentido afinar la malla de un modelo que está mal sujeto.',
                en: 'One coarse run is enough to catch badly applied boundary conditions, which account for 90 % of errors. There is no point refining the mesh of a model that is wrongly restrained.',
              },
            },
            {
              title: { es: 'Refina donde el gradiente lo pide', en: 'Refine where the gradient asks for it' },
              text: {
                es: 'Usa el contorno de esfuerzos de la corrida gruesa como mapa: el refinamiento va donde los contornos se aprietan, no donde se ven bonitos.',
                en: 'Use the coarse run’s stress contour as a map: refinement goes where the contours bunch up, not where they look nice.',
              },
            },
            {
              title: { es: 'Demuestra convergencia', en: 'Prove convergence' },
              text: {
                es: 'Tres mallas, una curva, un número con barra de error. Sin eso tienes una opinión, no un análisis. Es [la sesión 3 de este módulo](/learn/meshing/mesh-convergence).',
                en: 'Three meshes, one curve, one number with an error bar. Without that you have an opinion, not an analysis. That is [session 3 of this module](/learn/meshing/mesh-convergence).',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Regla que resume el módulo entero: **la malla no tiene que ser fina; tiene que ser fina donde importa, de calidad donde importa, y demostrablemente suficiente.** Lo demás es gastar núcleos.',
            en: 'The rule that summarises the whole module: **the mesh does not have to be fine; it has to be fine where it matters, good where it matters, and demonstrably sufficient.** The rest is burning cores.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'mesh-quality-metrics',
      minutes: 18,
      title: { es: 'Métricas de calidad de malla', en: 'Mesh quality metrics' },
      summary: {
        es: 'Relación de aspecto, asimetría, jacobiano, alabeo y conicidad: qué miden, qué umbrales se usan de verdad y qué significa un jacobiano negativo.',
        en: 'Aspect ratio, skewness, Jacobian, warpage and taper: what they measure, which thresholds are actually used, and what a negative Jacobian means.',
      },
      objectives: [
        { es: 'Calcular e interpretar las cinco métricas de forma estándar.', en: 'Compute and interpret the five standard shape metrics.' },
        { es: 'Aplicar umbrales numéricos defendibles en una auditoría de malla.', en: 'Apply defensible numeric thresholds in a mesh audit.' },
        { es: 'Diagnosticar la causa de un jacobiano negativo.', en: 'Diagnose the cause of a negative Jacobian.' },
        { es: 'Decidir cuándo una métrica mala es tolerable y cuándo no.', en: 'Decide when a bad metric is tolerable and when it is not.' },
      ],
      keyTerms: ['aspect-ratio', 'skewness', 'jacobian-ratio', 'warpage'],
      exercises: ['ex-mesh-quality-audit'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un elemento finito funciona porque su geometría real se obtiene deformando un **elemento maestro** perfecto —un cuadrado, un cubo, un triángulo equilátero— mediante una transformación isoparamétrica. Cuanto más violenta sea esa deformación, peor se comporta la transformación, peor se integra numéricamente el elemento y más error aporta.',
            en: 'A finite element works because its real geometry is obtained by distorting a perfect **master element** — a square, a cube, an equilateral triangle — through an isoparametric transformation. The more violent that distortion, the worse the transformation behaves, the worse the element integrates numerically, and the more error it contributes.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Las métricas de calidad son, todas, formas distintas de medir «cuánto se ha estropeado el elemento maestro». Ningún software te va a impedir resolver con elementos malos: te avisa y sigue.',
            en: 'Quality metrics are, all of them, different ways of measuring “how badly the master element has been mangled”. No software will stop you solving with bad elements: it warns you and carries on.',
          },
        },
        {
          kind: 'figure',
          diagram: 'mesh-quality',
          caption: {
            es: 'Las cuatro métricas que verás en cualquier preprocesador, cada una con un elemento aceptable y uno rechazable.',
            en: 'The four metrics you will see in any pre-processor, each with an acceptable element next to a rejected one.',
          },
        },

        { kind: 'h', text: { es: 'Relación de aspecto', en: 'Aspect ratio' } },
        {
          kind: 'math',
          id: 'mesh-aspect-ratio',
          name: { es: 'Relación de aspecto', en: 'Aspect ratio' },
          tex: '\\mathrm{AR} = \\frac{L_{\\max}}{L_{\\min}} \\qquad \\mathrm{AR} \\ge 1',
          tags: ['meshing', 'quality'],
          caption: {
            es: 'Cociente entre la dimensión mayor y la menor del elemento. Hay variantes (basadas en radios inscritos y circunscritos), pero todas dicen lo mismo: cuánto se ha estirado.',
            en: 'The ratio of the element’s largest to smallest dimension. Variants exist (based on inscribed and circumscribed radii), but they all say the same thing: how much it has been stretched.',
          },
          vars: [
            { sym: 'L_{\\max}', desc: { es: 'Dimensión característica mayor del elemento', en: 'Largest characteristic dimension of the element' }, unit: '\\mathrm{m}' },
            { sym: 'L_{\\min}', desc: { es: 'Dimensión característica menor', en: 'Smallest characteristic dimension' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Un elemento muy alargado interpola bien a lo largo y mal a lo ancho. El problema aparece cuando la dirección «mala» coincide con la dirección en la que el campo varía: ahí el elemento aporta un error enorme y, además, **empeora el condicionamiento de $[K]$**, lo que degrada la precisión de todo el sistema, no solo de ese elemento.',
            en: 'A very elongated element interpolates well along its length and badly across it. The problem appears when the “bad” direction coincides with the direction in which the field varies: there the element contributes a large error and, on top of that, **worsens the conditioning of $[K]$**, degrading the accuracy of the whole system, not just that element.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'AR', en: 'AR' },
            { es: 'Veredicto', en: 'Verdict' },
            { es: 'Dónde se tolera', en: 'Where it is tolerated' },
          ],
          rows: [
            [{ es: '1 – 3', en: '1 – 3' }, { es: 'Excelente', en: 'Excellent' }, { es: 'En todas partes', en: 'Everywhere' }],
            [{ es: '3 – 5', en: '3 – 5' }, { es: 'Aceptable', en: 'Acceptable' }, { es: 'Zona de interés incluida', en: 'Zone of interest included' }],
            [{ es: '5 – 10', en: '5 – 10' }, { es: 'Revisar', en: 'Review' }, { es: 'Solo lejos del máximo o alineado con el campo', en: 'Only far from the peak, or aligned with the field' }],
            [{ es: '> 10', en: '> 10' }, { es: 'Rechazar', en: 'Reject' }, { es: 'Capas de inflación en CFD y poco más', en: 'Inflation layers in CFD, and little else' }],
            [{ es: '> 100', en: '> 100' }, { es: 'Error', en: 'Error' }, { es: 'Casi siempre indica geometría con caras diminutas', en: 'Nearly always signals geometry with sliver faces' }],
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Cuándo una AR alta es correcta', en: 'When a high AR is correct' },
          text: {
            es: 'Una placa delgada mallada con hexaedros puede tener AR de 20 sin ningún problema **si el campo no varía a través del espesor**. Lo mismo vale para una capa límite en CFD, donde se usan AR de 1000 deliberadamente. La métrica no es mala por sí sola: es mala cuando el elemento está estirado *en la dirección en que la solución cambia*.',
            en: 'A thin plate meshed with hexahedra can happily have an AR of 20 **if the field does not vary through the thickness**. The same holds for a CFD boundary layer, where ARs of 1000 are used deliberately. The metric is not bad on its own: it is bad when the element is stretched *in the direction the solution changes*.',
          },
        },

        { kind: 'h', text: { es: 'Asimetría (skewness)', en: 'Skewness' } },
        {
          kind: 'math',
          id: 'mesh-skewness',
          name: { es: 'Asimetría equiangular', en: 'Equiangular skewness' },
          tex: '\\mathrm{Skew} = \\max\\!\\left( \\frac{\\theta_{\\max} - \\theta_{e}}{180^\\circ - \\theta_{e}},\\ \\frac{\\theta_{e} - \\theta_{\\min}}{\\theta_{e}} \\right)',
          tags: ['meshing', 'quality'],
          caption: {
            es: 'Vale 0 para el elemento ideal (equilátero o cuadrado) y tiende a 1 para un elemento degenerado, con nodos casi alineados.',
            en: 'It is 0 for the ideal element (equilateral or square) and tends to 1 for a degenerate element with nearly collinear nodes.',
          },
          vars: [
            { sym: '\\theta_{\\max},\\ \\theta_{\\min}', desc: { es: 'Ángulo interior mayor y menor del elemento', en: 'Largest and smallest interior angle of the element' }, unit: '^\\circ' },
            { sym: '\\theta_{e}', desc: { es: 'Ángulo del elemento ideal: 60° para triángulos y tetraedros, 90° para cuadriláteros y hexaedros', en: 'Angle of the ideal element: 60° for triangles and tetrahedra, 90° for quads and hexahedra' }, unit: '^\\circ' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La asimetría es la métrica que mejor predice problemas, porque mide directamente lo que rompe la integración numérica: ángulos que se acercan a 0° o a 180°. Un elemento con un ángulo de 175° es, a efectos de cálculo, un elemento sin volumen.',
            en: 'Skewness is the metric that best predicts trouble, because it measures directly what breaks numerical integration: angles approaching 0° or 180°. An element with a 175° angle is, computationally, an element with no volume.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Skewness', en: 'Skewness' },
            { es: 'Calidad', en: 'Quality' },
            { es: 'Acción', en: 'Action' },
          ],
          rows: [
            [{ es: '0 – 0.25', en: '0 – 0.25' }, { es: 'Excelente', en: 'Excellent' }, { es: 'Ninguna', en: 'None' }],
            [{ es: '0.25 – 0.50', en: '0.25 – 0.50' }, { es: 'Buena', en: 'Good' }, { es: 'Ninguna', en: 'None' }],
            [{ es: '0.50 – 0.80', en: '0.50 – 0.80' }, { es: 'Aceptable', en: 'Acceptable' }, { es: 'Tolerable lejos del máximo', en: 'Tolerable away from the peak' }],
            [{ es: '0.80 – 0.95', en: '0.80 – 0.95' }, { es: 'Mala', en: 'Poor' }, { es: 'Inaceptable en hexaedros; límite en tetraedros', en: 'Unacceptable in hexes; borderline in tets' }],
            [{ es: '> 0.95', en: '> 0.95' }, { es: 'Degenerada', en: 'Degenerate' }, { es: 'Remallar. En no lineal, impide converger', en: 'Re-mesh. In nonlinear analysis it prevents convergence' }],
          ],
          caption: {
            es: 'En la práctica industrial se audita el **máximo** y el **percentil 99**, no el promedio: el promedio de una malla con diez elementos degenerados sigue saliendo excelente.',
            en: 'Industrial practice audits the **maximum** and the **99th percentile**, not the average: the average of a mesh with ten degenerate elements still reads “excellent”.',
          },
        },

        { kind: 'h', text: { es: 'Razón de jacobiano', en: 'Jacobian ratio' } },
        {
          kind: 'p',
          text: {
            es: 'El jacobiano es la métrica más importante y la peor entendida. Viene directamente de la transformación isoparamétrica: la matriz $\\mat{J}$ relaciona un desplazamiento en el elemento maestro, en coordenadas $(\\xi,\\eta,\\zeta)$, con el desplazamiento correspondiente en el elemento real.',
            en: 'The Jacobian is the most important metric and the worst understood. It comes straight from the isoparametric transformation: the matrix $\\mat{J}$ relates a move in the master element, in $(\\xi,\\eta,\\zeta)$ coordinates, to the corresponding move in the real element.',
          },
        },
        {
          kind: 'math',
          id: 'mesh-jacobian',
          name: { es: 'Matriz jacobiana y razón de jacobiano', en: 'Jacobian matrix and Jacobian ratio' },
          tex: '\\mat{J} = \\begin{bmatrix} \\pd{x}{\\xi} & \\pd{y}{\\xi} & \\pd{z}{\\xi} \\\\[2pt] \\pd{x}{\\eta} & \\pd{y}{\\eta} & \\pd{z}{\\eta} \\\\[2pt] \\pd{x}{\\zeta} & \\pd{y}{\\zeta} & \\pd{z}{\\zeta} \\end{bmatrix} \\qquad\\quad R_J = \\frac{\\min_i \\det \\mat{J}(\\xi_i)}{\\max_i \\det \\mat{J}(\\xi_i)}',
          tags: ['meshing', 'quality', 'isoparametric'],
          caption: {
            es: 'La razón se evalúa en los puntos de Gauss y en los nodos. $R_J = 1$ es un elemento sin distorsión; $R_J < 0$ significa que $\\det\\mat{J}$ cambia de signo dentro del elemento: **el elemento está invertido**.',
            en: 'The ratio is evaluated at the Gauss points and at the nodes. $R_J = 1$ is an undistorted element; $R_J < 0$ means $\\det\\mat{J}$ changes sign inside the element: **the element is inverted**.',
          },
          vars: [
            { sym: '\\xi,\\eta,\\zeta', desc: { es: 'Coordenadas naturales del elemento maestro, en $[-1,1]$', en: 'Natural coordinates of the master element, in $[-1,1]$' }, unit: '-' },
            { sym: '\\det \\mat{J}', desc: { es: 'Factor de escala de volumen entre el elemento maestro y el real', en: 'Volume scale factor between master and real element' }, unit: '-' },
            { sym: 'R_J', desc: { es: 'Razón de jacobiano reportada por el preprocesador', en: 'Jacobian ratio reported by the pre-processor' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La integración de la matriz de rigidez usa $\\det\\mat{J}$ como factor de cambio de variable: $\\dd V = \\det\\mat{J}\\,\\dd\\xi\\,\\dd\\eta\\,\\dd\\zeta$. Si $\\det\\mat{J}$ es negativo en algún punto de Gauss, el elemento **aporta volumen negativo** a la integral: rigidez negativa, energía negativa, un sistema sin sentido físico. Por eso casi todos los solvers abortan en vez de avisar.',
            en: 'Stiffness integration uses $\\det\\mat{J}$ as the change-of-variable factor: $\\dd V = \\det\\mat{J}\\,\\dd\\xi\\,\\dd\\eta\\,\\dd\\zeta$. If $\\det\\mat{J}$ is negative at any Gauss point, the element **contributes negative volume** to the integral: negative stiffness, negative energy, a physically meaningless system. That is why most solvers abort rather than warn.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Las tres causas de un jacobiano negativo', en: 'The three causes of a negative Jacobian' },
          text: {
            es: '**1. Elemento cóncavo.** Un cuadrilátero o hexaedro con un nodo «metido hacia dentro». **2. Nodos intermedios mal proyectados.** En elementos cuadráticos, el nodo de mitad de arista se proyecta sobre una superficie muy curva y se sale de su tercio central — causa número uno en mallas de tetraedros cuadráticos sobre acuerdos pequeños. **3. Distorsión por deformación.** En análisis no lineal con grandes desplazamientos un elemento inicialmente correcto puede invertirse durante la solución. Las tres se resuelven con lo mismo: más elementos sobre ese detalle, o un detalle más grande.',
            en: '**1. A concave element.** A quad or hex with one node pushed inwards. **2. Badly projected mid-side nodes.** In quadratic elements the mid-edge node is projected onto a strongly curved surface and leaves its middle third — cause number one in quadratic tetrahedral meshes over small fillets. **3. Distortion under deformation.** In large-displacement nonlinear analysis an initially valid element can invert during the solve. All three have the same fix: more elements over that detail, or a bigger detail.',
          },
        },

        { kind: 'h', text: { es: 'Alabeo y conicidad', en: 'Warpage and taper' } },
        {
          kind: 'p',
          text: {
            es: 'Estas dos solo aplican a elementos de cuatro lados —cuadriláteros y caras de hexaedro— y son las que más daño hacen en modelos de cáscara, donde el elemento *debería* ser plano.',
            en: 'These two apply only to four-sided elements — quads and hex faces — and they do the most damage in shell models, where the element *ought* to be flat.',
          },
        },
        {
          kind: 'math',
          id: 'mesh-warpage',
          name: { es: 'Alabeo de un cuadrilátero', en: 'Quadrilateral warpage' },
          tex: 'w = \\arccos\\!\\left( \\hat{\\mathbf{n}}_1 \\cdot \\hat{\\mathbf{n}}_2 \\right)',
          tags: ['meshing', 'quality', 'shell'],
          caption: {
            es: 'Ángulo entre las normales de los dos triángulos en que se divide el cuadrilátero por una de sus diagonales. Mide cuánto se sale el cuarto nodo del plano de los otros tres.',
            en: 'Angle between the normals of the two triangles the quad splits into along a diagonal. It measures how far the fourth node leaves the plane of the other three.',
          },
          vars: [
            { sym: '\\hat{\\mathbf{n}}_1, \\hat{\\mathbf{n}}_2', desc: { es: 'Normales unitarias de las dos mitades triangulares', en: 'Unit normals of the two triangular halves' }, unit: '-' },
            { sym: 'w', desc: { es: 'Alabeo; límite habitual 5–10°, nunca más de 15°', en: 'Warpage; usual limit 5–10°, never beyond 15°' }, unit: '^\\circ' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La **conicidad** (*taper*) mide lo contrario: cuánto se aparta el cuadrilátero de un paralelogramo, comparando las áreas de los cuatro triángulos que forman sus diagonales. Un valor de 0 es un paralelogramo perfecto; por encima de 0.5 el elemento interpola de forma marcadamente asimétrica. Ambos se vigilan sobre todo en superficies de doble curvatura, que es donde el mallador se ve obligado a torcer los cuadriláteros.',
            en: '**Taper** measures the opposite: how far the quad departs from a parallelogram, comparing the areas of the four triangles formed by its diagonals. A value of 0 is a perfect parallelogram; above 0.5 the element interpolates markedly asymmetrically. Both are watched above all on doubly curved surfaces, which is where the mesher is forced to twist the quads.',
          },
        },

        { kind: 'h', text: { es: 'Auditar una malla en dos minutos', en: 'Auditing a mesh in two minutes' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Mira el máximo, no la media', en: 'Look at the maximum, not the mean' },
              text: {
                es: 'Pide el histograma de cada métrica y céntrate en la cola. Una malla de 500 000 elementos con asimetría media 0.22 y máxima 0.99 es una malla mala.',
                en: 'Pull up each metric’s histogram and look at the tail. A 500,000-element mesh with mean skewness 0.22 and maximum 0.99 is a bad mesh.',
              },
            },
            {
              title: { es: 'Localiza los peores en pantalla', en: 'Locate the worst ones on screen' },
              text: {
                es: 'Filtra y muestra solo los elementos que superan el umbral. Esto es lo que de verdad decide: si están todos en un chaflán irrelevante, sigue adelante; si están en el acuerdo cargado, remalla.',
                en: 'Filter and display only the elements above threshold. This is what actually decides: if they all sit on an irrelevant chamfer, carry on; if they sit on the loaded fillet, re-mesh.',
              },
            },
            {
              title: { es: 'Comprueba el conteo de elementos por detalle', en: 'Check elements per feature' },
              text: {
                es: 'Un acuerdo con un solo elemento en el arco no puede representar la curvatura por mucho que su jacobiano sea aceptable. Mínimo tres, preferiblemente cinco.',
                en: 'A fillet with a single element across the arc cannot represent the curvature no matter how acceptable its Jacobian is. Three minimum, five preferably.',
              },
            },
            {
              title: { es: 'Verifica el volumen', en: 'Verify the volume' },
              text: {
                es: 'Compara el volumen de la malla con el del sólido CAD. Una diferencia superior al 1 % significa que la malla no está describiendo la geometría — típicamente, superficies curvas con elementos demasiado grandes.',
                en: 'Compare the mesh volume with the CAD solid volume. More than 1 % difference means the mesh is not describing the geometry — typically, curved surfaces with elements that are too large.',
              },
            },
            {
              title: { es: 'Busca nodos duplicados', en: 'Look for duplicate nodes' },
              text: {
                es: 'Dos cuerpos que deberían estar unidos pero tienen nodos coincidentes sin fusionar se comportan como dos piezas sueltas. Casi todos los preprocesadores tienen un comando de *merge* con tolerancia.',
                en: 'Two bodies that should be joined but have coincident unmerged nodes behave as two loose parts. Nearly every pre-processor has a tolerance-based *merge* command.',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Mensaje del solver', en: 'Solver message' },
            { es: 'Métrica responsable', en: 'Metric responsible' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              { es: 'Jacobiano negativo / elemento con volumen nulo', en: 'Negative Jacobian / zero-volume element' },
              { es: '$R_J \\le 0$', en: '$R_J \\le 0$' },
              { es: 'Localizar el elemento; casi siempre está sobre un acuerdo o cara diminuta', en: 'Locate the element; it is nearly always on a fillet or a sliver face' },
            ],
            [
              { es: 'Matriz mal condicionada / pérdida de precisión', en: 'Ill-conditioned matrix / accuracy loss' },
              { es: 'AR y asimetría altas', en: 'High AR and skewness' },
              { es: 'Remallar la zona; revisar también saltos bruscos de rigidez entre materiales', en: 'Re-mesh the region; also check abrupt stiffness jumps between materials' },
            ],
            [
              { es: 'No converge el paso no lineal', en: 'Nonlinear step fails to converge' },
              { es: 'Asimetría > 0.9 en la zona que se deforma', en: 'Skewness > 0.9 in the deforming region' },
              { es: 'Mejorar la malla antes de tocar los parámetros del solver', en: 'Fix the mesh before touching solver parameters' },
            ],
            [
              { es: 'Resultados que oscilan nodo a nodo', en: 'Results oscillating node to node' },
              { es: '*Hourglassing* por integración reducida', en: 'Hourglassing from reduced integration' },
              { es: 'Activar control de *hourglass* o cambiar de formulación ([Módulo 4](/learn/elements/element-pathologies))', en: 'Enable hourglass control or change formulation ([Module 4](/learn/elements/element-pathologies))' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La calidad es local', en: 'Quality is local' },
          text: {
            es: 'No existe «una malla de calidad». Existe una malla cuya calidad es suficiente **en la región que determina la respuesta que vas a reportar**. Cien elementos degenerados en una pestaña sin carga no cambian nada; uno solo en el fondo del acuerdo que estás dimensionando cambia tu factor de seguridad.',
            en: 'There is no such thing as “a quality mesh”. There is a mesh whose quality is sufficient **in the region that determines the answer you are going to report**. A hundred degenerate elements on an unloaded tab change nothing; a single one at the root of the fillet you are sizing changes your safety factor.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'mesh-convergence',
      minutes: 20,
      title: { es: 'Convergencia de malla: refinamiento h y p', en: 'Mesh convergence: h- and p-refinement' },
      summary: {
        es: 'Cómo se hace un estudio de convergencia de verdad, por qué se converge desde abajo y cómo estimar el valor convergido con extrapolación de Richardson.',
        en: 'How a convergence study is actually run, why convergence comes from below, and how to estimate the converged value with Richardson extrapolation.',
      },
      objectives: [
        { es: 'Ejecutar un estudio de convergencia con tres mallas y un factor de refinamiento válido.', en: 'Run a convergence study with three meshes and a valid refinement factor.' },
        { es: 'Calcular el orden observado de convergencia a partir de los resultados.', en: 'Compute the observed order of convergence from results.' },
        { es: 'Extrapolar el valor convergido y acotar el error de discretización.', en: 'Extrapolate the converged value and bound the discretisation error.' },
        { es: 'Elegir entre refinamiento h y p según el problema.', en: 'Choose between h- and p-refinement according to the problem.' },
      ],
      keyTerms: ['mesh-convergence', 'h-refinement', 'p-refinement', 'richardson-extrapolation', 'discretization-error'],
      exercises: ['ex-mesh-richardson'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo resultado de elementos finitos depende de la malla. La pregunta nunca es «¿depende?», sino «**¿cuánto, y he demostrado que es poco?**». Un estudio de convergencia es la respuesta, y es la parte del trabajo que separa un informe defendible de una captura de pantalla con colores.',
            en: 'Every finite element result depends on the mesh. The question is never “does it depend?” but “**by how much, and have I shown that it is little?**”. A convergence study is the answer, and it is the part of the job that separates a defensible report from a colourful screenshot.',
          },
        },
        {
          kind: 'figure',
          diagram: 'mesh-convergence',
          caption: {
            es: 'Arriba: la curva de convergencia típica, que sube hacia el valor extrapolado. Abajo: las dos formas de refinar — más elementos (h) o elementos de mayor grado (p).',
            en: 'Top: the typical convergence curve, rising towards the extrapolated value. Bottom: the two ways to refine — more elements (h) or higher-degree elements (p).',
          },
        },

        { kind: 'h', text: { es: 'Por qué se converge desde abajo', en: 'Why convergence comes from below' } },
        {
          kind: 'p',
          text: {
            es: 'La formulación en desplazamientos del MEF busca el mínimo de la energía potencial total dentro del espacio de funciones que la malla puede representar. Ese espacio es un **subconjunto** del espacio real de soluciones: la malla no puede deformarse de ninguna forma que no esté en su catálogo de funciones de forma.',
            en: 'The displacement formulation of FEM seeks the minimum of total potential energy within the function space the mesh can represent. That space is a **subset** of the true solution space: the mesh cannot deform in any way that is not in its catalogue of shape functions.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Minimizar sobre un subconjunto nunca puede dar menos energía que minimizar sobre el conjunto completo. Traducido a ingeniería: **el modelo de elementos finitos siempre es igual o más rígido que la estructura real**, y cuanto más gruesa la malla, más rígido. Al refinar, el espacio crece, la energía de deformación aumenta y los desplazamientos suben hacia el valor verdadero.',
            en: 'Minimising over a subset can never give less energy than minimising over the full set. Translated into engineering: **the finite element model is always as stiff as or stiffer than the real structure**, and the coarser the mesh, the stiffer. As you refine, the space grows, strain energy increases and displacements rise towards the true value.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Qué hacer si la curva baja', en: 'What to do if the curve goes down' },
          text: {
            es: 'La convergencia monótona desde abajo vale para **desplazamientos y energía de deformación** en un modelo compatible, en desplazamientos y bien restringido. Los **esfuerzos** son derivadas y no tienen esa garantía: pueden oscilar, y en un punto de concentración suben desde abajo pero sin cota. Si tu desplazamiento máximo *baja* al refinar, sospecha de: elementos incompatibles o de integración reducida, contacto que cambia de estado entre mallas, o cargas aplicadas sobre áreas que cambian con la malla.',
            en: 'Monotone convergence from below holds for **displacements and strain energy** in a compatible, displacement-based, properly restrained model. **Stresses** are derivatives and carry no such guarantee: they can oscillate, and at a concentration they rise from below but without a bound. If your peak displacement *falls* under refinement, suspect: incompatible or reduced-integration elements, contact changing state between meshes, or loads applied over areas that change with the mesh.',
          },
        },

        { kind: 'h', text: { es: 'El estudio, paso a paso', en: 'The study, step by step' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Fija una cantidad de interés', en: 'Fix a quantity of interest' },
              text: {
                es: 'Un número escalar, decidido **antes** de empezar: el desplazamiento de un punto, el esfuerzo de von Mises promediado en un área concreta, la reacción en un apoyo, la primera frecuencia natural. No vale «el máximo de von Mises de todo el modelo» si no has comprobado que no está en una singularidad.',
                en: 'One scalar, decided **before** you start: the displacement of a point, von Mises stress averaged over a specific area, a support reaction, the first natural frequency. “The global von Mises maximum” is not valid unless you have checked it is not sitting on a singularity.',
              },
            },
            {
              title: { es: 'Genera tres mallas con un factor constante', en: 'Generate three meshes with a constant factor' },
              text: {
                es: 'Refinamiento **sistemático y global**: $h_3 = h_1/r^2$, $h_2 = h_1/r$, con $r \\ge 1.3$. Cambiar solo una zona entre mallas invalida el análisis de orden. Y no cambies nada más: ni el tipo de elemento, ni el solver, ni las condiciones de frontera.',
                en: 'Refinement must be **systematic and global**: $h_3 = h_1/r^2$, $h_2 = h_1/r$, with $r \\ge 1.3$. Refining only one region between meshes invalidates the order analysis. And change nothing else: not element type, not solver, not boundary conditions.',
              },
              tex: 'r = \\frac{h_{\\text{grueso}}}{h_{\\text{fino}}} \\ \\ge\\ 1.3',
            },
            {
              title: { es: 'Resuelve y tabula', en: 'Solve and tabulate' },
              text: {
                es: 'Guarda el valor de la cantidad de interés, el número de GDL y el tiempo de cálculo de cada corrida. La tabla es el entregable, no la imagen.',
                en: 'Record the quantity of interest, the DOF count and the runtime for each run. The table is the deliverable, not the picture.',
              },
            },
            {
              title: { es: 'Calcula el cambio relativo', en: 'Compute the relative change' },
              text: {
                es: 'Entre mallas consecutivas. Si el cambio de la segunda a la tercera es inferior al 2–5 % de tu tolerancia de diseño, estás convergido *para esa tolerancia*. Decir «convergido» sin decir respecto a qué tolerancia no significa nada.',
                en: 'Between consecutive meshes. If the change from the second to the third is below 2–5 % of your design tolerance, you are converged *for that tolerance*. Saying “converged” without saying to what tolerance means nothing.',
              },
              tex: '\\varepsilon_{21} = \\left| \\frac{\\phi_2 - \\phi_1}{\\phi_2} \\right| \\times 100\\ \\%',
            },
            {
              title: { es: 'Extrapola', en: 'Extrapolate' },
              text: {
                es: 'Las tres corridas contienen suficiente información para estimar el valor que obtendrías con una malla infinitamente fina, sin tener que resolverla. Es la parte que casi nadie hace y la que convierte el estudio en una estimación de error.',
                en: 'The three runs contain enough information to estimate the value you would get on an infinitely fine mesh, without having to solve it. It is the part almost nobody does, and the one that turns the study into an error estimate.',
              },
            },
          ],
        },
        {
          kind: 'math',
          id: 'mesh-convergence-order',
          name: { es: 'Ley de convergencia asintótica', en: 'Asymptotic convergence law' },
          tex: '\\phi_h \\;=\\; \\phi_{\\text{exacto}} \\;+\\; C\\,h^{\\,q} \\;+\\; \\mathcal{O}(h^{\\,q+1})',
          tags: ['meshing', 'convergence', 'error'],
          caption: {
            es: 'En el **régimen asintótico** —mallas ya suficientemente finas— el error va como una potencia del tamaño de elemento. Todo el aparato de extrapolación depende de estar en ese régimen; con mallas gruesas la fórmula no aplica.',
            en: 'In the **asymptotic range** — meshes already fine enough — the error goes as a power of element size. The whole extrapolation machinery depends on being in that range; with coarse meshes the formula does not apply.',
          },
          vars: [
            { sym: '\\phi_h', desc: { es: 'Cantidad de interés calculada con tamaño $h$', en: 'Quantity of interest computed with size $h$' }, unit: '-' },
            { sym: '\\phi_{\\text{exacto}}', desc: { es: 'Valor exacto, desconocido: es lo que se quiere estimar', en: 'Exact value, unknown: this is what is being estimated' }, unit: '-' },
            { sym: 'q', desc: { es: 'Orden de convergencia observado', en: 'Observed order of convergence' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Cantidad', en: 'Quantity' },
            { es: 'Elementos lineales', en: 'Linear elements' },
            { es: 'Elementos cuadráticos', en: 'Quadratic elements' },
          ],
          rows: [
            [{ es: 'Desplazamiento', en: 'Displacement' }, { es: '$q \\approx 2$', en: '$q \\approx 2$' }, { es: '$q \\approx 3$', en: '$q \\approx 3$' }],
            [{ es: 'Energía de deformación', en: 'Strain energy' }, { es: '$q \\approx 2$', en: '$q \\approx 2$' }, { es: '$q \\approx 4$', en: '$q \\approx 4$' }],
            [{ es: 'Esfuerzo (campo suave)', en: 'Stress (smooth field)' }, { es: '$q \\approx 1$', en: '$q \\approx 1$' }, { es: '$q \\approx 2$', en: '$q \\approx 2$' }],
            [{ es: 'Esfuerzo cerca de una entalla', en: 'Stress near a notch' }, { es: '$q < 1$', en: '$q < 1$' }, { es: '$q < 1$', en: '$q < 1$' }],
            [{ es: 'Esfuerzo en una singularidad', en: 'Stress at a singularity' }, { es: 'no converge', en: 'does not converge' }, { es: 'no converge', en: 'does not converge' }],
          ],
          caption: {
            es: 'Si tu orden observado sale muy por debajo de lo esperado, la causa no suele ser la malla: suele ser que el campo no es suave en el punto que estás midiendo.',
            en: 'If your observed order comes out well below expectation, the cause is usually not the mesh: it is that the field is not smooth at the point you are measuring.',
          },
        },

        { kind: 'h', text: { es: 'Orden observado y extrapolación de Richardson', en: 'Observed order and Richardson extrapolation' } },
        {
          kind: 'p',
          text: {
            es: 'Con tres resultados $\\phi_1$ (malla fina), $\\phi_2$ (media) y $\\phi_3$ (gruesa), y un factor de refinamiento constante $r$, el orden se despeja directamente:',
            en: 'With three results $\\phi_1$ (fine mesh), $\\phi_2$ (medium) and $\\phi_3$ (coarse), and a constant refinement factor $r$, the order follows directly:',
          },
        },
        {
          kind: 'math',
          id: 'mesh-observed-order',
          name: { es: 'Orden de convergencia observado', en: 'Observed order of convergence' },
          tex: 'q = \\frac{\\ln\\!\\left( \\dfrac{\\phi_3 - \\phi_2}{\\phi_2 - \\phi_1} \\right)}{\\ln r}',
          tags: ['meshing', 'convergence', 'verification'],
          caption: {
            es: 'Es la comprobación más valiosa del estudio: un $q$ cercano al teórico confirma que estás en el régimen asintótico. Un $q$ negativo, enorme o imaginario significa que **no** lo estás, y que la extrapolación no vale.',
            en: 'It is the study’s most valuable check: a $q$ near the theoretical value confirms you are in the asymptotic range. A negative, huge or imaginary $q$ means you are **not**, and the extrapolation is void.',
          },
          vars: [
            { sym: '\\phi_1,\\phi_2,\\phi_3', desc: { es: 'Resultados de las mallas fina, media y gruesa', en: 'Results from the fine, medium and coarse meshes' }, unit: '-' },
            { sym: 'r', desc: { es: 'Factor de refinamiento constante entre mallas consecutivas', en: 'Constant refinement factor between consecutive meshes' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'mesh-richardson',
          name: { es: 'Extrapolación de Richardson', en: 'Richardson extrapolation' },
          tex: '\\phi_{\\text{ext}} \\;=\\; \\phi_1 \\;+\\; \\frac{\\phi_1 - \\phi_2}{r^{\\,q} - 1}',
          tags: ['meshing', 'convergence', 'verification', 'richardson'],
          caption: {
            es: 'Elimina analíticamente el término $C h^q$ y estima el resultado de la malla infinitamente fina. Es la mejor estimación del valor exacto que puedes dar sin resolver esa malla.',
            en: 'It analytically cancels the $C h^q$ term and estimates the infinitely-fine-mesh result. It is the best estimate of the exact value you can give without solving that mesh.',
          },
          vars: [
            { sym: '\\phi_{\\text{ext}}', desc: { es: 'Valor extrapolado, estimación de $\\phi_{\\text{exacto}}$', en: 'Extrapolated value, an estimate of $\\phi_{\\text{exact}}$' }, unit: '-' },
            { sym: '\\phi_1', desc: { es: 'Resultado de la malla más fina', en: 'Result from the finest mesh' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Un ejemplo con números reales. Esfuerzo en un acuerdo, con $r = 2$: $\\phi_3 = 148$ MPa, $\\phi_2 = 166$ MPa, $\\phi_1 = 172$ MPa. El orden sale $q = \\ln(18/6)/\\ln 2 = 1.58$, razonable para un esfuerzo con elementos cuadráticos cerca de una concentración. Y la extrapolación da $\\phi_{\\text{ext}} = 172 + (172-166)/(2^{1.58}-1) = 175.1$ MPa. Es decir: **la malla más fina todavía subestima en un 1.8 %**, y ese es el número que va al informe.',
            en: 'A worked example. Stress at a fillet, with $r = 2$: $\\phi_3 = 148$ MPa, $\\phi_2 = 166$ MPa, $\\phi_1 = 172$ MPa. The order is $q = \\ln(18/6)/\\ln 2 = 1.58$, reasonable for a stress with quadratic elements near a concentration. The extrapolation gives $\\phi_{\\text{ext}} = 172 + (172-166)/(2^{1.58}-1) = 175.1$ MPa. In other words: **the finest mesh still underestimates by 1.8 %**, and that is the number that goes in the report.',
          },
        },
        {
          kind: 'math',
          id: 'mesh-gci',
          name: { es: 'Índice de convergencia de malla (GCI)', en: 'Grid Convergence Index (GCI)' },
          tex: '\\mathrm{GCI}_{21} \\;=\\; \\frac{F_s}{r^{\\,q} - 1} \\left| \\frac{\\phi_1 - \\phi_2}{\\phi_1} \\right| \\times 100\\ \\%',
          tags: ['meshing', 'convergence', 'verification', 'uncertainty'],
          caption: {
            es: 'La forma estándar (ASME V&V 20) de reportar el error de discretización como una **banda de incertidumbre**, no como una afirmación. $F_s = 1.25$ cuando se usan tres mallas y el orden observado es fiable; $F_s = 3$ si solo tienes dos.',
            en: 'The standard way (ASME V&V 20) of reporting discretisation error as an **uncertainty band**, not as a claim. $F_s = 1.25$ when three meshes are used and the observed order is reliable; $F_s = 3$ if you only have two.',
          },
          vars: [
            { sym: 'F_s', desc: { es: 'Factor de seguridad del estimador', en: 'Safety factor of the estimator' }, unit: '-' },
            { sym: '\\mathrm{GCI}', desc: { es: 'Incertidumbre numérica estimada, en porcentaje', en: 'Estimated numerical uncertainty, as a percentage' }, unit: '\\%' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Con los números del ejemplo, $\\mathrm{GCI}_{21} = 1.25 \\times |6/172| / (2^{1.58}-1) \\times 100 = 2.3\\ \\%$. La frase que escribes entonces no es «el esfuerzo es 172 MPa», sino **«el esfuerzo es 175 MPa con una incertidumbre numérica del 2.3 %»**. Esa frase sí se puede defender en una revisión de diseño.',
            en: 'With the example numbers, $\\mathrm{GCI}_{21} = 1.25 \\times |6/172| / (2^{1.58}-1) \\times 100 = 2.3\\ \\%$. The sentence you then write is not “the stress is 172 MPa” but **“the stress is 175 MPa with a numerical uncertainty of 2.3 %”**. That sentence survives a design review.',
          },
        },

        { kind: 'h', text: { es: 'Refinamiento h frente a refinamiento p', en: 'h-refinement versus p-refinement' } },
        {
          kind: 'table',
          head: [
            { es: '', en: '' },
            { es: 'Refinamiento h', en: 'h-refinement' },
            { es: 'Refinamiento p', en: 'p-refinement' },
          ],
          rows: [
            [
              { es: 'Qué cambia', en: 'What changes' },
              { es: 'Más elementos, más pequeños', en: 'More, smaller elements' },
              { es: 'Mismos elementos, polinomio de mayor grado', en: 'Same elements, higher-degree polynomial' },
            ],
            [
              { es: 'Hay que remallar', en: 'Re-meshing needed' },
              { es: 'Sí, cada vez', en: 'Yes, every time' },
              { es: 'No: la geometría no se toca', en: 'No: the geometry is untouched' },
            ],
            [
              { es: 'Velocidad de convergencia', en: 'Convergence rate' },
              { es: 'Algebraica, $\\sim h^q$', en: 'Algebraic, $\\sim h^q$' },
              { es: '**Exponencial** si la solución es suave', en: '**Exponential** if the solution is smooth' },
            ],
            [
              { es: 'Con singularidades', en: 'With singularities' },
              { es: 'Convergencia muy lenta', en: 'Very slow convergence' },
              { es: 'Aún peor: el polinomio no puede representar la singularidad', en: 'Even worse: the polynomial cannot represent the singularity' },
            ],
            [
              { es: 'Disponibilidad', en: 'Availability' },
              { es: 'En todos los códigos', en: 'In every code' },
              { es: 'En pocos (p-FEM); lo habitual es pasar de lineal a cuadrático', en: 'In few (p-FEM); usually you just go linear → quadratic' },
            ],
            [
              { es: 'Cuándo usarla', en: 'When to use it' },
              { es: 'Gradientes fuertes, contacto, no lineal', en: 'Steep gradients, contact, nonlinear' },
              { es: 'Campos suaves donde quieres precisión con pocos GDL', en: 'Smooth fields where you want accuracy with few DOF' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'En la práctica industrial el refinamiento p se reduce casi siempre a una sola decisión: **activar los nodos intermedios**. Pasar de Tet4 a Tet10 multiplica los GDL por unas cinco veces y reduce el error de esfuerzos en un orden de magnitud: es, con diferencia, la mejor relación precisión/costo disponible en todo el pre-proceso. La estrategia combinada —elementos cuadráticos y refinamiento h solo donde hace falta— se llama *hp-adaptiva* y es lo que hacen los algoritmos adaptativos modernos.',
            en: 'In industrial practice p-refinement almost always reduces to one decision: **turn mid-side nodes on**. Going from Tet4 to Tet10 multiplies DOF by about five and cuts stress error by an order of magnitude: it is by far the best accuracy-per-cost trade available anywhere in pre-processing. The combined strategy — quadratic elements plus h-refinement only where needed — is called *hp-adaptive*, and it is what modern adaptive algorithms do.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Lo que nunca converge', en: 'What never converges' },
          text: {
            es: 'Si refinas y el esfuerzo máximo **sigue subiendo sin estabilizarse jamás**, no tienes un problema de malla: tienes una [singularidad de esfuerzo](/learn/statics/stress-singularities). Esquinas entrantes vivas, cargas puntuales y restricciones aplicadas en un solo nodo producen esfuerzos que divergen matemáticamente. Refinar solo hace crecer el número. La solución es cambiar el modelo, no la malla.',
            en: 'If you refine and the peak stress **keeps climbing and never settles**, you do not have a mesh problem: you have a [stress singularity](/learn/statics/stress-singularities). Sharp re-entrant corners, point loads and single-node restraints produce stresses that diverge mathematically. Refining only makes the number bigger. The fix is to change the model, not the mesh.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Errores que arruinan un estudio de convergencia', en: 'Mistakes that ruin a convergence study' },
          text: {
            es: 'Refinar con factores menores de 1.3 (el cambio se pierde en el ruido numérico); cambiar el tipo de elemento entre mallas; refinar solo una zona y aplicar las fórmulas de orden; medir el máximo global cuando se mueve de sitio entre mallas; y aplicar una carga total sobre una cara cuyo área mallada cambia. Los cinco producen curvas sin sentido que luego se interpretan como «ruido del solver».',
            en: 'Refining with factors below 1.3 (the change drowns in numerical noise); changing element type between meshes; refining only one region and still applying the order formulas; tracking the global maximum when it moves between meshes; and applying a total load to a face whose meshed area changes. All five produce meaningless curves that then get explained away as “solver noise”.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'local-refinement',
      minutes: 16,
      title: { es: 'Refinamiento local y zonas de interés', en: 'Local refinement and zones of interest' },
      summary: {
        es: 'Dónde poner los elementos pequeños, dónde no ponerlos nunca, y cómo pasar de una zona a otra sin crear un escalón artificial.',
        en: 'Where to put the small elements, where never to put them, and how to transition between zones without creating an artificial step.',
      },
      objectives: [
        { es: 'Identificar las zonas que exigen refinamiento y las que no.', en: 'Identify which zones demand refinement and which do not.' },
        { es: 'Dimensionar el elemento a partir del detalle geométrico que debe resolver.', en: 'Size elements from the geometric feature they must resolve.' },
        { es: 'Construir transiciones de malla con razón de crecimiento controlada.', en: 'Build mesh transitions with a controlled growth ratio.' },
        { es: 'Usar con criterio las herramientas de control local del mallador.', en: 'Use the mesher’s local sizing tools with judgement.' },
      ],
      keyTerms: ['mesh-transition-ratio', 'aspect-ratio', 'discretization-error'],
      exercises: ['ex-mesh-element-count', 'ex-mesh-transition-plan'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El refinamiento global es la peor forma de gastar tiempo de cálculo que existe en el MEF. El error no está repartido uniformemente por el modelo: está concentrado en unas pocas regiones pequeñas, y es ahí —y solo ahí— donde los elementos pequeños compran precisión.',
            en: 'Global refinement is the worst way to spend compute time in FEM. Error is not spread uniformly through the model: it is concentrated in a few small regions, and it is there — and only there — that small elements buy accuracy.',
          },
        },
        {
          kind: 'figure',
          diagram: 'local-refinement',
          caption: {
            es: 'Cuarto de placa con agujero. Los elementos crecen por un factor constante desde el borde del agujero hacia el campo lejano: fino donde $\\sigma$ varía, grueso donde no.',
            en: 'Quarter model of a plate with a hole. Elements grow by a constant factor from the hole edge out to the far field: fine where $\\sigma$ varies, coarse where it does not.',
          },
        },

        { kind: 'h', text: { es: 'Dónde refinar', en: 'Where to refine' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Gradientes de esfuerzo fuertes.** Acuerdos, entallas, agujeros, cambios de sección, bordes de soldadura. Regla visual: donde los contornos de la corrida gruesa se aprietan.',
              en: '**Steep stress gradients.** Fillets, notches, holes, section changes, weld toes. Visual rule: wherever the contours from the coarse run bunch up.',
            },
            {
              es: '**Zonas de contacto.** La presión de contacto varía bruscamente y el tamaño de la zona de contacto depende de la malla. Si la huella de contacto tiene menos de 5–6 elementos a lo ancho, la presión que lees es ficticia.',
              en: '**Contact zones.** Contact pressure varies abruptly, and the contact patch size itself depends on the mesh. If the contact footprint spans fewer than 5–6 elements, the pressure you read is fiction.',
            },
            {
              es: '**Superficies curvas que deben describirse bien.** Un agujero mallado con ocho elementos en la circunferencia es un octógono: tiene ocho esquinas vivas falsas, cada una con su concentración artificial.',
              en: '**Curved surfaces that must be described properly.** A hole meshed with eight elements around its circumference is an octagon: it has eight false sharp corners, each with its artificial concentration.',
            },
            {
              es: '**Espesores en flexión.** Un sólido en flexión necesita al menos dos elementos cuadráticos (o cuatro lineales) a través del espesor; con uno solo se bloquea.',
              en: '**Thicknesses in bending.** A solid in bending needs at least two quadratic (or four linear) elements through the thickness; with one it locks.',
            },
            {
              es: '**Frentes móviles.** Plastificación, propagación de grieta, frentes térmicos: la malla tiene que ser fina en todo el recorrido, no solo en la posición inicial.',
              en: '**Moving fronts.** Yielding, crack propagation, thermal fronts: the mesh must be fine along the whole path, not just at the initial position.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Dónde no refinar nunca', en: 'Where never to refine' } },
        {
          kind: 'list',
          items: [
            {
              es: '**En una singularidad.** Una esquina entrante viva o una carga puntual no convergen. Refinar ahí es gastar elementos para obtener un número mayor, no un número mejor.',
              en: '**At a singularity.** A sharp re-entrant corner or a point load does not converge. Refining there spends elements to obtain a larger number, not a better one.',
            },
            {
              es: '**Donde el campo es uniforme.** El alma de una viga lejos de los apoyos, el cuerpo de un recipiente lejos de las tapas. Ahí el error ya es despreciable con elementos grandes.',
              en: '**Where the field is uniform.** A beam web away from supports, a vessel body away from the heads. There the error is already negligible with big elements.',
            },
            {
              es: '**Junto a un empotramiento artificial.** El pico de esfuerzo en el borde de una cara empotrada es un artefacto de la condición de frontera, no de la pieza. Refinarlo lo hace más grande y más falso.',
              en: '**Next to an artificial fixed support.** The stress peak at the edge of a fixed face is an artefact of the boundary condition, not of the part. Refining it makes it bigger and more fictitious.',
            },
            {
              es: '**Sobre detalles que vas a ignorar.** Si no vas a reportar el esfuerzo en ese chaflán, no gastes elementos en él. La malla se dimensiona para la respuesta, no para la geometría.',
              en: '**On details you are going to ignore.** If you are not going to report the stress on that chamfer, do not spend elements on it. The mesh is sized for the answer, not for the geometry.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Dimensionar el elemento desde el detalle', en: 'Sizing the element from the feature' } },
        {
          kind: 'math',
          id: 'mesh-elements-per-feature',
          name: { es: 'Tamaño de elemento sobre un detalle curvo', en: 'Element size over a curved feature' },
          tex: 'h \\;\\le\\; \\frac{\\theta_{\\text{arco}}\\, R}{n_{\\min}} \\qquad\\text{con } n_{\\min} \\ge 4 \\ \\text{(cuadráticos)},\\ \\ge 8 \\ \\text{(lineales)}',
          tags: ['meshing', 'refinement', 'sizing'],
          caption: {
            es: 'Se dimensiona por **número de elementos sobre el arco**, no por un tamaño absoluto. Un acuerdo de $R = 3$ mm y 90° necesita elementos de $h \\le 1.2$ mm con elementos cuadráticos.',
            en: 'You size by **number of elements across the arc**, not by an absolute size. A 90°, $R = 3$ mm fillet needs $h \\le 1.2$ mm with quadratic elements.',
          },
          vars: [
            { sym: 'R', desc: { es: 'Radio del detalle (acuerdo, agujero, redondeo)', en: 'Feature radius (fillet, hole, round)' }, unit: '\\mathrm{m}' },
            { sym: '\\theta_{\\text{arco}}', desc: { es: 'Ángulo barrido por el arco, en radianes', en: 'Angle swept by the arc, in radians' }, unit: '\\mathrm{rad}' },
            { sym: 'n_{\\min}', desc: { es: 'Número mínimo de elementos sobre el arco', en: 'Minimum number of elements across the arc' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Situación', en: 'Situation' },
            { es: 'Regla práctica', en: 'Rule of thumb' },
            { es: 'Por qué', en: 'Why' },
          ],
          rows: [
            [
              { es: 'Acuerdo cargado, 90°', en: 'Loaded fillet, 90°' },
              { es: '≥ 4 elementos cuadráticos en el arco', en: '≥ 4 quadratic elements across the arc' },
              { es: 'Menos no puede describir la curvatura del pico', en: 'Fewer cannot describe the curvature of the peak' },
            ],
            [
              { es: 'Agujero circular', en: 'Circular hole' },
              { es: '≥ 16 elementos en la circunferencia; 24–32 si se lee $K_t$', en: '≥ 16 elements around; 24–32 if reading $K_t$' },
              { es: 'Evita el efecto polígono y resuelve el $\\cos 2\\theta$ del campo', en: 'Avoids the polygon effect and resolves the field’s $\\cos 2\\theta$' },
            ],
            [
              { es: 'Flexión de una pared sólida', en: 'Bending of a solid wall' },
              { es: '2 cuadráticos o 4 lineales en el espesor', en: '2 quadratic or 4 linear through thickness' },
              { es: 'Reproduce la variación lineal de $\\sigma$ en el espesor', en: 'Reproduces the linear variation of $\\sigma$ through the thickness' },
            ],
            [
              { es: 'Huella de contacto', en: 'Contact footprint' },
              { es: '≥ 6 elementos a lo ancho de la zona de contacto', en: '≥ 6 elements across the contact zone' },
              { es: 'La presión máxima depende del número de nodos en contacto', en: 'Peak pressure depends on how many nodes are in contact' },
            ],
            [
              { es: 'Rosca, roscado, estriado', en: 'Thread, spline' },
              { es: 'No mallar: sustituir por pretensión o contacto equivalente', en: 'Do not mesh: replace with preload or equivalent contact' },
              { es: 'El costo es absurdo y el resultado local no se usa', en: 'The cost is absurd and the local result is not used anyway' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Transiciones', en: 'Transitions' } },
        {
          kind: 'math',
          id: 'mesh-transition-ratio',
          name: { es: 'Razón de transición de malla', en: 'Mesh transition ratio' },
          tex: '\\rho = \\frac{h_{i+1}}{h_i} \\;\\le\\; 1.5 \\qquad\\Longrightarrow\\qquad n_{\\text{capas}} \\;\\ge\\; \\frac{\\ln\\!\\left(h_{\\text{grueso}}/h_{\\text{fino}}\\right)}{\\ln \\rho}',
          tags: ['meshing', 'refinement'],
          caption: {
            es: 'Para pasar de 0.5 mm a 8 mm con $\\rho = 1.5$ hacen falta $\\ln(16)/\\ln(1.5) \\approx 7$ capas de transición. Si el mallador te las hace en dos, tienes elementos muy distorsionados en medio.',
            en: 'Going from 0.5 mm to 8 mm with $\\rho = 1.5$ needs $\\ln(16)/\\ln(1.5) \\approx 7$ transition layers. If the mesher does it in two, you have badly distorted elements in between.',
          },
          vars: [
            { sym: '\\rho', desc: { es: 'Razón de crecimiento entre capas consecutivas', en: 'Growth ratio between consecutive layers' }, unit: '-' },
            { sym: 'h_i', desc: { es: 'Tamaño de elemento en la capa $i$', en: 'Element size in layer $i$' }, unit: '\\mathrm{m}' },
            { sym: 'n_{\\text{capas}}', desc: { es: 'Número de capas de transición necesarias', en: 'Number of transition layers needed' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La razón de crecimiento es el parámetro que más gente deja en su valor por defecto y más barato es ajustar. Valores entre 1.2 y 1.5 producen transiciones suaves; por encima de 2 el mallador tiene que meter elementos muy distorsionados para cerrar la diferencia, y esos elementos caen justo en la zona donde el campo todavía está variando.',
            en: 'The growth ratio is the parameter most people leave at its default and the cheapest one to adjust. Values between 1.2 and 1.5 give smooth transitions; above 2 the mesher has to insert badly distorted elements to close the gap, and those elements land exactly where the field is still varying.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El escalón artificial', en: 'The artificial step' },
          text: {
            es: 'Un cambio brusco de tamaño de elemento produce un cambio brusco de rigidez discreta, y eso aparece en los resultados como un **salto de esfuerzo en la frontera de refinamiento** que no tiene nada que ver con la física. Si ves un contorno que sigue exactamente el borde de tu zona refinada, no estás viendo un resultado: estás viendo tu propia malla.',
            en: 'An abrupt change in element size produces an abrupt change in discrete stiffness, and that shows up in the results as a **stress jump at the refinement boundary** that has nothing to do with physics. If you see a contour that follows the edge of your refined region exactly, you are not looking at a result: you are looking at your own mesh.',
          },
        },

        { kind: 'h', text: { es: 'Las herramientas del mallador', en: 'The mesher’s tools' } },
        {
          kind: 'table',
          head: [
            { es: 'Herramienta', en: 'Tool' },
            { es: 'Qué hace', en: 'What it does' },
            { es: 'Cuándo usarla', en: 'When to use it' },
          ],
          rows: [
            [
              { es: 'Tamaño local en cara/arista', en: 'Local face/edge sizing' },
              { es: 'Fija $h$ sobre una entidad geométrica concreta', en: 'Fixes $h$ on a specific geometric entity' },
              { es: 'Lo primero que hay que usar: acuerdos, agujeros, caras de contacto', en: 'The first thing to use: fillets, holes, contact faces' },
            ],
            [
              { es: 'Esfera de influencia', en: 'Sphere of influence' },
              { es: 'Refina todo lo que cae dentro de una esfera', en: 'Refines everything inside a sphere' },
              { es: 'Cuando la zona de interés no coincide con una entidad CAD', en: 'When the zone of interest does not match a CAD entity' },
            ],
            [
              { es: 'Cuerpo de influencia', en: 'Body of influence' },
              { es: 'Usa un sólido auxiliar como mapa de tamaños', en: 'Uses a dummy solid as a sizing map' },
              { es: 'Zonas alargadas: estelas, cordones de soldadura, caminos de grieta', en: 'Elongated zones: wakes, weld beads, crack paths' },
            ],
            [
              { es: 'Capas de inflación', en: 'Inflation layers' },
              { es: 'Prismas finos y alineados junto a una superficie', en: 'Thin, aligned prisms next to a surface' },
              { es: 'Capa límite en CFD; gradientes térmicos superficiales', en: 'CFD boundary layer; surface thermal gradients' },
            ],
            [
              { es: 'Curvatura y proximidad', en: 'Curvature and proximity' },
              { es: 'Refinamiento automático por ángulo y por espesor entre caras', en: 'Automatic refinement by angle and by gap between faces' },
              { es: 'Siempre activo, pero revisa el tamaño mínimo que impone', en: 'Always on, but check the minimum size it imposes' },
            ],
            [
              { es: 'Refinamiento adaptativo', en: 'Adaptive refinement' },
              { es: 'Remalla solo donde un estimador de error lo pide', en: 'Re-meshes only where an error estimator asks' },
              { es: 'Útil, pero persigue singularidades si no lo acotas', en: 'Useful, but it chases singularities unless you bound it' },
            ],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El refinamiento adaptativo merece una advertencia propia. El estimador de error habitual (Zienkiewicz–Zhu) compara el campo de esfuerzos elemento a elemento con un campo suavizado; donde discrepan, refina. Es un estimador excelente **y completamente ciego al sentido físico**: en una esquina viva, la discrepancia nunca baja, así que el algoritmo seguirá metiendo elementos en ese vértice hasta agotar el límite de iteraciones.',
            en: 'Adaptive refinement deserves its own warning. The usual error estimator (Zienkiewicz–Zhu) compares the element-by-element stress field with a smoothed field; where they disagree, it refines. It is an excellent estimator **and completely blind to physical sense**: at a sharp corner the disagreement never falls, so the algorithm will keep stuffing elements into that vertex until it runs out of iterations.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Corre grueso y mira los contornos', en: 'Run coarse and look at the contours' },
              text: {
                es: 'Una malla global burda, uniforme, resuelta en segundos. Su mapa de esfuerzos es suficientemente bueno para decirte *dónde* está el gradiente, aunque el valor sea malo.',
                en: 'One crude, uniform global mesh, solved in seconds. Its stress map is good enough to tell you *where* the gradient is, even if the value is bad.',
              },
            },
            {
              title: { es: 'Marca dos o tres zonas, no diez', en: 'Mark two or three zones, not ten' },
              text: {
                es: 'Cada zona refinada tiene su propia transición y su propio costo. Si marcas diez, has hecho un refinamiento global por la puerta de atrás.',
                en: 'Each refined zone brings its own transition and its own cost. Mark ten and you have done global refinement through the back door.',
              },
            },
            {
              title: { es: 'Dimensiona por detalle, no por «fino»', en: 'Size by feature, not by “fine”' },
              text: {
                es: 'Usa el radio del acuerdo y el número mínimo de elementos sobre el arco. «Fino» no es una especificación; «0.8 mm sobre el acuerdo de R4» sí.',
                en: 'Use the fillet radius and the minimum element count across the arc. “Fine” is not a specification; “0.8 mm on the R4 fillet” is.',
              },
              tex: 'h = \\frac{\\theta R}{n_{\\min}}',
            },
            {
              title: { es: 'Pon la razón de crecimiento en 1.2–1.5', en: 'Set the growth ratio to 1.2–1.5' },
              text: {
                es: 'Y comprueba visualmente que la transición ocupa varias capas. Es el paso que distingue una malla profesional de una malla con un parche.',
                en: 'And check visually that the transition spans several layers. This is the step that distinguishes a professional mesh from a patched one.',
              },
            },
            {
              title: { es: 'Convergencia sobre la zona refinada', en: 'Converge on the refined zone' },
              text: {
                es: 'Repite el estudio de convergencia refinando **solo** esa zona, por un factor constante. No es un estudio de orden formal, pero sí demuestra que tu respuesta ya no depende del tamaño local.',
                en: 'Repeat the convergence study refining **only** that zone, by a constant factor. It is not a formal order study, but it does show your answer no longer depends on the local size.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un modelo bien mallado se reconoce de un vistazo: tiene **una o dos islas de elementos pequeños, rodeadas de anillos que crecen suavemente, sobre un fondo de elementos grandes**. Una malla uniformemente fina no es una malla cuidada: es una malla sin criterio y con factura.',
            en: 'A well-meshed model is recognisable at a glance: **one or two islands of small elements, surrounded by smoothly growing rings, on a background of big elements**. A uniformly fine mesh is not a careful mesh: it is a mesh with no judgement and a bill attached.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'geometry-defeaturing',
      minutes: 16,
      title: { es: 'Simplificación e idealización de la geometría', en: 'Geometry defeaturing and idealisation' },
      summary: {
        es: 'Qué detalles del CAD se eliminan antes de mallar, cuáles no se tocan jamás, y por qué el principio de Saint-Venant es tu mejor argumento.',
        en: 'Which CAD details to delete before meshing, which never to touch, and why Saint-Venant’s principle is your best argument.',
      },
      objectives: [
        { es: 'Decidir qué detalle geométrico afecta al resultado y cuál solo al conteo de elementos.', en: 'Decide which geometric detail affects the result and which only affects element count.' },
        { es: 'Cuantificar el costo de malla que impone un detalle pequeño.', en: 'Quantify the mesh cost a small feature imposes.' },
        { es: 'Aplicar el principio de Saint-Venant para justificar una simplificación.', en: 'Apply Saint-Venant’s principle to justify a simplification.' },
        { es: 'Usar simetría e idealización dimensional sin romper el modelo.', en: 'Use symmetry and dimensional idealisation without breaking the model.' },
      ],
      keyTerms: ['defeaturing', 'saint-venant-principle', 'mesh-transition-ratio'],
      exercises: ['ex-mesh-defeaturing-decision'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un modelo CAD de fabricación contiene toda la información necesaria para **hacer** la pieza. Un modelo de análisis contiene la información necesaria para **predecir su comportamiento**. No son el mismo modelo, y tratar de usar el primero como si fuera el segundo es la causa más frecuente de mallas de diez millones de elementos que no responden a ninguna pregunta.',
            en: 'A manufacturing CAD model contains everything needed to **make** the part. An analysis model contains what is needed to **predict its behaviour**. They are not the same model, and trying to use the first as if it were the second is the most common cause of ten-million-element meshes that answer no question at all.',
          },
        },
        {
          kind: 'figure',
          diagram: 'defeaturing',
          caption: {
            es: 'La misma pieza, dos modelos. Lo único que se conserva religiosamente es el acuerdo de la raíz cargada, que es donde va a salir el esfuerzo que se reporta.',
            en: 'The same part, two models. The one thing kept religiously is the fillet at the loaded root, which is where the reported stress will appear.',
          },
        },

        { kind: 'h', text: { es: 'Lo que cuesta un detalle pequeño', en: 'What a small feature costs' } },
        {
          kind: 'p',
          text: {
            es: 'Para que un detalle de tamaño $d$ quede representado hacen falta elementos de tamaño del orden de $d/n$, con $n$ entre 3 y 6. Si el detalle está en una pieza de tamaño $L$, el mallador tiene que recorrer todo el camino desde $d/n$ hasta el tamaño global con una razón de crecimiento $\\rho$, y eso tiene un precio geométrico:',
            en: 'Representing a feature of size $d$ requires elements of size about $d/n$, with $n$ between 3 and 6. If the feature sits in a part of size $L$, the mesher must travel all the way from $d/n$ up to the global size at a growth ratio $\\rho$, and that has a geometric price:',
          },
        },
        {
          kind: 'math',
          id: 'mesh-feature-cost',
          name: { es: 'Costo de malla de un detalle', en: 'Mesh cost of a feature' },
          tex: '\\Delta N_e \\;\\sim\\; \\left(\\frac{n}{d}\\right)^{3} \\sum_{i=0}^{m} \\left(\\rho^{\\,i} d/n\\right)^{3} \\cdot V_i \\qquad\\text{con}\\qquad m = \\frac{\\ln\\!\\left(h_{\\text{global}}\\, n / d\\right)}{\\ln \\rho}',
          tags: ['meshing', 'defeaturing', 'cost'],
          caption: {
            es: 'La lectura práctica es más simple que la fórmula: **el costo de un detalle no es el detalle, es la transición**. Un chaflán de 0.5 mm en una pieza de 200 mm obliga a siete u ocho capas de crecimiento a su alrededor.',
            en: 'The practical reading is simpler than the formula: **the cost of a feature is not the feature, it is the transition**. A 0.5 mm chamfer on a 200 mm part forces seven or eight growth layers around it.',
          },
          vars: [
            { sym: 'd', desc: { es: 'Tamaño característico del detalle', en: 'Characteristic size of the feature' }, unit: '\\mathrm{m}' },
            { sym: 'n', desc: { es: 'Elementos exigidos sobre el detalle', en: 'Elements required across the feature' }, unit: '-' },
            { sym: 'm', desc: { es: 'Capas de transición hasta el tamaño global', en: 'Transition layers up to the global size' }, unit: '-' },
            { sym: 'V_i', desc: { es: 'Volumen de la capa $i$ alrededor del detalle', en: 'Volume of layer $i$ around the feature' }, unit: '\\mathrm{m^3}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Con números: una pieza con tamaño global de 6 mm y veinte agujeros roscados M4 pasa de unos 40 000 elementos a más de 400 000, sin que ninguno de esos agujeros esté en el camino de carga. Diez veces el costo, cero información nueva.',
            en: 'With numbers: a part with a 6 mm global size and twenty M4 threaded holes goes from about 40,000 elements to over 400,000, with none of those holes on the load path. Ten times the cost, zero new information.',
          },
        },

        { kind: 'h', text: { es: 'Qué se quita y qué se queda', en: 'What goes and what stays' } },
        {
          kind: 'table',
          head: [
            { es: 'Detalle', en: 'Feature' },
            { es: 'Decisión', en: 'Decision' },
            { es: 'Razón', en: 'Reason' },
          ],
          rows: [
            [
              { es: 'Acuerdo en una raíz cargada o entalla', en: 'Fillet at a loaded root or notch' },
              { es: '**Conservar siempre**', en: '**Always keep**' },
              { es: 'Sin él, ahí nace una singularidad y el esfuerzo deja de tener significado', en: 'Without it a singularity is born there and the stress stops meaning anything' },
            ],
            [
              { es: 'Agujero en el camino de carga', en: 'Hole on the load path' },
              { es: 'Conservar', en: 'Keep' },
              { es: 'Concentra esfuerzo ($K_t \\approx 3$) y reduce sección resistente', en: 'It concentrates stress ($K_t \\approx 3$) and removes load-bearing section' },
            ],
            [
              { es: 'Agujero roscado fuera del camino de carga', en: 'Threaded hole off the load path' },
              { es: 'Quitar, o sustituir por una restricción equivalente', en: 'Delete, or replace with an equivalent restraint' },
              { es: 'La rosca nunca se malla; el agujero liso solo si está cargado', en: 'Threads are never meshed; the plain hole only if it is loaded' },
            ],
            [
              { es: 'Chaflán pequeño en cara libre', en: 'Small chamfer on a free face' },
              { es: 'Quitar', en: 'Delete' },
              { es: 'No afecta a la rigidez ni al esfuerzo; sí a diez mil elementos', en: 'It affects neither stiffness nor stress; it does affect ten thousand elements' },
            ],
            [
              { es: 'Grabados, logos, marcas de molde', en: 'Engravings, logos, mould marks' },
              { es: 'Quitar', en: 'Delete' },
              { es: 'Son superficie, no estructura', en: 'They are surface, not structure' },
            ],
            [
              { es: 'Tornillo, tuerca y arandela modelados', en: 'Modelled bolt, nut and washer' },
              { es: 'Sustituir por pretensión o conector de viga', en: 'Replace with preload or a beam connector' },
              { es: 'Modelar la rosca cuesta un orden de magnitud y rara vez cambia la decisión', en: 'Modelling the thread costs an order of magnitude and rarely changes the decision' },
            ],
            [
              { es: 'Nervio o refuerzo estructural', en: 'Rib or structural stiffener' },
              { es: 'Conservar', en: 'Keep' },
              { es: 'Cambia la rigidez global y, por tanto, el camino de carga completo', en: 'It changes global stiffness and therefore the entire load path' },
            ],
            [
              { es: 'Caras diminutas y aristas duplicadas del CAD', en: 'Sliver faces and duplicate CAD edges' },
              { es: 'Reparar siempre', en: 'Always repair' },
              { es: 'Son la causa número uno de jacobianos negativos', en: 'They are cause number one of negative Jacobians' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El acuerdo que nunca se borra', en: 'The fillet you never delete' },
          text: {
            es: 'Si borras el acuerdo de una esquina entrante cargada, no estás simplificando: estás **creando una singularidad matemática**. El esfuerzo en esa esquina crecerá sin límite al refinar y tu estudio de convergencia no convergerá nunca. Lo vemos con detalle en [Singularidades de esfuerzo](/learn/statics/stress-singularities).',
            en: 'If you delete the fillet at a loaded re-entrant corner, you are not simplifying: you are **creating a mathematical singularity**. Stress at that corner will grow without bound as you refine and your convergence study will never converge. We cover it in detail in [Stress singularities](/learn/statics/stress-singularities).',
          },
        },

        { kind: 'h', text: { es: 'El argumento de Saint-Venant', en: 'The Saint-Venant argument' } },
        {
          kind: 'p',
          text: {
            es: 'Casi toda simplificación legítima se apoya en el mismo principio, enunciado por Saint-Venant en 1855: **dos sistemas de carga estáticamente equivalentes producen campos de esfuerzo prácticamente idénticos a distancia suficiente de la zona de aplicación.** Lo mismo vale para los detalles geométricos.',
            en: 'Nearly every legitimate simplification rests on the same principle, stated by Saint-Venant in 1855: **two statically equivalent load systems produce practically identical stress fields far enough from the region of application.** The same holds for geometric details.',
          },
        },
        {
          kind: 'math',
          id: 'mesh-saint-venant',
          name: { es: 'Longitud de decaimiento de Saint-Venant', en: 'Saint-Venant decay length' },
          tex: '\\frac{\\sigma_{\\text{perturbación}}(x)}{\\sigma_{\\text{nominal}}} \\;\\sim\\; e^{-\\pi x / \\ell} \\qquad\\Longrightarrow\\qquad x \\gtrsim \\ell \\ \\Rightarrow\\ \\text{perturbación} < 5\\ \\%',
          tags: ['meshing', 'defeaturing', 'elasticity'],
          caption: {
            es: 'La perturbación introducida por un detalle o por el modo concreto de aplicar una carga decae exponencialmente en una distancia del orden de la **dimensión característica** de la sección, $\\ell$.',
            en: 'The perturbation introduced by a feature, or by the specific way a load is applied, decays exponentially over a distance of the order of the section’s **characteristic dimension**, $\\ell$.',
          },
          vars: [
            { sym: 'x', desc: { es: 'Distancia a la perturbación', en: 'Distance from the perturbation' }, unit: '\\mathrm{m}' },
            { sym: '\\ell', desc: { es: 'Dimensión característica de la sección (canto, diámetro, ancho)', en: 'Characteristic section dimension (depth, diameter, width)' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Dos consecuencias que usarás constantemente. Primera: **puedes aplicar una carga de la forma que te resulte cómoda** —remota, repartida, sobre una cara— siempre que la zona donde vas a leer el esfuerzo esté a más de una dimensión característica del punto de aplicación. Segunda: **puedes borrar cualquier detalle que esté a más de una dimensión característica de la zona de interés**, porque su perturbación ya se ha extinguido allí.',
            en: 'Two consequences you will use constantly. First: **you may apply a load in whatever way is convenient** — remote, distributed, on a face — provided the region where you will read stress is more than one characteristic dimension from the point of application. Second: **you may delete any feature that is more than one characteristic dimension from the zone of interest**, because its perturbation has already died out there.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Saint-Venant funciona en una sola dirección: justifica ignorar el detalle **lejos**, nunca **cerca**. Y falla en estructuras de pared delgada, donde la perturbación de torsión o de alabeo puede propagarse a lo largo de muchas veces el canto. En una viga de cajón o un perfil abierto, no apliques el argumento sin comprobarlo.',
            en: 'Saint-Venant works in one direction only: it justifies ignoring the detail **far away**, never **nearby**. And it fails in thin-walled structures, where torsional or warping perturbations can travel many times the section depth. In a box beam or an open section, do not apply the argument without checking.',
          },
        },

        { kind: 'h', text: { es: 'Idealización: bajar de dimensión', en: 'Idealisation: dropping a dimension' } },
        {
          kind: 'table',
          head: [
            { es: 'Idealización', en: 'Idealisation' },
            { es: 'Criterio de aplicabilidad', en: 'Applicability criterion' },
            { es: 'Ahorro típico en GDL', en: 'Typical DOF saving' },
          ],
          rows: [
            [
              { es: 'Sólido → cáscara', en: 'Solid → shell' },
              { es: 'Espesor < 1/10 de la dimensión menor en el plano', en: 'Thickness < 1/10 of the smaller in-plane dimension' },
              { es: '10× a 50×, **con mejor** precisión en flexión', en: '10× to 50×, **with better** bending accuracy' },
            ],
            [
              { es: 'Sólido → viga', en: 'Solid → beam' },
              { es: 'Longitud > 10 × canto, sección constante o prismática', en: 'Length > 10 × depth, constant or prismatic section' },
              { es: '100× a 1000×', en: '100× to 1000×' },
            ],
            [
              { es: '3D → axisimétrico', en: '3-D → axisymmetric' },
              { es: 'Geometría, material, cargas y apoyos de revolución', en: 'Geometry, material, loads and supports all of revolution' },
              { es: '50× a 500×', en: '50× to 500×' },
            ],
            [
              { es: '3D → tensión/deformación plana', en: '3-D → plane stress/strain' },
              { es: 'Muy delgado (tensión plana) o muy largo (deformación plana)', en: 'Very thin (plane stress) or very long (plane strain)' },
              { es: '50× a 500×', en: '50× to 500×' },
            ],
            [
              { es: 'Simetría de 1/2, 1/4 o 1/8', en: '1/2, 1/4 or 1/8 symmetry' },
              { es: 'Simetría en **las cuatro** cosas: geometría, material, cargas, apoyos', en: 'Symmetry in **all four**: geometry, material, loads, supports' },
              { es: '2× a 8×', en: '2× to 8×' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La trampa de la simetría', en: 'The symmetry trap' },
          text: {
            es: 'La simetría es barata y correcta en estático… y peligrosa en modal y en pandeo. Un modelo de medio cuerpo con condiciones de simetría **solo puede encontrar modos simétricos**: los modos antisimétricos, que a menudo son los de menor frecuencia o la primera carga crítica de pandeo, desaparecen del resultado sin ningún aviso. Para análisis modal y de pandeo, modela el cuerpo completo.',
            en: 'Symmetry is cheap and correct in statics… and dangerous in modal and buckling analysis. A half model with symmetry conditions **can only find symmetric modes**: antisymmetric modes, which are often the lowest-frequency ones or the first critical buckling load, vanish from the result with no warning whatsoever. For modal and buckling analysis, model the whole body.',
          },
        },

        { kind: 'h', text: { es: 'Lista de comprobación antes de mallar', en: 'Pre-mesh checklist' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Escribe la pregunta', en: 'Write down the question' },
              text: {
                es: '«¿Cuál es el esfuerzo máximo en el acuerdo A bajo la carga B?» Todo lo que no sirva para responder esa frase es candidato a desaparecer. Sin la pregunta escrita, no hay criterio de simplificación.',
                en: '“What is the peak stress at fillet A under load B?” Anything that does not help answer that sentence is a candidate for deletion. Without the written question there is no simplification criterion.',
              },
            },
            {
              title: { es: 'Marca la zona de interés', en: 'Mark the zone of interest' },
              text: {
                es: 'Y traza mentalmente una esfera de radio igual a una dimensión característica a su alrededor. Dentro, no se toca nada. Fuera, simplificas con el argumento de Saint-Venant.',
                en: 'And mentally draw a sphere of radius one characteristic dimension around it. Inside, nothing gets touched. Outside, you simplify with the Saint-Venant argument.',
              },
            },
            {
              title: { es: 'Barre los detalles pequeños', en: 'Sweep the small features' },
              text: {
                es: 'Casi todos los CAD tienen un comando que lista las caras y aristas por debajo de un tamaño. Úsalo con un umbral del orden de $h_{\\text{global}}/3$ y elimina lo que caiga fuera de la zona de interés.',
                en: 'Almost every CAD system has a command listing faces and edges below a size. Use it with a threshold of about $h_{\\text{global}}/3$ and delete whatever falls outside the zone of interest.',
              },
            },
            {
              title: { es: 'Repara la geometría', en: 'Repair the geometry' },
              text: {
                es: 'Caras diminutas, aristas cortas, superficies con huecos. No es cosmético: es lo que evita jacobianos negativos y mallas que no cierran.',
                en: 'Sliver faces, short edges, surfaces with gaps. This is not cosmetic: it is what prevents negative Jacobians and meshes that refuse to close.',
              },
            },
            {
              title: { es: 'Verifica la masa y la rigidez', en: 'Verify mass and stiffness' },
              text: {
                es: 'Compara masa y volumen del modelo simplificado contra el original. Una diferencia por debajo del 1–2 % es señal de que no has tocado nada estructural. Si la diferencia es mayor, has borrado algo que sí sostenía carga.',
                en: 'Compare mass and volume of the simplified model against the original. A difference below 1–2 % is a sign you have not touched anything structural. A larger difference means you deleted something that was carrying load.',
              },
            },
            {
              title: { es: 'Documenta lo que quitaste', en: 'Document what you removed' },
              text: {
                es: 'Una línea por simplificación en el informe, con su justificación. Es lo que convierte «lo quité porque no mallaba» en «lo quité porque está a 3 veces el canto de la zona de interés».',
                en: 'One line per simplification in the report, with its justification. That is what turns “I removed it because it would not mesh” into “I removed it because it is three section depths from the zone of interest”.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'La simplificación no es una concesión por falta de computadora. Es una **decisión de modelado** tan técnica como elegir el material: estás declarando qué física importa para la pregunta que haces. Un modelo que lo incluye todo no es más riguroso; es simplemente un modelo donde nadie ha decidido nada.',
            en: 'Simplification is not a concession to a slow computer. It is a **modelling decision** as technical as choosing the material: you are declaring which physics matters for the question you are asking. A model that includes everything is not more rigorous; it is simply a model where nobody has decided anything.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Con la geometría idealizada y la malla bajo control, el siguiente paso es poner las cargas y los apoyos, y leer los resultados sin engañarse: [Análisis estático estructural](/learn/statics/linear-static-analysis).',
            en: 'With the geometry idealised and the mesh under control, the next step is applying loads and supports, and reading the results without fooling yourself: [Static structural analysis](/learn/statics/linear-static-analysis).',
          },
        },
      ],
    },
  ],
}
