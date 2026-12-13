import type { Quiz } from '../types'

/**
 * Self-assessment for course module 8 (`materials-loads`). Prediction, diagnosis and
 * model-choice questions with explanatory feedback on every option (report §13).
 */
export const materialsLoadsQuiz: Quiz[] = [
  {
    id: 'c8-quiz',
    moduleId: 'materials-loads',
    title: { es: 'Autoevaluación: materiales y cargas', en: 'Self-assessment: materials and loads' },
    questions: [
      {
        kind: 'numeric',
        id: 'units-deflection',
        prompt: {
          es: 'El voladizo de referencia da 0.800 mm con $E = 200\\,000$ MPa. Si por error escribes $E = 200$ en un campo en MPa, ¿qué flecha dará el modelo?',
          en: 'The reference cantilever gives 0.800 mm with $E = 200,000$ MPa. If you mistakenly type $E = 200$ into a field in MPa, what deflection will the model give?',
        },
        answer: 800,
        tolerance: 0.01,
        unit: '\\mathrm{mm}',
        explanation: {
          es: 'La flecha escala con $1/E$: $E$ es 1000 veces menor, así que $\\delta = 0.800 \\times 1000 = 800$ mm, cuatro veces la longitud de la viga. Una comprobación de orden de magnitud lo detecta de inmediato.',
          en: 'Deflection scales with $1/E$: $E$ is 1000 times smaller, so $\\delta = 0.800 \\times 1000 = 800$ mm, four times the beam’s length. An order-of-magnitude check catches it immediately.',
        },
      },
      {
        kind: 'single',
        id: 'stress-looks-fine',
        prompt: {
          es: 'Diagnóstico: en una viga biapoyada, la tensión máxima coincide con tu cálculo a mano, pero el desplazamiento es mil veces mayor. ¿Qué revisas?',
          en: 'Diagnosis: on a simply supported beam, the peak stress matches your hand calculation but the displacement is a thousand times larger. What do you check?',
        },
        options: [
          {
            text: { es: 'Las unidades del módulo de elasticidad.', en: 'The units of the elastic modulus.' },
            correct: true,
            feedback: {
              es: 'Correcto. En una viga isostática la tensión sale del equilibrio y no depende de $E$; el desplazamiento sí. Un factor 1000 es la firma de un error GPa/MPa.',
              en: 'Right. In a statically determinate beam the stress comes from equilibrium and does not depend on $E$; the displacement does. A factor of 1000 is the signature of a GPa/MPa error.',
            },
          },
          {
            text: { es: 'La malla: hay que refinarla.', en: 'The mesh: it needs refining.' },
            feedback: {
              es: 'Refinar cambia un desplazamiento global unos pocos por ciento, no mil veces. Y si la tensión ya coincide, la malla no es el problema.',
              en: 'Refining changes a global displacement by a few per cent, not a thousandfold. And if the stress already matches, the mesh is not the problem.',
            },
          },
          {
            text: { es: 'El valor de la carga.', en: 'The load value.' },
            feedback: {
              es: 'Si la carga estuviera mal, la tensión tampoco coincidiría con tu cálculo. Aquí solo falla una magnitud que depende de la rigidez.',
              en: 'If the load were wrong, the stress would not match your calculation either. Here only a stiffness-dependent quantity is off.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'point-vs-udl',
        prompt: {
          es: 'Antes de calcular: una viga biapoyada lleva la misma carga total $W$, primero en el centro y luego uniforme en toda la luz. ¿Cómo cambia el momento flector máximo al pasar de la puntual a la uniforme?',
          en: 'Before calculating: a simply supported beam carries the same total load $W$, first at midspan and then uniformly over the whole span. How does the peak bending moment change going from the point load to the uniform load?',
        },
        options: [
          {
            text: { es: 'No cambia: la resultante es la misma.', en: 'It does not change: the resultant is the same.' },
            feedback: {
              es: 'La misma resultante da las mismas **reacciones**, pero no el mismo momento: importa dónde actúa la carga.',
              en: 'The same resultant gives the same **reactions**, but not the same moment: where the load acts matters.',
            },
          },
          {
            text: { es: 'Se reduce a la mitad: de $WL/4$ a $WL/8$.', en: 'It halves: from $WL/4$ to $WL/8$.' },
            correct: true,
            feedback: {
              es: 'Correcto. Por eso la carga puntual es conservadora para la tensión; la flecha baja de $WL^3/48EI$ a $5WL^3/384EI$ (×0.625).',
              en: 'Right. That is why the point load is conservative for stress; the deflection drops from $WL^3/48EI$ to $5WL^3/384EI$ (×0.625).',
            },
          },
          {
            text: { es: 'Se duplica, porque la carga ocupa más longitud.', en: 'It doubles, because the load covers more length.' },
            feedback: {
              es: 'Al repartir la carga, parte de ella actúa cerca de los apoyos con poco brazo: el momento máximo baja, no sube.',
              en: 'Spreading the load puts part of it near the supports with a short lever arm: the peak moment goes down, not up.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'pressure-resultant',
        prompt: {
          es: 'Aplicas una presión de 0.05 MPa sobre una cara plana de 200 × 100 mm. ¿Cuánto deben sumar las reacciones en la dirección de la presión?',
          en: 'You apply a pressure of 0.05 MPa on a flat 200 × 100 mm face. What must the reactions add up to in the direction of the pressure?',
        },
        answer: 1000,
        tolerance: 0.01,
        unit: '\\mathrm{N}',
        explanation: {
          es: '$R = p \\cdot A = 0.05\\ \\mathrm{N/mm^2} \\times 20\\,000\\ \\mathrm{mm^2} = 1000$ N. Si las reacciones no suman esto (más la gravedad, si la activaste), hay un error en la carga o en sus unidades.',
          en: '$R = p \\cdot A = 0.05\\ \\mathrm{N/mm^2} \\times 20,000\\ \\mathrm{mm^2} = 1000$ N. If the reactions do not add up to this (plus gravity, if enabled), there is an error in the load or its units.',
        },
      },
      {
        kind: 'single',
        id: 'reaction-mismatch',
        prompt: {
          es: 'Diagnóstico: aplicaste 2000 N hacia abajo y las reacciones verticales suman 2118 N. Todo lo demás parece correcto. ¿Qué es lo más probable?',
          en: 'Diagnosis: you applied 2000 N downwards and the vertical reactions add up to 2118 N. Everything else looks right. What is most likely?',
        },
        options: [
          {
            text: { es: 'Está activada la gravedad: los 118 N son el peso propio de la pieza (unos 12 kg).', en: 'Gravity is on: the 118 N are the part’s self-weight (about 12 kg).' },
            correct: true,
            feedback: {
              es: 'Correcto. Las reacciones equilibran **todas** las cargas, incluido el peso. Compruébalo con la masa de la pieza: $118/9.81 \\approx 12$ kg.',
              en: 'Right. The reactions balance **all** loads, including weight. Check it against the part’s mass: $118/9.81 \\approx 12$ kg.',
            },
          },
          {
            text: { es: 'Es error de discretización; se corrige refinando.', en: 'It is discretization error; refining fixes it.' },
            feedback: {
              es: 'En un estudio lineal, el equilibrio global se cumple casi exactamente con cualquier malla. Un 6 % de desbalance no es error de malla.',
              en: 'In a linear study, global equilibrium holds almost exactly on any mesh. A 6 % imbalance is not mesh error.',
            },
          },
          {
            text: { es: 'La sujeción está sobre-restringida.', en: 'The fixture is over-restrained.' },
            feedback: {
              es: 'La sobre-restricción cambia **cómo** se reparten las reacciones y genera tensiones falsas, pero su suma sigue igualando las cargas.',
              en: 'Over-restraint changes **how** the reactions are shared and creates false stresses, but their sum still equals the loads.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'support-bounds',
        prompt: {
          es: 'Una viga apoyada en ménsulas empernadas: no sabes cuán rígida es la unión. ¿Qué haces?',
          en: 'A beam resting on bolted brackets: you do not know how stiff the connection is. What do you do?',
        },
        options: [
          {
            text: { es: 'Empotrar los extremos, porque «más restricción es más seguro».', en: 'Fix the ends, because “more restraint is safer”.' },
            feedback: {
              es: 'Empotrar es el límite **rígido**: da la menor flecha y la menor tensión en el centro. No es conservador para la flecha ni para el momento en el vano.',
              en: 'Fixing is the **stiff** bound: it gives the smallest deflection and the lowest midspan stress. It is not conservative for deflection or for the span moment.',
            },
          },
          {
            text: { es: 'Resolver los dos límites (articulado y empotrado), reportar el intervalo y, si importa, estimar la rigidez real.', en: 'Solve both bounds (pinned and fixed), report the range and, if it matters, estimate the real stiffness.' },
            correct: true,
            feedback: {
              es: 'Correcto. Los dos límites acotan la respuesta. Si el intervalo es demasiado ancho para decidir, ese dato (la rigidez de la unión) es el que hay que medir o modelar.',
              en: 'Right. The two bounds bracket the answer. If the range is too wide to decide, that input (the connection stiffness) is the one to measure or model.',
            },
          },
          {
            text: { es: 'Dejar los extremos libres para no introducir rigidez artificial.', en: 'Leave the ends free so as not to add artificial stiffness.' },
            feedback: {
              es: 'Sin restricciones, la viga tiene movimiento de cuerpo rígido: la matriz es singular y el estudio no resuelve.',
              en: 'With no restraints, the beam has rigid-body motion: the matrix is singular and the study does not solve.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'von-mises-scope',
        prompt: {
          es: 'Una pieza de hierro fundido gris muestra 90 MPa de von Mises en una zona a tracción. ¿Es von Mises el criterio adecuado?',
          en: 'A grey cast iron part shows 90 MPa von Mises in a region under tension. Is von Mises the right criterion?',
        },
        options: [
          {
            text: { es: 'Sí, von Mises sirve para cualquier material.', en: 'Yes, von Mises works for any material.' },
            feedback: {
              es: 'Von Mises es un criterio de **fluencia** para metales dúctiles isótropos. El hierro fundido gris es frágil: no fluye, se rompe.',
              en: 'Von Mises is a **yield** criterion for ductile isotropic metals. Grey cast iron is brittle: it does not yield, it fractures.',
            },
          },
          {
            text: { es: 'No: para un material frágil conviene la tensión principal máxima (o Mohr–Coulomb) frente a su resistencia a tracción.', en: 'No: for a brittle material, use the maximum principal stress (or Mohr–Coulomb) against its tensile strength.' },
            correct: true,
            feedback: {
              es: 'Correcto. Los frágiles resisten mucho más a compresión que a tracción, algo que von Mises no distingue.',
              en: 'Right. Brittle materials resist far more in compression than in tension, which von Mises cannot distinguish.',
            },
          },
          {
            text: { es: 'Sí, pero comparando con el límite de fluencia del acero.', en: 'Yes, but compared against steel’s yield strength.' },
            feedback: {
              es: 'Ni el criterio ni el límite son los de este material. El hierro fundido no tiene límite de fluencia definido.',
              en: 'Neither the criterion nor the limit belong to this material. Cast iron has no defined yield strength.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'printed-part',
        prompt: {
          es: 'Un soporte impreso en PLA se modela isótropo con el $E$ y la resistencia de la ficha del filamento. La carga real tira entre capas (dirección Z). ¿Qué esperas?',
          en: 'A PLA-printed bracket is modelled as isotropic with the filament datasheet’s $E$ and strength. The real load pulls between layers (Z direction). What do you expect?',
        },
        options: [
          {
            text: { es: 'El modelo es conservador, porque las fichas son prudentes.', en: 'The model is conservative, because datasheets are cautious.' },
            feedback: {
              es: 'Al revés: las fichas suelen ensayar en la mejor dirección. La resistencia entre capas puede ser bastante menor.',
              en: 'The opposite: datasheets usually test in the best direction. Strength between layers can be considerably lower.',
            },
          },
          {
            text: { es: 'El modelo puede sobrestimar la resistencia: la unión entre capas es más débil y depende del proceso.', en: 'The model may overestimate strength: the bond between layers is weaker and process-dependent.' },
            correct: true,
            feedback: {
              es: 'Correcto. Si la decisión importa, usa datos de probetas impresas con tus parámetros y en tu orientación, o reorienta la pieza para que la carga no tire de las capas.',
              en: 'Right. If the decision matters, use data from specimens printed with your settings and orientation, or reorient the part so the load does not pull the layers apart.',
            },
          },
          {
            text: { es: 'No importa: la orientación solo cambia la apariencia.', en: 'It does not matter: orientation only changes the appearance.' },
            feedback: {
              es: 'La orientación de impresión cambia la rigidez y, sobre todo, la resistencia. Es la razón del fallo del enunciado de la lección.',
              en: 'Print orientation changes stiffness and, above all, strength. It is the reason for the failure in the lesson’s hook.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'sensitivity-rank',
        prompt: {
          es: 'En la viga de la bomba (biapoyada, carga central), ¿qué cambio de entrada mueve **más** la flecha?',
          en: 'On the pump beam (simply supported, central load), which input change moves the deflection **most**?',
        },
        options: [
          {
            text: { es: 'Pasar $E$ de 200 a 220 GPa.', en: 'Changing $E$ from 200 to 220 GPa.' },
            feedback: {
              es: 'Cambia la flecha un 9 %. Importa, pero es la menor de las tres.',
              en: 'It changes the deflection by 9 %. It matters, but it is the smallest of the three.',
            },
          },
          {
            text: { es: 'Repartir la carga en toda la luz.', en: 'Spreading the load over the whole span.' },
            feedback: {
              es: 'Reduce la flecha un 38 %. Es importante, pero el apoyo pesa más.',
              en: 'It reduces the deflection by 38 %. Important, but the support weighs more.',
            },
          },
          {
            text: { es: 'Cambiar los extremos de articulados a empotrados.', en: 'Changing the ends from pinned to fixed.' },
            correct: true,
            feedback: {
              es: 'Correcto: la flecha cae un 75 % (factor 4). Por eso la rigidez real del apoyo es el dato que más conviene conocer.',
              en: 'Right: the deflection drops by 75 % (a factor of 4). That is why the real support stiffness is the input most worth knowing.',
            },
          },
        ],
      },
    ],
  },
]
