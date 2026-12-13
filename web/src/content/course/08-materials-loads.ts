import type { Module, VideoRef } from '../types'

/**
 * Course module 8 - Materials and loads.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 */
const video: VideoRef = {
  provider: 'youtube',
  id: '8HeA8G-GjOQ',
  title: 'Como simular las cargas que puede soportar una pieza en SolidWorks | INNOVATECH',
  channel: 'INNOVATECH',
  lang: 'es',
  summary: {
    es: 'Observa cómo se asigna el material y cómo se aplican las cargas. Para cada decisión, pregúntate: ¿la carga real está concentrada o distribuida?, ¿el apoyo real es tan rígido como el modelado?, ¿las unidades del material son las correctas?',
    en: 'Watch how the material is assigned and how loads are applied. For each decision, ask: is the real load concentrated or distributed? Is the real support as stiff as the modelled one? Are the material’s units right?',
  },
}

export const materialsLoads: Module = {
  id: 'materials-loads',
  track: 'course',
  number: 8,
  title: { es: 'Materiales y cargas', en: 'Materials and loads' },
  summary: {
    es: 'Datos elásticos y su fuente; isotropía y anisotropía; cargas puntuales, distribuidas y de presión con su resultante; apoyos reales frente a ideales y cuánto cambia el resultado con cada decisión.',
    en: 'Elastic data and their source; isotropy and anisotropy; point, distributed and pressure loads with their resultant; real versus ideal supports, and how much the result changes with each decision.',
  },
  icon: 'load',
  competencies: ['C2', 'C4', 'C5'],
  criterion: {
    es: '**Comparas dos idealizaciones** de material, carga o apoyo y explicas por qué sus resultados difieren.',
    en: 'You can **compare two idealizations** of material, load or support and explain why their results differ.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Por qué el material, las cargas y los apoyos deciden el resultado más que la malla, y cómo se evalúa este módulo.',
        en: 'Why material, loads and supports decide the result more than the mesh does, and how this module is assessed.',
      },
      minutes: 12,
      hook: {
        es: 'Dos estudiantes simulan el mismo soporte con la misma malla. Uno obtiene 0.25 mm de flecha y el otro 1.0 mm. Ninguno cometió un error de software. ¿Cómo es posible?',
        en: 'Two students simulate the same support with the same mesh. One gets 0.25 mm of deflection and the other 1.0 mm. Neither made a software mistake. How is that possible?',
      },
      objectives: [
        { es: 'Reconocer que material, carga y apoyo son decisiones de modelado con incertidumbre propia.', en: 'Recognise that material, load and support are modelling decisions with their own uncertainty.' },
        { es: 'Conocer el criterio de logro y la evidencia que lo demuestra.', en: 'Know the achievement criterion and the evidence that demonstrates it.' },
      ],
      prerequisites: [
        {
          es: 'El [Módulo 7](/learn/idealization/overview): justificar la idealización geométrica.',
          en: '[Module 7](/learn/idealization/overview): justifying the geometric idealization.',
        },
      ],
      keyTerms: ['hookes-law', 'boundary-condition', 'load-resultant', 'sensitivity-analysis'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La malla se puede refinar hasta que el error numérico sea pequeño. El material, las cargas y los apoyos, no: son **datos que tú decides** y cada uno trae su incertidumbre. Un error de unidades en $E$ cambia la rigidez mil veces; un apoyo empotrado en lugar de articulado puede cambiar la flecha cuatro veces. Ninguna malla corrige eso.',
            en: 'The mesh can be refined until the numerical error is small. Material, loads and supports cannot: they are **inputs you decide**, and each comes with its own uncertainty. A units error in $E$ changes stiffness a thousandfold; a fixed support instead of a pinned one can change the deflection fourfold. No mesh fixes that.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'p',
          text: {
            es: 'El video está en español. Úsalo como guía de la interfaz; las decisiones que necesitas justificar se explican en las lecciones.',
            en: 'The video is in Spanish. Use it as a guide to the interface; the decisions you need to justify are explained in the lessons.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Comparas dos idealizaciones** de material, carga o apoyo y explicas por qué sus resultados difieren.',
            en: 'You can **compare two idealizations** of material, load or support and explain why their results differ.',
          },
        },
        { kind: 'h', text: { es: 'Un caso de la agroindustria', en: 'A case from agro-industry' } },
        {
          kind: 'p',
          text: {
            es: 'En una planta empacadora de palta en La Libertad, una motobomba de unos 200 kg se monta sobre una viga de tubo cuadrado apoyada en dos ménsulas empernadas a un muro. La pregunta de ingeniería: **¿cómo influye el apoyo real en la rigidez?** Si la viga vibra o flecta demasiado, la bomba se desalinea. Modelar los extremos como empotrados o como articulados da respuestas que difieren un factor cuatro; la realidad está en medio. (Caso docente ilustrativo; no es un diseño certificado.)',
            en: 'In an avocado packing plant in La Libertad, a motor-pump of about 200 kg is mounted on a square-tube beam resting on two brackets bolted to a wall. The engineering question: **how does the real support affect stiffness?** If the beam vibrates or deflects too much, the pump goes out of alignment. Modelling the ends as fixed or as pinned gives answers that differ by a factor of four; reality lies in between. (Illustrative teaching case; not a certified design.)',
          },
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '[Datos del material](/learn/materials-loads/material-data): $E$, $\\nu$, densidad y fluencia, de dónde salen y la trampa GPa/MPa.',
              en: '[Material data](/learn/materials-loads/material-data): $E$, $\\nu$, density and yield, where they come from, and the GPa/MPa trap.',
            },
            {
              es: '[Isotropía y anisotropía](/learn/materials-loads/anisotropy): madera, laminados y piezas impresas en 3D.',
              en: '[Isotropy and anisotropy](/learn/materials-loads/anisotropy): wood, laminates and 3D-printed parts.',
            },
            {
              es: '[Cargas y resultantes](/learn/materials-loads/loads-resultants): puntual, distribuida, presión, de apoyo y remota.',
              en: '[Loads and resultants](/learn/materials-loads/loads-resultants): point, distributed, pressure, bearing and remote.',
            },
            {
              es: '[Apoyos reales y sensibilidad](/learn/materials-loads/supports-sensitivity): cuánto cambia la respuesta con cada decisión.',
              en: '[Real supports and sensitivity](/learn/materials-loads/supports-sensitivity): how much the answer changes with each decision.',
            },
          ],
        },
      ],
      recap: [
        { es: 'El refinamiento de malla no corrige errores de material, carga o apoyo.', en: 'Mesh refinement does not fix material, load or support errors.' },
        { es: 'Cada dato de entrada se registra con su unidad y su fuente.', en: 'Every input is recorded with its unit and its source.' },
        { es: 'Comparar dos idealizaciones y explicar la diferencia es el criterio de logro.', en: 'Comparing two idealizations and explaining the difference is the achievement criterion.' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'material-data',
      title: { es: 'Datos del material: E, ν, densidad y fluencia', en: 'Material data: E, ν, density and yield' },
      summary: {
        es: 'Qué propiedades necesita un estudio estático lineal, de dónde sacarlas, cómo registrar su fuente y por qué un error GPa/MPa multiplica la flecha por mil sin cambiar la tensión.',
        en: 'Which properties a linear static study needs, where to get them, how to record their source, and why a GPa/MPa error multiplies the deflection by a thousand without changing the stress.',
      },
      minutes: 25,
      hook: {
        es: 'Tu voladizo de acero da una flecha de 800 mm y una tensión de 60 MPa. La tensión coincide con tu cálculo a mano. ¿Está bien el modelo?',
        en: 'Your steel cantilever gives a deflection of 800 mm and a stress of 60 MPa. The stress matches your hand calculation. Is the model right?',
      },
      objectives: [
        { es: 'Identificas qué propiedades necesita un análisis estático lineal y para qué se usa cada una.', en: 'You identify which properties a linear static analysis needs and what each is used for.' },
        { es: 'Registras la fuente y las unidades de cada propiedad.', en: 'You record the source and units of each property.' },
        { es: 'Detectas un error de unidades en $E$ con una comprobación de orden de magnitud.', en: 'You detect a units error in $E$ with an order-of-magnitude check.' },
        { es: 'Calculas cómo cambia la flecha al cambiar de material.', en: 'You calculate how the deflection changes when the material changes.' },
      ],
      prerequisites: [
        { es: 'Ley de Hooke $\\sigma = E\\varepsilon$ y coeficiente de Poisson, del [Módulo 2](/learn/review/overview).', en: 'Hooke’s law $\\sigma = E\\varepsilon$ and Poisson’s ratio, from [Module 2](/learn/review/overview).' },
        { es: 'El voladizo de referencia: $\\delta = 0.800$ mm, $\\sigma = 60$ MPa.', en: 'The reference cantilever: $\\delta = 0.800$ mm, $\\sigma = 60$ MPa.' },
      ],
      keyTerms: ['hookes-law', 'poissons-ratio', 'yield-criterion', 'input-uncertainty', 'linear-static-analysis'],
      exercises: ['c8-units-trap'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un estudio estático **elástico lineal** supone que la tensión es proporcional a la deformación y que, al quitar la carga, la pieza vuelve a su forma. Para un material isótropo eso se describe con solo dos números, $E$ y $\\nu$. Los demás datos sirven para otras cosas:',
            en: 'A **linear elastic** static study assumes stress is proportional to strain and that the part returns to its shape when unloaded. For an isotropic material that takes just two numbers, $E$ and $\\nu$. The other data serve other purposes:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Propiedad', en: 'Property' },
            { es: 'Para qué la usa el estudio', en: 'What the study uses it for' },
            { es: 'Si está mal…', en: 'If it is wrong…' },
          ],
          rows: [
            [
              { es: 'Módulo de elasticidad $E$', en: 'Elastic modulus $E$' },
              { es: 'Rigidez: desplazamientos', en: 'Stiffness: displacements' },
              { es: 'Desplazamientos escalan con $1/E$', en: 'Displacements scale with $1/E$' },
            ],
            [
              { es: 'Coeficiente de Poisson $\\nu$', en: 'Poisson’s ratio $\\nu$' },
              { es: 'Contracción lateral, estados 2D/3D', en: 'Lateral contraction, 2D/3D states' },
              { es: 'Efecto pequeño en piezas esbeltas; mayor en placas y zonas restringidas', en: 'Small effect on slender parts; larger in plates and restrained zones' },
            ],
            [
              { es: 'Densidad $\\rho$', en: 'Density $\\rho$' },
              { es: 'Peso propio, masa (y luego frecuencias)', en: 'Self-weight, mass (and later frequencies)' },
              { es: 'Si falta, la gravedad no hace nada y no hay aviso', en: 'If missing, gravity does nothing and there is no warning' },
            ],
            [
              { es: 'Límite de fluencia $S_y$', en: 'Yield strength $S_y$' },
              { es: 'No entra en el cálculo lineal; solo en el factor de seguridad', en: 'Not used in the linear solve; only in the factor of safety' },
              { es: 'El factor de seguridad sale mal, pero las tensiones no cambian', en: 'The factor of safety is wrong, but stresses do not change' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'El límite de la hipótesis lineal', en: 'The limit of the linear assumption' },
          text: {
            es: 'Si la tensión calculada supera $S_y$ en una zona amplia (no en un pico singular), el resultado lineal ya no es válido: el material fluyó y haría falta un análisis no lineal. El estudio lineal **no te avisa**: te da números igual.',
            en: 'If the computed stress exceeds $S_y$ over a broad region (not at a singular peak), the linear result is no longer valid: the material has yielded and a nonlinear analysis would be needed. The linear study **does not warn you**: it gives you numbers anyway.',
          },
        },
        { kind: 'h', text: { es: 'De dónde salen los datos', en: 'Where the data come from' } },
        {
          kind: 'table',
          head: [
            { es: 'Material (valores típicos)', en: 'Material (typical values)' },
            { es: '$E$ (MPa)', en: '$E$ (MPa)' },
            { es: '$\\nu$', en: '$\\nu$' },
            { es: '$\\rho$ (kg/m³)', en: '$\\rho$ (kg/m³)' },
            { es: '$S_y$ (MPa)', en: '$S_y$ (MPa)' },
          ],
          rows: [
            [
              { es: 'Acero estructural ASTM A36', en: 'Structural steel ASTM A36' },
              { es: '200 000', en: '200,000' },
              { es: '0.26–0.30', en: '0.26–0.30' },
              { es: '7850', en: '7850' },
              { es: '250 (mínimo)', en: '250 (minimum)' },
            ],
            [
              { es: 'Aluminio 6061-T6', en: 'Aluminium 6061-T6' },
              { es: '69 000', en: '69,000' },
              { es: '0.33', en: '0.33' },
              { es: '2700', en: '2700' },
              { es: '≈ 276', en: '≈ 276' },
            ],
            [
              { es: 'Hierro fundido gris', en: 'Grey cast iron' },
              { es: '≈ 70 000–140 000 según grado', en: '≈ 70,000–140,000 by grade' },
              { es: '≈ 0.26', en: '≈ 0.26' },
              { es: '≈ 7200', en: '≈ 7200' },
              { es: 'Frágil: sin fluencia definida', en: 'Brittle: no defined yield' },
            ],
            [
              { es: 'PLA impreso en 3D', en: '3D-printed PLA' },
              { es: '≈ 2000–3500 según impresión', en: '≈ 2000–3500 depending on printing' },
              { es: '≈ 0.35', en: '≈ 0.35' },
              { es: '≈ 1240 (macizo)', en: '≈ 1240 (solid)' },
              { es: 'Depende de la orientación', en: 'Depends on orientation' },
            ],
          ],
          caption: {
            es: 'Órdenes de magnitud para estimar y detectar errores, no datos de diseño. Para diseñar, usa el certificado del proveedor, la norma del material o un manual citado, y **anota la fuente** en tu informe.',
            en: 'Orders of magnitude for estimating and catching errors, not design data. For design, use the supplier’s certificate, the material standard or a cited handbook, and **write down the source** in your report.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La biblioteca de SOLIDWORKS es cómoda, pero sus valores no son los de *tu* proveedor. Por ejemplo, algunos aceros de la biblioteca (como *Alloy Steel*, acero aleado) usan $E = 210\\,000$ MPa; con ese valor, el voladizo de referencia da $0.800 \\times 200/210 = 0.762$ mm, un 5 % menos que tu cálculo con 200 GPa. No es un error del programa: es otro dato de entrada.',
            en: 'The SOLIDWORKS library is convenient, but its values are not *your* supplier’s. For example, some library steels (such as *Alloy Steel*) use $E = 210,000$ MPa; with that value the reference cantilever gives $0.800 \\times 200/210 = 0.762$ mm, 5 % less than your calculation with 200 GPa. It is not a program error: it is a different input.',
          },
        },
        { kind: 'h', text: { es: 'La trampa GPa/MPa', en: 'The GPa/MPa trap' } },
        {
          kind: 'math',
          id: 'c8-units-modulus',
          name: { es: 'Conversión del módulo de elasticidad', en: 'Elastic modulus conversion' },
          tex: '200\\ \\mathrm{GPa} = 200\\,000\\ \\mathrm{MPa} = 200\\,000\\ \\mathrm{N/mm^2} = 2\\times10^{11}\\ \\mathrm{N/m^2}',
          tags: ['units', 'material'],
          caption: {
            es: 'En el sistema N–mm–MPa, la densidad también cambia de forma: $7850\\ \\mathrm{kg/m^3} = 7.85\\times10^{-9}\\ \\mathrm{t/mm^3}$.',
            en: 'In the N–mm–MPa system, density changes form too: $7850\\ \\mathrm{kg/m^3} = 7.85\\times10^{-9}\\ \\mathrm{t/mm^3}$.',
          },
          vars: [
            { sym: 'E', desc: { es: 'Módulo de elasticidad del acero', en: 'Elastic modulus of steel' }, unit: '\\mathrm{MPa}' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'El error', en: 'The mistake' },
              text: {
                es: 'Lees «200 GPa» en una tabla y escribes 200 en un campo que está en MPa (N/mm²). El módulo queda 1000 veces menor.',
                en: 'You read “200 GPa” in a table and type 200 into a field that is in MPa (N/mm²). The modulus ends up 1000 times smaller.',
              },
            },
            {
              title: { es: 'Efecto en la flecha', en: 'Effect on the deflection' },
              text: { es: 'El desplazamiento escala con $1/E$:', en: 'Displacement scales with $1/E$:' },
              tex: '\\delta = \\frac{100 \\times 200^3}{3 \\times 200 \\times 1666.67} = 800\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Efecto en la tensión', en: 'Effect on the stress' },
              text: {
                es: 'Ninguno. En una pieza isostática (las reacciones salen solo del equilibrio), $\\sigma = Mc/I$ no depende de $E$: sigue dando 60 MPa. Por eso el gráfico de tensiones parece correcto y el error pasa desapercibido.',
                en: 'None. In a statically determinate part (reactions come from equilibrium alone), $\\sigma = Mc/I$ does not depend on $E$: it still gives 60 MPa. That is why the stress plot looks right and the mistake slips through.',
              },
            },
            {
              title: { es: 'Cómo lo detectas', en: 'How you catch it' },
              text: {
                es: 'Orden de magnitud: una flecha de 800 mm en una pieza de 200 mm es cuatro veces su longitud. Ningún análisis de pequeños desplazamientos puede ser válido así. Mira **siempre** el desplazamiento máximo y compáralo con el tamaño de la pieza.',
                en: 'Order of magnitude: an 800 mm deflection on a 200 mm part is four times its length. No small-displacement analysis can be valid like that. **Always** look at the maximum displacement and compare it with the part size.',
              },
            },
          ],
        },
        {
          kind: 'lab',
          lab: 'cantilever',
          preset: { F: 100, L: 200, b: 20, h: 10, E: 200 },
          caption: {
            es: 'El laboratorio arranca con $E = 200$ MPa, el error del enunciado. Observa la flecha y la tensión. Luego corrige a 200 000 MPa y prueba 69 000 MPa (aluminio): ¿cuánto cambia cada resultado?',
            en: 'The lab starts with $E = 200$ MPa, the hook’s mistake. Look at the deflection and the stress. Then correct it to 200,000 MPa and try 69,000 MPa (aluminium): how much does each result change?',
          },
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'El cuadro de diálogo de materiales muestra las propiedades en el sistema de unidades que elijas en su lista de unidades; si están en N/m² (Pa), verás números del orden de $10^{11}$. Cámbialo a MPa para leer valores comparables con tus cálculos. Si el material de tu proveedor no está, crea un **material personalizado** copiando uno de la biblioteca a la biblioteca de materiales personalizados y editando sus valores; los materiales de la biblioteca original no se editan.',
            en: 'The material dialog shows properties in whatever unit system you pick in its units list; if they are in N/m² (Pa), you will see numbers of order $10^{11}$. Switch to MPa to read values comparable with your calculations. If your supplier’s material is not there, create a **custom material** by copying a library material into the custom materials library and editing its values; the original library materials cannot be edited.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Asignar y revisar el material', en: 'Assigning and checking the material' },
          steps: [
            {
              title: { es: 'Abre el cuadro de materiales', en: 'Open the material dialog' },
              path: { es: ['Aplicar/Editar material'], en: ['Apply/Edit Material'] },
              tiers: ['standard', 'professional', 'premium'],
              text: {
                es: 'En el árbol del estudio, clic derecho sobre la pieza (o sobre la carpeta de piezas para aplicarlo a todas).',
                en: 'In the study tree, right-click the part (or the parts folder to apply it to all of them).',
              },
            },
            {
              title: { es: 'En SimulationXpress, usa el paso de material del asistente', en: 'In SimulationXpress, use the wizard’s material step' },
              tiers: ['xpress'],
              text: {
                es: 'El asistente tiene un paso dedicado al material que abre la misma biblioteca. Las demás comprobaciones de esta lista valen igual.',
                en: 'The wizard has a dedicated material step that opens the same library. The other checks in this list apply equally.',
              },
            },
            {
              title: { es: 'Elige el material de la biblioteca', en: 'Pick the material from the library' },
              path: { es: ['Materiales de SOLIDWORKS'], en: ['SOLIDWORKS Materials'] },
              text: {
                es: 'Expande la categoría (por ejemplo, acero) y selecciona el material más parecido al real.',
                en: 'Expand the category (for example, steel) and select the material closest to the real one.',
              },
            },
            {
              title: { es: 'Muestra las unidades en MPa', en: 'Show units in MPa' },
              path: { es: ['Unidades', 'SI - N/mm^2 (MPa)'], en: ['Units', 'SI - N/mm^2 (MPa)'] },
              text: {
                es: 'Lee el módulo elástico, el coeficiente de Poisson, la densidad y el límite elástico, y compáralos con tu fuente.',
                en: 'Read the elastic modulus, Poisson’s ratio, density and yield strength, and compare them with your source.',
              },
            },
            {
              title: { es: 'Si hace falta, crea un material personalizado', en: 'If needed, create a custom material' },
              tiers: ['standard', 'professional', 'premium'],
              text: {
                es: 'Copia el material más parecido a la biblioteca de materiales personalizados, edita sus propiedades con los datos de tu proveedor y escribe la fuente en su descripción.',
                en: 'Copy the closest material into the custom materials library, edit its properties with your supplier’s data, and write the source in its description.',
              },
            },
            {
              title: { es: 'Registra el material en tu ficha de hipótesis', en: 'Record the material in your assumptions sheet' },
              text: {
                es: 'Nombre, $E$, $\\nu$, $\\rho$, $S_y$, unidades y fuente. Si usaste la biblioteca, dilo.',
                en: 'Name, $E$, $\\nu$, $\\rho$, $S_y$, units and source. If you used the library, say so.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: confiar en que la tensión «se ve bien»', en: 'Common mistake: trusting that the stress “looks right”' },
          text: {
            es: 'En piezas isostáticas, un $E$ mil veces menor da tensiones correctas y desplazamientos absurdos. El informe dice «GPa y MPa pueden modificar la rigidez en tres órdenes de magnitud»: revisa siempre el desplazamiento máximo frente al tamaño de la pieza, y anota la unidad junto a cada dato.',
            en: 'In statically determinate parts, an $E$ a thousand times too small gives correct stresses and absurd displacements. The report warns that “GPa and MPa can change stiffness by three orders of magnitude”: always check the maximum displacement against the part size, and write the unit next to every input.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Busca la ficha técnica de un acero que se venda en Perú (por ejemplo, una plancha ASTM A36) y anota $E$, $\\nu$, $\\rho$ y $S_y$ con su fuente. Compáralos con el material de la biblioteca de SOLIDWORKS que usarías: ¿qué diferencia porcentual hay en $E$ y en $S_y$? Luego resuelve el [ejercicio de la trampa de unidades](/exercises/c8-units-trap).',
            en: 'Find the datasheet of a steel sold in Peru (for example, an ASTM A36 plate) and write down $E$, $\\nu$, $\\rho$ and $S_y$ with their source. Compare them with the SOLIDWORKS library material you would use: what is the percentage difference in $E$ and in $S_y$? Then solve the [units trap exercise](/exercises/c8-units-trap).',
          },
        },
      ],
      recap: [
        { es: 'Estático lineal isótropo: $E$ y $\\nu$ para la rigidez; $\\rho$ para el peso; $S_y$ solo para el factor de seguridad.', en: 'Linear static isotropic: $E$ and $\\nu$ for stiffness; $\\rho$ for weight; $S_y$ only for the factor of safety.' },
        { es: '200 GPa = 200 000 MPa. Un error de unidades en $E$ escala los desplazamientos por mil.', en: '200 GPa = 200,000 MPa. A units error in $E$ scales displacements by a thousand.' },
        { es: 'En piezas isostáticas la tensión no depende de $E$: revisa siempre el desplazamiento.', en: 'In statically determinate parts stress does not depend on $E$: always check the displacement.' },
        { es: 'Registra fuente y unidad de cada propiedad; la biblioteca no es tu proveedor.', en: 'Record source and unit for every property; the library is not your supplier.' },
      ],
      deepen: [
        { moduleId: 'mechanics', lessonId: 'hookes-law' },
        { moduleId: 'validation', lessonId: 'sources-of-error' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'anisotropy',
      title: { es: 'Isotropía y anisotropía', en: 'Isotropy and anisotropy' },
      summary: {
        es: 'Por qué la madera, los laminados de fibra y las piezas impresas en 3D no se comportan igual en todas las direcciones, cómo estimar el efecto con la regla de las mezclas y por qué von Mises no es un criterio universal.',
        en: 'Why wood, fibre laminates and 3D-printed parts do not behave the same in every direction, how to estimate the effect with the rule of mixtures, and why von Mises is not a universal criterion.',
      },
      minutes: 25,
      hook: {
        es: 'Imprimes en 3D un soporte que resiste bien en la prueba de banco. Lo vuelves a imprimir «parado» para ahorrar material de soporte y se parte con la mitad de carga. Mismo material, misma geometría: ¿qué cambió?',
        en: 'You 3D-print a bracket that holds well on the test bench. You reprint it “standing up” to save support material and it snaps at half the load. Same material, same geometry: what changed?',
      },
      objectives: [
        { es: 'Distingues un material isótropo de uno ortótropo y das ejemplos de cada uno.', en: 'You tell an isotropic from an orthotropic material and give examples of each.' },
        { es: 'Estimas $E_1$ y $E_2$ de una lámina unidireccional con la regla de las mezclas.', en: 'You estimate $E_1$ and $E_2$ of a unidirectional lamina with the rule of mixtures.' },
        { es: 'Justificas cuándo modelar un material como isótropo es aceptable y cuándo no.', en: 'You justify when modelling a material as isotropic is acceptable and when it is not.' },
        { es: 'Explicas por qué von Mises no sirve para materiales frágiles ni compuestos.', en: 'You explain why von Mises does not apply to brittle or composite materials.' },
      ],
      prerequisites: [
        { es: 'La lección anterior: [datos del material](/learn/materials-loads/material-data).', en: 'The previous lesson: [material data](/learn/materials-loads/material-data).' },
      ],
      keyTerms: ['orthotropic-material', 'constitutive-matrix', 'von-mises-stress', 'yield-criterion'],
      exercises: ['c8-orthotropic-strip'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un metal laminado o forjado tiene granos pequeños orientados al azar: a escala de pieza, sus propiedades son prácticamente las mismas en cualquier dirección. Es **isótropo**, y $E$ y $\\nu$ bastan. Un material con una **estructura interna orientada** (fibras, vetas, capas) no lo es: su rigidez y su resistencia dependen de hacia dónde lo cargues.',
            en: 'A rolled or forged metal has small randomly oriented grains: at part scale its properties are practically the same in every direction. It is **isotropic**, and $E$ and $\\nu$ are enough. A material with an **oriented internal structure** (fibres, grain, layers) is not: its stiffness and strength depend on which way you load it.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c8-orthotropy',
          caption: {
            es: 'Izquierda: lámina de fibra unidireccional, mucho más rígida a lo largo de las fibras. Derecha: pieza impresa por capas, cuyas uniones entre capas (dirección Z) son el punto débil.',
            en: 'Left: a unidirectional fibre lamina, much stiffer along the fibres. Right: a layer-printed part, whose bonds between layers (Z direction) are the weak point.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: 'Direcciones', en: 'Directions' },
            { es: 'Diferencia típica', en: 'Typical difference' },
          ],
          rows: [
            [
              { es: 'Madera (pino)', en: 'Wood (pine)' },
              { es: 'Longitudinal (veta), radial, tangencial', en: 'Longitudinal (grain), radial, tangential' },
              { es: '$E$ transversal del orden de 1/10–1/20 del longitudinal', en: 'Transverse $E$ of the order of 1/10–1/20 of the longitudinal' },
            ],
            [
              { es: 'Laminado de fibra de vidrio o carbono', en: 'Glass or carbon fibre laminate' },
              { es: 'A lo largo y a través de la fibra, por capa', en: 'Along and across the fibre, per ply' },
              { es: 'Factor 5–15 entre $E_1$ y $E_2$ en una capa unidireccional', en: 'Factor 5–15 between $E_1$ and $E_2$ in a unidirectional ply' },
            ],
            [
              { es: 'Pieza impresa en 3D (FDM)', en: '3D-printed part (FDM)' },
              { es: 'En el plano de capa (X–Y) y entre capas (Z)', en: 'In the layer plane (X–Y) and between layers (Z)' },
              { es: 'Rigidez algo menor en Z; **resistencia** en Z claramente menor y muy dependiente del proceso', en: 'Somewhat lower stiffness in Z; clearly lower **strength** in Z, strongly process-dependent' },
            ],
          ],
          caption: {
            es: 'Valores orientativos. La respuesta del enunciado: al imprimir «parado», la carga pasó a tirar de las uniones entre capas.',
            en: 'Indicative values. The answer to the hook: printing “standing up”, the load ended up pulling on the bonds between layers.',
          },
        },
        { kind: 'h', text: { es: 'Una referencia analítica: la regla de las mezclas', en: 'An analytical reference: the rule of mixtures' } },
        {
          kind: 'math',
          id: 'c8-rule-of-mixtures',
          name: { es: 'Regla de las mezclas (lámina unidireccional)', en: 'Rule of mixtures (unidirectional lamina)' },
          tex: 'E_1 = V_f E_f + (1-V_f)\\,E_m, \\qquad \\frac{1}{E_2} = \\frac{V_f}{E_f} + \\frac{1-V_f}{E_m}',
          tags: ['composite', 'orthotropic', 'material'],
          caption: {
            es: 'A lo largo de la fibra, fibra y matriz trabajan «en paralelo»; a través, «en serie». Es una estimación de primer orden: $E_2$ real suele quedar algo por encima de esta cota.',
            en: 'Along the fibre, fibre and matrix work “in parallel”; across it, “in series”. A first-order estimate: the real $E_2$ is usually somewhat above this bound.',
          },
          vars: [
            { sym: 'E_1,\\ E_2', desc: { es: 'Módulos a lo largo y a través de la fibra', en: 'Moduli along and across the fibre' }, unit: '\\mathrm{MPa}' },
            { sym: 'E_f,\\ E_m', desc: { es: 'Módulos de la fibra y de la matriz', en: 'Fibre and matrix moduli' }, unit: '\\mathrm{MPa}' },
            { sym: 'V_f', desc: { es: 'Fracción volumétrica de fibra', en: 'Fibre volume fraction' }, unit: '-' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Datos (ilustrativos)', en: 'Data (illustrative)' },
              text: {
                es: 'Fibra de vidrio $E_f = 72\\,000$ MPa, resina epoxi $E_m = 3500$ MPa, $V_f = 0.5$.',
                en: 'Glass fibre $E_f = 72,000$ MPa, epoxy resin $E_m = 3500$ MPa, $V_f = 0.5$.',
              },
            },
            {
              title: { es: 'A lo largo de la fibra', en: 'Along the fibre' },
              text: { es: 'La fibra domina:', en: 'The fibre dominates:' },
              tex: 'E_1 = 0.5 \\times 72\\,000 + 0.5 \\times 3500 = 37\\,750\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'A través de la fibra', en: 'Across the fibre' },
              text: { es: 'La matriz blanda domina:', en: 'The soft matrix dominates:' },
              tex: 'E_2 = \\left(\\frac{0.5}{72\\,000} + \\frac{0.5}{3500}\\right)^{-1} = 6676\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Consecuencia', en: 'Consequence' },
              text: {
                es: '$E_1/E_2 \\approx 5.7$. Una tira de este material usada como voladizo flecta 5.7 veces más si las fibras van a lo ancho que si van a lo largo. Si la modelaras isótropa con un $E$ «promedio», te equivocarías en ambas direcciones.',
                en: '$E_1/E_2 \\approx 5.7$. A strip of this material used as a cantilever deflects 5.7 times more if the fibres run across it than along it. Modelled as isotropic with an “average” $E$, you would be wrong in both directions.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: '¿Cuándo es aceptable modelarlo isótropo?', en: 'When is modelling it as isotropic acceptable?' },
          text: {
            es: 'Cuando la carga actúa esencialmente en una sola dirección del material y usas el módulo **de esa dirección**; por ejemplo, una viga de madera cargada a lo largo de la veta. No es aceptable si hay cargas en varias direcciones, si te interesa la resistencia entre capas, o si la orientación cambia dentro de la pieza.',
            en: 'When the load acts essentially along one material direction and you use the modulus **for that direction**; for example, a timber beam loaded along the grain. It is not acceptable with loads in several directions, if you care about strength between layers, or if the orientation varies within the part.',
          },
        },
        { kind: 'h', text: { es: 'Von Mises no es universal', en: 'Von Mises is not universal' } },
        {
          kind: 'p',
          text: {
            es: 'El color por defecto de los resultados es la tensión de **von Mises**, un criterio de **fluencia** para metales dúctiles isótropos. En un material frágil (hierro fundido, concreto, vidrio) falla antes la tracción máxima, y la compresión resiste mucho más: conviene un criterio de tensión principal máxima o de Mohr–Coulomb. En un laminado, la falla depende de la dirección (fibra, matriz, entre capas): se usan criterios específicos de compuestos. En una pieza impresa, la resistencia entre capas manda.',
            en: 'The default results colour is the **von Mises** stress, a **yield** criterion for ductile isotropic metals. In a brittle material (cast iron, concrete, glass) the maximum tension fails first, and compression resists much more: a maximum principal stress or Mohr–Coulomb criterion is better. In a laminate, failure depends on direction (fibre, matrix, between plies): composite-specific criteria are used. In a printed part, the strength between layers governs.',
          },
        },
        {
          kind: 'lab',
          lab: 'thermal-1d',
          caption: {
            es: 'Abre la pestaña del criterio de falla y compara von Mises con un criterio para materiales frágiles en el mismo estado de tensiones. ¿Cuándo predicen falla en lugares o cargas distintas?',
            en: 'Open the failure-criterion tab and compare von Mises with a criterion for brittle materials under the same stress state. When do they predict failure at different places or loads?',
          },
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'En el cuadro de materiales, el tipo de modelo permite elegir entre elástico lineal **isótropo** y elástico lineal **ortótropo**; en el ortótropo introduces $E$, $\\nu$ y $G$ por dirección y debes orientar los ejes del material con una referencia de la pieza. Los compuestos por capas en láminas solo están en las licencias superiores (Premium). Si no tienes datos ortótropos fiables, es mejor un modelo isótropo con el módulo de la dirección crítica **y la limitación escrita** que un modelo ortótropo con números inventados.',
            en: 'In the material dialog, the model type lets you choose between linear elastic **isotropic** and linear elastic **orthotropic**; in the orthotropic model you enter $E$, $\\nu$ and $G$ per direction and must orient the material axes with a reference on the part. Layered composite shells are only in the higher licences (Premium). If you have no reliable orthotropic data, an isotropic model with the critical direction’s modulus **and the limitation written down** is better than an orthotropic model with made-up numbers.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: «PLA» de la biblioteca para una pieza impresa', en: 'Common mistake: library “PLA” for a printed part' },
          text: {
            es: 'Un valor de biblioteca o de ficha técnica de filamento suele venir de probetas ensayadas en la mejor dirección. Tu pieza tiene relleno parcial, paredes y capas: su rigidez efectiva puede ser bastante menor, y su resistencia en Z, mucho menor. Si la decisión importa, ensaya una probeta impresa con tus parámetros y en tu orientación (informe, p. 19: «datos experimentales representativos y sensibilidad»).',
            en: 'A library or filament datasheet value usually comes from specimens tested in the best direction. Your part has partial infill, walls and layers: its effective stiffness may be considerably lower, and its Z strength much lower. If the decision matters, test a specimen printed with your settings and in your orientation (report, p. 19: “representative experimental data and sensitivity”).',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Para la tira de vidrio/epoxi del ejemplo, ¿qué orientación de fibras elegirías para una ménsula cargada en la punta? ¿Y si la carga pudiera venir de dos direcciones perpendiculares? Resuelve después el [ejercicio de la tira ortótropa](/exercises/c8-orthotropic-strip).',
            en: 'For the example’s glass/epoxy strip, which fibre orientation would you choose for a bracket loaded at its tip? And if the load could come from two perpendicular directions? Then solve the [orthotropic strip exercise](/exercises/c8-orthotropic-strip).',
          },
        },
      ],
      recap: [
        { es: 'Isótropo: mismas propiedades en todas las direcciones; ortótropo: tres direcciones principales distintas.', en: 'Isotropic: same properties in every direction; orthotropic: three distinct principal directions.' },
        { es: 'Madera, laminados y piezas impresas son ortótropos; los metales, a escala de pieza, isótropos.', en: 'Wood, laminates and printed parts are orthotropic; metals, at part scale, isotropic.' },
        { es: 'La regla de las mezclas da $E_1$ y una cota de $E_2$; en vidrio/epoxi $E_1/E_2 \\approx 5.7$.', en: 'The rule of mixtures gives $E_1$ and a bound on $E_2$; for glass/epoxy $E_1/E_2 \\approx 5.7$.' },
        { es: 'Von Mises es para fluencia de metales dúctiles isótropos; no para frágiles ni compuestos.', en: 'Von Mises is for yield of ductile isotropic metals; not for brittle or composite materials.' },
      ],
      deepen: [
        { moduleId: 'mechanics', lessonId: 'failure-criteria' },
        { moduleId: 'mechanics', lessonId: 'hookes-law' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'loads-resultants',
      title: { es: 'Cargas y su resultante', en: 'Loads and their resultant' },
      summary: {
        es: 'Fuerza puntual, carga distribuida, presión, carga de apoyo y carga remota: cómo cambia la respuesta con la distribución aunque la resultante sea la misma, y cómo comprobar la resultante con las reacciones.',
        en: 'Point force, distributed load, pressure, bearing load and remote load: how the response changes with the distribution even when the resultant is the same, and how to check the resultant with the reactions.',
      },
      minutes: 30,
      hook: {
        es: 'Una motobomba de 2000 N sobre una viga de 1 m. ¿La modelas como una fuerza en el centro o repartida sobre la base de la bomba? La resultante es la misma; ¿la tensión también?',
        en: 'A 2000 N motor-pump on a 1 m beam. Do you model it as a force at the centre or spread over the pump’s base? The resultant is the same; is the stress?',
      },
      objectives: [
        { es: 'Eliges el tipo de carga que representa mejor la transferencia real de carga.', en: 'You choose the load type that best represents the real load transfer.' },
        { es: 'Calculas la resultante de una presión y la comparas con las reacciones del modelo.', en: 'You calculate a pressure’s resultant and compare it with the model’s reactions.' },
        { es: 'Comparas la flecha y la tensión de una carga puntual y una distribuida con la misma resultante.', en: 'You compare the deflection and stress of a point and a distributed load with the same resultant.' },
      ],
      prerequisites: [
        { es: 'Equilibrio y reacciones de vigas isostáticas, del [Módulo 2](/learn/review/overview).', en: 'Equilibrium and reactions of statically determinate beams, from [Module 2](/learn/review/overview).' },
      ],
      keyTerms: ['load-resultant', 'bearing-load', 'remote-load', 'reaction-force', 'stress-singularity', 'saint-venant-principle'],
      exercises: ['c8-pressure-resultant', 'c8-udl-vs-point'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Una carga real nunca actúa en un punto: se transmite por un área de contacto (una base, un perno, un rodamiento, el agua de un tanque). Al modelarla eliges **cómo se reparte**. Por el principio de Saint-Venant, lejos de la zona cargada solo importa la resultante; cerca de ella, la distribución lo es todo.',
            en: 'A real load never acts at a point: it is transmitted through a contact area (a base, a bolt, a bearing, the water in a tank). When you model it you choose **how it is spread**. By Saint-Venant’s principle, far from the loaded zone only the resultant matters; near it, the distribution is everything.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Tipo de carga', en: 'Load type' },
            { es: 'Representa', en: 'Represents' },
            { es: 'Cuidado con', en: 'Watch out for' },
          ],
          rows: [
            [
              { es: '**Fuerza en un punto o arista**', en: '**Force on a point or edge**' },
              { es: 'Una carga sobre un área pequeña comparada con la pieza', en: 'A load on an area that is small compared with the part' },
              { es: 'En un sólido, un punto cargado es una singularidad: la tensión local no converge', en: 'On a solid, a loaded point is a singularity: the local stress does not converge' },
            ],
            [
              { es: '**Fuerza total sobre una cara**', en: '**Total force on a face**' },
              { es: 'Una carga conocida en N repartida sobre la superficie de contacto', en: 'A known load in N spread over the contact surface' },
              { es: 'Si seleccionas varias caras, comprueba si el valor es por cara o total', en: 'If you select several faces, check whether the value is per face or total' },
            ],
            [
              { es: '**Presión**', en: '**Pressure**' },
              { es: 'Fluidos, grano, peso apoyado, en MPa', en: 'Fluids, grain, resting weight, in MPa' },
              { es: 'Resultante = presión × área (proyectada en la dirección de interés)', en: 'Resultant = pressure × area (projected along the direction of interest)' },
            ],
            [
              { es: '**Carga distribuida en una viga**', en: '**Distributed load on a beam**' },
              { es: 'Peso propio, plataforma, nieve, en N/mm', en: 'Self-weight, a deck, snow, in N/mm' },
              { es: 'Resultante = $w \\cdot L$', en: 'Resultant = $w \\cdot L$' },
            ],
            [
              { es: '**Carga de apoyo** (*bearing*)', en: '**Bearing load**' },
              { es: 'Un perno o eje que empuja un agujero', en: 'A pin or shaft pushing on a hole' },
              { es: 'Solo carga la mitad comprimida del agujero', en: 'Only loads the compressed half of the hole' },
            ],
            [
              { es: '**Carga remota**', en: '**Remote load**' },
              { es: 'Una fuerza aplicada lejos, por un componente que no modelas', en: 'A force applied far away, through a component you do not model' },
              { es: 'Genera también un momento: revisa el punto de aplicación', en: 'It also creates a moment: check the point of application' },
            ],
            [
              { es: '**Gravedad**', en: '**Gravity**' },
              { es: 'El peso propio', en: 'Self-weight' },
              { es: 'Necesita densidad; cambia la suma de reacciones', en: 'Needs density; changes the sum of reactions' },
            ],
          ],
          caption: {
            es: 'Informe, p. 7: «Comparar fuerza puntual, presión, carga distribuida y transferencia real; revisar resultantes».',
            en: 'Report, p. 7: “Compare point force, pressure, distributed load and real transfer; check resultants.”',
          },
        },
        {
          kind: 'math',
          id: 'c8-pressure-resultant',
          name: { es: 'Resultante de una presión uniforme', en: 'Resultant of a uniform pressure' },
          tex: 'R = \\int_A p\\,\\mathrm{d}A = p\\,A \\qquad \\left[\\mathrm{N} = \\mathrm{MPa} \\times \\mathrm{mm^2}\\right]',
          tags: ['loads', 'resultant', 'verification'],
          caption: {
            es: 'Sobre caras curvas, usa el área proyectada en la dirección que te interesa. Las reacciones del modelo deben sumar $R$.',
            en: 'On curved faces, use the area projected along the direction you care about. The model’s reactions must add up to $R$.',
          },
          vars: [
            { sym: 'R', desc: { es: 'Fuerza resultante', en: 'Resultant force' }, unit: '\\mathrm{N}' },
            { sym: 'p', desc: { es: 'Presión uniforme', en: 'Uniform pressure' }, unit: '\\mathrm{MPa}' },
            { sym: 'A', desc: { es: 'Área cargada', en: 'Loaded area' }, unit: '\\mathrm{mm^2}' },
          ],
        },
        { kind: 'h', text: { es: 'Ejemplo: misma resultante, distinta distribución', en: 'Example: same resultant, different distribution' } },
        {
          kind: 'figure',
          diagram: 'c8-load-distribution',
          caption: {
            es: 'Viga simplemente apoyada con la misma carga total $W$. Las reacciones son iguales; el momento y la flecha, no.',
            en: 'A simply supported beam with the same total load $W$. The reactions are equal; the moment and the deflection are not.',
          },
        },
        {
          kind: 'math',
          id: 'c8-ss-beam-point-udl',
          name: { es: 'Viga biapoyada: carga central frente a uniforme', en: 'Simply supported beam: central versus uniform load' },
          tex: '\\delta_{P} = \\frac{WL^3}{48EI},\\ M_{P} = \\frac{WL}{4} \\qquad\\qquad \\delta_{w} = \\frac{5WL^3}{384EI},\\ M_{w} = \\frac{WL}{8}',
          tags: ['beam', 'loads', 'verification'],
          caption: {
            es: 'Subíndice $P$: carga puntual $W$ en el centro. Subíndice $w$: carga uniforme con resultante $W$ en toda la luz.',
            en: 'Subscript $P$: point load $W$ at midspan. Subscript $w$: uniform load with resultant $W$ over the whole span.',
          },
          vars: [
            { sym: 'W', desc: { es: 'Carga total (resultante)', en: 'Total load (resultant)' }, unit: '\\mathrm{N}' },
            { sym: 'L', desc: { es: 'Luz entre apoyos', en: 'Span between supports' }, unit: '\\mathrm{mm}' },
            { sym: 'EI', desc: { es: 'Rigidez a flexión', en: 'Flexural rigidity' }, unit: '\\mathrm{N\\,mm^2}' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Datos de la viga de la bomba', en: 'The pump beam data' },
              text: {
                es: 'Tubo cuadrado 50 × 50 × 3 mm de acero, $L = 1000$ mm, $W = 2000$ N, $E = 200\\,000$ MPa. Inercia del tubo:',
                en: 'Steel square tube 50 × 50 × 3 mm, $L = 1000$ mm, $W = 2000$ N, $E = 200,000$ MPa. Tube second moment of area:',
              },
              tex: 'I = \\frac{50^4 - 44^4}{12} = 208\\,492\\ \\mathrm{mm^4}, \\qquad c = 25\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Carga puntual en el centro', en: 'Point load at midspan' },
              text: { es: 'Idealización 1: toda la bomba en un punto.', en: 'Idealization 1: the whole pump at one point.' },
              tex: '\\delta_P = \\frac{2000 \\times 1000^3}{48 \\times 200\\,000 \\times 208\\,492} = 0.999\\ \\mathrm{mm}, \\quad \\sigma_P = \\frac{(2000 \\times 1000/4)\\times 25}{208\\,492} = 60.0\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Carga uniforme en toda la luz', en: 'Uniform load over the whole span' },
              text: { es: 'Idealización 2: el otro extremo, la carga repartida en todo el largo.', en: 'Idealization 2: the other extreme, the load spread along the whole length.' },
              tex: '\\delta_w = \\frac{5 \\times 2000 \\times 1000^3}{384 \\times 200\\,000 \\times 208\\,492} = 0.624\\ \\mathrm{mm}, \\quad \\sigma_w = 30.0\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Comparación', en: 'Comparison' },
              text: {
                es: 'Mismas reacciones (1000 N en cada apoyo), pero la carga concentrada da el **doble de tensión** y un 60 % más de flecha. Una bomba con base de 400 mm queda **entre** ambos casos. Usar la puntual es conservador; usar la repartida en toda la luz puede no serlo.',
                en: 'Same reactions (1000 N at each support), but the concentrated load gives **twice the stress** and 60 % more deflection. A pump with a 400 mm base lies **between** both cases. Using the point load is conservative; spreading it over the whole span may not be.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'Verificación: la resultante en las reacciones', en: 'Verification: the resultant in the reactions' } },
        {
          kind: 'p',
          text: {
            es: 'Después de resolver, **lista las fuerzas de reacción** y compara su suma con la resultante de todas las cargas (incluida la gravedad si la activaste). Si la base de la bomba (400 × 300 mm) se carga con una presión de $2000/120\\,000 = 0.0167$ MPa, la suma de reacciones verticales debe ser 2000 N. Si sale 2.4 × 10⁸ N, escribiste 2000 en el campo de presión: el informe sugiere una tolerancia docente de balance de reacción ≤ 1 %.',
            en: 'After solving, **list the reaction forces** and compare their sum with the resultant of all loads (including gravity if you turned it on). If the pump base (400 × 300 mm) is loaded with a pressure of $2000/120,000 = 0.0167$ MPa, the vertical reactions must add up to 2000 N. If they come out as 2.4 × 10⁸ N, you typed 2000 into the pressure field: the report suggests a teaching tolerance of ≤ 1 % on the reaction balance.',
          },
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'SimulationXpress ofrece fuerza y presión. El complemento Simulation añade, entre otras, gravedad, carga de apoyo (*Bearing Load*) y carga remota (*Remote Load/Mass*), y permite listar reacciones.',
            en: 'SimulationXpress offers force and pressure. The Simulation add-in adds, among others, gravity, **Bearing Load** and **Remote Load/Mass**, and lets you list reactions.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Aplicar cargas y comprobar su resultante', en: 'Applying loads and checking their resultant' },
          steps: [
            {
              title: { es: 'Fuerza sobre una cara', en: 'Force on a face' },
              path: { es: ['Cargas externas', 'Fuerza'], en: ['External Loads', 'Force'] },
              tiers: ['standard', 'professional', 'premium'],
              text: {
                es: 'Elige la cara de contacto real (no un vértice). Para una dirección distinta de la normal, usa **Dirección seleccionada** y una arista o plano de referencia. Si seleccionas varias caras, revisa si el valor se aplica a cada una o en total.',
                en: 'Pick the real contact face (not a vertex). For a direction other than the normal, use **Selected direction** with a reference edge or plane. If you select several faces, check whether the value applies to each one or in total.',
              },
            },
            {
              title: { es: 'Presión', en: 'Pressure' },
              path: { es: ['Cargas externas', 'Presión'], en: ['External Loads', 'Pressure'] },
              tiers: ['standard', 'professional', 'premium'],
              text: {
                es: 'Comprueba la unidad de presión en el PropertyManager antes de escribir el valor, y calcula su resultante $p \\cdot A$.',
                en: 'Check the pressure unit in the PropertyManager before typing the value, and calculate its resultant $p \\cdot A$.',
              },
            },
            {
              title: { es: 'En SimulationXpress: paso de cargas', en: 'In SimulationXpress: the loads step' },
              tiers: ['xpress'],
              text: {
                es: 'El asistente permite añadir fuerza o presión sobre caras. Las mismas comprobaciones de unidad y resultante valen.',
                en: 'The wizard lets you add a force or a pressure on faces. The same unit and resultant checks apply.',
              },
            },
            {
              title: { es: 'Gravedad, carga de apoyo o remota, si representan mejor la realidad', en: 'Gravity, bearing or remote load, if they represent reality better' },
              tiers: ['standard', 'professional', 'premium'],
              text: {
                es: 'Se añaden desde el mismo menú de cargas externas. La gravedad exige que el material tenga densidad.',
                en: 'They are added from the same external loads menu. Gravity requires the material to have a density.',
              },
            },
            {
              title: { es: 'Lista las reacciones y compáralas con la resultante', en: 'List the reactions and compare them with the resultant' },
              tiers: ['standard', 'professional', 'premium'],
              text: {
                es: 'Tras ejecutar el estudio, clic derecho en la carpeta de resultados y elige listar la fuerza resultante (en inglés, **List Result Force**) con la opción de fuerza de reacción. Compara las sumas en X, Y y Z con tus cargas.',
                en: 'After running the study, right-click the Results folder and choose **List Result Force** with the reaction force option. Compare the X, Y and Z sums with your loads.',
              },
              note: {
                es: 'SimulationXpress no lista reacciones: en ese caso verifica con un cálculo a mano de la tensión nominal o la flecha.',
                en: 'SimulationXpress does not list reactions: in that case verify with a hand calculation of nominal stress or deflection.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: cargar un vértice y reportar su tensión', en: 'Common mistake: loading a vertex and reporting its stress' },
          text: {
            es: 'Una fuerza sobre un vértice o una arista de un sólido produce tensión infinita en teoría: al refinar, el pico crece sin límite. Eso es una **singularidad** creada por la idealización, no una concentración física. Aplica la carga sobre el área real de contacto; si debes usar un punto, no leas tensiones cerca de él (lee a una distancia del orden del tamaño de la zona cargada).',
            en: 'A force on a vertex or an edge of a solid produces infinite stress in theory: as you refine, the peak grows without bound. That is a **singularity** created by the idealization, not a physical concentration. Apply the load over the real contact area; if you must use a point, do not read stresses near it (read at a distance of the order of the loaded zone’s size).',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto', en: 'Challenge' },
          text: {
            es: 'Modela la viga de la bomba con la carga repartida solo sobre los 400 mm centrales (la base real). Antes de resolver, predice si la flecha quedará más cerca de 0.999 mm o de 0.624 mm. Luego resuelve los ejercicios de [resultante de presión](/exercises/c8-pressure-resultant) y [carga puntual frente a distribuida](/exercises/c8-udl-vs-point).',
            en: 'Model the pump beam with the load spread only over the central 400 mm (the real base). Before solving, predict whether the deflection will be closer to 0.999 mm or to 0.624 mm. Then solve the [pressure resultant](/exercises/c8-pressure-resultant) and [point versus distributed load](/exercises/c8-udl-vs-point) exercises.',
          },
        },
      ],
      recap: [
        { es: 'La misma resultante con distinta distribución da las mismas reacciones pero distinto momento y flecha.', en: 'The same resultant with a different distribution gives the same reactions but a different moment and deflection.' },
        { es: 'Carga puntual vs. uniforme en una viga biapoyada: el doble de momento y 1.6 veces la flecha.', en: 'Point vs. uniform load on a simply supported beam: twice the moment and 1.6 times the deflection.' },
        { es: 'Resultante de una presión: $p \\cdot A$ (área proyectada en caras curvas).', en: 'Resultant of a pressure: $p \\cdot A$ (projected area on curved faces).' },
        { es: 'Verifica siempre: suma de reacciones = suma de cargas, con tolerancia docente ≤ 1 %.', en: 'Always verify: sum of reactions = sum of loads, with a teaching tolerance of ≤ 1 %.' },
      ],
      deepen: [
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
        { moduleId: 'statics', lessonId: 'stress-singularities' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'supports-sensitivity',
      title: { es: 'Apoyos reales y análisis de sensibilidad', en: 'Real supports and sensitivity analysis' },
      summary: {
        es: 'Empotrado, articulado, deslizante y elástico: qué impone cada uno, cómo acotan el apoyo real, y un análisis de sensibilidad numérico que muestra qué decisión pesa más en el resultado.',
        en: 'Fixed, pinned, sliding and elastic: what each imposes, how they bound the real support, and a numerical sensitivity analysis showing which decision weighs most on the result.',
      },
      minutes: 35,
      hook: {
        es: '¿Qué cambia más la flecha de la viga de la bomba: que el acero tenga 180 o 220 GPa, o que las ménsulas sean rígidas o flexibles?',
        en: 'What changes the pump beam’s deflection more: the steel being 180 or 220 GPa, or the brackets being stiff or flexible?',
      },
      objectives: [
        { es: 'Explicas qué grados de libertad bloquea un empotramiento, una articulación, un rodillo y un apoyo elástico.', en: 'You explain which degrees of freedom a fixed support, a pin, a roller and an elastic support restrain.' },
        { es: 'Acotas el apoyo real entre dos idealizaciones y calculas ambas.', en: 'You bound the real support between two idealizations and calculate both.' },
        { es: 'Realizas un análisis de sensibilidad de un factor a la vez y ordenas las entradas por influencia.', en: 'You carry out a one-factor-at-a-time sensitivity analysis and rank the inputs by influence.' },
        { es: 'Distingues falta de restricción (movimiento de cuerpo rígido) de sobre-restricción.', en: 'You tell under-restraint (rigid-body motion) from over-restraint.' },
      ],
      prerequisites: [
        { es: 'La lección anterior: [cargas y su resultante](/learn/materials-loads/loads-resultants).', en: 'The previous lesson: [loads and their resultant](/learn/materials-loads/loads-resultants).' },
        { es: 'Restricciones y movimientos de cuerpo rígido del [Módulo 5](/learn/assembly/overview).', en: 'Restraints and rigid-body motions from [Module 5](/learn/assembly/overview).' },
      ],
      keyTerms: ['constraint', 'rigid-body-motion', 'over-constraint', 'elastic-support', 'sensitivity-analysis', 'reaction-force'],
      exercises: ['c8-support-sensitivity', 'c8-elastic-support'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un apoyo ideal es una promesa absoluta: «este desplazamiento es cero». Los apoyos reales (pernos, soldaduras, ménsulas, gomas, el terreno) **ceden un poco**. Elegir un apoyo ideal es elegir un **límite**: el empotramiento da la respuesta más rígida posible y la articulación, la más flexible. La realidad casi siempre está entre ambos.',
            en: 'An ideal support is an absolute promise: “this displacement is zero”. Real supports (bolts, welds, brackets, rubber mounts, soil) **give a little**. Choosing an ideal support is choosing a **bound**: the fixed support gives the stiffest possible answer and the pin the most flexible. Reality nearly always lies between them.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Apoyo', en: 'Support' },
            { es: 'Bloquea (viga en el plano)', en: 'Restrains (beam in its plane)' },
            { es: 'Representa bien', en: 'Represents well' },
          ],
          rows: [
            [
              { es: 'Empotramiento', en: 'Fixed' },
              { es: '$u$, $v$ y el giro $\\theta$', en: '$u$, $v$ and the rotation $\\theta$' },
              { es: 'Soldadura continua a algo mucho más rígido', en: 'A continuous weld to something much stiffer' },
            ],
            [
              { es: 'Articulación', en: 'Pin' },
              { es: '$u$ y $v$; el giro queda libre', en: '$u$ and $v$; rotation is free' },
              { es: 'Un perno único, un pasador, un apoyo que deja girar', en: 'A single bolt, a pin, a support that lets the member rotate' },
            ],
            [
              { es: 'Rodillo / deslizante', en: 'Roller / slider' },
              { es: 'Solo el desplazamiento normal', en: 'Only the normal displacement' },
              { es: 'Una dilatación libre, un apoyo sobre neopreno o teflón; un plano de simetría', en: 'Free expansion, a bearing pad on neoprene or PTFE; a symmetry plane' },
            ],
            [
              { es: 'Apoyo elástico', en: 'Elastic support' },
              { es: 'Nada: añade rigidez $k$', en: 'Nothing: adds stiffness $k$' },
              { es: 'Pernos en placa delgada, ménsulas, gomas, terreno', en: 'Bolts in thin plate, brackets, rubber mounts, soil' },
            ],
          ],
        },
        {
          kind: 'figure',
          diagram: 'c8-support-bounds',
          caption: {
            es: 'La misma viga con carga central sobre apoyos articulados y empotrados: la flecha cambia por un factor 4 y el momento máximo por 2. El apoyo real, con rigidez finita, queda en medio.',
            en: 'The same beam with a central load on pinned and fixed supports: the deflection changes by a factor of 4 and the peak moment by 2. The real support, with finite stiffness, lies between.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Ni de menos ni de más', en: 'Neither too few nor too many' },
          text: {
            es: 'Con **pocas** restricciones, la pieza puede moverse como cuerpo rígido: la matriz es singular y el estudio falla o da desplazamientos enormes. Con **demasiadas**, impides deformaciones reales (la contracción de Poisson, una dilatación) y aparecen tensiones y rigidez artificiales, **sin ningún aviso**. Elimina los movimientos de cuerpo rígido sin bloquear desplazamientos físicos (informe, p. 7).',
            en: 'With **too few** restraints, the part can move as a rigid body: the matrix is singular and the study fails or gives huge displacements. With **too many**, you prevent real deformations (Poisson contraction, an expansion) and artificial stresses and stiffness appear, **with no warning at all**. Remove the rigid-body motions without locking physical displacements (report, p. 7).',
          },
        },
        {
          kind: 'lab',
          lab: 'boundary-conditions',
          caption: {
            es: 'Cambia el tipo y la posición de los apoyos. Busca un caso con movimiento de cuerpo rígido (matriz singular) y otro sobre-restringido, y observa cómo cambian las reacciones.',
            en: 'Change the type and position of the supports. Find a case with rigid-body motion (singular matrix) and an over-restrained one, and see how the reactions change.',
          },
        },
        { kind: 'h', text: { es: 'Análisis de sensibilidad', en: 'Sensitivity analysis' } },
        {
          kind: 'p',
          text: {
            es: 'Un **análisis de sensibilidad** de un factor a la vez cambia una entrada dentro de su rango creíble, manteniendo las demás fijas, y mide cuánto cambia la respuesta. Así sabes qué dato merece más esfuerzo: medir mejor el material, la carga o el apoyo.',
            en: 'A one-factor-at-a-time **sensitivity analysis** varies one input within its credible range, keeping the others fixed, and measures how much the response changes. That tells you which input deserves more effort: measuring the material, the load or the support better.',
          },
        },
        {
          kind: 'math',
          id: 'c8-sensitivity',
          name: { es: 'Sensibilidad relativa (un factor a la vez)', en: 'Relative sensitivity (one factor at a time)' },
          tex: 'S = \\frac{\\Delta q / q_0}{\\Delta p / p_0}',
          tags: ['sensitivity', 'verification', 'uncertainty'],
          caption: {
            es: '$S = -1$ para la flecha frente a $E$ (pequeños cambios): un 10 % más de $E$ da cerca de un 10 % menos de flecha. Para cambios de idealización (puntual→repartida, articulado→empotrado) basta comparar $q$ directamente.',
            en: '$S = -1$ for deflection against $E$ (small changes): 10 % more $E$ gives about 10 % less deflection. For idealization changes (point→distributed, pinned→fixed) just compare $q$ directly.',
          },
          vars: [
            { sym: 'q_0,\\ \\Delta q', desc: { es: 'Respuesta de referencia y su cambio (flecha, tensión, reacción)', en: 'Reference response and its change (deflection, stress, reaction)' }, unit: '-' },
            { sym: 'p_0,\\ \\Delta p', desc: { es: 'Entrada de referencia y su cambio', en: 'Reference input and its change' }, unit: '-' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Caso base', en: 'Base case' },
              text: {
                es: 'La viga de la bomba: tubo 50 × 50 × 3, $L = 1000$ mm, $W = 2000$ N en el centro, extremos articulados, $E = 200$ GPa. $\\delta_0 = 0.999$ mm, $\\sigma_0 = 60.0$ MPa.',
                en: 'The pump beam: 50 × 50 × 3 tube, $L = 1000$ mm, $W = 2000$ N at midspan, pinned ends, $E = 200$ GPa. $\\delta_0 = 0.999$ mm, $\\sigma_0 = 60.0$ MPa.',
              },
            },
            {
              title: { es: 'Variar el material: E = 180 y 220 GPa', en: 'Vary the material: E = 180 and 220 GPa' },
              text: {
                es: 'La flecha va con $1/E$; la tensión no cambia porque la viga biapoyada es isostática.',
                en: 'Deflection goes with $1/E$; stress does not change because the simply supported beam is statically determinate.',
              },
              tex: '\\delta = 1.110\\,/\\,0.908\\ \\mathrm{mm}\\ (+11\\,\\%,\\ -9\\,\\%), \\qquad \\sigma = 60.0\\ \\mathrm{MPa}',
            },
            {
              title: { es: 'Variar la distribución: carga uniforme', en: 'Vary the distribution: uniform load' },
              text: { es: 'De la lección anterior:', en: 'From the previous lesson:' },
              tex: '\\delta = 0.624\\ \\mathrm{mm}\\ (-38\\,\\%), \\qquad \\sigma = 30.0\\ \\mathrm{MPa}\\ (-50\\,\\%)',
            },
            {
              title: { es: 'Variar el apoyo: extremos empotrados', en: 'Vary the support: fixed ends' },
              text: { es: 'Con $\\delta = WL^3/192EI$ y $M_{\\max} = WL/8$:', en: 'With $\\delta = WL^3/192EI$ and $M_{\\max} = WL/8$:' },
              tex: '\\delta = 0.250\\ \\mathrm{mm}\\ (-75\\,\\%), \\qquad \\sigma = 30.0\\ \\mathrm{MPa}\\ (-50\\,\\%)',
            },
            {
              title: { es: 'Ordena por influencia', en: 'Rank by influence' },
              text: {
                es: 'El apoyo cambia la flecha un 75 % y la tensión un 50 %; la distribución de carga, un 38 % y un 50 %; el material, alrededor de un 10 % y nada. **La decisión que más importa aquí es el apoyo**, y es justo la que nadie mide. Antes de discutir si $E$ es 200 o 210 GPa, averigua cuán rígidas son las ménsulas.',
                en: 'The support changes deflection by 75 % and stress by 50 %; the load distribution by 38 % and 50 %; the material by about 10 % and not at all. **The decision that matters most here is the support**, and it is exactly the one nobody measures. Before arguing whether $E$ is 200 or 210 GPa, find out how stiff the brackets are.',
              },
            },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Variante (una a la vez)', en: 'Variant (one at a time)' },
            { es: '$\\delta$ (mm)', en: '$\\delta$ (mm)' },
            { es: 'Cambio', en: 'Change' },
            { es: '$\\sigma_{\\max}$ (MPa)', en: '$\\sigma_{\\max}$ (MPa)' },
            { es: 'Cambio', en: 'Change' },
          ],
          rows: [
            [{ es: 'Base: articulada, puntual, 200 GPa', en: 'Base: pinned, point, 200 GPa' }, { es: '0.999', en: '0.999' }, { es: '-', en: '-' }, { es: '60.0', en: '60.0' }, { es: '-', en: '-' }],
            [{ es: '$E = 180$ GPa', en: '$E = 180$ GPa' }, { es: '1.110', en: '1.110' }, { es: '+11 %', en: '+11 %' }, { es: '60.0', en: '60.0' }, { es: '0 %', en: '0 %' }],
            [{ es: '$E = 220$ GPa', en: '$E = 220$ GPa' }, { es: '0.908', en: '0.908' }, { es: '−9 %', en: '−9 %' }, { es: '60.0', en: '60.0' }, { es: '0 %', en: '0 %' }],
            [{ es: 'Carga uniforme', en: 'Uniform load' }, { es: '0.624', en: '0.624' }, { es: '−38 %', en: '−38 %' }, { es: '30.0', en: '30.0' }, { es: '−50 %', en: '−50 %' }],
            [{ es: 'Extremos empotrados', en: 'Fixed ends' }, { es: '0.250', en: '0.250' }, { es: '−75 %', en: '−75 %' }, { es: '30.0', en: '30.0' }, { es: '−50 %', en: '−50 %' }],
          ],
          caption: {
            es: 'Cálculo a mano con teoría de vigas; $\\sigma_{\\max} = M_{\\max}c/I$ con $c = 25$ mm. En los extremos empotrados con carga central, el momento máximo $WL/8$ aparece en los apoyos y en el centro.',
            en: 'Hand calculation with beam theory; $\\sigma_{\\max} = M_{\\max}c/I$ with $c = 25$ mm. With fixed ends and a central load, the peak moment $WL/8$ occurs at the supports and at midspan.',
          },
        },
        { kind: 'h', text: { es: 'En SOLIDWORKS', en: 'In SOLIDWORKS' } },
        {
          kind: 'p',
          text: {
            es: 'En un **sólido**, Geometría fija sobre una cara bloquea las tres traslaciones de todos sus nodos: actúa como un empotramiento perfecto e impide además la contracción de Poisson de esa cara. En **vigas y láminas** bloquea también los giros. Las sujeciones estándar incluyen también rodillo/deslizante (*Roller/Slider*) y bisagra fija (*Fixed Hinge*); en las sujeciones avanzadas puedes restringir solo algunas direcciones con una geometría de referencia. Los apoyos elásticos se definen como conector (*Elastic Support*). SimulationXpress solo ofrece sujeciones fijas sobre caras: para comparar apoyos necesitas el complemento Simulation.',
            en: 'On a **solid**, Fixed Geometry on a face locks all three translations of every node: it acts as a perfect clamp and also prevents Poisson contraction of that face. On **beams and shells** it locks rotations too. The standard fixtures also include **Roller/Slider** and **Fixed Hinge**; in the advanced fixtures you can restrain only some directions with reference geometry. Elastic supports are defined as a connector (**Elastic Support**). SimulationXpress only offers fixed fixtures on faces: to compare supports you need the Simulation add-in.',
          },
        },
        {
          kind: 'sw-steps',
          title: { es: 'Comparar dos idealizaciones del apoyo', en: 'Comparing two support idealizations' },
          tiers: ['standard', 'professional', 'premium'],
          steps: [
            {
              title: { es: 'Estudio A: apoyo rígido', en: 'Study A: stiff support' },
              path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
              text: {
                es: 'Aplica la sujeción a la cara o arista que toca la ménsula. Es el límite rígido.',
                en: 'Apply the fixture to the face or edge touching the bracket. This is the stiff bound.',
              },
            },
            {
              title: { es: 'Estudio B: restringe solo lo que el apoyo impide', en: 'Study B: restrain only what the support prevents' },
              path: { es: ['Sujeciones', 'Sujeciones avanzadas', 'Utilizar geometría de referencia'], en: ['Fixtures', 'Advanced Fixtures', 'Use Reference Geometry'] },
              text: {
                es: 'Elige un plano o arista de referencia y bloquea solo las traslaciones que el apoyo real impide (por ejemplo, la vertical). Añade las mínimas restricciones extra para eliminar los movimientos de cuerpo rígido restantes.',
                en: 'Choose a reference plane or edge and lock only the translations the real support prevents (for example, the vertical one). Add the minimum extra restraints to remove the remaining rigid-body motions.',
              },
              note: {
                es: 'Para un borde que debe girar o deslizar también existen, entre las sujeciones estándar, *Fixed Hinge* y *Roller/Slider* (nombres de la interfaz en inglés).',
                en: 'For an edge that must rotate or slide, the standard fixtures also include **Fixed Hinge** and **Roller/Slider**.',
              },
            },
            {
              title: { es: 'Opcional: estudio C con apoyo elástico', en: 'Optional: study C with an elastic support' },
              text: {
                es: 'Si conoces o puedes estimar la rigidez de la unión (N/mm por unidad de área o total), defínela como apoyo elástico. Es lo más cercano a la realidad, siempre que el dato de rigidez tenga una fuente.',
                en: 'If you know or can estimate the joint’s stiffness (N/mm per unit area or total), define it as an elastic support. It is closest to reality, as long as the stiffness value has a source.',
              },
            },
            {
              title: { es: 'Misma malla, mismas cargas', en: 'Same mesh, same loads' },
              text: {
                es: 'Copia el estudio en lugar de crearlo de nuevo, para cambiar **solo** el apoyo. Si cambias dos cosas a la vez, no sabrás cuál causó la diferencia.',
                en: 'Copy the study rather than building a new one, so that you change **only** the support. If you change two things at once, you will not know which caused the difference.',
              },
            },
            {
              title: { es: 'Compara reacciones, desplazamiento y tensión', en: 'Compare reactions, displacement and stress' },
              text: {
                es: 'Las reacciones verticales totales deben coincidir en todos los estudios (equilibrio); lo que cambia es cómo se reparten, la flecha y la tensión. Anota las tres en una tabla como la de arriba.',
                en: 'The total vertical reactions must match in every study (equilibrium); what changes is how they are shared, the deflection and the stress. Record all three in a table like the one above.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: empotrar «por si acaso»', en: 'Common mistake: fixing everything “just in case”' },
          text: {
            es: 'Empotrar todas las caras de los agujeros de los pernos parece seguro, pero produce el resultado **menos conservador** en desplazamiento y un pico de tensión falso en el borde de la sujeción. «Más restricción» no es «más seguro»: es otra idealización, la más rígida. Si no sabes cuál es la buena, resuelve los dos límites y reporta el intervalo.',
            en: 'Fixing every bolt-hole face looks safe, but it gives the **least conservative** displacement result and a false stress peak at the edge of the fixture. “More restraint” is not “safer”: it is another idealization, the stiffest one. If you do not know which is right, solve both bounds and report the range.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto del módulo: el soporte de la motobomba', en: 'Module challenge: the motor-pump support' },
          text: {
            es: 'Con la viga de la bomba: (1) predice, antes de calcular, qué cambia más la flecha, el apoyo o la distribución de carga; (2) calcula los dos límites de apoyo con la carga repartida en los 400 mm centrales; (3) responde por escrito: **¿qué dato falta para confiar en esta predicción?** y **¿qué resultado cambiaría si el apoyo fuera flexible?** (informe, p. 19). Practica con los ejercicios de [sensibilidad del apoyo](/exercises/c8-support-sensitivity) y [apoyo elástico](/exercises/c8-elastic-support).',
            en: 'With the pump beam: (1) predict, before calculating, what changes the deflection more, the support or the load distribution; (2) calculate both support bounds with the load spread over the central 400 mm; (3) answer in writing: **what input is missing to trust this prediction?** and **which result would change if the support were flexible?** (report, p. 19). Practise with the [support sensitivity](/exercises/c8-support-sensitivity) and [elastic support](/exercises/c8-elastic-support) exercises.',
          },
        },
        { kind: 'quiz', quiz: 'c8-quiz' },
      ],
      recap: [
        { es: 'Empotrado y articulado son dos límites; el apoyo real, con rigidez finita, está entre ambos.', en: 'Fixed and pinned are two bounds; the real support, with finite stiffness, lies between them.' },
        { es: 'Biapoyada vs. biempotrada con carga central: flecha ×4 y momento ×2.', en: 'Simply supported vs. fixed–fixed with a central load: deflection ×4 and moment ×2.' },
        { es: 'Pocas restricciones: movimiento de cuerpo rígido. Demasiadas: rigidez y tensiones artificiales sin aviso.', en: 'Too few restraints: rigid-body motion. Too many: artificial stiffness and stresses with no warning.' },
        { es: 'La sensibilidad de un factor a la vez dice qué dato importa; en el ejemplo, el apoyo pesa mucho más que $E$.', en: 'One-factor-at-a-time sensitivity tells you which input matters; in the example, the support weighs far more than $E$.' },
        { es: 'En una estructura isostática, $E$ cambia la flecha pero no la tensión.', en: 'In a statically determinate structure, $E$ changes the deflection but not the stress.' },
      ],
      deepen: [
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
        { moduleId: 'validation', lessonId: 'optimization-sensitivity' },
      ],
    },
  ],
}
