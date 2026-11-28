import type { GlossaryEntry } from '../types'

export const staticsGlossary: GlossaryEntry[] = [
  {
    id: 'linear-static-analysis',
    moduleId: 'statics',
    term: { es: 'Análisis estático lineal', en: 'Linear static analysis' },
    definition: {
      es: 'Resolución de $[K]\\{u\\}=\\{F\\}$ con rigidez constante, bajo tres hipótesis: material lineal, pequeños desplazamientos y condiciones de frontera que no cambian durante la carga.',
      en: 'Solving $[K]\\{u\\}=\\{F\\}$ with constant stiffness, under three assumptions: linear material, small displacements, and boundary conditions that do not change while the load is applied.',
    },
    see: ['small-displacement', 'superposition'],
  },
  {
    id: 'small-displacement',
    moduleId: 'statics',
    term: { es: 'Hipótesis de pequeños desplazamientos', en: 'Small displacement assumption' },
    definition: {
      es: 'Suponer que el equilibrio puede plantearse sobre la geometría sin deformar. Deja de valer cuando la deflexión supera aproximadamente medio espesor o las rotaciones pasan de unos 5°, y hace al modelo ciego al pandeo y a la rigidización por esfuerzos.',
      en: 'Assuming equilibrium can be written on the undeformed geometry. It stops holding when deflection exceeds roughly half a thickness or rotations pass about 5°, and it makes the model blind to buckling and stress stiffening.',
    },
    see: ['linear-static-analysis', 'superposition'],
  },
  {
    id: 'superposition',
    moduleId: 'statics',
    term: { es: 'Superposición', en: 'Superposition' },
    definition: {
      es: 'Propiedad del análisis lineal por la que la respuesta a una combinación de cargas es la combinación de las respuestas. Vale para desplazamientos, componentes de esfuerzo y reacciones; **no** para el von Mises ni para el factor de seguridad.',
      en: 'The property of linear analysis whereby the response to a combination of loads is the combination of the responses. It holds for displacements, stress components and reactions; **not** for von Mises stress or safety factor.',
    },
    see: ['linear-static-analysis'],
  },
  {
    id: 'over-constraint',
    moduleId: 'statics',
    term: { es: 'Sobre-restricción', en: 'Over-constraint' },
    definition: {
      es: 'Imponer más restricciones de las que la realidad impone. No produce ningún mensaje de error: produce rigidez artificial, picos de esfuerzo inexistentes y reacciones repartidas de forma arbitraria. Empotrar una cara completa es su caso más común.',
      en: 'Imposing more restraints than reality does. It produces no error message: it produces artificial stiffness, non-existent stress peaks and arbitrarily split reactions. Fixing an entire face is its most common case.',
    },
    see: ['three-two-one-method', 'stress-singularity'],
  },
  {
    id: 'bearing-load',
    moduleId: 'statics',
    term: { es: 'Carga de apoyo (bearing)', en: 'Bearing load' },
    definition: {
      es: 'Carga que un pasador rígido transmite a un agujero, repartida como $p(\\theta)=p_0\\cos\\theta$ sobre la mitad comprimida. La presión máxima es un 27 % mayor que la que daría repartir la fuerza uniformemente sobre el área proyectada.',
      en: 'The load a rigid pin transmits to a hole, distributed as $p(\\theta)=p_0\\cos\\theta$ over the compressed half. Peak pressure is 27 % higher than spreading the force uniformly over the projected area.',
    },
    see: ['remote-load', 'contact-pair'],
  },
  {
    id: 'bolt-preload',
    moduleId: 'statics',
    term: { es: 'Pretensión de perno', en: 'Bolt preload' },
    definition: {
      es: 'Tracción inicial introducida en un tornillo al apretarlo. Se modela en dos pasos: primero se impone el acortamiento que genera $F_i$, después se bloquea la longitud del perno y se aplica la carga de servicio.',
      en: 'Initial tension introduced into a bolt when tightened. It is modelled in two steps: first impose the shortening that generates $F_i$, then lock the bolt length and apply the service load.',
    },
    see: ['contact-pair', 'reaction-force'],
  },
  {
    id: 'remote-load',
    moduleId: 'statics',
    term: { es: 'Carga remota', en: 'Remote load' },
    definition: {
      es: 'Fuerza y momento aplicados en un punto virtual fuera del modelo y transmitidos a una cara mediante un acoplamiento. Con acoplamiento deformable no añade rigidez local; con acoplamiento rígido, sí.',
      en: 'Force and moment applied at a virtual point outside the model and transmitted to a face by a coupling. With a deformable coupling it adds no local stiffness; with a rigid one it does.',
    },
    see: ['bearing-load', 'over-constraint'],
  },
  {
    id: 'inertia-relief',
    moduleId: 'statics',
    term: { es: 'Liberación inercial', en: 'Inertia relief' },
    definition: {
      es: 'Técnica para analizar estructuras no sujetas (aviones, satélites, vehículos acelerando): el solver calcula la aceleración de cuerpo rígido que equilibra las cargas y la aplica como fuerza de cuerpo distribuida por masa.',
      en: 'Technique for analysing unrestrained structures (aircraft, satellites, accelerating vehicles): the solver computes the rigid-body acceleration that balances the loads and applies it as a mass-distributed body force.',
    },
    see: ['three-two-one-method', 'reaction-force'],
  },
  {
    id: 'three-two-one-method',
    moduleId: 'statics',
    term: { es: 'Método 3-2-1', en: '3-2-1 method' },
    definition: {
      es: 'Forma mínima de eliminar los seis movimientos de cuerpo rígido: tres nodos restringidos en una dirección, dos en otra y uno en la tercera. No añade ninguna rigidez, por lo que no genera esfuerzos artificiales.',
      en: 'The minimal way to remove the six rigid-body motions: three nodes restrained in one direction, two in another and one in the third. It adds no stiffness, so it generates no artificial stresses.',
    },
    see: ['over-constraint', 'inertia-relief'],
  },
  {
    id: 'reaction-force',
    moduleId: 'statics',
    term: { es: 'Fuerza de reacción', en: 'Reaction force' },
    definition: {
      es: 'Fuerza que el solver recupera en los grados de libertad restringidos tras resolver. Su suma vectorial debe equilibrar exactamente las cargas aplicadas, incluido el peso propio: es la verificación más barata de un análisis.',
      en: 'The force the solver recovers at restrained degrees of freedom after solving. Its vector sum must exactly balance the applied loads, self-weight included: it is the cheapest verification an analysis has.',
    },
    see: ['three-two-one-method', 'nodal-averaging'],
  },
  {
    id: 'nodal-averaging',
    moduleId: 'statics',
    term: { es: 'Promediado nodal', en: 'Nodal averaging' },
    definition: {
      es: 'Promedio de los esfuerzos que cada elemento adyacente extrapola a un nodo común. Suaviza el contorno, pero la dispersión que oculta es error de discretización puro: conviene mirar el contorno sin promediar al menos una vez por análisis.',
      en: 'Averaging the stresses each adjacent element extrapolates to a shared node. It smooths the contour, but the scatter it hides is pure discretisation error: look at the unaveraged contour at least once per analysis.',
    },
    see: ['reaction-force', 'stress-singularity'],
  },
  {
    id: 'stress-singularity',
    moduleId: 'statics',
    term: { es: 'Singularidad de esfuerzo', en: 'Stress singularity' },
    definition: {
      es: 'Punto donde la solución de elasticidad diverge: $\\sigma \\sim r^{\\lambda-1}$ con $\\lambda<1$. Aparece en esquinas entrantes vivas, cargas y restricciones puntuales y vértices entre materiales. El esfuerzo calculado crece indefinidamente al refinar y nunca converge.',
      en: 'A point where the elasticity solution diverges: $\\sigma \\sim r^{\\lambda-1}$ with $\\lambda<1$. It appears at sharp re-entrant corners, point loads and restraints, and material interface corners. The computed stress grows indefinitely under refinement and never converges.',
    },
    see: ['over-constraint', 'nodal-averaging'],
  },
  {
    id: 'contact-pair',
    moduleId: 'statics',
    term: { es: 'Par de contacto', en: 'Contact pair' },
    definition: {
      es: 'Conjunto formado por una superficie de contacto y una superficie destino cuya interacción el solver vigila. Por convención, la superficie más fina y más blanda se asigna como contacto y la más rígida como destino.',
      en: 'A contact surface plus a target surface whose interaction the solver monitors. By convention the finer, softer surface is assigned as contact and the stiffer one as target.',
    },
    see: ['penalty-method', 'augmented-lagrange'],
  },
  {
    id: 'penalty-method',
    moduleId: 'statics',
    term: { es: 'Método de penalización', en: 'Penalty method' },
    definition: {
      es: 'Formulación de contacto que sustituye la condición de no penetración por un resorte de rigidez $k_n$: $p_n = k_n\\langle -g\\rangle$. Barata y robusta, pero $k_n$ alto arruina el condicionamiento y $k_n$ bajo deja penetrar.',
      en: 'A contact formulation replacing the non-penetration condition by a spring of stiffness $k_n$: $p_n = k_n\\langle -g\\rangle$. Cheap and robust, but high $k_n$ wrecks conditioning and low $k_n$ lets penetration through.',
    },
    see: ['augmented-lagrange', 'contact-pair'],
  },
  {
    id: 'augmented-lagrange',
    moduleId: 'statics',
    term: { es: 'Lagrangiano aumentado', en: 'Augmented Lagrange' },
    definition: {
      es: 'Formulación de contacto que corrige iterativamente la presión de penalización con un multiplicador hasta que la penetración baja de una tolerancia. Combina la precisión del multiplicador de Lagrange con la robustez de la penalización.',
      en: 'A contact formulation that iteratively corrects the penalty pressure with a multiplier until penetration falls below tolerance. It combines Lagrange-multiplier accuracy with penalty robustness.',
    },
    see: ['penalty-method', 'contact-pair'],
  },
]
