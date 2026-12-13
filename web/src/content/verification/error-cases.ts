import type { ErrorCase } from './types'

/**
 * Deliberate-error catalogue (report §10, page 12). Each case states what the
 * student sees, the hypothesis to test, a diagnostic and a justified fix.
 *
 * Solver messages are described generically on purpose: their exact wording
 * changes between SOLIDWORKS versions and interface languages.
 */
export const errorCases: ErrorCase[] = [
  {
    id: 'err-missing-restraint',
    title: { es: 'Falta una restricción', en: 'Missing restraint' },
    summary: {
      es: 'El modelo puede moverse como cuerpo rígido: el solver se detiene o da desplazamientos absurdos.',
      en: 'The model can move as a rigid body: the solver stops or returns absurd displacements.',
    },
    symptom: {
      es: 'Una escuadra se sujeta solo con una restricción de rodillo en la base y se carga lateralmente. El solver se detiene con un mensaje de modelo **inestable** o **insuficientemente restringido**. Si se fuerza la solución, los desplazamientos salen enormes y la deformada muestra la pieza trasladándose o girando entera.',
      en: 'A bracket is held only by a roller restraint on its base and loaded sideways. The solver stops with a message about an **unstable** or **insufficiently constrained** model. If you force a solution, the displacements are huge and the deformed shape shows the whole part translating or rotating.',
    },
    hypotheses: [
      {
        id: 'rigid-body',
        text: { es: 'Queda libre al menos un movimiento de cuerpo rígido.', en: 'At least one rigid-body motion is left free.' },
        correct: true,
        feedback: {
          es: 'Sin restricciones suficientes, la matriz de rigidez es singular: existe un desplazamiento que no deforma nada y no cuesta energía, así que no hay solución única.',
          en: 'Without enough restraints the stiffness matrix is singular: there is a displacement that deforms nothing and costs no energy, so there is no unique solution.',
        },
      },
      {
        id: 'coarse-mesh',
        text: { es: 'La malla es demasiado gruesa.', en: 'The mesh is too coarse.' },
        correct: false,
        feedback: {
          es: 'Una malla gruesa da resultados poco precisos (y algo más rígidos), pero no crea mecanismos. El mensaje de inestabilidad no se arregla refinando.',
          en: 'A coarse mesh gives inaccurate (and somewhat stiffer) results, but it doesn’t create mechanisms. The instability message won’t go away by refining.',
        },
      },
      {
        id: 'load-too-big',
        text: { es: 'La carga es demasiado grande.', en: 'The load is too large.' },
        correct: false,
        feedback: {
          es: 'En un estudio lineal la respuesta es proporcional a la carga: una carga mayor escala los resultados, pero no vuelve inestable al modelo.',
          en: 'In a linear study the response is proportional to the load: a larger load scales the results, but it doesn’t make the model unstable.',
        },
      },
      {
        id: 'material',
        text: { es: 'El material es demasiado blando.', en: 'The material is too soft.' },
        correct: false,
        feedback: {
          es: 'Un módulo bajo da desplazamientos grandes pero finitos y proporcionales; no produce un mensaje de modelo insuficientemente restringido.',
          en: 'A low modulus gives large but finite, proportional displacements; it doesn’t produce an insufficient-restraint message.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: la restricción de rodillo solo impide el movimiento normal a la base; las traslaciones en el plano de la base y el giro alrededor de su normal quedan libres, y la carga lateral actúa justo en esa dirección.',
      en: 'Hypothesis: the roller restraint only prevents motion normal to the base; translations in the plane of the base and rotation about its normal are left free, and the side load acts in exactly that direction.',
    },
    diagnostic: {
      es: 'Haz el diagrama de cuerpo libre y cuenta qué movimientos impide cada sujeción (en 3D hay 6 movimientos de cuerpo rígido). Como diagnóstico, puedes resolver una vez con la opción de estabilizar con resortes blandos y mirar la deformada: la dirección en que “vuela” la pieza es el movimiento libre.',
      en: 'Draw the free-body diagram and count which motions each fixture prevents (in 3D there are 6 rigid-body motions). As a diagnostic, you can solve once with the option that stabilises the model with soft springs and look at the deformed shape: the direction in which the part “flies off” is the free motion.',
    },
    correction: {
      es: 'Añade la sujeción que representa el apoyo real (por ejemplo, los pernos que fijan la escuadra). Los resortes blandos sirven para diagnosticar, no para entregar: un modelo bien apoyado no los necesita. Verifica después que las reacciones equilibran la carga.',
      en: 'Add the fixture that represents the real support (for example, the bolts holding the bracket). Soft springs are for diagnosis, not for the final model: a properly supported model doesn’t need them. Then check the reactions balance the load.',
    },
    courseModule: 'first-simulation',
    referenceModule: 'statics',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-over-constraint',
    title: { es: 'Sobrerrestricción', en: 'Over-constraint' },
    summary: {
      es: 'Se bloquean grados de libertad que en la realidad se mueven: el modelo sale demasiado rígido.',
      en: 'Degrees of freedom that really move are blocked: the model comes out too stiff.',
    },
    symptom: {
      es: 'En la [viga biapoyada de referencia](/verification#ref-simply-supported-beam) el estudiante aplica sujeción fija en las dos caras extremas. La flecha central sale cerca de 0.24 mm en lugar de 1.221 mm, y aparecen tensiones altas en los extremos.',
      en: 'In the [reference simply supported beam](/verification#ref-simply-supported-beam) the student applies a fixed restraint on both end faces. The mid-span deflection comes out near 0.24 mm instead of 1.221 mm, and high stresses appear at the ends.',
    },
    hypotheses: [
      {
        id: 'over-constraint',
        text: { es: 'Los apoyos bloquean giros y alargamientos que la viga real tiene libres.', en: 'The supports block rotations and lengthening that the real beam is free to have.' },
        correct: true,
        feedback: {
          es: 'Con los dos extremos fijos la viga trabaja como biempotrada: su flecha teórica es $qL^4/(384EI)$, cinco veces menor que la biapoyada. Las reacciones lo delatan: aparecen momentos y fuerzas axiales en los apoyos.',
          en: 'With both ends fixed the beam behaves as clamped–clamped: its theoretical deflection is $qL^4/(384EI)$, five times smaller than simply supported. The reactions give it away: moments and axial forces appear at the supports.',
        },
      },
      {
        id: 'wrong-e',
        text: { es: 'El módulo de Young es demasiado alto.', en: 'Young’s modulus is too high.' },
        correct: false,
        feedback: {
          es: 'Es razonable sospecharlo, pero un $E$ equivocado escala la flecha sin cambiar las reacciones ni concentrar tensiones en los extremos. Aquí las reacciones tienen componentes que una viga biapoyada no puede tener.',
          en: 'A reasonable suspicion, but a wrong $E$ scales the deflection without changing the reactions or concentrating stress at the ends. Here the reactions have components a simply supported beam cannot have.',
        },
      },
      {
        id: 'coarse-mesh',
        text: { es: 'La malla gruesa rigidiza el modelo.', en: 'The coarse mesh stiffens the model.' },
        correct: false,
        feedback: {
          es: 'Una malla gruesa sí es algo más rígida, pero el efecto es de unos pocos %, no un factor 5, y desaparece al refinar. Este error persiste con cualquier malla.',
          en: 'A coarse mesh is indeed somewhat stiffer, but the effect is a few %, not a factor of 5, and it disappears with refinement. This error persists with any mesh.',
        },
      },
      {
        id: 'load-low',
        text: { es: 'La carga aplicada es menor que la indicada.', en: 'The applied load is smaller than specified.' },
        correct: false,
        feedback: {
          es: 'Compruébalo con la suma de reacciones verticales: si da 2000 N, la carga está bien. En este caso la suma es correcta; lo que está mal es cómo se reparte.',
          en: 'Check it with the sum of vertical reactions: if it is 2000 N, the load is right. In this case the sum is correct; what is wrong is how it is shared.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: la sujeción fija bloquea los giros de los extremos y el alargamiento de la fibra inferior, que en una viga biapoyada están libres.',
      en: 'Hypothesis: the fixed restraint blocks the end rotations and the lengthening of the bottom fibre, which are free in a simply supported beam.',
    },
    diagnostic: {
      es: 'Lista las reacciones por componente en cada apoyo. En una viga biapoyada solo debe haber fuerzas verticales de 1000 N; un momento de reacción o una fuerza axial significativa demuestra la sobrerrestricción.',
      en: 'List the reactions per component at each support. A simply supported beam should only have vertical forces of 1000 N; a reaction moment or a significant axial force proves the over-constraint.',
    },
    correction: {
      es: 'Restringe solo lo que restringe el apoyo real: en un extremo, desplazamiento vertical y axial en la arista inferior; en el otro, solo el vertical. Añade una restricción lateral mínima. Repite y compara con 1.221 mm.',
      en: 'Restrain only what the real support restrains: at one end, vertical and axial displacement on the bottom edge; at the other, vertical only. Add a minimal sideways restraint. Re-run and compare with 1.221 mm.',
    },
    courseModule: 'materials-loads',
    referenceModule: 'statics',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-point-load',
    title: { es: 'Fuerza concentrada en una esquina o punto', en: 'Concentrated force at a corner or point' },
    summary: {
      es: 'Una fuerza en un vértice o arista crea una singularidad: la tensión local crece sin límite al refinar.',
      en: 'A force on a vertex or edge creates a singularity: the local stress grows without bound as you refine.',
    },
    symptom: {
      es: 'Para cargar el voladizo, el estudiante aplica los 100 N en un vértice del extremo libre. La tensión máxima aparece justo en ese vértice y casi se duplica cada vez que refina la malla; la deflexión del extremo apenas cambia.',
      en: 'To load the cantilever, the student applies the 100 N on a vertex of the free end. The maximum stress appears right at that vertex and almost doubles every time the mesh is refined; the tip deflection barely changes.',
    },
    hypotheses: [
      {
        id: 'singularity',
        text: { es: 'La carga puntual crea una singularidad de tensión.', en: 'The point load creates a stress singularity.' },
        correct: true,
        feedback: {
          es: 'Una fuerza finita sobre un área nula da una tensión teórica infinita. El modelo numérico solo muestra un valor finito porque los elementos tienen tamaño; al reducirlo, el pico sube.',
          en: 'A finite force over zero area gives an infinite theoretical stress. The numerical model only shows a finite value because elements have a size; as you shrink them, the peak rises.',
        },
      },
      {
        id: 'needs-more-refinement',
        text: { es: 'Falta refinar más: todavía no converge.', en: 'It needs more refinement: it hasn’t converged yet.' },
        correct: false,
        feedback: {
          es: 'Refinar empeora el pico, nunca lo estabiliza. Que la deflexión ya no cambie mientras el pico sigue subiendo es la firma de una singularidad.',
          en: 'Refining makes the peak worse, it never settles it. A deflection that no longer changes while the peak keeps rising is the signature of a singularity.',
        },
      },
      {
        id: 'real-concentration',
        text: { es: 'Es una concentración de tensiones real del material.', en: 'It is a real stress concentration in the material.' },
        correct: false,
        feedback: {
          es: 'Una concentración real (un agujero, un radio) tiene un valor finito que converge. Aquí el valor depende del tamaño del elemento, no de la geometría.',
          en: 'A real concentration (a hole, a radius) has a finite value that converges. Here the value depends on the element size, not on the geometry.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: la carga se aplicó a una entidad sin área (vértice o arista), lo que produce una singularidad local.',
      en: 'Hypothesis: the load was applied to an entity without area (vertex or edge), which produces a local singularity.',
    },
    diagnostic: {
      es: 'Refina localmente dos o tres veces y anota el pico y un valor a unos tres elementos de distancia. Si el pico crece sin límite mientras el valor alejado se estabiliza, es singular. La [calculadora de convergencia](/verification#convergence-calculator) lo muestra claramente.',
      en: 'Refine locally two or three times and record the peak and a value about three elements away. If the peak grows without bound while the distant value settles, it is singular. The [convergence calculator](/verification#convergence-calculator) shows it clearly.',
    },
    correction: {
      es: 'Aplica la fuerza sobre el área real por la que entra (la cara completa, o una cara dividida con líneas de partición para el área de contacto). Si el detalle local no interesa, evalúa lejos de la carga (Saint-Venant) y documenta que excluyes ese pico.',
      en: 'Apply the force over the real area it enters through (the whole face, or a face split with split lines for the contact area). If the local detail isn’t of interest, evaluate away from the load (Saint-Venant) and document that you exclude that peak.',
    },
    courseModule: 'materials-loads',
    referenceModule: 'statics',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-contact-change',
    title: { es: 'Contacto cambiado de unido a sin penetración', en: 'Contact changed from bonded to no penetration' },
    summary: {
      es: 'Al pasar de contacto unido a sin penetración, piezas que solo se sostenían por la unión quedan libres.',
      en: 'Switching from bonded to no-penetration contact leaves parts free that were only held by the bond.',
    },
    symptom: {
      es: 'Un ensamblaje de placa y soporte funcionaba con contacto unido (adherido). El estudiante cambia el contacto a **sin penetración** para ser “más realista”. Ahora el estudio tarda mucho más, muestra iteraciones y termina con un aviso de inestabilidad o con la placa deslizándose y separándose del soporte.',
      en: 'A plate-and-support assembly ran fine with bonded contact. The student switches the contact to **no penetration** to be “more realistic”. Now the study takes much longer, shows iterations and ends with an instability warning or with the plate sliding and separating from the support.',
    },
    hypotheses: [
      {
        id: 'unrestrained-part',
        text: { es: 'La placa ya no tiene nada que le impida deslizar o separarse.', en: 'The plate no longer has anything preventing it from sliding or separating.' },
        correct: true,
        feedback: {
          es: 'El contacto sin penetración solo impide que las caras se atraviesen: no transmite tracción ni (sin fricción) fuerza tangencial. Si la placa no tiene otra sujeción, le quedan movimientos de cuerpo rígido.',
          en: 'No-penetration contact only stops faces passing through each other: it transmits no tension and (without friction) no tangential force. If the plate has no other restraint, it is left with rigid-body motions.',
        },
      },
      {
        id: 'mesh-incompatible',
        text: { es: 'Las mallas de las dos piezas no coinciden.', en: 'The meshes of the two parts don’t match.' },
        correct: false,
        feedback: {
          es: 'No es la causa principal. Las mallas incompatibles pueden afectar la precisión en la zona de contacto, pero no explican que la placa se separe o deslice entera.',
          en: 'Not the main cause. Incompatible meshes can affect accuracy at the contact, but they don’t explain the whole plate separating or sliding.',
        },
      },
      {
        id: 'contact-always-better',
        text: { es: 'El contacto sin penetración siempre es más exacto; el problema es otro.', en: 'No-penetration contact is always more accurate; the problem is elsewhere.' },
        correct: false,
        feedback: {
          es: 'El tipo de contacto debe elegirse según la física: unido si las piezas están realmente soldadas o pegadas; sin penetración si pueden separarse. Además, el contacto convierte el estudio en no lineal (iterativo).',
          en: 'The contact type must follow the physics: bonded if the parts are really welded or glued; no penetration if they can separate. Also, contact makes the study nonlinear (iterative).',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: con el contacto unido, la placa estaba sostenida a través de la interfaz. Con contacto sin penetración y sin fricción, nada la sostiene en tracción ni en tangencial.',
      en: 'Hypothesis: with bonded contact, the plate was held through the interface. With frictionless no-penetration contact, nothing holds it in tension or tangentially.',
    },
    diagnostic: {
      es: 'Mira la deformada a escala real (1:1) y la presión de contacto: ¿hay huecos que se abren? ¿La placa se desplaza en bloque? Revisa si cada pieza tiene, por sí sola o mediante conectores, sus seis movimientos de cuerpo rígido impedidos.',
      en: 'Look at the deformed shape at true scale (1:1) and at the contact pressure: are gaps opening? Is the plate moving as a block? Check whether each part has its six rigid-body motions prevented, by itself or through connectors.',
    },
    correction: {
      es: 'Representa lo que de verdad une las piezas: pernos (conectores), soldadura (contacto unido local) o fricción con precarga. Si las piezas pueden separarse, mantén el contacto sin penetración y añade las restricciones o conectores que las sostienen. Documenta que el estudio es no lineal.',
      en: 'Represent what really joins the parts: bolts (connectors), a weld (local bonded contact) or friction with preload. If the parts can separate, keep no-penetration contact and add the restraints or connectors that hold them. Document that the study is nonlinear.',
    },
    courseModule: 'idealization',
    referenceModule: 'nonlinear',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-coarse-mesh',
    title: { es: 'Malla demasiado gruesa', en: 'Mesh too coarse' },
    summary: {
      es: 'Un elemento a través del espesor o del radio: la tensión máxima sale baja y cambia mucho al refinar.',
      en: 'One element through the thickness or the radius: the peak stress comes out low and changes a lot with refinement.',
    },
    symptom: {
      es: 'En la [placa con agujero](/verification#ref-plate-hole) el estudiante usa la malla por defecto: hay unos pocos elementos alrededor del agujero. La tensión máxima sale 48 MPa en lugar de unos 62.7 MPa; el mapa de colores se ve “a manchas” y salta de un elemento a otro.',
      en: 'In the [plate with a hole](/verification#ref-plate-hole) the student uses the default mesh: just a few elements around the hole. The peak stress comes out at 48 MPa instead of about 62.7 MPa; the colour map looks blotchy and jumps from element to element.',
    },
    hypotheses: [
      {
        id: 'coarse',
        text: { es: 'La malla es demasiado gruesa para el gradiente de tensión del agujero.', en: 'The mesh is too coarse for the stress gradient at the hole.' },
        correct: true,
        feedback: {
          es: 'Pocos elementos no pueden representar la subida rápida de tensión en el borde del agujero; el pico se promedia hacia abajo. Al refinar debe subir y estabilizarse.',
          en: 'Few elements cannot represent the steep stress rise at the edge of the hole; the peak is averaged down. With refinement it should rise and settle.',
        },
      },
      {
        id: 'singularity',
        text: { es: 'El agujero es una singularidad.', en: 'The hole is a singularity.' },
        correct: false,
        feedback: {
          es: 'Un agujero redondo es una concentración finita: su máximo converge. Una singularidad (esquina viva, carga puntual) crecería sin límite.',
          en: 'A round hole is a finite concentration: its maximum converges. A singularity (sharp corner, point load) would grow without bound.',
        },
      },
      {
        id: 'wrong-load',
        text: { es: 'La carga está mal aplicada.', en: 'The load is wrongly applied.' },
        correct: false,
        feedback: {
          es: 'Compruébalo con la tensión lejos del agujero (20 MPa) y las reacciones (10 kN). Si coinciden, la carga está bien y el problema es local.',
          en: 'Check it with the stress far from the hole (20 MPa) and the reactions (10 kN). If they match, the load is right and the problem is local.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: la discretización no resuelve el gradiente de tensión en el borde del agujero.',
      en: 'Hypothesis: the discretisation does not resolve the stress gradient at the edge of the hole.',
    },
    diagnostic: {
      es: 'Haz al menos tres mallas, refinando con un control de malla en el agujero, y mide en el mismo punto. Lleva los valores a la [calculadora de convergencia](/verification#convergence-calculator). Otro indicio: una gran diferencia entre tensión nodal y elemental en la zona.',
      en: 'Make at least three meshes, refining with a mesh control on the hole, and measure at the same point. Put the values into the [convergence calculator](/verification#convergence-calculator). Another clue: a big difference between nodal and element stress in the area.',
    },
    correction: {
      es: 'Refina donde está el gradiente (control de malla en el agujero), usa elementos de segundo orden y documenta la convergencia: cambio $\\le 2\\,\\%$ entre los dos últimos refinamientos.',
      en: 'Refine where the gradient is (mesh control on the hole), use second-order elements and document the convergence: change $\\le 2\\,\\%$ between the last two refinements.',
    },
    courseModule: 'discretization',
    referenceModule: 'meshing',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-units',
    title: { es: 'Unidades incompatibles (GPa ingresado como MPa)', en: 'Incompatible units (GPa entered as MPa)' },
    summary: {
      es: 'El módulo de Young se escribe 200 con unidades de MPa: los desplazamientos salen 1000 veces mayores.',
      en: 'Young’s modulus typed as 200 with MPa units: displacements come out 1000 times larger.',
    },
    symptom: {
      es: 'En el voladizo, el estudiante crea un material personalizado y escribe $E = 200$ pensando en GPa, pero el campo está en N/mm² (MPa). La deflexión del extremo sale **800 mm** en lugar de 0.800 mm. Curiosamente, la tensión en $x = 100$ mm sí sale 30 MPa, como el cálculo manual.',
      en: 'In the cantilever, the student creates a custom material and types $E = 200$ thinking of GPa, but the field is in N/mm² (MPa). The tip deflection comes out **800 mm** instead of 0.800 mm. Oddly, the stress at $x = 100$ mm does come out at 30 MPa, like the hand calculation.',
    },
    hypotheses: [
      {
        id: 'units-e',
        text: { es: 'El módulo de Young está 1000 veces por debajo por un error de unidades.', en: 'Young’s modulus is 1000 times too low because of a units error.' },
        correct: true,
        feedback: {
          es: 'El factor exacto de 1000 es la pista: 1 GPa = 1000 MPa. En una estructura isostática las tensiones solo dependen de cargas y geometría, por eso coinciden; los desplazamientos escalan con $1/E$.',
          en: 'The exact factor of 1000 is the clue: 1 GPa = 1000 MPa. In a statically determinate structure the stresses depend only on loads and geometry, which is why they match; displacements scale with $1/E$.',
        },
      },
      {
        id: 'units-load',
        text: { es: 'La fuerza se ingresó en kN en lugar de N.', en: 'The force was entered in kN instead of N.' },
        correct: false,
        feedback: {
          es: 'Un error en la carga escalaría **igual** tensiones y desplazamientos. Aquí las tensiones están bien y solo fallan los desplazamientos.',
          en: 'A load error would scale stresses and displacements **equally**. Here the stresses are right and only the displacements are wrong.',
        },
      },
      {
        id: 'missing-restraint',
        text: { es: 'Falta una restricción.', en: 'A restraint is missing.' },
        correct: false,
        feedback: {
          es: 'Con un mecanismo el solver avisaría de inestabilidad y las reacciones no equilibrarían la carga. Aquí las reacciones son correctas.',
          en: 'With a mechanism the solver would warn about instability and the reactions wouldn’t balance the load. Here the reactions are correct.',
        },
      },
      {
        id: 'large-displacement',
        text: { es: 'Hace falta un análisis de grandes desplazamientos.', en: 'A large-displacement analysis is needed.' },
        correct: false,
        feedback: {
          es: '800 mm en una viga de 200 mm es físicamente absurdo; activar no linealidad geométrica solo escondería el error de datos.',
          en: '800 mm on a 200 mm beam is physically absurd; switching on geometric nonlinearity would only hide the input error.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: el valor de $E$ se ingresó en una unidad distinta de la que muestra el campo.',
      en: 'Hypothesis: the value of $E$ was entered in a different unit from the one the field shows.',
    },
    diagnostic: {
      es: 'Compara con el cálculo manual: si el cociente de desplazamientos es exactamente 1000 y las tensiones coinciden, el error está en la rigidez. Abre las propiedades del material y lee la unidad junto a cada valor.',
      en: 'Compare with the hand calculation: if the displacement ratio is exactly 1000 and the stresses match, the error is in the stiffness. Open the material properties and read the unit next to each value.',
    },
    correction: {
      es: 'Ingresa $E = 200\\,000$ MPa (= 200 GPa = $2 \\times 10^{11}$ N/m²) y registra en el informe las propiedades con su unidad y su fuente. Ojo: en problemas con desplazamientos impuestos o hiperestáticos, un $E$ erróneo también cambia las tensiones.',
      en: 'Enter $E = 200\\,000$ MPa (= 200 GPa = $2 \\times 10^{11}$ N/m²) and record the properties with their units and source in the report. Beware: in problems with prescribed displacements or statically indeterminate ones, a wrong $E$ also changes the stresses.',
    },
    courseModule: 'materials-loads',
    referenceModule: 'mechanics',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-reentrant-corner',
    title: { es: 'Esquina entrante viva', en: 'Sharp re-entrant corner' },
    summary: {
      es: 'En una esquina interior sin radio la tensión teórica es infinita: el máximo nunca converge.',
      en: 'At an inner corner without a radius the theoretical stress is infinite: the maximum never converges.',
    },
    symptom: {
      es: 'Una escuadra en L, modelada con la esquina interior en ángulo recto sin redondeo, se carga en su extremo. La tensión máxima aparece en la esquina interior y sube en cada refinamiento (por ejemplo, 180, 230 y 290 MPa) sin estabilizarse, mientras el desplazamiento del extremo cambia menos de 1 %.',
      en: 'An L-bracket, modelled with a square inner corner and no fillet, is loaded at its end. The maximum stress appears at the inner corner and rises with every refinement (say 180, 230 and 290 MPa) without settling, while the end displacement changes less than 1 %.',
    },
    hypotheses: [
      {
        id: 'singular-corner',
        text: { es: 'La esquina viva es una singularidad geométrica.', en: 'The sharp corner is a geometric singularity.' },
        correct: true,
        feedback: {
          es: 'Con radio cero, la solución elástica da tensión infinita en el vértice. El valor numérico solo refleja el tamaño del elemento, así que no tiene significado físico.',
          en: 'With zero radius, the elastic solution gives infinite stress at the vertex. The numerical value only reflects the element size, so it has no physical meaning.',
        },
      },
      {
        id: 'more-refinement',
        text: { es: 'Hay que refinar hasta que se estabilice.', en: 'Keep refining until it settles.' },
        correct: false,
        feedback: {
          es: 'No se estabilizará nunca. Si el desplazamiento ya convergió y el pico sigue subiendo, refinar más solo produce un número más grande.',
          en: 'It will never settle. If the displacement has converged and the peak keeps rising, more refinement just produces a bigger number.',
        },
      },
      {
        id: 'yield',
        text: { es: 'El material está fluyendo en la esquina.', en: 'The material is yielding at the corner.' },
        correct: false,
        feedback: {
          es: 'Un estudio lineal no modela la fluencia: la tensión sigue creciendo sin límite aunque supere $\\sigma_y$. La fluencia local puede ocurrir en la realidad, pero no explica este síntoma numérico.',
          en: 'A linear study does not model yielding: the stress keeps growing without limit even beyond $\\sigma_y$. Local yielding may happen in reality, but it doesn’t explain this numerical symptom.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: la geometría tiene una esquina entrante de radio cero, que produce una singularidad.',
      en: 'Hypothesis: the geometry has a zero-radius re-entrant corner, which produces a singularity.',
    },
    diagnostic: {
      es: 'Refina localmente tres veces y lleva el pico a la [calculadora](/verification#convergence-calculator): el cambio entre refinamientos no baja. Compara con un valor en una sección alejada, que sí converge.',
      en: 'Refine locally three times and put the peak into the [calculator](/verification#convergence-calculator): the change between refinements does not drop. Compare with a value at a section further away, which does converge.',
    },
    correction: {
      es: 'Modela el radio real de la pieza (toda esquina fabricada tiene uno) y converge el pico con control de malla, o evalúa la tensión nominal en una sección alejada y documenta que excluyes el máximo singular.',
      en: 'Model the part’s real fillet radius (every manufactured corner has one) and converge the peak with a mesh control, or evaluate the nominal stress at a section away from it and document that you exclude the singular maximum.',
    },
    courseModule: 'discretization',
    referenceModule: 'meshing',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-wrong-symmetry',
    title: { es: 'Condición de simetría equivocada', en: 'Wrong symmetry condition' },
    summary: {
      es: 'En el plano de corte de un medio modelo se aplica sujeción fija en lugar de simetría.',
      en: 'On the cut plane of a half model a fixed restraint is applied instead of symmetry.',
    },
    symptom: {
      es: 'Para ahorrar tiempo, el estudiante modela media [viga biapoyada](/verification#ref-simply-supported-beam), cortada en el centro de la luz, y aplica sujeción fija en la cara de corte. La flecha central sale **cero**, la flecha máxima es diminuta y la reacción en el apoyo es 375 N en lugar de 1000 N.',
      en: 'To save time, the student models half of the [simply supported beam](/verification#ref-simply-supported-beam), cut at mid-span, and applies a fixed restraint on the cut face. The mid-span deflection is **zero**, the maximum deflection is tiny and the support reaction is 375 N instead of 1000 N.',
    },
    hypotheses: [
      {
        id: 'fixed-on-cut',
        text: { es: 'La cara de corte está sobrerrestringida: debería tener restricción de simetría.', en: 'The cut face is over-restrained: it should have a symmetry restraint.' },
        correct: true,
        feedback: {
          es: 'Un plano de simetría solo impide el desplazamiento normal al plano; la sección central de la viga sí baja. Con sujeción fija, el medio modelo es una viga empotrada–apoyada de 500 mm, cuyo apoyo toma $3qL/8 = 375$ N.',
          en: 'A symmetry plane only prevents displacement normal to the plane; the beam’s mid-section does move down. With a fixed restraint, the half model is a 500 mm propped cantilever whose prop takes $3qL/8 = 375$ N.',
        },
      },
      {
        id: 'load-not-halved',
        text: { es: 'Olvidó dividir la carga entre dos.', en: 'The load wasn’t halved.' },
        correct: false,
        feedback: {
          es: 'Con la carga sin dividir, reacciones y flecha saldrían **mayores** de lo esperado. Aquí salen menores y la flecha central es cero.',
          en: 'With the load not halved, reactions and deflection would come out **larger** than expected. Here they are smaller and the mid-span deflection is zero.',
        },
      },
      {
        id: 'coarse-mesh',
        text: { es: 'La malla del medio modelo es demasiado gruesa.', en: 'The half model’s mesh is too coarse.' },
        correct: false,
        feedback: {
          es: 'Ninguna malla hace que el centro de una viga biapoyada no se mueva. Un desplazamiento exactamente nulo indica una restricción.',
          en: 'No mesh makes the middle of a simply supported beam stay still. An exactly zero displacement points to a restraint.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: la cara de corte recibió una sujeción fija en lugar de una restricción de simetría.',
      en: 'Hypothesis: the cut face received a fixed restraint instead of a symmetry restraint.',
    },
    diagnostic: {
      es: 'Lista las reacciones en la cara de corte: en un plano de simetría no puede haber fuerza en el plano (aquí aparece una fuerza vertical de 625 N). Comprueba también que geometría, material, cargas **y** apoyos sean simétricos respecto de ese plano.',
      en: 'List the reactions on the cut face: on a symmetry plane there can be no in-plane force (here a 625 N vertical force appears). Also check that geometry, material, loads **and** supports are symmetric about that plane.',
    },
    correction: {
      es: 'Usa la restricción de simetría en la cara de corte. Aplica la mitad de la carga total (1000 N en la mitad de la cara superior) y verifica: reacción en el apoyo 1000 N, flecha central 1.221 mm. Si la carga no es simétrica, no uses simetría.',
      en: 'Use the symmetry restraint on the cut face. Apply half the total load (1000 N on half of the top face) and check: support reaction 1000 N, mid-span deflection 1.221 mm. If the load is not symmetric, don’t use symmetry.',
    },
    courseModule: 'idealization',
    referenceModule: 'statics',
  },

  // -------------------------------------------------------------------------
  {
    id: 'err-wrong-material',
    title: { es: 'Material equivocado', en: 'Wrong material assigned' },
    summary: {
      es: 'Se asigna aluminio en lugar de acero: los desplazamientos salen unas 3 veces mayores.',
      en: 'Aluminium is assigned instead of steel: displacements come out about 3 times larger.',
    },
    symptom: {
      es: 'En el voladizo de acero, la deflexión del extremo sale cerca de 2.3 mm en lugar de 0.800 mm, aunque la tensión en $x = 100$ mm coincide (30 MPa) y las reacciones equilibran la carga. El factor de seguridad que muestra el programa tampoco corresponde al acero especificado.',
      en: 'In the steel cantilever, the tip deflection comes out near 2.3 mm instead of 0.800 mm, although the stress at $x = 100$ mm matches (30 MPa) and the reactions balance the load. The factor of safety the program shows doesn’t match the specified steel either.',
    },
    hypotheses: [
      {
        id: 'material',
        text: { es: 'La pieza tiene asignado otro material, con menor módulo.', en: 'The part has another material assigned, with a lower modulus.' },
        correct: true,
        feedback: {
          es: 'El cociente de desplazamientos ≈ 2.9 coincide con la razón de módulos acero/aluminio (≈ 200/70 GPa). Las tensiones no cambian porque el problema es isostático.',
          en: 'The displacement ratio ≈ 2.9 matches the steel/aluminium modulus ratio (≈ 200/70 GPa). The stresses don’t change because the problem is statically determinate.',
        },
      },
      {
        id: 'units',
        text: { es: 'Es un error de unidades en $E$.', en: 'It is a units error in $E$.' },
        correct: false,
        feedback: {
          es: 'Un error de unidades da factores de 1000 o de $10^6$, no de 2.9. Un factor “raro” como este apunta a un material distinto.',
          en: 'A units error gives factors of 1000 or $10^6$, not 2.9. An “odd” factor like this points to a different material.',
        },
      },
      {
        id: 'coarse-mesh',
        text: { es: 'La malla es demasiado gruesa.', en: 'The mesh is too coarse.' },
        correct: false,
        feedback: {
          es: 'Una malla gruesa hace al modelo **más rígido**, con desplazamientos menores, no mayores.',
          en: 'A coarse mesh makes the model **stiffer**, with smaller displacements, not larger.',
        },
      },
    ],
    cause: {
      es: 'Hipótesis: se asignó un material distinto del especificado (o no se cambió el que estaba por defecto o el de otra pieza).',
      en: 'Hypothesis: a material other than the specified one was assigned (or the default one, or another part’s, was never changed).',
    },
    diagnostic: {
      es: 'Abre el material de **cada** cuerpo y compara $E$, $\\nu$, densidad y límite elástico con la especificación. Calcula el cociente de desplazamientos y compáralo con el cociente de módulos.',
      en: 'Open the material of **every** body and compare $E$, $\\nu$, density and yield strength with the specification. Compute the displacement ratio and compare it with the modulus ratio.',
    },
    correction: {
      es: 'Asigna el material especificado, con su fuente (biblioteca del programa o ficha técnica), y anota sus propiedades en el informe. En ensamblajes revisa cuerpo por cuerpo. Recalcula el factor de seguridad con el límite elástico correcto.',
      en: 'Assign the specified material, with its source (the program’s library or a datasheet), and record its properties in the report. In assemblies check body by body. Recompute the factor of safety with the correct yield strength.',
    },
    courseModule: 'materials-loads',
    referenceModule: 'mechanics',
  },
]
