import type { GlossaryEntry } from '../types'

export const thermalGlossary: GlossaryEntry[] = [
  {
    id: 'conduction',
    moduleId: 'thermal',
    term: { es: 'Conducción', en: 'Conduction' },
    definition: {
      es: 'Transporte de calor dentro de un medio por contacto molecular, proporcional al gradiente de temperatura: $\\mathbf{q}^{\\prime\\prime}=-k\\nabla T$. Es el único de los tres modos que es una ley física de primer principio.',
      en: 'Heat transport inside a medium by molecular contact, proportional to the temperature gradient: $\\mathbf{q}^{\\prime\\prime}=-k\\nabla T$. The only one of the three modes that is a first-principles physical law.',
    },
    see: ['thermal-conductivity', 'convection', 'radiation'],
  },
  {
    id: 'convection',
    moduleId: 'thermal',
    term: { es: 'Convección', en: 'Convection' },
    definition: {
      es: 'Intercambio de calor entre una superficie y un fluido en movimiento, $q^{\\prime\\prime}=h(T_s-T_\\infty)$. En elementos finitos no es una carga sino un término que **suma rigidez** a la diagonal de la matriz de conductancia.',
      en: 'Heat exchange between a surface and a moving fluid, $q^{\\prime\\prime}=h(T_s-T_\\infty)$. In FEM it is not a load but a term that **adds stiffness** to the conductance matrix diagonal.',
    },
    see: ['film-coefficient', 'conduction'],
  },
  {
    id: 'radiation',
    moduleId: 'thermal',
    term: { es: 'Radiación', en: 'Radiation' },
    definition: {
      es: 'Emisión de energía electromagnética proporcional a $T^4$. No necesita medio, domina a alta temperatura y **convierte el análisis térmico en no lineal**. Las temperaturas deben introducirse en kelvin.',
      en: 'Emission of electromagnetic energy proportional to $T^4$. It needs no medium, dominates at high temperature and **turns the thermal analysis nonlinear**. Temperatures must be entered in kelvin.',
    },
    see: ['emissivity', 'convection'],
  },
  {
    id: 'thermal-conductivity',
    moduleId: 'thermal',
    term: { es: 'Conductividad térmica ($k$)', en: 'Thermal conductivity ($k$)' },
    definition: {
      es: 'Propiedad del material que relaciona flujo de calor y gradiente, en W/(m·K). Es el análogo térmico del módulo de Young. Abarca cinco órdenes de magnitud, de 0.03 (aislante) a 400 (cobre).',
      en: 'The material property relating heat flux to gradient, in W/(m·K). The thermal analogue of Young’s modulus. It spans five orders of magnitude, from 0.03 (insulation) to 400 (copper).',
    },
    see: ['conduction', 'thermal-diffusivity'],
  },
  {
    id: 'film-coefficient',
    moduleId: 'thermal',
    term: { es: 'Coeficiente de película ($h$)', en: 'Film coefficient ($h$)' },
    definition: {
      es: 'Coeficiente de convección, en W/(m²·K). Esconde toda la física de la capa límite en un solo número, y suele ser la entrada **menos fiable** del modelo, con incertidumbres del ±50 %.',
      en: 'The convection coefficient, in W/(m²·K). It buries all the boundary-layer physics in a single number, and is usually the **least reliable** input in the model, with ±50 % uncertainty.',
    },
    see: ['convection', 'biot-number'],
  },
  {
    id: 'emissivity',
    moduleId: 'thermal',
    term: { es: 'Emisividad ($\\varepsilon$)', en: 'Emissivity ($\\varepsilon$)' },
    definition: {
      es: 'Fracción de la radiación de cuerpo negro que emite realmente una superficie, de 0 a 1. Depende del **acabado** mucho más que del material: aluminio pulido 0.05, anodizado negro 0.9.',
      en: 'The fraction of black-body radiation a surface actually emits, from 0 to 1. It depends on **finish** far more than on material: polished aluminium 0.05, black anodised 0.9.',
    },
    see: ['radiation'],
  },
  {
    id: 'thermal-diffusivity',
    moduleId: 'thermal',
    term: { es: 'Difusividad térmica ($\\alpha$)', en: 'Thermal diffusivity ($\\alpha$)' },
    definition: {
      es: '$\\alpha = k/(\\rho c)$, en m²/s. Mide con qué rapidez se propaga una perturbación de temperatura. El tiempo característico de difusión a través de un espesor $L$ es $L^2/\\alpha$.',
      en: '$\\alpha = k/(\\rho c)$, in m²/s. It measures how fast a temperature disturbance propagates. The characteristic diffusion time across a thickness $L$ is $L^2/\\alpha$.',
    },
    see: ['fourier-number', 'thermal-conductivity'],
  },
  {
    id: 'biot-number',
    moduleId: 'thermal',
    term: { es: 'Número de Biot', en: 'Biot number' },
    definition: {
      es: '$\\mathrm{Bi}=hL_c/k$: resistencia interna frente a externa. Si $\\mathrm{Bi}<0.1$ el cuerpo está isotermo y basta un modelo de capacitancia concentrada; si $\\mathrm{Bi}>1$ hace falta un modelo de campo.',
      en: '$\\mathrm{Bi}=hL_c/k$: internal versus external resistance. If $\\mathrm{Bi}<0.1$ the body is isothermal and a lumped capacitance model suffices; if $\\mathrm{Bi}>1$ a field model is required.',
    },
    see: ['film-coefficient', 'time-constant'],
  },
  {
    id: 'fourier-number',
    moduleId: 'thermal',
    term: { es: 'Número de Fourier', en: 'Fourier number' },
    definition: {
      es: '$\\mathrm{Fo}=\\alpha t/L_c^2$, el tiempo adimensional de un problema de difusión. Aplicado al tamaño de elemento, fija el paso de tiempo mínimo admisible en un transitorio implícito.',
      en: '$\\mathrm{Fo}=\\alpha t/L_c^2$, the dimensionless time of a diffusion problem. Applied to the element size, it sets the smallest admissible time step in an implicit transient.',
    },
    see: ['thermal-diffusivity', 'biot-number'],
  },
  {
    id: 'time-constant',
    moduleId: 'thermal',
    term: { es: 'Constante de tiempo térmica ($\\tau$)', en: 'Thermal time constant ($\\tau$)' },
    definition: {
      es: '$\\tau = \\rho V c/(hA_s)$. Tras $\\tau$ se ha recorrido el 63 % del camino hacia el equilibrio, tras $3\\tau$ el 95 % y tras $5\\tau$ el 99 %. Fija la duración que debe tener un análisis transitorio.',
      en: '$\\tau = \\rho V c/(hA_s)$. After $\\tau$ you are 63 % of the way to equilibrium, after $3\\tau$ 95 %, and after $5\\tau$ 99 %. It sets how long a transient analysis should run.',
    },
    see: ['biot-number', 'thermal-diffusivity'],
  },
  {
    id: 'thermal-strain',
    moduleId: 'thermal',
    term: { es: 'Deformación térmica', en: 'Thermal strain' },
    definition: {
      es: '$\\varepsilon_{\\mathrm{th}}=\\alpha_T\\Delta T$, con $\\alpha_T$ el coeficiente de dilatación lineal. Es puramente volumétrica y **no produce esfuerzo por sí sola**: el esfuerzo aparece solo si algo impide la dilatación. Con restricción total, $\\sigma=-E\\alpha_T\\Delta T$.',
      en: '$\\varepsilon_{\\mathrm{th}}=\\alpha_T\\Delta T$, with $\\alpha_T$ the coefficient of linear expansion. It is purely volumetric and **produces no stress on its own**: stress appears only if something prevents the expansion. Fully restrained, $\\sigma=-E\\alpha_T\\Delta T$.',
    },
    see: ['sequential-coupling'],
  },
  {
    id: 'sequential-coupling',
    moduleId: 'thermal',
    term: { es: 'Acoplamiento secuencial', en: 'Sequential coupling' },
    definition: {
      es: 'Estrategia en un sentido: primero se resuelve el térmico, y el campo de temperaturas se pasa al estructural como carga. Válida salvo que la deformación modifique el problema térmico — contacto que se abre, calor por fricción, disipación plástica.',
      en: 'The one-way strategy: solve the thermal problem first, then hand the temperature field to the structural one as a load. Valid unless deformation alters the thermal problem — contact opening, frictional heating, plastic dissipation.',
    },
    see: ['thermal-strain'],
  },
]
