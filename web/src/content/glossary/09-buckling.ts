import type { GlossaryEntry } from '../types'

export const bucklingGlossary: GlossaryEntry[] = [
  {
    id: 'buckling',
    moduleId: 'buckling',
    term: { es: 'Pandeo', en: 'Buckling' },
    definition: {
      es: 'Pérdida súbita de estabilidad de un elemento comprimido, que adopta una configuración deformada distinta sin que el material llegue a fluir. Es un fallo de **rigidez**, no de resistencia.',
      en: 'Sudden loss of stability of a compressed member, which takes up a different deformed configuration without the material ever yielding. It is a **stiffness** failure, not a strength one.',
    },
    see: ['critical-load', 'eigenvalue-buckling'],
  },
  {
    id: 'critical-load',
    moduleId: 'buckling',
    term: { es: 'Carga crítica', en: 'Critical load' },
    definition: {
      es: 'Carga a la que una estructura perfecta deja de ser estable. Para una columna, $P_{cr} = \\pi^2 EI/(KL)^2$. Depende de $E$, no del límite elástico: cambiar a un acero más resistente no la mejora.',
      en: 'The load at which a perfect structure ceases to be stable. For a column, $P_{cr} = \\pi^2 EI/(KL)^2$. It depends on $E$, not on yield strength: switching to a stronger steel does not improve it.',
    },
    see: ['buckling', 'effective-length-factor', 'load-multiplier'],
  },
  {
    id: 'effective-length-factor',
    moduleId: 'buckling',
    term: { es: 'Factor de longitud efectiva ($K$)', en: 'Effective length factor ($K$)' },
    definition: {
      es: 'Coeficiente que convierte una columna con apoyos cualesquiera en una biarticulada equivalente de longitud $KL$. Va de 0.5 (biempotrada) a 2.0 (voladizo), un factor de 16 en carga crítica.',
      en: 'The coefficient turning a column with any supports into an equivalent pin-ended one of length $KL$. It ranges from 0.5 (fixed–fixed) to 2.0 (cantilever) — a factor of 16 in critical load.',
    },
    see: ['critical-load', 'slenderness-ratio'],
  },
  {
    id: 'slenderness-ratio',
    moduleId: 'buckling',
    term: { es: 'Relación de esbeltez', en: 'Slenderness ratio' },
    definition: {
      es: '$\\lambda_s = KL/r$, con $r=\\sqrt{I/A}$ el radio de giro. Condensa longitud, apoyos y forma de la sección en un número adimensional, y decide si el pandeo es elástico o inelástico.',
      en: '$\\lambda_s = KL/r$, with $r=\\sqrt{I/A}$ the radius of gyration. It condenses length, supports and section shape into one dimensionless number, and decides whether the buckling is elastic or inelastic.',
    },
    see: ['effective-length-factor', 'critical-load'],
  },
  {
    id: 'geometric-stiffness-matrix',
    moduleId: 'buckling',
    term: { es: 'Matriz de rigidez geométrica', en: 'Geometric stiffness matrix' },
    definition: {
      es: 'Matriz $[K_\\sigma]$ que recoge el efecto del estado de esfuerzos sobre la rigidez transversal. La compresión resta rigidez y la tracción la suma — el mismo fenómeno que afina una cuerda de guitarra al tensarla.',
      en: 'The matrix $[K_\\sigma]$ capturing how the stress state alters transverse stiffness. Compression subtracts stiffness and tension adds it — the same effect that raises a guitar string’s pitch when tightened.',
    },
    see: ['eigenvalue-buckling', 'stiffness-matrix'],
  },
  {
    id: 'eigenvalue-buckling',
    moduleId: 'buckling',
    term: { es: 'Pandeo lineal (valores propios)', en: 'Linear (eigenvalue) buckling' },
    definition: {
      es: 'Análisis que resuelve $([K]+\\lambda[K_\\sigma])\\{\\phi\\}=0$ sobre geometría perfecta y material elástico. Barato y rápido, pero **siempre no conservador**: da un límite superior de la capacidad real.',
      en: 'The analysis solving $([K]+\\lambda[K_\\sigma])\\{\\phi\\}=0$ on perfect geometry with elastic material. Cheap and fast, but **always non-conservative**: it gives an upper bound on the real capacity.',
    },
    see: ['geometric-stiffness-matrix', 'load-multiplier', 'imperfection-sensitivity'],
  },
  {
    id: 'load-multiplier',
    moduleId: 'buckling',
    term: { es: 'Factor de carga crítica (BLF)', en: 'Buckling load factor (BLF)' },
    definition: {
      es: 'El valor propio $\\lambda_1$. Es un número adimensional que **multiplica** el sistema de cargas aplicado en el análisis de referencia: $F_{cr}=\\lambda_1 F_{\\text{aplicada}}$. No es una carga ni un factor de seguridad.',
      en: 'The eigenvalue $\\lambda_1$. A dimensionless number that **multiplies** the load system applied in the reference run: $F_{cr}=\\lambda_1 F_{\\text{applied}}$. It is neither a load nor a safety factor.',
    },
    see: ['eigenvalue-buckling', 'critical-load'],
  },
  {
    id: 'buckling-mode-shape',
    moduleId: 'buckling',
    term: { es: 'Modo de pandeo', en: 'Buckling mode shape' },
    definition: {
      es: 'El vector propio $\\{\\phi_i\\}$: la **forma** que adopta la estructura al perder estabilidad. Está normalizado arbitrariamente, así que sus valores no son desplazamientos físicos.',
      en: 'The eigenvector $\\{\\phi_i\\}$: the **shape** the structure takes as it loses stability. It is arbitrarily normalised, so its values are not physical displacements.',
    },
    see: ['eigenvalue-buckling', 'imperfection-sensitivity'],
  },
  {
    id: 'imperfection-sensitivity',
    moduleId: 'buckling',
    term: { es: 'Sensibilidad a imperfecciones', en: 'Imperfection sensitivity' },
    definition: {
      es: 'Cuánto cae la capacidad real de una estructura por desviaciones geométricas respecto de la forma ideal. Despreciable en barras esbeltas, devastadora en cáscaras comprimidas.',
      en: 'How far a structure’s real capacity drops because of geometric deviations from the ideal shape. Negligible in slender bars, devastating in compressed shells.',
    },
    see: ['knockdown-factor', 'post-buckling', 'buckling-mode-shape'],
  },
  {
    id: 'knockdown-factor',
    moduleId: 'buckling',
    term: { es: 'Factor de reducción (*knockdown*)', en: 'Knockdown factor' },
    definition: {
      es: 'Coeficiente empírico $\\gamma<1$ que se aplica a la carga crítica teórica para recuperar la capacidad medida en ensayo. Para un cilindro con $R/t=500$ vale aproximadamente 0.32.',
      en: 'An empirical coefficient $\\gamma<1$ applied to the theoretical critical load to recover the capacity measured in test. For a cylinder at $R/t=500$ it is about 0.32.',
    },
    see: ['imperfection-sensitivity', 'eigenvalue-buckling'],
  },
  {
    id: 'post-buckling',
    moduleId: 'buckling',
    term: { es: 'Comportamiento post-crítico', en: 'Post-buckling behaviour' },
    definition: {
      es: 'Lo que ocurre después de alcanzar la carga crítica. Si la rama sube, hay **reserva post-crítica** y la estructura tolera imperfecciones (placas); si baja, la estructura es sensible y colapsa (cáscaras).',
      en: 'What happens after the critical load is reached. If the branch rises there is **post-critical reserve** and the structure tolerates imperfections (plates); if it falls, the structure is sensitive and collapses (shells).',
    },
    see: ['snap-through', 'imperfection-sensitivity'],
  },
  {
    id: 'snap-through',
    moduleId: 'buckling',
    term: { es: 'Inestabilidad por salto (*snap-through*)', en: 'Snap-through instability' },
    definition: {
      es: 'Salto dinámico y brusco a una configuración invertida al superar un **punto límite**, donde la rigidez tangente se anula y se vuelve negativa. Exige control por longitud de arco; el control por carga no puede atravesarlo.',
      en: 'An abrupt dynamic jump to an inverted configuration on passing a **limit point**, where the tangent stiffness vanishes and turns negative. It demands arc-length control; load control cannot get past it.',
    },
    see: ['post-buckling', 'buckling'],
  },
]
