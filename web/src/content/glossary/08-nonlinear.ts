import type { GlossaryEntry } from '../types'

export const nonlinearGlossary: GlossaryEntry[] = [
  {
    id: 'geometric-nonlinearity',
    moduleId: 'nonlinear',
    term: { es: 'No linealidad geométrica', en: 'Geometric nonlinearity' },
    definition: {
      es: 'La rigidez cambia porque la estructura se deforma tanto que su geometría — y por tanto su forma de resistir — ya no es la inicial. Se activa con la opción *large deflection* / *NLGEOM*.',
      en: 'Stiffness changes because the structure deforms enough that its geometry — and hence how it resists — is no longer the original one. Switched on with the *large deflection* / *NLGEOM* option.',
    },
    see: ['large-displacement', 'stress-stiffening', 'follower-load'],
  },
  {
    id: 'material-nonlinearity',
    moduleId: 'nonlinear',
    term: { es: 'No linealidad del material', en: 'Material nonlinearity' },
    definition: {
      es: 'La relación esfuerzo–deformación deja de ser proporcional: plasticidad, hiperelasticidad, fluencia lenta, daño. El módulo tangente $\\dd\\sigma/\\dd\\varepsilon$ depende del estado.',
      en: 'The stress–strain relation stops being proportional: plasticity, hyperelasticity, creep, damage. The tangent modulus $\\dd\\sigma/\\dd\\varepsilon$ depends on the state.',
    },
    see: ['yield-criterion', 'hyperelasticity'],
  },
  {
    id: 'contact-nonlinearity',
    moduleId: 'nonlinear',
    term: { es: 'No linealidad de contacto (de frontera)', en: 'Contact (boundary) nonlinearity' },
    definition: {
      es: 'Las condiciones de frontera cambian durante la carga: superficies que se tocan o se separan, holguras que se cierran, fricción que desliza o se pega. Es la fuente más brusca de las tres.',
      en: 'Boundary conditions change during loading: surfaces touching or separating, gaps closing, friction sliding or sticking. It is the most abrupt of the three sources.',
    },
    see: ['geometric-nonlinearity', 'material-nonlinearity'],
  },
  {
    id: 'large-displacement',
    moduleId: 'nonlinear',
    term: { es: 'Grandes desplazamientos', en: 'Large displacement' },
    definition: {
      es: 'Régimen en el que el equilibrio debe plantearse sobre la configuración deformada. Las deformaciones unitarias pueden seguir siendo pequeñas: no es lo mismo grandes desplazamientos que grandes deformaciones.',
      en: 'The regime where equilibrium must be written on the deformed configuration. Strains may still be small: large displacement is not the same as large strain.',
    },
    see: ['geometric-nonlinearity', 'true-stress'],
  },
  {
    id: 'stress-stiffening',
    moduleId: 'nonlinear',
    term: { es: 'Rigidización por esfuerzo', en: 'Stress stiffening' },
    definition: {
      es: 'Aumento de la rigidez transversal de un elemento esbelto cuando está traccionado (y pérdida cuando está comprimido). Es el término $[K_\\sigma]$ de la rigidez tangente y el origen del pandeo.',
      en: 'The rise in transverse stiffness of a slender member when it is in tension (and the loss when in compression). It is the $[K_\\sigma]$ term of the tangent stiffness and the origin of buckling.',
    },
    see: ['geometric-nonlinearity', 'tangent-stiffness'],
  },
  {
    id: 'follower-load',
    moduleId: 'nonlinear',
    term: { es: 'Carga seguidora', en: 'Follower load' },
    definition: {
      es: 'Carga cuya dirección gira con la estructura — típicamente una presión, siempre normal a la cara deformada. Produce una contribución **no simétrica** a la matriz tangente.',
      en: 'A load whose direction rotates with the structure — typically a pressure, always normal to the deformed face. It produces a **non-symmetric** contribution to the tangent matrix.',
    },
    see: ['geometric-nonlinearity'],
  },
  {
    id: 'true-stress',
    moduleId: 'nonlinear',
    term: { es: 'Esfuerzo verdadero', en: 'True stress' },
    definition: {
      es: 'Fuerza dividida entre el área **actual**, no la inicial: $\\sigma_t = \\sigma_e(1+\\varepsilon_e)$. Es lo que esperan los modelos de plasticidad; introducir datos de ingeniería es un error clásico.',
      en: 'Force divided by the **current** area, not the original: $\\sigma_t = \\sigma_e(1+\\varepsilon_e)$. It is what plasticity models expect; entering engineering data is a classic mistake.',
    },
    see: ['material-nonlinearity', 'yield-criterion'],
  },
  {
    id: 'yield-criterion',
    moduleId: 'nonlinear',
    term: { es: 'Criterio de fluencia', en: 'Yield criterion' },
    definition: {
      es: 'Función $f(\\sigma)$ que define la frontera entre comportamiento elástico y plástico. Von Mises para metales dúctiles; Drucker–Prager o Mohr–Coulomb para suelos y hormigón.',
      en: 'A function $f(\\sigma)$ defining the boundary between elastic and plastic behaviour. Von Mises for ductile metals; Drucker–Prager or Mohr–Coulomb for soils and concrete.',
    },
    see: ['isotropic-hardening', 'true-stress'],
  },
  {
    id: 'isotropic-hardening',
    moduleId: 'nonlinear',
    term: { es: 'Endurecimiento isótropo', en: 'Isotropic hardening' },
    definition: {
      es: 'La superficie de fluencia **crece** manteniendo su centro. Adecuado para carga monótona; sobreestima la resistencia si hay inversión de carga.',
      en: 'The yield surface **expands** while its centre stays put. Suitable for monotonic loading; it overestimates strength under load reversal.',
    },
    see: ['kinematic-hardening', 'bauschinger-effect'],
  },
  {
    id: 'kinematic-hardening',
    moduleId: 'nonlinear',
    term: { es: 'Endurecimiento cinemático', en: 'Kinematic hardening' },
    definition: {
      es: 'La superficie de fluencia **se traslada** sin cambiar de tamaño. Reproduce el efecto Bauschinger y es el modelo obligado en carga cíclica y fatiga de bajo ciclo.',
      en: 'The yield surface **translates** without changing size. It reproduces the Bauschinger effect and is the mandatory model for cyclic loading and low-cycle fatigue.',
    },
    see: ['isotropic-hardening', 'bauschinger-effect'],
  },
  {
    id: 'bauschinger-effect',
    moduleId: 'nonlinear',
    term: { es: 'Efecto Bauschinger', en: 'Bauschinger effect' },
    definition: {
      es: 'Tras plastificar en tracción, un metal fluye en compresión a un esfuerzo **menor** que el original. Es la razón física por la que el endurecimiento cinemático existe.',
      en: 'After yielding in tension, a metal yields in compression at a **lower** stress than the original one. It is the physical reason kinematic hardening exists.',
    },
    see: ['kinematic-hardening'],
  },
  {
    id: 'hyperelasticity',
    moduleId: 'nonlinear',
    term: { es: 'Hiperelasticidad', en: 'Hyperelasticity' },
    definition: {
      es: 'Modelo para elastómeros: el esfuerzo se deriva de una función de energía de deformación $W$. Admite deformaciones de cientos por ciento y es casi incompresible ($\\nu \\approx 0.4999$).',
      en: 'The model for elastomers: stress is derived from a strain-energy function $W$. It allows strains of hundreds of percent and is nearly incompressible ($\\nu \\approx 0.4999$).',
    },
    see: ['material-nonlinearity'],
  },
  {
    id: 'tangent-stiffness',
    moduleId: 'nonlinear',
    term: { es: 'Rigidez tangente', en: 'Tangent stiffness' },
    definition: {
      es: '$[K_T] = \\partial\\{F_{int}\\}/\\partial\\{u\\}$: la pendiente local de la curva fuerza–desplazamiento. Es lo que Newton–Raphson factoriza, y puede volverse singular o negativa.',
      en: '$[K_T] = \\partial\\{F_{int}\\}/\\partial\\{u\\}$: the local slope of the force–displacement curve. It is what Newton–Raphson factorises, and it can turn singular or negative.',
    },
    see: ['newton-raphson-method', 'arc-length-method'],
  },
  {
    id: 'newton-raphson-method',
    moduleId: 'nonlinear',
    term: { es: 'Método de Newton–Raphson', en: 'Newton–Raphson method' },
    definition: {
      es: 'Esquema iterativo que linealiza el equilibrio con la rigidez tangente y corrige hasta anular el residuo. Converge cuadráticamente cerca de la solución; falla en puntos límite.',
      en: 'The iterative scheme that linearises equilibrium with the tangent stiffness and corrects until the residual vanishes. It converges quadratically near the solution; it fails at limit points.',
    },
    see: ['tangent-stiffness', 'arc-length-method'],
  },
  {
    id: 'arc-length-method',
    moduleId: 'nonlinear',
    term: { es: 'Método de longitud de arco (Riks)', en: 'Arc-length method (Riks)' },
    definition: {
      es: 'Variante de Newton–Raphson en la que el factor de carga es una **incógnita más**, controlada por una restricción de longitud de paso. Permite recorrer ramas descendentes y *snap-through*.',
      en: 'A Newton–Raphson variant in which the load factor is **an extra unknown**, governed by a step-length constraint. It lets you traverse descending branches and snap-through.',
    },
    see: ['newton-raphson-method', 'tangent-stiffness'],
  },
]
