import type { GlossaryEntry } from '../types'

export const dynamicsGlossary: GlossaryEntry[] = [
  {
    id: 'natural-frequency',
    moduleId: 'dynamics',
    term: { es: 'Frecuencia natural', en: 'Natural frequency' },
    definition: {
      es: 'Frecuencia a la que una estructura vibra libremente, sin excitación. Depende solo de la rigidez y la masa ($\\omega = \\sqrt{k/m}$), nunca de las cargas aplicadas.',
      en: 'The frequency at which a structure vibrates freely, with no excitation. It depends only on stiffness and mass ($\\omega = \\sqrt{k/m}$), never on the applied loads.',
    },
    see: ['mode-shape', 'eigenvalue-problem', 'resonance'],
  },
  {
    id: 'mode-shape',
    moduleId: 'dynamics',
    term: { es: 'Forma modal (modo de vibración)', en: 'Mode shape' },
    definition: {
      es: 'Patrón de deformación con el que la estructura vibra a una frecuencia natural dada. Es un **autovector**: define la forma relativa, no la amplitud. Sus valores no tienen unidades físicas.',
      en: 'The deformation pattern the structure vibrates with at a given natural frequency. It is an **eigenvector**: it defines relative shape, not amplitude. Its values carry no physical units.',
    },
    see: ['natural-frequency', 'mass-normalization'],
  },
  {
    id: 'eigenvalue-problem',
    moduleId: 'dynamics',
    term: { es: 'Problema de autovalores', en: 'Eigenvalue problem' },
    definition: {
      es: 'El sistema $([K] - \\omega^2[M])\\{\\phi\\} = \\{0\\}$ que resuelve el análisis modal. Los autovalores $\\omega^2$ dan las frecuencias; los autovectores $\\{\\phi\\}$, las formas modales.',
      en: 'The system $([K] - \\omega^2[M])\\{\\phi\\} = \\{0\\}$ that modal analysis solves. The eigenvalues $\\omega^2$ give the frequencies; the eigenvectors $\\{\\phi\\}$ give the mode shapes.',
    },
    see: ['natural-frequency', 'mode-shape'],
  },
  {
    id: 'mass-normalization',
    moduleId: 'dynamics',
    term: { es: 'Normalización por masa', en: 'Mass normalisation' },
    definition: {
      es: 'Escalado de cada modo de forma que $\\{\\phi\\}\\T[M]\\{\\phi\\} = 1$. Es la convención por defecto en casi todos los solvers y la que hace que $\\{\\phi\\}\\T[K]\\{\\phi\\} = \\omega^2$.',
      en: 'Scaling each mode so that $\\{\\phi\\}\\T[M]\\{\\phi\\} = 1$. It is the default convention in nearly every solver, and the one that makes $\\{\\phi\\}\\T[K]\\{\\phi\\} = \\omega^2$.',
    },
    see: ['mode-shape', 'effective-mass'],
  },
  {
    id: 'participation-factor',
    moduleId: 'dynamics',
    term: { es: 'Factor de participación', en: 'Participation factor' },
    definition: {
      es: 'Mide cuánto se excita un modo cuando la base se mueve en una dirección dada. Un modo con factor nulo en $X$ es invisible para una excitación en $X$.',
      en: 'Measures how strongly a mode is excited when the base moves in a given direction. A mode with zero factor in $X$ is invisible to an $X$ excitation.',
    },
    see: ['effective-mass', 'mode-shape'],
  },
  {
    id: 'effective-mass',
    moduleId: 'dynamics',
    term: { es: 'Masa efectiva (participativa)', en: 'Effective (participating) mass' },
    definition: {
      es: 'Fracción de la masa total que un modo moviliza en cada dirección. La suma sobre todos los modos da la masa total; se extraen modos hasta acumular 80–90 %.',
      en: 'The fraction of total mass a mode mobilises in each direction. Summed over all modes it recovers the total mass; you extract modes until 80–90 % is accumulated.',
    },
    see: ['participation-factor', 'response-spectrum'],
  },
  {
    id: 'resonance',
    moduleId: 'dynamics',
    term: { es: 'Resonancia', en: 'Resonance' },
    definition: {
      es: 'Coincidencia entre la frecuencia de una excitación y una frecuencia natural. La respuesta se amplifica por un factor $Q \\approx 1/(2\\zeta)$, limitado únicamente por el amortiguamiento.',
      en: 'Coincidence between an excitation frequency and a natural frequency. The response is amplified by a factor $Q \\approx 1/(2\\zeta)$, limited only by damping.',
    },
    see: ['natural-frequency', 'harmonic-analysis', 'damping-ratio'],
  },
  {
    id: 'harmonic-analysis',
    moduleId: 'dynamics',
    term: { es: 'Análisis armónico', en: 'Harmonic analysis' },
    definition: {
      es: 'Análisis en régimen permanente ante una carga senoidal de frecuencia variable. Devuelve amplitud y fase de la respuesta frente a la frecuencia: la función de transferencia.',
      en: 'A steady-state analysis under a sinusoidal load of varying frequency. It returns response amplitude and phase versus frequency: the transfer function.',
    },
    see: ['resonance', 'damping-ratio'],
  },
  {
    id: 'response-spectrum',
    moduleId: 'dynamics',
    term: { es: 'Espectro de respuesta', en: 'Response spectrum' },
    definition: {
      es: 'Curva que da la respuesta máxima de un oscilador de un grado de libertad frente a su frecuencia, para una excitación dada (típicamente sísmica). Permite estimar picos sin integrar en el tiempo.',
      en: 'A curve giving the peak response of a single-degree-of-freedom oscillator versus its frequency, for a given excitation (typically seismic). It estimates peaks without time integration.',
    },
    see: ['effective-mass', 'power-spectral-density'],
  },
  {
    id: 'power-spectral-density',
    moduleId: 'dynamics',
    term: { es: 'Densidad espectral de potencia (PSD)', en: 'Power spectral density (PSD)' },
    definition: {
      es: 'Descripción estadística de una excitación aleatoria: energía por unidad de frecuencia, en $\\mathrm{g^2/Hz}$ o $\\mathrm{(m/s^2)^2/Hz}$. La respuesta se interpreta en términos de $1\\sigma$, $2\\sigma$ y $3\\sigma$.',
      en: 'The statistical description of a random excitation: energy per unit frequency, in $\\mathrm{g^2/Hz}$ or $\\mathrm{(m/s^2)^2/Hz}$. The response is interpreted in terms of $1\\sigma$, $2\\sigma$ and $3\\sigma$.',
    },
    see: ['response-spectrum', 'resonance'],
  },
  {
    id: 'explicit-integration',
    moduleId: 'dynamics',
    term: { es: 'Integración explícita', en: 'Explicit integration' },
    definition: {
      es: 'Avance temporal que calcula el estado siguiente directamente del actual, sin resolver ningún sistema de ecuaciones. Es **condicionalmente estable**: el paso de tiempo está limitado por la condición de Courant.',
      en: 'Time marching that computes the next state directly from the current one, with no system of equations to solve. It is **conditionally stable**: the time step is limited by the Courant condition.',
    },
    see: ['courant-condition', 'implicit-integration'],
  },
  {
    id: 'implicit-integration',
    moduleId: 'dynamics',
    term: { es: 'Integración implícita', en: 'Implicit integration' },
    definition: {
      es: 'Avance temporal que exige resolver (e iterar) el equilibrio en cada instante. Es incondicionalmente estable con Newmark promedio: el paso lo fija la **precisión**, no la estabilidad.',
      en: 'Time marching that requires solving (and iterating) equilibrium at each instant. With average-acceleration Newmark it is unconditionally stable: the step is set by **accuracy**, not stability.',
    },
    see: ['explicit-integration'],
  },
  {
    id: 'courant-condition',
    moduleId: 'dynamics',
    term: { es: 'Condición de Courant (CFL)', en: 'Courant condition (CFL)' },
    definition: {
      es: '$\\Delta t \\le L_{\\min}/c$: el paso de tiempo explícito no puede superar el tiempo que tarda una onda elástica en cruzar el elemento más pequeño de la malla.',
      en: '$\\Delta t \\le L_{\\min}/c$: the explicit time step cannot exceed the time an elastic wave takes to cross the smallest element in the mesh.',
    },
    see: ['explicit-integration'],
  },
  {
    id: 'rayleigh-damping',
    moduleId: 'dynamics',
    term: { es: 'Amortiguamiento de Rayleigh', en: 'Rayleigh damping' },
    definition: {
      es: 'Modelo proporcional $[C] = \\alpha[M] + \\beta[K]$. El término $\\alpha$ amortigua las frecuencias bajas, el $\\beta$ las altas; se ajustan para igualar un $\\zeta$ objetivo en dos frecuencias.',
      en: 'The proportional model $[C] = \\alpha[M] + \\beta[K]$. The $\\alpha$ term damps low frequencies, the $\\beta$ term high ones; they are fitted to match a target $\\zeta$ at two frequencies.',
    },
    see: ['damping-ratio'],
  },
  {
    id: 'damping-ratio',
    moduleId: 'dynamics',
    term: { es: 'Razón de amortiguamiento', en: 'Damping ratio' },
    definition: {
      es: '$\\zeta = c/c_{cr}$, con $c_{cr} = 2\\sqrt{km}$. Valores típicos: 0.5–2 % en estructuras metálicas soldadas, 2–5 % con uniones atornilladas, 5–10 % en hormigón fisurado.',
      en: '$\\zeta = c/c_{cr}$, with $c_{cr} = 2\\sqrt{km}$. Typical values: 0.5–2 % in welded metal structures, 2–5 % with bolted joints, 5–10 % in cracked concrete.',
    },
    see: ['rayleigh-damping', 'resonance'],
  },
]
