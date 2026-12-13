import type { Quiz } from '../types'

/**
 * Self-assessment for course module 4 (`bar-1d`). Prediction, diagnosis and
 * model-choice questions with explanatory feedback on every option (report §13).
 */
export const bar1dQuiz: Quiz[] = [
  {
    id: 'c4-quiz',
    moduleId: 'bar-1d',
    title: { es: 'Autoevaluación: barra 1D', en: 'Self-assessment: 1D bar' },
    questions: [
      {
        kind: 'single',
        id: 'q1-double-length',
        prompt: {
          es: '**Predicción.** Una barra con carga axial $F$ se alarga $\\delta$ y trabaja a un esfuerzo $\\sigma$. Si duplicas su longitud sin cambiar $F$, $E$ ni $A$, ¿qué pasa?',
          en: '**Prediction.** A bar under axial load $F$ stretches $\\delta$ and works at a stress $\\sigma$. If you double its length without changing $F$, $E$ or $A$, what happens?',
        },
        options: [
          {
            text: { es: '$\\delta$ se duplica y $\\sigma$ no cambia.', en: '$\\delta$ doubles and $\\sigma$ does not change.' },
            correct: true,
            feedback: {
              es: 'Correcto. $k = EA/L$ se reduce a la mitad, así que el alargamiento se duplica; el esfuerzo $F/A$ no depende de la longitud.',
              en: 'Correct. $k = EA/L$ halves, so the elongation doubles; the stress $F/A$ does not depend on length.',
            },
          },
          {
            text: { es: '$\\delta$ y $\\sigma$ se duplican.', en: 'Both $\\delta$ and $\\sigma$ double.' },
            feedback: {
              es: 'El alargamiento sí se duplica, pero el esfuerzo es fuerza entre área: ni $F$ ni $A$ cambiaron.',
              en: 'The elongation does double, but stress is force over area: neither $F$ nor $A$ changed.',
            },
          },
          {
            text: { es: '$\\delta$ se reduce a la mitad porque la barra es más rígida.', en: '$\\delta$ halves because the bar is stiffer.' },
            feedback: {
              es: 'Al revés: una barra más larga es **menos** rígida, porque $L$ está en el denominador de $k = EA/L$.',
              en: 'The other way round: a longer bar is **less** stiff, because $L$ is in the denominator of $k = EA/L$.',
            },
          },
          {
            text: { es: 'Nada cambia: la rigidez solo depende del material.', en: 'Nothing changes: stiffness depends only on the material.' },
            feedback: {
              es: '$E$ es una propiedad del material, pero la rigidez de la **pieza** $k = EA/L$ también depende de la geometría.',
              en: '$E$ is a material property, but the stiffness of the **part**, $k = EA/L$, also depends on geometry.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'q2-stiffness',
        prompt: {
          es: 'Calcula la rigidez axial de una barra de aluminio con $E = 70\\,000$ MPa, $A = 200$ mm² y $L = 350$ mm.',
          en: 'Calculate the axial stiffness of an aluminium bar with $E = 70\\,000$ MPa, $A = 200$ mm² and $L = 350$ mm.',
        },
        answer: 40000,
        tolerance: 0.01,
        unit: '\\mathrm{N/mm}',
        explanation: {
          es: '$k = EA/L = 70\\,000 \\times 200 / 350 = 40\\,000$ N/mm. Con MPa, mm² y mm, la rigidez sale directamente en N/mm.',
          en: '$k = EA/L = 70\\,000 \\times 200 / 350 = 40\\,000$ N/mm. With MPa, mm² and mm, stiffness comes out directly in N/mm.',
        },
      },
      {
        kind: 'single',
        id: 'q3-singular',
        prompt: {
          es: 'La matriz $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ tiene determinante cero. ¿Qué significa físicamente?',
          en: 'The matrix $k\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ has zero determinant. What does it mean physically?',
        },
        options: [
          {
            text: {
              es: 'Que el elemento puede trasladarse como cuerpo rígido ($u_1 = u_2$) sin que aparezcan fuerzas; hace falta un apoyo.',
              en: 'That the element can translate as a rigid body ($u_1 = u_2$) with no forces arising; it needs a support.',
            },
            correct: true,
            feedback: {
              es: 'Exacto. Las filas suman cero: un desplazamiento igual en ambos nodos no deforma la barra. Sin un apoyo, los desplazamientos no están definidos.',
              en: 'Exactly. The rows sum to zero: an equal displacement at both nodes does not deform the bar. Without a support, the displacements are not defined.',
            },
          },
          {
            text: { es: 'Que el elemento está mal deducido: una matriz de rigidez nunca es singular.', en: 'That the element is wrongly derived: a stiffness matrix is never singular.' },
            feedback: {
              es: 'Toda matriz de rigidez de un elemento o estructura **sin apoyos** es singular. Es una propiedad, no un error.',
              en: 'Every stiffness matrix of an element or structure **without supports** is singular. It is a property, not a mistake.',
            },
          },
          {
            text: { es: 'Que la barra no tiene rigidez axial.', en: 'That the bar has no axial stiffness.' },
            feedback: {
              es: 'Sí tiene: si estiras la barra ($u_2 \\neq u_1$) aparecen fuerzas $k(u_2 - u_1)$. Lo que no tiene es resistencia a moverse entera.',
              en: 'It does: if you stretch the bar ($u_2 \\neq u_1$) forces $k(u_2 - u_1)$ appear. What it lacks is resistance to moving as a whole.',
            },
          },
          {
            text: { es: 'Que el material es incompresible.', en: 'That the material is incompressible.' },
            feedback: {
              es: 'No tiene relación: la singularidad viene del movimiento de cuerpo rígido, no del coeficiente de Poisson.',
              en: 'Unrelated: the singularity comes from rigid-body motion, not from Poisson’s ratio.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'q4-units',
        prompt: {
          es: '**Diagnóstico.** Modelas una barra de acero en N y mm. El esfuerzo sale igual a $F/A$, pero el desplazamiento es 1000 veces mayor que $FL/EA$. ¿Qué revisas primero?',
          en: '**Diagnosis.** You model a steel bar in N and mm. The stress matches $F/A$, but the displacement is 1000 times larger than $FL/EA$. What do you check first?',
        },
        options: [
          {
            text: { es: 'Las unidades de $E$: probablemente pusiste 200 (GPa) en lugar de 200 000 (MPa).', en: 'The units of $E$: you probably entered 200 (GPa) instead of 200 000 (MPa).' },
            correct: true,
            feedback: {
              es: 'Sí. Un factor exacto de 1000 delata una confusión GPa/MPa. El esfuerzo no la revela porque en una barra isostática no depende de $E$.',
              en: 'Yes. An exact factor of 1000 gives away a GPa/MPa mix-up. The stress does not reveal it because in a statically determinate bar it does not depend on $E$.',
            },
          },
          {
            text: { es: 'La malla: hay que refinarla.', en: 'The mesh: it needs refining.' },
            feedback: {
              es: 'Refinar no corrige un factor exacto de 1000. En una barra con carga en los nodos, incluso un elemento da el desplazamiento exacto.',
              en: 'Refining does not fix an exact factor of 1000. In a bar loaded at the nodes, even one element gives the exact displacement.',
            },
          },
          {
            text: { es: 'El área: debe estar en m².', en: 'The area: it must be in m².' },
            feedback: {
              es: 'Si el área estuviera mal, también el esfuerzo saldría mal; y aquí el esfuerzo coincide con $F/A$.',
              en: 'If the area were wrong, the stress would also be wrong; here the stress matches $F/A$.',
            },
          },
          {
            text: { es: 'Nada: los desplazamientos del MEF siempre son mayores que los teóricos.', en: 'Nothing: FEM displacements are always larger than theory.' },
            feedback: {
              es: 'Falso. Con elementos de desplazamiento, el MEF tiende a ser algo **más rígido**, no mil veces más flexible.',
              en: 'False. With displacement-based elements, FEM tends to be slightly **stiffer**, not a thousand times more flexible.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'q5-series',
        prompt: {
          es: 'Dos tramos en serie, empotrados a la izquierda: $k_1 = 100\\,000$ N/mm y $k_2 = 50\\,000$ N/mm. Una fuerza de 10 kN tira del extremo libre. ¿Cuánto se desplaza ese extremo?',
          en: 'Two segments in series, fixed on the left: $k_1 = 100\\,000$ N/mm and $k_2 = 50\\,000$ N/mm. A 10 kN force pulls the free end. How far does that end move?',
        },
        answer: 0.3,
        tolerance: 0.02,
        unit: '\\mathrm{mm}',
        explanation: {
          es: 'Ambos tramos llevan los 10 kN: $\\delta = 10\\,000/100\\,000 + 10\\,000/50\\,000 = 0.1 + 0.2 = 0.3$ mm. En serie se suman las flexibilidades $1/k$, no las rigideces.',
          en: 'Both segments carry the 10 kN: $\\delta = 10\\,000/100\\,000 + 10\\,000/50\\,000 = 0.1 + 0.2 = 0.3$ mm. In series the flexibilities $1/k$ add, not the stiffnesses.',
        },
      },
      {
        kind: 'numeric',
        id: 'q6-reaction',
        prompt: {
          es: 'Una barra empotrada en el nodo 1 recibe +25 kN en el nodo 2 y −10 kN en el nodo 3. ¿Cuál es la reacción $R_1$, con su signo ($+x$ hacia la derecha)?',
          en: 'A bar fixed at node 1 receives +25 kN at node 2 and −10 kN at node 3. What is the reaction $R_1$, with its sign ($+x$ to the right)?',
        },
        answer: -15,
        tolerance: 0.01,
        unit: '\\mathrm{kN}',
        explanation: {
          es: 'Equilibrio: $R_1 + 25 - 10 = 0$, así que $R_1 = -15$ kN (hacia la izquierda). No hace falta ninguna rigidez para saberlo: es la primera comprobación de cualquier resultado.',
          en: 'Equilibrium: $R_1 + 25 - 10 = 0$, so $R_1 = -15$ kN (to the left). No stiffness is needed to know it: it is the first check of any result.',
        },
      },
      {
        kind: 'single',
        id: 'q7-distributed',
        prompt: {
          es: 'Una barra con carga axial uniforme se modela con dos elementos lineales y cargas nodales consistentes. ¿Qué afirmación es correcta?',
          en: 'A bar with a uniform axial load is modelled with two linear elements and consistent nodal loads. Which statement is correct?',
        },
        options: [
          {
            text: {
              es: 'Los desplazamientos nodales son exactos, pero el esfuerzo es constante por elemento y subestima el máximo en el apoyo.',
              en: 'The nodal displacements are exact, but the stress is constant per element and underestimates the peak at the support.',
            },
            correct: true,
            feedback: {
              es: 'Correcto. En barras 1D los nodos salen exactos; el esfuerzo, como pendiente de una recta, es un escalón que acierta en el centro de cada elemento.',
              en: 'Correct. In 1D bars the nodes come out exact; stress, being the slope of a line, is a step that is right at each element’s midpoint.',
            },
          },
          {
            text: { es: 'Todo es exacto, porque la barra es un problema simple.', en: 'Everything is exact, because the bar is a simple problem.' },
            feedback: {
              es: 'Con cargas solo en los nodos sería así. Con carga repartida el esfuerzo real varía linealmente y un elemento lineal no puede representarlo.',
              en: 'With loads only at the nodes it would be. With a spread load the true stress varies linearly and a linear element cannot represent it.',
            },
          },
          {
            text: { es: 'Los desplazamientos tienen error, pero el esfuerzo es exacto.', en: 'The displacements have error, but the stress is exact.' },
            feedback: {
              es: 'Es justo al revés: los desplazamientos (variable primaria) son más precisos que su derivada, el esfuerzo.',
              en: 'It is the other way round: displacements (the primary variable) are more accurate than their derivative, the stress.',
            },
          },
          {
            text: { es: 'Conviene poner toda la carga en el extremo libre para simplificar.', en: 'It is best to put the whole load at the free end to keep it simple.' },
            feedback: {
              es: 'Eso cambia la posición de la resultante: el desplazamiento del extremo saldría el doble del real.',
              en: 'That moves the resultant: the end displacement would come out twice the true value.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'q8-sw-peak',
        prompt: {
          es: '**Diagnóstico.** En SOLIDWORKS, tu barra sólida a tracción muestra 50 MPa en el centro, pero el máximo de la leyenda está en las aristas de la cara fija y aumenta cada vez que refinas la malla. ¿Qué reportas?',
          en: '**Diagnosis.** In SOLIDWORKS, your solid bar in tension shows 50 MPa in the centre, but the legend maximum sits at the edges of the fixed face and grows every time you refine the mesh. What do you report?',
        },
        options: [
          {
            text: {
              es: 'El esfuerzo nominal de la zona central, y explico que el pico es una singularidad causada por la sujeción ideal.',
              en: 'The nominal stress in the central zone, and I explain that the peak is a singularity caused by the ideal fixture.',
            },
            correct: true,
            feedback: {
              es: 'Correcto. Un esfuerzo que no converge al refinar junto a una sujeción rígida es un artefacto de la idealización, no un valor físico.',
              en: 'Correct. A stress that does not converge as you refine next to a rigid fixture is an artefact of the idealization, not a physical value.',
            },
          },
          {
            text: { es: 'El máximo de la leyenda, porque es el caso más desfavorable.', en: 'The legend maximum, because it is the worst case.' },
            feedback: {
              es: 'Ese valor depende del tamaño de malla, así que no tiene un valor definido que reportar. Ser conservador no justifica un número arbitrario.',
              en: 'That value depends on the mesh size, so it has no definite value to report. Being conservative does not justify an arbitrary number.',
            },
          },
          {
            text: { es: 'El valor de la malla más fina, porque es el más preciso.', en: 'The value from the finest mesh, because it is the most accurate.' },
            feedback: {
              es: 'En una singularidad, refinar no acerca a ningún valor: el número seguiría creciendo con otra malla más fina.',
              en: 'At a singularity, refining does not approach any value: the number would keep growing with an even finer mesh.',
            },
          },
          {
            text: { es: 'El promedio entre el centro y el máximo.', en: 'The average between the centre and the maximum.' },
            feedback: {
              es: 'Promediar un valor físico con un artefacto numérico no produce un resultado con significado.',
              en: 'Averaging a physical value with a numerical artefact does not produce a meaningful result.',
            },
          },
        ],
      },
    ],
  },
]
