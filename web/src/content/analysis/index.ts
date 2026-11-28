import type { AnalysisType } from '../types'

/**
 * The simulation analysis types, compared side by side at `/analysis-types`.
 * Each entry names the engineering question it answers, because choosing an
 * analysis is really choosing a question.
 */
export const analysisTypes: AnalysisType[] = [
  // =========================================================================
  {
    id: 'linear-static',
    category: 'structural',
    moduleId: 'statics',
    lessonId: 'linear-static-analysis',
    cost: 1,
    linearity: 'linear',
    name: { es: 'Estático lineal', en: 'Linear static' },
    question: {
      es: '¿Aguanta la pieza esta carga sin romperse ni deformarse demasiado?',
      en: 'Will the part survive this load without breaking or deflecting too much?',
    },
    governing: '[K]\\,\\{u\\} = \\{F\\}',
    governingName: {
      es: 'Equilibrio discreto',
      en: 'Discrete equilibrium',
    },
    inputs: [
      { es: 'Geometría mallada y espesores en elementos de lámina', en: 'Meshed geometry, plus thicknesses for shell elements' },
      { es: 'Módulo de Young y coeficiente de Poisson (nada más)', en: "Young's modulus and Poisson's ratio (nothing more)" },
      { es: 'Cargas: fuerzas, presiones, aceleración de gravedad, pares', en: 'Loads: forces, pressures, gravity, moments' },
      { es: 'Apoyos que eliminen los seis movimientos de sólido rígido', en: 'Supports removing all six rigid-body motions' },
    ],
    outputs: [
      { es: 'Campo de desplazamientos y deformada escalada', en: 'Displacement field and scaled deformed shape' },
      { es: 'Tensiones de von Mises, principales y componentes', en: 'Von Mises, principal and component stresses' },
      { es: 'Reacciones en los apoyos', en: 'Support reactions' },
      { es: 'Factor de seguridad frente al límite elástico', en: 'Factor of safety against yield' },
    ],
    assumptions: [
      { es: 'Material elástico lineal: la tensión es proporcional a la deformación y no hay plastificación', en: 'Linear elastic material: stress proportional to strain, no yielding anywhere' },
      { es: 'Pequeños desplazamientos: la rigidez se evalúa sobre la geometría sin deformar', en: 'Small displacements: stiffness is evaluated on the undeformed geometry' },
      { es: 'Las cargas se aplican tan despacio que no hay efectos de inercia ni de amortiguamiento', en: 'Loads applied slowly enough that inertia and damping play no role' },
      { es: 'Las condiciones de contacto no cambian durante la carga', en: 'Contact conditions do not change during loading' },
    ],
    whenToUse: [
      { es: 'Dimensionado inicial y comparación rápida de alternativas de diseño', en: 'Initial sizing and fast comparison of design alternatives' },
      { es: 'Cargas estáticas y tensiones claramente por debajo del límite elástico', en: 'Static loads with stresses clearly below yield' },
      { es: 'Como primer paso obligatorio antes de cualquier análisis más caro: si el lineal está mal, el no lineal también lo estará', en: 'As the mandatory first step before any costlier analysis: if the linear model is wrong, the nonlinear one will be too' },
    ],
    pitfalls: [
      { es: 'Las tensiones en una esquina viva no convergen: crecen indefinidamente al refinar la malla. Nunca acotes un diseño con el valor en una singularidad; redondea el radio o lee a una distancia definida.', en: 'Stress at a sharp re-entrant corner never converges — it grows without limit as you refine. Never size a design from a singularity value; model the fillet or read at a defined offset.' },
      { es: 'El von Mises es un escalar positivo y oculta el signo: una zona a compresión y otra a tracción se ven idénticas. Para fatiga, pandeo o materiales frágiles mira siempre las tensiones principales.', en: 'Von Mises is a positive scalar and hides sign: a compressive region and a tensile one look identical. For fatigue, buckling or brittle materials always look at principal stresses.' },
      { es: 'Un desplazamiento enorme y limpio suele significar que falta una restricción, no que la pieza sea flexible. Comprueba las reacciones: deben sumar exactamente la carga aplicada.', en: 'A huge, clean displacement usually means a missing restraint, not a flexible part. Check the reactions: they must sum exactly to the applied load.' },
      { es: 'Si el resultado supera el límite elástico, el análisis se ha invalidado a sí mismo: ha predicho tensiones que el material nunca podría soportar. Ese resultado no es "conservador", es incorrecto.', en: 'If the result exceeds yield, the analysis has invalidated itself: it predicted stresses the material could never carry. That result is not "conservative", it is wrong.' },
    ],
  },

  // =========================================================================
  {
    id: 'nonlinear-static',
    category: 'structural',
    moduleId: 'nonlinear',
    lessonId: 'sources-of-nonlinearity',
    cost: 3,
    linearity: 'nonlinear',
    name: { es: 'Estático no lineal', en: 'Nonlinear static' },
    question: {
      es: '¿Qué ocurre cuando el material plastifica, la pieza gira mucho o las superficies entran en contacto?',
      en: 'What happens once the material yields, the part rotates a lot, or surfaces come into contact?',
    },
    governing:
      '\\{R(u)\\} = \\{F^{\\text{ext}}\\} - \\{F^{\\text{int}}(u)\\} = \\{0\\}, \\qquad [K_T]\\,\\{\\Delta u\\} = \\{R\\}',
    governingName: {
      es: 'Residuo y matriz tangente (Newton-Raphson)',
      en: 'Residual and tangent matrix (Newton–Raphson)',
    },
    inputs: [
      { es: 'Curva tensión-deformación real del material (no sólo E y ν)', en: 'True stress–strain curve of the material (not just E and ν)' },
      { es: 'Ley de endurecimiento: isótropo, cinemático o combinado', en: 'Hardening law: isotropic, kinematic or combined' },
      { es: 'Historia de carga dividida en incrementos o pasos', en: 'Load history split into increments or steps' },
      { es: 'Tolerancias de convergencia y número máximo de iteraciones', en: 'Convergence tolerances and maximum iteration count' },
    ],
    outputs: [
      { es: 'Deformación plástica equivalente acumulada', en: 'Accumulated equivalent plastic strain' },
      { es: 'Tensiones y desplazamientos en cada incremento de carga', en: 'Stress and displacement at every load increment' },
      { es: 'Curva fuerza-desplazamiento de la estructura completa', en: 'Force–displacement curve of the whole structure' },
      { es: 'Tensiones residuales tras la descarga', en: 'Residual stresses after unloading' },
    ],
    assumptions: [
      { es: 'La respuesta depende del camino de carga: el orden en que se aplican las cargas importa y el principio de superposición deja de ser válido', en: 'The response is path dependent: the order in which loads are applied matters, and superposition no longer holds' },
      { es: 'El modelo constitutivo elegido (von Mises, Drucker-Prager, hiperelástico) representa adecuadamente el material', en: 'The chosen constitutive model (von Mises, Drucker–Prager, hyperelastic) adequately represents the material' },
      { es: 'Sigue sin haber efectos de inercia; la carga se aplica cuasi-estáticamente', en: 'Still no inertia effects; the load is applied quasi-statically' },
    ],
    whenToUse: [
      { es: 'Cuando un análisis lineal predice tensiones por encima del límite elástico', en: 'When a linear run predicts stresses above yield' },
      { es: 'Conformado, embutición, apriete de uniones atornilladas, juntas y sellos', en: 'Forming, deep drawing, bolt pretension, gaskets and seals' },
      { es: 'Desplazamientos comparables al espesor: membranas, muelles, elementos esbeltos', en: 'Displacements comparable to thickness: membranes, springs, slender members' },
      { es: 'Para conocer la carga última real y no sólo la de primera plastificación', en: 'To find the real ultimate load rather than just first yield' },
    ],
    pitfalls: [
      { es: 'Introducir la curva de ingeniería en lugar de la curva verdadera (σ_true = σ_ing(1+ε), ε_true = ln(1+ε)) sobrestima la capacidad a grandes deformaciones.', en: 'Entering the engineering curve instead of the true curve (σ_true = σ_eng(1+ε), ε_true = ln(1+ε)) overstates capacity at large strain.' },
      { es: 'Que el solver converja no significa que el resultado sea físico: comprueba siempre que la fuerza de reacción iguala la carga aplicada en cada paso convergido.', en: 'Convergence does not mean the answer is physical: always check that the reaction force equals the applied load at every converged step.' },
      { es: 'Cuando no converge, la causa suele ser el modelo (apoyos insuficientes, contacto inicialmente separado, material sin endurecimiento) y no el solver. Reducir el incremento sin diagnosticar sólo hace que el fallo tarde más en llegar.', en: 'When it will not converge, the cause is usually the model (under-restrained, contact with an initial gap, perfectly plastic material), not the solver. Shrinking the increment without diagnosing just makes the failure take longer.' },
      { es: 'Los elementos de primer orden con integración completa se bloquean volumétricamente en plasticidad incompresible: usa formulación mixta u/p o integración reducida con control de hourglass.', en: 'Fully integrated first-order elements lock volumetrically in incompressible plasticity: use a mixed u/p formulation or reduced integration with hourglass control.' },
    ],
  },

  // =========================================================================
  {
    id: 'modal',
    category: 'dynamics',
    moduleId: 'dynamics',
    lessonId: 'modal-analysis',
    cost: 2,
    linearity: 'linear',
    name: { es: 'Análisis modal', en: 'Modal analysis' },
    question: {
      es: '¿A qué frecuencias vibra la estructura por sí sola y con qué forma se mueve en cada una?',
      en: 'At which frequencies does the structure want to vibrate, and what shape does it take in each?',
    },
    governing: '\\left([K] - \\omega_i^{2}\\,[M]\\right)\\{\\phi_i\\} = \\{0\\}',
    governingName: {
      es: 'Problema de autovalores generalizado',
      en: 'Generalised eigenvalue problem',
    },
    inputs: [
      { es: 'Rigidez (E, ν) y masa (densidad) — nada de cargas', en: 'Stiffness (E, ν) and mass (density) — no loads at all' },
      { es: 'Apoyos, o ningún apoyo si se busca el caso libre-libre', en: 'Supports, or none at all for the free–free case' },
      { es: 'Número de modos o rango de frecuencias a extraer', en: 'Number of modes or frequency range to extract' },
      { es: 'Masas concentradas de componentes no modelados', en: 'Lumped masses for components not explicitly modelled' },
    ],
    outputs: [
      { es: 'Frecuencias naturales f_i en Hz', en: 'Natural frequencies f_i in Hz' },
      { es: 'Formas modales (patrones de deformación normalizados)', en: 'Mode shapes (normalised deformation patterns)' },
      { es: 'Masa modal efectiva y factores de participación por dirección', en: 'Effective modal mass and participation factors per direction' },
      { es: 'Base modal reutilizable por los análisis armónico, transitorio y aleatorio', en: 'A modal basis reused by harmonic, transient and random analyses' },
    ],
    assumptions: [
      { es: 'Sistema lineal y de propiedades constantes; sin contacto, sin plasticidad, sin huecos', en: 'Linear system with constant properties: no contact, no plasticity, no gaps' },
      { es: 'Sin amortiguamiento (modos reales) salvo que se pida explícitamente un modal complejo', en: 'Undamped (real modes) unless a complex modal solution is explicitly requested' },
      { es: 'Vibración alrededor de una configuración sin tensiones previas, salvo si se activa la rigidez por tensión', en: 'Vibration about an unstressed configuration, unless stress stiffening is switched on' },
    ],
    whenToUse: [
      { es: 'Para comprobar que ninguna frecuencia natural cae cerca de una excitación conocida (rpm de un motor, paso de pala, red eléctrica)', en: 'To check no natural frequency sits near a known excitation (motor rpm, blade pass, mains frequency)' },
      { es: 'Antes de cualquier análisis armónico, transitorio o aleatorio, para elegir el rango de frecuencias y el paso de tiempo', en: 'Before any harmonic, transient or random run, to choose the frequency range and time step' },
      { es: 'Como diagnóstico de modelo: un análisis libre-libre debe dar exactamente seis modos a frecuencia casi nula', en: 'As a model check: a free–free run must produce exactly six near-zero modes' },
    ],
    pitfalls: [
      { es: 'Las amplitudes de una forma modal están normalizadas y no tienen unidades físicas: nunca leas un valor de desplazamiento ni de tensión de un gráfico modal.', en: 'Mode shape magnitudes are normalised and have no physical units — never read a displacement or stress value off a modal plot.' },
      { es: 'Extraer veinte modos no garantiza nada: lo que importa es acumular al menos el 80-90 % de masa modal efectiva en cada dirección de excitación.', en: 'Extracting twenty modes guarantees nothing: what matters is accumulating at least 80–90 % of effective modal mass in every excited direction.' },
      { es: 'Modelar los apoyos como empotramientos perfectos sube artificialmente las frecuencias. Una base real tiene flexibilidad; si no la modelas, el margen frente a resonancia que calculas no existe.', en: 'Modelling supports as perfectly rigid pushes frequencies up artificially. A real foundation is flexible; without it, the resonance margin you compute does not exist.' },
      { es: 'Si aparecen frecuencias muy bajas pero no nulas (del orden de 10⁻³ Hz) con formas de cuerpo rígido, el modelo tiene una parte suelta o un apoyo casi inefectivo.', en: 'Very low but non-zero frequencies (order 10⁻³ Hz) with rigid-body shapes mean a part is floating free or a support is nearly ineffective.' },
      { es: 'La masa de recubrimientos, fluidos contenidos, cableado y tornillería no es despreciable: olvidarla desplaza todas las frecuencias hacia arriba.', en: 'The mass of coatings, contained fluid, cabling and fasteners is not negligible: leaving it out shifts every frequency upward.' },
    ],
  },

  // =========================================================================
  {
    id: 'harmonic-response',
    category: 'dynamics',
    moduleId: 'dynamics',
    lessonId: 'harmonic-response',
    cost: 3,
    linearity: 'linear',
    name: { es: 'Respuesta armónica', en: 'Harmonic response' },
    question: {
      es: '¿Cuánto se mueve y cuánto sufre la estructura bajo una excitación sinusoidal a cada frecuencia?',
      en: 'How much does the structure move and suffer under a sinusoidal excitation at each frequency?',
    },
    governing:
      '\\left(-\\omega^{2}[M] + i\\,\\omega\\,[C] + [K]\\right)\\{u(\\omega)\\} = \\{F(\\omega)\\}',
    governingName: {
      es: 'Equilibrio dinámico en el dominio de la frecuencia',
      en: 'Dynamic equilibrium in the frequency domain',
    },
    inputs: [
      { es: 'Amplitud y fase de la carga, y rango de frecuencias de barrido', en: 'Load amplitude and phase, and the frequency sweep range' },
      { es: 'Amortiguamiento: relación modal ζ, Rayleigh (α, β) o estructural', en: 'Damping: modal ratio ζ, Rayleigh (α, β) or structural' },
      { es: 'Base modal previa, si se resuelve por superposición modal', en: 'A previously computed modal basis, if solving by modal superposition' },
      { es: 'Número de puntos de frecuencia, con agrupamiento alrededor de las resonancias', en: 'Number of frequency points, clustered around the resonances' },
    ],
    outputs: [
      { es: 'Curvas de amplitud y fase frente a frecuencia en los puntos de interés', en: 'Amplitude and phase versus frequency at the points of interest' },
      { es: 'Tensiones alternas a la frecuencia crítica, listas para un cálculo de fatiga', en: 'Alternating stresses at the critical frequency, ready for a fatigue calculation' },
      { es: 'Factor de amplificación dinámica respecto al caso estático', en: 'Dynamic amplification factor relative to the static case' },
      { es: 'Fuerzas transmitidas a los apoyos y a los elementos antivibratorios', en: 'Forces transmitted to supports and isolators' },
    ],
    assumptions: [
      { es: 'Régimen permanente: el transitorio de arranque ya se ha extinguido', en: 'Steady state: the start-up transient has already died out' },
      { es: 'Toda la excitación es sinusoidal a una sola frecuencia por caso', en: 'All excitation is sinusoidal at a single frequency per case' },
      { es: 'Sistema lineal, de modo que la respuesta escala proporcionalmente con la carga', en: 'Linear system, so response scales proportionally with load' },
    ],
    whenToUse: [
      { es: 'Maquinaria rotativa: desequilibrio de rotores, bombas, ventiladores, compresores', en: 'Rotating machinery: rotor imbalance, pumps, fans, compressors' },
      { es: 'Ensayos de vibración por barrido senoidal exigidos por norma', en: 'Sine-sweep vibration qualification tests required by standard' },
      { es: 'Diseño y verificación de aisladores y amortiguadores', en: 'Designing and checking isolators and dampers' },
      { es: 'Para cuantificar cuánto amplifica realmente una resonancia que el modal sólo ha señalado', en: 'To quantify how much a resonance that modal only flagged actually amplifies' },
    ],
    pitfalls: [
      { es: 'El pico de resonancia vale aproximadamente 1/(2ζ): con ζ = 0,01 amplificas cincuenta veces y con ζ = 0,02 sólo veinticinco. El amortiguamiento es el parámetro que domina el resultado y casi siempre es el peor conocido — obténlo de un ensayo, no de un valor por defecto.', en: 'The resonant peak is roughly 1/(2ζ): ζ = 0.01 amplifies fifty times, ζ = 0.02 only twenty-five. Damping dominates the answer and is almost always the least known input — get it from test, not from a default.' },
      { es: 'Un barrido con pocos puntos de frecuencia puede saltarse el pico por completo y devolver una respuesta tranquilizadora y falsa. Agrupa puntos alrededor de cada frecuencia natural.', en: 'A coarse frequency sweep can step straight over the peak and return a reassuring, false answer. Cluster points around every natural frequency.' },
      { es: 'Si resuelves por superposición modal, los modos por encima del rango de barrido también contribuyen estáticamente: activa la corrección por modos residuales o incluye modos hasta 1,5-2 veces la frecuencia máxima.', en: 'With modal superposition, modes above the sweep range still contribute statically: enable residual-mode correction, or extract modes up to 1.5–2 times the maximum frequency.' },
      { es: 'La fase importa: dos cargas de la misma amplitud desfasadas 180° pueden cancelarse o duplicarse. Introducir sólo amplitudes es una fuente silenciosa de error.', en: 'Phase matters: two equal-amplitude loads 180° apart can cancel or double. Entering amplitudes only is a silent source of error.' },
    ],
  },

  // =========================================================================
  {
    id: 'transient-dynamics-implicit',
    category: 'dynamics',
    moduleId: 'dynamics',
    lessonId: 'transient-dynamics',
    cost: 4,
    linearity: 'both',
    name: { es: 'Dinámica transitoria (implícita)', en: 'Transient dynamics (implicit)' },
    question: {
      es: '¿Cómo evoluciona la respuesta instante a instante ante una carga que varía en el tiempo?',
      en: 'How does the response evolve instant by instant under a load that varies in time?',
    },
    governing:
      '[M]\\{\\ddot{u}\\} + [C]\\{\\dot{u}\\} + [K]\\{u\\} = \\{F(t)\\}',
    governingName: {
      es: 'Ecuación del movimiento, integrada paso a paso (Newmark, HHT-α)',
      en: 'Equation of motion, integrated step by step (Newmark, HHT-α)',
    },
    inputs: [
      { es: 'Historia temporal de la carga F(t) o del desplazamiento impuesto', en: 'Time history of the load F(t) or of the prescribed displacement' },
      { es: 'Condiciones iniciales de desplazamiento y velocidad', en: 'Initial displacement and velocity conditions' },
      { es: 'Paso de tiempo y parámetros del integrador (γ, β, α)', en: 'Time step and integrator parameters (γ, β, α)' },
      { es: 'Amortiguamiento, normalmente de Rayleigh ajustado en dos frecuencias', en: 'Damping, typically Rayleigh fitted at two frequencies' },
    ],
    outputs: [
      { es: 'Historias de desplazamiento, velocidad, aceleración y tensión', en: 'Displacement, velocity, acceleration and stress histories' },
      { es: 'Valores máximos y el instante en que se producen', en: 'Peak values and the instant at which they occur' },
      { es: 'Energía disipada y balance energético del sistema', en: 'Dissipated energy and the system energy balance' },
      { es: 'Señales listas para conteo rainflow en un cálculo de fatiga', en: 'Signals ready for rainflow counting in a fatigue calculation' },
    ],
    assumptions: [
      { es: 'El esquema implícito es incondicionalmente estable (Newmark con γ=1/2, β=1/4), pero estable no es sinónimo de preciso', en: 'The implicit scheme is unconditionally stable (Newmark with γ=1/2, β=1/4) — but stable is not the same as accurate' },
      { es: 'El paso de tiempo resuelve la frecuencia más alta que realmente interesa, no todas las del modelo', en: 'The time step resolves the highest frequency of genuine interest, not every frequency in the model' },
      { es: 'Se factoriza y resuelve un sistema de ecuaciones completo en cada paso', en: 'A full system of equations is factorised and solved at every step' },
    ],
    whenToUse: [
      { es: 'Cargas de impacto suave, arranques, paradas y maniobras', en: 'Soft impacts, start-ups, shutdowns and manoeuvres' },
      { es: 'Sismo por historia temporal de aceleración en la base', en: 'Earthquake analysis from a base acceleration time history' },
      { es: 'Cargas no periódicas o con varias frecuencias simultáneas que el armónico no puede representar', en: 'Non-periodic loads, or several simultaneous frequencies that harmonic cannot represent' },
      { es: 'Eventos de duración media (décimas de segundo a segundos) con no linealidad moderada', en: 'Medium-duration events (tenths of a second to seconds) with moderate nonlinearity' },
    ],
    pitfalls: [
      { es: 'Un paso de tiempo grande no hace explotar la solución, la amortigua: el esquema implícito disipa numéricamente los modos altos y el pico que buscabas simplemente desaparece. Usa al menos 20 pasos por periodo de la frecuencia más alta de interés.', en: 'A large time step does not blow the solution up, it damps it: the implicit scheme numerically dissipates high modes and the peak you were looking for simply vanishes. Use at least 20 steps per period of the highest frequency of interest.' },
      { es: 'El amortiguamiento de Rayleigh sólo es exacto en las dos frecuencias con las que lo ajustaste; por debajo y por encima puede ser absurdamente alto o bajo. Comprueba la curva ζ(f) antes de aceptarlo.', en: 'Rayleigh damping is exact only at the two frequencies you fitted it to; outside them it can be absurdly high or low. Plot the ζ(f) curve before accepting it.' },
      { es: 'Aplicar la carga de golpe en el primer paso excita todos los modos del modelo y genera una respuesta que no existe. Usa una rampa, aunque sea corta.', en: 'Applying the load instantly at the first step excites every mode in the model and produces a response that does not exist. Ramp it, even briefly.' },
      { es: 'Guardar resultados en todos los pasos genera ficheros de decenas de gigabytes. Define puntos de salida selectivos antes de lanzar, no después.', en: 'Writing results every step produces files of tens of gigabytes. Define selective output points before you launch, not after.' },
    ],
  },

  // =========================================================================
  {
    id: 'explicit-dynamics',
    category: 'dynamics',
    moduleId: 'dynamics',
    lessonId: 'explicit-vs-implicit',
    cost: 5,
    linearity: 'nonlinear',
    name: { es: 'Dinámica explícita', en: 'Explicit dynamics' },
    question: {
      es: '¿Qué le pasa a la pieza en los milisegundos de un impacto, una caída o una explosión?',
      en: 'What happens to the part during the milliseconds of an impact, a drop or a blast?',
    },
    governing:
      '\\{\\ddot{u}\\}_{n} = [M]^{-1}\\left(\\{F^{\\text{ext}}_{n}\\} - \\{F^{\\text{int}}_{n}\\}\\right), \\qquad \\Delta t \\le \\frac{L_{e}}{c},\\quad c = \\sqrt{E/\\rho}',
    governingName: {
      es: 'Diferencias centrales y condición de estabilidad de Courant',
      en: 'Central differences and the Courant stability condition',
    },
    inputs: [
      { es: 'Velocidad inicial o altura de caída, y el cuerpo contra el que se impacta', en: 'Initial velocity or drop height, and the body being struck' },
      { es: 'Modelo de material dependiente de la velocidad de deformación (Johnson-Cook, Cowper-Symonds)', en: 'Strain-rate dependent material model (Johnson–Cook, Cowper–Symonds)' },
      { es: 'Criterio de fallo y borrado de elementos, si procede', en: 'Failure criterion and element deletion, if applicable' },
      { es: 'Definición de contacto global, normalmente de tipo general automático', en: 'Global contact definition, usually automatic general contact' },
    ],
    outputs: [
      { es: 'Secuencia completa de deformación, colapso y rebote', en: 'The full sequence of deformation, collapse and rebound' },
      { es: 'Fuerzas de contacto y aceleraciones máximas transmitidas', en: 'Contact forces and peak transmitted accelerations' },
      { es: 'Energía absorbida por deformación plástica', en: 'Energy absorbed by plastic deformation' },
      { es: 'Rotura, desgarro y fragmentación con borrado de elementos', en: 'Fracture, tearing and fragmentation via element deletion' },
    ],
    assumptions: [
      { es: 'Matriz de masas diagonal (lumped): no hay que resolver ningún sistema de ecuaciones, sólo dividir', en: 'Lumped (diagonal) mass matrix: no equation system is solved, only a division' },
      { es: 'El paso de tiempo lo fija el elemento más pequeño del modelo, no el analista: típicamente 10⁻⁷-10⁻⁶ s', en: 'The time step is set by the smallest element in the model, not by the analyst: typically 10⁻⁷–10⁻⁶ s' },
      { es: 'Las fuerzas de inercia dominan la respuesta; el evento es demasiado rápido para considerarlo cuasi-estático', en: 'Inertia forces dominate; the event is far too fast to treat as quasi-static' },
    ],
    whenToUse: [
      { es: 'Choque de vehículos, ensayos de caída de producto, impacto de ave, balística', en: 'Vehicle crash, product drop tests, bird strike, ballistics' },
      { es: 'Conformado rápido: estampado, embutición, laminación', en: 'Fast forming: stamping, deep drawing, rolling' },
      { es: 'Problemas con contacto muy complejo o cambiante donde el implícito no converge', en: 'Problems with very complex or changing contact where implicit will not converge' },
      { es: 'Propagación de ondas de tensión en el material', en: 'Stress wave propagation through the material' },
    ],
    pitfalls: [
      { es: 'Un solo elemento diminuto puede multiplicar por mil el tiempo de cálculo del modelo entero, porque el paso de tiempo lo marca el más pequeño. Revisa la lista de elementos críticos antes de lanzar, no después de tres días.', en: 'One tiny element can multiply the run time of the whole model by a thousand, because the smallest element sets the step. Check the critical-element list before launching, not three days later.' },
      { es: 'El escalado de masa (mass scaling) salva el tiempo de cálculo pero añade inercia ficticia. Vigila que la energía cinética añadida se mantenga por debajo del 5 % de la energía interna total.', en: 'Mass scaling rescues the run time but adds fictitious inertia. Keep the added kinetic energy below about 5 % of total internal energy.' },
      { es: 'La energía hourglass por encima del 10 % de la interna invalida el resultado: los elementos de integración reducida se están deformando en modos sin rigidez. Refina o cambia el control de hourglass.', en: 'Hourglass energy above 10 % of internal energy invalidates the result: reduced-integration elements are deforming in zero-stiffness modes. Refine, or change the hourglass control.' },
      { es: 'No uses el explícito para cargas lentas: simular un apriete de treinta segundos a paso de 10⁻⁷ s es inviable. Para eso está el implícito.', en: 'Do not use explicit for slow loads: simulating a thirty-second bolt-up at a 10⁻⁷ s step is hopeless. That is what implicit is for.' },
      { es: 'Sin datos de velocidad de deformación el modelo subestima el límite elástico dinámico: muchos aceros ganan más del 30 % de resistencia a 10³ s⁻¹.', en: 'Without strain-rate data the model underpredicts dynamic yield: many steels gain over 30 % strength at 10³ s⁻¹.' },
    ],
  },

  // =========================================================================
  {
    id: 'random-vibration',
    category: 'dynamics',
    moduleId: 'dynamics',
    lessonId: 'response-spectrum-random',
    cost: 3,
    linearity: 'linear',
    name: { es: 'Vibración aleatoria (PSD)', en: 'Random vibration (PSD)' },
    question: {
      es: '¿Cuánto sufre el equipo durante horas de vibración que sólo conozco en términos estadísticos?',
      en: 'How much damage does the equipment take over hours of vibration I only know statistically?',
    },
    governing:
      '[S_{uu}(\\omega)] = [H(\\omega)]^{*}\\,[S_{FF}(\\omega)]\\,[H(\\omega)]^{T}, \\qquad \\sigma_{\\mathrm{RMS}} = \\sqrt{\\int_{0}^{\\infty} S(\\omega)\\,d\\omega}',
    governingName: {
      es: 'Transformación de densidad espectral de potencia',
      en: 'Power spectral density transformation',
    },
    inputs: [
      { es: 'PSD de entrada en g²/Hz, normalmente impuesta en la base', en: 'Input PSD in g²/Hz, usually prescribed at the base' },
      { es: 'Base modal que cubra todo el rango de la PSD', en: 'A modal basis spanning the full PSD range' },
      { es: 'Amortiguamiento modal por banda de frecuencia', en: 'Modal damping per frequency band' },
      { es: 'Duración de exposición, para el cálculo de daño acumulado', en: 'Exposure duration, for the accumulated damage calculation' },
    ],
    outputs: [
      { es: 'Tensión y desplazamiento RMS (nivel 1σ)', en: 'RMS stress and displacement (the 1σ level)' },
      { es: 'Respuesta a 1σ, 2σ y 3σ con sus probabilidades de excedencia', en: 'Response at 1σ, 2σ and 3σ with their exceedance probabilities' },
      { es: 'PSD de respuesta y aceleración RMS transmitida a los componentes', en: 'Response PSD and RMS acceleration transmitted to components' },
      { es: 'Daño por fatiga aleatoria mediante el método de los tres intervalos de Steinberg', en: 'Random fatigue damage via Steinberg three-band method' },
    ],
    assumptions: [
      { es: 'Proceso estacionario, ergódico y de distribución gaussiana', en: 'Stationary, ergodic, Gaussian process' },
      { es: 'Sistema lineal: la respuesta a una PSD se obtiene por la función de transferencia', en: 'Linear system: the response to a PSD follows from the transfer function' },
      { es: 'Los resultados son valores estadísticos, no una historia temporal concreta', en: 'The results are statistical values, not one particular time history' },
    ],
    whenToUse: [
      { es: 'Cualificación de equipo embarcado en lanzadores, aviones, vehículos o ferrocarril', en: 'Qualification of equipment carried on launchers, aircraft, vehicles or rail' },
      { es: 'Electrónica y componentes sometidos a vibración de transporte', en: 'Electronics and components subject to transport vibration' },
      { es: 'Cuando la especificación de ensayo viene dada como PSD y no como seno', en: 'When the test specification is given as a PSD rather than as a sine sweep' },
      { es: 'Carga de oleaje, ráfagas de viento y rugosidad de calzada', en: 'Wave loading, wind gusts and road roughness' },
    ],
    pitfalls: [
      { es: 'Los resultados RMS son valores 1σ: la tensión se supera el 32 % del tiempo. Para dimensionar hay que usar 3σ (que se supera el 0,27 % del tiempo), y 3σ no es el máximo absoluto.', en: 'RMS results are 1σ values: the stress is exceeded 32 % of the time. Sizing requires 3σ (exceeded 0.27 % of the time) — and 3σ is still not an absolute maximum.' },
      { es: 'Las tensiones RMS son siempre positivas y han perdido el signo y la fase; no puedes combinarlas sumándolas entre direcciones. Usa la regla SRSS o la combinación que marque la norma.', en: 'RMS stresses are always positive and have lost sign and phase; you cannot add them across directions. Use SRSS or whatever combination rule the standard dictates.' },
      { es: 'Si la base modal no llega hasta la frecuencia máxima de la PSD, estás descartando energía real de la excitación. Extrae modos hasta al menos 1,5 veces esa frecuencia.', en: 'If the modal basis stops below the top of the PSD range, you are discarding real excitation energy. Extract modes to at least 1.5 times that frequency.' },
      { es: 'Una PSD de entrada mal convertida (g²/Hz frente a (m/s²)²/Hz) escala el resultado por un factor 96: comprueba siempre las unidades del espectro antes de creerte nada.', en: 'A mis-converted input PSD (g²/Hz versus (m/s²)²/Hz) scales the answer by a factor of 96: always check spectrum units before believing anything.' },
    ],
  },

  // =========================================================================
  {
    id: 'linear-buckling',
    category: 'structural',
    moduleId: 'buckling',
    lessonId: 'linear-buckling',
    cost: 2,
    linearity: 'linear',
    name: { es: 'Pandeo lineal (autovalores)', en: 'Linear buckling (eigenvalue)' },
    question: {
      es: '¿Con qué multiplicador de la carga actual se volvería inestable la estructura, y en qué forma colapsaría?',
      en: 'By what multiple of the current load would the structure go unstable, and in what shape would it collapse?',
    },
    governing: '\\left([K] + \\lambda_{i}\\,[K_{\\sigma}]\\right)\\{\\psi_{i}\\} = \\{0\\}',
    governingName: {
      es: 'Problema de autovalores de rigidez geométrica',
      en: 'Geometric stiffness eigenvalue problem',
    },
    inputs: [
      { es: 'Un caso estático lineal previo, que genera la matriz de rigidez geométrica', en: 'A preceding linear static case, which produces the geometric stiffness matrix' },
      { es: 'Carga de referencia (basta la unidad: el resultado es un multiplicador)', en: 'A reference load (unity is enough: the result is a multiplier)' },
      { es: 'Número de modos de pandeo a extraer', en: 'Number of buckling modes to extract' },
    ],
    outputs: [
      { es: 'Factores de carga crítica λ_i (multiplicadores de la carga aplicada)', en: 'Critical load factors λ_i (multipliers of the applied load)' },
      { es: 'Formas de pandeo, útiles para localizar la zona débil', en: 'Buckling mode shapes, useful for locating the weak region' },
      { es: 'Patrón de imperfección inicial para alimentar un pandeo no lineal', en: 'An initial imperfection pattern to seed a nonlinear buckling run' },
    ],
    assumptions: [
      { es: 'Geometría perfecta, sin imperfecciones de fabricación ni excentricidades', en: 'Perfect geometry: no manufacturing imperfection, no eccentricity' },
      { es: 'Material elástico lineal hasta la inestabilidad: no hay plastificación previa', en: 'Linear elastic material up to instability: no prior yielding' },
      { es: 'Bifurcación clásica de Euler, con comportamiento previo al pandeo puramente lineal', en: 'Classical Euler bifurcation, with purely linear pre-buckling behaviour' },
    ],
    whenToUse: [
      { es: 'Cribado rápido: ¿es el pandeo siquiera un problema aquí?', en: 'Fast screening: is buckling even a concern here?' },
      { es: 'Columnas, montantes y celosías esbeltas de sección compacta', en: 'Slender columns, struts and trusses with compact sections' },
      { es: 'Para obtener la forma de la imperfección que se impondrá en el análisis no lineal', en: 'To obtain the imperfection shape to impose in the nonlinear analysis' },
      { es: 'Cuando λ sale por encima de 10-15 y el comportamiento es claramente elástico, puedes darlo por bueno', en: 'When λ comes out above 10–15 and behaviour is clearly elastic, you can accept it' },
    ],
    pitfalls: [
      { es: 'El pandeo lineal da siempre un límite superior, y en láminas delgadas lo sobrestima entre un 20 y un 80 %. Un cilindro a compresión real pandea muy por debajo del valor de Euler: aplica factores de reducción (NASA SP-8007) o pasa a un análisis no lineal.', en: 'Linear buckling always gives an upper bound, and for thin shells it overstates by 20–80 %. A real cylinder in compression buckles far below the Euler value: apply knockdown factors (NASA SP-8007) or move to nonlinear.' },
      { es: 'Si el material plastifica antes de alcanzar λ·F, el resultado no significa nada: comprueba siempre que λ·σ_max siga por debajo del límite elástico.', en: 'If the material yields before λ·F is reached, the result means nothing: always check that λ·σ_max stays below yield.' },
      { es: 'Las amplitudes de la forma de pandeo están normalizadas, igual que en el modal: no son desplazamientos reales.', en: 'Buckling mode amplitudes are normalised exactly as in modal analysis: they are not real displacements.' },
      { es: 'Un λ negativo no es un error: significa que la estructura pandearía si se invirtiera el sentido de la carga. Interprétalo, no lo descartes.', en: 'A negative λ is not an error: it means the structure would buckle if the load were reversed. Interpret it rather than discarding it.' },
      { es: 'Extraer sólo el primer modo es arriesgado cuando hay varios λ muy próximos: esa proximidad indica alta sensibilidad a imperfecciones.', en: 'Extracting only the first mode is risky when several λ values cluster together: that clustering signals high imperfection sensitivity.' },
    ],
  },

  // =========================================================================
  {
    id: 'nonlinear-buckling',
    category: 'structural',
    moduleId: 'buckling',
    lessonId: 'nonlinear-buckling',
    cost: 4,
    linearity: 'nonlinear',
    name: { es: 'Pandeo no lineal (colapso)', en: 'Nonlinear buckling (collapse)' },
    question: {
      es: '¿Cuál es la carga de colapso real de esta estructura, con sus imperfecciones y su plastificación?',
      en: 'What is the real collapse load of this structure, with its imperfections and its yielding?',
    },
    governing:
      '\\{F^{\\text{int}}(u)\\} = \\lambda\\,\\{F_{\\text{ref}}\\}, \\qquad \\det\\left[K_{T}(u)\\right] = 0',
    governingName: {
      es: 'Trayectoria de equilibrio y punto límite (arc-length)',
      en: 'Equilibrium path and limit point (arc-length)',
    },
    inputs: [
      { es: 'Imperfección inicial impuesta, típicamente el primer modo de pandeo escalado a L/1000 o al defecto de fabricación', en: 'An imposed initial imperfection, typically the first buckling mode scaled to L/1000 or to the manufacturing tolerance' },
      { es: 'Curva de material con plastificación', en: 'Material curve including yielding' },
      { es: 'Método de continuación de arc-length (Riks, Crisfield) con su longitud de arco', en: 'An arc-length continuation method (Riks, Crisfield) and its arc length' },
      { es: 'Tensiones residuales de soldadura o conformado, si son relevantes', en: 'Welding or forming residual stresses, where relevant' },
    ],
    outputs: [
      { es: 'Curva carga-desplazamiento completa, incluida la rama de post-pandeo', en: 'The complete load–displacement curve, including the post-buckling branch' },
      { es: 'Carga límite real de colapso', en: 'The real limit load at collapse' },
      { es: 'Patrón de deformación y de rótulas plásticas tras el colapso', en: 'Post-collapse deformation pattern and plastic hinge locations' },
      { es: 'Sensibilidad del resultado al tamaño de la imperfección', en: 'Sensitivity of the result to imperfection size' },
    ],
    assumptions: [
      { es: 'La imperfección impuesta representa razonablemente el defecto real de fabricación', en: 'The imposed imperfection reasonably represents the real manufacturing defect' },
      { es: 'El método de arc-length puede recorrer puntos límite y ramas con descarga (snap-through y snap-back)', en: 'The arc-length method can traverse limit points and unloading branches (snap-through and snap-back)' },
      { es: 'La respuesta depende del camino: el resultado es una trayectoria, no un único número', en: 'The response is path dependent: the result is a trajectory, not a single number' },
    ],
    whenToUse: [
      { es: 'Láminas delgadas, depósitos, tuberías, fuselajes y paneles rigidizados', en: 'Thin shells, tanks, pipes, fuselages and stiffened panels' },
      { es: 'Siempre que el pandeo lineal dé λ por debajo de aproximadamente 4', en: 'Whenever linear buckling returns λ below roughly 4' },
      { es: 'Cuando se espera interacción entre plastificación y pandeo (pandeo inelástico)', en: 'When yielding and buckling are expected to interact (inelastic buckling)' },
      { es: 'Para certificar capacidad última con reserva post-pandeo aprovechable', en: 'To certify ultimate capacity where post-buckling reserve is exploitable' },
    ],
    pitfalls: [
      { es: 'Con geometría perfecta el solver nunca pandea: sube la carga indefinidamente porque matemáticamente no hay nada que active la bifurcación. Si tu curva no se dobla, probablemente olvidaste la imperfección.', en: 'With perfect geometry the solver never buckles: load rises indefinitely because mathematically nothing triggers the bifurcation. If your curve never turns over, you probably forgot the imperfection.' },
      { es: 'El resultado depende fuertemente de la amplitud de la imperfección. Hay que hacer un estudio de sensibilidad con al menos tres amplitudes y reportar la envolvente, no un único valor.', en: 'The answer depends strongly on imperfection amplitude. Run a sensitivity study with at least three amplitudes and report the envelope, not one number.' },
      { es: 'Un control de carga puro no puede pasar del punto límite: el solver diverge justo donde empieza lo interesante. Usa arc-length o control por desplazamiento.', en: 'Pure load control cannot pass the limit point: the solver diverges exactly where things get interesting. Use arc-length or displacement control.' },
      { es: 'Una malla de lámina demasiado gruesa no puede representar las ondas cortas del modo de pandeo. Necesitas varios elementos por semionda de la forma crítica.', en: 'A coarse shell mesh cannot represent the short waves of the buckling mode. You need several elements per half-wave of the critical shape.' },
    ],
  },

  // =========================================================================
  {
    id: 'steady-state-thermal',
    category: 'thermal',
    moduleId: 'thermal',
    lessonId: 'steady-state-thermal',
    cost: 1,
    linearity: 'both',
    name: { es: 'Térmico estacionario', en: 'Steady-state thermal' },
    question: {
      es: '¿Qué temperatura alcanza cada punto una vez que el sistema se estabiliza?',
      en: 'What temperature does each point reach once the system settles down?',
    },
    governing:
      '\\nabla\\cdot\\left(k\\,\\nabla T\\right) + \\dot{q} = 0 \\qquad \\Longrightarrow \\qquad [K_{t}]\\,\\{T\\} = \\{Q\\}',
    governingName: {
      es: 'Ecuación de conducción de Fourier en régimen permanente',
      en: 'Steady Fourier conduction equation',
    },
    inputs: [
      { es: 'Conductividad térmica k de cada material', en: 'Thermal conductivity k of each material' },
      { es: 'Generación interna de calor (efecto Joule, reacción, disipación)', en: 'Internal heat generation (Joule effect, reaction, dissipation)' },
      { es: 'Condiciones de contorno: temperatura impuesta, flujo, convección (h, T∞) o radiación (ε)', en: 'Boundary conditions: prescribed temperature, flux, convection (h, T∞) or radiation (ε)' },
      { es: 'Conductancia térmica de contacto entre piezas unidas', en: 'Thermal contact conductance between joined parts' },
    ],
    outputs: [
      { es: 'Campo de temperaturas de equilibrio', en: 'Equilibrium temperature field' },
      { es: 'Flujos de calor y gradientes térmicos', en: 'Heat fluxes and thermal gradients' },
      { es: 'Balance energético: calor entrante igual a calor saliente', en: 'Energy balance: heat in equals heat out' },
      { es: 'Campo de temperaturas listo para un análisis termo-estructural', en: 'Temperature field ready for a thermal–structural analysis' },
    ],
    assumptions: [
      { es: 'Todas las derivadas temporales son nulas: la masa térmica y el calor específico no intervienen', en: 'All time derivatives vanish: thermal mass and specific heat play no part' },
      { es: 'Las propiedades son constantes, salvo que se active la dependencia con la temperatura (que lo vuelve no lineal)', en: 'Properties are constant, unless temperature dependence is enabled (which makes it nonlinear)' },
      { es: 'La radiación y la convección natural introducen no linealidad porque dependen de T⁴ y de T', en: 'Radiation and natural convection introduce nonlinearity, depending on T⁴ and on T' },
    ],
    whenToUse: [
      { es: 'Disipadores, electrónica de potencia y refrigeración en funcionamiento continuo', en: 'Heat sinks, power electronics and cooling in continuous operation' },
      { es: 'Aislamiento de edificios, hornos y conducciones', en: 'Building insulation, furnaces and piping' },
      { es: 'Como paso previo barato para obtener el campo térmico de un análisis de tensiones', en: 'As a cheap first step to obtain the temperature field for a stress analysis' },
      { es: 'Cuando el transitorio de arranque no interesa, sólo el punto de operación', en: 'When the start-up transient is irrelevant and only the operating point matters' },
    ],
    pitfalls: [
      { es: 'El coeficiente de película h es la incertidumbre dominante y habitualmente se estima: en convección natural puede variar entre 2 y 25 W/m²K según la orientación. Haz un barrido de h antes de confiar en el resultado.', en: 'The film coefficient h is the dominant uncertainty and is usually a guess: in natural convection it ranges from 2 to 25 W/m²K depending on orientation. Sweep h before trusting the answer.' },
      { es: 'Sin ninguna condición de temperatura impuesta ni convección, el problema es singular: no existe un nivel de temperatura de referencia y el solver falla igual que una estructura sin apoyos.', en: 'With no prescribed temperature and no convection anywhere, the problem is singular: there is no reference temperature level, and the solver fails exactly like an unrestrained structure.' },
      { es: 'Las uniones atornilladas y las interfaces no conducen como material macizo: ignorar la resistencia térmica de contacto puede subestimar la temperatura del punto caliente en decenas de grados.', en: 'Bolted joints and interfaces do not conduct like solid material: ignoring thermal contact resistance can underpredict hot-spot temperature by tens of degrees.' },
      { es: 'La radiación debe calcularse en escala absoluta (kelvin). Introducir grados Celsius en una condición de radiación da resultados absurdos sin aviso.', en: 'Radiation must be computed on an absolute scale (kelvin). Entering degrees Celsius in a radiation condition gives nonsense without warning.' },
    ],
  },

  // =========================================================================
  {
    id: 'transient-thermal',
    category: 'thermal',
    moduleId: 'thermal',
    lessonId: 'transient-thermal',
    cost: 3,
    linearity: 'both',
    name: { es: 'Térmico transitorio', en: 'Transient thermal' },
    question: {
      es: '¿Cuánto tarda en calentarse o enfriarse, y qué temperatura alcanza en el pico del ciclo?',
      en: 'How long does it take to heat up or cool down, and what temperature does it hit at the peak of the cycle?',
    },
    governing:
      '\\rho\\,c_{p}\\,\\frac{\\partial T}{\\partial t} = \\nabla\\cdot\\left(k\\,\\nabla T\\right) + \\dot{q} \\qquad \\Longrightarrow \\qquad [C_{t}]\\,\\{\\dot{T}\\} + [K_{t}]\\,\\{T\\} = \\{Q(t)\\}',
    governingName: {
      es: 'Ecuación del calor dependiente del tiempo',
      en: 'Time-dependent heat equation',
    },
    inputs: [
      { es: 'Densidad y calor específico, además de la conductividad', en: 'Density and specific heat, in addition to conductivity' },
      { es: 'Campo de temperaturas inicial en todo el dominio', en: 'Initial temperature field over the whole domain' },
      { es: 'Historia temporal de la carga térmica o del ciclo de operación', en: 'Time history of the thermal load or operating cycle' },
      { es: 'Paso de tiempo y tiempo total de simulación', en: 'Time step and total simulated time' },
    ],
    outputs: [
      { es: 'Temperatura en función del tiempo en los puntos de control', en: 'Temperature versus time at the monitored points' },
      { es: 'Instante y valor del pico térmico', en: 'Instant and value of the thermal peak' },
      { es: 'Constante de tiempo y tiempo hasta alcanzar el régimen permanente', en: 'Time constant and time to reach steady state' },
      { es: 'Historia de gradientes, que es lo que realmente genera el choque térmico', en: 'Gradient history, which is what actually drives thermal shock' },
    ],
    assumptions: [
      { es: 'La capacidad térmica ρ·c_p del material está correctamente caracterizada', en: 'The thermal capacity ρ·c_p of the material is correctly characterised' },
      { es: 'Los cambios de fase (fusión, solidificación) requieren calor latente explícito o entalpía', en: 'Phase change (melting, solidification) requires explicit latent heat or an enthalpy formulation' },
      { es: 'El paso de tiempo resuelve la escala del fenómeno físico más rápido presente', en: 'The time step resolves the fastest physical phenomenon present' },
    ],
    whenToUse: [
      { es: 'Arranques, paradas y ciclos de operación de equipos térmicos', en: 'Start-ups, shutdowns and operating cycles of thermal equipment' },
      { es: 'Tratamientos térmicos, temple, soldadura y procesos de enfriamiento', en: 'Heat treatment, quenching, welding and cooling processes' },
      { es: 'Choque térmico, donde el gradiente máximo no coincide con la temperatura máxima', en: 'Thermal shock, where peak gradient does not coincide with peak temperature' },
      { es: 'Cargas intermitentes: si el pico dura menos que la constante de tiempo, el estacionario te engaña', en: 'Intermittent loads: if the spike is shorter than the time constant, steady state misleads you' },
    ],
    pitfalls: [
      { es: 'Un paso de tiempo demasiado grande produce oscilaciones espurias de temperatura. Como regla, Δt ≥ (ρ·c_p·Δx²)/(6k) en la zona de mayor gradiente evita el problema; refinar la malla sin reducir Δt lo empeora.', en: 'Too large a time step produces spurious temperature oscillations. As a rule, Δt ≥ (ρ·c_p·Δx²)/(6k) in the steepest-gradient region avoids it; refining the mesh without reducing Δt makes it worse.' },
      { es: 'Un campo inicial uniforme suele ser falso: si la pieza venía de un ciclo anterior, arrancar desde temperatura ambiente desplaza todo el transitorio.', en: 'A uniform initial field is usually false: if the part came from a previous cycle, starting from ambient shifts the entire transient.' },
      { es: 'La tensión térmica máxima aparece casi siempre durante el transitorio, no en el estado estacionario. Si sólo evalúas el régimen permanente, te pierdes el caso crítico.', en: 'Peak thermal stress almost always occurs during the transient, not at steady state. Evaluating only the settled condition misses the critical case.' },
      { es: 'Simular horas de operación con pasos de milisegundos es innecesario: usa paso de tiempo adaptativo, fino en los cambios bruscos y grueso en las mesetas.', en: 'Simulating hours of operation with millisecond steps is wasteful: use adaptive stepping, fine at the sharp changes and coarse on the plateaus.' },
    ],
  },

  // =========================================================================
  {
    id: 'thermal-structural',
    category: 'multiphysics',
    moduleId: 'thermal',
    lessonId: 'thermal-structural-coupling',
    cost: 3,
    linearity: 'both',
    name: { es: 'Termo-estructural acoplado', en: 'Coupled thermal–structural' },
    question: {
      es: '¿Qué tensiones aparecen porque la pieza quiere dilatarse y algo se lo impide?',
      en: 'What stresses appear because the part wants to expand and something stops it?',
    },
    governing:
      '\\boldsymbol{\\sigma} = \\mathbf{D}\\left(\\boldsymbol{\\varepsilon} - \\boldsymbol{\\varepsilon}_{\\mathrm{th}}\\right), \\qquad \\boldsymbol{\\varepsilon}_{\\mathrm{th}} = \\alpha\\,(T - T_{\\mathrm{ref}})\\,\\mathbf{I}',
    governingName: {
      es: 'Ley constitutiva con deformación térmica',
      en: 'Constitutive law with thermal strain',
    },
    inputs: [
      { es: 'Campo de temperaturas de un análisis térmico previo', en: 'A temperature field from a preceding thermal analysis' },
      { es: 'Coeficiente de dilatación térmica α, idealmente dependiente de T', en: 'Coefficient of thermal expansion α, ideally temperature dependent' },
      { es: 'Temperatura de referencia a la que el material está libre de tensiones', en: 'Reference temperature at which the material is stress free' },
      { es: 'Apoyos mecánicos y restricciones de dilatación', en: 'Mechanical supports and expansion restraints' },
    ],
    outputs: [
      { es: 'Tensiones térmicas y su superposición con las mecánicas', en: 'Thermal stresses and their superposition with the mechanical ones' },
      { es: 'Desplazamientos y alabeos por dilatación diferencial', en: 'Displacement and warping from differential expansion' },
      { es: 'Cambio de la fuerza de apriete de uniones con la temperatura', en: 'Change in joint clamping force with temperature' },
      { es: 'Apertura o cierre de holguras y pérdida de contacto', en: 'Opening or closing of clearances and loss of contact' },
    ],
    assumptions: [
      { es: 'Acoplamiento débil (secuencial): el campo térmico no se ve afectado por la deformación. Es válido salvo en conformado o disipación por fricción', en: 'Weak (sequential) coupling: the thermal field is unaffected by deformation. Valid except in forming or frictional heating' },
      { es: 'Existe una temperatura de referencia real a la que la pieza no tiene tensiones', en: 'There is a genuine reference temperature at which the part carries no stress' },
      { es: 'La malla térmica y la mecánica se corresponden o se interpolan correctamente', en: 'The thermal and mechanical meshes correspond, or are interpolated correctly' },
    ],
    whenToUse: [
      { es: 'Soldadura, tratamientos térmicos y tensiones residuales de fabricación', en: 'Welding, heat treatment and manufacturing residual stress' },
      { es: 'Uniones de materiales distintos: metal-plástico, chip-sustrato, recubrimientos', en: 'Joints between dissimilar materials: metal–plastic, chip–substrate, coatings' },
      { es: 'Tuberías, intercambiadores y recipientes con gradientes importantes', en: 'Piping, heat exchangers and vessels with significant gradients' },
      { es: 'Cualquier conjunto rígidamente sujeto que opere lejos de la temperatura de montaje', en: 'Any rigidly fixed assembly operating far from its assembly temperature' },
    ],
    pitfalls: [
      { es: 'Una temperatura uniforme en una pieza libre no genera ninguna tensión, sólo dilatación. Si te salen tensiones térmicas con ΔT uniforme, el modelo está sobre-restringido: tienes un apoyo de más.', en: 'A uniform temperature on a free part generates no stress at all, only expansion. If uniform ΔT produces thermal stress, the model is over-restrained: you have one support too many.' },
      { es: 'La temperatura de referencia por defecto suele ser 0 °C o 22 °C y casi nunca es la correcta. Para una soldadura es la temperatura de solidificación; equivocarse aquí escala todo el resultado.', en: 'The default reference temperature is usually 0 °C or 22 °C and is almost never right. For a weld it is the solidification temperature; getting it wrong scales the entire result.' },
      { es: 'Tomar α a temperatura ambiente cuando la pieza opera a 400 °C puede equivocar la deformación en un 20-30 %: la dilatación de la mayoría de metales no es lineal en rangos amplios.', en: 'Using α at room temperature when the part runs at 400 °C can misstate strain by 20–30 %: expansion of most metals is not linear over wide ranges.' },
      { es: 'Las tensiones térmicas son autoequilibradas y se relajan si el material plastifica o fluye. Un análisis puramente elástico de una soldadura predice tensiones imposibles, muy por encima del límite elástico.', en: 'Thermal stresses are self-equilibrating and relax once the material yields or creeps. A purely elastic weld analysis predicts impossible stresses, far above yield.' },
    ],
  },

  // =========================================================================
  {
    id: 'fatigue-durability',
    category: 'durability',
    moduleId: 'fatigue',
    lessonId: 'fatigue-fundamentals',
    cost: 2,
    linearity: 'linear',
    name: { es: 'Fatiga y durabilidad', en: 'Fatigue and durability' },
    question: {
      es: '¿Cuántos ciclos de esta carga variable aguanta la pieza antes de agrietarse?',
      en: 'How many cycles of this varying load will the part take before it cracks?',
    },
    governing:
      "D = \\sum_{i=1}^{k} \\frac{n_{i}}{N_{i}} \\ge 1, \\qquad \\frac{\\Delta\\varepsilon}{2} = \\frac{\\sigma_{f}'}{E}(2N_{f})^{b} + \\varepsilon_{f}'(2N_{f})^{c}",
    governingName: {
      es: 'Daño acumulado de Palmgren-Miner y relación deformación-vida',
      en: 'Palmgren–Miner accumulated damage and the strain–life relation',
    },
    inputs: [
      { es: 'Resultados de tensión de uno o varios casos estáticos unitarios', en: 'Stress results from one or more unit static cases' },
      { es: 'Historia de carga o espectro de bloques de la vida esperada', en: 'Load history or block spectrum for the expected service life' },
      { es: 'Curva S-N o curva ε-N del material, con su dispersión estadística', en: 'S–N or ε–N curve for the material, with its statistical scatter' },
      { es: 'Factores de acabado superficial, tamaño, tratamiento y tensión media', en: 'Surface finish, size, treatment and mean-stress factors' },
    ],
    outputs: [
      { es: 'Vida en ciclos o en horas de operación', en: 'Life in cycles or in operating hours' },
      { es: 'Daño acumulado D y factor de seguridad frente a vida infinita', en: 'Accumulated damage D and a safety factor against infinite life' },
      { es: 'Mapa del punto crítico y del mecanismo que lo gobierna', en: 'A map of the critical location and of the mechanism driving it' },
      { es: 'Diagrama de Haigh con el punto de operación de cada ciclo', en: 'Haigh diagram with the operating point of each cycle' },
    ],
    assumptions: [
      { es: 'El daño se acumula linealmente y es independiente del orden de los bloques (que es justamente lo que falla en la realidad)', en: 'Damage accumulates linearly and is independent of block order — which is precisely what reality violates' },
      { es: 'La curva S-N del ensayo de probeta se transfiere al componente mediante factores de corrección', en: 'The specimen S–N curve transfers to the component through correction factors' },
      { es: 'Se analiza la iniciación de la grieta; la propagación es un análisis distinto (mecánica de la fractura)', en: 'This covers crack initiation; propagation is a separate analysis (fracture mechanics)' },
    ],
    whenToUse: [
      { es: 'Cualquier componente sometido a carga repetida: ejes, muelles, soportes, bastidores', en: 'Any component under repeated load: shafts, springs, brackets, frames' },
      { es: 'Cuando la tensión alterna supera aproximadamente la mitad del límite de fatiga', en: 'When alternating stress exceeds roughly half the fatigue limit' },
      { es: 'Después de un análisis armónico, transitorio o de vibración aleatoria', en: 'After a harmonic, transient or random vibration analysis' },
      { es: 'Para justificar intervalos de inspección y mantenimiento', en: 'To justify inspection and maintenance intervals' },
    ],
    pitfalls: [
      { es: 'La vida a fatiga depende de la tensión elevada a una potencia entre 3 y 10: un error del 10 % en la tensión se convierte en un factor 2-3 en la vida. La fatiga no admite mallas aproximadas.', en: 'Fatigue life depends on stress raised to a power between 3 and 10: a 10 % stress error becomes a factor of 2–3 in life. Fatigue does not tolerate approximate meshes.' },
      { es: 'Usar von Mises para fatiga borra el signo de la tensión media, y una media de compresión alarga la vida mientras que una de tracción la acorta drásticamente. Trabaja con tensiones principales con signo.', en: 'Using von Mises for fatigue erases the sign of mean stress, yet compressive mean extends life while tensile mean cuts it sharply. Work with signed principal stresses.' },
      { es: 'Evaluar sólo el ciclo de mayor amplitud ignora que miles de ciclos pequeños pueden aportar más daño acumulado. Haz siempre conteo rainflow del espectro completo.', en: 'Evaluating only the largest cycle ignores that thousands of small ones can contribute more accumulated damage. Always rainflow-count the full spectrum.' },
      { es: 'Las soldaduras no siguen la curva S-N del material base: se evalúan con curvas de clase de detalle (Eurocódigo 3, IIW) sobre tensión nominal o estructural, no con la tensión puntual del elemento finito.', en: 'Welds do not follow the base-material S–N curve: they are assessed with detail-class curves (Eurocode 3, IIW) on nominal or structural stress, not on the finite element peak.' },
      { es: 'Una curva S-N es una media estadística: el valor publicado corresponde al 50 % de probabilidad de supervivencia. Para diseño hay que usar la curva al 95 % o aplicar el factor de dispersión correspondiente.', en: 'An S–N curve is a statistical mean: the published value corresponds to 50 % survival probability. Design requires the 95 % curve, or the corresponding scatter factor.' },
    ],
  },

  // =========================================================================
  {
    id: 'cfd',
    category: 'fluid',
    moduleId: 'fluid',
    lessonId: 'navier-stokes',
    cost: 5,
    linearity: 'nonlinear',
    name: { es: 'Mecánica de fluidos computacional (CFD)', en: 'Computational fluid dynamics (CFD)' },
    question: {
      es: '¿Cómo circula el fluido, cuánta presión pierde y cuánto calor arrastra?',
      en: 'How does the fluid move, how much pressure does it lose, and how much heat does it carry away?',
    },
    governing:
      '\\rho\\left(\\frac{\\partial \\mathbf{v}}{\\partial t} + \\mathbf{v}\\cdot\\nabla\\mathbf{v}\\right) = -\\nabla p + \\nabla\\cdot\\boldsymbol{\\tau} + \\rho\\,\\mathbf{g}, \\qquad \\nabla\\cdot\\mathbf{v} = 0',
    governingName: {
      es: 'Ecuaciones de Navier-Stokes y continuidad',
      en: 'Navier–Stokes and continuity equations',
    },
    inputs: [
      { es: 'Dominio fluido (el volumen negativo del sólido), no la pieza', en: 'The fluid domain (the negative volume of the solid), not the part' },
      { es: 'Densidad y viscosidad, y propiedades térmicas si hay transferencia de calor', en: 'Density and viscosity, plus thermal properties if heat transfer is involved' },
      { es: 'Condiciones de entrada y salida: velocidad, caudal másico o presión', en: 'Inlet and outlet conditions: velocity, mass flow or pressure' },
      { es: 'Modelo de turbulencia (k-ε, k-ω SST, SA) y malla de capa límite con y⁺ adecuado', en: 'Turbulence model (k-ε, k-ω SST, SA) and a boundary-layer mesh with appropriate y⁺' },
    ],
    outputs: [
      { es: 'Campos de velocidad, presión y temperatura', en: 'Velocity, pressure and temperature fields' },
      { es: 'Pérdida de carga, caudales y coeficientes de arrastre y sustentación', en: 'Pressure drop, flow rates, and drag and lift coefficients' },
      { es: 'Coeficientes de película locales para alimentar un análisis térmico', en: 'Local film coefficients to feed a thermal analysis' },
      { es: 'Cargas de presión sobre las paredes para un análisis estructural', en: 'Wall pressure loads for a structural analysis' },
    ],
    assumptions: [
      { es: 'El modelo de turbulencia elegido promedia los remolinos en lugar de resolverlos (RANS): es un modelo, no física', en: 'The chosen turbulence model averages the eddies instead of resolving them (RANS): it is a model, not physics' },
      { es: 'Flujo incompresible si el número de Mach es inferior a 0,3; por encima hay que resolver la compresibilidad', en: 'Incompressible flow below Mach 0.3; above that compressibility must be solved' },
      { es: 'Las paredes son rígidas y lisas salvo que se especifique rugosidad o acoplamiento con la estructura', en: 'Walls are rigid and smooth unless roughness or structural coupling is specified' },
    ],
    whenToUse: [
      { es: 'Refrigeración de equipos, intercambiadores y ventilación', en: 'Equipment cooling, heat exchangers and ventilation' },
      { es: 'Aerodinámica externa y pérdida de carga en conducciones y válvulas', en: 'External aerodynamics and pressure drop in ducts and valves' },
      { es: 'Mezcla, reacción, flujo multifásico y superficie libre', en: 'Mixing, reaction, multiphase and free-surface flow' },
      { es: 'Para obtener el coeficiente h que el análisis térmico necesita y que de otro modo tendrías que estimar', en: 'To obtain the h coefficient the thermal analysis needs and that you would otherwise have to guess' },
    ],
    pitfalls: [
      { es: 'La malla de capa límite manda sobre todo lo demás: con funciones de pared necesitas y⁺ entre 30 y 300, y resolviendo hasta la pared y⁺ < 1. Un y⁺ en la zona intermedia (5-30) es tierra de nadie y arruina el cálculo de transferencia de calor y de arrastre.', en: 'The boundary layer mesh outranks everything else: with wall functions you need y⁺ between 30 and 300, and resolving to the wall needs y⁺ < 1. A y⁺ in the buffer zone (5–30) is no-man\'s land and wrecks heat transfer and drag.' },
      { es: 'Residuales bajos no significan convergencia. Monitoriza una magnitud física de interés (caudal, fuerza, temperatura media de salida) y exige que se estabilice; también exige balance de masa cerrado.', en: 'Low residuals do not mean convergence. Monitor a physical quantity of interest (flow rate, force, outlet temperature) and require it to flatten; also require a closed mass balance.' },
      { es: 'Colocar la salida demasiado cerca de la región de interés fuerza un perfil artificial y contamina el resultado aguas arriba. Deja al menos diez diámetros de desarrollo.', en: 'Placing the outlet too close to the region of interest forces an artificial profile and contaminates the result upstream. Allow at least ten diameters of development length.' },
      { es: 'Ningún modelo RANS acierta en flujos con separación masiva o recirculación fuerte. Si tu caso depende del punto de desprendimiento, el resultado de un k-ε estándar es decorativo.', en: 'No RANS model gets massively separated or strongly recirculating flow right. If your case hinges on the separation point, a standard k-ε result is decorative.' },
      { es: 'Un esquema de primer orden siempre converge y siempre miente: la difusión numérica difumina los gradientes. Converge primero en primer orden y termina en segundo.', en: 'A first-order scheme always converges and always lies: numerical diffusion smears the gradients. Converge in first order, then finish in second.' },
    ],
  },
]

const byId = new Map(analysisTypes.map((a) => [a.id, a]))

export function getAnalysisType(id: string | undefined): AnalysisType | undefined {
  return id ? byId.get(id) : undefined
}
