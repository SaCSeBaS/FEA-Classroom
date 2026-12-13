import type { Module, SwStepsBlock, VideoRef } from '../types'

/**
 * Course module 6 - First simulation in SOLIDWORKS.
 *
 * Course track (report §03). Keep `track`, `number`, `criterion`, `competencies`
 * and `video` intact; lessons may be rewritten and extended freely.
 *
 * Built around the report's cantilever practice (p. 9), its acceptance
 * protocol (p. 10), the SOLIDWORKS integration notes (p. 11) and the
 * 8-stage protocol for practices (p. 12). Every number below was computed
 * with python3: I = 1666.67 mm⁴, δ = 0.800 mm, σ(root) = 60 MPa,
 * σ(x = 100 mm) = 30 MPa, R = 100 N, M = 20 000 N·mm.
 *
 * Interface names in `sw-steps` paths were checked against the official
 * English and Spanish SOLIDWORKS help (help.solidworks.com).
 */
const video: VideoRef = {
  provider: 'youtube',
  id: 'LquaqT7brHc',
  title: 'SOLIDWORKS TUTORIAL  ➤ Simulación Estática Perfecta | El Método Rápido y Profesional',
  channel: 'SolidServicios',
  lang: 'es',
  summary: {
    es: 'Observa la secuencia completa de un estudio estático: **material → sujeciones → cargas → malla → ejecutar → resultados**. Para cada paso, pregúntate qué hipótesis se está tomando y cómo la comprobarías después.',
    en: 'Watch the full sequence of a static study: **material → fixtures → loads → mesh → run → results**. For each step, ask yourself which assumption is being made and how you would check it afterwards.',
  },
}

const SIM: SwStepsBlock['tiers'] = ['standard', 'professional', 'premium']

// ---------------------------------------------------------------------------
// SOLIDWORKS procedures
//
// Paths verified on help.solidworks.com (2024, English and Spanish help)
// unless a comment says otherwise. Sources are listed in the branch report.
// ---------------------------------------------------------------------------

const swCheckVersion: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Qué versión y qué licencia tienes', en: 'Which release and licence you have' },
  steps: [
    {
      title: { es: 'Abre el cuadro «Acerca de»', en: 'Open the About box' },
      path: { es: ['Ayuda', 'Acerca de SOLIDWORKS'], en: ['Help', 'About SOLIDWORKS'] },
      text: {
        es: 'Muestra la versión y la información legal. Anota la versión (año) y, si aparece, el service pack. Ésa es la versión que pondrás en el selector de este bloque y en la ficha de tu práctica.',
        en: 'It shows the version and legal information. Write down the release (year) and, if shown, the service pack. That is the release you will set in this block’s selector and on your practice sheet.',
      },
    },
    {
      title: { es: 'Mira qué complementos de simulación tienes', en: 'See which simulation add-ins you have' },
      path: { es: ['Herramientas', 'Complementos'], en: ['Tools', 'Add-Ins'] },
      text: {
        es: 'Si en la lista aparece **SOLIDWORKS Simulation**, tienes al menos Simulation Standard; el nivel exacto (Standard, Professional o Premium) lo confirma tu laboratorio o el administrador de licencias. Si no aparece, trabaja con SimulationXpress.',
        en: 'If **SOLIDWORKS Simulation** appears in the list, you have at least Simulation Standard; your lab or licence administrator confirms the exact tier (Standard, Professional or Premium). If it does not appear, work with SimulationXpress.',
      },
    },
  ],
}

const swEnableAddIn: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Activar el complemento Simulation', en: 'Enable the Simulation add-in' },
  tiers: SIM,
  steps: [
    {
      title: { es: 'Abre el cuadro de complementos', en: 'Open the add-ins dialog' },
      path: { es: ['Herramientas', 'Complementos'], en: ['Tools', 'Add-Ins'] },
    },
    {
      title: { es: 'Marca SOLIDWORKS Simulation', en: 'Tick SOLIDWORKS Simulation' },
      text: {
        es: 'La columna **Complementos activos** (*Active Add-ins*) lo activa en esta sesión; la columna **Iniciar** (*Start Up*) lo carga cada vez que abres SOLIDWORKS. Acepta.',
        en: 'The **Active Add-ins** column (*Complementos activos*) turns it on for this session; the **Start Up** column (*Iniciar*) loads it every time you open SOLIDWORKS. Click OK.',
      },
    },
    {
      title: { es: 'Comprueba la pestaña Simulation', en: 'Check for the Simulation tab' },
      text: {
        es: 'En el CommandManager aparece la pestaña **Simulation**, con los comandos que usarás en las lecciones siguientes.',
        en: 'A **Simulation** tab appears in the CommandManager, holding the commands you will use in the next lessons.',
      },
      note: {
        es: 'También puedes activarlo para la sesión actual desde la pestaña **Complementos de SOLIDWORKS** (*SOLIDWORKS Add-Ins*) del CommandManager.',
        en: 'You can also turn it on for the current session from the CommandManager’s **SOLIDWORKS Add-Ins** tab (*Complementos de SOLIDWORKS*).',
      },
    },
  ],
}

const swOpenXpress: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Abrir SimulationXpress', en: 'Open SimulationXpress' },
  tiers: ['xpress'],
  steps: [
    {
      title: { es: 'Desactiva el complemento Simulation si está activo', en: 'Turn the Simulation add-in off if it is on' },
      path: { es: ['Herramientas', 'Complementos'], en: ['Tools', 'Add-Ins'] },
      text: {
        es: 'SimulationXpress no se puede usar mientras **SOLIDWORKS Simulation** esté activo: desmárcalo. Si no lo tienes instalado, sáltate este paso.',
        en: 'SimulationXpress cannot be used while **SOLIDWORKS Simulation** is active: untick it. If you do not have it installed, skip this step.',
      },
    },
    {
      title: { es: 'Con la pieza abierta, lanza el asistente', en: 'With the part open, launch the wizard' },
      path: { es: ['Herramientas', 'Productos Xpress', 'SimulationXpress'], en: ['Tools', 'Xpress Products', 'SimulationXpress'] },
      variants: [
        {
          until: 2014,
          path: { es: ['Herramientas', 'SimulationXpress'], en: ['Tools', 'SimulationXpress'] },
          note: {
            es: 'Hasta SOLIDWORKS 2014 el asistente estaba directamente en el menú Herramientas; desde 2015 está agrupado en Productos Xpress.',
            en: 'Up to SOLIDWORKS 2014 the wizard sat directly in the Tools menu; since 2015 it is grouped under Xpress Products.',
          },
        },
      ],
      note: {
        es: 'El comando se llama **Asistente para análisis SimulationXpress** (*SimulationXpress Analysis Wizard*).',
        en: 'The command is called **SimulationXpress Analysis Wizard** (*Asistente para análisis SimulationXpress*).',
      },
    },
    {
      title: { es: 'Recorre los pasos del asistente en orden', en: 'Walk through the wizard’s steps in order' },
      path: {
        es: ['Opciones', 'Sujeciones', 'Cargas', 'Material', 'Ejecutar', 'Resultados'],
        en: ['Options', 'Fixtures', 'Loads', 'Material', 'Run', 'Results'],
      },
      text: {
        es: 'Tras la pantalla de bienvenida, el asistente te lleva por estos pasos. El último, **Optimizar**, no lo usarás en esta práctica.',
        en: 'After the welcome screen, the wizard takes you through these steps. The last one, **Optimize**, is not used in this practice.',
      },
    },
  ],
}

const swBuildPart: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Construir la viga (todas las licencias)', en: 'Build the beam (every licence)' },
  steps: [
    {
      title: { es: 'Pieza nueva en milímetros', en: 'New part in millimetres' },
      path: {
        es: ['Herramientas', 'Opciones', 'Propiedades de documento', 'Unidades'],
        en: ['Tools', 'Options', 'Document Properties', 'Units'],
      },
      text: {
        es: 'Crea una pieza y elige el sistema **MMGS** (milímetro, gramo, segundo). Así las cotas se leen en mm, como en el cálculo manual.',
        en: 'Create a part and choose the **MMGS** system (millimetre, gram, second). The dimensions then read in mm, as in the hand calculation.',
      },
    },
    {
      title: { es: 'Croquis del perfil lateral', en: 'Sketch the side profile' },
      text: {
        es: 'En el plano frontal (Alzado; *Front Plane* en la interfaz en inglés), dibuja un rectángulo de **200 mm** de largo (eje $x$) por **10 mm** de alto (eje $y$), con una esquina en el origen. Acótalo por completo: el croquis debe quedar totalmente definido.',
        en: 'On the Front Plane (*Alzado* in the Spanish interface), draw a rectangle **200 mm** long ($x$ axis) by **10 mm** high ($y$ axis), with one corner at the origin. Dimension it fully: the sketch must be fully defined.',
      },
    },
    {
      title: { es: 'Extruye el ancho', en: 'Extrude the width' },
      text: {
        es: 'Extruye **20 mm**, simétrico respecto al plano del croquis. Resultado: una barra de 200 × 20 × 10 mm con la altura de 10 mm en la dirección de la carga.',
        en: 'Extrude **20 mm**, symmetric about the sketch plane. Result: a 200 × 20 × 10 mm bar with the 10 mm depth in the load direction.',
      },
    },
    {
      title: { es: 'Comprueba la geometría', en: 'Check the geometry' },
      text: {
        es: 'Mide el volumen con las propiedades físicas: debe ser $200 \\times 20 \\times 10 = 40\\,000\\ \\mathrm{mm^3}$. Si sale otro valor, una cota está mal antes de empezar a simular.',
        en: 'Measure the volume with the mass properties: it must be $200 \\times 20 \\times 10 = 40\\,000\\ \\mathrm{mm^3}$. If it is anything else, a dimension is wrong before you even start simulating.',
      },
    },
  ],
}

const swStudyMaterial: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Estudio estático y material (complemento Simulation)', en: 'Static study and material (Simulation add-in)' },
  tiers: SIM,
  steps: [
    {
      title: { es: 'Crea un estudio nuevo', en: 'Create a new study' },
      path: { es: ['Simulation', 'Nuevo estudio'], en: ['Simulation', 'New Study'] },
      text: {
        es: 'Elige el tipo **Estático** (*Static*) y ponle un nombre que diga qué prueba, por ejemplo «Voladizo_malla1».',
        en: 'Choose the **Static** type (*Estático*) and give it a name that says what it tests, for example “Cantilever_mesh1”.',
      },
    },
    {
      title: { es: 'Unidades de resultados', en: 'Result units' },
      path: {
        es: ['Simulation', 'Opciones', 'Opciones predeterminadas', 'Unidades'],
        en: ['Simulation', 'Options', 'Default Options', 'Units'],
      },
      text: {
        es: 'Elige el sistema SI con longitudes en mm y tensiones en N/mm² (MPa), para leer los resultados en las mismas unidades que tu cálculo manual.',
        en: 'Choose the SI system with lengths in mm and stresses in N/mm² (MPa), so you read results in the same units as your hand calculation.',
      },
    },
    {
      title: { es: 'Abre el cuadro de material', en: 'Open the material dialog' },
      path: { es: ['Simulation', 'Aplicar material'], en: ['Simulation', 'Apply Material'] },
      text: {
        es: 'También con clic derecho sobre la pieza en el árbol del estudio.',
        en: 'Also available by right-clicking the part in the study tree.',
      },
    },
    {
      title: { es: 'Fija las unidades antes de escribir', en: 'Set the units before typing' },
      text: {
        es: 'En **Unidades** (*Units*) elige **SI - N/mm^2 (MPa)**. Así escribes $E = 200\\,000$ sin potencias de diez.',
        en: 'Under **Units** (*Unidades*) pick **SI - N/mm^2 (MPa)**. Then you type $E = 200\\,000$ with no powers of ten.',
      },
    },
    {
      title: { es: 'Crea un material personalizado', en: 'Create a custom material' },
      text: {
        es: 'Copia un acero a la carpeta de materiales personalizados y escribe **Módulo elástico** (*Elastic Modulus*) = 200 000 y **Coeficiente de Poisson** (*Poisson’s Ratio*) = 0.3. Usar exactamente los datos de la referencia es lo que permite comparar con 0.800 mm.',
        en: 'Copy a steel into the custom materials folder and type **Elastic Modulus** (*Módulo elástico*) = 200 000 and **Poisson’s Ratio** (*Coeficiente de Poisson*) = 0.3. Using exactly the reference data is what lets you compare with 0.800 mm.',
      },
      note: {
        es: 'Anota en tu ficha: valor, unidad y fuente de $E$ y $\\nu$ (aquí, el enunciado de la práctica).',
        en: 'Write on your sheet: value, unit and source of $E$ and $\\nu$ (here, the practice statement).',
      },
    },
  ],
}

const swXpressOptionsMaterial: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Unidades y material (SimulationXpress)', en: 'Units and material (SimulationXpress)' },
  tiers: ['xpress'],
  steps: [
    {
      title: { es: 'Unidades y carpeta de resultados', en: 'Units and results folder' },
      path: { es: ['SimulationXpress', 'Opciones'], en: ['SimulationXpress', 'Options'] },
      text: {
        es: 'Elige el **Sistema de unidades** y anótalo en tu ficha: lo necesitarás para leer las leyendas. En **Ubicación de resultados** indica una carpeta tuya.',
        en: 'Choose the **System of units** and write it on your sheet: you will need it to read the legends. Under **Results location**, point to a folder of your own.',
      },
    },
    {
      title: { es: 'Material', en: 'Material' },
      path: { es: ['SimulationXpress', 'Material'], en: ['SimulationXpress', 'Material'] },
      text: {
        es: 'Elige un acero de la biblioteca y **comprueba qué $E$ y $\\nu$ trae** (SimulationXpress solo admite materiales isótropos). Si no son 200 000 MPa y 0.30, anota los valores de la biblioteca y recalcula la referencia con ellos: comparar con datos distintos no verifica nada.',
        en: 'Pick a library steel and **check which $E$ and $\\nu$ it carries** (SimulationXpress only takes isotropic materials). If they are not 200 000 MPa and 0.30, record the library values and recompute the reference with them: comparing against different data verifies nothing.',
      },
    },
  ],
}

const swFixturesLoads: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Sujeción y fuerza (complemento Simulation)', en: 'Fixture and force (Simulation add-in)' },
  tiers: SIM,
  steps: [
    {
      title: { es: 'Empotra la cara de la raíz', en: 'Fix the root face' },
      path: { es: ['Sujeciones', 'Geometría fija'], en: ['Fixtures', 'Fixed Geometry'] },
      text: {
        es: 'Clic derecho en **Sujeciones** del árbol del estudio. Selecciona **solo la cara** de $x = 0$ (la de 20 × 10 mm). No selecciones aristas ni caras laterales: sobrerrestringirías la viga.',
        en: 'Right-click **Fixtures** in the study tree. Select **only the face** at $x = 0$ (the 20 × 10 mm one). Do not pick edges or side faces: you would over-constrain the beam.',
      },
    },
    {
      title: { es: 'Aplica la fuerza en la cara del extremo', en: 'Apply the force on the end face' },
      path: { es: ['Cargas externas', 'Fuerza'], en: ['External Loads', 'Force'] },
      text: {
        es: 'Clic derecho en **Cargas externas**. Selecciona la cara de $x = 200\\ \\mathrm{mm}$, elige **Dirección seleccionada** y toma como referencia el plano superior (Planta; *Top Plane*): su normal es el eje $y$. Escribe **100 N** en esa componente e invierte el sentido si la flecha apunta hacia arriba.',
        en: 'Right-click **External Loads**. Select the face at $x = 200\\ \\mathrm{mm}$, choose **Selected direction** and take the Top Plane (*Planta*) as reference: its normal is the $y$ axis. Enter **100 N** in that component and reverse the sense if the arrow points up.',
      },
      note: {
        es: 'No uses **Normal**: en la cara del extremo la normal es el eje de la viga y estarías traccionándola, no flectándola.',
        en: 'Do not use **Normal**: on the end face the normal is the beam axis, so you would be pulling it, not bending it.',
      },
    },
    {
      title: { es: 'Total, no por elemento', en: 'Total, not per item' },
      text: {
        es: 'Con una sola cara da igual, pero acostúmbrate a elegir **Total**: con **Por elemento** (*Per item*) y dos caras seleccionadas aplicarías 200 N sin darte cuenta.',
        en: 'With a single face it makes no difference, but get used to choosing **Total**: with **Per item** (*Por elemento*) and two faces selected you would apply 200 N without noticing.',
      },
    },
  ],
}

const swXpressFixturesLoads: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Sujeción y fuerza (SimulationXpress)', en: 'Fixture and force (SimulationXpress)' },
  tiers: ['xpress'],
  steps: [
    {
      title: { es: 'Sujeción', en: 'Fixture' },
      path: { es: ['SimulationXpress', 'Sujeciones'], en: ['SimulationXpress', 'Fixtures'] },
      text: {
        es: 'Agrega una sujeción y selecciona la cara de la raíz ($x = 0$). En SimulationXpress las sujeciones son fijas y sobre caras: justo el empotramiento de la práctica.',
        en: 'Add a fixture and select the root face ($x = 0$). SimulationXpress fixtures are fixed and act on faces: exactly the built-in end of the practice.',
      },
    },
    {
      title: { es: 'Fuerza', en: 'Force' },
      path: { es: ['SimulationXpress', 'Cargas'], en: ['SimulationXpress', 'Loads'] },
      text: {
        es: 'Agrega una fuerza sobre la cara del extremo, con **Dirección seleccionada** respecto al plano superior, **100 N** y sentido hacia abajo. Comprueba la flecha en pantalla antes de seguir.',
        en: 'Add a force on the end face, with **Selected direction** relative to the Top Plane, **100 N**, pointing down. Check the arrow on screen before moving on.',
      },
      note: {
        es: 'En SimulationXpress el valor se aplica **a cada cara seleccionada**: con dos caras, 100 N serían 200 N en total.',
        en: 'In SimulationXpress the value is applied **to each selected face**: with two faces, 100 N would be 200 N in total.',
      },
    },
  ],
}

const swMeshRunResults: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Malla, ejecución y resultados (complemento Simulation)', en: 'Mesh, run and results (Simulation add-in)' },
  tiers: SIM,
  steps: [
    {
      title: { es: 'Malla inicial', en: 'Initial mesh' },
      path: { es: ['Malla', 'Crear malla'], en: ['Mesh', 'Create Mesh'] },
      text: {
        es: 'Clic derecho en **Malla** del árbol del estudio. En **Parámetros de mallado** elige **Malla estándar** y deja la calidad por defecto (elementos cuadráticos). **Anota el tamaño global** de elemento: es la $h$ de tu tabla.',
        en: 'Right-click **Mesh** in the study tree. Under **Mesh Parameters** choose **Standard mesh** and keep the default quality (quadratic elements). **Write down the global element size**: it is the $h$ in your table.',
      },
    },
    {
      title: { es: 'Ejecuta', en: 'Run' },
      path: { es: ['Ejecutar'], en: ['Run'] },
      text: {
        es: 'Clic derecho en el estudio. Lee los mensajes del solver: una advertencia de inestabilidad o de desplazamientos grandes indica que falta una sujeción o que algo está mal definido.',
        en: 'Right-click the study. Read the solver messages: an instability or large-displacement warning means a fixture is missing or something is badly defined.',
      },
    },
    {
      title: { es: 'Mira la deformada antes que los colores', en: 'Look at the deformed shape before the colours' },
      text: {
        es: 'Abre el gráfico de desplazamientos. La viga debe bajar en el extremo libre y quedar quieta en la raíz. La **Deformada** (*Deformed Shape*) está amplificada: anota la escala, o elige **Escala real** (*True scale*) para verla sin exagerar.',
        en: 'Open the displacement plot. The beam must drop at the free end and stay still at the root. The **Deformed Shape** (*Deformada*) is exaggerated: note the scale, or pick **True scale** (*Escala real*) to see it unexaggerated.',
      },
    },
    {
      title: { es: 'Sondea la deflexión del extremo', en: 'Probe the tip deflection' },
      path: { es: ['Editar definición'], en: ['Edit Definition'] },
      text: {
        es: 'Cambia el gráfico de desplazamientos a la componente **UY**. Luego, con clic derecho en el gráfico, usa **Identificar valores** (*Probe*) sobre nodos de la cara del extremo a media altura y anota el valor medio en mm.',
        en: 'Switch the displacement plot to the **UY** component. Then right-click the plot, use **Probe** (*Identificar valores*) on nodes of the end face at mid-height and record the average value in mm.',
      },
    },
    {
      title: { es: 'Sondea la tensión nominal a media luz', en: 'Probe the nominal stress at mid-span' },
      path: { es: ['Identificar valores'], en: ['Probe'] },
      text: {
        es: 'Edita el gráfico de tensiones para mostrar la componente **SX** (tensión normal en $x$) y sondea la cara superior en $x = 100\\ \\mathrm{mm}$ (y si quieres en $x = 50\\ \\mathrm{mm}$). Espera unos 30 MPa y 45 MPa.',
        en: 'Edit the stress plot to show the **SX** component (normal stress in $x$) and probe the top face at $x = 100\\ \\mathrm{mm}$ (and at $x = 50\\ \\mathrm{mm}$ if you like). Expect about 30 MPa and 45 MPa.',
      },
    },
    {
      title: { es: 'Lista las reacciones', en: 'List the reactions' },
      path: { es: ['Resultados', 'Enumerar fuerza resultante'], en: ['Results', 'List Result Force'] },
      text: {
        es: 'Elige **Fuerza de reacción** (*Reaction force*) y selecciona la cara empotrada. La suma en $y$ debe ser 100 N y la suma en $x$, prácticamente cero.',
        en: 'Choose **Reaction force** (*Fuerza de reacción*) and select the fixed face. The $y$ sum must be 100 N and the $x$ sum practically zero.',
      },
    },
    {
      title: { es: 'Refina al menos tres veces', en: 'Refine at least three times' },
      path: { es: ['Malla', 'Aplicar control de mallado'], en: ['Mesh', 'Apply Mesh Control'] },
      text: {
        es: 'Vuelve a crear la malla con un tamaño global menor (por ejemplo la mitad cada vez) y repite los sondeos. Si además aplicas un control de mallado en la cara empotrada, observa cómo el máximo del borde crece mientras la deflexión apenas cambia.',
        en: 'Re-create the mesh with a smaller global size (half each time, for example) and repeat the probes. If you also apply a mesh control on the fixed face, watch the edge maximum grow while the deflection barely changes.',
      },
    },
  ],
}

const swXpressRunResults: SwStepsBlock = {
  kind: 'sw-steps',
  title: { es: 'Ejecutar y leer resultados (SimulationXpress)', en: 'Run and read results (SimulationXpress)' },
  tiers: ['xpress'],
  steps: [
    {
      title: { es: 'Ejecuta', en: 'Run' },
      path: { es: ['SimulationXpress', 'Ejecutar'], en: ['SimulationXpress', 'Run'] },
      text: {
        es: 'Lanza la simulación. Si tu versión te deja cambiar la densidad de malla en este paso, resuelve dos o tres veces de gruesa a fina y anota el resultado de cada una.',
        en: 'Launch the simulation. If your release lets you change the mesh density at this step, solve two or three times from coarse to fine and record each result.',
      },
    },
    {
      title: { es: 'Desplazamiento', en: 'Displacement' },
      path: { es: ['Resultados', 'Mostrar desplazamiento'], en: ['Results', 'Show displacement'] },
      text: {
        es: 'El máximo está en el extremo libre y debe rondar 0.8 mm. Es un desplazamiento resultante, que en las esquinas incluye un componente axial mínimo.',
        en: 'The maximum is at the free end and should be around 0.8 mm. It is a resultant displacement, which at the corners includes a tiny axial component.',
      },
    },
    {
      title: { es: 'Tensión', en: 'Stress' },
      path: { es: ['Resultados', 'Mostrar tensión de von Mises'], en: ['Results', 'Show von Mises stress'] },
      text: {
        es: 'El máximo aparecerá en el borde del empotramiento: **no lo compares con 60 MPa**. Estima con la leyenda el color de la cara superior a media luz (unos 30 MPa).',
        en: 'The maximum will show on the edge of the fixed face: **do not compare it with 60 MPa**. Use the legend to estimate the colour of the top face at mid-span (about 30 MPa).',
      },
      note: {
        es: 'SimulationXpress no tiene sondeo ni listado de reacciones: completa el equilibrio con tu cálculo manual y, si puedes, repite la práctica con el complemento Simulation en el laboratorio.',
        en: 'SimulationXpress has no probe and no reaction listing: complete the equilibrium check with your hand calculation and, if you can, repeat the practice with the Simulation add-in in the lab.',
      },
    },
  ],
}

// ---------------------------------------------------------------------------
// Module
// ---------------------------------------------------------------------------

export const firstSimulation: Module = {
  id: 'first-simulation',
  track: 'course',
  number: 6,
  title: { es: 'Primera simulación en SOLIDWORKS', en: 'First simulation in SOLIDWORKS' },
  summary: {
    es: 'Del CAD al resultado verificado: una viga en voladizo modelada en SOLIDWORKS, con material, estudio estático, sujeciones, carga, malla y resultados, comparada con la solución analítica.',
    en: 'From CAD to a verified result: a cantilever modelled in SOLIDWORKS, with material, static study, fixtures, load, mesh and results, compared against the analytical solution.',
  },
  icon: 'cad',
  competencies: ['C3', 'C4'],
  criterion: {
    es: '**Reproduces una barra o una viga con referencia**: tu resultado de SOLIDWORKS coincide con el cálculo manual dentro de una tolerancia que justificas.',
    en: 'You can **reproduce a bar or a beam against a reference**: your SOLIDWORKS result matches the hand calculation within a tolerance you can justify.',
  },
  video,
  lessons: [
    // -----------------------------------------------------------------------
    {
      id: 'overview',
      title: { es: 'Presentación del módulo', en: 'Module overview' },
      summary: {
        es: 'Por qué tu primera simulación debe ser un problema con respuesta conocida, y el protocolo de ocho etapas que seguirás en cada práctica.',
        en: 'Why your first simulation should be a problem with a known answer, and the eight-stage protocol you will follow in every practice.',
      },
      minutes: 12,
      hook: {
        es: 'SOLIDWORKS siempre te dará un mapa de colores. ¿Cómo sabrás si ese mapa dice la verdad?',
        en: 'SOLIDWORKS will always give you a colour plot. How will you know whether it tells the truth?',
      },
      objectives: [
        { es: 'Explicas por qué la primera simulación se hace sobre un problema con solución conocida.', en: 'You explain why a first simulation is done on a problem with a known solution.' },
        { es: 'Enumeras las ocho etapas del protocolo de práctica y la evidencia de cada una.', en: 'You list the eight stages of the practice protocol and the evidence for each.' },
        { es: 'Identificas el criterio de logro del módulo y lo que entregarás.', en: 'You identify the module’s achievement criterion and what you will hand in.' },
      ],
      prerequisites: [
        {
          es: 'Equilibrio de un cuerpo rígido y flexión de vigas ([Nivelación](/learn/review/overview)).',
          en: 'Rigid-body equilibrium and beam bending ([Review](/learn/review/overview)).',
        },
        {
          es: 'Qué resuelve el método: $[K]\\{u\\} = \\{F\\}$, reacciones y ensamblaje ([Ensamblaje](/learn/assembly/overview)).',
          en: 'What the method solves: $[K]\\{u\\} = \\{F\\}$, reactions and assembly ([Assembly](/learn/assembly/overview)).',
        },
      ],
      keyTerms: ['solution-verification', 'sw-study', 'benchmark'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Hasta ahora resolviste barras y reticulados a mano. En este módulo das el salto a SOLIDWORKS, pero con una regla: **tu primer modelo será uno cuya respuesta ya conoces**. Una viga en voladizo de acero, de 200 mm, con 100 N en el extremo. La teoría de vigas dice que baja 0.800 mm. Si tu simulación no se acerca a eso, el problema está en tu modelo, y es mucho mejor descubrirlo aquí que en una pieza real.',
            en: 'So far you have solved bars and trusses by hand. In this module you make the jump to SOLIDWORKS, with one rule: **your first model will be one whose answer you already know**. A 200 mm steel cantilever with 100 N at the end. Beam theory says it drops 0.800 mm. If your simulation does not get close to that, the problem is in your model, and it is far better to find that out here than on a real part.',
          },
        },
        { kind: 'video', video },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Criterio de logro', en: 'Achievement criterion' },
          text: {
            es: '**Reproduces una barra o una viga con referencia**: tu resultado de SOLIDWORKS coincide con el cálculo manual dentro de una tolerancia que justificas.',
            en: 'You can **reproduce a bar or a beam against a reference**: your SOLIDWORKS result matches the hand calculation within a tolerance you can justify.',
          },
        },
        { kind: 'h', text: { es: 'Un caso de taller', en: 'A workshop case' } },
        {
          kind: 'p',
          text: {
            es: 'Piensa en un taller metalmecánico que fabrica bastidores y soportes para la agroindustria o la minería. Antes de confiar en un análisis de un bastidor completo, el ingeniero comprueba que su modelo reproduce **una sola viga** con reacciones y deflexión conocidas. Si el software, el material, las unidades y las sujeciones están bien para una viga, puede empezar a confiar en el modelo grande. Este módulo es ese primer paso.',
            en: 'Think of a metalworking shop that builds frames and brackets for agro-industry or mining. Before trusting an analysis of a whole frame, the engineer checks that the model reproduces **a single beam** with known reactions and deflection. If the software, material, units and fixtures are right for one beam, they can start trusting the big model. This module is that first step.',
          },
        },
        { kind: 'h', text: { es: 'El protocolo de cada práctica', en: 'The protocol for every practice' } },
        {
          kind: 'figure',
          diagram: 'c6-protocol',
          caption: {
            es: 'Las ocho etapas de una práctica. El lazo de la verificación al preproceso es el estudio de convergencia: no es opcional.',
            en: 'The eight stages of a practice. The loop from verification back to pre-processing is the convergence study: it is not optional.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Etapa', en: 'Stage' },
            { es: 'Qué dejas por escrito', en: 'What you write down' },
          ],
          rows: [
            [{ es: '1. Problema', en: '1. Problem' }, { es: 'Enunciado, figura acotada y **magnitud de interés** (aquí, $\\delta$ en el extremo y $\\sigma$ en una sección).', en: 'Statement, dimensioned figure and **quantity of interest** (here, the tip $\\delta$ and $\\sigma$ at a section).' }],
            [{ es: '2. Modelo físico', en: '2. Physical model' }, { es: 'Diagrama de cuerpo libre, hipótesis (lineal, pequeños desplazamientos), apoyos y cargas.', en: 'Free-body diagram, assumptions (linear, small displacements), supports and loads.' }],
            [{ es: '3. Preproceso', en: '3. Pre-processing' }, { es: 'CAD, material **con su fuente**, unidades, tipo de elemento, malla y por qué.', en: 'CAD, material **with its source**, units, element type, mesh and why.' }],
            [{ es: '4. Proceso', en: '4. Solving' }, { es: 'Versión de SOLIDWORKS, tipo de estudio, solver y advertencias.', en: 'SOLIDWORKS release, study type, solver and warnings.' }],
            [{ es: '5. Postproceso', en: '5. Post-processing' }, { es: 'Leyendas con unidades, escala de la deformada, dónde mediste cada valor.', en: 'Legends with units, deformation scale, where you measured each value.' }],
            [{ es: '6. Verificación', en: '6. Verification' }, { es: 'Equilibrio, referencia, al menos tres refinamientos, tolerancias y discrepancias.', en: 'Equilibrium, reference, at least three refinements, tolerances and discrepancies.' }],
            [{ es: '7. Interpretación', en: '7. Interpretation' }, { es: 'Qué significa el resultado, sus límites y la respuesta al objetivo.', en: 'What the result means, its limits and the answer to the objective.' }],
            [{ es: '8. Reto autónomo', en: '8. Challenge' }, { es: 'Cambias carga, material o geometría, **predices** y luego compruebas.', en: 'You change load, material or geometry, **predict**, then check.' }],
          ],
        },
        { kind: 'h', text: { es: 'En este módulo', en: 'In this module' } },
        {
          kind: 'list',
          ordered: true,
          items: [
            { es: '[Antes de abrir SOLIDWORKS](/learn/first-simulation/before-solidworks): tu licencia, tu versión y el complemento.', en: '[Before opening SOLIDWORKS](/learn/first-simulation/before-solidworks): your licence, your release and the add-in.' },
            { es: '[El modelo y el estudio](/learn/first-simulation/model-and-study): pieza, unidades, material y estudio estático.', en: '[The model and the study](/learn/first-simulation/model-and-study): part, units, material and static study.' },
            { es: '[Sujeciones y cargas](/learn/first-simulation/fixtures-and-loads): empotramiento y fuerza sin crear problemas nuevos.', en: '[Fixtures and loads](/learn/first-simulation/fixtures-and-loads): a built-in end and a force without creating new problems.' },
            { es: '[Malla, ejecución y resultados](/learn/first-simulation/mesh-run-results): dónde y qué medir.', en: '[Mesh, run and results](/learn/first-simulation/mesh-run-results): where and what to measure.' },
            { es: '[Verificar e informar](/learn/first-simulation/verify-and-report): convergencia, aceptación y entrega.', en: '[Verify and report](/learn/first-simulation/verify-and-report): convergence, acceptance and hand-in.' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Sin licencia también puedes aprender', en: 'You can learn without a licence too' },
          text: {
            es: 'SOLIDWORKS es software comercial y necesita licencia. Si no tienes acceso, puedes seguir toda la práctica con el cálculo manual, el [laboratorio del voladizo](/labs/cantilever) y los resultados de referencia de cada lección; la parte de software la harás en el laboratorio de tu institución.',
            en: 'SOLIDWORKS is commercial software and needs a licence. If you have no access, you can follow the whole practice with the hand calculation, the [cantilever lab](/labs/cantilever) and each lesson’s reference results; you will do the software part in your institution’s lab.',
          },
        },
      ],
      recap: [
        { es: 'Primera simulación = problema con respuesta conocida: la viga en voladizo de 0.800 mm.', en: 'First simulation = a problem with a known answer: the 0.800 mm cantilever.' },
        { es: 'Ocho etapas, cada una con evidencia escrita: del problema al reto autónomo.', en: 'Eight stages, each with written evidence: from the problem to the self-directed challenge.' },
        { es: 'El lazo verificación → preproceso (refinar y repetir) es parte del análisis, no un extra.', en: 'The verification → pre-processing loop (refine and repeat) is part of the analysis, not an extra.' },
      ],
      deepen: [
        { moduleId: 'foundations', lessonId: 'fea-workflow' },
        { moduleId: 'validation', lessonId: 'verification-validation' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'before-solidworks',
      title: { es: 'Antes de abrir SOLIDWORKS: licencia, versión y complemento', en: 'Before opening SOLIDWORKS: licence, release and add-in' },
      summary: {
        es: 'Qué nivel de licencia tienes, qué puede hacer cada uno, cómo ver tu versión y activar el complemento, y cómo seguir la práctica si no tienes SOLIDWORKS.',
        en: 'Which licence tier you have, what each one can do, how to see your release and enable the add-in, and how to follow the practice without SOLIDWORKS.',
      },
      minutes: 15,
      hook: {
        es: 'Dos compañeros siguen el mismo tutorial y a uno no le aparece el menú que el video usa. ¿Qué es distinto en sus computadoras?',
        en: 'Two classmates follow the same tutorial and one of them cannot find the menu the video uses. What is different between their computers?',
      },
      objectives: [
        { es: 'Identificas tu nivel de licencia, tu versión y tu service pack.', en: 'You identify your licence tier, your release and your service pack.' },
        { es: 'Distingues lo que hace SimulationXpress de lo que hace el complemento Simulation.', en: 'You tell apart what SimulationXpress does from what the Simulation add-in does.' },
        { es: 'Activas el complemento Simulation, o abres SimulationXpress si es lo que tienes.', en: 'You enable the Simulation add-in, or open SimulationXpress if that is what you have.' },
        { es: 'Justificas qué herramienta usar para un análisis estructural, de fluidos o de mecanismos.', en: 'You justify which tool to use for a structural, fluid or mechanism analysis.' },
      ],
      prerequisites: [
        { es: 'Saber crear y guardar una pieza en SOLIDWORKS (curso de CAD).', en: 'Knowing how to create and save a part in SOLIDWORKS (CAD course).' },
      ],
      keyTerms: ['sw-simulationxpress', 'sw-study', 'linear-static-analysis'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El mismo SOLIDWORKS puede tener capacidades de simulación muy distintas según la licencia. Antes de seguir cualquier procedimiento, averigua **qué tienes**: los bloques de pasos de este curso se adaptan a tu licencia, tu versión y el idioma de tu interfaz con los selectores de arriba de cada bloque.',
            en: 'The same SOLIDWORKS can have very different simulation capabilities depending on the licence. Before following any procedure, find out **what you have**: the step blocks in this course adapt to your licence, your release and your interface language through the selectors at the top of each block.',
          },
        },
        {
          kind: 'figure',
          diagram: 'c6-tiers',
          caption: {
            es: 'Cada nivel incluye al anterior. Flow Simulation y Motion son herramientas aparte, con objetivos propios.',
            en: 'Each tier includes the one before. Flow Simulation and Motion are separate tools with their own purposes.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Herramienta', en: 'Tool' },
            { es: 'Para qué sirve y su límite', en: 'What it is for, and its limit' },
          ],
          rows: [
            [{ es: 'SimulationXpress', en: 'SimulationXpress' }, { es: 'Asistente incluido con SOLIDWORKS: estudio estático lineal básico de **un solo sólido**, con sujeciones fijas y fuerza o presión sobre caras, sin sondeo ni listado de reacciones. No sustituye a Simulation.', en: 'Wizard included with SOLIDWORKS: a basic linear static study of **one solid body**, with fixed restraints and force or pressure on faces, no probe and no reaction listing. It does not replace Simulation.' }],
            [{ es: 'Simulation Standard', en: 'Simulation Standard' }, { es: 'El complemento Simulation: estático lineal de piezas y ensamblajes, además de fatiga y movimiento basado en tiempo. **Empieza con el estático lineal.**', en: 'The Simulation add-in: linear static for parts and assemblies, plus fatigue and time-based motion. **Start with linear static.**' }],
            [{ es: 'Simulation Professional', en: 'Simulation Professional' }, { es: 'Añade estudios como frecuencia, pandeo, térmico, prueba de caída y recipientes a presión, según la versión.', en: 'Adds studies such as frequency, buckling, thermal, drop test and pressure vessel, depending on the release.' }],
            [{ es: 'Simulation Premium', en: 'Simulation Premium' }, { es: 'Añade dinámica lineal, estudios no lineales (estáticos y dinámicos) y materiales compuestos.', en: 'Adds linear dynamics, nonlinear studies (static and dynamic) and composites.' }],
            [{ es: 'Flow Simulation y Motion', en: 'Flow Simulation and Motion' }, { es: 'Otros complementos: dinámica de fluidos (CFD) y movimiento de mecanismos. No son MEF estructural.', en: 'Other add-ins: fluid dynamics (CFD) and mechanism motion. They are not structural FEA.' }],
          ],
          caption: {
            es: 'Según el informe de mejora del curso (p. 11) y la [comparación oficial de paquetes de SOLIDWORKS Simulation](https://www.solidworks.com/product/solidworks-simulation). La lista exacta cambia con la versión: compruébala para la tuya.',
            en: 'Based on the course improvement report (p. 11) and the [official SOLIDWORKS Simulation package comparison](https://www.solidworks.com/product/solidworks-simulation). The exact list changes with the release: check it for yours.',
          },
        },
        { kind: 'h', text: { es: 'Tu versión y tu licencia', en: 'Your release and your licence' } },
        swCheckVersion,
        { kind: 'h', text: { es: 'Activar la herramienta', en: 'Turning the tool on' } },
        {
          kind: 'p',
          text: {
            es: 'Si tienes Simulation, el complemento viene instalado pero apagado. Si solo tienes SimulationXpress, lo abres desde el menú Herramientas con la pieza abierta. Elige tu licencia en el selector y verás el procedimiento que te corresponde.',
            en: 'If you have Simulation, the add-in is installed but switched off. If you only have SimulationXpress, you open it from the Tools menu with the part open. Pick your licence in the selector and you will see the procedure that applies to you.',
          },
        },
        swEnableAddIn,
        swOpenXpress,
        { kind: 'h', text: { es: 'Requisitos del equipo', en: 'Computer requirements' } },
        {
          kind: 'p',
          text: {
            es: 'SOLIDWORKS funciona en Windows y cada versión tiene sus propios requisitos de sistema operativo, memoria y tarjeta gráfica. No los copiamos aquí porque cambian con cada versión: consulta la [página oficial de requisitos del sistema](https://www.solidworks.com/support/system-requirements) para tu versión. En la práctica, una malla muy fina es lo que más memoria y tiempo pide; por eso los refinamientos de este módulo están pensados para resolverse en segundos o pocos minutos.',
            en: 'SOLIDWORKS runs on Windows, and each release has its own operating system, memory and graphics card requirements. We do not copy them here because they change with each release: check the [official system requirements page](https://www.solidworks.com/support/system-requirements) for your release. In practice, a very fine mesh is what demands the most memory and time, which is why the refinements in this module are sized to solve in seconds or a few minutes.',
          },
        },
        { kind: 'h', text: { es: 'Acceso equitativo y archivos', en: 'Fair access and files' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Sin licencia:** sigue la práctica con el cálculo manual, el laboratorio del voladizo y los valores de referencia (0.800 mm, 60 MPa nominal en la raíz, 30 MPa a media luz, 100 N y 20 000 N·mm). La parte de software la harás con la licencia institucional.',
              en: '**No licence:** follow the practice with the hand calculation, the cantilever lab and the reference values (0.800 mm, 60 MPa nominal at the root, 30 MPa at mid-span, 100 N and 20 000 N·mm). You will do the software part with the institutional licence.',
            },
            {
              es: '**Archivos STEP:** sirven para compartir la geometría entre programas y versiones, pero **no conservan el estudio** (material, sujeciones, cargas, malla) **ni el historial de operaciones**. Entrega siempre el archivo de SOLIDWORKS con su estudio.',
              en: '**STEP files:** they are good for sharing geometry between programs and releases, but they **do not keep the study** (material, fixtures, loads, mesh) **or the feature history**. Always hand in the SOLIDWORKS file with its study.',
            },
            {
              es: '**Versiones:** un archivo guardado en una versión nueva no se abre en una más antigua. Comprueba la versión del laboratorio antes de guardar tu práctica en casa.',
              en: '**Releases:** a file saved in a newer release does not open in an older one. Check the lab’s release before saving your practice at home.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: seguir un menú de otra versión', en: 'Common mistake: following another release’s menu' },
          text: {
            es: 'Un tutorial grabado en otra versión, o con la interfaz en otro idioma, puede tener los comandos en otro sitio o con otro nombre. No concluyas que «no tienes la función»: revisa tu versión, tu licencia y el idioma, y usa los selectores de los bloques de pasos.',
            en: 'A tutorial recorded in another release, or with the interface in another language, may have the commands somewhere else or under another name. Do not conclude that “you don’t have the feature”: check your release, licence and language, and use the step blocks’ selectors.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto: tu ficha de entorno', en: 'Challenge: your environment sheet' },
          text: {
            es: 'Antes de la siguiente lección, escribe en una ficha: versión y service pack, nivel de licencia, idioma de la interfaz, sistema de unidades del documento y el equipo donde trabajarás. Esa ficha será la primera línea de la etapa 4 (proceso) de tu informe.',
            en: 'Before the next lesson, write on a sheet: release and service pack, licence tier, interface language, document unit system and the computer you will work on. That sheet becomes the first line of stage 4 (solving) of your report.',
          },
        },
      ],
      recap: [
        { es: 'SimulationXpress: asistente estático lineal para un sólido, incluido con SOLIDWORKS.', en: 'SimulationXpress: a linear static wizard for one solid, included with SOLIDWORKS.' },
        { es: 'Standard empieza con el estático lineal; Professional y Premium añaden otros tipos de estudio.', en: 'Standard starts with linear static; Professional and Premium add other study types.' },
        { es: 'Ayuda › Acerca de SOLIDWORKS te da la versión; Herramientas › Complementos activa Simulation.', en: 'Help › About SOLIDWORKS gives you the release; Tools › Add-Ins enables Simulation.' },
        { es: 'STEP no guarda el estudio ni el historial: entrega el archivo nativo.', en: 'STEP keeps neither the study nor the history: hand in the native file.' },
      ],
      deepen: [
        { moduleId: 'statics', lessonId: 'linear-static-analysis' },
        { moduleId: 'foundations', lessonId: 'cae-in-design' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'model-and-study',
      title: { es: 'El modelo y el estudio: pieza, unidades y material', en: 'The model and the study: part, units and material' },
      summary: {
        es: 'Calculas la referencia a mano, construyes la viga con sus cotas y unidades, asignas un material con fuente y creas el estudio estático.',
        en: 'You work out the reference by hand, build the beam with its dimensions and units, assign a material with a source and create the static study.',
      },
      minutes: 25,
      hook: {
        es: 'Si escribes 200 en el módulo de Young pensando en GPa, ¿cuánto bajará tu viga de 200 mm?',
        en: 'If you type 200 for Young’s modulus thinking in GPa, how far will your 200 mm beam drop?',
      },
      objectives: [
        { es: 'Calculas $I$, $\\delta$, $\\sigma$ nominal y las reacciones de la práctica antes de simular.', en: 'You compute the practice’s $I$, $\\delta$, nominal $\\sigma$ and reactions before simulating.' },
        { es: 'Construyes la pieza con cotas y unidades coherentes con el cálculo manual.', en: 'You build the part with dimensions and units consistent with the hand calculation.' },
        { es: 'Asignas un material registrando valor, unidad y fuente de $E$ y $\\nu$.', en: 'You assign a material, recording value, unit and source of $E$ and $\\nu$.' },
        { es: 'Creas un estudio estático lineal y explicas qué hipótesis asume.', en: 'You create a linear static study and explain which assumptions it makes.' },
      ],
      prerequisites: [
        { es: 'Momento de inercia de un rectángulo y fórmula de flexión $\\sigma = Mc/I$ ([Nivelación](/learn/review/overview)).', en: 'Second moment of area of a rectangle and the flexure formula $\\sigma = Mc/I$ ([Review](/learn/review/overview)).' },
        { es: 'Licencia y versión identificadas ([lección anterior](/learn/first-simulation/before-solidworks)).', en: 'Licence and release identified ([previous lesson](/learn/first-simulation/before-solidworks)).' },
      ],
      keyTerms: ['euler-bernoulli-beam', 'hookes-law', 'poissons-ratio', 'sw-study', 'linear-static-analysis'],
      exercises: ['c6-reference-solution', 'c6-units-trap', 'c6-aluminium-beam'],
      blocks: [
        { kind: 'h', text: { es: 'Etapas 1 y 2: el problema y el modelo físico', en: 'Stages 1 and 2: the problem and the physical model' } },
        {
          kind: 'figure',
          diagram: 'c6-cantilever-setup',
          caption: {
            es: 'La práctica modelo: voladizo de acero empotrado en $x = 0$ con 100 N hacia abajo en la cara del extremo. Ejemplo didáctico; no procede de un estudio ejecutado.',
            en: 'The model practice: a steel cantilever built in at $x = 0$ with 100 N downwards on the end face. A teaching example; not taken from an executed study.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Dato', en: 'Data' },
            { es: 'Valor', en: 'Value' },
            { es: 'Dato', en: 'Data' },
            { es: 'Valor', en: 'Value' },
          ],
          rows: [
            [{ es: 'Longitud $L$', en: 'Length $L$' }, { es: '200 mm', en: '200 mm' }, { es: 'Fuerza $F$', en: 'Force $F$' }, { es: '100 N', en: '100 N' }],
            [{ es: 'Ancho $b$', en: 'Width $b$' }, { es: '20 mm', en: '20 mm' }, { es: 'Módulo $E$', en: 'Modulus $E$' }, { es: '200 000 MPa', en: '200 000 MPa' }],
            [{ es: 'Altura $h$', en: 'Depth $h$' }, { es: '10 mm', en: '10 mm' }, { es: 'Poisson $\\nu$', en: 'Poisson $\\nu$' }, { es: '0.30', en: '0.30' }],
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Hipótesis del modelo físico: material elástico lineal e isótropo, pequeños desplazamientos, empotramiento perfecto en la raíz y la fuerza como resultante en el extremo libre. Unidades: **N, mm y MPa** de principio a fin (1 MPa = 1 N/mm²).',
            en: 'Physical model assumptions: linear elastic isotropic material, small displacements, a perfect built-in end at the root and the force as a resultant at the free end. Units: **N, mm and MPa** from start to finish (1 MPa = 1 N/mm²).',
          },
        },
        { kind: 'h', text: { es: 'La referencia, calculada a mano', en: 'The reference, worked by hand' } },
        {
          kind: 'math',
          id: 'c6-rect-inertia',
          name: { es: 'Momento de inercia de un rectángulo', en: 'Second moment of area of a rectangle' },
          tex: 'I = \\frac{b\\,h^3}{12}',
          vars: [
            { sym: 'b', desc: { es: 'Ancho (perpendicular a la carga)', en: 'Width (perpendicular to the load)' }, unit: '\\mathrm{m}' },
            { sym: 'h', desc: { es: 'Altura (en la dirección de la carga)', en: 'Depth (in the load direction)' }, unit: '\\mathrm{m}' },
            { sym: 'I', desc: { es: 'Momento de inercia respecto al eje neutro', en: 'Second moment of area about the neutral axis' }, unit: '\\mathrm{m^4}' },
          ],
          tags: ['beam', 'section'],
        },
        {
          kind: 'math',
          id: 'c6-cantilever-tip-deflection',
          name: { es: 'Deflexión del extremo de un voladizo', en: 'Cantilever tip deflection' },
          tex: '\\delta = \\frac{F L^3}{3 E I}',
          caption: {
            es: 'Euler-Bernoulli: voladizo con una fuerza $F$ en el extremo libre. Ignora la deformación por cortante.',
            en: 'Euler–Bernoulli: a cantilever with a force $F$ at the free end. It ignores shear deformation.',
          },
          vars: [
            { sym: 'F', desc: { es: 'Fuerza en el extremo', en: 'End force' }, unit: '\\mathrm{N}' },
            { sym: 'L', desc: { es: 'Longitud del voladizo', en: 'Cantilever length' }, unit: '\\mathrm{m}' },
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{Pa}' },
            { sym: 'I', desc: { es: 'Momento de inercia', en: 'Second moment of area' }, unit: '\\mathrm{m^4}' },
          ],
          tags: ['beam', 'cantilever', 'reference'],
        },
        {
          kind: 'math',
          id: 'c6-cantilever-bending-stress',
          name: { es: 'Tensión nominal de flexión en un voladizo', en: 'Nominal bending stress in a cantilever' },
          tex: '\\sigma(x) = \\frac{M(x)\\,c}{I} = \\frac{F\\,(L - x)\\,c}{I}, \\qquad c = \\frac{h}{2}',
          caption: {
            es: '$x$ se mide desde el empotramiento. En la fibra superior es tracción y en la inferior, compresión.',
            en: '$x$ is measured from the built-in end. It is tension on the top fibre and compression on the bottom one.',
          },
          vars: [
            { sym: 'M(x)', desc: { es: 'Momento flector en la sección $x$', en: 'Bending moment at section $x$' }, unit: '\\mathrm{N\\,m}' },
            { sym: 'c', desc: { es: 'Distancia del eje neutro a la fibra extrema', en: 'Distance from the neutral axis to the extreme fibre' }, unit: '\\mathrm{m}' },
            { sym: 'x', desc: { es: 'Distancia desde el empotramiento', en: 'Distance from the built-in end' }, unit: '\\mathrm{m}' },
          ],
          tags: ['beam', 'cantilever', 'stress', 'reference'],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Momento de inercia', en: 'Second moment of area' },
              text: { es: 'La altura en la dirección de la carga es 10 mm.', en: 'The depth in the load direction is 10 mm.' },
              tex: 'I = \\frac{20 \\times 10^3}{12} = 1\\,666.67\\ \\mathrm{mm^4}',
            },
            {
              title: { es: 'Deflexión del extremo', en: 'Tip deflection' },
              text: { es: 'Es la magnitud principal de comparación.', en: 'This is the main comparison quantity.' },
              tex: '\\delta = \\frac{100 \\times 200^3}{3 \\times 200\\,000 \\times 1\\,666.67} = 0.800\\ \\mathrm{mm}',
            },
            {
              title: { es: 'Reacciones', en: 'Reactions' },
              text: { es: 'Del equilibrio del cuerpo completo.', en: 'From equilibrium of the whole body.' },
              tex: 'R = 100\\ \\mathrm{N} \\qquad M = F L = 20\\,000\\ \\mathrm{N\\cdot mm}',
            },
            {
              title: { es: 'Tensiones nominales', en: 'Nominal stresses' },
              text: {
                es: 'En la raíz, 60 MPa; a media luz ($x = 100$ mm), 30 MPa. Compararás la segunda: la primera cae justo donde el modelo sólido tiene una singularidad (lección 4).',
                en: 'At the root, 60 MPa; at mid-span ($x = 100$ mm), 30 MPa. You will compare the second one: the first falls exactly where the solid model has a singularity (lesson 4).',
              },
              tex: '\\sigma_0 = \\frac{20\\,000 \\times 5}{1\\,666.67} = 60\\ \\mathrm{MPa} \\qquad \\sigma_{100} = \\frac{10\\,000 \\times 5}{1\\,666.67} = 30\\ \\mathrm{MPa}',
            },
          ],
        },
        {
          kind: 'lab',
          lab: 'cantilever',
          preset: { F: 100, L: 200, b: 20, h: 10, E: 200000 },
          caption: {
            es: 'El laboratorio arranca con los datos de la práctica. Cambia $h$ o $E$ y anota cómo responden $\\delta$ y $\\sigma$ antes de hacerlo en SOLIDWORKS.',
            en: 'The lab starts with the practice data. Change $h$ or $E$ and note how $\\delta$ and $\\sigma$ respond before doing it in SOLIDWORKS.',
          },
        },
        { kind: 'h', text: { es: 'Etapa 3: la pieza en SOLIDWORKS', en: 'Stage 3: the part in SOLIDWORKS' } },
        swBuildPart,
        { kind: 'h', text: { es: 'El estudio y el material', en: 'The study and the material' } },
        {
          kind: 'p',
          text: {
            es: 'Un **estudio estático** resuelve $[K]\\{u\\} = \\{F\\}$ una sola vez: supone material lineal, pequeños desplazamientos y cargas aplicadas lentamente, sin inercia. Es exactamente lo que asume la fórmula de la viga, así que la comparación es justa. Para el material, lo que el solver necesita en un estudio estático lineal isótropo es $E$ y $\\nu$; la densidad solo importa si hay peso propio.',
            en: 'A **static study** solves $[K]\\{u\\} = \\{F\\}$ once: it assumes a linear material, small displacements and loads applied slowly, with no inertia. That is exactly what the beam formula assumes, so the comparison is fair. For the material, what the solver needs in an isotropic linear static study is $E$ and $\\nu$; density only matters if there is self-weight.',
          },
        },
        swStudyMaterial,
        swXpressOptionsMaterial,
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: GPa frente a MPa', en: 'Common mistake: GPa versus MPa' },
          text: {
            es: 'El acero tiene $E \\approx 200\\ \\mathrm{GPa} = 200\\,000\\ \\mathrm{MPa}$. Si escribes **200** en un campo en MPa, la viga es mil veces más flexible y la deflexión sale **800 mm** en lugar de 0.800 mm. Lo traicionero: la tensión sigue saliendo bien, porque en un voladizo isostático no depende de $E$. Fija las unidades del cuadro **antes** de escribir y anota valor, unidad y fuente.',
            en: 'Steel has $E \\approx 200\\ \\mathrm{GPa} = 200\\,000\\ \\mathrm{MPa}$. If you type **200** into a field in MPa, the beam is a thousand times more flexible and the deflection comes out at **800 mm** instead of 0.800 mm. The treacherous part: the stress still comes out right, because in a statically determinate cantilever it does not depend on $E$. Set the dialog’s units **before** typing, and record value, unit and source.',
          },
        },
        {
          kind: 'p',
          text: {
            es: '**Verificación de esta etapa:** antes de pasar a las sujeciones, comprueba tres cosas en tu ficha: el volumen de la pieza (40 000 mm³), las unidades del material (MPa) y los valores de $E$ y $\\nu$ que realmente quedaron asignados.',
            en: '**Verification for this stage:** before moving on to fixtures, check three things on your sheet: the part volume (40 000 mm³), the material units (MPa) and the values of $E$ and $\\nu$ that were actually assigned.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto: predice el aluminio', en: 'Challenge: predict the aluminium' },
          text: {
            es: 'Si cambias a un aluminio con $E = 70\\,000\\ \\mathrm{MPa}$, ¿cuánto bajará el extremo y cuánto valdrá la tensión a media luz? Escríbelo antes de comprobarlo en el ejercicio [Cambiar el material](/exercises/c6-aluminium-beam).',
            en: 'If you switch to an aluminium with $E = 70\\,000\\ \\mathrm{MPa}$, how far will the tip drop, and what will the mid-span stress be? Write it down before checking it in the exercise [Change the material](/exercises/c6-aluminium-beam).',
          },
        },
      ],
      recap: [
        { es: 'Referencia: $I = 1\\,666.67\\ \\mathrm{mm^4}$, $\\delta = 0.800\\ \\mathrm{mm}$, $\\sigma = 60$ MPa en la raíz y 30 MPa a media luz.', en: 'Reference: $I = 1\\,666.67\\ \\mathrm{mm^4}$, $\\delta = 0.800\\ \\mathrm{mm}$, $\\sigma = 60$ MPa at the root and 30 MPa at mid-span.' },
        { es: 'N, mm y MPa en todo el modelo: documento en MMGS y material en N/mm².', en: 'N, mm and MPa throughout: document in MMGS and material in N/mm².' },
        { es: 'Material con fuente: $E = 200\\,000$ MPa y $\\nu = 0.30$, escritos en tu ficha.', en: 'Material with a source: $E = 200\\,000$ MPa and $\\nu = 0.30$, written on your sheet.' },
        { es: 'Un error de GPa/MPa no se ve en las tensiones de un voladizo: se ve en el desplazamiento.', en: 'A GPa/MPa slip does not show in a cantilever’s stresses: it shows in the displacement.' },
      ],
      deepen: [
        { moduleId: 'elements', lessonId: 'bar-and-beam-elements' },
        { moduleId: 'mechanics', lessonId: 'hookes-law' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'fixtures-and-loads',
      title: { es: 'Sujeciones y cargas', en: 'Fixtures and loads' },
      summary: {
        es: 'Representas el empotramiento y la fuerza de forma coherente con la referencia, sin movimientos de cuerpo rígido, sin sobrerrestricción y sin crear singularidades evitables.',
        en: 'You represent the built-in end and the force consistently with the reference, without rigid-body motion, without over-constraint and without creating avoidable singularities.',
      },
      minutes: 20,
      hook: {
        es: '¿Dónde aplicas los 100 N: en un vértice, en una arista o en toda la cara del extremo? ¿Importa?',
        en: 'Where do you apply the 100 N: on a vertex, on an edge, or over the whole end face? Does it matter?',
      },
      objectives: [
        { es: 'Aplicas una geometría fija que elimina los movimientos de cuerpo rígido sin sobrerrestringir.', en: 'You apply a fixed geometry that removes rigid-body motion without over-constraining.' },
        { es: 'Aplicas una fuerza con la dirección, el sentido y la resultante correctos.', en: 'You apply a force with the correct direction, sense and resultant.' },
        { es: 'Justificas por qué una carga puntual crea una singularidad y cómo evitarla.', en: 'You justify why a point load creates a singularity and how to avoid it.' },
        { es: 'Predices las reacciones antes de ejecutar.', en: 'You predict the reactions before running.' },
      ],
      prerequisites: [
        { es: 'Restricciones y reacciones en el sistema $[K]\\{u\\} = \\{F\\}$ ([Ensamblaje](/learn/assembly/overview)).', en: 'Restraints and reactions in the system $[K]\\{u\\} = \\{F\\}$ ([Assembly](/learn/assembly/overview)).' },
        { es: 'La pieza con su estudio y material ([lección anterior](/learn/first-simulation/model-and-study)).', en: 'The part with its study and material ([previous lesson](/learn/first-simulation/model-and-study)).' },
      ],
      keyTerms: ['sw-fixture', 'boundary-condition', 'rigid-body-motion', 'over-constraint', 'stress-singularity', 'saint-venant-principle'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Las sujeciones y las cargas son la traducción de «cómo se sostiene y se carga la pieza» al lenguaje del solver. Es la etapa donde más fácil es construir un modelo que resuelve sin errores pero responde a otra pregunta. Dos reglas guían todo: **elimina los movimientos de cuerpo rígido sin bloquear desplazamientos físicos**, y **aplica la carga con la misma resultante que la referencia, sin concentrarla en un punto**.',
            en: 'Fixtures and loads translate “how the part is held and loaded” into the solver’s language. It is the stage where it is easiest to build a model that solves without errors but answers a different question. Two rules guide everything: **remove rigid-body motion without blocking physical displacements**, and **apply the load with the same resultant as the reference, without concentrating it at a point**.',
          },
        },
        { kind: 'h', text: { es: 'El empotramiento', en: 'The built-in end' } },
        {
          kind: 'p',
          text: {
            es: 'Un sólido tiene seis movimientos de cuerpo rígido (tres traslaciones y tres giros). Sin restricciones suficientes, $[K]$ es singular y el solver no puede resolver. La **geometría fija** sobre la cara de la raíz bloquea los tres desplazamientos de todos sus nodos: elimina los seis movimientos de golpe y representa el empotramiento de la teoría. Ojo: también impide que esa cara se contraiga por efecto Poisson, algo que un empotramiento real no hace del todo. Ese detalle produce efectos locales cerca de la raíz.',
            en: 'A solid has six rigid-body motions (three translations and three rotations). Without enough restraints, $[K]$ is singular and the solver cannot solve. **Fixed geometry** on the root face blocks the three displacements of all its nodes: it removes all six motions at once and represents the theory’s built-in end. Careful: it also stops that face from contracting through the Poisson effect, which a real built-in end does not fully do. That detail produces local effects near the root.',
          },
        },
        {
          kind: 'figure',
          diagram: 'boundary-conditions',
          caption: {
            es: 'Las cargas y restricciones habituales de un modelo sólido. En esta práctica usas solo dos: la cara fija en la raíz y una fuerza sobre la cara del extremo.',
            en: 'The usual loads and restraints in a solid model. This practice uses only two: the fixed face at the root and a force on the end face.',
          },
        },
        { kind: 'h', text: { es: 'La fuerza: dirección, resultante y dónde', en: 'The force: direction, resultant and where' } },
        {
          kind: 'figure',
          diagram: 'c6-load-application',
          caption: {
            es: 'La misma fuerza de 100 N repartida en la cara del extremo (finita) o concentrada en un vértice (singular).',
            en: 'The same 100 N force spread over the end face (finite) or concentrated on a vertex (singular).',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Dónde:** en toda la cara del extremo. Una fuerza finita sobre un punto o una arista implica tensión infinita en la teoría de la elasticidad: el valor local crece cada vez que refinas. Lejos de la cara, la forma exacta de aplicar la carga deja de importar (principio de Saint-Venant).',
              en: '**Where:** over the whole end face. A finite force on a point or an edge implies infinite stress in elasticity theory: the local value grows every time you refine. Away from the face, the exact way the load is applied stops mattering (Saint-Venant’s principle).',
            },
            {
              es: '**Dirección:** vertical, hacia abajo ($-y$). La normal de la cara del extremo es el eje de la viga: con la opción «Normal» aplicarías tracción axial, no flexión.',
              en: '**Direction:** vertical, downwards ($-y$). The end face’s normal is the beam axis: with the “Normal” option you would apply axial tension, not bending.',
            },
            {
              es: '**Resultante:** 100 N en total. Con varias entidades seleccionadas, «por elemento» multiplica la carga por el número de entidades.',
              en: '**Resultant:** 100 N in total. With several entities selected, “per item” multiplies the load by the number of entities.',
            },
          ],
        },
        swFixturesLoads,
        swXpressFixturesLoads,
        { kind: 'h', text: { es: 'Verifica antes de ejecutar', en: 'Verify before running' } },
        {
          kind: 'p',
          text: {
            es: 'Escribe ya lo que esperas: la reacción vertical en la cara empotrada debe ser **100 N hacia arriba** y el momento de reacción, **20 000 N·mm**. Comprueba visualmente que la flecha de la fuerza apunta hacia abajo y que el símbolo de sujeción está solo en la cara de la raíz. Estas predicciones son las que contrastarás en la lección siguiente.',
            en: 'Write down now what you expect: the vertical reaction on the fixed face must be **100 N upwards** and the reaction moment **20 000 N·mm**. Check visually that the force arrow points down and that the fixture symbol is only on the root face. These predictions are what you will test in the next lesson.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: la dirección «Normal»', en: 'Common mistake: the “Normal” direction' },
          text: {
            es: 'Es la opción por defecto de muchos cuadros de fuerza. En la cara del extremo produce una tracción de 100 N a lo largo de la viga: el resultado es un alargamiento de micras ($FL/EA = 0.0005\\ \\mathrm{mm}$) y ninguna flexión. Si tu deflexión en $y$ es prácticamente cero, revisa esto primero.',
            en: 'It is the default option in many force dialogs. On the end face it produces 100 N of tension along the beam: the result is a stretch of microns ($FL/EA = 0.0005\\ \\mathrm{mm}$) and no bending at all. If your $y$ deflection is practically zero, check this first.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto: errores deliberados', en: 'Challenge: deliberate mistakes' },
          text: {
            es: 'Duplica el estudio y rompe una cosa cada vez: quita la sujeción, aplica la fuerza en un vértice, o selecciona dos caras con «por elemento». Antes de ejecutar, escribe qué esperas ver (mensaje del solver, reacción, pico de tensión). Luego compruébalo y anota cómo lo diagnosticarías en un modelo ajeno.',
            en: 'Duplicate the study and break one thing at a time: remove the fixture, apply the force on a vertex, or select two faces with “per item”. Before running, write down what you expect to see (solver message, reaction, stress peak). Then check it and note how you would diagnose it in someone else’s model.',
          },
        },
      ],
      recap: [
        { es: 'Geometría fija en la cara de la raíz: elimina los seis movimientos de cuerpo rígido.', en: 'Fixed geometry on the root face: removes all six rigid-body motions.' },
        { es: 'Fuerza en toda la cara del extremo, en $-y$, 100 N en total: nunca en un vértice.', en: 'Force over the whole end face, in $-y$, 100 N in total: never on a vertex.' },
        { es: '«Normal» en la cara del extremo es tracción axial, no flexión.', en: '“Normal” on the end face is axial tension, not bending.' },
        { es: 'Predice las reacciones (100 N y 20 000 N·mm) antes de ejecutar.', en: 'Predict the reactions (100 N and 20 000 N·mm) before running.' },
      ],
      deepen: [
        { moduleId: 'statics', lessonId: 'loads-and-restraints' },
        { moduleId: 'statics', lessonId: 'stress-singularities' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'mesh-run-results',
      title: { es: 'Malla, ejecución y resultados', en: 'Mesh, run and results' },
      summary: {
        es: 'Mallas, ejecutas y lees los resultados donde tienen significado: deflexión del extremo, reacciones y tensión nominal en una sección alejada del empotramiento.',
        en: 'You mesh, run and read the results where they mean something: tip deflection, reactions and nominal stress at a section away from the built-in end.',
      },
      minutes: 25,
      hook: {
        es: 'Tu gráfico de von Mises marca en rojo, justo en el borde empotrado, un valor mayor que 60 MPa, y sube cada vez que refinas. ¿Falló tu modelo?',
        en: 'Your von Mises plot shows red, right on the fixed edge, a value above 60 MPa, and it rises every time you refine. Did your model fail?',
      },
      objectives: [
        { es: 'Generas una malla inicial y al menos tres refinamientos, registrando tamaño y número de elementos.', en: 'You generate an initial mesh and at least three refinements, recording size and element count.' },
        { es: 'Sondeas la deflexión del extremo, la tensión nominal en una sección y las reacciones.', en: 'You probe the tip deflection, the nominal stress at a section and the reactions.' },
        { es: 'Identificas la singularidad del borde empotrado y justificas excluir su máximo.', en: 'You identify the singularity at the fixed edge and justify excluding its maximum.' },
        { es: 'Explicas las pequeñas diferencias entre el sólido 3D y la teoría de vigas.', en: 'You explain the small differences between the 3D solid and beam theory.' },
      ],
      prerequisites: [
        { es: 'Interpolación y tamaño de elemento ([Discretización](/learn/discretization/overview)).', en: 'Interpolation and element size ([Discretization](/learn/discretization/overview)).' },
        { es: 'El estudio con sujeción y carga ([lección anterior](/learn/first-simulation/fixtures-and-loads)).', en: 'The study with fixture and load ([previous lesson](/learn/first-simulation/fixtures-and-loads)).' },
      ],
      keyTerms: ['mesh', 'sw-mesh-control', 'h-refinement', 'stress-singularity', 'beam-nominal-stress', 'reaction-force', 'von-mises-stress'],
      exercises: ['c6-shear-short-beam'],
      blocks: [
        { kind: 'h', text: { es: 'Etapas 3 y 4: malla y ejecución', en: 'Stages 3 and 4: mesh and run' } },
        {
          kind: 'p',
          text: {
            es: 'SOLIDWORKS malla los sólidos con tetraedros. Con calidad alta usa elementos cuadráticos, que representan bien la flexión aunque la viga solo tenga dos o tres elementos de alto. Empieza con la malla por defecto, anota su tamaño global y su número de elementos, y luego refina **al menos tres veces** sin cambiar nada más del modelo. Que solo cambie la malla es lo que hace válida la comparación.',
            en: 'SOLIDWORKS meshes solids with tetrahedra. With high quality it uses quadratic elements, which represent bending well even with only two or three elements through the depth. Start with the default mesh, record its global size and element count, then refine **at least three times** without changing anything else in the model. Changing only the mesh is what makes the comparison valid.',
          },
        },
        {
          kind: 'lab',
          lab: 'mesh-convergence',
          preset: { n: 2, order: 1 },
          caption: {
            es: 'Antes de refinar en SOLIDWORKS, mira en 1D cómo se acerca la solución a la exacta al aumentar el número de elementos y al pasar de elementos lineales a cuadráticos.',
            en: 'Before refining in SOLIDWORKS, see in 1D how the solution approaches the exact one as you add elements and as you go from linear to quadratic elements.',
          },
        },
        { kind: 'h', text: { es: 'Etapa 5: qué leer y dónde', en: 'Stage 5: what to read and where' } },
        {
          kind: 'figure',
          diagram: 'c6-stress-sections',
          caption: {
            es: 'Tensión $\\sigma_x$ en la fibra superior. La recta es la teoría de vigas; los puntos, las secciones donde sondeas. Junto al borde empotrado, el sólido 3D muestra un pico que no converge.',
            en: 'Stress $\\sigma_x$ on the top fibre. The straight line is beam theory; the dots are the sections you probe. Next to the fixed edge, the 3D solid shows a peak that does not converge.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Magnitud', en: 'Quantity' },
            { es: 'Dónde y cómo', en: 'Where and how' },
            { es: 'Referencia', en: 'Reference' },
          ],
          rows: [
            [
              { es: 'Deflexión $\\delta$', en: 'Deflection $\\delta$' },
              { es: '**UY** sondeado en la cara del extremo, a media altura', en: '**UY** probed on the end face, at mid-height' },
              { es: '0.800 mm (hacia abajo)', en: '0.800 mm (downwards)' },
            ],
            [
              { es: 'Reacción vertical', en: 'Vertical reaction' },
              { es: 'Fuerza de reacción en la cara empotrada, componente $y$', en: 'Reaction force on the fixed face, $y$ component' },
              { es: '100 N', en: '100 N' },
            ],
            [
              { es: 'Reacción axial', en: 'Axial reaction' },
              { es: 'Fuerza de reacción en la cara empotrada, componente $x$', en: 'Reaction force on the fixed face, $x$ component' },
              { es: '≈ 0 N (el momento es un par)', en: '≈ 0 N (the moment is a couple)' },
            ],
            [
              { es: 'Tensión nominal', en: 'Nominal stress' },
              { es: '**SX** sondeado en la cara superior a $x = 100$ mm (y a 50 mm)', en: '**SX** probed on the top face at $x = 100$ mm (and at 50 mm)' },
              { es: '30 MPa (y 45 MPa)', en: '30 MPa (and 45 MPa)' },
            ],
          ],
        },
        swMeshRunResults,
        swXpressRunResults,
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Nunca compares el máximo singular con 60 MPa', en: 'Never compare the singular maximum with 60 MPa' },
          text: {
            es: 'En el borde de la cara empotrada, el modelo impide todo desplazamiento mientras la viga intenta flectarse: la elasticidad predice ahí una tensión infinita. Por eso el máximo de von Mises o de SX en ese borde **crece al refinar** y no tiene un valor correcto. Los 60 MPa son una tensión **nominal** de la teoría de vigas. Compara en una sección alejada (a media luz) y documenta que excluiste el máximo no convergente.',
            en: 'At the edge of the fixed face, the model blocks every displacement while the beam tries to bend: elasticity predicts infinite stress there. That is why the von Mises or SX maximum on that edge **grows as you refine** and has no correct value. The 60 MPa is a **nominal** stress from beam theory. Compare at a section away from it (mid-span) and document that you excluded the non-converging maximum.',
          },
        },
        {
          kind: 'figure',
          diagram: 'stress-singularity',
          caption: {
            es: 'Una concentración real converge a un valor finito al refinar; una singularidad, no.',
            en: 'A real concentration converges to a finite value as you refine; a singularity does not.',
          },
        },
        { kind: 'h', text: { es: 'Por qué el sólido no da exactamente 0.800 mm', en: 'Why the solid does not give exactly 0.800 mm' } },
        {
          kind: 'p',
          text: {
            es: 'La referencia de Euler-Bernoulli y el modelo sólido 3D no describen exactamente el mismo problema, así que una diferencia pequeña es esperable aun con una malla perfecta:',
            en: 'The Euler–Bernoulli reference and the 3D solid model do not describe exactly the same problem, so a small difference is expected even with a perfect mesh:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Deformación por cortante.** El sólido la incluye y la viga no. Aquí añade unos 0.0016 mm (un 0.2 %); en vigas cortas pesa mucho más.',
              en: '**Shear deformation.** The solid includes it and the beam does not. Here it adds about 0.0016 mm (0.2 %); in short beams it matters much more.',
            },
            {
              es: '**Empotramiento local.** La cara fija no puede contraerse por Poisson, lo que rigidiza un poco la zona de la raíz.',
              en: '**Local clamp effects.** The fixed face cannot contract through Poisson’s effect, which stiffens the root region slightly.',
            },
            {
              es: '**Error de discretización.** Un modelo de desplazamientos es más rígido que el problema exacto: al refinar, $\\delta$ suele acercarse a su valor límite por debajo.',
              en: '**Discretisation error.** A displacement-based model is stiffer than the exact problem: as you refine, $\\delta$ usually approaches its limit from below.',
            },
          ],
        },
        {
          kind: 'math',
          id: 'c6-shear-deflection',
          name: { es: 'Deflexión adicional por cortante (Timoshenko)', en: 'Additional shear deflection (Timoshenko)' },
          tex: '\\delta_s = \\frac{F L}{\\kappa\\, G A}, \\qquad G = \\frac{E}{2(1+\\nu)}',
          caption: {
            es: 'Con $\\kappa = 5/6$ (sección rectangular), $G = 76\\,923$ MPa y $A = 200\\ \\mathrm{mm^2}$: $\\delta_s = 0.00156$ mm.',
            en: 'With $\\kappa = 5/6$ (rectangular section), $G = 76\\,923$ MPa and $A = 200\\ \\mathrm{mm^2}$: $\\delta_s = 0.00156$ mm.',
          },
          vars: [
            { sym: '\\kappa', desc: { es: 'Factor de corrección por cortante', en: 'Shear correction factor' }, unit: '-' },
            { sym: 'G', desc: { es: 'Módulo de cortante', en: 'Shear modulus' }, unit: '\\mathrm{Pa}' },
            { sym: 'A', desc: { es: 'Área de la sección', en: 'Section area' }, unit: '\\mathrm{m^2}' },
          ],
          tags: ['beam', 'shear', 'timoshenko'],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Reto: mira crecer el pico', en: 'Challenge: watch the peak grow' },
          text: {
            es: 'Aplica un control de malla cada vez más fino en la cara empotrada. Antes de ejecutar, predice qué pasará con el máximo del borde, con $\\delta$ y con la tensión a media luz. Después compara tu predicción y explícala con la figura de arriba. Para la parte de cortante, resuelve el ejercicio [Cuándo importa la deformación por cortante](/exercises/c6-shear-short-beam).',
            en: 'Apply an ever finer mesh control on the fixed face. Before running, predict what will happen to the edge maximum, to $\\delta$ and to the mid-span stress. Then compare with your prediction and explain it with the figure above. For the shear part, solve the exercise [When shear deformation matters](/exercises/c6-shear-short-beam).',
          },
        },
      ],
      recap: [
        { es: 'Al menos tres refinamientos, cambiando solo la malla; anota tamaño y número de elementos.', en: 'At least three refinements, changing only the mesh; record size and element count.' },
        { es: 'Lee UY en el extremo, SX a media luz y las reacciones en la cara empotrada.', en: 'Read UY at the tip, SX at mid-span and the reactions on the fixed face.' },
        { es: 'El máximo en el borde empotrado es singular: nunca lo compares con los 60 MPa nominales.', en: 'The maximum on the fixed edge is singular: never compare it with the nominal 60 MPa.' },
        { es: 'Sólido frente a viga: cortante (+0.2 %), efectos del empotramiento y error de malla.', en: 'Solid versus beam: shear (+0.2 %), clamp effects and mesh error.' },
      ],
      deepen: [
        { moduleId: 'meshing', lessonId: 'mesh-convergence' },
        { moduleId: 'meshing', lessonId: 'local-refinement' },
        { moduleId: 'statics', lessonId: 'interpreting-results' },
      ],
    },

    // -----------------------------------------------------------------------
    {
      id: 'verify-and-report',
      title: { es: 'Verificar e informar', en: 'Verify and report' },
      summary: {
        es: 'Compruebas el equilibrio, construyes la tabla de convergencia, calculas el error, aplicas los criterios de aceptación y preparas la entrega de la práctica.',
        en: 'You check equilibrium, build the convergence table, compute the error, apply the acceptance criteria and prepare the practice hand-in.',
      },
      minutes: 25,
      hook: {
        es: 'Tu deflexión sale 0.79 mm. ¿Es «buena»? ¿Respecto a qué, y quién decide cuánto error es aceptable?',
        en: 'Your deflection comes out at 0.79 mm. Is that “good”? Compared with what, and who decides how much error is acceptable?',
      },
      objectives: [
        { es: 'Compruebas el equilibrio de fuerzas y momentos con los resultados del estudio.', en: 'You check force and moment equilibrium with the study results.' },
        { es: 'Calculas el error relativo frente a la referencia y la variación entre refinamientos.', en: 'You compute the relative error against the reference and the change between refinements.' },
        { es: 'Decides si aceptas el resultado aplicando tolerancias explícitas y justificadas.', en: 'You decide whether to accept the result by applying explicit, justified tolerances.' },
        { es: 'Entregas la práctica completa: CAD y estudio, tabla, cálculo manual y discusión.', en: 'You hand in the full practice: CAD and study, table, hand calculation and discussion.' },
      ],
      prerequisites: [
        { es: 'Resultados de al menos tres mallas ([lección anterior](/learn/first-simulation/mesh-run-results)).', en: 'Results from at least three meshes ([previous lesson](/learn/first-simulation/mesh-run-results)).' },
      ],
      keyTerms: ['relative-error-metric', 'mesh-convergence', 'solution-verification', 'reaction-force', 'validation'],
      exercises: ['c6-convergence-table', 'c6-moment-from-probe', 'c6-deeper-beam'],
      blocks: [
        { kind: 'h', text: { es: 'Etapa 6: verificación', en: 'Stage 6: verification' } },
        {
          kind: 'p',
          text: {
            es: 'Verificar es reunir evidencia de que **resolviste bien el modelo que planteaste**. No demuestra que el modelo represente la realidad: eso es validación, y exige ensayos. La concordancia con una fórmula es evidencia bajo hipótesis compartidas, no una validación experimental.',
            en: 'Verifying means gathering evidence that **you solved the model you set up correctly**. It does not prove that the model represents reality: that is validation, and it needs tests. Agreement with a formula is evidence under shared assumptions, not experimental validation.',
          },
        },
        { kind: 'h', text: { es: '1. Equilibrio', en: '1. Equilibrium' }, level: 3 },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Fuerzas', en: 'Forces' },
              text: {
                es: 'La suma de reacciones en $y$ debe igualar la carga, con signo contrario. Una tolerancia docente razonable es un desbalance de 1 % o menos.',
                en: 'The sum of reactions in $y$ must equal the load, with the opposite sign. A reasonable teaching tolerance is an imbalance of 1 % or less.',
              },
              tex: '\\frac{|\\sum R_y - F|}{F} \\times 100 \\le 1\\ \\%',
            },
            {
              title: { es: 'Momento a partir de una sección', en: 'Moment from a section' },
              text: {
                es: 'Con sólidos, el momento de la raíz aparece como un par de fuerzas axiales. Compruébalo de forma indirecta: despeja $M$ de la tensión sondeada a media luz y compáralo con $F(L - x)$. Si $\\sigma_{100} \\approx 30$ MPa, el momento en esa sección es 10 000 N·mm, y por equilibrio el de la raíz es 20 000 N·mm.',
                en: 'With solids, the root moment shows up as a couple of axial forces. Check it indirectly: solve for $M$ from the stress probed at mid-span and compare it with $F(L - x)$. If $\\sigma_{100} \\approx 30$ MPa, the moment at that section is 10 000 N·mm, and by equilibrium the root moment is 20 000 N·mm.',
              },
              tex: 'M_{100} = \\frac{\\sigma_{100}\\, I}{c} = \\frac{30 \\times 1\\,666.67}{5} = 10\\,000\\ \\mathrm{N\\cdot mm} = F\\,(L - 100)',
            },
          ],
        },
        { kind: 'h', text: { es: '2. Error y convergencia', en: '2. Error and convergence' }, level: 3 },
        {
          kind: 'math',
          id: 'c6-relative-error',
          name: { es: 'Error relativo frente a una referencia', en: 'Relative error against a reference' },
          tex: 'e = 100\\,\\frac{|q_{MEF} - q_{ref}|}{|q_{ref}|}\\ \\ [\\%]',
          caption: {
            es: 'Solo con una referencia no nula. Si la referencia es casi cero, usa una diferencia absoluta o una escala físicamente justificada.',
            en: 'Only against a non-zero reference. If the reference is close to zero, use an absolute difference or a physically justified scale.',
          },
          vars: [
            { sym: 'q_{MEF}', desc: { es: 'Valor del modelo (por ejemplo $\\delta$)', en: 'Model value (for example $\\delta$)' }, unit: '-' },
            { sym: 'q_{ref}', desc: { es: 'Valor de referencia independiente', en: 'Independent reference value' }, unit: '-' },
          ],
          tags: ['verification', 'error'],
        },
        {
          kind: 'math',
          id: 'c6-refinement-change',
          name: { es: 'Variación entre refinamientos sucesivos', en: 'Change between successive refinements' },
          tex: '\\Delta_k = 100\\,\\frac{|q_k - q_{k-1}|}{|q_k|}\\ \\ [\\%]',
          caption: {
            es: 'No necesita referencia: es la comprobación que podrás hacer en problemas sin fórmula.',
            en: 'It needs no reference: it is the check you can still make on problems without a formula.',
          },
          vars: [
            { sym: 'q_k', desc: { es: 'Valor con la malla $k$ (más fina)', en: 'Value with mesh $k$ (finer)' }, unit: '-' },
            { sym: 'q_{k-1}', desc: { es: 'Valor con la malla anterior', en: 'Value with the previous mesh' }, unit: '-' },
          ],
          tags: ['verification', 'convergence'],
        },
        {
          kind: 'p',
          text: {
            es: 'Copia esta plantilla en tu informe y llénala con **tus** resultados. Define antes de resolver la magnitud de interés y no cambies nada salvo la malla entre filas.',
            en: 'Copy this template into your report and fill it with **your** results. Define the quantity of interest before solving, and change nothing but the mesh between rows.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Malla', en: 'Mesh' },
            { es: 'Tamaño $h$ (mm)', en: 'Size $h$ (mm)' },
            { es: 'Elementos / nodos', en: 'Elements / nodes' },
            { es: '$\\delta$ (mm)', en: '$\\delta$ (mm)' },
            { es: '$e$ vs 0.800 (%)', en: '$e$ vs 0.800 (%)' },
            { es: '$\\Delta_k$ (%)', en: '$\\Delta_k$ (%)' },
            { es: '$\\sigma_x$ a 100 mm (MPa)', en: '$\\sigma_x$ at 100 mm (MPa)' },
            { es: '$\\sum R_y$ (N)', en: '$\\sum R_y$ (N)' },
          ],
          rows: [
            [{ es: '1 (inicial)', en: '1 (initial)' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '-', en: '-' }, { es: '___', en: '___' }, { es: '___', en: '___' }],
            [{ es: '2', en: '2' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }],
            [{ es: '3', en: '3' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }],
            [{ es: '4', en: '4' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }, { es: '___', en: '___' }],
          ],
          caption: {
            es: 'Plantilla en blanco. Añade una columna de observaciones: tipo y orden de elemento, controles de malla, tiempo de cálculo y advertencias del solver.',
            en: 'Blank template. Add a notes column: element type and order, mesh controls, solve time and solver warnings.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: '$h$ (mm)', en: '$h$ (mm)' },
            { es: 'Elementos (ilustrativo)', en: 'Elements (illustrative)' },
            { es: '$\\delta$ (mm, ilustrativo)', en: '$\\delta$ (mm, illustrative)' },
            { es: 'Error vs 0.800 mm', en: 'Error vs 0.800 mm' },
          ],
          rows: [
            [{ es: '20', en: '20' }, { es: '120', en: '120' }, { es: '0.700', en: '0.700' }, { es: '12.50 %', en: '12.50 %' }],
            [{ es: '10', en: '10' }, { es: '540', en: '540' }, { es: '0.770', en: '0.770' }, { es: '3.75 %', en: '3.75 %' }],
            [{ es: '5', en: '5' }, { es: '3 200', en: '3,200' }, { es: '0.792', en: '0.792' }, { es: '1.00 %', en: '1.00 %' }],
            [{ es: '2.5', en: '2.5' }, { es: '18 500', en: '18,500' }, { es: '0.799', en: '0.799' }, { es: '0.125 %', en: '0.125 %' }],
          ],
          caption: {
            es: '**Ilustrativo:** valores hipotéticos con finalidad didáctica, tomados del informe de mejora del curso. **No son resultados de un solver**; muestran cómo se lee una tabla que converge.',
            en: '**Illustrative:** hypothetical values for teaching, taken from the course improvement report. **They are not solver results**; they show how a converging table reads.',
          },
        },
        {
          kind: 'figure',
          diagram: 'mesh-convergence',
          caption: {
            es: 'Una magnitud global como $\\delta$ se estabiliza al refinar. Si tu curva no se aplana, revisa la malla o la magnitud que elegiste.',
            en: 'A global quantity such as $\\delta$ levels off as you refine. If your curve does not flatten, check the mesh or the quantity you chose.',
          },
        },
        { kind: 'h', text: { es: '3. Criterios de aceptación', en: '3. Acceptance criteria' }, level: 3 },
        {
          kind: 'list',
          ordered: true,
          items: [
            { es: '**Equilibrio** de fuerzas y momentos (reacción vertical de 100 N, desbalance ≤ 1 %).', en: '**Equilibrium** of forces and moments (100 N vertical reaction, imbalance ≤ 1 %).' },
            { es: '**Deformada razonable**: la viga baja en el extremo, con la escala de deformación anotada.', en: '**Sensible deformed shape**: the beam drops at the tip, with the deformation scale noted.' },
            { es: '**Restricciones y reacciones** donde deben estar, sin advertencias del solver sin explicar.', en: '**Restraints and reactions** where they belong, with no unexplained solver warnings.' },
            { es: '**Calidad de malla** aceptable (sin elementos distorsionados señalados por el programa).', en: '**Mesh quality** acceptable (no distorted elements flagged by the program).' },
            { es: '**Variación entre dos refinamientos sucesivos** de $\\delta$ ≤ 2 %.', en: '**Change between two successive refinements** of $\\delta$ ≤ 2 %.' },
            { es: '**Comparación independiente** con la referencia, con el error calculado y discutido.', en: '**Independent comparison** with the reference, with the error computed and discussed.' },
            { es: '**Estabilidad en el punto de lectura**: la tensión se lee lejos de zonas singulares, y la exclusión del máximo singular queda documentada.', en: '**Stability where you read**: the stress is read away from singular regions, and the exclusion of the singular maximum is documented.' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Las tolerancias son acuerdos, no leyes', en: 'Tolerances are agreements, not laws' },
          text: {
            es: 'El 2 % en desplazamiento y el 1 % en reacciones son **tolerancias docentes iniciales** para esta práctica. No son criterios universales de diseño: en un proyecto real, la tolerancia depende del propósito, de la magnitud, de la incertidumbre de los datos y del modelo de referencia.',
            en: 'The 2 % on displacement and 1 % on reactions are **initial teaching tolerances** for this practice. They are not universal design criteria: in a real project the tolerance depends on the purpose, the quantity, the uncertainty of the data and the reference model.',
          },
        },
        { kind: 'h', text: { es: 'Etapa 7: interpretación y entrega', en: 'Stage 7: interpretation and hand-in' } },
        {
          kind: 'list',
          items: [
            { es: '**Archivo CAD y estudio** de SOLIDWORKS (nativo, no STEP), con la versión anotada.', en: '**CAD file and study** in SOLIDWORKS (native, not STEP), with the release noted.' },
            { es: '**Tabla de tres o más refinamientos** completa, con $e$ y $\\Delta_k$.', en: '**Table of three or more refinements**, complete with $e$ and $\\Delta_k$.' },
            { es: '**Cálculo manual** de $I$, $\\delta$, $\\sigma$ y reacciones.', en: '**Hand calculation** of $I$, $\\delta$, $\\sigma$ and reactions.' },
            { es: '**Discusión**: diferencias sólido/viga (cortante, empotramiento, malla), exclusión del máximo singular, límites del modelo y si el resultado responde al objetivo.', en: '**Discussion**: solid/beam differences (shear, clamp, mesh), exclusion of the singular maximum, the model’s limits and whether the result answers the objective.' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Error frecuente: una sola malla y von Mises', en: 'Common mistake: one mesh and von Mises' },
          text: {
            es: 'Con una sola malla no tienes evidencia de convergencia, por bien que coincida el número. Y no compares von Mises con $Mc/I$: von Mises es siempre positivo y combina componentes; para la flexión compara **SX**, que conserva el signo (tracción arriba, compresión abajo).',
            en: 'With a single mesh you have no convergence evidence, however well the number matches. And do not compare von Mises with $Mc/I$: von Mises is always positive and combines components; for bending, compare **SX**, which keeps the sign (tension on top, compression underneath).',
          },
        },
        { kind: 'h', text: { es: 'Etapa 8: reto autónomo', en: 'Stage 8: self-directed challenge' } },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Predice, resuelve, corrige', en: 'Predict, solve, correct' },
          text: {
            es: 'Cambia **una** cosa: la altura a $h = 20$ mm, o el material a un aluminio. Antes de ejecutar, escribe tu predicción de $\\delta$, $\\sigma_{100}$ y las reacciones, con su razonamiento. Después resuelve en SOLIDWORKS y autocorrígete con el ejercicio [Viga el doble de alta](/exercises/c6-deeper-beam). Si tu predicción falló, explica qué supuesto no tuviste en cuenta.',
            en: 'Change **one** thing: the depth to $h = 20$ mm, or the material to an aluminium. Before running, write down your prediction of $\\delta$, $\\sigma_{100}$ and the reactions, with your reasoning. Then solve in SOLIDWORKS and self-correct with the exercise [A beam twice as deep](/exercises/c6-deeper-beam). If your prediction missed, explain which assumption you overlooked.',
          },
        },
        { kind: 'h', text: { es: 'Autoevaluación del módulo', en: 'Module self-check' } },
        { kind: 'quiz', quiz: 'c6-quiz' },
      ],
      recap: [
        { es: 'Verificar: equilibrio, referencia y convergencia. Validar es otra cosa (ensayos).', en: 'Verify: equilibrium, reference and convergence. Validation is something else (tests).' },
        { es: '$e$ compara con la referencia; $\\Delta_k$ compara mallas sucesivas y no necesita fórmula.', en: '$e$ compares with the reference; $\\Delta_k$ compares successive meshes and needs no formula.' },
        { es: 'Tolerancias docentes: ≤ 2 % entre refinamientos y ≤ 1 % en reacciones, no universales.', en: 'Teaching tolerances: ≤ 2 % between refinements and ≤ 1 % on reactions, not universal.' },
        { es: 'Entrega: CAD y estudio, tabla de ≥ 3 refinamientos, cálculo manual y discusión.', en: 'Hand-in: CAD and study, a table of ≥ 3 refinements, hand calculation and discussion.' },
      ],
      deepen: [
        { moduleId: 'validation', lessonId: 'verification-validation' },
        { moduleId: 'validation', lessonId: 'benchmarking' },
        { moduleId: 'validation', lessonId: 'simulation-reporting' },
      ],
    },
  ],
}
