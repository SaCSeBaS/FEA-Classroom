import type { Module, VideoRef } from '../types'

/**
 * Course module 7 - Model idealization.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'rrBWvE_QnMA',
  title: 'Solidworks simulation | Linear static analysis of a shell model',
  channel: 'CAD & FEA Tutorials',
  lang: 'en',
  summary: {
    es: 'Video en inglés: activa los subtítulos si lo necesitas. Fíjate en **por qué** la pieza se modela como lámina en lugar de sólido, qué se gana (tamaño del modelo, precisión en flexión) y qué información hay que añadir (espesor, superficie media).',
    en: 'Notice **why** the part is modelled as a shell rather than a solid, what is gained (model size, bending accuracy), and what information has to be added (thickness, mid-surface).',
  },
}

export const idealization: Module = {
  id: 'idealization',
  track: 'course',
  number: 7,
  title: { es: 'Idealización de modelos', en: 'Model idealization' },
  summary: {
    es: 'Barras, vigas, láminas y sólidos; tensión plana y deformación plana; simetría y simplificación de la geometría. Cómo elegir el modelo más simple que todavía responde la pregunta, y saber dónde deja de valer.',
    en: 'Bars, beams, shells and solids; plane stress and plane strain; symmetry and geometry simplification. How to choose the simplest model that still answers the question, and know where it stops being valid.',
  },
  icon: 'layers',
  competencies: ['C2', 'C5'],
  criterion: {
    es: '**Justificas el tipo de elemento** que eliges (viga, lámina o sólido) y explicas sus límites.',
    en: 'You can **justify the element type** you choose (beam, shell or solid) and explain its limits.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Por qué todo modelo es una idealización, qué decisiones vas a aprender a justificar y cómo se evalúa este módulo.',
        en: 'Why every model is an idealization, which decisions you will learn to justify, and how this module is assessed.',
      },
      minutes: 12,
      hook: {
        es: 'Un bastidor de tubos soldados para una máquina: ¿lo mallas con un millón de tetraedros o con cuarenta elementos viga? Las dos respuestas pueden ser correctas, según **qué pregunta** quieras responder.',
        en: 'A welded tube frame for a machine: do you mesh it with a million tetrahedra or with forty beam elements? Both answers can be right, depending on **which question** you want to answer.',
      },
      objectives: [
        { es: 'Explicar por qué todo modelo de elementos finitos es una idealización de la pieza real.', en: 'Explain why every finite element model is an idealization of the real part.' },
        { es: 'Identificar las cuatro decisiones de idealización de este módulo: tipo de elemento, modelo 2D, simetría y simplificación.', en: 'Identify the four idealization decisions in this module: element type, 2D model, symmetry and simplification.' },
        { es: 'Conocer el criterio de logro y cómo se evidencia.', en: 'Know the achievement criterion and how it is evidenced.' },
      ],
      prerequisites: [
        {
          es: 'Haber hecho tu [primera simulación](/learn/first-simulation/overview): estudio estático, material, sujeción, carga, malla y resultados.',
          en: 'Having done your [first simulation](/learn/first-simulation/overview): static study, material, fixture, load, mesh and results.',
        },
      ],
      keyTerms: ['idealization', 'modelling-error', 'beam-element', 'shell-element'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Hasta ahora has modelado la pieza tal como la dibujaste en CAD: un sólido, mallado con tetraedros. Funciona, pero no siempre es la mejor opción. Un perfil de 6 m de largo con paredes de 3 mm, una plancha de 2 mm o una tubería enterrada de kilómetros se pueden modelar **mucho más barato y, a veces, con más precisión** si cambias de idealización.',
            en: 'So far you have modelled the part exactly as you drew it in CAD: a solid, meshed with tetrahedra. It works, but it is not always the best choice. A 6 m long section with 3 mm walls, a 2 mm sheet or a kilometre-long buried pipe can be modelled **far more cheaply, and sometimes more accurately**, if you change the idealization.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Idealizar no es hacer trampa', en: 'Idealizing is not cheating' },
          text: {
            es: 'Todo modelo es una idealización: incluso el sólido 3D supone material homogéneo, apoyos perfectos y geometría nominal. La pregunta no es *si* idealizas, sino **si sabes qué supusiste y dónde deja de valer**. Ese es el criterio de este módulo.',
            en: 'Every model is an idealization: even the 3D solid assumes homogeneous material, perfect supports and nominal geometry. The question is not *whether* you idealize but **whether you know what you assumed and where it stops being valid**. That is this module’s criterion.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'p',
          text: {
            es: 'El video está en inglés; si YouTube muestra subtítulos para él, puedes activarlos y pedir la traducción automática al español. Mientras lo ves, anota tres cosas: qué geometría se usa para el modelo de lámina, de dónde sale el espesor y cómo se sujetan los bordes. Las respuestas que necesitas para este módulo están en el texto; el video es un apoyo.',
            en: 'The video is in English; if YouTube shows captions for it, you can turn them on. While you watch, note three things: which geometry is used for the shell model, where the thickness comes from, and how the edges are held. Everything you need for this module is in the text; the video is a support.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Justificas el tipo de elemento** que eliges (viga, lámina o sólido) y explicas sus límites.',
            en: 'You can **justify the element type** you choose (beam, shell or solid) and explain its limits.',
          },
        },
        { kind: 'h', text: { es: 'Un caso de la industria peruana', en: 'A case from Peruvian industry' } },
        {
          kind: 'p',
          text: {
            es: 'Un taller metalmecánico de Arequipa fabrica bastidores de tubo cuadrado para fajas transportadoras. La pregunta del cliente: **¿qué perfil reduce el desplazamiento y la masa?** Para comparar diez perfiles, un modelo de vigas se resuelve en segundos y da desplazamientos y reacciones fiables. Para saber si una soldadura concreta resiste, en cambio, hace falta un modelo sólido (o de láminas) **solo de esa unión**. Dos preguntas, dos idealizaciones. (Caso docente ilustrativo; no es un diseño certificado.)',
            en: 'A metalworking shop in Arequipa builds square-tube frames for belt conveyors. The client’s question: **which section reduces displacement and mass?** To compare ten sections, a beam model solves in seconds and gives reliable displacements and reactions. To know whether one particular weld holds, however, you need a solid (or shell) model **of that joint only**. Two questions, two idealizations. (Illustrative teaching case; not a certified design.)',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '[Barra, viga, lámina o sólido](/learn/idealization/element-choice): qué supone cada uno y cuándo usarlo.',
              en: '[Bar, beam, shell or solid](/learn/idealization/element-choice): what each assumes and when to use it.',
            },
            {
              es: '[Paredes delgadas: modelos de lámina](/learn/idealization/thin-walls-shells): superficie media, espesor y comparación lámina–viga.',
              en: '[Thin walls: shell models](/learn/idealization/thin-walls-shells): mid-surface, thickness and a shell–beam comparison.',
            },
            {
              es: '[Tensión plana y deformación plana](/learn/idealization/plane-models): cuándo un problema 3D se puede tratar en 2D.',
              en: '[Plane stress and plane strain](/learn/idealization/plane-models): when a 3D problem can be treated in 2D.',
            },
            {
              es: '[Simetría y simplificación](/learn/idealization/symmetry-simplification): cortar el modelo y quitar detalles sin cambiar la respuesta.',
              en: '[Symmetry and simplification](/learn/idealization/symmetry-simplification): cutting the model and removing detail without changing the answer.',
            },
          ],
        },
      ],
      recap: [
        { es: 'Todo modelo es una idealización; lo que se evalúa es que la justifiques.', en: 'Every model is an idealization; what is assessed is that you justify it.' },
        { es: 'La idealización depende de la pregunta: rigidez global y reacciones no piden lo mismo que la tensión en una soldadura.', en: 'The idealization depends on the question: global stiffness and reactions do not need the same as the stress at a weld.' },
        { es: 'El video está en inglés; todo el contenido necesario está en el texto.', en: 'The video is in English; everything you need is in the text.' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'element-choice',
      title: { es: 'Barra, viga, lámina o sólido', en: 'Bar, beam, shell or solid' },
      summary: {
        es: 'Qué supone cada familia de elementos, qué puede y qué no puede transmitir, y reglas prácticas (con sus límites) para elegir. Ejemplo: viga de Euler–Bernoulli frente a Timoshenko.',
        en: 'What each element family assumes, what it can and cannot carry, and rules of thumb (with their limits) for choosing. Example: Euler–Bernoulli versus Timoshenko beam.',
      },
      minutes: 30,
      hook: {
        es: 'Modelas una ménsula con elementos barra, aplicas una carga vertical en la punta y el programa dice que la matriz es singular. ¿Falló el programa o falló la idealización?',
        en: 'You model a bracket with bar elements, apply a vertical load at the tip, and the program says the matrix is singular. Did the program fail, or did the idealization?',
      },
      objectives: [
        { es: 'Identificas qué esfuerzos internos transmite una barra, una viga, una lámina y un sólido.', en: 'You identify which internal forces a bar, a beam, a shell and a solid can carry.' },
        { es: 'Justificas la elección del tipo de elemento con la pregunta de ingeniería y la geometría.', en: 'You justify the element type from the engineering question and the geometry.' },
        { es: 'Calculas la contribución del cortante a la flecha de una viga y decides si la teoría de Euler–Bernoulli basta.', en: 'You calculate the shear contribution to a beam’s deflection and decide whether Euler–Bernoulli theory is enough.' },
        { es: 'Explicas qué resultados no puede dar cada idealización.', en: 'You explain which results each idealization cannot give.' },
      ],
      prerequisites: [
        {
          es: 'La viga en voladizo del curso: $\\delta = FL^3/3EI$ y $\\sigma = Mc/I$ (lo viste en el [Módulo 2](/learn/review/overview)).',
          en: 'The course cantilever: $\\delta = FL^3/3EI$ and $\\sigma = Mc/I$ (you saw it in [Module 2](/learn/review/overview)).',
        },
        {
          es: 'La rigidez axial $k = EA/L$ de la [barra 1D](/learn/bar-1d/overview).',
          en: 'The axial stiffness $k = EA/L$ of the [1D bar](/learn/bar-1d/overview).',
        },
      ],
      keyTerms: ['idealization', 'truss-element', 'beam-element', 'shell-element', 'tetrahedral-element', 'timoshenko-beam', 'euler-bernoulli-beam'],
      exercises: ['c7-shear-slenderness', 'c7-choose-idealization'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Cada familia de elementos nace de una **hipótesis cinemática**: una suposición sobre cómo se puede deformar el material. Cuanto más fuerte es la hipótesis, menos incógnitas hay y más barato es el modelo, pero también hay más cosas que el modelo simplemente **no puede ver**.',
            en: 'Each element family is born from a **kinematic assumption**: an assumption about how the material is allowed to deform. The stronger the assumption, the fewer unknowns and the cheaper the model, but also the more things the model simply **cannot see**.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c7-idealization-ladder',
          caption: {
            es: 'La misma pieza, cuatro idealizaciones. De izquierda a derecha aumenta lo que el modelo puede representar, y también su costo.',
            en: 'The same part, four idealizations. From left to right, what the model can represent grows, and so does its cost.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Hipótesis', en: 'Assumption' },
            { es: 'Transmite', en: 'Carries' },
            { es: 'No puede darte', en: 'Cannot give you' },
          ],
          rows: [
            [
              { es: '**Barra** (armadura)', en: '**Bar** (truss)' },
              { es: 'Unida por articulaciones; solo se estira o acorta', en: 'Pin-jointed; it only stretches or shortens' },
              { es: 'Fuerza axial $N$', en: 'Axial force $N$' },
              { es: 'Flexión, cortante, momentos en nudos rígidos', en: 'Bending, shear, moments at rigid joints' },
            ],
            [
              { es: '**Viga**', en: '**Beam**' },
              { es: 'Las secciones planas siguen planas; la sección no se deforma en su plano', en: 'Plane sections stay plane; the cross-section does not deform in its own plane' },
              { es: '$N$, cortantes, momentos flectores y torsor', en: '$N$, shear forces, bending and twisting moments' },
              { es: 'Concentraciones en agujeros, soldaduras, pandeo local de paredes', en: 'Concentrations at holes and welds, local wall buckling' },
            ],
            [
              { es: '**Lámina** (*shell*)', en: '**Shell**' },
              { es: 'Pared delgada: las normales a la superficie media siguen rectas', en: 'Thin wall: normals to the mid-surface stay straight' },
              { es: 'Fuerzas de membrana y momentos de flexión de placa', en: 'Membrane forces and plate bending moments' },
              { es: 'Tensión en el espesor, detalle de uniones gruesas', en: 'Through-thickness stress, detail of thick joints' },
            ],
            [
              { es: '**Sólido**', en: '**Solid**' },
              { es: 'Ninguna cinemática especial; solo continuidad', en: 'No special kinematics; only continuity' },
              { es: 'Estado tensional 3D completo', en: 'The full 3D stress state' },
              { es: 'Nada «por diseño», pero cuesta muchos más GDL y hay que mallar bien el espesor', en: 'Nothing “by design”, but it costs many more DOF and the thickness must be meshed properly' },
            ],
          ],
          caption: {
            es: 'Informe, p. 7: «Barra solo axial; viga incorpora flexión; lámina para pared delgada; sólido para estado 3D. Justificar idealización».',
            en: 'Report, p. 7: “Bar axial only; beam adds bending; shell for thin walls; solid for a 3D state. Justify the idealization.”',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Ahora puedes responder la pregunta del inicio. Una barra solo tiene rigidez a lo largo de su eje. Si cargas transversalmente una ménsula hecha de barras **alineadas**, nada se opone a esa carga: hay un movimiento de mecanismo y la matriz de rigidez es singular. El programa no falló; la idealización no puede transmitir flexión.',
            en: 'Now you can answer the opening question. A bar is only stiff along its own axis. Load a bracket made of **aligned** bars transversely and nothing resists that load: there is a mechanism and the stiffness matrix is singular. The program did not fail; the idealization cannot carry bending.',
          },
        },
        { kind: 'h', text: { es: 'Reglas prácticas, con sus límites', en: 'Rules of thumb, with their limits' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Viga** si la pieza es esbelta: longitud entre apoyos al menos unas 10 veces el canto ($L/h \\gtrsim 10$). Por debajo, la deformación por cortante deja de ser despreciable (lo calculamos abajo) y conviene una viga de Timoshenko o un sólido. *Límite:* una viga no ve agujeros, entallas ni el pandeo local de una pared delgada.',
              en: '**Beam** if the part is slender: span at least about 10 times the depth ($L/h \\gtrsim 10$). Below that, shear deformation stops being negligible (we compute it below) and a Timoshenko beam or a solid is better. *Limit:* a beam does not see holes, notches or local buckling of a thin wall.',
            },
            {
              es: '**Lámina** si una dimensión es mucho menor que las otras dos: espesor menor que una décima de la menor dimensión en planta ($t/L \\lesssim 1/10$). *Límite:* cerca de bordes, uniones en T y apoyos concentrados la hipótesis de pared delgada falla localmente.',
              en: '**Shell** if one dimension is much smaller than the other two: thickness under a tenth of the smallest in-plane dimension ($t/L \\lesssim 1/10$). *Limit:* near edges, T-joints and concentrated supports the thin-wall assumption fails locally.',
            },
            {
              es: '**Sólido** si la pieza es maciza (las tres dimensiones comparables), si te interesa la tensión en un detalle (radio de acuerdo, soldadura, agujero) o si hay contacto entre caras. *Límite:* necesitas al menos dos elementos cuadráticos en el espesor de cada pared, y el costo crece rápido.',
              en: '**Solid** if the part is chunky (all three dimensions comparable), if you need the stress at a detail (fillet, weld, hole) or if faces are in contact. *Limit:* you need at least two quadratic elements through each wall thickness, and the cost grows quickly.',
            },
            {
              es: '**Barra** solo si las uniones se comportan realmente como articulaciones (o los miembros son tan esbeltos que los momentos en los nudos son pequeños) y las cargas llegan a los nudos.',
              en: '**Bar** only if the joints really behave as pins (or the members are so slender that joint moments are small) and the loads arrive at the joints.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Los umbrales 10 y 1/10 son **órdenes de magnitud docentes**, no normas. Lo que importa es el error que estás dispuesto a aceptar para tu pregunta. El ejemplo siguiente muestra cómo cuantificarlo en vez de confiar en una cifra mágica.',
            en: 'The thresholds 10 and 1/10 are **teaching orders of magnitude**, not codes. What matters is the error you can accept for your question. The next example shows how to quantify it instead of trusting a magic number.',
          },
        },
        { kind: 'h', text: { es: 'Ejemplo: ¿cuánto pesa el cortante en la flecha?', en: 'Example: how much does shear add to the deflection?' } },
        {
          kind: 'p',
          text: {
            es: 'La teoría de vigas de **Euler–Bernoulli** (la de $FL^3/3EI$) supone que las secciones siguen perpendiculares al eje deformado: ignora la deformación por cortante. La de **Timoshenko** la añade. Para un voladizo con carga en la punta:',
            en: '**Euler–Bernoulli** beam theory (the one behind $FL^3/3EI$) assumes sections stay perpendicular to the deformed axis: it ignores shear deformation. **Timoshenko** theory adds it. For a cantilever with a tip load:',
          },
        },
        {
          kind: 'math',
          id: 'c7-timoshenko-tip',
          name: { es: 'Flecha de voladizo con cortante (Timoshenko)', en: 'Cantilever deflection with shear (Timoshenko)' },
          tex: '\\delta = \\delta_b + \\delta_s = \\frac{FL^3}{3EI} + \\frac{FL}{\\kappa G A}, \\qquad G = \\frac{E}{2(1+\\nu)}',
          tags: ['beam', 'shear', 'idealization'],
          caption: {
            es: 'El primer término ($\\delta_b$) es la flecha de flexión de Euler–Bernoulli; el segundo ($\\delta_s$), la debida al cortante. $\\kappa = 5/6$ para sección rectangular.',
            en: 'The first term ($\\delta_b$) is the Euler–Bernoulli bending deflection; the second ($\\delta_s$) is due to shear. $\\kappa = 5/6$ for a rectangular section.',
          },
          vars: [
            { sym: 'F', desc: { es: 'Carga en la punta', en: 'Tip load' }, unit: '\\mathrm{N}' },
            { sym: 'L', desc: { es: 'Longitud del voladizo', en: 'Cantilever length' }, unit: '\\mathrm{mm}' },
            { sym: 'E,\\ G', desc: { es: 'Módulos de elasticidad y de corte', en: 'Elastic and shear moduli' }, unit: '\\mathrm{MPa}' },
            { sym: 'I,\\ A', desc: { es: 'Momento de inercia y área de la sección', en: 'Second moment of area and section area' }, unit: '\\mathrm{mm^4},\\ \\mathrm{mm^2}' },
            { sym: '\\kappa', desc: { es: 'Factor de corrección de cortante', en: 'Shear correction factor' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'c7-shear-ratio',
          name: { es: 'Peso relativo del cortante en un voladizo rectangular', en: 'Relative shear contribution, rectangular cantilever' },
          tex: '\\frac{\\delta_s}{\\delta_b} = \\frac{3EI}{\\kappa G A L^2} = \\frac{1+\\nu}{2\\kappa}\\left(\\frac{h}{L}\\right)^2 \\approx 0.78\\left(\\frac{h}{L}\\right)^2',
          tags: ['beam', 'shear', 'idealization', 'slenderness'],
          caption: {
            es: 'Con $\\nu = 0.3$ y $\\kappa = 5/6$. El error de ignorar el cortante crece con el cuadrado de $h/L$.',
            en: 'With $\\nu = 0.3$ and $\\kappa = 5/6$. The error of ignoring shear grows with the square of $h/L$.',
          },
          vars: [
            { sym: 'h', desc: { es: 'Canto de la sección (en la dirección de la carga)', en: 'Section depth (in the load direction)' }, unit: '\\mathrm{mm}' },
            { sym: 'L', desc: { es: 'Longitud del voladizo', en: 'Cantilever length' }, unit: '\\mathrm{mm}' },
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Datos del voladizo del curso', en: 'The course cantilever' },
              text: {
                es: '$L = 200$ mm, $b = 20$ mm, $h = 10$ mm, $F = 100$ N, $E = 200\\,000$ MPa, $\\nu = 0.3$. Entonces $I = bh^3/12 = 1666.67$ mm⁴, $A = 200$ mm² y $G = 76\\,923$ MPa.',
                en: '$L = 200$ mm, $b = 20$ mm, $h = 10$ mm, $F = 100$ N, $E = 200\\,000$ MPa, $\\nu = 0.3$. So $I = bh^3/12 = 1666.67$ mm⁴, $A = 200$ mm² and $G = 76\\,923$ MPa.',
              },
            },
            {
              title: { es: 'Flecha de flexión', en: 'Bending deflection' },
              text: { es: 'La referencia del curso.', en: 'The course reference.' },
              tex: '\\delta_b = \\frac{100 \\times 200^3}{3 \\times 200\\,000 \\times 1666.67} = 0.800\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Flecha de cortante', en: 'Shear deflection' },
              text: { es: 'Con $\\kappa = 5/6$:', en: 'With $\\kappa = 5/6$:' },
              tex: '\\delta_s = \\frac{100 \\times 200}{(5/6) \\times 76\\,923 \\times 200} = 0.00156\\ \\mathrm{mm} \\;\\Rightarrow\\; \\frac{\\delta_s}{\\delta_b} = 0.20\\,\\%',
            },
            {
              title: { es: 'Conclusión para $L/h = 20$', en: 'Conclusion for $L/h = 20$' },
              text: {
                es: 'El cortante añade un 0.2 %: la viga de Euler–Bernoulli es una idealización excelente para esta pieza. Un modelo sólido bien mallado debería dar una flecha muy cercana a 0.80 mm; si difiere en más de un pequeño porcentaje, revisa la malla y la sujeción antes que la teoría.',
                en: 'Shear adds 0.2 %: the Euler–Bernoulli beam is an excellent idealization for this part. A well-meshed solid model should give a deflection very close to 0.80 mm; if it differs by more than a small percentage, check the mesh and the fixture before the theory.',
              },
            },
            {
              title: { es: 'Repite para piezas más cortas', en: 'Repeat for shorter parts' },
              text: {
                es: 'Misma sección, más corta. La tabla siguiente muestra cómo la idealización de viga «esbelta» se degrada.',
                en: 'Same section, shorter. The table below shows how the slender-beam idealization degrades.',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: '$L$ (mm)', en: '$L$ (mm)' },
            { es: '$L/h$', en: '$L/h$' },
            { es: '$\\delta_b$ (mm)', en: '$\\delta_b$ (mm)' },
            { es: '$\\delta_s$ (mm)', en: '$\\delta_s$ (mm)' },
            { es: '$\\delta_s/\\delta_b$', en: '$\\delta_s/\\delta_b$' },
          ],
          rows: [
            [{ es: '200', en: '200' }, { es: '20', en: '20' }, { es: '0.800', en: '0.800' }, { es: '0.00156', en: '0.00156' }, { es: '0.2 %', en: '0.2 %' }],
            [{ es: '100', en: '100' }, { es: '10', en: '10' }, { es: '0.100', en: '0.100' }, { es: '0.00078', en: '0.00078' }, { es: '0.8 %', en: '0.8 %' }],
            [{ es: '50', en: '50' }, { es: '5', en: '5' }, { es: '0.0125', en: '0.0125' }, { es: '0.00039', en: '0.00039' }, { es: '3.1 %', en: '3.1 %' }],
            [{ es: '20', en: '20' }, { es: '2', en: '2' }, { es: '0.00080', en: '0.00080' }, { es: '0.00016', en: '0.00016' }, { es: '19.5 %', en: '19.5 %' }],
          ],
          caption: {
            es: 'Calculado a mano con las fórmulas de arriba. Para $L/h = 2$ la pieza ya no es una viga: además del cortante, la zona del empotramiento domina y conviene un sólido.',
            en: 'Hand-calculated with the formulas above. At $L/h = 2$ the part is no longer a beam: besides shear, the clamped zone dominates and a solid is the right choice.',
          },
        },
        {
          kind: 'lab',
          lab: 'cantilever',
          preset: { F: 100, L: 200, b: 20, h: 10, E: 200000 },
          caption: {
            es: 'Reduce $L$ a 50 mm y luego a 20 mm. El laboratorio usa la teoría de Euler–Bernoulli: ¿a partir de qué longitud dejarías de confiar en su flecha, según la tabla?',
            en: 'Reduce $L$ to 50 mm and then to 20 mm. The lab uses Euler–Bernoulli theory: from which length would you stop trusting its deflection, according to the table?',
          },
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'Al crear un estudio, Simulation decide el tipo de malla según el cuerpo: los sólidos se mallan con tetraedros, las chapas metálicas y las superficies con láminas, y los **miembros estructurales** creados con las herramientas de piezas soldadas (*Weldments*) se tratan como **vigas**. Puedes cambiar esa decisión, y debes justificarla. SimulationXpress solo analiza un único cuerpo sólido: vigas y láminas requieren el complemento Simulation.',
            en: 'When you create a study, Simulation picks the mesh type from the body: solids are meshed with tetrahedra, sheet-metal parts and surfaces with shells, and **structural members** built with the Weldments tools are treated as **beams**. You can change that choice, and you should justify it. SimulationXpress only analyses a single solid body: beams and shells need the Simulation add-in.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Modelar un bastidor como vigas', en: 'Modelling a frame as beams' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Construye el bastidor con miembros estructurales', en: 'Build the frame from structural members' },
              text: {
                es: 'Los miembros estructurales de piezas soldadas se convierten en vigas al crear el estudio, con la sección del perfil elegido.',
                en: 'Weldment structural members become beams when you create the study, with the chosen profile’s cross-section.',
              },
            },
            {
              title: { es: 'O convierte un sólido prismático en viga', en: 'Or turn a prismatic solid into a beam' },
              text: {
                es: 'En el árbol del estudio, clic derecho sobre el cuerpo sólido y elige la opción para tratarlo como viga (en la interfaz en inglés: **Treat as Beam**). Solo está disponible para cuerpos de sección constante y suficientemente largos.',
                en: 'In the study tree, right-click the solid body and choose **Treat as Beam**. It is only available for bodies of constant cross-section that are long enough.',
              },
            },
            {
              title: { es: 'Revisa las juntas', en: 'Check the joints' },
              text: {
                es: 'Simulation calcula juntas (*joints*) donde se tocan los ejes de las vigas. Comprueba que estén todas: una junta que falta deja un miembro suelto y el estudio no resuelve o da un mecanismo.',
                en: 'Simulation calculates joints where the beam axes meet. Check that they are all there: a missing joint leaves a member loose, and the study either fails or gives a mechanism.',
              },
            },
            {
              title: { es: 'Sujeta y carga en las juntas o a lo largo de las vigas', en: 'Fix and load at joints or along the beams' },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
              text: {
                es: 'En una viga, **Geometría fija** bloquea traslaciones *y* giros (empotramiento). Para una articulación hay que bloquear solo las traslaciones (en inglés, la opción **Immovable (No translation)**).',
                en: 'On a beam, **Fixed Geometry** locks translations *and* rotations (a clamp). For a pin you lock translations only (the **Immovable (No translation)** option).',
              },
            },
            {
              title: { es: 'Comprueba reacciones y desplazamientos', en: 'Check reactions and displacements' },
              text: {
                es: 'Antes de mirar tensiones, verifica que la suma de reacciones iguale las cargas aplicadas y que la deformada tenga sentido.',
                en: 'Before looking at stresses, check that the reactions add up to the applied loads and that the deformed shape makes sense.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'Cómo verificas la idealización', en: 'How you verify the idealization' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Equilibrio:** las reacciones deben sumar las cargas, sea cual sea el tipo de elemento.',
              en: '**Equilibrium:** reactions must add up to the loads, whatever the element type.',
            },
            {
              es: '**Cálculo independiente:** compara la flecha con $FL^3/3EI$ (más el término de cortante si $L/h$ es pequeño).',
              en: '**Independent calculation:** compare the deflection with $FL^3/3EI$ (plus the shear term if $L/h$ is small).',
            },
            {
              es: '**Dos idealizaciones:** si dudas, modela el mismo caso como viga y como sólido. Si coinciden en desplazamiento y reacciones, la viga basta para esas magnitudes; la tensión local en detalles solo la da el sólido.',
              en: '**Two idealizations:** if in doubt, model the same case as a beam and as a solid. If they agree on displacement and reactions, the beam is enough for those quantities; local stress at details only comes from the solid.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: pedirle a la viga lo que no puede dar', en: 'Common mistake: asking the beam for what it cannot give' },
          text: {
            es: 'Un modelo de vigas te da $N$, $V$, $M$ y la tensión nominal $Mc/I$. **No** te da la concentración de tensión en la soldadura ni en el agujero del perno, y la junta de vigas es un punto, no una unión real. Si el informe dice «tensión máxima en la soldadura» y el modelo es de vigas, el informe está mal. Lo contrario también es un error: mallar con sólidos un bastidor de 40 m solo para leer desplazamientos.',
            en: 'A beam model gives you $N$, $V$, $M$ and the nominal stress $Mc/I$. It does **not** give you the stress concentration at the weld or at the bolt hole, and a beam joint is a point, not a real connection. If the report says “peak stress at the weld” and the model is made of beams, the report is wrong. The opposite is also a mistake: meshing a 40 m frame with solids just to read displacements.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Toma una mesa de taller con patas de tubo cuadrado y tablero de plancha de 3 mm. Haz un esquema e indica qué idealización usarías para cada componente si la pregunta es (a) la flecha del tablero bajo 1 kN y (b) si la unión pata–marco resiste. Justifica cada elección en una línea. Luego resuelve el [ejercicio de elección de idealización](/exercises/c7-choose-idealization).',
            en: 'Take a workshop table with square-tube legs and a 3 mm sheet top. Sketch it and say which idealization you would use for each component if the question is (a) the top’s deflection under 1 kN and (b) whether the leg–frame joint holds. Justify each choice in one line. Then solve the [idealization choice exercise](/exercises/c7-choose-idealization).',
          },
        },
      ],
      recap: [
        { es: 'Barra: solo axial. Viga: añade flexión. Lámina: pared delgada. Sólido: estado 3D completo.', en: 'Bar: axial only. Beam: adds bending. Shell: thin walls. Solid: full 3D state.' },
        { es: 'Cada hipótesis abarata el modelo y le quita algo que ya no puede ver; justificar es decir qué.', en: 'Each assumption makes the model cheaper and removes something it can no longer see; justifying means saying what.' },
        { es: 'El cortante en un voladizo rectangular pesa ≈ $0.78(h/L)^2$: 0.2 % para $L/h = 20$, 20 % para $L/h = 2$.', en: 'Shear in a rectangular cantilever weighs ≈ $0.78(h/L)^2$: 0.2 % at $L/h = 20$, 20 % at $L/h = 2$.' },
        { es: 'Las reglas $L/h \\gtrsim 10$ y $t/L \\lesssim 1/10$ son órdenes de magnitud; cuantifica el error para tu caso.', en: 'The rules $L/h \\gtrsim 10$ and $t/L \\lesssim 1/10$ are orders of magnitude; quantify the error for your case.' },
      ],
      deepen: [
        { moduleId: 'elements', lessonId: 'bar-and-beam-elements' },
        { moduleId: 'elements', lessonId: '3d-elements' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'thin-walls-shells',
      title: { es: 'Paredes delgadas: modelos de lámina', en: 'Thin walls: shell models' },
      summary: {
        es: 'Cómo una lámina reemplaza el espesor por un dato, qué se gana en tamaño de modelo y una comparación numérica de dos idealizaciones de la misma placa: viga y lámina.',
        en: 'How a shell replaces the thickness with a number, what you gain in model size, and a numerical comparison of two idealizations of the same plate: beam and shell.',
      },
      minutes: 30,
      hook: {
        es: 'Una bandeja de plancha de 2 mm de una despulpadora. Para tener dos elementos en el espesor necesitas elementos de 1 mm en toda la bandeja: ¿cuántos nodos son?, ¿y si el espesor fuera solo un número?',
        en: 'A 2 mm sheet tray from a fruit pulper. To get two elements through the thickness you need 1 mm elements over the whole tray: how many nodes is that? And what if the thickness were just a number?',
      },
      objectives: [
        { es: 'Explicas qué es la superficie media y por qué el espesor pasa a ser un dato del modelo.', en: 'You explain what the mid-surface is and why the thickness becomes a model input.' },
        { es: 'Estimas el ahorro de grados de libertad de una lámina frente a un sólido.', en: 'You estimate the DOF saving of a shell compared with a solid.' },
        { es: 'Comparas la flecha de una placa ancha como viga y como lámina, y explicas la diferencia.', en: 'You compare the deflection of a wide plate as a beam and as a shell, and explain the difference.' },
        { es: 'Configuras una lámina en SOLIDWORKS a partir de una superficie media.', en: 'You set up a shell in SOLIDWORKS from a mid-surface.' },
      ],
      prerequisites: [
        {
          es: 'La lección anterior: [barra, viga, lámina o sólido](/learn/idealization/element-choice).',
          en: 'The previous lesson: [bar, beam, shell or solid](/learn/idealization/element-choice).',
        },
        { es: 'Coeficiente de Poisson $\\nu$ y su efecto de contracción lateral.', en: 'Poisson’s ratio $\\nu$ and its lateral contraction effect.' },
      ],
      keyTerms: ['shell-element', 'midsurface', 'poissons-ratio', 'degree-of-freedom'],
      exercises: ['c7-shell-dof-count', 'c7-wide-plate'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Una lámina reemplaza la pared por su **superficie media** y guarda el espesor $t$ como una propiedad, igual que una viga guarda la sección como un $I$. Cada nodo de lámina tiene traslaciones **y giros**: así representa la flexión de la pared con un solo elemento en el espesor, cosa que un sólido necesita varios elementos para hacer.',
            en: 'A shell replaces the wall with its **mid-surface** and stores the thickness $t$ as a property, just as a beam stores its section as an $I$. Each shell node has translations **and rotations**: that is how it represents bending of the wall with a single element through the thickness, something a solid needs several elements to do.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c7-midsurface',
          caption: {
            es: 'Un perfil en U de pared delgada. El sólido necesita elementos en el espesor; la lámina vive en la superficie media y el espesor es un dato.',
            en: 'A thin-walled channel. The solid needs elements through the thickness; the shell lives on the mid-surface and the thickness is an input.',
          },
        },
        { kind: 'h', text: { es: 'Cuánto se ahorra', en: 'How much you save' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'La pieza', en: 'The part' },
              text: {
                es: 'Una placa de 200 × 100 mm y 2 mm de espesor. Estimación de orden de magnitud con una rejilla regular de elementos cuadráticos (un mallador real dará otra cifra, del mismo orden).',
                en: 'A 200 × 100 mm plate, 2 mm thick. Order-of-magnitude estimate with a regular grid of quadratic elements (a real mesher gives a different figure of the same order).',
              },
            },
            {
              title: { es: 'Lámina con elementos de 5 mm', en: 'Shell with 5 mm elements' },
              text: {
                es: '40 × 20 elementos; con nodos intermedios, (2·40+1)(2·20+1) = 3321 nodos, cada uno con 6 GDL.',
                en: '40 × 20 elements; with mid-side nodes, (2·40+1)(2·20+1) = 3321 nodes, each with 6 DOF.',
              },
              tex: '3321 \\times 6 \\approx 2.0 \\times 10^4',
            },
            {
              title: { es: 'Sólido con 2 elementos en el espesor', en: 'Solid with 2 elements through the thickness' },
              text: {
                es: 'Elementos de 1 mm para no deformarlos demasiado: 200 × 100 × 2 elementos; (401)(201)(5) = 403 005 nodos con 3 GDL.',
                en: '1 mm elements to keep their shape reasonable: 200 × 100 × 2 elements; (401)(201)(5) = 403,005 nodes with 3 DOF.',
              },
              tex: '403\\,005 \\times 3 \\approx 1.2 \\times 10^6 \\quad (\\approx 60\\times)',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Sesenta veces más incógnitas para la misma pregunta de rigidez. Y si en el sólido usas un solo elemento lineal en el espesor para ahorrar, la flexión sale **demasiado rígida** (bloqueo por cortante): ahorras y te equivocas a la vez.',
            en: 'Sixty times more unknowns for the same stiffness question. And if you use a single linear element through the thickness to save, bending comes out **too stiff** (shear locking): you save and get it wrong at the same time.',
          },
        },
        { kind: 'h', text: { es: 'Comparación: la misma placa como viga y como lámina', en: 'Comparison: the same plate as a beam and as a shell' } },
        {
          kind: 'p',
          text: {
            es: 'Placa de acero en voladizo, empotrada en un borde corto: $L = 200$ mm, ancho $b = 100$ mm, $t = 5$ mm, carga $F = 100$ N repartida en el borde libre. Dos idealizaciones razonables dan números distintos. Veamos por qué.',
            en: 'A steel plate as a cantilever, clamped along one short edge: $L = 200$ mm, width $b = 100$ mm, $t = 5$ mm, load $F = 100$ N spread along the free edge. Two reasonable idealizations give different numbers. Let us see why.',
          },
        },
        {
          kind: 'math',
          id: 'c7-plate-rigidity',
          name: { es: 'Rigidez a flexión de placa', en: 'Plate flexural rigidity' },
          tex: 'D = \\frac{E\\,t^3}{12\\,(1-\\nu^2)} \\qquad \\text{vs.} \\qquad \\frac{EI}{b} = \\frac{E\\,t^3}{12}',
          tags: ['shell', 'plate', 'idealization', 'poisson'],
          caption: {
            es: 'A la derecha, la rigidez por unidad de ancho de una viga de ancho $b$. Una placa muy ancha no puede contraerse lateralmente al flexionar (está en deformación plana a lo ancho): es $1/(1-\\nu^2)$ veces más rígida por unidad de ancho que una viga.',
            en: 'On the right, the stiffness per unit width of a beam of width $b$. A very wide plate cannot contract sideways as it bends (it is in plane strain across its width): per unit width it is $1/(1-\\nu^2)$ times stiffer than a beam.',
          },
          vars: [
            { sym: 'D', desc: { es: 'Rigidez a flexión por unidad de ancho', en: 'Flexural rigidity per unit width' }, unit: '\\mathrm{N\\,mm}' },
            { sym: 't', desc: { es: 'Espesor de la placa', en: 'Plate thickness' }, unit: '\\mathrm{mm}' },
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Idealización 1: viga', en: 'Idealization 1: beam' },
              text: {
                es: '$I = bt^3/12 = 100 \\times 5^3/12 = 1041.7$ mm⁴.',
                en: '$I = bt^3/12 = 100 \\times 5^3/12 = 1041.7$ mm⁴.',
              },
              tex: '\\delta_{1} = \\frac{FL^3}{3EI} = \\frac{100 \\times 200^3}{3 \\times 200\\,000 \\times 1041.7} = 1.280\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Idealización 2: lámina (placa muy ancha)', en: 'Idealization 2: shell (very wide plate)' },
              text: {
                es: 'Si la contracción lateral estuviera impedida en todo el ancho, la rigidez sube por $1/(1-\\nu^2)$:',
                en: 'If lateral contraction were prevented across the whole width, stiffness rises by $1/(1-\\nu^2)$:',
              },
              tex: '\\delta_{2} = (1-\\nu^2)\\,\\delta_{1} = 0.91 \\times 1.280 = 1.165\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Interpretación', en: 'Interpretation' },
              text: {
                es: 'Las dos cifras son **límites**: 1.280 mm (contracción lateral libre) y 1.165 mm (contracción impedida), un 9 % de diferencia. El modelo de lámina con el borde empotrado da un valor entre ambos: el empotramiento impide la contracción cerca del borde, pero lejos de él la placa, con $b/L = 0.5$, se comporta casi como viga. La tensión nominal en el empotramiento es $\\sigma = FL(t/2)/I = 48$ MPa en el modelo de viga.',
                en: 'The two figures are **bounds**: 1.280 mm (lateral contraction free) and 1.165 mm (contraction prevented), a 9 % difference. The shell model with the clamped edge gives a value between them: the clamp prevents contraction near the edge, but away from it the plate, with $b/L = 0.5$, behaves almost like a beam. The nominal stress at the clamp is $\\sigma = FL(t/2)/I = 48$ MPa in the beam model.',
              },
            },
            {
              title: { es: 'Qué aprendes', en: 'What you learn' },
              text: {
                es: 'Ninguna de las dos es «la correcta»: responden a hipótesis distintas sobre el efecto Poisson. Si tu lámina de SOLIDWORKS da, por ejemplo, 1.2 mm, está dentro de lo esperado. Si da 2.5 mm o 0.3 mm, hay un error (espesor, unidades, sujeción), no una sutileza teórica.',
                en: 'Neither is “the right one”: they answer different assumptions about the Poisson effect. If your SOLIDWORKS shell gives, say, 1.2 mm, it is within expectations. If it gives 2.5 mm or 0.3 mm, something is wrong (thickness, units, fixture), not a theoretical subtlety.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'Las piezas de **chapa metálica** se mallan como láminas automáticamente, con el espesor de la chapa. Para un sólido de pared delgada tienes dos caminos: crear una superficie media en CAD y definirla como lámina, o (en versiones recientes) definir la lámina sobre caras seleccionadas del sólido (*Define Shell by Selected Faces* en la interfaz en inglés). La ayuda de SOLIDWORKS recomienda la formulación **delgada** (*Thin*) cuando la relación espesor/luz es menor que 0.05, y la **gruesa** (*Thick*) por encima.',
            en: '**Sheet-metal** parts are meshed as shells automatically, with the sheet thickness. For a thin-walled solid you have two routes: create a mid-surface in CAD and define it as a shell, or (in recent releases) define the shell on selected faces of the solid (**Define Shell by Selected Faces**). SOLIDWORKS help recommends the **Thin** formulation when the thickness-to-span ratio is below 0.05, and **Thick** above that.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Lámina a partir de una superficie media', en: 'Shell from a mid-surface' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Crea la superficie media', en: 'Create the mid-surface' },
              path: { es: ['Insertar', 'Superficie', 'Superficie media'], en: ['Insert', 'Surface', 'Mid Surface'] },
              text: {
                es: 'Selecciona las caras opuestas de la pared (por ejemplo, la cara superior y la inferior de la placa).',
                en: 'Select the opposite faces of the wall (for example, the top and bottom faces of the plate).',
              },
            },
            {
              title: { es: 'Excluye el sólido del análisis', en: 'Exclude the solid from the analysis' },
              path: { es: ['Excluir de análisis'], en: ['Exclude from Analysis'] },
              text: {
                es: 'En el árbol del estudio, clic derecho sobre el cuerpo sólido. Si no lo excluyes, analizarías la pieza dos veces: como sólido y como lámina.',
                en: 'In the study tree, right-click the solid body. If you do not exclude it, you would analyse the part twice: as a solid and as a shell.',
              },
            },
            {
              title: { es: 'Define espesor y formulación', en: 'Define thickness and formulation' },
              path: { es: ['Editar definición'], en: ['Edit Definition'] },
              text: {
                es: 'Clic derecho sobre el cuerpo de superficie. En el PropertyManager **Definición de vaciado** (así traduce SOLIDWORKS *shell*) elige la formulación delgada o gruesa y escribe el espesor, comprobando las unidades.',
                en: 'Right-click the surface body. In the **Shell Definition** PropertyManager choose Thin or Thick and type the thickness, checking the units.',
              },
              note: {
                es: 'En la interfaz en español, *shell* aparece como «vaciado»: malla de vaciado, aristas de vaciado.',
                en: 'In the Spanish interface, *shell* appears as «vaciado»: malla de vaciado, aristas de vaciado.',
              },
            },
            {
              title: { es: 'Sujeta las aristas, no las caras', en: 'Fix the edges, not the faces' },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
              text: {
                es: 'En una lámina, el borde apoyado es una **arista**. Geometría fija sobre la arista bloquea también los giros: es un empotramiento. Para un borde simplemente apoyado hay que bloquear solo traslaciones.',
                en: 'On a shell, the supported boundary is an **edge**. Fixed Geometry on the edge also locks rotations: it is a clamp. For a simply supported edge you lock translations only.',
              },
            },
            {
              title: { es: 'Comprueba la orientación y el espesor en los resultados', en: 'Check orientation and thickness in the results' },
              text: {
                es: 'Las láminas tienen cara superior e inferior: las tensiones de flexión cambian de signo entre ellas. Revisa ambas caras y confirma el espesor que el programa usó.',
                en: 'Shells have a top and a bottom face: bending stresses change sign between them. Check both faces and confirm the thickness the program used.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: espesor equivocado o superficie mal ubicada', en: 'Common mistake: wrong thickness or misplaced surface' },
          text: {
            es: 'La rigidez a flexión va con $t^3$: un espesor de 2 mm escrito como 2 cm hace la placa **1000 veces** más rígida. Y si defines la lámina en una cara exterior en lugar de la superficie media, en uniones en T o en L las paredes se solapan o quedan separadas medio espesor. Revisa siempre el espesor en el PropertyManager y mira el modelo «con espesor» renderizado.',
            en: 'Bending stiffness goes with $t^3$: a 2 mm thickness typed as 2 cm makes the plate **1000 times** stiffer. And if you define the shell on an outer face instead of the mid-surface, at T- or L-joints the walls overlap or are half a thickness apart. Always check the thickness in the PropertyManager and look at the model rendered “with thickness”.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Si tienes licencia de Simulation, modela la placa de 200 × 100 × 5 mm como lámina y como sólido (con al menos dos elementos en el espesor). Anota la flecha, el número de nodos y el tiempo de cada uno. ¿Caen las flechas entre 1.165 y 1.280 mm? Si no tienes licencia, resuelve el [ejercicio de la placa ancha](/exercises/c7-wide-plate).',
            en: 'If you have a Simulation licence, model the 200 × 100 × 5 mm plate as a shell and as a solid (with at least two elements through the thickness). Record the deflection, node count and run time of each. Do the deflections fall between 1.165 and 1.280 mm? If you have no licence, solve the [wide plate exercise](/exercises/c7-wide-plate).',
          },
        },
      ],
      recap: [
        { es: 'Una lámina vive en la superficie media; el espesor es un dato con unidades que debes revisar.', en: 'A shell lives on the mid-surface; the thickness is an input with units you must check.' },
        { es: 'Ahorra uno o dos órdenes de magnitud en GDL frente a un sólido de pared delgada.', en: 'It saves one or two orders of magnitude in DOF compared with a thin-walled solid.' },
        { es: 'Viga y lámina de la misma placa difieren hasta un factor $1-\\nu^2$ (≈ 9 % en acero) por el efecto Poisson.', en: 'Beam and shell of the same plate differ by up to a factor $1-\\nu^2$ (≈ 9 % in steel) because of the Poisson effect.' },
        { es: 'La lámina no da tensiones en el espesor ni el detalle de uniones gruesas.', en: 'A shell gives no through-thickness stress and no detail of thick joints.' },
      ],
      deepen: [
        { moduleId: 'elements', lessonId: 'plate-and-shell-elements' },
        { moduleId: 'elements', lessonId: 'element-pathologies' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'plane-models',
      title: { es: 'Tensión plana y deformación plana', en: 'Plane stress and plane strain' },
      summary: {
        es: 'Dos maneras de reducir un problema 3D a 2D, con un ejemplo físico de cada una, y cuánto cambia el resultado si eliges la equivocada.',
        en: 'Two ways of reducing a 3D problem to 2D, with a physical example of each, and how much the result changes if you pick the wrong one.',
      },
      minutes: 25,
      hook: {
        es: 'Una platina delgada y una presa de concreto tienen la misma sección dibujada en 2D. ¿Por qué no se pueden resolver con el mismo modelo 2D?',
        en: 'A thin flat bar and a concrete dam can have the same 2D section drawing. Why can they not be solved with the same 2D model?',
      },
      objectives: [
        { es: 'Distingues tensión plana y deformación plana por la geometría y las condiciones del cuerpo.', en: 'You tell plane stress from plane strain by the body’s geometry and conditions.' },
        { es: 'Calculas $\\varepsilon_z$ en tensión plana y $\\sigma_z$ en deformación plana.', en: 'You calculate $\\varepsilon_z$ in plane stress and $\\sigma_z$ in plane strain.' },
        { es: 'Justificas cuándo un modelo 2D es válido y cuándo no.', en: 'You justify when a 2D model is valid and when it is not.' },
      ],
      prerequisites: [
        { es: 'Ley de Hooke en 3D y coeficiente de Poisson, del [Módulo 2](/learn/review/overview).', en: 'Hooke’s law in 3D and Poisson’s ratio, from [Module 2](/learn/review/overview).' },
      ],
      keyTerms: ['plane-stress', 'plane-strain', 'poissons-ratio', 'hookes-law'],
      exercises: ['c7-plane-stress-strain'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un modelo 2D resuelve solo el plano $x$–$y$. Pero el cuerpo real existe en $z$, y algo tienes que suponer sobre lo que pasa ahí. Hay dos suposiciones extremas, y cada una corresponde a una situación física distinta.',
            en: 'A 2D model solves only the $x$–$y$ plane. But the real body exists in $z$, and you have to assume something about what happens there. There are two extreme assumptions, and each matches a different physical situation.',
          },
        },
        {
          kind: 'figure',
          diagram: 'plane-stress-strain',
          caption: {
            es: 'Izquierda: cuerpo delgado, caras libres → tensión plana. Derecha: cuerpo largo, extremos impedidos → deformación plana.',
            en: 'Left: thin body, free faces → plane stress. Right: long body, restrained ends → plane strain.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: '', en: '' },
            { es: 'Tensión plana', en: 'Plane stress' },
            { es: 'Deformación plana', en: 'Plane strain' },
          ],
          rows: [
            [
              { es: 'Geometría', en: 'Geometry' },
              { es: 'Delgada en $z$, cargada en su plano', en: 'Thin in $z$, loaded in its plane' },
              { es: 'Larga en $z$, sección y carga constantes', en: 'Long in $z$, constant section and load' },
            ],
            [
              { es: 'Hipótesis', en: 'Assumption' },
              { es: '$\\sigma_z = 0$ (caras libres)', en: '$\\sigma_z = 0$ (free faces)' },
              { es: '$\\varepsilon_z = 0$ (el material vecino impide el alargamiento)', en: '$\\varepsilon_z = 0$ (neighbouring material prevents stretching)' },
            ],
            [
              { es: 'Consecuencia', en: 'Consequence' },
              { es: 'El espesor cambia: $\\varepsilon_z \\neq 0$', en: 'Thickness changes: $\\varepsilon_z \\neq 0$' },
              { es: 'Aparece tensión: $\\sigma_z \\neq 0$', en: 'Stress appears: $\\sigma_z \\neq 0$' },
            ],
            [
              { es: 'Ejemplo físico', en: 'Physical example' },
              { es: 'Cartela o platina de 6 mm con agujero, tirada en su plano', en: 'A 6 mm gusset or flat bar with a hole, pulled in its plane' },
              { es: 'Presa, muro de contención, tubería enterrada, rodillo largo', en: 'Dam, retaining wall, buried pipe, long roller' },
            ],
          ],
        },
        {
          kind: 'math',
          id: 'c7-plane-stress-ez',
          name: { es: 'Deformación fuera del plano en tensión plana', en: 'Out-of-plane strain in plane stress' },
          tex: '\\sigma_z = 0 \\;\\Rightarrow\\; \\varepsilon_z = -\\frac{\\nu}{E}\\,(\\sigma_x + \\sigma_y)',
          tags: ['plane-stress', 'elasticity', 'idealization'],
          vars: [
            { sym: '\\varepsilon_z', desc: { es: 'Deformación en el espesor', en: 'Through-thickness strain' }, unit: '-' },
            { sym: '\\sigma_x,\\ \\sigma_y', desc: { es: 'Tensiones normales en el plano', en: 'In-plane normal stresses' }, unit: '\\mathrm{MPa}' },
            { sym: 'E', desc: { es: 'Módulo de elasticidad', en: 'Elastic modulus' }, unit: '\\mathrm{MPa}' },
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'c7-plane-strain-sz',
          name: { es: 'Tensión fuera del plano en deformación plana', en: 'Out-of-plane stress in plane strain' },
          tex: '\\varepsilon_z = 0 \\;\\Rightarrow\\; \\sigma_z = \\nu\\,(\\sigma_x + \\sigma_y)',
          tags: ['plane-strain', 'elasticity', 'idealization'],
          vars: [
            { sym: '\\sigma_z', desc: { es: 'Tensión normal en la dirección larga', en: 'Normal stress along the long direction' }, unit: '\\mathrm{MPa}' },
            { sym: '\\sigma_x,\\ \\sigma_y', desc: { es: 'Tensiones normales en el plano', en: 'In-plane normal stresses' }, unit: '\\mathrm{MPa}' },
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo: el mismo estado en el plano, dos idealizaciones', en: 'Example: the same in-plane state, two idealizations' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Datos', en: 'Data' },
              text: {
                es: 'Acero, $E = 200\\,000$ MPa, $\\nu = 0.3$. En un punto: $\\sigma_x = 100$ MPa, $\\sigma_y = 50$ MPa, sin cortante.',
                en: 'Steel, $E = 200\\,000$ MPa, $\\nu = 0.3$. At a point: $\\sigma_x = 100$ MPa, $\\sigma_y = 50$ MPa, no shear.',
              },
            },
            {
              title: { es: 'Si es una platina delgada (tensión plana)', en: 'If it is a thin flat bar (plane stress)' },
              text: { es: 'El espesor se reduce:', en: 'The thickness shrinks:' },
              tex: '\\varepsilon_z = -\\frac{0.3}{200\\,000}(100 + 50) = -2.25\\times10^{-4}',
            },
            {
              title: { es: 'Si es una sección de un cuerpo largo (deformación plana)', en: 'If it is a slice of a long body (plane strain)' },
              text: { es: 'El material vecino empuja y aparece una tercera tensión:', en: 'Neighbouring material pushes back and a third stress appears:' },
              tex: '\\sigma_z = 0.3\\,(100 + 50) = 45\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Por qué importa', en: 'Why it matters' },
              text: {
                es: 'Con $\\sigma_z = 45$ MPa el estado es triaxial: la tensión de von Mises cambia y, en materiales que fallan por fractura, la triaxialidad favorece la rotura frágil. Además, en deformación plana el material es más rígido: para estirar en $x$ con $\\sigma_y = 0$, el módulo efectivo es $E/(1-\\nu^2) = 219\\,780$ MPa, un 10 % más.',
                en: 'With $\\sigma_z = 45$ MPa the state is triaxial: the von Mises stress changes and, in materials that fail by fracture, triaxiality favours brittle failure. Also, plane strain is stiffer: stretching in $x$ with $\\sigma_y = 0$, the effective modulus is $E/(1-\\nu^2) = 219,780$ MPa, 10 % more.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Cómo decides', en: 'How you decide' },
          text: {
            es: 'Pregúntate: ¿la dimensión en $z$ es **pequeña** con caras libres (tensión plana) o **grande** con sección y carga constantes y extremos impedidos (deformación plana)? Si no es ninguna de las dos (una pieza de espesor intermedio, o carga que varía en $z$), **no uses 2D**: modela en 3D.',
            en: 'Ask: is the $z$ dimension **small** with free faces (plane stress), or **large** with constant section and load and restrained ends (plane strain)? If it is neither (an intermediate thickness, or load varying along $z$), **do not use 2D**: model in 3D.',
          },
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'El complemento Simulation ofrece, para algunos tipos de estudio, una opción de **simplificación 2D** (*2D Simplification*) con tensión plana, deformación plana y axisimetría; disponibilidad según licencia y versión, así que compruébalo en la tuya. SimulationXpress no la tiene. Aunque no la uses, estos conceptos aparecen igual: una lámina cargada en su plano trabaja en tensión plana, y el centro de un sólido largo y uniforme está casi en deformación plana.',
            en: 'The Simulation add-in offers, for some study types, a **2D Simplification** option with plane stress, plane strain and axisymmetric models; availability depends on licence and release, so check yours. SimulationXpress does not have it. Even if you never use it, these concepts still show up: a shell loaded in its plane works in plane stress, and the middle of a long uniform solid is close to plane strain.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: elegir 2D por la forma del dibujo', en: 'Common mistake: choosing 2D from the drawing’s shape' },
          text: {
            es: 'Que la sección se vea igual no basta. Una tubería enterrada de 50 m es deformación plana; un anillo corto de la misma sección, no. Y una placa gruesa (espesor comparable al ancho) no es ninguna de las dos: ni $\\sigma_z$ ni $\\varepsilon_z$ son cero. Escribe en tu ficha de hipótesis qué supusiste en $z$ y por qué.',
            en: 'A matching cross-section is not enough. A 50 m buried pipe is plane strain; a short ring with the same section is not. And a thick plate (thickness comparable to width) is neither: neither $\\sigma_z$ nor $\\varepsilon_z$ is zero. Write down in your assumptions sheet what you assumed in $z$ and why.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Clasifica como tensión plana, deformación plana o «ninguna (3D)»: (a) una cartela de 8 mm de una estructura; (b) el muro de un canal de riego de 200 m; (c) un eje de 40 mm de diámetro; (d) un disco de freno visto en su plano. Justifica cada uno y compara con el [ejercicio propuesto](/exercises/c7-plane-stress-strain).',
            en: 'Classify as plane stress, plane strain or “neither (3D)”: (a) an 8 mm gusset plate in a structure; (b) the wall of a 200 m irrigation channel; (c) a 40 mm diameter shaft; (d) a brake disc seen in its plane. Justify each and compare with the [proposed exercise](/exercises/c7-plane-stress-strain).',
          },
        },
      ],
      recap: [
        { es: 'Tensión plana: cuerpo delgado, caras libres, $\\sigma_z = 0$ y el espesor cambia.', en: 'Plane stress: thin body, free faces, $\\sigma_z = 0$ and the thickness changes.' },
        { es: 'Deformación plana: cuerpo largo y uniforme, $\\varepsilon_z = 0$ y aparece $\\sigma_z = \\nu(\\sigma_x+\\sigma_y)$.', en: 'Plane strain: long uniform body, $\\varepsilon_z = 0$ and $\\sigma_z = \\nu(\\sigma_x+\\sigma_y)$ appears.' },
        { es: 'La deformación plana es más rígida (≈ 10 % en acero) y triaxial.', en: 'Plane strain is stiffer (≈ 10 % in steel) and triaxial.' },
        { es: 'Si el cuerpo no es claramente delgado ni claramente largo, modela en 3D.', en: 'If the body is neither clearly thin nor clearly long, model in 3D.' },
      ],
      deepen: [
        { moduleId: 'mechanics', lessonId: 'plane-stress-strain' },
        { moduleId: 'elements', lessonId: '2d-elements' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'symmetry-simplification',
      title: { es: 'Simetría y simplificación de la geometría', en: 'Symmetry and geometry simplification' },
      summary: {
        es: 'Cuándo puedes cortar el modelo por un plano de simetría, qué condición aplicar y qué carga dejar, cuándo la simetría falla, y qué detalles puedes borrar sin cambiar la respuesta.',
        en: 'When you can cut the model along a symmetry plane, which condition to apply and which load to keep, when symmetry fails, and which details you can delete without changing the answer.',
      },
      minutes: 30,
      hook: {
        es: 'Cortas una placa con agujero en cuatro para ahorrar tiempo, aplicas la misma fuerza total en el cuarto de modelo y la tensión sale el doble que en tu cálculo a mano. ¿Qué pasó?',
        en: 'You cut a plate with a hole into four to save time, apply the same total force to the quarter model, and the stress comes out twice your hand calculation. What happened?',
      },
      objectives: [
        { es: 'Identificas las cuatro condiciones que deben ser simétricas para usar un plano de simetría.', en: 'You identify the four things that must be symmetric to use a symmetry plane.' },
        { es: 'Calculas la carga que corresponde al modelo recortado y compruebas sus reacciones.', en: 'You calculate the load that belongs to the cut model and check its reactions.' },
        { es: 'Reconoces cuándo la simetría falla (cargas o modos no simétricos).', en: 'You recognise when symmetry fails (non-symmetric loads or modes).' },
        { es: 'Justificas qué detalles geométricos eliminar según la pregunta.', en: 'You justify which geometric details to remove according to the question.' },
      ],
      prerequisites: [
        { es: 'Condiciones de contorno y reacciones del [Módulo 5](/learn/assembly/overview).', en: 'Boundary conditions and reactions from [Module 5](/learn/assembly/overview).' },
        { es: 'Tensión nominal $\\sigma = F/A$ en una sección neta.', en: 'Nominal stress $\\sigma = F/A$ on a net section.' },
      ],
      keyTerms: ['symmetry-condition', 'defeaturing', 'saint-venant-principle', 'reaction-force', 'stress-singularity'],
      exercises: ['c7-quarter-plate', 'c7-choose-idealization'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Si una pieza es simétrica respecto a un plano, la deformada también lo es: los puntos del plano no pueden atravesarlo, solo deslizar sobre él. Eso permite modelar **la mitad** (o un cuarto, u octavo) y reemplazar el resto por una **condición de simetría**: desplazamiento normal al plano igual a cero. En láminas y vigas, además, los giros que sacarían la sección del plano también son cero.',
            en: 'If a part is symmetric about a plane, its deformed shape is too: points on the plane cannot cross it, only slide along it. That lets you model **half** (or a quarter, or an eighth) and replace the rest with a **symmetry condition**: zero displacement normal to the plane. On shells and beams, the rotations that would tilt the section out of the plane are zero as well.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c7-symmetry',
          caption: {
            es: 'Placa con agujero central a tracción. El cuarto de modelo lleva condiciones de simetría en los dos cortes y la mitad de la fuerza en su borde.',
            en: 'A plate with a central hole in tension. The quarter model has symmetry conditions on both cuts and half the force on its edge.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Las cuatro simetrías', en: 'The four symmetries' },
          text: {
            es: 'Solo puedes cortar si son simétricas **a la vez**: (1) la geometría, (2) el material (y su orientación, si es ortótropo), (3) las cargas y (4) los apoyos. Basta que una no lo sea para que el corte sea un error.',
            en: 'You may only cut if **all four** are symmetric: (1) geometry, (2) material (and its orientation, if orthotropic), (3) loads and (4) supports. If any one is not, cutting is a mistake.',
          },
        },
        { kind: 'h', text: { es: 'Ejemplo: la carga del cuarto de modelo', en: 'Example: the quarter model’s load' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Datos', en: 'Data' },
              text: {
                es: 'Placa de ancho $W = 100$ mm, agujero central $d = 20$ mm, espesor $t = 5$ mm, fuerza total de tracción $F = 10\\,000$ N.',
                en: 'Plate width $W = 100$ mm, central hole $d = 20$ mm, thickness $t = 5$ mm, total tensile force $F = 10,000$ N.',
              },
            },
            {
              title: { es: 'Referencia a mano (modelo completo)', en: 'Hand reference (full model)' },
              text: { es: 'Tensión nominal en la sección neta, la que atraviesa el agujero:', en: 'Nominal stress on the net section, the one through the hole:' },
              tex: '\\sigma_{\\text{net}} = \\frac{F}{(W-d)\\,t} = \\frac{10\\,000}{(100-20)\\times 5} = 25\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Qué parte de la carga va al cuarto', en: 'Which share of the load goes to the quarter' },
              text: {
                es: 'El corte longitudinal (a lo largo de la carga) divide el ancho en dos: el borde cargado del cuarto tiene $W/2$ de ancho y lleva **$F/2 = 5000$ N**. El corte transversal no divide la fuerza: separa las dos mitades que tiran en sentidos opuestos, y el plano de simetría hace de «apoyo».',
                en: 'The longitudinal cut (along the load) splits the width in two: the quarter’s loaded edge is $W/2$ wide and carries **$F/2 = 5000$ N**. The transverse cut does not split the force: it separates the two halves pulling in opposite directions, and the symmetry plane acts as the “support”.',
              },
            },
            {
              title: { es: 'Comprobación en el cuarto', en: 'Check on the quarter' },
              text: {
                es: 'Sección neta del cuarto: $(W-d)/2 \\cdot t = 40 \\times 5 = 200$ mm². Tensión nominal: $5000/200 = 25$ MPa, igual que en el modelo completo. La reacción total en la cara de simetría transversal debe ser 5000 N.',
                en: 'Quarter net section: $(W-d)/2 \\cdot t = 40 \\times 5 = 200$ mm². Nominal stress: $5000/200 = 25$ MPa, the same as the full model. The total reaction on the transverse symmetry face must be 5000 N.',
              },
            },
            {
              title: { es: 'El error del enunciado', en: 'The mistake in the hook' },
              text: {
                es: 'Aplicar los 10 000 N completos al borde del cuarto equivale a tirar de la placa entera con 20 000 N: la tensión sale el doble. Comprobar la reacción lo habría delatado.',
                en: 'Applying the full 10,000 N to the quarter’s edge is like pulling the whole plate with 20,000 N: the stress doubles. Checking the reaction would have caught it.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          lab: 'plate-hole',
          preset: { W: 100, d: 20, t: 5, F: 10000 },
          caption: {
            es: 'El laboratorio usa el modelo completo. Verifica que la tensión nominal neta sea 25 MPa y observa cuánto mayor es el pico en el borde del agujero. Una concentración en un agujero **real** es finita y converge al refinar la malla.',
            en: 'The lab uses the full model. Check that the net nominal stress is 25 MPa and see how much higher the peak at the hole edge is. A concentration at a **real** hole is finite and converges as you refine the mesh.',
          },
        },
        { kind: 'h', text: { es: 'Cuándo la simetría falla', en: 'When symmetry fails' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Cargas no simétricas:** viento lateral, una carga excéntrica, un cilindro hidráulico en un solo lado. Un recurso válido en análisis lineal: descomponer la carga en una parte simétrica y otra antisimétrica, resolver cada mitad con su condición y superponer. Si no lo dominas, modela completo.',
              en: '**Non-symmetric loads:** side wind, an eccentric load, a hydraulic cylinder on one side only. A valid trick in linear analysis: split the load into symmetric and antisymmetric parts, solve each half with its condition, and superpose. If you are not confident with it, model the whole part.',
            },
            {
              es: '**Modos de vibración y pandeo:** una estructura simétrica puede vibrar o pandear con una forma **antisimétrica**. Un modelo de media pieza con condición de simetría solo encuentra los modos simétricos y puede saltarse el primero, que es el peligroso.',
              en: '**Vibration and buckling modes:** a symmetric structure can vibrate or buckle in an **antisymmetric** shape. A half model with a symmetry condition only finds the symmetric modes and may miss the first one, which is the dangerous one.',
            },
            {
              es: '**Contacto o no linealidad que rompe la simetría:** una holgura en un solo apoyo, una soldadura de un solo lado.',
              en: '**Contact or nonlinearity that breaks symmetry:** a gap at only one support, a weld on one side only.',
            },
          ],
        },
        { kind: 'h', text: { es: 'Simplificar la geometría', en: 'Simplifying the geometry' } },
        {
          kind: 'p',
          text: {
            es: 'El modelo CAD de fabricación tiene logos grabados, chaflanes de 0.5 mm, roscas y agujeros pequeños. Para el análisis, cada uno cuesta elementos y puede dar picos falsos. La regla: **borra lo que no cambia la respuesta a tu pregunta**. Por el principio de Saint-Venant, un detalle pequeño solo altera las tensiones en una zona de tamaño parecido al suyo.',
            en: 'The manufacturing CAD model has engraved logos, 0.5 mm chamfers, threads and small holes. For the analysis each one costs elements and may produce false peaks. The rule: **delete what does not change the answer to your question**. By Saint-Venant’s principle, a small detail only changes stresses in a region about its own size.',
          },
        },
        {
          kind: 'figure',
          diagram: 'defeaturing',
          caption: {
            es: 'Lejos de la zona de interés, los detalles pequeños se pueden suprimir. En la zona de interés, se conservan.',
            en: 'Far from the region of interest, small details can be suppressed. In the region of interest, they stay.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Detalle', en: 'Detail' },
            { es: 'Si la pregunta es rigidez global', en: 'If the question is global stiffness' },
            { es: 'Si la pregunta es tensión en ese detalle', en: 'If the question is the stress at that detail' },
          ],
          rows: [
            [
              { es: 'Radio de acuerdo pequeño', en: 'Small fillet radius' },
              { es: 'Se puede suprimir', en: 'Can be suppressed' },
              { es: '**Conservar**: sin él, la esquina viva es una singularidad y la tensión no converge', en: '**Keep**: without it the sharp corner is a singularity and the stress never converges' },
            ],
            [
              { es: 'Logo, texto grabado', en: 'Logo, engraved text' },
              { es: 'Suprimir', en: 'Suppress' },
              { es: 'Suprimir salvo que esté en la zona más cargada', en: 'Suppress unless it sits in the most loaded region' },
            ],
            [
              { es: 'Agujero pequeño lejos de la carga', en: 'Small hole far from the load' },
              { es: 'Suprimir', en: 'Suppress' },
              { es: 'Conservar si está en el camino de carga', en: 'Keep if it is in the load path' },
            ],
            [
              { es: 'Rosca', en: 'Thread' },
              { es: 'Cilindro liso', en: 'Plain cylinder' },
              { es: 'Requiere un modelo local específico', en: 'Needs a dedicated local model' },
            ],
          ],
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'Simplifica en una **configuración** aparte del modelo CAD, suprimiendo operaciones, para no tocar el modelo de fabricación. Para la simetría, corta la pieza en esa configuración y aplica la sujeción de simetría a las caras cortadas. SimulationXpress no tiene sujeción de simetría: necesitas el complemento Simulation.',
            en: 'Simplify in a separate **configuration** of the CAD model, suppressing features, so the manufacturing model stays intact. For symmetry, cut the part in that configuration and apply the symmetry fixture to the cut faces. SimulationXpress has no symmetry fixture: you need the Simulation add-in.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Modelo con simetría', en: 'Model with symmetry' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Crea una configuración simplificada y córtala', en: 'Create a simplified configuration and cut it' },
              text: {
                es: 'Suprime los detalles que no afectan a la pregunta y corta la pieza por los planos de simetría con un corte extruido.',
                en: 'Suppress the details that do not affect the question and cut the part along the symmetry planes with an extruded cut.',
              },
            },
            {
              title: { es: 'Aplica la condición de simetría', en: 'Apply the symmetry condition' },
              path: { es: ['Sujeciones', 'Sujeciones avanzadas', 'Simetría'], en: ['Fixtures', 'Advanced Fixtures', 'Symmetry'] },
              text: {
                es: 'Selecciona las caras planas del corte. En un modelo de láminas, la simetría se aplica a las aristas del corte.',
                en: 'Select the flat faces of the cut. In a shell model, symmetry is applied to the cut edges.',
              },
            },
            {
              title: { es: 'Aplica solo la fracción de carga que corresponde', en: 'Apply only the share of the load that belongs to it' },
              path: { es: ['Cargas externas', 'Fuerza'], en: ['External Loads', 'Force'] },
              text: {
                es: 'Si la carga es una fuerza total, divídela según cuántos cortes atraviesan la superficie cargada. Si es una presión, se aplica la misma presión: el área ya está recortada.',
                en: 'If the load is a total force, divide it by how many cuts pass through the loaded surface. If it is a pressure, apply the same pressure: the area is already cut.',
              },
            },
            {
              title: { es: 'Comprueba la reacción en las caras de simetría', en: 'Check the reaction on the symmetry faces' },
              text: {
                es: 'Después de resolver, lista las fuerzas de reacción (en inglés, clic derecho en Results → **List Result Force**) y compara con la fracción de carga aplicada.',
                en: 'After solving, list the reaction forces (right-click Results → **List Result Force**) and compare them with the share of load you applied.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: carga entera en el modelo recortado', en: 'Common mistake: the whole load on the cut model' },
          text: {
            es: 'Es el error del enunciado: aplicar la fuerza total al medio o cuarto de modelo. Se detecta en segundos sumando las reacciones. El otro error clásico es borrar el radio de acuerdo de la zona crítica «para simplificar» y luego reportar el pico de una esquina viva, que crece sin límite al refinar la malla: eso es una singularidad, no una concentración.',
            en: 'It is the hook’s mistake: applying the total force to the half or quarter model. You catch it in seconds by adding up the reactions. The other classic mistake is deleting the fillet in the critical zone “to simplify” and then reporting the peak at a sharp corner, which grows without bound as you refine the mesh: that is a singularity, not a concentration.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Una viga simplemente apoyada con carga en el centro: ¿puedes modelar la mitad? ¿Y si la carga está a un tercio de la luz? ¿Y si buscas su primer modo de pandeo lateral? Resuelve después el [ejercicio del cuarto de placa](/exercises/c7-quarter-plate).',
            en: 'A simply supported beam with a central load: can you model half? What if the load is at a third of the span? What if you are looking for its first lateral buckling mode? Then solve the [quarter plate exercise](/exercises/c7-quarter-plate).',
          },
        },
        { kind: 'quiz', quiz: 'c7-quiz' },
      ],
      recap: [
        { es: 'Geometría, material, cargas y apoyos deben ser simétricos a la vez.', en: 'Geometry, material, loads and supports must all be symmetric together.' },
        { es: 'La condición de simetría anula el desplazamiento normal al plano (y los giros fuera del plano en láminas y vigas).', en: 'The symmetry condition sets displacement normal to the plane to zero (and out-of-plane rotations on shells and beams).' },
        { es: 'Divide la fuerza según los cortes que atraviesan la superficie cargada y verifica con las reacciones.', en: 'Divide the force by the cuts that pass through the loaded surface, and verify with the reactions.' },
        { es: 'La simetría falla con cargas no simétricas y con modos antisimétricos de vibración o pandeo.', en: 'Symmetry fails with non-symmetric loads and with antisymmetric vibration or buckling modes.' },
        { es: 'Simplifica lo que no cambia la respuesta; conserva los radios en la zona donde buscas la tensión.', en: 'Simplify what does not change the answer; keep fillets where you are after the stress.' },
      ],
      deepen: [
        { moduleId: 'meshing', lessonId: 'geometry-defeaturing' },
        { moduleId: 'statics', lessonId: 'stress-singularities' },
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
      ],
    },
  ],
}
