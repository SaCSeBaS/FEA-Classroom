import type { Exercise } from '../types'

export const fatigueExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-fatig-sn-life',
    moduleId: 'fatigue',
    lessonId: 'fatigue-fundamentals',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 25,
    title: {
      es: 'Eje a flexión rotativa: del catálogo del material a la vida',
      en: 'Shaft in rotating bending: from the material datasheet to life',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un eje de acero mecanizado de 30 mm de diámetro gira a 1500 rpm bajo una carga de flexión constante. El fabricante especifica $S_{ut} = 700$ MPa. Determina el límite de fatiga corregido de la pieza, construye su curva S-N de diseño, y calcula la vida para dos amplitudes de trabajo: 300 MPa y 200 MPa.',
          en: 'A machined 30 mm diameter steel shaft spins at 1500 rpm under a constant bending load. The supplier quotes $S_{ut} = 700$ MPa. Determine the part’s corrected endurance limit, build its design S-N curve, and compute life for two working amplitudes: 300 MPa and 200 MPa.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Un eje que gira bajo flexión constante ve un ciclo **completamente alternante**, $R = -1$: cada fibra pasa de máxima tracción a máxima compresión en cada vuelta. Es el caso para el que las curvas S-N estándar están medidas, así que no hará falta corrección por esfuerzo medio.',
          en: 'A shaft rotating under constant bending sees a **fully reversed** cycle, $R = -1$: every fibre goes from peak tension to peak compression once per revolution. This is the case standard S-N curves are measured for, so no mean-stress correction is needed.',
        },
      },
    ],
    given: [
      { sym: 'S_{ut}', value: '700\\,\\text{MPa}', desc: { es: 'Resistencia última a tracción', en: 'Ultimate tensile strength' } },
      { sym: 'd', value: '30\\,\\text{mm}', desc: { es: 'Diámetro del eje', en: 'Shaft diameter' } },
      { sym: '-', value: '\\text{mecanizado}', desc: { es: 'Acabado superficial', en: 'Surface finish' } },
      { sym: 'f', value: '0.90', desc: { es: 'Fracción de $S_{ut}$ a $10^3$ ciclos', en: 'Fraction of $S_{ut}$ at $10^3$ cycles' } },
      { sym: 'k_e', value: '0.868', desc: { es: 'Fiabilidad del 95 %', en: '95 % reliability' } },
      { sym: 'n_{\\mathrm{rpm}}', value: '1500\\,\\text{rpm}', desc: { es: 'Velocidad de giro', en: 'Rotational speed' } },
    ],
    find: {
      es: 'Los factores de Marin, el límite de fatiga $S_e$, los coeficientes $a$ y $b$ de la curva de vida finita, y la vida en ciclos y en horas para $\\sigma_a = 300$ MPa y $\\sigma_a = 200$ MPa.',
      en: 'The Marin factors, the endurance limit $S_e$, the finite-life curve coefficients $a$ and $b$, and life in cycles and hours for $\\sigma_a = 300$ MPa and $\\sigma_a = 200$ MPa.',
    },
    steps: [
      {
        title: { es: 'Límite de fatiga de probeta', en: 'Specimen endurance limit' },
        text: {
          es: 'Punto de partida: la mitad de la resistencia a tracción, porque $700 < 1400$ MPa. Este valor corresponde a una probeta pulida de 7.6 mm ensayada a flexión rotativa, no a tu eje.',
          en: 'The starting point: half the tensile strength, since $700 < 1400$ MPa. This value belongs to a polished 7.6 mm specimen in rotating bending, not to your shaft.',
        },
        tex: 'S_e^{\\prime} = 0.5\\,S_{ut} = 0.5(700) = 350\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Factor de acabado superficial', en: 'Surface finish factor' },
        text: {
          es: 'Superficie mecanizada: $a = 4.51$, $b = -0.265$ con $S_{ut}$ en MPa. Un 20 % de penalización solo por las marcas de herramienta — y eso que mecanizado es un acabado bueno.',
          en: 'A machined surface: $a = 4.51$, $b = -0.265$ with $S_{ut}$ in MPa. A 20 % penalty for tool marks alone — and machined is a good finish.',
        },
        tex: 'k_a = 4.51\\,(700)^{-0.265} = 0.795',
      },
      {
        title: { es: 'Factor de tamaño', en: 'Size factor' },
        text: {
          es: 'A 30 mm, el eje tiene cuatro veces el diámetro de la probeta. Más volumen significa más probabilidad de contener el defecto que inicie la grieta; de ahí la penalización.',
          en: 'At 30 mm the shaft is four times the specimen diameter. More volume means a higher chance of containing the defect that starts the crack; hence the penalty.',
        },
        tex: 'k_b = 1.24\\,d^{-0.107} = 1.24\\,(30)^{-0.107} = 0.862',
      },
      {
        title: { es: 'Los demás factores', en: 'The remaining factors' },
        text: {
          es: 'Carga de flexión, luego $k_c = 1$ (si fuera axial sería 0.85). Temperatura ambiente, $k_d = 1$. Fiabilidad del 95 %, $k_e = 0.868$ — es decir, aceptamos que 5 de cada 100 ejes fallen antes de lo previsto.',
          en: 'Bending load, so $k_c = 1$ (axial would be 0.85). Room temperature, $k_d = 1$. 95 % reliability, $k_e = 0.868$ — meaning we accept 5 shafts in 100 failing earlier than predicted.',
        },
        tex: 'k_c = 1.0, \\qquad k_d = 1.0, \\qquad k_e = 0.868',
      },
      {
        title: { es: 'Límite de fatiga de la pieza', en: 'The part’s endurance limit' },
        text: {
          es: 'El producto de los factores vale 0.595. Tu eje real aguanta indefinidamente **208 MPa**, mientras que la probeta de laboratorio aguantaba 350. Dicho de otro modo: el límite de fatiga de la pieza es el **30 % de $S_{ut}$**, no el 50 %.',
          en: 'The factors multiply to 0.595. Your real shaft survives **208 MPa** indefinitely, while the lab specimen survived 350. Put another way: the part’s endurance limit is **30 % of $S_{ut}$**, not 50 %.',
        },
        tex: 'S_e = (0.795)(0.862)(1)(1)(0.868)(350) = 208\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Construir la recta de vida finita', en: 'Build the finite-life line' },
        text: {
          es: 'Entre $10^3$ y $10^6$ ciclos la curva es una recta en log-log que pasa por $(10^3,\\ f S_{ut})$ y $(10^6,\\ S_e)$. Los dos coeficientes salen de imponer esos dos puntos.',
          en: 'Between $10^3$ and $10^6$ cycles the curve is a log-log straight line through $(10^3,\\ f S_{ut})$ and $(10^6,\\ S_e)$. The two coefficients come from imposing those points.',
        },
        tex: 'a = \\frac{(f S_{ut})^2}{S_e} = \\frac{630^2}{208} = 1906\\ \\mathrm{MPa}, \\qquad b = -\\frac{1}{3}\\log_{10}\\!\\frac{f S_{ut}}{S_e} = -\\frac{1}{3}\\log_{10}(3.03) = -0.160',
      },
      {
        title: { es: 'Vida a 300 MPa', en: 'Life at 300 MPa' },
        text: {
          es: 'Está por encima del límite de fatiga, así que la vida es finita. Despejamos $N$ de $\\sigma_a = a N^b$.',
          en: 'It is above the endurance limit, so life is finite. Solve $N$ from $\\sigma_a = a N^b$.',
        },
        tex: 'N = \\left(\\frac{\\sigma_a}{a}\\right)^{1/b} = \\left(\\frac{300}{1906}\\right)^{-6.24} = 1.03\\times10^{5}\\ \\text{ciclos}',
      },
      {
        title: { es: 'Traducir a tiempo real', en: 'Translate into real time' },
        text: {
          es: 'Aquí es donde el resultado se vuelve alarmante. A 1500 rpm, el eje acumula 90 000 ciclos por hora. Esos 103 000 ciclos son **68 minutos de funcionamiento**. Una pieza con factor de seguridad estático cómodo que dura poco más de una hora.',
          en: 'This is where the result turns alarming. At 1500 rpm the shaft accumulates 90,000 cycles per hour. Those 103,000 cycles are **68 minutes of operation**. A part with a comfortable static safety factor that lasts barely over an hour.',
        },
        tex: 't = \\frac{1.03\\times10^5}{1500 \\times 60} = 1.14\\ \\mathrm{h}',
      },
      {
        title: { es: 'Vida a 200 MPa', en: 'Life at 200 MPa' },
        text: {
          es: 'Ahora la amplitud cae **por debajo** del límite de fatiga de 208 MPa. La vida pasa de 68 minutos a infinita con una reducción del esfuerzo de apenas el 33 %. Ese escalón es la característica más brutal y más útil del diseño a fatiga.',
          en: 'Now the amplitude falls **below** the 208 MPa endurance limit. Life goes from 68 minutes to infinite with a stress reduction of just 33 %. That cliff is the most brutal and most useful feature of fatigue design.',
        },
        tex: '\\sigma_a = 200\\ \\mathrm{MPa} \\;<\\; S_e = 208\\ \\mathrm{MPa} \\quad\\Longrightarrow\\quad N = \\infty',
      },
      {
        title: { es: 'La lectura de ingeniería', en: 'The engineering reading' },
        text: {
          es: 'Con un margen de solo 4 % sobre el límite de fatiga, declarar «vida infinita» a 200 MPa es imprudente: la dispersión del material es mayor que ese margen. Un diseño defendible pondría la amplitud en torno a 150 MPa, un 28 % por debajo de $S_e$. Y conviene recordar que todo este cálculo supone que el eje **no tiene entalles**; un chavetero con $K_f = 1.6$ dividiría $S_e$ por 1.6 y lo dejaría en 130 MPa.',
          en: 'With only a 4 % margin above the endurance limit, declaring “infinite life” at 200 MPa is imprudent: material scatter is wider than that margin. A defensible design would set the amplitude near 150 MPa, 28 % below $S_e$. And remember that this whole calculation assumes the shaft has **no notches**; a keyway with $K_f = 1.6$ would divide $S_e$ by 1.6, leaving it at 130 MPa.',
        },
      },
    ],
    answer: {
      es: '$k_a = 0.795$, $k_b = 0.862$, $k_c = k_d = 1$, $k_e = 0.868$ → $S_e = 208$ MPa (el 30 % de $S_{ut}$). Curva de vida finita: $\\sigma_a = 1906\\,N^{-0.160}$ MPa. A 300 MPa, $N = 1.03\\times10^5$ ciclos = **1.1 horas** a 1500 rpm. A 200 MPa, vida infinita — pero con solo un 4 % de margen, demasiado ajustado para fiarse.',
      en: '$k_a = 0.795$, $k_b = 0.862$, $k_c = k_d = 1$, $k_e = 0.868$ → $S_e = 208$ MPa (30 % of $S_{ut}$). Finite-life curve: $\\sigma_a = 1906\\,N^{-0.160}$ MPa. At 300 MPa, $N = 1.03\\times10^5$ cycles = **1.1 hours** at 1500 rpm. At 200 MPa, infinite life — but with only 4 % margin, far too tight to rely on.',
    },
    answerTex: 'S_e = 208\\ \\mathrm{MPa}, \\qquad N(300\\ \\mathrm{MPa}) = 1.03\\times10^{5}\\ \\text{ciclos}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-fatig-notch-strain-life',
    moduleId: 'fatigue',
    lessonId: 'stress-life-strain-life',
    kind: 'solved',
    difficulty: 'advanced',
    minutes: 30,
    title: {
      es: 'Entalle plastificado: Neuber y Coffin–Manson',
      en: 'A yielded notch: Neuber and Coffin–Manson',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una pieza de acero SAE 1045 tiene un entalle con $K_t = 2.5$ y trabaja a una amplitud nominal completamente alternante de 180 MPa. Un análisis lineal de elementos finitos devuelve 450 MPa en el fondo del entalle, muy por encima del límite elástico. Estima la vida con el enfoque de deformación-vida y compárala con la que daría usar el esfuerzo elástico directamente.',
          en: 'An SAE 1045 steel part has a notch with $K_t = 2.5$ and works at a fully reversed nominal amplitude of 180 MPa. A linear finite element analysis returns 450 MPa at the notch root, well above yield. Estimate life with the strain-life approach and compare it with what using the elastic stress directly would give.',
        },
      },
      {
        kind: 'callout',
        tone: 'warning',
        text: {
          es: 'Los 450 MPa del MEF **no existen**. Ningún punto de la pieza está a 450 MPa, porque el material plastificó a 380 y redistribuyó. Lo que sí existe es una deformación mayor que la que predice la elasticidad. Neuber es la herramienta para averiguar cuánto.',
          en: 'The FEM’s 450 MPa **does not exist**. No point in the part is at 450 MPa, because the material yielded at 380 and redistributed. What does exist is a strain larger than elasticity predicts. Neuber is the tool for finding out how much larger.',
        },
      },
    ],
    given: [
      { sym: 'K_t,\\ S_a', value: '2.5,\\ 180\\,\\text{MPa}', desc: { es: 'Concentración y amplitud nominal', en: 'Concentration factor and nominal amplitude' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de elasticidad', en: 'Modulus of elasticity' } },
      { sym: '\\sigma_y^{\\prime}', value: '380\\,\\text{MPa}', desc: { es: 'Límite elástico cíclico', en: 'Cyclic yield strength' } },
      { sym: 'K^{\\prime},\\ n^{\\prime}', value: '1258\\,\\text{MPa},\\ 0.208', desc: { es: 'Constantes cíclicas de Ramberg–Osgood', en: 'Ramberg–Osgood cyclic constants' } },
      { sym: '\\sigma_f^{\\prime},\\ b', value: '948\\,\\text{MPa},\\ -0.092', desc: { es: 'Constantes elásticas de fatiga', en: 'Elastic fatigue constants' } },
      { sym: '\\varepsilon_f^{\\prime},\\ c', value: '0.26,\\ -0.445', desc: { es: 'Constantes plásticas de fatiga', en: 'Plastic fatigue constants' } },
    ],
    find: {
      es: 'El esfuerzo y la deformación reales en el fondo del entalle, la vida en ciclos, y el factor por el que se equivoca el enfoque puramente elástico.',
      en: 'The real stress and strain at the notch root, the life in cycles, and the factor by which the purely elastic approach is wrong.',
    },
    steps: [
      {
        title: { es: 'Comprobar que hace falta Neuber', en: 'Check that Neuber is needed' },
        text: {
          es: 'La primera decisión del análisis: ¿plastifica el entalle? Si $K_t S < \\sigma_y^{\\prime}$, todo es elástico y se usa esfuerzo-vida sin más. Aquí no es el caso.',
          en: 'The analysis’s first decision: does the notch yield? If $K_t S < \\sigma_y^{\\prime}$, everything is elastic and stress-life applies directly. Not here.',
        },
        tex: 'K_t S_a = 2.5(180) = 450\\ \\mathrm{MPa} \\;>\\; \\sigma_y^{\\prime} = 380\\ \\mathrm{MPa} \\quad\\Longrightarrow\\quad \\text{deformación-vida}',
      },
      {
        title: { es: 'La hipérbola de Neuber', en: 'The Neuber hyperbola' },
        text: {
          es: 'Calculamos la constante del miembro izquierdo con el resultado elástico. Es un número fijo: todos los pares $(\\sigma,\\varepsilon)$ admisibles están sobre esta hipérbola.',
          en: 'Compute the left-hand constant from the elastic result. It is a fixed number: every admissible $(\\sigma,\\varepsilon)$ pair lies on this hyperbola.',
        },
        tex: '\\sigma\\,\\varepsilon = \\frac{(K_t S_a)^2}{E} = \\frac{450^2}{200\\,000} = 1.0125\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'La curva cíclica del material', en: 'The material’s cyclic curve' },
        text: {
          es: 'Segunda ecuación: Ramberg–Osgood con las constantes cíclicas. El exponente $1/n^{\\prime} = 4.81$ hace que el término plástico sea muy sensible al esfuerzo.',
          en: 'Second equation: Ramberg–Osgood with the cyclic constants. The exponent $1/n^{\\prime} = 4.81$ makes the plastic term extremely stress-sensitive.',
        },
        tex: '\\varepsilon = \\frac{\\sigma}{200\\,000} + \\left(\\frac{\\sigma}{1258}\\right)^{4.81}',
      },
      {
        title: { es: 'Resolver el sistema', en: 'Solve the system' },
        text: {
          es: 'Sustituyendo la segunda en la primera queda una ecuación en $\\sigma$ que se resuelve iterando. Probando: $\\sigma=320$ da 0.955; $\\sigma=340$ da 1.208. La solución está entre medias.',
          en: 'Substituting the second into the first leaves one equation in $\\sigma$, solved by iteration. Trying: $\\sigma=320$ gives 0.955; $\\sigma=340$ gives 1.208. The solution lies between.',
        },
        tex: '\\sigma\\left[\\frac{\\sigma}{200\\,000} + \\left(\\frac{\\sigma}{1258}\\right)^{4.81}\\right] = 1.0125 \\quad\\Longrightarrow\\quad \\sigma_a = 325\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'La deformación real', en: 'The real strain' },
        text: {
          es: 'Con $\\sigma_a = 325$ MPa, la deformación sale de cualquiera de las dos ecuaciones. Comprobación de coherencia: $K_\\sigma K_\\varepsilon = (325/180)(0.00312/0.0009) = 1.81 \\times 3.47 = 6.26 \\approx K_t^2 = 6.25$ ✓.',
          en: 'With $\\sigma_a = 325$ MPa, the strain follows from either equation. Consistency check: $K_\\sigma K_\\varepsilon = (325/180)(0.00312/0.0009) = 1.81 \\times 3.47 = 6.26 \\approx K_t^2 = 6.25$ ✓.',
        },
        tex: '\\varepsilon_a = \\frac{1.0125}{325} = 3.12\\times10^{-3} \\qquad (\\text{elástico predecía } 450/200\\,000 = 2.25\\times10^{-3})',
      },
      {
        title: { es: 'Lo que acaba de pasar', en: 'What just happened' },
        text: {
          es: 'El entalle **cambió esfuerzo por deformación**: el esfuerzo cayó de 450 a 325 MPa (un 28 % menos) mientras la deformación subió de 0.225 % a 0.312 % (un 39 % más). Esto es exactamente lo que hace la plasticidad local, y es la razón de que los entalles sean menos dañinos de lo que el factor $K_t$ sugiere.',
          en: 'The notch **traded stress for strain**: stress fell from 450 to 325 MPa (28 % less) while strain rose from 0.225 % to 0.312 % (39 % more). This is exactly what local plasticity does, and why notches are less damaging than the $K_t$ factor suggests.',
        },
      },
      {
        title: { es: 'Entrar en Coffin–Manson', en: 'Enter Coffin–Manson' },
        text: {
          es: 'Ahora buscamos las inversiones $2N_f$ que dan esa amplitud de deformación. De nuevo hay que iterar, porque la suma de dos potencias no se despeja.',
          en: 'Now we look for the reversals $2N_f$ giving that strain amplitude. Again we iterate, because a sum of two powers cannot be inverted.',
        },
        tex: '3.12\\times10^{-3} = \\frac{948}{200\\,000}(2N_f)^{-0.092} + 0.26\\,(2N_f)^{-0.445}',
      },
      {
        title: { es: 'Iterar', en: 'Iterate' },
        text: {
          es: 'Con $2N_f = 10^5$ el miembro derecho da $3.19\\times10^{-3}$; con $1.2\\times10^5$ da $3.04\\times10^{-3}$. Interpolando llegamos a $2N_f \\approx 1.1\\times10^5$ inversiones, es decir unos **55 000 ciclos**. Observa el reparto: la parte elástica aporta $1.63\\times10^{-3}$ y la plástica $1.48\\times10^{-3}$ — estamos justo en la zona de transición, donde ambos mecanismos pesan igual.',
          en: 'At $2N_f = 10^5$ the right side gives $3.19\\times10^{-3}$; at $1.2\\times10^5$, $3.04\\times10^{-3}$. Interpolating gives $2N_f \\approx 1.1\\times10^5$ reversals, about **55,000 cycles**. Note the split: the elastic part contributes $1.63\\times10^{-3}$ and the plastic $1.48\\times10^{-3}$ — we are right in the transition zone, where both mechanisms weigh equally.',
        },
        tex: '2N_f \\approx 1.1\\times10^{5} \\quad\\Longrightarrow\\quad N_f \\approx 5.5\\times10^{4}\\ \\text{ciclos}',
      },
      {
        title: { es: 'Qué habría dado el atajo elástico', en: 'What the elastic shortcut would have given' },
        text: {
          es: 'Si hubieras metido los 450 MPa del MEF directamente en la relación de Basquin, sin pasar por Neuber:',
          en: 'Had you fed the FEM’s 450 MPa straight into the Basquin relation, without going through Neuber:',
        },
        tex: '450 = 948\\,(2N_f)^{-0.092} \\ \\Rightarrow\\ 2N_f = 3.3\\times10^{3} \\ \\Rightarrow\\ N_f \\approx 1.65\\times10^{3}\\ \\text{ciclos}',
      },
      {
        title: { es: 'La comparación', en: 'The comparison' },
        text: {
          es: '1 650 ciclos frente a 55 000: el atajo elástico es **33 veces conservador**. No es un error de seguridad, pero sí un error caro: te llevaría a rediseñar, engordar o cambiar de material una pieza que en realidad cumple. Y hay una asimetría importante que recordar: si el entalle fuera más agudo y el esfuerzo nominal mayor, la diferencia crecería todavía más.',
          en: '1,650 cycles against 55,000: the elastic shortcut is **33 times conservative**. Not a safety error, but an expensive one: it would push you to redesign, beef up or change the material of a part that actually passes. And there is an important asymmetry: with a sharper notch and a higher nominal stress, the gap would widen further.',
        },
      },
    ],
    answer: {
      es: 'Neuber da $\\sigma_a = 325$ MPa y $\\varepsilon_a = 3.12\\times10^{-3}$ (el MEF elástico decía 450 MPa y $2.25\\times10^{-3}$). Coffin–Manson da $2N_f \\approx 1.1\\times10^5$ inversiones, es decir **$N_f \\approx 5.5\\times10^4$ ciclos**. Usar el esfuerzo elástico sin corregir habría dado 1 650 ciclos: **33 veces conservador**.',
      en: 'Neuber gives $\\sigma_a = 325$ MPa and $\\varepsilon_a = 3.12\\times10^{-3}$ (the elastic FEM said 450 MPa and $2.25\\times10^{-3}$). Coffin–Manson gives $2N_f \\approx 1.1\\times10^5$ reversals, i.e. **$N_f \\approx 5.5\\times10^4$ cycles**. Using the uncorrected elastic stress would have given 1,650 cycles: **33 times conservative**.',
    },
    answerTex: '\\sigma_a = 325\\ \\mathrm{MPa}, \\quad \\varepsilon_a = 3.12\\times10^{-3}, \\quad N_f \\approx 5.5\\times10^{4}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-fatig-miner-damage',
    moduleId: 'fatigue',
    lessonId: 'cumulative-damage',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 22,
    title: {
      es: 'Espectro de tres bloques: daño, vida y cómo multiplicarla por cuatro',
      en: 'A three-block spectrum: damage, life, and how to quadruple it',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'El eje del primer ejercicio ($S_e = 208$ MPa, $\\sigma_a = 1906\\,N^{-0.160}$ MPa) no trabaja a amplitud constante. Una campaña de medición con galgas, procesada con conteo rainflow, da el siguiente espectro semanal de operación. Calcula la vida esperada y decide qué hacer con ella.',
          en: 'The shaft from the first exercise ($S_e = 208$ MPa, $\\sigma_a = 1906\\,N^{-0.160}$ MPa) does not work at constant amplitude. A strain-gauge campaign, processed with rainflow counting, gives the weekly operating spectrum below. Compute the expected life and decide what to do about it.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Bloque', en: 'Block' },
          { es: '$\\sigma_a$ [MPa]', en: '$\\sigma_a$ [MPa]' },
          { es: 'Ciclos por semana', en: 'Cycles per week' },
          { es: 'Origen', en: 'Source' },
        ],
        rows: [
          [
            { es: '1', en: '1' },
            { es: '320', en: '320' },
            { es: '200', en: '200' },
            { es: 'Arranques y paradas bruscas', en: 'Hard start-ups and stops' },
          ],
          [
            { es: '2', en: '2' },
            { es: '250', en: '250' },
            { es: '1 500', en: '1,500' },
            { es: 'Régimen de trabajo pesado', en: 'Heavy-duty operation' },
          ],
          [
            { es: '3', en: '3' },
            { es: '180', en: '180' },
            { es: '50 000', en: '50,000' },
            { es: 'Funcionamiento normal', en: 'Normal running' },
          ],
        ],
      },
    ],
    given: [
      { sym: 'a,\\ b', value: '1906\\,\\text{MPa},\\ -0.160', desc: { es: 'Coeficientes de la curva S-N de la pieza', en: 'Coefficients of the part’s S-N curve' } },
      { sym: 'S_e', value: '208\\,\\text{MPa}', desc: { es: 'Límite de fatiga corregido', en: 'Corrected endurance limit' } },
      { sym: 'D_{\\mathrm{adm}}', value: '0.5', desc: { es: 'Daño admisible de diseño', en: 'Allowable design damage' } },
    ],
    find: {
      es: 'El daño semanal de cada bloque, el daño total, la vida esperada con $D=1$ y con $D_{\\mathrm{adm}}=0.5$, y la reducción de esfuerzo necesaria para alcanzar diez años de servicio.',
      en: 'The weekly damage of each block, the total, the expected life at $D=1$ and at $D_{\\mathrm{allow}}=0.5$, and the stress reduction needed to reach ten years of service.',
    },
    steps: [
      {
        title: { es: 'Vida a rotura de cada bloque', en: 'Cycles to failure for each block' },
        text: {
          es: 'Se invierte la curva S-N para cada amplitud. El bloque 3 cae por debajo del límite de fatiga, así que su $N$ es infinito.',
          en: 'Invert the S-N curve for each amplitude. Block 3 falls below the endurance limit, so its $N$ is infinite.',
        },
        tex: 'N_1 = \\left(\\tfrac{320}{1906}\\right)^{-6.24} = 6.85\\times10^{4}, \\quad N_2 = \\left(\\tfrac{250}{1906}\\right)^{-6.24} = 3.19\\times10^{5}, \\quad N_3 = \\infty \\ (180 < 208)',
      },
      {
        title: { es: 'Daño semanal de cada bloque', en: 'Weekly damage of each block' },
        text: {
          es: 'Aquí está el resultado que importa de verdad: los **200** ciclos de arranque brusco hacen casi tanto daño como los **1 500** de trabajo pesado. Y los **50 000** ciclos de funcionamiento normal, el 97 % de todos los ciclos, no hacen ninguno.',
          en: 'Here is the result that really matters: the **200** hard start-up cycles do almost as much damage as the **1,500** heavy-duty ones. And the **50,000** normal running cycles, 97 % of all cycles, do none at all.',
        },
        tex: 'D_1 = \\frac{200}{6.85\\times10^4} = 2.92\\times10^{-3}, \\quad D_2 = \\frac{1500}{3.19\\times10^5} = 4.71\\times10^{-3}, \\quad D_3 = 0',
      },
      {
        title: { es: 'Daño total y vida', en: 'Total damage and life' },
        text: {
          es: 'Sumando por la regla de Miner y dividiendo entre uno sale la vida en semanas.',
          en: 'Summing by Miner’s rule and dividing into one gives the life in weeks.',
        },
        tex: 'D_{\\mathrm{sem}} = 7.62\\times10^{-3} \\quad\\Longrightarrow\\quad \\text{vida} = \\frac{1}{7.62\\times10^{-3}} = 131\\ \\text{semanas} = 2.5\\ \\text{años}',
      },
      {
        title: { es: 'Pero $D=1$ no es el criterio de diseño', en: 'But $D=1$ is not the design criterion' },
        text: {
          es: 'La regla de Miner predice el **fallo medio**, con una dispersión real de $D$ entre 0.6 y 2.0 por efectos de secuencia. Diseñando a $D_{\\mathrm{adm}} = 0.5$, la vida certificable es la mitad.',
          en: 'Miner’s rule predicts **mean failure**, with real $D$ scattering between 0.6 and 2.0 from sequence effects. Designing to $D_{\\mathrm{allow}} = 0.5$, the certifiable life is half.',
        },
        tex: '\\text{vida de diseño} = \\frac{0.5}{7.62\\times10^{-3}} = 66\\ \\text{semanas} = 1.3\\ \\text{años}',
      },
      {
        title: { es: 'Objetivo: diez años', en: 'Target: ten years' },
        text: {
          es: 'El cliente quiere 520 semanas con $D_{\\mathrm{adm}} = 0.5$. Eso exige un daño semanal de $9.6\\times10^{-4}$, es decir **dividir el daño actual por 7.9**.',
          en: 'The customer wants 520 weeks at $D_{\\mathrm{allow}} = 0.5$. That demands a weekly damage of $9.6\\times10^{-4}$, i.e. **cutting the current damage by 7.9**.',
        },
        tex: 'D_{\\mathrm{objetivo}} = \\frac{0.5}{520} = 9.62\\times10^{-4} \\qquad \\frac{7.62\\times10^{-3}}{9.62\\times10^{-4}} = 7.9',
      },
      {
        title: { es: 'Cuánto hay que bajar el esfuerzo', en: 'How much the stress must drop' },
        text: {
          es: 'Como $D \\propto \\sigma_a^{6.24}$ (el inverso del exponente de la curva), un factor 7.9 en daño corresponde a un factor $7.9^{-1/6.24} = 0.72$ en esfuerzo. **Una reducción del 28 % en el esfuerzo multiplica la vida por ocho.** Esa desproporción es la razón de que en fatiga casi siempre sea más rentable rediseñar la geometría que cambiar de material.',
          en: 'Since $D \\propto \\sigma_a^{6.24}$ (the inverse of the curve exponent), a factor of 7.9 in damage corresponds to a factor $7.9^{-1/6.24} = 0.72$ in stress. **A 28 % stress reduction multiplies life by eight.** That disproportion is why, in fatigue, redesigning the geometry almost always beats changing the material.',
        },
        tex: '\\frac{\\sigma_{\\mathrm{nuevo}}}{\\sigma_{\\mathrm{actual}}} = 7.9^{-1/6.24} = 0.72',
      },
      {
        title: { es: 'Qué hacer en la práctica', en: 'What to do in practice' },
        text: {
          es: 'Un 28 % de esfuerzo en un eje a flexión equivale a un **11 % más de diámetro** (porque $\\sigma \\propto 1/d^3$): de 30 a 33.5 mm. Alternativamente, mirar el bloque 1: si se pudiera suavizar el arranque y reducir esos 200 ciclos severos a 50, el daño bajaría a $5.4\\times10^{-3}$. No es suficiente por sí solo, pero es gratis.',
          en: 'A 28 % stress drop in a bending shaft means **11 % more diameter** (since $\\sigma \\propto 1/d^3$): from 30 to 33.5 mm. Alternatively, look at block 1: softening the start-up to cut those 200 severe cycles to 50 would bring damage to $5.4\\times10^{-3}$. Not enough on its own, but free.',
        },
      },
      {
        title: { es: 'La advertencia sobre el bloque 3', en: 'The warning about block 3' },
        text: {
          es: 'Hemos dado daño cero a los 50 000 ciclos de 180 MPa porque están bajo el límite de fatiga. Eso es cierto **solo mientras la pieza esté intacta**. En cuanto los bloques severos nuclean una microgrieta, el límite de fatiga efectivo baja y esos 50 000 ciclos empiezan a contar. La modificación de Haibach — prolongar la curva bajo la rodilla con pendiente $2m-1$ en lugar de horizontal — captura ese efecto y es obligatoria en normativa de uniones soldadas. Aplicada aquí, la vida calculada bajaría apreciablemente.',
          en: 'We assigned zero damage to the 50,000 cycles at 180 MPa because they sit below the endurance limit. That is true **only while the part is intact**. Once the severe blocks nucleate a microcrack, the effective endurance limit drops and those 50,000 cycles start to count. The Haibach modification — extending the curve below the knee with slope $2m-1$ instead of flat — captures this and is mandatory in welded-joint codes. Applied here, the computed life would fall appreciably.',
        },
      },
    ],
    answer: {
      es: '$N_1 = 6.85\\times10^4$, $N_2 = 3.19\\times10^5$, $N_3 = \\infty$. Daño semanal: $D_1 = 2.92\\times10^{-3}$, $D_2 = 4.71\\times10^{-3}$, $D_3 = 0$, total $7.62\\times10^{-3}$. Vida a $D=1$: **131 semanas (2.5 años)**; a $D_{\\text{adm}}=0.5$: 66 semanas. Para alcanzar 10 años hay que dividir el daño por 7.9, lo que exige bajar el esfuerzo un **28 %** — equivalente a pasar el diámetro de 30 a 33.5 mm.',
      en: '$N_1 = 6.85\\times10^4$, $N_2 = 3.19\\times10^5$, $N_3 = \\infty$. Weekly damage: $D_1 = 2.92\\times10^{-3}$, $D_2 = 4.71\\times10^{-3}$, $D_3 = 0$, total $7.62\\times10^{-3}$. Life at $D=1$: **131 weeks (2.5 years)**; at $D_{\\text{allow}}=0.5$: 66 weeks. Reaching 10 years means cutting damage by 7.9, requiring a **28 %** stress reduction — equivalent to taking the diameter from 30 to 33.5 mm.',
    },
    answerTex: 'D_{\\mathrm{sem}} = 7.62\\times10^{-3} \\ \\Rightarrow\\ 131\\ \\text{semanas} \\quad (66\\ \\text{con } D_{\\mathrm{adm}}=0.5)',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-fatig-goodman',
    moduleId: 'fatigue',
    lessonId: 'mean-stress-corrections',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Tres criterios, tres respuestas: ¿cuál firmas?',
      en: 'Three criteria, three answers: which one do you sign?',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'El mismo eje de los ejercicios anteriores ($S_e = 208$ MPa, $S_{ut} = 700$ MPa, $S_y = 580$ MPa) se instala ahora en una aplicación donde, además de la flexión alternante, soporta una carga axial permanente. El estado de esfuerzos en el punto crítico resulta ser $\\sigma_a = 90$ MPa con $\\sigma_m = 150$ MPa de tracción.',
          en: 'The same shaft from the previous exercises ($S_e = 208$ MPa, $S_{ut} = 700$ MPa, $S_y = 580$ MPa) is now installed in an application where, besides the reversed bending, it carries a permanent axial load. The stress state at the critical point turns out to be $\\sigma_a = 90$ MPa with $\\sigma_m = 150$ MPa of tension.',
        },
      },
      {
        kind: 'p',
        text: {
          es: 'Calcula el factor de seguridad a fatiga por los tres criterios clásicos y por la línea de fluencia de Langer, ordénalos, y decide qué número informarías.',
          en: 'Compute the fatigue safety factor by the three classical criteria and by the Langer yield line, rank them, and decide which number you would report.',
        },
      },
    ],
    given: [
      { sym: '\\sigma_a', value: '90\\,\\text{MPa}', desc: { es: 'Amplitud de esfuerzo', en: 'Stress amplitude' } },
      { sym: '\\sigma_m', value: '150\\,\\text{MPa}', desc: { es: 'Esfuerzo medio de tracción', en: 'Tensile mean stress' } },
      { sym: 'S_e', value: '208\\,\\text{MPa}', desc: { es: 'Límite de fatiga corregido', en: 'Corrected endurance limit' } },
      { sym: 'S_{ut}', value: '700\\,\\text{MPa}', desc: { es: 'Resistencia última', en: 'Ultimate strength' } },
      { sym: 'S_y', value: '580\\,\\text{MPa}', desc: { es: 'Límite elástico', en: 'Yield strength' } },
    ],
    find: {
      es: 'Los factores de seguridad por Goodman, Gerber y Soderberg, el factor frente a fluencia en el primer ciclo, y una recomendación razonada.',
      en: 'The safety factors by Goodman, Gerber and Soderberg, the first-cycle yield factor, and a reasoned recommendation.',
    },
    hints: [
      {
        es: 'Goodman y Soderberg son rectas y se despejan directamente: $1/n = \\sigma_a/S_e + \\sigma_m/S_{\\text{ref}}$, con $S_{\\text{ref}} = S_{ut}$ o $S_y$ respectivamente.',
        en: 'Goodman and Soderberg are straight lines and invert directly: $1/n = \\sigma_a/S_e + \\sigma_m/S_{\\text{ref}}$, with $S_{\\text{ref}} = S_{ut}$ or $S_y$ respectively.',
      },
      {
        es: 'Gerber es una parábola y hay que resolver una cuadrática en $n$. La forma cerrada es $n = \\dfrac{1}{2}\\left(\\dfrac{S_{ut}}{\\sigma_m}\\right)^2 \\dfrac{\\sigma_a}{S_e}\\left[-1+\\sqrt{1+\\left(\\dfrac{2\\sigma_m S_e}{S_{ut}\\sigma_a}\\right)^2}\\,\\right]$.',
        en: 'Gerber is a parabola and needs a quadratic in $n$. The closed form is $n = \\dfrac{1}{2}\\left(\\dfrac{S_{ut}}{\\sigma_m}\\right)^2 \\dfrac{\\sigma_a}{S_e}\\left[-1+\\sqrt{1+\\left(\\dfrac{2\\sigma_m S_e}{S_{ut}\\sigma_a}\\right)^2}\\,\\right]$.',
      },
      {
        es: 'La comprobación de Langer no es un criterio de fatiga sino de fluencia estática en el primer ciclo: $n_y = S_y/(\\sigma_a+\\sigma_m)$. Hazla siempre.',
        en: 'The Langer check is not a fatigue criterion but a first-cycle static yield one: $n_y = S_y/(\\sigma_a+\\sigma_m)$. Always run it.',
      },
      {
        es: 'Para ver el efecto de la media, compara los resultados con el factor que saldría si $\\sigma_m$ fuera cero: $n = S_e/\\sigma_a = 208/90 = 2.31$.',
        en: 'To see the mean effect, compare the results with the factor you would get if $\\sigma_m$ were zero: $n = S_e/\\sigma_a = 208/90 = 2.31$.',
      },
    ],
    answer: {
      es: '**Goodman:** $1/n = 90/208 + 150/700 = 0.4327 + 0.2143 = 0.6470 \\Rightarrow n = 1.55$. **Gerber:** $n = 1.92$. **Soderberg:** $1/n = 0.4327 + 150/580 = 0.6913 \\Rightarrow n = 1.45$. **Langer (fluencia):** $n_y = 580/240 = 2.42$. Orden de conservadurismo: Soderberg (1.45) < Goodman (1.55) < Gerber (1.92). **Qué informar:** el valor de **Goodman, $n = 1.55$**, por ser el estándar de la industria y estar respaldado por la normativa; Gerber ajusta mejor los datos medios pero deja poco margen para la dispersión real de fatiga, y Soderberg penaliza doblemente porque la fluencia ya se comprueba aparte. Observa además el peso del esfuerzo medio: sin él, el factor sería 2.31; esos 150 MPa de tracción constante se han comido un **33 % del margen** sin aportar un solo ciclo de carga.',
      en: '**Goodman:** $1/n = 90/208 + 150/700 = 0.4327 + 0.2143 = 0.6470 \\Rightarrow n = 1.55$. **Gerber:** $n = 1.92$. **Soderberg:** $1/n = 0.4327 + 150/580 = 0.6913 \\Rightarrow n = 1.45$. **Langer (yield):** $n_y = 580/240 = 2.42$. Conservatism ranking: Soderberg (1.45) < Goodman (1.55) < Gerber (1.92). **What to report:** the **Goodman value, $n = 1.55$**, as the industry standard backed by codes; Gerber fits mean data better but leaves little room for real fatigue scatter, and Soderberg double-penalises since yielding is already checked separately. Note too how much the mean stress costs: without it the factor would be 2.31; those 150 MPa of constant tension have eaten **33 % of the margin** without contributing a single load cycle.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-fatig-paris-crack',
    moduleId: 'fatigue',
    lessonId: 'fracture-mechanics',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 25,
    title: {
      es: 'Grieta detectada en inspección: ¿cuántos ciclos quedan?',
      en: 'A crack found at inspection: how many cycles are left?',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una inspección por partículas magnéticas detecta una grieta de borde de 2 mm en una chapa de acero de una estructura soldada. La chapa trabaja a tracción pulsante entre 0 y 150 MPa, un ciclo por cada operación de la máquina. Hay que decidir si se puede seguir operando hasta la próxima parada programada, dentro de 60 000 operaciones.',
          en: 'A magnetic particle inspection finds a 2 mm edge crack in a steel plate of a welded structure. The plate works in pulsating tension between 0 and 150 MPa, one cycle per machine operation. A decision is needed on whether operation can continue to the next scheduled shutdown, 60,000 operations away.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Aquí no sirve una curva S-N: la fase de iniciación ya ha ocurrido. Toda la vida que queda es propagación, y eso es territorio de la ley de Paris.',
          en: 'An S-N curve is no use here: the initiation phase has already happened. All the life that remains is propagation, and that is Paris’s law territory.',
        },
      },
    ],
    given: [
      { sym: 'a_i', value: '2\\,\\text{mm}', desc: { es: 'Longitud de grieta detectada', en: 'Detected crack length' } },
      { sym: '\\sigma_{\\max},\\ \\sigma_{\\min}', value: '150\\,\\text{MPa},\\ 0', desc: { es: 'Ciclo pulsante, $R=0$', en: 'Pulsating cycle, $R=0$' } },
      { sym: 'Y', value: '1.12', desc: { es: 'Factor geométrico de grieta de borde', en: 'Edge crack geometry factor' } },
      { sym: 'K_{IC}', value: '60\\,\\text{MPa}\\sqrt{\\text{m}}', desc: { es: 'Tenacidad a fractura', en: 'Fracture toughness' } },
      { sym: '\\Delta K_{th}', value: '6\\,\\text{MPa}\\sqrt{\\text{m}}', desc: { es: 'Umbral de propagación', en: 'Propagation threshold' } },
      { sym: 'C,\\ m', value: '6.9\\times10^{-12},\\ 3.0', desc: { es: 'Constantes de Paris (m/ciclo, MPa√m)', en: 'Paris constants (m/cycle, MPa√m)' } },
    ],
    find: {
      es: 'Si la grieta propaga, el tamaño crítico, la vida remanente en ciclos, si se llega a la parada programada, y qué pasaría si la grieta real fuera de 5 mm en lugar de 2.',
      en: 'Whether the crack propagates, the critical size, the remaining life in cycles, whether the scheduled shutdown is reached, and what would happen if the real crack were 5 mm instead of 2.',
    },
    hints: [
      {
        es: 'Empieza comprobando si la grieta siquiera crece: calcula $\\Delta K$ en el tamaño inicial y compáralo con $\\Delta K_{th}$. Con $R=0$, $\\Delta\\sigma = \\sigma_{\\max}$.',
        en: 'Start by checking whether the crack grows at all: compute $\\Delta K$ at the initial size and compare with $\\Delta K_{th}$. At $R=0$, $\\Delta\\sigma = \\sigma_{\\max}$.',
      },
      {
        es: 'El tamaño crítico sale de igualar $K_I = K_{IC}$ con el esfuerzo **máximo** del ciclo, no con el rango: $a_c = (1/\\pi)(K_{IC}/(Y\\sigma_{\\max}))^2$.',
        en: 'The critical size comes from setting $K_I = K_{IC}$ with the cycle’s **peak** stress, not the range: $a_c = (1/\\pi)(K_{IC}/(Y\\sigma_{\\max}))^2$.',
      },
      {
        es: 'Para $m = 3$ la integral de Paris tiene forma cerrada: $N_p = \\dfrac{2}{C(Y\\Delta\\sigma)^3\\pi^{3/2}}\\left[\\dfrac{1}{\\sqrt{a_i}}-\\dfrac{1}{\\sqrt{a_c}}\\right]$, con $a$ en metros.',
        en: 'For $m = 3$ the Paris integral is closed-form: $N_p = \\dfrac{2}{C(Y\\Delta\\sigma)^3\\pi^{3/2}}\\left[\\dfrac{1}{\\sqrt{a_i}}-\\dfrac{1}{\\sqrt{a_c}}\\right]$, with $a$ in metres.',
      },
      {
        es: 'Fíjate en la estructura del corchete: $1/\\sqrt{a_i}$ es mucho mayor que $1/\\sqrt{a_c}$. Eso te dice de antemano qué parámetro domina el resultado.',
        en: 'Look at the structure of the bracket: $1/\\sqrt{a_i}$ is far larger than $1/\\sqrt{a_c}$. That tells you in advance which parameter dominates the result.',
      },
      {
        es: 'Para el último apartado no hace falta rehacer todo: solo cambia $1/\\sqrt{a_i}$. Compara 22.36 (con 2 mm) frente a 14.14 (con 5 mm).',
        en: 'For the last part there is no need to redo everything: only $1/\\sqrt{a_i}$ changes. Compare 22.36 (at 2 mm) with 14.14 (at 5 mm).',
      },
    ],
    answer: {
      es: '**¿Propaga?** $\\Delta K_i = 1.12(150)\\sqrt{\\pi(0.002)} = 13.3$ MPa√m $> \\Delta K_{th} = 6$: sí, está en la región de Paris y crece de forma estable. **Tamaño crítico:** $a_c = (1/\\pi)[60/(1.12\\times150)]^2 = 40.6$ mm. **Vida remanente:** con $Y\\Delta\\sigma = 168$ MPa, el denominador $C(Y\\Delta\\sigma)^3\\pi^{3/2} = 1.82\\times10^{-4}$, y el corchete $22.36 - 4.96 = 17.40$ m$^{-1/2}$, sale $N_p = 2(17.40)/1.82\\times10^{-4} = 1.9\\times10^{5}$ ciclos. **¿Se llega a la parada?** Sí: 191 000 frente a 60 000 necesarios, un margen de 3.2 — pero *sin* ningún factor de seguridad aplicado todavía, y la práctica de tolerancia al daño exige al menos 2 sobre el intervalo de inspección, lo que aquí se cumple justo. **Con $a_i = 5$ mm:** el corchete baja a $14.14-4.96=9.18$ y la vida a $1.0\\times10^{5}$ ciclos, **casi la mitad**, por una grieta 2.5 veces mayor. Ésa es la razón por la que la capacidad de detección del método de inspección vale más que la tenacidad del material: la vida la fija $a_i$, no $a_c$. Recomendación: operar hasta la parada con **inspección intermedia a los 30 000 ciclos**, y verificar que el procedimiento de inspección garantiza detección por debajo de 2 mm.',
      en: '**Does it propagate?** $\\Delta K_i = 1.12(150)\\sqrt{\\pi(0.002)} = 13.3$ MPa√m $> \\Delta K_{th} = 6$: yes, it is in the Paris region and grows stably. **Critical size:** $a_c = (1/\\pi)[60/(1.12\\times150)]^2 = 40.6$ mm. **Remaining life:** with $Y\\Delta\\sigma = 168$ MPa, the denominator $C(Y\\Delta\\sigma)^3\\pi^{3/2} = 1.82\\times10^{-4}$ and the bracket $22.36 - 4.96 = 17.40$ m$^{-1/2}$, giving $N_p = 2(17.40)/1.82\\times10^{-4} = 1.9\\times10^{5}$ cycles. **Is the shutdown reached?** Yes: 191,000 against the 60,000 needed, a margin of 3.2 — but with *no* safety factor applied yet, and damage-tolerance practice demands at least 2 on the inspection interval, which here is only just met. **With $a_i = 5$ mm:** the bracket drops to $14.14-4.96=9.18$ and life to $1.0\\times10^{5}$ cycles, **almost half**, for a crack 2.5 times larger. That is why inspection detection capability is worth more than material toughness: life is set by $a_i$, not $a_c$. Recommendation: run to the shutdown with an **intermediate inspection at 30,000 cycles**, and verify the inspection procedure guarantees detection below 2 mm.',
    },
  },
]
