import type { Localized } from '@/content/types'

/**
 * UI strings — Verification page: benchmarks, deliberate-error cases, acceptance checklist.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'verification.title'`). Both languages are required.
 *
 * Some values carry the inline syntax (`**bold**`, `$math$`, links); the page
 * renders those through `InlineText`.
 */
export const verificationUi = {
  // --- page ---------------------------------------------------------------
  'verif.kicker': { es: 'Credibilidad de la simulación', en: 'Simulation credibility' },
  'verif.title': { es: 'Verificación y validación', en: 'Verification and validation' },
  'verif.subtitle': {
    es: 'Problemas de referencia con valores comprobados, benchmarks publicados, una calculadora de convergencia, el protocolo para aceptar un resultado y errores deliberados para aprender a diagnosticar.',
    en: 'Reference problems with checked values, published benchmarks, a convergence calculator, the protocol for accepting a result and deliberate errors to learn diagnosis.',
  },
  'verif.toc': { es: 'En esta página', en: 'On this page' },
  'verif.tocToggle': { es: 'Índice de la página', en: 'Page contents' },

  // --- V&V ----------------------------------------------------------------
  'verif.vv.intro': {
    es: 'Son preguntas distintas y cada una exige su propia evidencia. Resolver un modelo no responde ninguna de ellas por sí solo.',
    en: 'They are different questions and each needs its own evidence. Solving a model answers none of them by itself.',
  },
  'verif.vv.concept': { es: 'Concepto', en: 'Concept' },
  'verif.vv.question': { es: 'Pregunta que responde', en: 'Question it answers' },
  'verif.vv.evidence': { es: 'Evidencia', en: 'Evidence' },
  'verif.vv.warningTitle': { es: 'Antes de confiar en un mapa de colores', en: 'Before you trust a colour map' },
  'verif.vv.warning': {
    es: 'Ninguna imagen de tensiones sustituye la evidencia de verificación. La concordancia con una fórmula es evidencia **bajo hipótesis compartidas**, no validación experimental: si la fórmula y el modelo comparten una hipótesis equivocada, coincidirán y ambos estarán mal.',
    en: 'No stress picture replaces verification evidence. Agreement with a formula is evidence **under shared assumptions**, not experimental validation: if the formula and the model share a wrong assumption, they will agree and both will be wrong.',
  },

  // --- library ------------------------------------------------------------
  'verif.lib.intro': {
    es: 'Diez problemas con solución cerrada para comprobar tus modelos en SOLIDWORKS. Cada uno indica qué comparar y dónde, qué **no** comparar, y una tolerancia con su justificación.',
    en: 'Ten problems with a closed-form solution to check your SOLIDWORKS models against. Each one says what to compare and where, what **not** to compare, and a tolerance with its justification.',
  },
  'verif.lib.ownNote': {
    es: 'Son **ejemplos propios del curso**: los valores se calcularon con python3 y se comprobaron por un segundo camino independiente. No son problemas de verificación del fabricante.',
    en: 'These are **the course’s own examples**: the values were computed with python3 and checked by a second, independent route. They are not manufacturer verification problems.',
  },
  'verif.pub.intro': {
    es: 'Benchmarks de organismos de normalización, con su valor objetivo citado de la fuente. Se separan de los ejemplos del curso porque su autoridad es otra: los publica un tercero y muchos programas los reproducen.',
    en: 'Benchmarks from standards bodies, with their target value quoted from the source. They are kept apart from the course examples because their authority is different: a third party publishes them and many programs reproduce them.',
  },
  'verif.pub.manufacturer': { es: 'Referencias del fabricante y de NAFEMS', en: 'Manufacturer and NAFEMS references' },
  'verif.pub.manufacturerNote': {
    es: 'La ayuda de SOLIDWORKS Simulation incluye colecciones de **Verification Problems** y **NAFEMS Benchmarks** con sus valores de referencia. No los copiamos aquí: consúltalos en la ayuda de la versión que usas.',
    en: 'The SOLIDWORKS Simulation help includes **Verification Problems** and **NAFEMS Benchmarks** collections with their reference values. We don’t copy them here: look them up in the help for the version you use.',
  },

  // --- benchmark card -----------------------------------------------------
  'verif.b.origin.course': { es: 'Ejemplo del curso', en: 'Course example' },
  'verif.b.origin.standard': { es: 'Benchmark publicado', en: 'Published benchmark' },
  'verif.b.statement': { es: 'Enunciado', en: 'Statement' },
  'verif.b.inputs': { es: 'Datos', en: 'Input data' },
  'verif.b.solution': { es: 'Solución cerrada', en: 'Closed-form solution' },
  'verif.b.results': { es: 'Valores de referencia', en: 'Reference values' },
  'verif.b.target': { es: 'Valor objetivo publicado', en: 'Published target value' },
  'verif.b.quantity': { es: 'Magnitud', en: 'Quantity' },
  'verif.b.symbol': { es: 'Símbolo', en: 'Symbol' },
  'verif.b.value': { es: 'Valor', en: 'Value' },
  'verif.b.unit': { es: 'Unidad', en: 'Unit' },
  'verif.b.assumptions': { es: 'Hipótesis y límites de validez', en: 'Assumptions and validity limits' },
  'verif.b.compare': { es: 'Qué comparar en SOLIDWORKS y dónde', en: 'What to compare in SOLIDWORKS, and where' },
  'verif.b.avoid': { es: 'Qué no comparar', en: 'What not to compare' },
  'verif.b.tolerance': { es: 'Tolerancia sugerida', en: 'Suggested tolerance' },
  'verif.b.sources': { es: 'Fuentes', en: 'Sources' },
  'verif.b.details': { es: 'Solución, comparación y tolerancia', en: 'Solution, comparison and tolerance' },
  'verif.b.module': { es: 'Se enseña en', en: 'Taught in' },
  'verif.b.deepen': { es: 'Para profundizar', en: 'Go deeper' },
  'verif.b.lab': { es: 'Laboratorio', en: 'Lab' },
  'verif.b.copyLink': { es: 'Enlace a este problema', en: 'Link to this problem' },

  // --- error metric -------------------------------------------------------
  'verif.metric.intro': {
    es: 'Compara siempre una **magnitud definida antes de resolver** (un desplazamiento en un punto, una reacción, una tensión en una sección) con su referencia:',
    en: 'Always compare a **quantity defined before solving** (a displacement at a point, a reaction, a stress at a section) with its reference:',
  },
  'verif.metric.nearZero': {
    es: '**Referencia cercana a cero.** El error relativo explota y pierde sentido. Usa la diferencia absoluta $|q_{MEF} - q_{ref}|$ en las unidades de la magnitud, o normaliza con una escala con sentido físico (por ejemplo, la tensión máxima del modelo o la carga aplicada) y di cuál usaste.',
    en: '**Near-zero reference.** The relative error blows up and loses meaning. Use the absolute difference $|q_{FEM} - q_{ref}|$ in the quantity’s units, or normalise by a physically meaningful scale (the model’s peak stress or the applied load, say) and state which one you used.',
  },
  'verif.metric.no5': {
    es: '**No existe una regla universal del 5 %.** La tolerancia depende de la finalidad, de la magnitud (los desplazamientos convergen antes que las tensiones), de la incertidumbre de los datos y de lo que asume el modelo de referencia.',
    en: '**There is no universal 5 % rule.** The tolerance depends on the purpose, on the quantity (displacements converge before stresses), on the uncertainty of the inputs and on what the reference model assumes.',
  },
  'verif.metric.conventions': { es: 'Convenciones docentes del curso', en: 'Course teaching conventions' },
  'verif.metric.tol1': {
    es: 'Cambio de la magnitud de interés $\\le 2\\,\\%$ entre los dos últimos refinamientos.',
    en: 'Change in the quantity of interest $\\le 2\\,\\%$ between the last two refinements.',
  },
  'verif.metric.tol2': {
    es: 'Balance de reacciones $\\le 1\\,\\%$ respecto de las cargas aplicadas, cuando sea pertinente.',
    en: 'Reaction balance $\\le 1\\,\\%$ of the applied loads, where relevant.',
  },
  'verif.metric.conventionNote': {
    es: 'Son tolerancias **iniciales para aprender**, no criterios de diseño. Un proyecto real fija las suyas según la norma aplicable y las consecuencias de equivocarse.',
    en: 'These are **starting tolerances for learning**, not design criteria. A real project sets its own according to the applicable code and the consequences of being wrong.',
  },
  'verif.metric.record': {
    es: 'Mientras refinas, mantén iguales geometría, material, cargas y sujeciones, y registra tipo y orden de elemento, calidad, número de elementos, grados de libertad, tiempo y advertencias.',
    en: 'While refining, keep geometry, material, loads and fixtures identical, and record element type and order, quality, element count, degrees of freedom, run time and warnings.',
  },
  'verif.ex.title': { es: 'Ejemplo: convergencia de la deflexión del voladizo', en: 'Example: convergence of the cantilever deflection' },
  'verif.ex.caption': {
    es: '**Valores hipotéticos con finalidad didáctica; no son resultados de un solver.** Referencia analítica: 0.800 mm (informe de mejora, pág. 10).',
    en: '**Hypothetical values for teaching; they are not solver output.** Analytical reference: 0.800 mm (improvement report, p. 10).',
  },
  'verif.ex.h': { es: 'h (mm)', en: 'h (mm)' },
  'verif.ex.elements': { es: 'Elementos*', en: 'Elements*' },
  'verif.ex.delta': { es: 'δ (mm)*', en: 'δ (mm)*' },
  'verif.ex.error': { es: 'Error vs. 0.800 mm', en: 'Error vs. 0.800 mm' },

  // --- calculator ---------------------------------------------------------
  'verif.calc.intro': {
    es: 'Escribe de 2 a 6 refinamientos: el tamaño de elemento (o el número de elementos) y el valor de tu magnitud en cada malla. La referencia es opcional. Todo se calcula en tu navegador.',
    en: 'Enter 2 to 6 refinements: the element size (or element count) and your quantity’s value on each mesh. The reference is optional. Everything is computed in your browser.',
  },
  'verif.calc.xKind': { es: 'Medida de la malla', en: 'Mesh measure' },
  'verif.calc.x.size': { es: 'Tamaño de elemento h', en: 'Element size h' },
  'verif.calc.x.count': { es: 'Número de elementos N', en: 'Element count N' },
  'verif.calc.q': { es: 'Magnitud q', en: 'Quantity q' },
  'verif.calc.unit': { es: 'Unidad de q (opcional)', en: 'Unit of q (optional)' },
  'verif.calc.unitPlaceholder': { es: 'mm, MPa, N…', en: 'mm, MPa, N…' },
  'verif.calc.reference': { es: 'Valor de referencia (opcional)', en: 'Reference value (optional)' },
  'verif.calc.tolerance': { es: 'Tolerancia de cambio (%)', en: 'Change tolerance (%)' },
  'verif.calc.row': { es: 'Refinamiento {n}', en: 'Refinement {n}' },
  'verif.calc.addRow': { es: 'Añadir refinamiento', en: 'Add refinement' },
  'verif.calc.removeRow': { es: 'Quitar refinamiento {n}', en: 'Remove refinement {n}' },
  'verif.calc.loadExample': { es: 'Cargar ejemplo hipotético', en: 'Load hypothetical example' },
  'verif.calc.clear': { es: 'Vaciar', en: 'Clear' },
  'verif.calc.export': { es: 'Exportar CSV', en: 'Export CSV' },
  'verif.calc.results': { es: 'Resultados', en: 'Results' },
  'verif.calc.col.n': { es: '#', en: '#' },
  'verif.calc.col.error': { es: 'Error vs. referencia', en: 'Error vs. reference' },
  'verif.calc.col.abs': { es: '|q − q_ref|', en: '|q − q_ref|' },
  'verif.calc.col.change': { es: 'Cambio vs. anterior', en: 'Change vs. previous' },
  'verif.calc.needTwo': {
    es: 'Escribe al menos dos refinamientos válidos para ver el cambio entre mallas.',
    en: 'Enter at least two valid refinements to see the change between meshes.',
  },
  'verif.calc.met': {
    es: 'Se cumple la tolerancia docente: el último cambio es {change} % (≤ {tol} %).',
    en: 'Teaching tolerance met: the last change is {change} % (≤ {tol} %).',
  },
  'verif.calc.notMet': {
    es: 'Aún no se cumple: el último cambio es {change} % (> {tol} %). Refina otra vez.',
    en: 'Not met yet: the last change is {change} % (> {tol} %). Refine again.',
  },
  'verif.calc.zeroQ': {
    es: 'El último valor es prácticamente cero: compara el cambio absoluto ({abs}) en lugar del porcentaje.',
    en: 'The last value is practically zero: compare the absolute change ({abs}) instead of the percentage.',
  },
  'verif.calc.nearZeroRef': {
    es: 'La referencia es prácticamente cero frente a tus valores: se muestra la diferencia absoluta en lugar del error relativo.',
    en: 'The reference is practically zero compared with your values: the absolute difference is shown instead of the relative error.',
  },
  'verif.calc.notShrinking': {
    es: 'Los cambios entre mallas no disminuyen. Si es una tensión máxima, sospecha una singularidad (esquina viva, carga puntual, arista empotrada) antes de seguir refinando.',
    en: 'The changes between meshes are not shrinking. If this is a peak stress, suspect a singularity (sharp corner, point load, fixed edge) before refining further.',
  },
  'verif.calc.invalid': {
    es: 'Fila(s) {rows}: escribe números válidos en ambas columnas (se aceptan coma o punto decimal).',
    en: 'Row(s) {rows}: enter valid numbers in both columns (decimal comma or point accepted).',
  },
  'verif.calc.chartTitle': { es: 'Magnitud frente a refinamiento', en: 'Quantity vs. refinement' },
  'verif.calc.chartAlt': {
    es: 'Gráfico de la magnitud en cada refinamiento{ref}. Los valores exactos están en la tabla.',
    en: 'Chart of the quantity at each refinement{ref}. The exact values are in the table.',
  },
  'verif.calc.chartRef': { es: ', con la referencia en línea discontinua', en: ', with the reference as a dashed line' },
  'verif.calc.refLabel': { es: 'referencia', en: 'reference' },
  'verif.calc.xAxis': { es: 'refinamiento (malla más fina →)', en: 'refinement (finer mesh →)' },
  'verif.calc.csvHeaders': {
    es: 'refinamiento,x,q,q_ref,abs_dif,error_pct,cambio_abs,cambio_pct',
    en: 'refinement,x,q,q_ref,abs_diff,error_pct,change_abs,change_pct',
  },
  'verif.calc.exampleLoaded': {
    es: 'Ejemplo hipotético cargado (datos didácticos, no resultados de un solver).',
    en: 'Hypothetical example loaded (teaching data, not solver output).',
  },

  // --- acceptance ---------------------------------------------------------
  'verif.acc.intro': {
    es: 'Recorre esta lista antes de aceptar un resultado. Marca cada punto cuando tengas su evidencia; las marcas no se guardan.',
    en: 'Go through this list before accepting a result. Tick each item once you have its evidence; ticks are not saved.',
  },
  'verif.acc.how': { es: 'Cómo', en: 'How' },
  'verif.acc.evidence': { es: 'Evidencia', en: 'Evidence' },
  'verif.acc.progress': { es: '{n} de {total} con evidencia', en: '{n} of {total} with evidence' },
  'verif.acc.reset': { es: 'Desmarcar todo', en: 'Untick all' },

  // --- deliberate errors --------------------------------------------------
  'verif.err.intro': {
    es: 'Cada caso empieza por el síntoma. Elige tu hipótesis, lee por qué es o no la causa y después revisa la prueba de diagnóstico y la corrección.',
    en: 'Each case starts with the symptom. Pick your hypothesis, read why it is or isn’t the cause, then review the diagnostic test and the fix.',
  },
  'verif.err.illustrative': {
    es: 'Los números de los síntomas son ilustrativos o calculados a mano con la teoría; no son salidas de un solver. Los mensajes del programa se describen de forma genérica porque su texto exacto cambia entre versiones e idiomas.',
    en: 'The numbers in the symptoms are illustrative or worked out by hand from theory; they are not solver output. Program messages are described generically because their exact wording changes between versions and languages.',
  },
  'verif.err.symptom': { es: 'Síntoma', en: 'Symptom' },
  'verif.err.pick': { es: '¿Cuál es tu hipótesis de causa?', en: 'What is your hypothesis for the cause?' },
  'verif.err.right': { es: 'Hipótesis correcta', en: 'Right hypothesis' },
  'verif.err.wrong': { es: 'No es la causa', en: 'Not the cause' },
  'verif.err.allOptions': { es: 'Por qué sí o por qué no, opción por opción', en: 'Why or why not, option by option' },
  'verif.err.reveal': { es: 'Ver el caso completo', en: 'Show the full case' },
  'verif.err.skip': { es: 'Ver sin responder', en: 'Show without answering' },
  'verif.err.reset': { es: 'Reintentar', en: 'Try again' },
  'verif.err.cause': { es: 'Causa probable (hipótesis)', en: 'Likely cause (hypothesis)' },
  'verif.err.diagnostic': { es: 'Prueba de diagnóstico', en: 'Diagnostic test' },
  'verif.err.correction': { es: 'Corrección justificada', en: 'Justified correction' },
  'verif.err.yourChoice': { es: 'tu elección', en: 'your choice' },

  // --- documentation ------------------------------------------------------
  'verif.doc.intro': {
    es: 'Toda práctica o tutorial del curso se documenta en ocho etapas. Cada una tiene una evidencia mínima: si falta, la práctica no está completa.',
    en: 'Every course practice or tutorial is documented in eight stages. Each has a minimum piece of evidence: if it is missing, the practice is not complete.',
  },
  'verif.doc.stage': { es: 'Etapa', en: 'Stage' },
  'verif.doc.evidence': { es: 'Requisitos / evidencias', en: 'Requirements / evidence' },
  'verif.doc.shotTitle': { es: 'Regla editorial de capturas', en: 'Screenshot editorial rule' },
  'verif.doc.shot1': {
    es: 'Imágenes legibles, recortadas a la acción relevante.',
    en: 'Legible images, cropped to the relevant action.',
  },
  'verif.doc.shot2': {
    es: 'Flechas o marcas discretas que señalen el control, sin tapar la interfaz.',
    en: 'Discreet arrows or marks pointing at the control, without hiding the interface.',
  },
  'verif.doc.shot3': {
    es: 'Texto alternativo en cada imagen, y los nombres de los comandos en español **e** inglés.',
    en: 'Alt text on every image, and command names in Spanish **and** English.',
  },
  'verif.doc.shot4': {
    es: 'Versión del programa (y service pack) con la que se tomó la captura.',
    en: 'The program version (and service pack) the screenshot was taken with.',
  },
  'verif.doc.shot5': {
    es: 'Toda simulación ilustrativa se marca como tal y se distingue de los resultados calculados y revisados.',
    en: 'Every illustrative simulation is marked as such and kept distinct from computed and reviewed results.',
  },

  // --- references ---------------------------------------------------------
  'verif.refs.title': { es: 'Referencias', en: 'References' },
} satisfies Record<string, Localized>
