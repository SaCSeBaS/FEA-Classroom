import type { GlossaryEntry } from '../types'

export const fluidGlossary: GlossaryEntry[] = [
  {
    id: 'navier-stokes-equations',
    moduleId: 'fluid',
    term: { es: 'Ecuaciones de Navier-Stokes', en: 'Navier–Stokes equations' },
    definition: {
      es: 'Conservación de la cantidad de movimiento de un fluido viscoso: inercia transitoria y convectiva a la izquierda; presión, viscosidad y fuerzas másicas a la derecha. Junto con la continuidad y la energía, gobiernan todo el CFD.',
      en: 'Conservation of momentum for a viscous fluid: transient and convective inertia on the left; pressure, viscosity and body forces on the right. Together with continuity and energy they govern all of CFD.',
    },
    see: ['continuity-equation', 'convective-term', 'reynolds-number'],
  },
  {
    id: 'continuity-equation',
    moduleId: 'fluid',
    term: { es: 'Ecuación de continuidad', en: 'Continuity equation' },
    definition: {
      es: 'Conservación de masa en forma diferencial: la acumulación dentro de un volumen más la divergencia del flujo másico es nula. En flujo incompresible se reduce a $\\nabla\\cdot\\vec{u}=0$, una restricción que la presión se encarga de imponer.',
      en: 'Conservation of mass in differential form: accumulation inside a volume plus the divergence of the mass flux is zero. In incompressible flow it reduces to $\\nabla\\cdot\\vec{u}=0$, a constraint that pressure is tasked with enforcing.',
    },
    see: ['navier-stokes-equations', 'control-volume'],
  },
  {
    id: 'convective-term',
    moduleId: 'fluid',
    term: { es: 'Término convectivo', en: 'Convective term' },
    definition: {
      es: '$\\rho(\\vec{u}\\cdot\\nabla)\\vec{u}$: el transporte de cantidad de movimiento por el propio flujo. Es **cuadrático en la velocidad**, y por tanto la única fuente de no linealidad de Navier-Stokes. De él vienen la ausencia de superposición, la necesidad de iterar y la turbulencia.',
      en: '$\\rho(\\vec{u}\\cdot\\nabla)\\vec{u}$: transport of momentum by the flow itself. It is **quadratic in velocity**, and hence the sole source of nonlinearity in Navier–Stokes. From it come the loss of superposition, the need to iterate, and turbulence.',
    },
    see: ['navier-stokes-equations', 'reynolds-number', 'turbulence'],
  },
  {
    id: 'reynolds-number',
    moduleId: 'fluid',
    term: { es: 'Número de Reynolds', en: 'Reynolds number' },
    definition: {
      es: 'Adimensional $\\mathrm{Re}=\\rho U L/\\mu$ que compara las fuerzas de inercia con las viscosas. Decide el régimen (laminar, transicional o turbulento) y, con él, todas las decisiones de modelado. Hay que calcularlo antes de mallar.',
      en: 'The dimensionless group $\\mathrm{Re}=\\rho U L/\\mu$ comparing inertial with viscous forces. It decides the regime (laminar, transitional or turbulent) and with it every modelling decision. Compute it before meshing.',
    },
    see: ['turbulence', 'boundary-layer', 'convective-term'],
  },
  {
    id: 'control-volume',
    moduleId: 'fluid',
    term: { es: 'Volumen de control', en: 'Control volume' },
    definition: {
      es: 'Región fija del espacio sobre la que se escribe un balance de masa, cantidad de movimiento o energía. En el método de volúmenes finitos, cada celda de la malla es un volumen de control y su balance es una ecuación del sistema.',
      en: 'A fixed region of space over which a balance of mass, momentum or energy is written. In the finite volume method every mesh cell is a control volume, and its balance is one equation of the system.',
    },
    see: ['finite-volume-method', 'continuity-equation'],
  },
  {
    id: 'finite-volume-method',
    moduleId: 'fluid',
    term: { es: 'Método de volúmenes finitos (MVF)', en: 'Finite volume method (FVM)' },
    definition: {
      es: 'Discretización que integra la ley de conservación sobre cada celda y convierte las derivadas en flujos a través de caras. Como el flujo de una cara es idéntico para sus dos celdas, la conservación es **exacta celda a celda**, con malla gruesa o fina. Por eso domina en CFD.',
      en: 'A discretisation that integrates the conservation law over each cell, turning derivatives into fluxes through faces. Because a face flux is identical for both of its cells, conservation is **exact cell by cell**, on coarse meshes and fine ones alike. Hence its dominance in CFD.',
    },
    see: ['control-volume', 'convective-term'],
  },
  {
    id: 'turbulence',
    moduleId: 'fluid',
    term: { es: 'Turbulencia', en: 'Turbulence' },
    definition: {
      es: 'Régimen de flujo caótico, tridimensional, transitorio y multiescala que aparece a $\\mathrm{Re}$ alto. No es ruido: es una solución determinista de Navier-Stokes que resulta impracticable de resolver completa.',
      en: 'A chaotic, three-dimensional, unsteady, multiscale flow regime appearing at high $\\mathrm{Re}$. It is not noise: it is a deterministic solution of Navier–Stokes that happens to be impractical to resolve in full.',
    },
    see: ['reynolds-number', 'rans', 'large-eddy-simulation'],
  },
  {
    id: 'rans',
    moduleId: 'fluid',
    term: { es: 'RANS (Navier-Stokes promediadas de Reynolds)', en: 'RANS (Reynolds-Averaged Navier–Stokes)' },
    definition: {
      es: 'Estrategia que promedia las ecuaciones en el tiempo y resuelve sólo el campo medio, modelando toda la turbulencia. Es la base del CFD industrial. Su límite es de principio: no puede dar información sobre las fluctuaciones, porque las promedió a cero.',
      en: 'The strategy of time-averaging the equations and solving only the mean field, modelling all of the turbulence. It is the basis of industrial CFD. Its limit is one of principle: it cannot report fluctuations, having averaged them to zero.',
    },
    see: ['reynolds-stress', 'eddy-viscosity', 'large-eddy-simulation'],
  },
  {
    id: 'reynolds-stress',
    moduleId: 'fluid',
    term: { es: 'Esfuerzos de Reynolds', en: 'Reynolds stresses' },
    definition: {
      es: 'Tensor $-\\rho\\,\\overline{u_i\'u_j\'}$ que el promediado del término convectivo deja en las ecuaciones RANS. Aporta 6 incógnitas nuevas y ninguna ecuación: ése es el **problema de cierre**, y todo modelo de turbulencia es una receta para resolverlo.',
      en: 'The tensor $-\\rho\\,\\overline{u_i\'u_j\'}$ that averaging the convective term leaves in the RANS equations. It brings 6 new unknowns and no equations: that is the **closure problem**, and every turbulence model is a recipe for solving it.',
    },
    see: ['rans', 'eddy-viscosity'],
  },
  {
    id: 'eddy-viscosity',
    moduleId: 'fluid',
    term: { es: 'Viscosidad turbulenta', en: 'Eddy viscosity' },
    definition: {
      es: 'Coeficiente $\\mu_t$ que, bajo la hipótesis de Boussinesq, reduce los seis esfuerzos de Reynolds a uno solo. **No es una propiedad del fluido sino del flujo**, y puede superar en órdenes de magnitud a la viscosidad molecular.',
      en: 'The coefficient $\\mu_t$ that, under the Boussinesq hypothesis, reduces the six Reynolds stresses to one. **It is a property of the flow, not of the fluid**, and can exceed the molecular viscosity by orders of magnitude.',
    },
    see: ['reynolds-stress', 'rans'],
  },
  {
    id: 'large-eddy-simulation',
    moduleId: 'fluid',
    term: { es: 'LES (simulación de grandes remolinos)', en: 'LES (Large Eddy Simulation)' },
    definition: {
      es: 'Filtra espacialmente en lugar de promediar: resuelve los remolinos mayores que la celda y modela sólo los menores, que son más universales. Siempre transitoria y tridimensional. Cuesta de 10 a 100 veces más que RANS; la DNS, que no modela nada, exige $N\\propto\\mathrm{Re}^{9/4}$ celdas y queda fuera de la ingeniería.',
      en: 'It filters in space instead of averaging: it resolves eddies larger than the cell and models only the smaller, more universal ones. Always unsteady and three-dimensional. It costs 10 to 100 times RANS; DNS, which models nothing, demands $N\\propto\\mathrm{Re}^{9/4}$ cells and lies outside engineering practice.',
    },
    see: ['rans', 'turbulence'],
  },
  {
    id: 'boundary-layer',
    moduleId: 'fluid',
    term: { es: 'Capa límite', en: 'Boundary layer' },
    definition: {
      es: 'Franja delgada junto a una pared donde la velocidad pasa de cero a la de la corriente libre. Concentra toda la fricción y buena parte de la producción de turbulencia. En variables de pared su estructura es universal: subcapa viscosa, capa de transición, capa logarítmica y región exterior.',
      en: 'The thin strip next to a wall where velocity goes from zero to the free-stream value. It holds all of the friction and much of the turbulence production. In wall units its structure is universal: viscous sublayer, buffer layer, log layer and outer region.',
    },
    see: ['y-plus', 'wall-function', 'reynolds-number'],
  },
  {
    id: 'y-plus',
    moduleId: 'fluid',
    term: { es: 'y⁺ (distancia adimensional a la pared)', en: 'y⁺ (dimensionless wall distance)' },
    definition: {
      es: 'Número de Reynolds local $y^{+}=u_\\tau y/\\nu$ construido sobre la distancia de la pared al **centroide** de la primera celda. Dice a qué capa pertenece ese punto. Sólo hay dos objetivos válidos: $y^{+}\\approx1$ (resolver la pared) o $30\\le y^{+}\\le300$ (funciones de pared); la franja $5$–$30$ está prohibida.',
      en: 'The local Reynolds number $y^{+}=u_\\tau y/\\nu$ built on the distance from the wall to the first cell **centroid**. It tells which layer that point belongs to. There are only two valid targets: $y^{+}\\approx1$ (resolve the wall) or $30\\le y^{+}\\le300$ (wall functions); the $5$–$30$ band is forbidden.',
    },
    see: ['boundary-layer', 'wall-function'],
  },
  {
    id: 'wall-function',
    moduleId: 'fluid',
    term: { es: 'Función de pared', en: 'Wall function' },
    definition: {
      es: 'Relación empírica — la ley logarítmica — que puentea la región viscosa en lugar de mallarla, permitiendo mallas de pared mucho más baratas. Hereda las limitaciones de la ley: pared lisa, $30\\le y^{+}\\le300$ y gradiente de presión moderado.',
      en: 'An empirical relation — the log law — that bridges the viscous region instead of meshing it, allowing far cheaper near-wall meshes. It inherits the law’s limitations: smooth wall, $30\\le y^{+}\\le300$, and a moderate pressure gradient.',
    },
    see: ['y-plus', 'boundary-layer'],
  },
  {
    id: 'fluid-structure-interaction',
    moduleId: 'fluid',
    term: { es: 'Interacción fluido-estructura (FSI)', en: 'Fluid–structure interaction (FSI)' },
    definition: {
      es: 'Acoplamiento entre un flujo y un sólido deformable. **Unidireccional** si la deformación no cambia el flujo (menos del 1–2 % de una dimensión del paso); **bidireccional** si sí lo cambia. Cuando $\\rho_f/\\rho_s\\gtrsim1$, la **masa añadida** hace divergir cualquier esquema particionado explícito, y hay que sub-iterar o ir a monolítico.',
      en: 'Coupling between a flow and a deformable solid. **One-way** if the deflection does not change the flow (under 1–2 % of a passage dimension); **two-way** if it does. When $\\rho_f/\\rho_s\\gtrsim1$, the **added-mass** effect makes any explicit partitioned scheme diverge, and you must sub-iterate or go monolithic.',
    },
    see: ['navier-stokes-equations', 'reynolds-number'],
  },
]
