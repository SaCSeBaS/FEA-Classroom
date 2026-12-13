import type { Quiz } from '../types'

/**
 * Self-assessment for course module 1 (`intro`). Prediction, diagnosis and
 * model-choice questions with explanatory feedback on every option (report §13).
 */
export const introQuiz: Quiz[] = [
  {
    id: 'c1-quiz',
    moduleId: 'intro',
    title: { es: 'Autoevaluación · Módulo 1', en: 'Self-assessment · Module 1' },
    questions: [
      {
        kind: 'single',
        id: 'two-plots',
        prompt: {
          es: 'Dos compañeros simulan la misma pieza con la misma carga. Ambos mapas de colores se ven razonables, pero las flechas difieren 4 veces. ¿Qué haces primero?',
          en: 'Two classmates simulate the same part under the same load. Both colour plots look reasonable, but the deflections differ by a factor of 4. What do you do first?',
        },
        options: [
          {
            text: { es: 'Elegir el que tenga la malla más fina.', en: 'Pick the one with the finer mesh.' },
            feedback: {
              es: 'La malla no explica un factor de 4 en una pieza sencilla. Si los modelos tienen apoyos distintos, ambos convergen, cada uno a su propia respuesta.',
              en: 'The mesh doesn’t explain a factor of 4 on a simple part. If the models have different supports, both converge, each to its own answer.',
            },
          },
          {
            text: { es: 'Comparar las hipótesis de cada modelo: apoyos, cargas, material y unidades.', en: 'Compare each model’s assumptions: supports, loads, material and units.' },
            correct: true,
            feedback: {
              es: 'Correcto. Una diferencia tan grande casi siempre es una decisión de modelado distinta. Luego verificas cada uno con su cálculo a mano y validas con un dato real.',
              en: 'Correct. Such a large difference is almost always a different modelling decision. Then you verify each one against its hand calculation and validate with real data.',
            },
          },
          {
            text: { es: 'Promediar los dos resultados.', en: 'Average the two results.' },
            feedback: {
              es: 'Promediar dos modelos que pueden estar mal no produce un modelo correcto. Primero hay que entender de dónde viene la diferencia.',
              en: 'Averaging two models that may both be wrong doesn’t produce a right one. First you need to understand where the difference comes from.',
            },
          },
          {
            text: { es: 'Quedarse con el de tensión más baja, porque el diseño pasa.', en: 'Keep the one with the lower stress, because the design passes.' },
            feedback: {
              es: 'Es justo el razonamiento peligroso: el modelo más rígido suele ser el sobrerrestringido, que da resultados del lado inseguro.',
              en: 'That is exactly the dangerous reasoning: the stiffer model is often the over-constrained one, which gives unsafe-side results.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'predict-supports',
        prompt: {
          es: 'Predicción: una platina con carga central pasa de tener **ambos extremos empotrados** a estar **simplemente apoyada**. Sin calcular, ¿qué le pasa a la flecha central?',
          en: 'Prediction: a flat bar with a central load goes from **both ends fixed** to **simply supported**. Without computing, what happens to the mid-span deflection?',
        },
        options: [
          {
            text: { es: 'No cambia, porque la carga y el material son los mismos.', en: 'It doesn’t change, because the load and material are the same.' },
            feedback: {
              es: 'Los apoyos son parte del modelo tanto como la carga. Liberar el giro en los extremos hace la viga mucho más flexible.',
              en: 'Supports are as much part of the model as the load. Releasing rotation at the ends makes the beam much more flexible.',
            },
          },
          {
            text: { es: 'Se reduce a la mitad.', en: 'It halves.' },
            feedback: {
              es: 'Al revés: al quitar restricciones la pieza se vuelve más flexible, no más rígida.',
              en: 'The other way round: removing restraints makes the part more flexible, not stiffer.',
            },
          },
          {
            text: { es: 'Aumenta unas 4 veces.', en: 'It increases about 4 times.' },
            correct: true,
            feedback: {
              es: 'Correcto: $FL^3/(48EI)$ frente a $FL^3/(192EI)$. El momento máximo, en cambio, solo se duplica ($FL/4$ frente a $FL/8$).',
              en: 'Correct: $FL^3/(48EI)$ versus $FL^3/(192EI)$. The maximum moment, however, only doubles ($FL/4$ versus $FL/8$).',
            },
          },
          {
            text: { es: 'Aumenta 1000 veces.', en: 'It increases 1000 times.' },
            feedback: {
              es: 'Un factor 1000 es la huella de un error de unidades (GPa frente a MPa), no de un cambio de apoyo.',
              en: 'A factor of 1000 is the fingerprint of a units error (GPa versus MPa), not of a change of support.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'verify-validate',
        prompt: {
          es: '¿Cuál de estas actividades es una **validación**?',
          en: 'Which of these activities is a **validation**?',
        },
        options: [
          {
            text: { es: 'Comprobar que las reacciones suman la carga aplicada.', en: 'Checking that the reactions add up to the applied load.' },
            feedback: {
              es: 'Eso es verificación de la solución: confirma que resolviste bien tu modelo, no que el modelo represente la realidad.',
              en: 'That is solution verification: it confirms you solved your model correctly, not that the model represents reality.',
            },
          },
          {
            text: { es: 'Refinar la malla hasta que la flecha cambie menos de 2 %.', en: 'Refining the mesh until the deflection changes by less than 2 %.' },
            feedback: {
              es: 'También es verificación: controla el error de discretización de tu modelo.',
              en: 'That is verification too: it controls your model’s discretisation error.',
            },
          },
          {
            text: { es: 'Comparar la flecha calculada con la medida en la pieza real con un reloj comparador.', en: 'Comparing the computed deflection with the one measured on the real part with a dial gauge.' },
            correct: true,
            feedback: {
              es: 'Correcto. Validar es contrastar el modelo con la realidad para el uso previsto, con datos medidos y su incertidumbre.',
              en: 'Correct. Validating means checking the model against reality for its intended use, with measured data and its uncertainty.',
            },
          },
          {
            text: { es: 'Comparar con la fórmula de viga $FL^3/(3EI)$.', en: 'Comparing with the beam formula $FL^3/(3EI)$.' },
            feedback: {
              es: 'Es una comparación independiente muy útil, pero bajo hipótesis compartidas: si las dos suponen el mismo apoyo, ambas pueden estar lejos de la realidad.',
              en: 'It is a very useful independent comparison, but under shared assumptions: if both assume the same support, both can be far from reality.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'relative-error',
        prompt: {
          es: 'Tu modelo de la viga en voladizo de referencia da una flecha de 0.786 mm. La solución de referencia es 0.800 mm. ¿Cuál es el error relativo en porcentaje?',
          en: 'Your model of the reference cantilever gives a deflection of 0.786 mm. The reference solution is 0.800 mm. What is the relative error, in percent?',
        },
        answer: 1.75,
        tolerance: 0.03,
        unit: '\\%',
        explanation: {
          es: '$e = 100 \\times |0.786 - 0.800| / 0.800 = 1.75\\,\\%$. Divides entre la referencia, no entre tu resultado.',
          en: '$e = 100 \\times |0.786 - 0.800| / 0.800 = 1.75\\,\\%$. You divide by the reference, not by your result.',
        },
      },
      {
        kind: 'single',
        id: 'double-reactions',
        prompt: {
          es: 'Diagnóstico: aplicaste una carga total de 1200 N y el software lista una reacción total de 2400 N. ¿Qué revisas primero?',
          en: 'Diagnosis: you applied a total load of 1200 N and the software lists a total reaction of 2400 N. What do you check first?',
        },
        options: [
          {
            text: { es: 'La calidad de la malla.', en: 'The mesh quality.' },
            feedback: {
              es: 'Una malla mala cambia tensiones locales, pero no duplica el equilibrio global. El balance de fuerzas casi no depende de la malla.',
              en: 'A poor mesh changes local stresses, but it doesn’t double global equilibrium. The force balance barely depends on the mesh.',
            },
          },
          {
            text: { es: 'Si hay una carga duplicada (por ejemplo, gravedad además de una fuerza que ya representa el peso).', en: 'Whether a load is duplicated (for example, gravity on top of a force that already represents the weight).' },
            correct: true,
            feedback: {
              es: 'Correcto. Un factor exacto de 2 apunta a una carga aplicada dos veces. Revisa la carpeta de cargas externas.',
              en: 'Correct. An exact factor of 2 points to a load applied twice. Check the External Loads folder.',
            },
          },
          {
            text: { es: 'El módulo de Young.', en: 'Young’s modulus.' },
            feedback: {
              es: 'En un problema estáticamente determinado, las reacciones no dependen del material: E cambia desplazamientos, no el equilibrio.',
              en: 'In a statically determinate problem, reactions don’t depend on the material: E changes displacements, not equilibrium.',
            },
          },
          {
            text: { es: 'Nada: las reacciones siempre son el doble de la carga.', en: 'Nothing: reactions are always twice the load.' },
            feedback: {
              es: 'No. Por equilibrio, la suma de reacciones es igual y opuesta a la suma de cargas aplicadas.',
              en: 'No. By equilibrium, the sum of reactions is equal and opposite to the sum of applied loads.',
            },
          },
        ],
      },
      {
        kind: 'single',
        id: 'refine-wrong-model',
        prompt: {
          es: 'Un modelo tiene un apoyo mal representado. ¿Qué ocurre si refinas mucho la malla?',
          en: 'A model has a badly represented support. What happens if you refine the mesh a lot?',
        },
        options: [
          {
            text: { es: 'El error desaparece porque la malla fina es más precisa.', en: 'The error disappears because a fine mesh is more accurate.' },
            feedback: {
              es: 'La malla fina es más precisa respecto a **tu** modelo. Si el modelo está mal, te acercas con precisión a una respuesta equivocada.',
              en: 'A fine mesh is more accurate with respect to **your** model. If the model is wrong, you approach a wrong answer precisely.',
            },
          },
          {
            text: { es: 'El resultado converge, pero a la solución del modelo equivocado.', en: 'The result converges, but to the solution of the wrong model.' },
            correct: true,
            feedback: {
              es: 'Correcto. Refinar solo reduce el error de discretización; el error de modelo sigue intacto.',
              en: 'Correct. Refining only reduces discretisation error; the modelling error stays untouched.',
            },
          },
          {
            text: { es: 'El solver detecta el apoyo erróneo y lo corrige.', en: 'The solver detects the wrong support and fixes it.' },
            feedback: {
              es: 'El solver resuelve lo que le das. No sabe cómo está apoyada la pieza real.',
              en: 'The solver solves what you give it. It doesn’t know how the real part is supported.',
            },
          },
        ],
      },
      {
        kind: 'numeric',
        id: 'pump-leg',
        prompt: {
          es: 'Una bomba de 250 kg descansa centrada sobre cuatro patas iguales. ¿Qué fuerza lleva cada pata, en newtons? Usa $g = 9.81$ m/s².',
          en: 'A 250 kg pump rests centred on four identical legs. What force does each leg carry, in newtons? Use $g = 9.81$ m/s².',
        },
        answer: 613.125,
        tolerance: 0.02,
        unit: '\\mathrm{N}',
        explanation: {
          es: '$W = 250 \\times 9.81 = 2452.5$ N; cada pata lleva $2452.5/4 \\approx 613$ N. Si respondiste 62.5, olvidaste multiplicar por $g$: la masa no es una fuerza.',
          en: '$W = 250 \\times 9.81 = 2452.5$ N; each leg carries $2452.5/4 \\approx 613$ N. If you answered 62.5, you forgot to multiply by $g$: mass is not a force.',
        },
      },
      {
        kind: 'single',
        id: 'linear-assumption',
        prompt: {
          es: 'Después de un estudio estático lineal, ¿qué resultado te dice que las hipótesis del estudio probablemente no se cumplen?',
          en: 'After a linear static study, which result tells you the study’s assumptions probably don’t hold?',
        },
        options: [
          {
            text: { es: 'Una flecha de 0.8 mm en una viga de 200 mm.', en: 'A deflection of 0.8 mm on a 200 mm beam.' },
            feedback: {
              es: '0.8/200 = 0.4 %: desplazamientos pequeños. La hipótesis se cumple.',
              en: '0.8/200 = 0.4 %: small displacements. The assumption holds.',
            },
          },
          {
            text: { es: 'Una tensión nominal de 400 MPa en un acero con límite elástico de 250 MPa.', en: 'A nominal stress of 400 MPa in a steel with 250 MPa yield strength.' },
            correct: true,
            feedback: {
              es: 'Correcto. Por encima de la fluencia el material deja de ser lineal: el resultado lineal ya no describe lo que pasa, aunque el solver no lo advierta.',
              en: 'Correct. Above yield the material stops being linear: the linear result no longer describes what happens, even if the solver gives no warning.',
            },
          },
          {
            text: { es: 'Reacciones que suman exactamente la carga aplicada.', en: 'Reactions that add up exactly to the applied load.' },
            feedback: {
              es: 'Eso es una buena señal de equilibrio, no una violación de hipótesis.',
              en: 'That is a good sign of equilibrium, not a broken assumption.',
            },
          },
          {
            text: { es: 'Una tensión nominal de 60 MPa en ese mismo acero.', en: 'A nominal stress of 60 MPa in that same steel.' },
            feedback: {
              es: '60 MPa está muy por debajo de 250 MPa: el material sigue en régimen elástico.',
              en: '60 MPa is well below 250 MPa: the material stays elastic.',
            },
          },
        ],
      },
    ],
  },
]
