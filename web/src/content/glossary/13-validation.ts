import type { GlossaryEntry } from '../types'

export const validationGlossary: GlossaryEntry[] = [
  {
    id: 'code-verification',
    moduleId: 'validation',
    term: { es: 'Verificación de código', en: 'Code verification' },
    definition: {
      es: 'Comprobar que el software está libre de errores de programación y converge al orden formal de su esquema. La hace el fabricante, no el usuario, y su técnica de referencia es el método de soluciones manufacturadas.',
      en: 'Confirming that the software is free of programming errors and converges at its scheme’s formal order. Done by the vendor, not the user; its reference technique is the method of manufactured solutions.',
    },
    see: ['solution-verification', 'benchmark'],
  },
  {
    id: 'solution-verification',
    moduleId: 'validation',
    term: { es: 'Verificación de solución', en: 'Solution verification' },
    definition: {
      es: 'Comprobar que **tu** modelo concreto está suficientemente resuelto: convergencia de malla, tolerancias, pasos de carga, calidad de elementos y equilibrio global. Es responsabilidad enteramente del analista, y la parte que más se omite.',
      en: 'Confirming that **your** particular model is sufficiently resolved: mesh convergence, tolerances, load steps, element quality and global balance. Entirely the analyst’s responsibility, and the most commonly omitted part.',
    },
    see: ['code-verification', 'grid-convergence-index', 'discretisation-error'],
  },
  {
    id: 'modelling-error',
    moduleId: 'validation',
    term: { es: 'Error de modelado (idealización)', en: 'Modelling (idealisation) error' },
    definition: {
      es: 'Diferencia entre la pieza real y las ecuaciones que decidiste escribir: geometría simplificada, material lineal, condiciones de frontera idealizadas, física omitida. **Ningún refinamiento lo reduce**, y en la práctica industrial suele ser el mayor de todos.',
      en: 'The gap between the real part and the equations you chose to write: simplified geometry, linear material, idealised boundary conditions, omitted physics. **No refinement reduces it**, and in industrial practice it is usually the largest of all.',
    },
    see: ['discretisation-error', 'input-uncertainty'],
  },
  {
    id: 'discretisation-error',
    moduleId: 'validation',
    term: { es: 'Error de discretización', en: 'Discretisation error' },
    definition: {
      es: 'Diferencia entre la solución exacta del modelo matemático y la que una malla finita puede representar. Se comporta como $e_h \\approx C h^{p}$, así que se reduce refinando **de forma predecible** — y por tanto se puede extrapolar y acotar.',
      en: 'The gap between the exact solution of the mathematical model and what a finite mesh can represent. It behaves as $e_h \\approx C h^{p}$, so refinement reduces it **predictably** — and it can therefore be extrapolated and bounded.',
    },
    see: ['observed-order-of-accuracy', 'richardson-extrapolation'],
  },
  {
    id: 'round-off-error',
    moduleId: 'validation',
    term: { es: 'Error numérico y de redondeo', en: 'Numerical and round-off error' },
    definition: {
      es: 'Diferencia entre la solución exacta del sistema discreto y la que el solver devuelve: aritmética de precisión finita, convergencia iterativa incompleta, tolerancias demasiado laxas. Normalmente despreciable, salvo con matrices mal condicionadas.',
      en: 'The gap between the exact solution of the discrete system and what the solver returns: finite-precision arithmetic, incomplete iterative convergence, over-loose tolerances. Usually negligible, except with ill-conditioned matrices.',
    },
    see: ['solution-verification', 'discretisation-error'],
  },
  {
    id: 'input-uncertainty',
    moduleId: 'validation',
    term: { es: 'Incertidumbre de entrada', en: 'Input uncertainty' },
    definition: {
      es: 'Dispersión de los datos que alimentan el modelo: cargas, propiedades, fricción, espesores reales. **No es un error que cometas sino una ignorancia que heredas**: no se reduce con cómputo, sólo se acota y se propaga. Suele dominar sobre el error numérico.',
      en: 'Scatter in the data feeding the model: loads, properties, friction, as-built thicknesses. **Not a mistake you make but an ignorance you inherit**: compute cannot reduce it, only bound and propagate it. It usually dominates the numerical error.',
    },
    see: ['sensitivity-analysis', 'modelling-error'],
  },
  {
    id: 'benchmark',
    moduleId: 'validation',
    term: { es: 'Problema de referencia (benchmark)', en: 'Benchmark problem' },
    definition: {
      es: 'Problema con solución exacta publicada que se usa para verificar un código o a su usuario. Los cuatro esenciales: voladizo ($PL^3/3EI$), cilindro de pared gruesa (Lamé), placa con agujero ($K_t=3$) y placa apoyada con carga uniforme.',
      en: 'A problem with a published exact solution used to verify a code or its user. The four essentials: cantilever ($PL^3/3EI$), thick-walled cylinder (Lamé), plate with a hole ($K_t=3$), and a simply supported plate under uniform load.',
    },
    see: ['code-verification', 'solution-verification'],
  },
  {
    id: 'observed-order-of-accuracy',
    moduleId: 'validation',
    term: { es: 'Orden de convergencia observado', en: 'Observed order of accuracy' },
    definition: {
      es: 'Exponente $p$ obtenido de tres mallas sistemáticas, $p = \\ln[(f_3-f_2)/(f_2-f_1)]/\\ln r$. Si se aleja mucho del orden teórico del elemento, es una señal de alarma — singularidad, malla no sistemática o punto de lectura desplazado — no un resultado que reportar.',
      en: 'The exponent $p$ obtained from three systematic meshes, $p = \\ln[(f_3-f_2)/(f_2-f_1)]/\\ln r$. If it departs far from the element’s theoretical order it is a warning sign — a singularity, a non-systematic mesh, or a moved reading point — not a result to report.',
    },
    see: ['richardson-extrapolation', 'discretisation-error'],
  },
  {
    id: 'asymptotic-range',
    moduleId: 'validation',
    term: { es: 'Régimen asintótico', en: 'Asymptotic range' },
    definition: {
      es: 'Zona de refinamiento en la que el error se comporta de verdad como $C h^{p}$ y las fórmulas de Richardson y del GCI son válidas. Se comprueba con $\\mathrm{GCI}_{32}/(r^{p}\\,\\mathrm{GCI}_{21}) \\approx 1$; si falla, hay que añadir una malla más fina, no reportar el número de todas formas.',
      en: 'The refinement range in which the error genuinely behaves as $C h^{p}$ and the Richardson and GCI formulas are valid. It is checked with $\\mathrm{GCI}_{32}/(r^{p}\\,\\mathrm{GCI}_{21}) \\approx 1$; if it fails, add a finer mesh rather than report the number anyway.',
    },
    see: ['observed-order-of-accuracy', 'grid-convergence-index'],
  },
  {
    id: 'grid-convergence-index',
    moduleId: 'validation',
    term: { es: 'Índice de convergencia de malla (GCI)', en: 'Grid Convergence Index (GCI)' },
    definition: {
      es: 'Banda de incertidumbre numérica de la malla fina, $\\mathrm{GCI} = F_s\\,e_a/(r^{p}-1)$ con $F_s = 1.25$ para tres mallas. Convierte un estudio de convergencia en un resultado reportable del tipo $f_1 \\pm \\mathrm{GCI}$. **Acota sólo el error de discretización.**',
      en: 'The fine mesh’s numerical uncertainty band, $\\mathrm{GCI} = F_s\\,e_a/(r^{p}-1)$ with $F_s = 1.25$ for three meshes. It turns a convergence study into a reportable result of the form $f_1 \\pm \\mathrm{GCI}$. **It bounds only the discretisation error.**',
    },
    see: ['richardson-extrapolation', 'solution-verification'],
  },
  {
    id: 'simulation-report',
    moduleId: 'validation',
    term: { es: 'Reporte de simulación', en: 'Simulation report' },
    definition: {
      es: 'El entregable real del análisis. Debe contener objetivo y criterio, geometría y simplificaciones, material **con su fuente**, cargas y condiciones de frontera **justificadas**, malla, verificación, resultados con su incertidumbre, hipótesis y limitaciones, y una recomendación.',
      en: 'The analysis’s actual deliverable. It must contain objective and criterion, geometry and simplifications, material **with its source**, **justified** loads and boundary conditions, mesh, verification, results with their uncertainty, assumptions and limitations, and a recommendation.',
    },
    see: ['solution-verification', 'input-uncertainty'],
  },
  {
    id: 'design-of-experiments',
    moduleId: 'validation',
    term: { es: 'Diseño de experimentos (DOE)', en: 'Design of experiments (DOE)' },
    definition: {
      es: 'Plan de qué combinaciones de parámetros simular para extraer la máxima información con el mínimo de corridas. OFAT es barato pero ciego a las interacciones; el factorial las captura; el hipercubo latino cubre uniformemente el espacio para construir metamodelos.',
      en: 'A plan of which parameter combinations to simulate so as to extract the most information from the fewest runs. OFAT is cheap but blind to interactions; factorial designs capture them; Latin hypercube covers the space uniformly for building metamodels.',
    },
    see: ['response-surface', 'sensitivity-analysis'],
  },
  {
    id: 'response-surface',
    moduleId: 'validation',
    term: { es: 'Superficie de respuesta (metamodelo)', en: 'Response surface (metamodel)' },
    definition: {
      es: 'Función analítica barata ajustada a los puntos del DOE que sustituye al modelo de elementos finitos durante la optimización. Dos reglas: **no extrapolar** fuera del rango ajustado, y **verificar el óptimo** con una simulación completa antes de creerlo.',
      en: 'A cheap analytical function fitted to the DOE points that stands in for the finite element model during optimisation. Two rules: **do not extrapolate** outside the fitted range, and **verify the optimum** with a full simulation before believing it.',
    },
    see: ['design-of-experiments', 'topology-optimization'],
  },
  {
    id: 'sensitivity-analysis',
    moduleId: 'validation',
    term: { es: 'Análisis de sensibilidad', en: 'Sensitivity analysis' },
    definition: {
      es: 'Cuantificación de cuánto mueve cada parámetro el resultado, normalizada como $S_i = (\\Delta f/f)/(\\Delta x_i/x_i)$. Sirve para dos cosas: decidir qué variables merece la pena optimizar, y propagar la incertidumbre de entrada hasta una banda de error en el resultado.',
      en: 'Quantifying how much each parameter moves the result, normalised as $S_i = (\\Delta f/f)/(\\Delta x_i/x_i)$. It serves two purposes: deciding which variables are worth optimising, and propagating input uncertainty into an error band on the result.',
    },
    see: ['input-uncertainty', 'design-of-experiments'],
  },
  {
    id: 'topology-optimization',
    moduleId: 'validation',
    term: { es: 'Optimización topológica', en: 'Topology optimisation' },
    definition: {
      es: 'Optimización que decide **dónde debe haber material y dónde no**, asignando a cada elemento una pseudo-densidad penalizada (SIMP). Da inspiración, no un plano: depende de la malla, optimiza rigidez y no esfuerzo, y casi nunca es fabricable sin rediseño y reanálisis.',
      en: 'Optimisation that decides **where material should and should not be**, by giving each element a penalised pseudo-density (SIMP). It gives inspiration, not a drawing: it is mesh-dependent, optimises stiffness rather than stress, and is almost never manufacturable without redesign and re-analysis.',
    },
    see: ['response-surface', 'design-of-experiments'],
  },
]
