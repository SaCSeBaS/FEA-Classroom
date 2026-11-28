import type { GlossaryEntry } from '../types'

export const fatigueGlossary: GlossaryEntry[] = [
  {
    id: 'fatigue',
    moduleId: 'fatigue',
    term: { es: 'Fatiga', en: 'Fatigue' },
    definition: {
      es: 'Fallo progresivo por nucleación y crecimiento de grietas bajo carga cíclica, a esfuerzos muy inferiores a los que resistiría la pieza de forma estática. Es el modo de fallo más común en servicio.',
      en: 'Progressive failure by crack nucleation and growth under cyclic loading, at stresses far below what the part would carry statically. It is the commonest in-service failure mode.',
    },
    see: ['sn-curve', 'endurance-limit'],
  },
  {
    id: 'stress-amplitude',
    moduleId: 'fatigue',
    term: { es: 'Amplitud de esfuerzo', en: 'Stress amplitude' },
    definition: {
      es: '$\\sigma_a = (\\sigma_{\\max}-\\sigma_{\\min})/2$. Es la variable que produce el daño por fatiga, y la que entra en la curva S-N. La vida varía aproximadamente con $\\sigma_a^{-12}$ en aceros.',
      en: '$\\sigma_a = (\\sigma_{\\max}-\\sigma_{\\min})/2$. It is the variable that does the fatigue damage and the one that enters the S-N curve. Life varies roughly as $\\sigma_a^{-12}$ in steels.',
    },
    see: ['mean-stress', 'sn-curve'],
  },
  {
    id: 'mean-stress',
    moduleId: 'fatigue',
    term: { es: 'Esfuerzo medio', en: 'Mean stress' },
    definition: {
      es: '$\\sigma_m = (\\sigma_{\\max}+\\sigma_{\\min})/2$. No produce daño por sí mismo, pero lo modula: una media de tracción mantiene la grieta abierta y reduce la vida; una de compresión la cierra y la aumenta.',
      en: '$\\sigma_m = (\\sigma_{\\max}+\\sigma_{\\min})/2$. It does no damage by itself but modulates it: a tensile mean holds the crack open and cuts life; a compressive one closes it and extends life.',
    },
    see: ['stress-amplitude', 'stress-ratio-r'],
  },
  {
    id: 'stress-ratio-r',
    moduleId: 'fatigue',
    term: { es: 'Relación de esfuerzos $R$', en: 'Stress ratio $R$' },
    definition: {
      es: '$R = \\sigma_{\\min}/\\sigma_{\\max}$. $R=-1$ es ciclo completamente alternante (el de las curvas S-N estándar); $R=0$ es pulsante desde cero. Toda curva de fatiga está ligada a un $R$ concreto.',
      en: '$R = \\sigma_{\\min}/\\sigma_{\\max}$. $R=-1$ is a fully reversed cycle (the basis of standard S-N curves); $R=0$ is pulsating from zero. Every fatigue curve is tied to a specific $R$.',
    },
    see: ['mean-stress'],
  },
  {
    id: 'sn-curve',
    moduleId: 'fatigue',
    term: { es: 'Curva S-N (de Wöhler)', en: 'S-N (Wöhler) curve' },
    definition: {
      es: 'Amplitud de esfuerzo frente a ciclos a la rotura, en ejes log-log. En la región de vida finita es una recta, descrita por la relación de Basquin $\\sigma_a = \\sigma_f^{\\prime}(2N_f)^b$.',
      en: 'Stress amplitude against cycles to failure on log-log axes. In the finite-life region it is a straight line, described by the Basquin relation $\\sigma_a = \\sigma_f^{\\prime}(2N_f)^b$.',
    },
    see: ['endurance-limit', 'stress-amplitude'],
  },
  {
    id: 'endurance-limit',
    moduleId: 'fatigue',
    term: { es: 'Límite de fatiga', en: 'Endurance limit' },
    definition: {
      es: 'Amplitud por debajo de la cual un acero sobrevive indefinidamente — la parte horizontal de la curva S-N tras la rodilla. **El aluminio y la mayoría de los no férreos no lo tienen**: su curva sigue bajando sin cota.',
      en: 'The amplitude below which a steel survives indefinitely — the flat part of the S-N curve past the knee. **Aluminium and most non-ferrous alloys do not have one**: their curve keeps falling without bound.',
    },
    see: ['sn-curve', 'fatigue'],
  },
  {
    id: 'coffin-manson',
    moduleId: 'fatigue',
    term: { es: 'Deformación-vida (Coffin–Manson)', en: 'Strain-life (Coffin–Manson)' },
    definition: {
      es: 'Enfoque que relaciona la amplitud de **deformación** con la vida, sumando un término elástico y uno plástico. Es el único válido en fatiga de bajo número de ciclos y en cargas térmicas.',
      en: 'The approach relating **strain** amplitude to life by summing an elastic and a plastic term. It is the only valid one in low-cycle fatigue and under thermal loading.',
    },
    see: ['neuber-rule', 'sn-curve'],
  },
  {
    id: 'neuber-rule',
    moduleId: 'fatigue',
    term: { es: 'Regla de Neuber', en: 'Neuber’s rule' },
    definition: {
      es: '$K_t^2 = K_\\sigma K_\\varepsilon$, o $(K_t S)^2/E = \\sigma\\varepsilon$. Convierte el esfuerzo elástico ficticio que devuelve un MEF lineal en el par esfuerzo-deformación real del fondo del entalle plastificado.',
      en: '$K_t^2 = K_\\sigma K_\\varepsilon$, or $(K_t S)^2/E = \\sigma\\varepsilon$. It converts the fictitious elastic stress a linear FEM returns into the real stress-strain pair at a yielded notch root.',
    },
    see: ['coffin-manson'],
  },
  {
    id: 'miner-rule',
    moduleId: 'fatigue',
    term: { es: 'Regla de Miner', en: 'Miner’s rule' },
    definition: {
      es: '$D = \\sum n_i/N_i$, con fallo en $D=1$. Suma lineal de daño de bloques de amplitud distinta. Ignora el orden de aplicación, por lo que en la práctica se diseña con $D_{\\mathrm{adm}}$ de 0.25 a 0.5.',
      en: '$D = \\sum n_i/N_i$, with failure at $D=1$. A linear summation of damage from blocks of different amplitude. It ignores sequence, so in practice one designs to $D_{\\mathrm{allow}}$ of 0.25 to 0.5.',
    },
    see: ['rainflow-counting', 'sn-curve'],
  },
  {
    id: 'rainflow-counting',
    moduleId: 'fatigue',
    term: { es: 'Conteo rainflow', en: 'Rainflow counting' },
    definition: {
      es: 'Algoritmo (ASTM E1049) que descompone una señal temporal irregular en ciclos cerrados de amplitud y media definidas, identificando los lazos de histéresis del material. Es el paso previo obligatorio a la regla de Miner.',
      en: 'The algorithm (ASTM E1049) that decomposes an irregular time signal into closed cycles of defined amplitude and mean, by identifying the material’s hysteresis loops. It is the mandatory step before Miner’s rule.',
    },
    see: ['miner-rule'],
  },
  {
    id: 'stress-intensity-factor',
    moduleId: 'fatigue',
    term: { es: 'Factor de intensidad de esfuerzos', en: 'Stress intensity factor' },
    definition: {
      es: '$K = Y\\sigma\\sqrt{\\pi a}$: caracteriza por completo el campo singular en la punta de una grieta. La rotura ocurre cuando alcanza la **tenacidad a fractura** $K_{IC}$ del material.',
      en: '$K = Y\\sigma\\sqrt{\\pi a}$: it completely characterises the singular field at a crack tip. Fracture occurs when it reaches the material’s **fracture toughness** $K_{IC}$.',
    },
    see: ['paris-law'],
  },
  {
    id: 'paris-law',
    moduleId: 'fatigue',
    term: { es: 'Ley de Paris', en: 'Paris’s law' },
    definition: {
      es: '$\\dd a/\\dd N = C(\\Delta K)^m$, con $m\\approx 3$ en aceros. Describe el crecimiento estable de una grieta por fatiga, y al integrarse da la vida remanente desde un defecto detectado hasta el tamaño crítico.',
      en: '$\\dd a/\\dd N = C(\\Delta K)^m$, with $m\\approx 3$ in steels. It describes stable fatigue crack growth, and integrating it gives the remaining life from a detected defect to the critical size.',
    },
    see: ['stress-intensity-factor', 'fatigue'],
  },
]
