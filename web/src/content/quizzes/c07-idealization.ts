import type { Quiz } from '../types'

/**
 * Self-assessment for course module 7 (`idealization`). Prediction, diagnosis and
 * model-choice questions with explanatory feedback on every option (report §13).
 */
export const idealizationQuiz: Quiz[] = [
  {
    id: 'c7-quiz',
    moduleId: 'idealization',
    title: { es: 'Autoevaluación: idealización de modelos', en: 'Self-assessment: model idealization' },
    questions: [
      {
        kind: 'single',
        id: 'bar-transverse',
        prompt: {
          es: 'Antes de resolver: modelas una ménsula recta con dos elementos **barra** alineados, empotrada en un extremo, y aplicas una fuerza **perpendicular** al eje en la punta. ¿Qué esperas?',
          en: 'Before solving: you model a straight bracket with two aligned **bar** elements, fixed at one end, and apply a force **perpendicular** to the axis at the tip. What do you expect?',
        },
        options: [
          {
            text: { es: 'Una flecha cercana a $FL^3/3EI$.', en: 'A deflection close to $FL^3/3EI$.' },
            feedback: {
              es: 'Esa es la respuesta de una **viga**. Una barra no tiene rigidez a flexión: solo resiste a lo largo de su eje.',
              en: 'That is the answer of a **beam**. A bar has no bending stiffness: it only resists along its own axis.',
            },
          },
          {
            text: { es: 'Un mecanismo: la matriz de rigidez es singular o la flecha es enorme.', en: 'A mechanism: the stiffness matrix is singular or the deflection is huge.' },
            correct: true,
            feedback: {
              es: 'Correcto. Nada se opone a la carga transversal en barras alineadas. El error no es del programa: la idealización no puede transmitir flexión.',
              en: 'Right. Nothing resists a transverse load on aligned bars. The error is not the program’s: the idealization cannot carry bending.',
            },
          },
          {
            text: { es: 'La misma flecha que un sólido, porque la barra es más rápida pero igual de precisa.', en: 'The same deflection as a solid, because the bar is faster but just as accurate.' },
            feedback: {
              es: 'Una idealización más barata no es «igual de precisa» por defecto: solo lo es para las magnitudes que su hipótesis permite representar.',
              en: 'A cheaper idealization is not “just as accurate” by default: it is only for the quantities its assumption can represent.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'sheet-bracket',
        prompt: {
          es: 'Un soporte de plancha de 2 mm doblada, con alas de 150 mm. Quieres su rigidez y la tensión de flexión en las alas. ¿Qué idealización eliges?',
          en: 'A bent 2 mm sheet bracket with 150 mm flanges. You want its stiffness and the bending stress in the flanges. Which idealization do you choose?',
        },
        options: [
          {
            text: { es: 'Lámina en la superficie media con $t = 2$ mm.', en: 'Shell on the mid-surface with $t = 2$ mm.' },
            correct: true,
            feedback: {
              es: 'Correcto: $t/L \\approx 0.013$, pared claramente delgada. La lámina representa la flexión de la pared con pocos GDL; si te importara el radio del doblez en detalle, harías un modelo local.',
              en: 'Right: $t/L \\approx 0.013$, a clearly thin wall. The shell represents wall bending with few DOF; if the bend radius mattered in detail, you would add a local model.',
            },
          },
          {
            text: { es: 'Sólido con un elemento lineal en el espesor.', en: 'Solid with one linear element through the thickness.' },
            feedback: {
              es: 'Un solo elemento lineal en el espesor sufre bloqueo por cortante: la placa sale demasiado rígida. Si usas sólidos, necesitas al menos dos elementos cuadráticos en el espesor, y el modelo crece mucho.',
              en: 'A single linear element through the thickness suffers shear locking: the plate comes out too stiff. If you use solids you need at least two quadratic elements through the thickness, and the model grows a lot.',
            },
          },
          {
            text: { es: 'Viga de sección 2 × 150 mm.', en: 'A beam with a 2 × 150 mm section.' },
            feedback: {
              es: 'Una viga no representa el doblez ni la flexión de una pared ancha en dos direcciones. Sirve para un ala larga y estrecha, no para un soporte doblado con alas anchas.',
              en: 'A beam cannot represent the bend or two-way bending of a wide wall. It works for a long narrow flange, not for a bent bracket with wide flanges.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'shear-ratio',
        prompt: {
          es: 'Voladizo de sección rectangular de acero ($\\nu = 0.3$, $\\kappa = 5/6$) con $L/h = 5$. ¿Qué porcentaje añade la deformación por cortante a la flecha de flexión?',
          en: 'A rectangular steel cantilever ($\\nu = 0.3$, $\\kappa = 5/6$) with $L/h = 5$. What percentage does shear deformation add to the bending deflection?',
        },
        answer: 3.12,
        tolerance: 0.05,
        unit: '\\%',
        explanation: {
          es: '$\\delta_s/\\delta_b = \\frac{1+\\nu}{2\\kappa}(h/L)^2 = \\frac{1.3}{1.667}\\times 0.04 = 0.0312$, es decir 3.1 %. Para muchas preguntas es aceptable, pero ya no es despreciable como con $L/h = 20$ (0.2 %).',
          en: '$\\delta_s/\\delta_b = \\frac{1+\\nu}{2\\kappa}(h/L)^2 = \\frac{1.3}{1.667}\\times 0.04 = 0.0312$, i.e. 3.1 %. Acceptable for many questions, but no longer negligible as at $L/h = 20$ (0.2 %).',
        },
      },
      {
        kind: 'single',
        id: 'quarter-load',
        prompt: {
          es: 'Diagnóstico: en un cuarto de modelo de una placa con agujero, la tensión nominal neta sale **el doble** de tu cálculo a mano. La malla es fina y el material correcto. ¿Qué revisas primero?',
          en: 'Diagnosis: in a quarter model of a plate with a hole, the net nominal stress comes out **twice** your hand calculation. The mesh is fine and the material correct. What do you check first?',
        },
        options: [
          {
            text: { es: 'La suma de reacciones: probablemente aplicaste la fuerza total en lugar de $F/2$.', en: 'The sum of reactions: you probably applied the total force instead of $F/2$.' },
            correct: true,
            feedback: {
              es: 'Correcto. El borde cargado del cuarto es la mitad del ancho y le corresponde $F/2$. Listar las reacciones delata el error en segundos.',
              en: 'Right. The quarter’s loaded edge is half the width and carries $F/2$. Listing the reactions exposes the mistake in seconds.',
            },
          },
          {
            text: { es: 'Refinar más la malla alrededor del agujero.', en: 'Refine the mesh around the hole further.' },
            feedback: {
              es: 'La tensión nominal neta es un promedio en la sección y no depende de la finura de la malla. Un factor 2 exacto apunta a la carga, no a la discretización.',
              en: 'The net nominal stress is a section average and does not depend on mesh fineness. An exact factor of 2 points at the load, not the discretization.',
            },
          },
          {
            text: { es: 'Cambiar la condición de simetría por geometría fija en los cortes.', en: 'Replace the symmetry condition with fixed geometry on the cuts.' },
            feedback: {
              es: 'Empotrar los cortes impediría el efecto Poisson y deslizamientos reales: introduce rigidez artificial. No corrige el doble de carga.',
              en: 'Fixing the cuts would prevent Poisson contraction and real sliding: it adds artificial stiffness. It does not fix the doubled load.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'symmetry-buckling',
        prompt: {
          es: 'Una columna simétrica se analiza a pandeo con **media columna** y condición de simetría en el corte. ¿Cuál es el riesgo?',
          en: 'A symmetric column is analysed for buckling using **half the column** with a symmetry condition on the cut. What is the risk?',
        },
        options: [
          {
            text: { es: 'Ninguno: si la geometría es simétrica, todos los modos lo son.', en: 'None: if the geometry is symmetric, all modes are too.' },
            feedback: {
              es: 'Falso. Una estructura simétrica puede pandear o vibrar con forma antisimétrica. La geometría simétrica no basta para los modos.',
              en: 'False. A symmetric structure can buckle or vibrate in an antisymmetric shape. Symmetric geometry is not enough for the modes.',
            },
          },
          {
            text: { es: 'El modelo solo encuentra modos simétricos y puede saltarse un modo antisimétrico con carga crítica menor.', en: 'The model only finds symmetric modes and may miss an antisymmetric mode with a lower critical load.' },
            correct: true,
            feedback: {
              es: 'Correcto. La condición de simetría prohíbe las formas antisimétricas. En pandeo y vibración modela la pieza completa, salvo que sepas exactamente qué modos buscas.',
              en: 'Right. The symmetry condition forbids antisymmetric shapes. For buckling and vibration, model the whole part unless you know exactly which modes you are after.',
            },
          },
          {
            text: { es: 'La carga crítica sale exactamente la mitad.', en: 'The critical load comes out exactly half.' },
            feedback: {
              es: 'La carga crítica no se divide por cortar el modelo; lo que puede pasar es que el modo encontrado no sea el primero.',
              en: 'The critical load is not halved by cutting the model; what can happen is that the mode found is not the first one.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'plane-strain-example',
        prompt: {
          es: '¿Cuál de estos casos se idealiza mejor como **deformación plana**?',
          en: 'Which of these cases is best idealized as **plane strain**?',
        },
        options: [
          {
            text: { es: 'Una cartela de 6 mm cargada en su plano.', en: 'A 6 mm gusset plate loaded in its plane.' },
            feedback: {
              es: 'Cuerpo delgado con caras libres: es el caso típico de **tensión plana** ($\\sigma_z = 0$).',
              en: 'A thin body with free faces: the textbook case of **plane stress** ($\\sigma_z = 0$).',
            },
          },
          {
            text: { es: 'Una tubería enterrada de varios kilómetros bajo el peso del terreno.', en: 'A buried pipe several kilometres long under the weight of soil.' },
            correct: true,
            feedback: {
              es: 'Correcto: cuerpo muy largo, sección y carga constantes; el material vecino impide el alargamiento ($\\varepsilon_z = 0$).',
              en: 'Right: a very long body with constant section and load; neighbouring material prevents stretching ($\\varepsilon_z = 0$).',
            },
          },
          {
            text: { es: 'Un eje corto con chaveteros sometido a torsión.', en: 'A short keyed shaft in torsion.' },
            feedback: {
              es: 'La torsión y los chaveteros generan un estado 3D que no cabe en ningún modelo plano: se modela en 3D.',
              en: 'Torsion and keyways create a 3D state that fits no plane model: model it in 3D.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'plane-strain-sz',
        prompt: {
          es: 'En deformación plana, con $\\sigma_x = 120$ MPa, $\\sigma_y = 30$ MPa y $\\nu = 0.3$, ¿cuánto vale $\\sigma_z$?',
          en: 'In plane strain, with $\\sigma_x = 120$ MPa, $\\sigma_y = 30$ MPa and $\\nu = 0.3$, what is $\\sigma_z$?',
        },
        answer: 45,
        tolerance: 0.02,
        unit: '\\mathrm{MPa}',
        explanation: {
          es: '$\\sigma_z = \\nu(\\sigma_x+\\sigma_y) = 0.3 \\times 150 = 45$ MPa. En tensión plana sería 0 y, en cambio, el espesor variaría.',
          en: '$\\sigma_z = \\nu(\\sigma_x+\\sigma_y) = 0.3 \\times 150 = 45$ MPa. In plane stress it would be 0 and the thickness would change instead.',
        },
      },
      {
        kind: 'single',
        id: 'defeature-fillet',
        prompt: {
          es: 'Para simplificar, borraste el radio de acuerdo de 3 mm justo en la zona donde buscas la tensión máxima. Al refinar la malla, el pico sigue creciendo. ¿Qué concluyes?',
          en: 'To simplify, you deleted the 3 mm fillet exactly where you are after the peak stress. As you refine the mesh, the peak keeps rising. What do you conclude?',
        },
        options: [
          {
            text: { es: 'La pieza fallará: la tensión supera cualquier límite.', en: 'The part will fail: the stress exceeds any limit.' },
            feedback: {
              es: 'El pico que crece sin límite es un artefacto de la esquina viva (singularidad), no una predicción física.',
              en: 'A peak that grows without bound is an artefact of the sharp corner (a singularity), not a physical prediction.',
            },
          },
          {
            text: { es: 'Creaste una singularidad: restituye el radio en la zona de interés y vuelve a converger.', en: 'You created a singularity: restore the fillet in the region of interest and converge again.' },
            correct: true,
            feedback: {
              es: 'Correcto. Simplifica lejos de la zona de interés; dentro de ella, el radio real da una concentración finita que sí converge.',
              en: 'Right. Simplify away from the region of interest; inside it, the real radius gives a finite concentration that does converge.',
            },
          },
          {
            text: { es: 'Usa el valor de la malla más gruesa, que es el más conservador razonable.', en: 'Use the coarsest-mesh value, the most reasonable conservative one.' },
            feedback: {
              es: 'En una singularidad ningún valor de malla es «el correcto»: depende arbitrariamente del tamaño de elemento.',
              en: 'At a singularity no mesh value is “the right one”: it depends arbitrarily on element size.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'shell-thickness',
        prompt: {
          es: 'Tu modelo de lámina de una placa de 2 mm da una flecha unas **mil veces** menor que tu cálculo a mano. ¿Qué es lo más probable?',
          en: 'Your shell model of a 2 mm plate gives a deflection about **a thousand times** smaller than your hand calculation. What is most likely?',
        },
        options: [
          {
            text: { es: 'El espesor se introdujo en cm (o 10 veces mayor): la rigidez a flexión va con $t^3$.', en: 'The thickness was entered in cm (or 10 times too large): bending stiffness goes with $t^3$.' },
            correct: true,
            feedback: {
              es: 'Correcto. $10^3 = 1000$. Revisa el espesor y sus unidades en la definición de la lámina.',
              en: 'Right. $10^3 = 1000$. Check the thickness and its units in the shell definition.',
            },
          },
          {
            text: { es: 'La lámina es demasiado gruesa para la formulación delgada.', en: 'The shell is too thick for the thin formulation.' },
            feedback: {
              es: 'Elegir delgada o gruesa cambia el resultado unos pocos por ciento en placas delgadas, no un factor mil.',
              en: 'Choosing thin or thick changes the result by a few per cent on thin plates, not by a factor of a thousand.',
            },
          },
          {
            text: { es: 'Falta refinar la malla.', en: 'The mesh needs refining.' },
            feedback: {
              es: 'Un refinamiento cambia el resultado unos pocos por ciento en una magnitud global como la flecha. Un factor mil es un error de datos.',
              en: 'Refinement changes a global quantity like deflection by a few per cent. A factor of a thousand is an input error.',
            },
          },
        ],
      },
    ],
  },
]
