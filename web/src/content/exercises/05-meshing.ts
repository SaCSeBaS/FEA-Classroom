import type { Exercise } from '../types'

export const meshingExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-mesh-quality-audit',
    moduleId: 'meshing',
    lessonId: 'mesh-quality-metrics',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 15,
    title: {
      es: 'Auditar tres elementos de una malla de cáscara',
      en: 'Auditing three elements of a shell mesh',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Tres elementos cuadriláteros de una malla de cáscara tienen las coordenadas nodales que se dan abajo, en milímetros y en el plano del elemento. Calcula la relación de aspecto y la asimetría de cada uno, comprueba si alguno es cóncavo y decide cuáles aceptarías en una zona de interés.',
          en: 'Three quadrilateral elements of a shell mesh have the nodal coordinates given below, in millimetres and in the element plane. Compute the aspect ratio and skewness of each, check whether any is concave, and decide which ones you would accept in a zone of interest.',
        },
      },
      {
        kind: 'code',
        lang: 'nodos',
        code:
          'A:  (0,0)  (60,0)  (60,10)  (0,10)\n' +
          'B:  (0,0)  (20,0)  (28,14)  (8,14)\n' +
          'C:  (0,0)  (20,0)  ( 6, 6)  (0,20)',
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Los nodos se dan en orden de conectividad. Ese orden importa: es el que define qué cara es la «positiva» del elemento y, por tanto, el signo del jacobiano.',
          en: 'The nodes are given in connectivity order. That order matters: it is what defines the element’s “positive” face and therefore the sign of the Jacobian.',
        },
      },
    ],
    given: [
      { sym: '\\theta_e', value: '90^\\circ', desc: { es: 'Ángulo ideal de un cuadrilátero', en: 'Ideal angle of a quadrilateral' } },
      { sym: '\\mathrm{AR}_{\\lim}', value: '5', desc: { es: 'Límite de relación de aspecto en zona de interés', en: 'Aspect ratio limit in a zone of interest' } },
      { sym: '\\mathrm{Skew}_{\\lim}', value: '0.85', desc: { es: 'Límite de asimetría para cuadriláteros', en: 'Skewness limit for quadrilaterals' } },
    ],
    find: {
      es: 'La relación de aspecto y la asimetría de A, B y C, y el veredicto de cada uno.',
      en: 'The aspect ratio and skewness of A, B and C, and the verdict on each.',
    },
    steps: [
      {
        title: { es: 'Elemento A: relación de aspecto', en: 'Element A: aspect ratio' },
        text: {
          es: 'A es un rectángulo de $60 \\times 10$ mm. La relación de aspecto es inmediata, y como todos los ángulos valen 90°, su asimetría es exactamente cero.',
          en: 'A is a $60 \\times 10$ mm rectangle. Its aspect ratio is immediate, and since every angle is 90°, its skewness is exactly zero.',
        },
        tex: '\\mathrm{AR}_A = \\frac{60}{10} = 6 \\qquad \\mathrm{Skew}_A = \\frac{90 - 90}{90} = 0',
      },
      {
        title: { es: 'Elemento A: veredicto', en: 'Element A: verdict' },
        text: {
          es: 'Forma perfecta, pero estirado seis veces. Supera el límite de 5 para la zona de interés. La decisión no es automática: **depende de la dirección**. Si el elemento está alargado a lo largo de una costilla donde el esfuerzo no varía, es perfectamente válido. Si está alargado transversalmente a un gradiente, lo interpola mal y hay que remallarlo.',
          en: 'Perfect shape, but stretched six to one. It exceeds the limit of 5 for the zone of interest. The decision is not automatic: **it depends on direction**. If the element is elongated along a rib where stress does not vary, it is perfectly valid. If it is elongated across a gradient, it interpolates it badly and must be re-meshed.',
        },
      },
      {
        title: { es: 'Elemento B: relación de aspecto', en: 'Element B: aspect ratio' },
        text: {
          es: 'B es un paralelogramo. Los lados miden 20 mm y $\\sqrt{8^2 + 14^2}$ mm.',
          en: 'B is a parallelogram. Its sides measure 20 mm and $\\sqrt{8^2 + 14^2}$ mm.',
        },
        tex: 'L_2 = \\sqrt{8^2 + 14^2} = 16.12\\ \\mathrm{mm} \\qquad \\mathrm{AR}_B = \\frac{20}{16.12} = 1.24',
      },
      {
        title: { es: 'Elemento B: asimetría', en: 'Element B: skewness' },
        text: {
          es: 'El ángulo en el nodo 1 se obtiene del producto escalar de los vectores hacia los nodos 2 y 4. Al ser un paralelogramo, los cuatro ángulos son ese valor y su suplementario.',
          en: 'The angle at node 1 comes from the dot product of the vectors to nodes 2 and 4. Being a parallelogram, the four angles are that value and its supplement.',
        },
        tex: '\\cos\\theta_1 = \\frac{(20,0)\\cdot(8,14)}{20 \\times 16.12} = \\frac{160}{322.5} = 0.496 \\;\\Rightarrow\\; \\theta_1 = 60.25^\\circ,\\ \\ \\theta_2 = 119.75^\\circ',
      },
      {
        title: { es: 'Elemento B: aplicar la fórmula', en: 'Element B: apply the formula' },
        text: {
          es: 'Los dos términos de la asimetría equiangular salen iguales, porque la desviación respecto a 90° es la misma por arriba y por abajo. Un paralelogramo siempre se comporta así.',
          en: 'Both terms of the equiangular skewness come out equal, because the deviation from 90° is the same above and below. A parallelogram always behaves this way.',
        },
        tex: '\\mathrm{Skew}_B = \\max\\!\\left(\\frac{119.75 - 90}{90},\\ \\frac{90 - 60.25}{90}\\right) = 0.331',
      },
      {
        title: { es: 'Elemento C: comprobar la convexidad', en: 'Element C: check convexity' },
        text: {
          es: 'Antes de calcular ninguna métrica hay que comprobar el signo del producto vectorial de aristas consecutivas. En un cuadrilátero convexo, los cuatro productos tienen el mismo signo.',
          en: 'Before computing any metric, check the sign of the cross product of consecutive edges. In a convex quadrilateral all four products share the same sign.',
        },
        tex: '\\mathbf{e}_{12}\\times\\mathbf{e}_{23} = (20,0)\\times(-14,6) = +120 \\qquad \\mathbf{e}_{23}\\times\\mathbf{e}_{34} = (-14,6)\\times(-6,14) = -160',
      },
      {
        title: { es: 'Elemento C: el signo cambia', en: 'Element C: the sign flips' },
        text: {
          es: 'Hay cambio de signo entre dos aristas consecutivas: **el elemento es cóncavo en el nodo 3**. Su ángulo interior ahí es $360^\\circ - 136.4^\\circ = 223.6^\\circ$, y la fórmula de asimetría devuelve un valor superior a 1, que ya no tiene significado. Lo que sí tiene significado es que $\\det\\mat{J}$ cambia de signo dentro del elemento.',
          en: 'The sign flips between two consecutive edges: **the element is concave at node 3**. Its interior angle there is $360^\\circ - 136.4^\\circ = 223.6^\\circ$, and the skewness formula returns a value above 1, which no longer means anything. What does mean something is that $\\det\\mat{J}$ changes sign inside the element.',
        },
        tex: '\\mathrm{Skew}_C = \\frac{223.6 - 90}{180 - 90} = 1.48 > 1 \\qquad\\Longrightarrow\\qquad R_J < 0',
      },
      {
        title: { es: 'Veredictos', en: 'Verdicts' },
        text: {
          es: '**A**: aceptable *condicionalmente* — forma impecable pero AR = 6; válido si está alineado con la dirección en que la solución no varía. **B**: excelente, sin reservas: AR 1.24 y asimetría 0.33 están cómodamente dentro de cualquier límite. **C**: rechazado sin discusión. Un elemento cóncavo aporta volumen negativo a la integral de rigidez y la mayoría de los solvers abortan al encontrarlo. No es cuestión de precisión: es un elemento inválido.',
          en: '**A**: *conditionally* acceptable — impeccable shape but AR = 6; valid if aligned with the direction in which the solution does not vary. **B**: excellent, no reservations: AR 1.24 and skewness 0.33 sit comfortably inside any limit. **C**: rejected outright. A concave element contributes negative volume to the stiffness integral and most solvers abort on finding one. It is not an accuracy question: it is an invalid element.',
        },
      },
    ],
    answer: {
      es: '**A**: AR = 6, Skew = 0 → aceptable solo si el estiramiento es paralelo al campo. **B**: AR = 1.24, Skew = 0.331 → excelente. **C**: cóncavo en el nodo 3, $R_J < 0$ → inválido, remallar.',
      en: '**A**: AR = 6, Skew = 0 → acceptable only if the stretching is parallel to the field. **B**: AR = 1.24, Skew = 0.331 → excellent. **C**: concave at node 3, $R_J < 0$ → invalid, re-mesh.',
    },
    answerTex: '\\mathrm{AR}_A = 6,\\ \\mathrm{Skew}_B = 0.331,\\ R_J^{(C)} < 0',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mesh-richardson',
    moduleId: 'meshing',
    lessonId: 'mesh-convergence',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Estudio de convergencia con extrapolación de Richardson',
      en: 'Convergence study with Richardson extrapolation',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Se analiza el acuerdo de un soporte con tres mallas sistemáticamente refinadas, cada una con la mitad del tamaño de elemento de la anterior. Se registra el esfuerzo de von Mises promediado sobre una pequeña área fija en el fondo del acuerdo — la misma área en las tres mallas, no el máximo global.',
          en: 'A bracket fillet is analysed with three systematically refined meshes, each at half the element size of the previous one. Von Mises stress is recorded averaged over a small fixed area at the fillet root — the same area in all three meshes, not the global maximum.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Malla', en: 'Mesh' },
          { es: 'Tamaño local $h$', en: 'Local size $h$' },
          { es: '$\\sigma_{vm}$ [MPa]', en: '$\\sigma_{vm}$ [MPa]' },
        ],
        rows: [
          [{ es: '3 (gruesa)', en: '3 (coarse)' }, { es: '2.0 mm', en: '2.0 mm' }, { es: '212.0', en: '212.0' }],
          [{ es: '2 (media)', en: '2 (medium)' }, { es: '1.0 mm', en: '1.0 mm' }, { es: '236.0', en: '236.0' }],
          [{ es: '1 (fina)', en: '1 (fine)' }, { es: '0.5 mm', en: '0.5 mm' }, { es: '244.0', en: '244.0' }],
        ],
      },
      {
        kind: 'p',
        text: {
          es: 'El esfuerzo admisible del material es de 250 MPa. La pregunta del cliente es si la pieza cumple.',
          en: 'The material allowable is 250 MPa. The client’s question is whether the part passes.',
        },
      },
    ],
    given: [
      { sym: 'r', value: '2', desc: { es: 'Factor de refinamiento, constante', en: 'Refinement factor, constant' } },
      { sym: '\\phi_3', value: '212.0\\,\\text{MPa}', desc: { es: 'Resultado de la malla gruesa', en: 'Coarse mesh result' } },
      { sym: '\\phi_2', value: '236.0\\,\\text{MPa}', desc: { es: 'Resultado de la malla media', en: 'Medium mesh result' } },
      { sym: '\\phi_1', value: '244.0\\,\\text{MPa}', desc: { es: 'Resultado de la malla fina', en: 'Fine mesh result' } },
      { sym: '\\sigma_{adm}', value: '250\\,\\text{MPa}', desc: { es: 'Esfuerzo admisible', en: 'Allowable stress' } },
      { sym: 'F_s', value: '1.25', desc: { es: 'Factor de seguridad del GCI con tres mallas', en: 'GCI safety factor with three meshes' } },
    ],
    find: {
      es: 'El orden observado $q$, el valor extrapolado, el GCI y si la pieza cumple con el admisible.',
      en: 'The observed order $q$, the extrapolated value, the GCI, and whether the part meets the allowable.',
    },
    steps: [
      {
        title: { es: 'Comprobar que la convergencia es monótona', en: 'Check convergence is monotone' },
        text: {
          es: 'Los tres valores crecen y los incrementos decrecen: 24 MPa y luego 8 MPa. Es el patrón esperado — convergencia desde abajo, porque la malla gruesa es más rígida. Si los incrementos hubieran cambiado de signo, todo lo que sigue no aplicaría.',
          en: 'The three values rise and the increments shrink: 24 MPa then 8 MPa. That is the expected pattern — convergence from below, because the coarse mesh is stiffer. Had the increments changed sign, nothing that follows would apply.',
        },
        tex: '\\phi_2 - \\phi_3 = 24.0 \\qquad \\phi_1 - \\phi_2 = 8.0 \\qquad \\text{ambos} > 0 \\ \\checkmark',
      },
      {
        title: { es: 'Orden observado de convergencia', en: 'Observed order of convergence' },
        text: {
          es: 'El cociente de incrementos consecutivos vale exactamente 3, lo que da un orden limpio. Para un esfuerzo con elementos cuadráticos cerca de una concentración, un valor entre 1 y 2 es exactamente lo esperable: confirma que estamos en el régimen asintótico.',
          en: 'The ratio of consecutive increments is exactly 3, giving a clean order. For a stress with quadratic elements near a concentration, a value between 1 and 2 is precisely what you expect: it confirms we are in the asymptotic range.',
        },
        tex: 'q = \\frac{\\ln\\!\\left(\\frac{24.0}{8.0}\\right)}{\\ln 2} = \\frac{\\ln 3}{\\ln 2} = 1.585',
      },
      {
        title: { es: 'Extrapolación de Richardson', en: 'Richardson extrapolation' },
        text: {
          es: 'Con $r^q = 2^{1.585} = 3$ exactamente, la extrapolación sale redonda. Este es el valor que daría una malla infinitamente fina: la mejor estimación disponible del esfuerzo real.',
          en: 'With $r^q = 2^{1.585} = 3$ exactly, the extrapolation comes out round. This is the value an infinitely fine mesh would give: the best available estimate of the real stress.',
        },
        tex: '\\phi_{\\text{ext}} = 244.0 + \\frac{244.0 - 236.0}{3 - 1} = 244.0 + 4.0 = 248.0\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Error relativo entre mallas', en: 'Relative change between meshes' },
        text: {
          es: 'Es el número que la mayoría de los informes llaman «convergencia». Por sí solo no basta: dice cuánto cambió, no cuánto falta.',
            en: 'This is the number most reports call “convergence”. On its own it is not enough: it says how much it changed, not how much is left.',
        },
        tex: '\\varepsilon_{21} = \\left|\\frac{244.0 - 236.0}{244.0}\\right| = 0.0328 = 3.28\\ \\%',
      },
      {
        title: { es: 'Índice de convergencia de malla', en: 'Grid Convergence Index' },
        text: {
          es: 'El GCI convierte ese cambio en una **banda de incertidumbre** alrededor del resultado de la malla fina, usando el orden observado para estimar cuánto queda por converger.',
          en: 'The GCI turns that change into an **uncertainty band** around the fine-mesh result, using the observed order to estimate how much convergence remains.',
        },
        tex: '\\mathrm{GCI}_{21} = \\frac{1.25}{3 - 1}\\times 0.0328 \\times 100 = 2.05\\ \\%',
      },
      {
        title: { es: 'Traducir a un número con barra de error', en: 'Translate into a number with an error bar' },
        text: {
          es: 'El resultado de la malla fina es $244.0$ MPa con una incertidumbre numérica del 2.05 %, es decir $\\pm 5.0$ MPa. El valor convergido estimado es 248.0 MPa, que cae dentro de esa banda — consistencia interna correcta.',
          en: 'The fine mesh result is $244.0$ MPa with a numerical uncertainty of 2.05 %, that is $\\pm 5.0$ MPa. The estimated converged value is 248.0 MPa, which falls inside that band — correct internal consistency.',
        },
        tex: '\\sigma = 244.0 \\pm 5.0\\ \\mathrm{MPa} \\qquad \\sigma_{\\text{ext}} = 248.0\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Responder al cliente', en: 'Answer the client' },
        text: {
          es: 'Y aquí está la parte importante. El valor convergido, 248.0 MPa, queda por debajo de los 250 MPa admisibles — pero **por un 0.8 %, cuando la incertidumbre numérica del análisis es del 2.05 %**. El margen es menor que el error. La respuesta honesta no es «cumple»: es *«no puedo afirmar que cumple con esta malla»*. Hay dos salidas: refinar una vez más para reducir el GCI por debajo del margen, o rediseñar aumentando el radio del acuerdo. Si solo hubieras reportado los 244 MPa de la malla fina, habrías declarado un margen del 2.4 % que no existe.',
          en: 'And here is the important part. The converged value, 248.0 MPa, sits below the 250 MPa allowable — but **by 0.8 %, while the analysis’s numerical uncertainty is 2.05 %**. The margin is smaller than the error. The honest answer is not “it passes”: it is *“I cannot claim it passes with this mesh”*. Two ways out: refine once more to drive the GCI below the margin, or redesign with a larger fillet radius. Had you reported only the fine mesh’s 244 MPa, you would have declared a 2.4 % margin that does not exist.',
        },
      },
    ],
    answer: {
      es: '$q = 1.585$, $\\phi_{\\text{ext}} = 248.0$ MPa, $\\mathrm{GCI}_{21} = 2.05\\ \\%$. El valor convergido queda un 0.8 % por debajo del admisible, margen inferior a la incertidumbre numérica: **no se puede afirmar que cumple**. Hay que refinar más o aumentar el radio del acuerdo.',
      en: '$q = 1.585$, $\\phi_{\\text{ext}} = 248.0$ MPa, $\\mathrm{GCI}_{21} = 2.05\\ \\%$. The converged value is 0.8 % below the allowable, a margin smaller than the numerical uncertainty: **compliance cannot be claimed**. Either refine further or increase the fillet radius.',
    },
    answerTex: 'q = 1.585, \\quad \\phi_{\\mathrm{ext}} = 248.0\\ \\mathrm{MPa}, \\quad \\mathrm{GCI}_{21} = 2.05\\ \\%',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mesh-element-count',
    moduleId: 'meshing',
    lessonId: 'local-refinement',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 15,
    title: {
      es: 'Refinamiento global contra refinamiento local: la factura',
      en: 'Global versus local refinement: the bill',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un soporte de acero de $120 \\times 80 \\times 50$ mm se malla con tetraedros cuadráticos. El tamaño global de 6 mm describe bien la geometría, pero hay un acuerdo de $R = 4$ mm, de 90°, donde está el esfuerzo que hay que reportar. Compara el costo de refinar globalmente frente a refinar solo esa zona.',
          en: 'A $120 \\times 80 \\times 50$ mm steel bracket is meshed with quadratic tetrahedra. The 6 mm global size describes the geometry well, but there is a 90°, $R = 4$ mm fillet where the stress to be reported lives. Compare the cost of refining globally against refining only that zone.',
        },
      },
    ],
    given: [
      { sym: 'V', value: '4.8\\times10^{5}\\,\\text{mm}^3', desc: { es: 'Volumen de la pieza', en: 'Part volume' } },
      { sym: 'h_{glob}', value: '6\\,\\text{mm}', desc: { es: 'Tamaño global de elemento', en: 'Global element size' } },
      { sym: 'R', value: '4\\,\\text{mm}', desc: { es: 'Radio del acuerdo', en: 'Fillet radius' } },
      { sym: 'n_{\\min}', value: '5', desc: { es: 'Elementos exigidos sobre el arco', en: 'Elements required across the arc' } },
      { sym: '\\kappa', value: '6', desc: { es: 'Factor de forma para tetraedros', en: 'Shape factor for tetrahedra' } },
      { sym: '\\rho', value: '1.5', desc: { es: 'Razón de crecimiento de la transición', en: 'Transition growth ratio' } },
    ],
    find: {
      es: 'El tamaño local necesario, el número de elementos con refinamiento global y con refinamiento local, y el número de capas de transición.',
      en: 'The required local size, the element count with global and with local refinement, and the number of transition layers.',
    },
    steps: [
      {
        title: { es: 'Tamaño de elemento sobre el acuerdo', en: 'Element size on the fillet' },
        text: {
          es: 'El acuerdo barre 90°, es decir $\\pi/2$ radianes. La longitud del arco se reparte entre los cinco elementos exigidos.',
          en: 'The fillet sweeps 90°, that is $\\pi/2$ radians. The arc length is split among the five required elements.',
        },
        tex: 'h_{loc} = \\frac{\\theta R}{n_{\\min}} = \\frac{(\\pi/2)(4)}{5} = \\frac{6.283}{5} = 1.26\\ \\mathrm{mm} \\;\\approx\\; 1.2\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Malla base, sin refinar', en: 'Baseline mesh, unrefined' },
        text: {
          es: 'Con el tamaño global de 6 mm y el factor de forma de los tetraedros:',
          en: 'With the 6 mm global size and the tetrahedral shape factor:',
        },
        tex: 'N_{base} = \\kappa\\frac{V}{h_{glob}^3} = 6\\,\\frac{4.8\\times10^{5}}{216} = 1.33\\times10^{4}\\ \\text{elementos}',
      },
      {
        title: { es: 'Refinamiento global a 1.2 mm', en: 'Global refinement to 1.2 mm' },
        text: {
          es: 'La opción cómoda: bajar el tamaño global hasta el que exige el acuerdo. El escalado cúbico hace el resto.',
          en: 'The lazy option: lower the global size to what the fillet demands. Cubic scaling does the rest.',
        },
        tex: 'N_{glob} = 6\\,\\frac{4.8\\times10^{5}}{1.2^3} = 6\\,\\frac{4.8\\times10^{5}}{1.728} = 1.67\\times10^{6}\\ \\text{elementos}',
      },
      {
        title: { es: 'Refinamiento local: la zona fina', en: 'Local refinement: the fine zone' },
        text: {
          es: 'Se refina solo una esfera de influencia de 15 mm de radio alrededor del acuerdo. Dentro de la pieza, esa esfera encierra aproximadamente un cuarto de su volumen.',
          en: 'Only a 15 mm sphere of influence around the fillet is refined. Inside the part, that sphere encloses roughly a quarter of its volume.',
        },
        tex: 'V_{loc} \\approx \\tfrac{1}{4}\\cdot\\tfrac{4}{3}\\pi(15)^3 = 3.53\\times10^{3}\\ \\mathrm{mm^3} \\;\\Rightarrow\\; N_{loc} = 6\\,\\frac{3.53\\times10^{3}}{1.728} = 1.23\\times10^{4}',
      },
      {
        title: { es: 'Las capas de transición', en: 'The transition layers' },
        text: {
          es: 'No basta con la isla fina: hay que volver al tamaño global sin saltos. Con una razón de crecimiento de 1.5:',
          en: 'The fine island is not enough: you must climb back to the global size without jumps. At a growth ratio of 1.5:',
        },
        tex: 'n_{capas} = \\frac{\\ln(6/1.2)}{\\ln 1.5} = \\frac{1.609}{0.405} = 3.97 \\;\\approx\\; 4\\ \\text{capas}',
      },
      {
        title: { es: 'Sumar la transición', en: 'Add the transition' },
        text: {
          es: 'Las cuatro capas envuelven la zona fina con elementos cada vez mayores; en la práctica cuestan aproximadamente otro tanto que la isla. Sumando todo:',
          en: 'The four layers wrap the fine zone with progressively larger elements; in practice they cost roughly as much again as the island itself. Adding everything up:',
        },
        tex: 'N_{total} \\approx \\underbrace{1.33\\times10^{4}}_{\\text{base}} + \\underbrace{1.23\\times10^{4}}_{\\text{isla}} + \\underbrace{\\sim 1.2\\times10^{4}}_{\\text{transición}} \\approx 3.8\\times10^{4}',
      },
      {
        title: { es: 'Comparar', en: 'Compare' },
        text: {
          es: 'El refinamiento local da la **misma resolución exactamente donde importa** con 44 veces menos elementos. Y como el costo del solver escala entre $\\mathcal{O}(n^2)$ y $\\mathcal{O}(n^3)$, el ahorro en tiempo está entre 1 900 y 85 000 veces. Esto es lo que separa un modelo que se resuelve en el almuerzo de uno que no cabe en la memoria de la estación de trabajo.',
          en: 'Local refinement gives **exactly the same resolution where it matters** with 44 times fewer elements. And since solver cost scales between $\\mathcal{O}(n^2)$ and $\\mathcal{O}(n^3)$, the time saving is between 1,900× and 85,000×. This is what separates a model that solves over lunch from one that does not fit in the workstation’s memory.',
        },
        tex: '\\frac{N_{glob}}{N_{total}} = \\frac{1.67\\times10^{6}}{3.8\\times10^{4}} \\approx 44',
      },
    ],
    answer: {
      es: '$h_{loc} = 1.2$ mm; refinamiento global $\\approx 1.67\\times10^{6}$ elementos frente a $\\approx 3.8\\times10^{4}$ con refinamiento local, unas **44 veces menos**, con 4 capas de transición a razón 1.5.',
      en: '$h_{loc} = 1.2$ mm; global refinement $\\approx 1.67\\times10^{6}$ elements versus $\\approx 3.8\\times10^{4}$ with local refinement, about **44× fewer**, using 4 transition layers at a 1.5 ratio.',
    },
    answerTex: 'h_{loc} = 1.2\\ \\mathrm{mm}, \\quad N_{glob}/N_{total} \\approx 44, \\quad n_{\\text{capas}} = 4',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mesh-transition-plan',
    moduleId: 'meshing',
    lessonId: 'local-refinement',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Planificar la malla de una placa con agujero',
      en: 'Planning the mesh of a plate with a hole',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una placa de acero de $300 \\times 150 \\times 10$ mm tiene un agujero pasante de $\\varnothing 30$ mm en el centro y está sometida a tracción uniforme en los extremos cortos. Hay que reportar el factor de concentración de esfuerzos en el borde del agujero y compararlo con el valor teórico $K_t = 3$ de una placa infinita.',
          en: 'A $300 \\times 150 \\times 10$ mm steel plate has a $\\varnothing 30$ mm through hole at its centre and is loaded in uniform tension on its short ends. You must report the stress concentration factor at the hole edge and compare it with the theoretical $K_t = 3$ for an infinite plate.',
        },
      },
      {
        kind: 'p',
        text: {
          es: 'Diseña el plan de mallado completo: dimensión del modelo, simetría explotable, tamaño local en el agujero, número de elementos en la circunferencia y en el espesor, razón de crecimiento, capas de transición y cómo demostrarás la convergencia.',
          en: 'Design the complete meshing plan: model dimension, exploitable symmetry, local size at the hole, number of elements around the circumference and through the thickness, growth ratio, transition layers, and how you will demonstrate convergence.',
        },
      },
    ],
    given: [
      { sym: 'L \\times W \\times t', value: '300 \\times 150 \\times 10\\,\\text{mm}', desc: { es: 'Dimensiones de la placa', en: 'Plate dimensions' } },
      { sym: 'd', value: '30\\,\\text{mm}', desc: { es: 'Diámetro del agujero', en: 'Hole diameter' } },
      { sym: 'K_t', value: '3', desc: { es: 'Valor teórico de referencia (placa infinita)', en: 'Theoretical reference value (infinite plate)' } },
    ],
    find: {
      es: 'Un plan de mallado justificado, con números concretos para cada decisión.',
      en: 'A justified meshing plan, with concrete numbers for every decision.',
    },
    hints: [
      {
        es: 'Antes de pensar en tamaños, cuenta los planos de simetría. La geometría, el material, las cargas **y** los apoyos son simétricos respecto a dos planos verticales: eso es un cuarto de modelo.',
        en: 'Before thinking about sizes, count the symmetry planes. Geometry, material, loads **and** supports are symmetric about two vertical planes: that is a quarter model.',
      },
      {
        es: 'El campo alrededor de un agujero varía como $\\cos 2\\theta$. Para describir bien esa variación hacen falta del orden de 24–32 elementos en la circunferencia completa; en un cuarto de modelo, entre 6 y 8.',
        en: 'The field around a hole varies as $\\cos 2\\theta$. Describing that properly needs about 24–32 elements around the full circumference; in a quarter model, six to eight.',
      },
      {
        es: 'La placa tiene 10 mm de espesor y la carga es de tracción plana, no de flexión. Pregúntate si de verdad necesitas resolver el espesor, o si basta con un modelo de tensión plana — y cuántos elementos pondrías si decides usar sólidos.',
        en: 'The plate is 10 mm thick and the load is in-plane tension, not bending. Ask whether you really need to resolve the thickness, or whether a plane stress model suffices — and how many elements you would use if you go with solids.',
      },
      {
        es: 'Para la transición, usa $n = \\ln(h_{\\text{grueso}}/h_{\\text{fino}})/\\ln\\rho$ con $\\rho$ entre 1.2 y 1.5, y comprueba que las capas caben en la distancia disponible antes de llegar al borde.',
        en: 'For the transition use $n = \\ln(h_{\\text{coarse}}/h_{\\text{fine}})/\\ln\\rho$ with $\\rho$ between 1.2 and 1.5, and check the layers fit in the distance available before reaching the edge.',
      },
      {
        es: 'La convergencia debe medirse sobre una cantidad fija: el esfuerzo en el punto $\\theta = 90^\\circ$ del borde del agujero, o promediado sobre un área pequeña fija, nunca el máximo global.',
        en: 'Convergence must be measured on a fixed quantity: the stress at the $\\theta = 90^\\circ$ point of the hole edge, or averaged over a small fixed area — never the global maximum.',
      },
    ],
    answer: {
      es: '**Dimensión:** tensión plana (o sólidos con 2 elementos cuadráticos en el espesor si se quiere el campo 3D). **Simetría:** cuarto de modelo, con apoyos sin fricción en los dos planos de corte — reduce el problema ×4 y, al ser estático, es exacto. **Tamaño local:** con 28 elementos en la circunferencia completa, $h = \\pi d / 28 = 3.4$ mm; para leer $K_t$ con confianza, bajar a $h \\approx 1.7$ mm (56 elementos). **Tamaño global:** 8–10 mm, suficiente para el campo uniforme lejano. **Transición:** $\\ln(9/1.7)/\\ln 1.4 = 5$ capas, que ocupan unos 25 mm — caben de sobra en los 60 mm hasta el borde. **Elementos:** cuadráticos siempre; con lineales harían falta el doble en la circunferencia. **Convergencia:** tres mallas con $r = 1.5$ o 2, midiendo $\\sigma_{yy}$ en el punto $\\theta = 90^\\circ$, y extrapolación de Richardson. **Comprobación física:** el $K_t$ medido saldrá algo **mayor** que 3, del orden de 3.1–3.2, porque la placa no es infinita: $d/W = 0.2$. Que coincida con la curva de Peterson para esa relación es la validación del modelo.',
      en: '**Dimension:** plane stress (or solids with 2 quadratic elements through the thickness if you want the 3-D field). **Symmetry:** quarter model, with frictionless supports on both cut planes — it cuts the problem ×4 and, being static, is exact. **Local size:** at 28 elements around the full circumference, $h = \\pi d / 28 = 3.4$ mm; to read $K_t$ with confidence, drop to $h \\approx 1.7$ mm (56 elements). **Global size:** 8–10 mm, plenty for the uniform far field. **Transition:** $\\ln(9/1.7)/\\ln 1.4 = 5$ layers, spanning about 25 mm — comfortably within the 60 mm to the edge. **Elements:** quadratic throughout; linear ones would need twice as many around the circumference. **Convergence:** three meshes at $r = 1.5$ or 2, measuring $\\sigma_{yy}$ at the $\\theta = 90^\\circ$ point, plus Richardson extrapolation. **Physical check:** the measured $K_t$ will come out slightly **above** 3, around 3.1–3.2, because the plate is not infinite: $d/W = 0.2$. Matching the Peterson curve for that ratio is the model’s validation.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mesh-defeaturing-decision',
    moduleId: 'meshing',
    lessonId: 'geometry-defeaturing',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 15,
    title: {
      es: 'Qué quitar del CAD y qué no tocar',
      en: 'What to delete from the CAD and what not to touch',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Vas a analizar un brazo de palanca de acero de 180 mm de longitud y 25 mm de canto. Está cargado en un extremo con una fuerza transversal y atornillado por el otro a un bastidor. La pregunta del análisis es: **¿cuál es el esfuerzo máximo en el acuerdo que une el brazo con la brida de anclaje?**',
          en: 'You are to analyse a steel lever arm 180 mm long and 25 mm deep. It is loaded at one end with a transverse force and bolted at the other to a frame. The analysis question is: **what is the peak stress at the fillet joining the arm to the anchoring flange?**',
        },
      },
      {
        kind: 'p',
        text: {
          es: 'El CAD contiene los siguientes elementos. Para cada uno, decide **conservar, quitar o sustituir**, y justifica la decisión en una línea.',
          en: 'The CAD contains the following items. For each, decide **keep, delete or replace**, and justify your decision in one line.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'El acuerdo de $R = 3$ mm entre el brazo y la brida.', en: 'The $R = 3$ mm fillet between arm and flange.' },
          { es: 'Cuatro agujeros roscados M6 en la brida, con la rosca modelada.', en: 'Four M6 threaded holes in the flange, with the thread modelled.' },
          { es: 'Un chaflán de $0.5 \\times 45^\\circ$ en todas las aristas exteriores del brazo.', en: 'A $0.5 \\times 45^\\circ$ chamfer on every outer edge of the arm.' },
          { es: 'Un agujero pasante de $\\varnothing 12$ mm en mitad del brazo, para aligerar.', en: 'A $\\varnothing 12$ mm through hole halfway along the arm, for weight saving.' },
          { es: 'El número de pieza grabado en relieve de 0.3 mm en la cara lateral.', en: 'The part number, embossed 0.3 mm proud on the side face.' },
          { es: 'Un nervio triangular de 6 mm de espesor bajo el brazo, junto a la brida.', en: 'A 6 mm thick triangular rib under the arm, next to the flange.' },
          { es: 'Dos caras de 0.02 mm de ancho que aparecieron al importar el STEP.', en: 'Two 0.02 mm wide faces that appeared when importing the STEP file.' },
          { es: 'Los cuatro tornillos M6, modelados como sólidos con cabeza hexagonal.', en: 'The four M6 bolts, modelled as solids with hex heads.' },
        ],
      },
    ],
    find: {
      es: 'La decisión para cada uno de los ocho elementos, con su justificación.',
      en: 'The decision for each of the eight items, with justification.',
    },
    hints: [
      {
        es: 'Escribe primero la pregunta del análisis y traza una esfera de radio igual a una dimensión característica (el canto, 25 mm) alrededor del acuerdo. Dentro, nada se toca.',
        en: 'Write down the analysis question first and draw a sphere of radius one characteristic dimension (the 25 mm depth) around the fillet. Inside it, nothing gets touched.',
      },
      {
        es: 'Pregúntate de cada detalle: ¿cambia la **rigidez global** (y por tanto el camino de carga), o solo el campo local? Los que cambian la rigidez se quedan aunque estén lejos.',
        en: 'Ask of each feature: does it change **global stiffness** (and therefore the load path), or only the local field? Those that change stiffness stay even if they are far away.',
      },
      {
        es: 'Para los elementos de unión, piensa en qué representa realmente el tornillo: una pretensión y una restricción, no una geometría.',
        en: 'For fasteners, think about what the bolt really represents: a preload and a restraint, not a geometry.',
      },
      {
        es: 'Hay un caso en que la respuesta correcta no es «quitar» sino «reparar»: los defectos de importación no son detalles de diseño.',
        en: 'There is one case where the right answer is not “delete” but “repair”: import defects are not design features.',
      },
    ],
    answer: {
      es: '**1. Conservar** — es exactamente donde se lee el resultado; borrarlo crea una singularidad y la convergencia nunca llegaría. Mallar con ≥ 4 elementos cuadráticos en el arco ($h \\le 1.2$ mm). **2. Quitar la rosca y probablemente el agujero** — la rosca jamás se malla; el agujero liso solo se conserva si está dentro de la esfera de interés, y aun así suele sustituirse por una restricción. **3. Quitar** — 0.5 mm en aristas libres no cambia ni rigidez ni esfuerzo, y obliga a elementos cinco veces menores en todo el perímetro. **4. Conservar** — está en el camino de carga, reduce la sección resistente y concentra esfuerzo; afecta a la rigidez global del brazo. **5. Quitar** — superficie, no estructura. **6. Conservar** — un nervio cambia la rigidez de la unión y, con ella, el esfuerzo en el acuerdo que estás midiendo. Además está dentro de la zona de interés. **7. Reparar**, no quitar: son caras diminutas del importador y son la causa número uno de jacobianos negativos. Úsa la herramienta de reparación o fusiona las caras. **8. Sustituir** — por pretensión de perno más restricción, o por conectores de viga. Modelar cabezas hexagonales y roscas multiplica el modelo por diez y la respuesta en el acuerdo no cambia. **Verificación final:** compara la masa del modelo simplificado con la del original; la diferencia debería quedar por debajo del 2 %.',
      en: '**1. Keep** — it is exactly where the result is read; deleting it creates a singularity and convergence would never arrive. Mesh with ≥ 4 quadratic elements across the arc ($h \\le 1.2$ mm). **2. Delete the thread and probably the hole** — threads are never meshed; the plain hole is kept only if it lies inside the zone of interest, and even then it is usually replaced by a restraint. **3. Delete** — 0.5 mm on free edges changes neither stiffness nor stress, and forces elements five times smaller around the whole perimeter. **4. Keep** — it is on the load path, it removes load-bearing section and concentrates stress; it affects the arm’s global stiffness. **5. Delete** — surface, not structure. **6. Keep** — a rib changes the joint stiffness and with it the stress at the very fillet you are measuring. It also sits inside the zone of interest. **7. Repair**, not delete: these are importer slivers and the number one cause of negative Jacobians. Use the repair tool or merge the faces. **8. Replace** — with bolt preload plus a restraint, or with beam connectors. Modelling hex heads and threads multiplies the model tenfold and the answer at the fillet does not change. **Final check:** compare the simplified model’s mass with the original’s; the difference should stay below 2 %.',
    },
  },
]
