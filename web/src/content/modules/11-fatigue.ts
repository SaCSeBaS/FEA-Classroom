import type { Module } from '../types'

export const fatigue: Module = {
  id: 'fatigue',
  track: 'reference',
  number: 11,
  icon: 'fatigue',
  title: { es: 'Fatiga y durabilidad', en: 'Fatigue and durability' },
  summary: {
    es: 'La mayoría de las piezas que fallan en servicio pasaron su comprobación estática sin problemas. Curvas S-N, deformación-vida, daño acumulado, corrección por esfuerzo medio y los primeros pasos en mecánica de fractura.',
    en: 'Most parts that fail in service passed their static check comfortably. S-N curves, strain-life, cumulative damage, mean stress corrections, and the first steps into fracture mechanics.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'fatigue-fundamentals',
      minutes: 18,
      title: { es: 'Fundamentos de fatiga y curvas S-N', en: 'Fatigue fundamentals and S-N curves' },
      summary: {
        es: 'Por qué una pieza con factor de seguridad 3 se parte a los dos años. El ciclo de esfuerzo, la relación $R$, la curva de Wöhler y los factores que la corrigen a la realidad.',
        en: 'Why a part with a safety factor of 3 snaps after two years. The stress cycle, the $R$ ratio, the Wöhler curve, and the factors that correct it to reality.',
      },
      objectives: [
        { es: 'Describir un ciclo de esfuerzo con amplitud, media y relación $R$.', en: 'Describe a stress cycle by amplitude, mean and $R$ ratio.' },
        { es: 'Leer una curva S-N y usar la relación de Basquin.', en: 'Read an S-N curve and use the Basquin relation.' },
        { es: 'Estimar un límite de fatiga corregido con los factores de Marin.', en: 'Estimate a corrected endurance limit with the Marin factors.' },
        { es: 'Explicar por qué el aluminio no tiene límite de fatiga.', en: 'Explain why aluminium has no endurance limit.' },
      ],
      keyTerms: ['fatigue', 'stress-amplitude', 'mean-stress', 'stress-ratio-r', 'sn-curve', 'endurance-limit'],
      exercises: ['ex-fatig-sn-life'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un eje de acero con $\\sigma_y = 580$ MPa trabaja a 180 MPa. Factor de seguridad estático: 3.2. Impecable. A los catorce meses se parte limpiamente por un cambio de sección, sin aviso y sin deformación previa. **Eso es fatiga**, y es responsable de la gran mayoría de los fallos mecánicos en servicio.',
            en: 'A steel shaft with $\\sigma_y = 580$ MPa runs at 180 MPa. Static safety factor: 3.2. Impeccable. Fourteen months later it snaps cleanly at a section change, with no warning and no prior deformation. **That is fatigue**, and it is responsible for the great majority of in-service mechanical failures.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Lo que la comprobación estática no puede ver', en: 'What the static check cannot see' },
          text: {
            es: 'Un análisis estático responde a *¿aguanta esta carga?*. La fatiga responde a *¿aguanta esta carga diez millones de veces?*. Son preguntas distintas, y la segunda se contesta con números completamente diferentes: el límite de fatiga de un acero ronda el **50 % de su resistencia a tracción en probeta pulida, y la mitad de eso en una pieza real**, no el 100 %; con un entalle puede caer al 10 %.',
            en: 'A static analysis answers *does it carry this load?*. Fatigue answers *does it carry this load ten million times?*. These are different questions, and the second is answered with entirely different numbers: a steel’s endurance limit is around **50 % of its tensile strength on a polished specimen, and half of that on a real part**, not 100 %; with a notch it can drop to 10 %.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El mecanismo es local y progresivo: en un punto de concentración de esfuerzo se produce deslizamiento plástico cíclico a escala microscópica, nace una microgrieta, crece un poco en cada ciclo, y cuando la sección restante ya no aguanta la carga, la pieza rompe de golpe. Las superficies de fractura por fatiga se reconocen a simple vista: una zona pulida con marcas de playa, y una zona de rotura final rugosa.',
            en: 'The mechanism is local and progressive: at a stress concentration, microscopic cyclic plastic slip occurs, a microcrack is born, grows a little each cycle, and when the remaining section can no longer carry the load, the part breaks at once. Fatigue fracture surfaces are recognisable by eye: a polished region with beach marks, and a rough final-rupture region.',
          },
        },

        { kind: 'h', text: { es: 'Describir un ciclo de esfuerzo', en: 'Describing a stress cycle' } },
        {
          kind: 'p',
          text: {
            es: 'Para hablar de fatiga hace falta un vocabulario. Un ciclo sinusoidal entre $\\sigma_{\\min}$ y $\\sigma_{\\max}$ se describe por completo con dos números:',
            en: 'Talking about fatigue needs a vocabulary. A sinusoidal cycle between $\\sigma_{\\min}$ and $\\sigma_{\\max}$ is fully described by two numbers:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-amplitude-mean',
          name: { es: 'Amplitud y esfuerzo medio', en: 'Amplitude and mean stress' },
          tex: '\\sigma_a = \\frac{\\sigma_{\\max}-\\sigma_{\\min}}{2}, \\qquad \\sigma_m = \\frac{\\sigma_{\\max}+\\sigma_{\\min}}{2}, \\qquad \\Delta\\sigma = \\sigma_{\\max}-\\sigma_{\\min} = 2\\sigma_a',
          tags: ['fatigue', 'cycle', 'definitions'],
          caption: {
            es: 'La **amplitud** es la que produce el daño; la **media** es la que modula cuánto daño produce esa amplitud. Esa separación de roles es la estructura de todo el análisis de fatiga.',
            en: 'The **amplitude** does the damage; the **mean** modulates how much damage that amplitude does. That division of roles is the structure of the whole of fatigue analysis.',
          },
          vars: [
            { sym: '\\sigma_a', desc: { es: 'Amplitud de esfuerzo (alternante)', en: 'Stress amplitude (alternating stress)' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma_m', desc: { es: 'Esfuerzo medio', en: 'Mean stress' }, unit: '\\mathrm{Pa}' },
            { sym: '\\Delta\\sigma', desc: { es: 'Rango de esfuerzo', en: 'Stress range' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'fatig-stress-ratio',
          name: { es: 'Relación de esfuerzos $R$', en: 'Stress ratio $R$' },
          tex: 'R = \\frac{\\sigma_{\\min}}{\\sigma_{\\max}}, \\qquad A = \\frac{\\sigma_a}{\\sigma_m} = \\frac{1-R}{1+R}',
          tags: ['fatigue', 'cycle', 'definitions'],
          caption: {
            es: 'Toda curva S-N está medida a un $R$ concreto. Si no se indica, se sobreentiende $R=-1$ (completamente alternante). Usar una curva de $R=-1$ para una carga de $R=0$ sin corregir es uno de los errores más caros del oficio.',
            en: 'Every S-N curve is measured at a specific $R$. If none is stated, $R=-1$ (fully reversed) is implied. Using an $R=-1$ curve for an $R=0$ load without correcting is one of the costliest mistakes in the business.',
          },
          vars: [
            { sym: 'R', desc: { es: 'Relación de esfuerzos', en: 'Stress ratio' }, unit: '-' },
            { sym: 'A', desc: { es: 'Relación de amplitud', en: 'Amplitude ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: '$R$', en: '$R$' },
            { es: 'Nombre del ciclo', en: 'Cycle name' },
            { es: 'Ejemplo físico', en: 'Physical example' },
          ],
          rows: [
            [
              { es: '$-1$', en: '$-1$' },
              { es: 'Completamente alternante ($\\sigma_m = 0$)', en: 'Fully reversed ($\\sigma_m = 0$)' },
              { es: 'Eje girando bajo flexión constante', en: 'A rotating shaft under constant bending' },
            ],
            [
              { es: '$0$', en: '$0$' },
              { es: 'Pulsante desde cero ($\\sigma_m = \\sigma_a$)', en: 'Pulsating from zero ($\\sigma_m = \\sigma_a$)' },
              { es: 'Recipiente que se presuriza y despresuriza', en: 'A vessel pressurised and depressurised' },
            ],
            [
              { es: '$0 < R < 1$', en: '$0 < R < 1$' },
              { es: 'Tracción fluctuante', en: 'Fluctuating tension' },
              { es: 'Tornillo pretensado con carga adicional', en: 'A preloaded bolt with added load' },
            ],
            [
              { es: '$R \\to 1$', en: '$R \\to 1$' },
              { es: 'Carga estática (sin amplitud)', en: 'Static load (no amplitude)' },
              { es: 'Sin daño por fatiga', en: 'No fatigue damage' },
            ],
            [
              { es: '$R < -1$', en: '$R < -1$' },
              { es: 'Compresión dominante', en: 'Compression dominant' },
              { es: 'Generalmente **benigno**: la compresión cierra las grietas', en: 'Generally **benign**: compression closes cracks' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'La curva S-N', en: 'The S-N curve' } },
        {
          kind: 'p',
          text: {
            es: 'August Wöhler, hacia 1860, ensayó ejes de ferrocarril a amplitud constante hasta la rotura y graficó amplitud frente a número de ciclos. El resultado - la curva S-N o de Wöhler - sigue siendo la base del diseño a fatiga 165 años después.',
            en: 'August Wöhler, around 1860, tested railway axles at constant amplitude to failure and plotted amplitude against number of cycles. The result - the S-N or Wöhler curve - is still the basis of fatigue design 165 years later.',
          },
        },
        {
          kind: 'figure',
          diagram: 'sn-curve',
          caption: {
            es: 'Curva S-N en ejes logarítmicos. El acero presenta una rodilla hacia $10^6$–$10^7$ ciclos y se vuelve horizontal: ése es el límite de fatiga. El aluminio no tiene rodilla - la curva sigue bajando indefinidamente.',
            en: 'An S-N curve on logarithmic axes. Steel shows a knee around $10^6$–$10^7$ cycles and goes flat: that is the endurance limit. Aluminium has no knee - the curve keeps falling indefinitely.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'En la región de vida finita, la curva es una recta en ejes log-log, lo que equivale a una ley potencial. Es la **relación de Basquin**:',
            en: 'In the finite-life region the curve is a straight line on log-log axes, which is a power law. This is the **Basquin relation**:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-basquin',
          name: { es: 'Relación de Basquin', en: 'Basquin relation' },
          tex: '\\sigma_a = \\sigma_f^{\\prime}\\,(2N_f)^{b} \\qquad\\text{o, en forma de diseño}\\qquad \\sigma_a = a\\,N_f^{\\,b}',
          tags: ['fatigue', 'sn-curve', 'high-cycle'],
          caption: {
            es: 'El exponente $b$ ronda $-0.085$ en aceros. Como $N \\propto \\sigma_a^{1/b}$, eso significa $N \\propto \\sigma_a^{-12}$: **una reducción del 10 % en el esfuerzo multiplica la vida por 3.5**. Es la relación más desproporcionada de toda la mecánica.',
            en: 'The exponent $b$ is around $-0.085$ in steels. Since $N \\propto \\sigma_a^{1/b}$, that means $N \\propto \\sigma_a^{-12}$: **a 10 % stress reduction multiplies life by 3.5**. It is the most disproportionate relationship in all of mechanics.',
          },
          vars: [
            { sym: '\\sigma_f^{\\prime}', desc: { es: 'Coeficiente de resistencia a fatiga', en: 'Fatigue strength coefficient' }, unit: '\\mathrm{Pa}' },
            { sym: 'b', desc: { es: 'Exponente de Basquin (negativo)', en: 'Basquin exponent (negative)' }, unit: '-' },
            { sym: 'N_f', desc: { es: 'Ciclos a la rotura ($2N_f$ = inversiones)', en: 'Cycles to failure ($2N_f$ = reversals)' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'La consecuencia de diseño más útil del módulo', en: 'The module’s most useful design consequence' },
          text: {
            es: 'Como la vida va con la potencia doce del esfuerzo, **las mejoras pequeñas en el esfuerzo dan mejoras enormes en vida**. Agrandar un radio de acuerdo para pasar de $K_t = 2.5$ a $K_t = 2.0$ - veinte minutos de trabajo en el CAD - puede multiplicar la vida por diez. Ningún cambio de material te da eso.',
            en: 'Because life goes as the twelfth power of stress, **small stress improvements give enormous life improvements**. Enlarging a fillet to drop from $K_t = 2.5$ to $K_t = 2.0$ - twenty minutes of CAD - can multiply life by ten. No material change gives you that.',
          },
        },

        { kind: 'h', text: { es: 'El límite de fatiga, y el mito del aluminio', en: 'The endurance limit, and the aluminium myth' } },
        {
          kind: 'p',
          text: {
            es: 'En aceros y en algunas aleaciones de titanio, por debajo de cierta amplitud la curva se vuelve **horizontal**: la pieza sobrevive indefinidamente. Ese valor es el **límite de fatiga**, y se estima a partir de la resistencia a tracción:',
            en: 'In steels and some titanium alloys, below a certain amplitude the curve goes **flat**: the part survives indefinitely. That value is the **endurance limit**, and it is estimated from tensile strength:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-endurance-estimate',
          name: { es: 'Estimación del límite de fatiga de probeta', en: 'Specimen endurance limit estimate' },
          tex: 'S_e^{\\prime} \\approx \\begin{cases} 0.5\\,S_{ut} & S_{ut} \\le 1400\\ \\mathrm{MPa} \\\\[4pt] 700\\ \\mathrm{MPa} & S_{ut} > 1400\\ \\mathrm{MPa}\\end{cases}',
          tags: ['fatigue', 'endurance-limit', 'material'],
          caption: {
            es: 'Fíjate en el techo: a partir de 1400 MPa, endurecer más el acero **no mejora nada** su resistencia a fatiga. Es el dato que desmonta la idea de «si falla por fatiga, pongo un acero más duro».',
            en: 'Note the ceiling: beyond 1400 MPa, hardening the steel further **does nothing** for its fatigue strength. This is the fact that demolishes the idea of “if it fails in fatigue, I will use a harder steel”.',
          },
          vars: [
            { sym: 'S_e^{\\prime}', desc: { es: 'Límite de fatiga de probeta pulida de laboratorio', en: 'Endurance limit of a polished laboratory specimen' }, unit: '\\mathrm{Pa}' },
            { sym: 'S_{ut}', desc: { es: 'Resistencia última a tracción', en: 'Ultimate tensile strength' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El aluminio no tiene límite de fatiga', en: 'Aluminium has no endurance limit' },
          text: {
            es: 'Las aleaciones de aluminio, cobre y la mayoría de los no férreos **no presentan rodilla**: la curva S-N sigue bajando hasta $10^9$ ciclos y más allá. Lo que las tablas llaman «límite de fatiga del aluminio» es en realidad la **resistencia a fatiga a $5\\times10^8$ ciclos**, una convención, no una propiedad física. Diseñar una pieza de aluminio para «vida infinita» no significa nada: siempre hay una amplitud suficientemente baja y un número de ciclos suficientemente alto. Si tu estructura es de aluminio, tienes que diseñar para **vida finita** y fijar una vida objetivo explícita.',
            en: 'Aluminium, copper and most non-ferrous alloys show **no knee**: the S-N curve keeps falling to $10^9$ cycles and beyond. What tables call “the aluminium endurance limit” is actually the **fatigue strength at $5\\times10^8$ cycles**, a convention rather than a physical property. Designing an aluminium part for “infinite life” means nothing: there is always a low enough amplitude and a high enough cycle count. If your structure is aluminium you must design for **finite life** and state an explicit target life.',
          },
        },

        { kind: 'h', text: { es: 'Del laboratorio a tu pieza: los factores de Marin', en: 'From lab to your part: the Marin factors' } },
        {
          kind: 'p',
          text: {
            es: 'El $S_e^{\\prime}$ anterior se mide sobre una probeta de 7.6 mm, pulida a espejo, ensayada a flexión rotativa a temperatura ambiente. Tu pieza no es eso. La corrección se hace multiplicando por una cadena de factores, todos ellos menores o iguales a uno:',
            en: 'The $S_e^{\\prime}$ above is measured on a 7.6 mm specimen, mirror polished, tested in rotating bending at room temperature. Your part is none of those things. The correction multiplies by a chain of factors, all of them less than or equal to one:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-marin-factors',
          name: { es: 'Límite de fatiga corregido (factores de Marin)', en: 'Corrected endurance limit (Marin factors)' },
          tex: 'S_e = k_a\\,k_b\\,k_c\\,k_d\\,k_e\\,S_e^{\\prime}',
          tags: ['fatigue', 'endurance-limit', 'design'],
          caption: {
            es: 'El producto típico de una pieza mecanizada real ronda **0.5–0.6**. Unido al $0.5\\,S_{ut}$ inicial, el límite de fatiga de tu pieza acaba siendo alrededor del **25 % de la resistencia a tracción**.',
            en: 'The typical product for a real machined part is around **0.5–0.6**. Combined with the initial $0.5\\,S_{ut}$, your part’s endurance limit ends up being roughly **25 % of tensile strength**.',
          },
          vars: [
            { sym: 'k_a', desc: { es: 'Factor de acabado superficial', en: 'Surface finish factor' }, unit: '-' },
            { sym: 'k_b', desc: { es: 'Factor de tamaño', en: 'Size factor' }, unit: '-' },
            { sym: 'k_c', desc: { es: 'Factor de tipo de carga', en: 'Load type factor' }, unit: '-' },
            { sym: 'k_d', desc: { es: 'Factor de temperatura', en: 'Temperature factor' }, unit: '-' },
            { sym: 'k_e', desc: { es: 'Factor de fiabilidad', en: 'Reliability factor' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'fatig-surface-factor',
          name: { es: 'Factor de acabado superficial', en: 'Surface finish factor' },
          tex: 'k_a = a\\,S_{ut}^{\\,b} \\qquad \\begin{array}{lcc} \\text{rectificado} & a=1.58 & b=-0.085 \\\\ \\text{mecanizado} & a=4.51 & b=-0.265 \\\\ \\text{laminado en caliente} & a=57.7 & b=-0.718 \\\\ \\text{forjado} & a=272 & b=-0.995 \\end{array}',
          tags: ['fatigue', 'endurance-limit', 'manufacturing'],
          caption: {
            es: 'Con $S_{ut}$ en MPa. Para un acero de 1000 MPa: rectificado $k_a = 0.88$, mecanizado $0.72$, laminado $0.40$, forjado $0.28$. El mismo material, **tres veces** menos resistencia a fatiga según cómo se fabrique.',
            en: 'With $S_{ut}$ in MPa. For a 1000 MPa steel: ground $k_a = 0.88$, machined $0.72$, hot-rolled $0.40$, forged $0.28$. The same material, **three times** less fatigue strength depending on how it was made.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Factor', en: 'Factor' },
            { es: 'Valor típico', en: 'Typical value' },
            { es: 'Por qué', en: 'Why' },
          ],
          rows: [
            [
              { es: '$k_b$ (tamaño)', en: '$k_b$ (size)' },
              { es: '$1.24\\,d^{-0.107}$ para $d$ en 2.8–51 mm', en: '$1.24\\,d^{-0.107}$ for $d$ in 2.8–51 mm' },
              { es: 'Más volumen = más probabilidad de encontrar un defecto crítico', en: 'More volume = higher chance of hitting a critical defect' },
            ],
            [
              { es: '$k_c$ (carga)', en: '$k_c$ (load)' },
              { es: '1.0 flexión · 0.85 axial · 0.59 torsión', en: '1.0 bending · 0.85 axial · 0.59 torsion' },
              { es: 'En axial todo el volumen está al máximo esfuerzo, no solo la fibra externa', en: 'In axial loading the whole volume is at peak stress, not just the outer fibre' },
            ],
            [
              { es: '$k_d$ (temperatura)', en: '$k_d$ (temperature)' },
              { es: '1.0 hasta 250 °C; cae rápido después', en: '1.0 up to 250 °C; falls fast after' },
              { es: 'Por encima aparece fluencia e interacción con la fatiga', en: 'Above that, creep appears and interacts with fatigue' },
            ],
            [
              { es: '$k_e$ (fiabilidad)', en: '$k_e$ (reliability)' },
              { es: '0.897 (90 %) · 0.868 (95 %) · 0.814 (99 %)', en: '0.897 (90 %) · 0.868 (95 %) · 0.814 (99 %)' },
              { es: 'La dispersión de los datos de fatiga es enorme: factores de 2 a 3 en vida', en: 'Fatigue data scatter is huge: factors of 2 to 3 in life' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La dispersión que nadie menciona', en: 'The scatter nobody mentions' },
          text: {
            es: 'Diez probetas idénticas del mismo material ensayadas a la misma amplitud rompen con vidas que pueden diferir en un **factor de 5 a 10**. La curva S-N que usas es una media. Por eso existe $k_e$, por eso los factores de seguridad en fatiga son más altos que en estático, y por eso un resultado de fatiga nunca debe presentarse como «la pieza dura 847 320 ciclos» sino como «la vida está en el orden de $10^5$–$10^6$ ciclos».',
            en: 'Ten identical specimens of the same material tested at the same amplitude fail at lives that can differ by a **factor of 5 to 10**. The S-N curve you use is a mean. That is why $k_e$ exists, why fatigue safety factors are higher than static ones, and why a fatigue result should never be presented as “the part lasts 847,320 cycles” but as “life is on the order of $10^5$–$10^6$ cycles”.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Qué te da el MEF y qué tienes que poner tú', en: 'What FEM gives you and what you must supply' },
          text: {
            es: 'El análisis por elementos finitos te da **una sola cosa** para fatiga: el campo de esfuerzos, es decir $\\sigma_a$ y $\\sigma_m$ en cada punto, idealmente ya con la concentración geométrica resuelta por la malla. Todo lo demás - la curva S-N, el acabado, el tamaño, la fiabilidad, el espectro de carga - lo pones tú. Un módulo de fatiga de un software comercial es, esencialmente, una hoja de cálculo muy ordenada aplicada punto a punto sobre el resultado estructural.',
            en: 'Finite element analysis gives you **one thing** for fatigue: the stress field, i.e. $\\sigma_a$ and $\\sigma_m$ at every point, ideally with the geometric concentration already resolved by the mesh. Everything else - the S-N curve, the finish, the size, the reliability, the load spectrum - is on you. A commercial fatigue module is, essentially, a very tidy spreadsheet applied point by point to the structural result.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Todo lo anterior supone que la pieza permanece elástica en todo momento. Cuando el esfuerzo local supera la fluencia - lo que ocurre en cualquier entalle con carga apreciable - hace falta otro enfoque: [esfuerzo-vida frente a deformación-vida](/learn/fatigue/stress-life-strain-life).',
            en: 'All of the above assumes the part stays elastic throughout. When local stress exceeds yield - which it does at any notch under appreciable load - another approach is needed: [stress-life versus strain-life](/learn/fatigue/stress-life-strain-life).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'stress-life-strain-life',
      minutes: 19,
      title: { es: 'Enfoque esfuerzo-vida y deformación-vida', en: 'Stress-life and strain-life approaches' },
      summary: {
        es: 'Dónde deja de valer la curva S-N, qué es la ecuación de Coffin–Manson y cómo la regla de Neuber convierte un esfuerzo elástico ficticio en la deformación real del entalle.',
        en: 'Where the S-N curve stops working, what the Coffin–Manson equation is, and how Neuber’s rule turns a fictitious elastic stress into the real notch strain.',
      },
      objectives: [
        { es: 'Distinguir fatiga de alto y bajo número de ciclos.', en: 'Tell high-cycle from low-cycle fatigue apart.' },
        { es: 'Aplicar la ecuación de deformación-vida y hallar la vida de transición.', en: 'Apply the strain-life equation and find the transition life.' },
        { es: 'Usar la regla de Neuber en un entalle plastificado.', en: 'Use Neuber’s rule at a yielded notch.' },
        { es: 'Elegir entre los dos enfoques con criterio.', en: 'Choose between the two approaches on sound grounds.' },
      ],
      keyTerms: ['coffin-manson', 'neuber-rule', 'sn-curve'],
      exercises: ['ex-fatig-notch-strain-life'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El enfoque **esfuerzo-vida** de la sesión anterior tiene una hipótesis oculta que conviene hacer explícita: supone que el material permanece elástico. Es razonable cuando la vida supera unos $10^4$–$10^5$ ciclos, porque para durar tanto la amplitud debe ser pequeña. Pero por debajo de ahí, el material plastifica en cada ciclo, y una curva basada en esfuerzos deja de tener sentido físico - porque en régimen plástico el esfuerzo apenas cambia mientras la deformación se dispara.',
            en: 'The **stress-life** approach from the previous session has a hidden assumption worth making explicit: it assumes the material stays elastic. That is reasonable when life exceeds some $10^4$–$10^5$ cycles, because surviving that long requires a small amplitude. Below that, the material yields every cycle, and a stress-based curve stops making physical sense - because in the plastic regime stress barely changes while strain runs away.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Alto número de ciclos (HCF)', en: 'High-cycle fatigue (HCF)' },
            { es: 'Bajo número de ciclos (LCF)', en: 'Low-cycle fatigue (LCF)' },
          ],
          rows: [
            [
              { es: 'Rango de vida', en: 'Life range' },
              { es: '$> 10^4$–$10^5$ ciclos', en: '$> 10^4$–$10^5$ cycles' },
              { es: '$< 10^4$ ciclos', en: '$< 10^4$ cycles' },
            ],
            [
              { es: 'Comportamiento', en: 'Behaviour' },
              { es: 'Elástico; la plasticidad es microscópica', en: 'Elastic; plasticity is microscopic' },
              { es: 'Plasticidad cíclica macroscópica en cada ciclo', en: 'Macroscopic cyclic plasticity every cycle' },
            ],
            [
              { es: 'Variable que controla', en: 'Controlling variable' },
              { es: '**Esfuerzo** $\\sigma_a$', en: '**Stress** $\\sigma_a$' },
              { es: '**Deformación** $\\varepsilon_a$', en: '**Strain** $\\varepsilon_a$' },
            ],
            [
              { es: 'Modelo', en: 'Model' },
              { es: 'Basquin / curva S-N', en: 'Basquin / S-N curve' },
              { es: 'Coffin–Manson', en: 'Coffin–Manson' },
            ],
            [
              { es: 'Caso típico', en: 'Typical case' },
              { es: 'Eje, resorte, rodamiento, estructura vibrante', en: 'Shaft, spring, bearing, vibrating structure' },
              { es: 'Arranques de turbina, choque térmico, conformado', en: 'Turbine start-ups, thermal shock, forming' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'La ecuación de deformación-vida', en: 'The strain-life equation' } },
        {
          kind: 'p',
          text: {
            es: 'Coffin y Manson, trabajando por separado en los años cincuenta sobre fatiga térmica de componentes de turbina, encontraron que la **deformación plástica** por ciclo se relaciona con la vida mediante otra ley potencial. Sumando esa parte a la elástica de Basquin se obtiene la relación que domina hoy el análisis de durabilidad:',
            en: 'Coffin and Manson, working separately in the 1950s on thermal fatigue of turbine components, found that **plastic strain** per cycle relates to life by another power law. Adding that part to Basquin’s elastic one gives the relation that dominates durability analysis today:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-coffin-manson',
          name: { es: 'Ecuación de deformación-vida (Coffin–Manson)', en: 'Strain-life equation (Coffin–Manson)' },
          tex: '\\frac{\\Delta\\varepsilon}{2} = \\varepsilon_a = \\underbrace{\\frac{\\sigma_f^{\\prime}}{E}\\,(2N_f)^{b}}_{\\text{elástica}} \\;+\\; \\underbrace{\\varepsilon_f^{\\prime}\\,(2N_f)^{c}}_{\\text{plástica}}',
          tags: ['fatigue', 'strain-life', 'low-cycle'],
          caption: {
            es: 'Dos rectas en log-log que se suman. La plástica, con $c \\approx -0.6$, es muy inclinada y domina a vidas cortas; la elástica, con $b \\approx -0.09$, es casi plana y domina a vidas largas.',
            en: 'Two straight lines on log-log that add. The plastic one, with $c \\approx -0.6$, is steep and dominates at short lives; the elastic one, with $b \\approx -0.09$, is nearly flat and dominates at long lives.',
          },
          vars: [
            { sym: '\\varepsilon_a', desc: { es: 'Amplitud de deformación total', en: 'Total strain amplitude' }, unit: '-' },
            { sym: '\\varepsilon_f^{\\prime}', desc: { es: 'Coeficiente de ductilidad a fatiga (≈ deformación real de rotura)', en: 'Fatigue ductility coefficient (≈ true fracture strain)' }, unit: '-' },
            { sym: 'c', desc: { es: 'Exponente de ductilidad a fatiga, típicamente $-0.5$ a $-0.7$', en: 'Fatigue ductility exponent, typically $-0.5$ to $-0.7$' }, unit: '-' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'strain-life',
          caption: {
            es: 'Las dos componentes y su suma. El cruce define la **vida de transición**: a la izquierda manda la ductilidad del material, a la derecha manda su resistencia. Es la razón de que no exista un «mejor material a fatiga» universal.',
            en: 'The two components and their sum. The crossing defines the **transition life**: to its left material ductility governs, to its right material strength governs. This is why there is no universal “best fatigue material”.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-transition-life',
          name: { es: 'Vida de transición', en: 'Transition life' },
          tex: '2N_t = \\left(\\frac{\\varepsilon_f^{\\prime} E}{\\sigma_f^{\\prime}}\\right)^{\\!1/(b-c)}',
          tags: ['fatigue', 'strain-life', 'material'],
          caption: {
            es: 'Para aceros dúctiles ronda $10^3$–$10^4$ inversiones. Consecuencia práctica inmediata: **para vidas cortas elige un material dúctil; para vidas largas, uno resistente.** Un acero templado y revenido muy duro es excelente a $10^7$ ciclos y pésimo a $10^2$.',
            en: 'For ductile steels it is around $10^3$–$10^4$ reversals. An immediate practical consequence: **for short lives choose a ductile material; for long lives, a strong one.** A very hard quenched-and-tempered steel is excellent at $10^7$ cycles and dreadful at $10^2$.',
          },
          vars: [
            { sym: '2N_t', desc: { es: 'Inversiones en la vida de transición', en: 'Reversals at the transition life' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'El problema del entalle: la regla de Neuber', en: 'The notch problem: Neuber’s rule' } },
        {
          kind: 'p',
          text: {
            es: 'Aquí está el nudo práctico. Tu análisis de elementos finitos es **lineal elástico**: en el fondo de un entalle te devuelve, pongamos, 450 MPa, cuando el límite elástico del material son 380 MPa. Ese 450 no existe físicamente - el material habrá plastificado localmente y habrá redistribuido. La pregunta es: ¿cuáles son el esfuerzo y la deformación **reales** en ese punto?',
            en: 'Here is the practical knot. Your finite element analysis is **linear elastic**: at a notch root it hands you, say, 450 MPa, when the material’s yield is 380 MPa. That 450 does not physically exist - the material will have yielded locally and redistributed. The question is: what are the **real** stress and strain at that point?',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Neuber dio en 1961 una respuesta sorprendentemente simple: el producto de los factores de concentración real de esfuerzo y de deformación se mantiene igual al cuadrado del factor elástico teórico.',
            en: 'Neuber gave a surprisingly simple answer in 1961: the product of the actual stress and strain concentration factors stays equal to the square of the theoretical elastic factor.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-neuber-rule',
          name: { es: 'Regla de Neuber', en: 'Neuber’s rule' },
          tex: 'K_t^2 = K_\\sigma\\,K_\\varepsilon \\qquad\\Longleftrightarrow\\qquad \\frac{\\left(K_t\\,S\\right)^2}{E} = \\sigma\\,\\varepsilon',
          tags: ['fatigue', 'notch', 'plasticity', 'strain-life'],
          caption: {
            es: 'El miembro izquierdo se calcula con el resultado **elástico** del MEF. El derecho se resuelve junto con la curva cíclica del material: dos ecuaciones, dos incógnitas ($\\sigma$ y $\\varepsilon$). Es la pasarela entre tu análisis lineal y la realidad plástica.',
            en: 'The left side is computed from the **elastic** FEM result. The right is solved together with the material’s cyclic curve: two equations, two unknowns ($\\sigma$ and $\\varepsilon$). It is the bridge between your linear analysis and plastic reality.',
          },
          vars: [
            { sym: 'K_t', desc: { es: 'Factor teórico de concentración de esfuerzos (elástico)', en: 'Theoretical elastic stress concentration factor' }, unit: '-' },
            { sym: 'S', desc: { es: 'Amplitud de esfuerzo nominal lejos del entalle', en: 'Nominal stress amplitude away from the notch' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma,\\ \\varepsilon', desc: { es: 'Esfuerzo y deformación **reales** en el fondo del entalle', en: '**Actual** stress and strain at the notch root' }, unit: '\\mathrm{Pa},\\ -' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La segunda ecuación es la **curva de esfuerzo-deformación cíclica**, que no es la curva monótona del ensayo de tracción: la mayoría de los metales se endurecen o se ablandan tras unos cientos de ciclos y estabilizan en una curva distinta. Se modela con Ramberg–Osgood:',
            en: 'The second equation is the **cyclic stress-strain curve**, which is not the monotonic tensile-test curve: most metals harden or soften over a few hundred cycles and stabilise on a different curve. It is modelled with Ramberg–Osgood:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-ramberg-osgood',
          name: { es: 'Curva cíclica de Ramberg–Osgood', en: 'Ramberg–Osgood cyclic curve' },
          tex: '\\varepsilon_a = \\frac{\\sigma_a}{E} + \\left(\\frac{\\sigma_a}{K^{\\prime}}\\right)^{1/n^{\\prime}}',
          tags: ['fatigue', 'plasticity', 'material', 'cyclic'],
          caption: {
            es: 'Primer término elástico, segundo plástico. $n^{\\prime}$ ronda 0.15–0.25 en metales. **Aviso:** usar la curva monótona en lugar de la cíclica es un error habitual y puede equivocar la vida por un orden de magnitud - un acero recocido se *endurece* cíclicamente, y uno muy trabajado en frío se *ablanda*.',
            en: 'First term elastic, second plastic. $n^{\\prime}$ is around 0.15–0.25 in metals. **Warning:** using the monotonic curve instead of the cyclic one is a common error and can be an order of magnitude off in life - an annealed steel cyclically *hardens*, and a heavily cold-worked one *softens*.',
          },
          vars: [
            { sym: 'K^{\\prime}', desc: { es: 'Coeficiente de resistencia cíclica', en: 'Cyclic strength coefficient' }, unit: '\\mathrm{Pa}' },
            { sym: 'n^{\\prime}', desc: { es: 'Exponente de endurecimiento por deformación cíclico', en: 'Cyclic strain hardening exponent' }, unit: '-' },
          ],
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Esfuerzo elástico del MEF', en: 'Elastic stress from FEM' },
              text: {
                es: 'Lee el esfuerzo en el punto crítico de un análisis lineal, o calcula $K_t S$ con un factor tabulado. Si está por debajo del límite elástico cíclico, has terminado: usa esfuerzo-vida.',
                en: 'Read the stress at the critical point from a linear analysis, or compute $K_t S$ with a tabulated factor. If it falls below the cyclic yield, you are done: use stress-life.',
              },
            },
            {
              title: { es: 'Plantear Neuber', en: 'Set up Neuber' },
              text: {
                es: 'La hipérbola $\\sigma\\varepsilon = (K_t S)^2/E$ es constante y conocida. Cualquier par $(\\sigma,\\varepsilon)$ sobre ella es admisible según Neuber.',
                en: 'The hyperbola $\\sigma\\varepsilon = (K_t S)^2/E$ is a known constant. Any pair $(\\sigma,\\varepsilon)$ on it is admissible according to Neuber.',
              },
              tex: '\\sigma\\,\\varepsilon = \\frac{(K_t S)^2}{E} = \\text{constante}',
            },
            {
              title: { es: 'Intersecar con la curva cíclica', en: 'Intersect with the cyclic curve' },
              text: {
                es: 'La solución es el punto donde la hipérbola corta a la curva de Ramberg–Osgood. Se resuelve numéricamente, iterando en $\\sigma$. El resultado siempre cumple $\\sigma < K_t S$ y $\\varepsilon > K_t S/E$: el entalle **cambia esfuerzo por deformación**.',
                en: 'The solution is where the hyperbola crosses the Ramberg–Osgood curve. It is solved numerically, iterating on $\\sigma$. The answer always satisfies $\\sigma < K_t S$ and $\\varepsilon > K_t S/E$: the notch **trades stress for strain**.',
              },
            },
            {
              title: { es: 'Entrar en Coffin–Manson', en: 'Enter Coffin–Manson' },
              text: {
                es: 'Con la amplitud de deformación real se obtiene la vida resolviendo la ecuación de deformación-vida, de nuevo numéricamente porque no se puede despejar $N_f$.',
                en: 'With the real strain amplitude, life follows from the strain-life equation, again numerically because $N_f$ cannot be isolated.',
              },
            },
          ],
        },
        { kind: 'h', text: { es: 'Del $K_t$ al $K_f$: sensibilidad al entalle', en: 'From $K_t$ to $K_f$: notch sensitivity' } },
        {
          kind: 'p',
          text: {
            es: 'Hay un segundo efecto que conviene no confundir con el anterior. Experimentalmente se observa que un entalle **no reduce la resistencia a fatiga tanto como predice $K_t$**. Un agujero con $K_t = 3$ puede comportarse a fatiga como si tuviera 2.2. La razón: la grieta de fatiga necesita un volumen de material sometido a esfuerzo alto para nuclear, y el pico de esfuerzo en un entalle agudo afecta a un volumen diminuto.',
            en: 'There is a second effect worth not confusing with the first. Experimentally, a notch **does not reduce fatigue strength as much as $K_t$ predicts**. A hole with $K_t = 3$ may behave in fatigue as if it were 2.2. The reason: a fatigue crack needs a volume of highly stressed material to nucleate, and the stress peak at a sharp notch affects a tiny volume.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-notch-sensitivity',
          name: { es: 'Factor de concentración a fatiga', en: 'Fatigue notch factor' },
          tex: 'K_f = 1 + q\\,(K_t - 1), \\qquad q = \\frac{1}{1 + \\sqrt{a}/\\sqrt{r}}',
          tags: ['fatigue', 'notch', 'design'],
          caption: {
            es: '$q$ es la **sensibilidad al entalle**, entre 0 (el entalle no afecta nada) y 1 (afecta exactamente lo que dice $K_t$). Los materiales dúctiles y de grano grueso tienen $q$ bajo; los de alta resistencia, $q$ cercano a 1 - otro motivo por el que el acero duro no siempre gana.',
            en: '$q$ is the **notch sensitivity**, between 0 (the notch does nothing) and 1 (it does exactly what $K_t$ says). Ductile, coarse-grained materials have low $q$; high-strength ones have $q$ near 1 - another reason hard steel does not always win.',
          },
          vars: [
            { sym: 'K_f', desc: { es: 'Factor efectivo de concentración a fatiga', en: 'Effective fatigue concentration factor' }, unit: '-' },
            { sym: 'q', desc: { es: 'Sensibilidad al entalle (0 a 1)', en: 'Notch sensitivity (0 to 1)' }, unit: '-' },
            { sym: 'r', desc: { es: 'Radio en el fondo del entalle', en: 'Notch root radius' }, unit: '\\mathrm{m}' },
            { sym: '\\sqrt{a}', desc: { es: 'Constante de Neuber del material, función de $S_{ut}$', en: 'Neuber material constant, a function of $S_{ut}$' }, unit: '\\sqrt{\\mathrm{m}}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El efecto se nota sobre todo en **entalles pequeños**: cuanto menor es el radio $r$, menor es $q$ y más se aleja $K_f$ de $K_t$. En el límite de un radio nulo, $q \\to 0$ y $K_f \\to 1$ - lo cual es coherente con el hecho de que una grieta ya existente no se analiza con factores de concentración sino con mecánica de fractura.',
            en: 'The effect shows up most in **small notches**: the smaller the radius $r$, the lower $q$ and the further $K_f$ departs from $K_t$. In the zero-radius limit, $q \\to 0$ and $K_f \\to 1$ - consistent with the fact that an existing crack is not analysed with concentration factors but with fracture mechanics.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'En diseño, $K_f$ se aplica **dividiendo el límite de fatiga** en lugar de multiplicando el esfuerzo - las dos cosas son equivalentes matemáticamente, pero la primera deja claro que el entalle degrada la resistencia de la pieza, no la carga que recibe:',
            en: 'In design, $K_f$ is applied by **dividing the endurance limit** rather than by multiplying the stress - mathematically equivalent, but the first makes clear that the notch degrades the part’s strength, not the load it receives:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-notch-endurance',
          name: { es: 'Límite de fatiga con entalle', en: 'Notched endurance limit' },
          tex: 'S_{e,\\,\\mathrm{entalle}} = \\frac{S_e}{K_f} \\qquad\\text{o, equivalentemente}\\qquad \\sigma_{a,\\mathrm{efectiva}} = K_f\\,\\sigma_{a,\\mathrm{nominal}}',
          tags: ['fatigue', 'notch', 'endurance-limit', 'design'],
          caption: {
            es: 'Con el eje del ejercicio resuelto ($S_e = 208$ MPa) y un chavetero de $K_f = 1.6$, el límite de fatiga cae a 130 MPa. **El entalle es, con diferencia, el factor más dañino de todos los que hemos visto.**',
            en: 'With the worked exercise’s shaft ($S_e = 208$ MPa) and a keyway at $K_f = 1.6$, the endurance limit drops to 130 MPa. **The notch is by far the most damaging factor of all those we have seen.**',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'No cuentes la concentración dos veces', en: 'Do not count the concentration twice' },
          text: {
            es: 'Éste es un error que se comete constantemente. Si tu malla de elementos finitos **ya resuelve el radio de acuerdo**, el esfuerzo que lees en el fondo del entalle ya lleva incorporado $K_t$. Multiplicarlo otra vez por $K_f$ es contar el efecto dos veces y subestimar la vida por un factor grande. Los factores $K_t$ y $K_f$ son para cálculos con esfuerzo **nominal**, no para resultados de MEF detallados. Si usas MEF detallado, lo correcto es dividir $S_e$ por $K_f/K_t$ para recoger únicamente la ganancia de la sensibilidad al entalle.',
            en: 'This mistake is made constantly. If your finite element mesh **already resolves the fillet**, the stress you read at the notch root already contains $K_t$. Multiplying it again by $K_f$ counts the effect twice and underpredicts life by a large factor. The $K_t$ and $K_f$ factors are for **nominal** stress calculations, not for detailed FEM results. With a detailed FEM the correct move is to divide $S_e$ by $K_f/K_t$, capturing only the notch-sensitivity benefit.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Por qué esto importa tanto', en: 'Why this matters so much' },
          text: {
            es: 'Usar directamente el esfuerzo elástico del MEF en una curva S-N cuando hay plastificación local puede subestimar la vida en un **factor de 20 o 30**. No es un error de seguridad - es conservador - pero es un error caro: te lleva a sobredimensionar piezas que estaban bien. Y en problemas de bajo número de ciclos, como los arranques térmicos del [Módulo 10](/learn/thermal/thermal-structural-coupling), el enfoque de deformación-vida no es una mejora opcional: es el único válido.',
            en: 'Feeding the elastic FEM stress straight into an S-N curve when local yielding occurs can underpredict life by a **factor of 20 or 30**. It is not a safety error - it is conservative - but it is an expensive one: it leads you to oversize parts that were fine. And in low-cycle problems like the thermal start-ups of [Module 10](/learn/thermal/thermal-structural-coupling), strain-life is not an optional improvement: it is the only valid approach.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Qué enfoque elegir', en: 'Which approach to choose' },
          text: {
            es: 'Usa **esfuerzo-vida** si la vida objetivo supera $10^5$ ciclos y el esfuerzo máximo local, incluso con $K_t$, se queda por debajo del límite elástico cíclico. Usa **deformación-vida** si hay plastificación local, si la vida objetivo está por debajo de $10^4$ ciclos, o si las cargas son térmicas. Ante la duda, calcula $K_t S$ y compáralo con $\\sigma_y$: esa sola comparación decide.',
            en: 'Use **stress-life** if the target life exceeds $10^5$ cycles and the peak local stress, even with $K_t$, stays below the cyclic yield. Use **strain-life** if there is local yielding, if the target life is under $10^4$ cycles, or if the loads are thermal. When in doubt, compute $K_t S$ and compare it with $\\sigma_y$: that single comparison decides.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'cumulative-damage',
      minutes: 18,
      title: { es: 'Daño acumulado y la regla de Miner', en: 'Cumulative damage and Miner’s rule' },
      summary: {
        es: 'Las cargas reales no son sinusoides de amplitud constante. Conteo rainflow, suma lineal de daño, y las limitaciones honestas de una regla que todo el mundo usa sabiendo que es aproximada.',
        en: 'Real loads are not constant-amplitude sinusoids. Rainflow counting, linear damage summation, and the honest limitations of a rule everyone uses knowing it is approximate.',
      },
      objectives: [
        { es: 'Aplicar la regla de Miner a un espectro de bloques.', en: 'Apply Miner’s rule to a block spectrum.' },
        { es: 'Explicar qué hace el conteo rainflow y por qué hace falta.', en: 'Explain what rainflow counting does and why it is needed.' },
        { es: 'Reconocer los efectos de secuencia y sus consecuencias.', en: 'Recognise sequence effects and their consequences.' },
        { es: 'Decidir un valor de daño admisible defendible.', en: 'Decide on a defensible allowable damage value.' },
      ],
      keyTerms: ['miner-rule', 'rainflow-counting'],
      exercises: ['ex-fatig-miner-damage'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo lo anterior supone amplitud constante. Ninguna carga real lo es: un puente ve camiones de pesos distintos, un ala ve ráfagas, un cigüeñal ve el par del motor en todos los regímenes. Hace falta una forma de sumar daños de amplitudes diferentes, y la que usa toda la industria es desarmantemente simple.',
            en: 'Everything so far assumes constant amplitude. No real load is: a bridge sees trucks of different weights, a wing sees gusts, a crankshaft sees engine torque across the whole rev range. We need a way to add up damage from different amplitudes, and the one the whole industry uses is disarmingly simple.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-miner-rule',
          name: { es: 'Regla de daño lineal de Palmgren–Miner', en: 'Palmgren–Miner linear damage rule' },
          tex: 'D = \\sum_{i} \\frac{n_i}{N_i} \\;\\ge\\; 1 \\quad\\Longrightarrow\\quad \\text{fallo}',
          tags: ['fatigue', 'damage', 'spectrum'],
          caption: {
            es: 'Cada bloque consume la fracción de vida $n_i/N_i$. Cuando las fracciones suman 1, se acabó. La hipótesis implícita es que el daño es **lineal y no tiene memoria**: el orden en que se aplican los bloques no importa. Ambas cosas son falsas, y aun así la regla sobrevive porque no hay nada mejor que sea igual de barato.',
            en: 'Each block consumes the life fraction $n_i/N_i$. When the fractions sum to 1, it is over. The implicit assumption is that damage is **linear and memoryless**: the order of the blocks does not matter. Both are false, and the rule survives anyway because nothing better is this cheap.',
          },
          vars: [
            { sym: 'D', desc: { es: 'Daño acumulado (adimensional)', en: 'Accumulated damage (dimensionless)' }, unit: '-' },
            { sym: 'n_i', desc: { es: 'Ciclos aplicados a la amplitud $i$', en: 'Cycles applied at amplitude $i$' }, unit: '-' },
            { sym: 'N_i', desc: { es: 'Ciclos a la rotura a esa amplitud, leídos de la curva S-N', en: 'Cycles to failure at that amplitude, read from the S-N curve' }, unit: '-' },
          ],
        },
        {
          kind: 'figure',
          diagram: 'miner-damage',
          caption: {
            es: 'Un espectro de carga descompuesto en bloques y su contribución al daño. Fíjate en la desproporción: el bloque de mayor amplitud aporta pocos ciclos pero la mayor parte del daño, mientras que los miles de ciclos pequeños apenas cuentan.',
            en: 'A load spectrum decomposed into blocks and its damage contribution. Note the disproportion: the highest-amplitude block contributes few cycles but most of the damage, while thousands of small cycles barely count.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'El daño lo hacen los pocos ciclos grandes', en: 'The damage is done by the few big cycles' },
          text: {
            es: 'Como $N \\propto \\sigma_a^{-12}$, duplicar la amplitud divide la vida por **3500**. Consecuencia directa: en casi cualquier espectro real, el 5 % de los ciclos más severos causa el 90 % del daño. Si tienes que medir cargas con instrumentación limitada, mide bien los picos y no te preocupes por el ruido de fondo.',
            en: 'Since $N \\propto \\sigma_a^{-12}$, doubling the amplitude divides life by **3500**. Direct consequence: in almost any real spectrum, the worst 5 % of cycles cause 90 % of the damage. If you must measure loads with limited instrumentation, measure the peaks well and do not worry about the background noise.',
          },
        },

        { kind: 'h', text: { es: 'Cómo se aplica, paso a paso', en: 'How it is applied, step by step' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Obtener el espectro', en: 'Get the spectrum' },
              text: {
                es: 'De una medición con galgas, de un análisis multicuerpo, o de una norma de carga. Sale una lista de pares $(\\sigma_a, \\sigma_m)$ con su número de repeticiones por unidad de tiempo o por misión.',
                en: 'From strain-gauge measurement, from a multibody analysis, or from a load code. The output is a list of $(\\sigma_a, \\sigma_m)$ pairs with their repetitions per unit time or per mission.',
              },
            },
            {
              title: { es: 'Corregir por esfuerzo medio', en: 'Correct for mean stress' },
              text: {
                es: 'Cada par se traduce a una amplitud equivalente a media nula, porque la curva S-N solo entiende ese caso. Lo vemos en la [sesión siguiente](/learn/fatigue/mean-stress-corrections).',
                en: 'Each pair is translated into an equivalent zero-mean amplitude, because the S-N curve only understands that case. We cover it in the [next session](/learn/fatigue/mean-stress-corrections).',
              },
              tex: '\\sigma_{ar,i} = \\frac{\\sigma_{a,i}}{1-\\sigma_{m,i}/S_{ut}}',
            },
            {
              title: { es: 'Entrar en la curva S-N', en: 'Enter the S-N curve' },
              text: {
                es: 'Para cada bloque se lee $N_i$. Los bloques por debajo del límite de fatiga dan $N_i = \\infty$ y, formalmente, daño cero - con la salvedad que discutimos más abajo.',
                en: 'For each block, read off $N_i$. Blocks below the endurance limit give $N_i = \\infty$ and, formally, zero damage - with the caveat discussed below.',
              },
              tex: 'N_i = \\left(\\frac{\\sigma_{ar,i}}{a}\\right)^{1/b}',
            },
            {
              title: { es: 'Sumar y dividir', en: 'Sum and divide' },
              text: {
                es: 'El daño por repetición del espectro se suma, y el número de repeticiones hasta el fallo es su inverso. Si el espectro era «una semana de operación», el resultado sale directamente en semanas.',
                en: 'The damage per spectrum repetition is summed, and the number of repetitions to failure is its reciprocal. If the spectrum was “one week of operation”, the answer comes out directly in weeks.',
              },
            },
          ],
        },
        {
          kind: 'math',
          id: 'fatig-blocks-to-failure',
          name: { es: 'Repeticiones del espectro hasta el fallo', en: 'Spectrum repetitions to failure' },
          tex: 'B = \\frac{D_{\\mathrm{adm}}}{\\displaystyle\\sum_i \\frac{n_i}{N_i}}',
          tags: ['fatigue', 'damage', 'spectrum', 'design'],
          caption: {
            es: 'Con $n_i$ los ciclos de cada bloque **en una repetición** del espectro. Usar $D_{\\mathrm{adm}}$ en lugar de 1 es lo que convierte un cálculo en un criterio de diseño.',
            en: 'With $n_i$ the cycles of each block **in one repetition** of the spectrum. Using $D_{\\mathrm{allow}}$ instead of 1 is what turns a calculation into a design criterion.',
          },
          vars: [
            { sym: 'B', desc: { es: 'Repeticiones del espectro admisibles', en: 'Allowable spectrum repetitions' }, unit: '-' },
            { sym: 'D_{\\mathrm{adm}}', desc: { es: 'Daño admisible de diseño, típicamente 0.25–0.5', en: 'Allowable design damage, typically 0.25–0.5' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'De dónde sale el espectro', en: 'Where the spectrum comes from' },
            { es: 'Fiabilidad', en: 'Reliability' },
            { es: 'Observación', en: 'Note' },
          ],
          rows: [
            [
              { es: 'Medición con galgas en servicio real', en: 'Strain gauges measured in real service' },
              { es: 'Muy alta', en: 'Very high' },
              { es: 'Lo mejor que existe; caro y solo posible con prototipo', en: 'The best there is; expensive and needs a prototype' },
            ],
            [
              { es: 'Simulación multicuerpo (MBD) + MEF', en: 'Multibody simulation (MBD) + FEM' },
              { es: 'Alta', en: 'High' },
              { es: 'Estándar en automoción; depende del modelo de carretera', en: 'The automotive standard; depends on the road model' },
            ],
            [
              { es: 'Espectro normalizado (FALSTAFF, TWIST, Eurocódigo)', en: 'Standardised spectrum (FALSTAFF, TWIST, Eurocode)' },
              { es: 'Media', en: 'Medium' },
              { es: 'Defendible ante un revisor; puede no parecerse a tu caso', en: 'Defensible to a reviewer; may not resemble your case' },
            ],
            [
              { es: 'Estimación del proyectista', en: 'Designer’s estimate' },
              { es: 'Baja', en: 'Low' },
              { es: 'Mejor que nada, pero el resultado hereda esa incertidumbre', en: 'Better than nothing, but the result inherits that uncertainty' },
            ],
          ],
          caption: {
            es: 'La calidad de un análisis de fatiga está acotada por la calidad del espectro, no por la de la malla. Es el equivalente en durabilidad del coeficiente de película del análisis térmico.',
            en: 'A fatigue analysis’s quality is bounded by the spectrum’s quality, not the mesh’s. It is durability’s equivalent of the film coefficient in thermal analysis.',
          },
        },

        { kind: 'h', text: { es: 'Conteo rainflow: de una señal a unos ciclos', en: 'Rainflow counting: from a signal to cycles' } },
        {
          kind: 'p',
          text: {
            es: 'Miner necesita bloques $(\\sigma_a, \\sigma_m, n)$. Lo que tú tienes es una señal temporal irregular de una galga o de una simulación. Convertir lo segundo en lo primero no es trivial: una señal con picos anidados puede contarse de muchas formas, y casi todas dan resultados erróneos.',
            en: 'Miner needs blocks of $(\\sigma_a, \\sigma_m, n)$. What you have is an irregular time signal from a strain gauge or a simulation. Converting the latter into the former is not trivial: a signal with nested peaks can be counted many ways, and almost all of them give wrong answers.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El algoritmo estándar es el **conteo rainflow** (norma ASTM E1049). Su idea física es excelente: identifica los **lazos de histéresis cerrados** del material. Un lazo cerrado es un ciclo completo de daño; una excursión que no cierra, no lo es. El nombre viene de imaginar la señal girada 90° y gotas de lluvia cayendo por los «tejados» de los picos.',
            en: 'The standard algorithm is **rainflow counting** (ASTM E1049). Its physical idea is excellent: it identifies the material’s **closed hysteresis loops**. A closed loop is one complete damage cycle; an excursion that does not close is not. The name comes from imagining the signal rotated 90° with raindrops running off the “roofs” of the peaks.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: 'El resultado es una **matriz rainflow**: una tabla de cuántos ciclos hay en cada combinación de rango y media. Es el formato estándar de intercambio de espectros de carga.',
              en: 'The output is a **rainflow matrix**: a table of how many cycles fall in each range-and-mean combination. It is the standard interchange format for load spectra.',
            },
            {
              es: 'Captura correctamente los **ciclos anidados**: una gran excursión que contiene oscilaciones pequeñas se cuenta como un ciclo grande *más* los pequeños, no como muchos medianos.',
              en: 'It correctly captures **nested cycles**: a large excursion containing small oscillations counts as one large cycle *plus* the small ones, not as many medium ones.',
            },
            {
              es: 'Métodos más ingenuos - contar cruces por cero, contar picos - **sobreestiman o subestiman gravemente** el daño. No los uses.',
              en: 'Naive methods - counting zero crossings, counting peaks - **badly over- or underestimate** the damage. Do not use them.',
            },
            {
              es: 'En problemas multiaxiales hay un paso previo: reducir el estado tensional a un escalar con un criterio de plano crítico. Ahí empieza otra disciplina entera.',
              en: 'In multiaxial problems there is a prior step: reducing the stress state to a scalar with a critical-plane criterion. That is where another whole discipline begins.',
            },
          ],
        },

        {
          kind: 'code',
          lang: 'rainflow matrix',
          code:
            '  σa \\ σm   -100    -50      0     50    100    150   [MPa]\n' +
            '  ------------------------------------------------------\n' +
            '    250         0      0      0      0     12      3\n' +
            '    200         0      0      2     41     86     18\n' +
            '    150         0      1     24    310    522     95\n' +
            '    100         3     18    290   2140   3180    410\n' +
            '     50        44    260   4120  18600  21400   2900',
          caption: {
            es: 'Una matriz rainflow real: casi todos los ciclos se concentran abajo a la izquierda, donde no hacen daño, mientras que las quince cuentas de la esquina superior derecha - amplitud alta **y** media de tracción - se llevan buena parte de la vida.',
            en: 'A real rainflow matrix: nearly all the cycles crowd into the bottom left, where they do no damage, while the fifteen counts in the top right corner - high amplitude **and** tensile mean - consume much of the life.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Fíjate en que la matriz es bidimensional: guarda amplitud **y** media. Reducirla a un histograma de amplitudes, que es lo que hacen muchos post-procesos rápidos, tira la información de esfuerzo medio y puede equivocar el daño por un factor de dos o tres. Si tu herramienta solo te da un histograma de rangos, pregúntate qué hipótesis de media está asumiendo por detrás.',
            en: 'Note that the matrix is two-dimensional: it stores amplitude **and** mean. Collapsing it to an amplitude histogram, which many quick post-processors do, throws away the mean-stress information and can be a factor of two or three off in damage. If your tool only gives you a range histogram, ask what mean-stress assumption it is making behind your back.',
          },
        },

        { kind: 'h', text: { es: 'Las limitaciones honestas de Miner', en: 'Miner’s honest limitations' } },
        {
          kind: 'p',
          text: {
            es: 'La regla se usa en todas partes, y hay que usarla, pero conviene saber exactamente en qué miente:',
            en: 'The rule is used everywhere, and should be, but it is worth knowing exactly where it lies:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Limitación', en: 'Limitation' },
            { es: 'Qué ocurre realmente', en: 'What actually happens' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              { es: '**Efecto de secuencia**', en: '**Sequence effect**' },
              {
                es: 'Un ciclo grande inicial crea una zona plástica con esfuerzos residuales de compresión que **retrasa** el daño posterior. $D$ de rotura observado: 0.6 a 2.0',
                en: 'A large initial cycle creates a plastic zone with compressive residual stress that **retards** later damage. Observed $D$ at failure: 0.6 to 2.0',
              },
              { es: 'Usar $D_{\\mathrm{adm}} < 1$; típicamente 0.3–0.5 en diseño crítico', en: 'Use $D_{\\mathrm{allow}} < 1$; typically 0.3–0.5 in critical design' },
            ],
            [
              { es: '**Ciclos bajo el límite de fatiga**', en: '**Cycles below the endurance limit**' },
              {
                es: 'Miner les asigna daño cero, pero tras la plastificación de un ciclo grande el límite de fatiga **baja** y esos ciclos sí dañan',
                en: 'Miner assigns them zero damage, but after a large cycle yields the material, the endurance limit **drops** and those cycles do damage',
              },
              { es: 'Modificación de Haibach: prolongar la curva bajo la rodilla con pendiente $2m-1$', en: 'Haibach modification: extend the curve below the knee with slope $2m-1$' },
            ],
            [
              { es: '**Interacción entre bloques**', en: '**Block interaction**' },
              { es: 'Alto→bajo alarga la vida; bajo→alto la acorta', en: 'High→low lengthens life; low→high shortens it' },
              { es: 'Si el espectro está ordenado, Miner es poco fiable. Aleatoriza o usa modelos no lineales', en: 'If the spectrum is ordered, Miner is unreliable. Randomise, or use nonlinear models' },
            ],
            [
              { es: '**Dispersión del material**', en: '**Material scatter**' },
              { es: 'Factores de 5 a 10 en vida entre probetas idénticas', en: 'Factors of 5 to 10 in life between identical specimens' },
              { es: 'Usar curvas de diseño al percentil correspondiente, no medias', en: 'Use design curves at the right percentile, not means' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Qué valor de daño admitir', en: 'What damage value to allow' },
          text: {
            es: 'Aunque la regla diga $D = 1$, prácticamente ninguna norma permite diseñar a $D = 1$. El Eurocódigo 3 trabaja con factores parciales equivalentes a $D \\approx 0.5$; la industria aeronáutica, con vidas de dispersión que equivalen a $D \\approx 0.25$; los recipientes a presión con códigos ASME tienen sus propias curvas ya penalizadas en factor 2 en esfuerzo y 20 en vida. **$D = 1$ es el fallo medio, no el criterio de diseño.**',
            en: 'Even though the rule says $D = 1$, almost no code lets you design at $D = 1$. Eurocode 3 works with partial factors equivalent to $D \\approx 0.5$; aerospace uses scatter factors equivalent to $D \\approx 0.25$; ASME pressure vessel codes have their own curves already penalised by factors of 2 on stress and 20 on life. **$D = 1$ is mean failure, not a design criterion.**',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Cómo presentar un resultado de fatiga', en: 'How to present a fatigue result' },
          text: {
            es: 'No digas «la vida es de 1.3 millones de ciclos». Di: «con el espectro medido, el daño acumulado es $D = 0.42$ por año bajo la curva de diseño al 97.7 %, lo que corresponde a una vida de 2.4 años; el 87 % del daño viene de los ciclos de amplitud superior a 180 MPa». Lo segundo es un resultado de ingeniería; lo primero es una cifra.',
            en: 'Do not say “life is 1.3 million cycles”. Say: “with the measured spectrum, accumulated damage is $D = 0.42$ per year against the 97.7 % design curve, corresponding to a 2.4-year life; 87 % of the damage comes from cycles above 180 MPa in amplitude”. The second is an engineering result; the first is a figure.',
          },
        },
        { kind: 'h', text: { es: 'Carga de daño equivalente', en: 'Damage-equivalent load' } },
        {
          kind: 'p',
          text: {
            es: 'Un espectro de cuarenta bloques es incómodo de comunicar y de ensayar. Por eso se condensa en una **amplitud única** que produzca el mismo daño en el mismo número de ciclos. Es lo que se ensaya en un banco y lo que aparece en las especificaciones de componentes.',
            en: 'A forty-block spectrum is awkward to communicate and to test. So it is condensed into a **single amplitude** producing the same damage over the same number of cycles. This is what gets tested on a rig and what appears in component specifications.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-equivalent-load',
          name: { es: 'Amplitud equivalente en daño', en: 'Damage-equivalent amplitude' },
          tex: '\\sigma_{\\mathrm{eq}} = \\left[\\frac{\\sum_i n_i\\,\\sigma_i^{\\,k}}{\\sum_i n_i}\\right]^{1/k}, \\qquad k = -\\frac{1}{b} \\approx 12\\ \\text{(aceros)}',
          tags: ['fatigue', 'damage', 'spectrum', 'testing'],
          caption: {
            es: 'Una media ponderada **a la potencia doce**. Con un exponente tan alto, $\\sigma_{\\mathrm{eq}}$ queda muy cerca de la amplitud máxima del espectro y casi no se entera de los ciclos pequeños - que es exactamente el comportamiento físico que queríamos reproducir.',
            en: 'A weighted mean **to the twelfth power**. With such a high exponent, $\\sigma_{\\mathrm{eq}}$ sits very close to the spectrum’s peak amplitude and barely notices the small cycles - which is exactly the physical behaviour we wanted to reproduce.',
          },
          vars: [
            { sym: '\\sigma_{\\mathrm{eq}}', desc: { es: 'Amplitud constante de daño equivalente', en: 'Damage-equivalent constant amplitude' }, unit: '\\mathrm{Pa}' },
            { sym: 'k', desc: { es: 'Pendiente inversa de la curva S-N', en: 'Inverse slope of the S-N curve' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          title: { es: 'Qué pierde la condensación', en: 'What the condensation loses' },
          text: {
            es: 'La amplitud equivalente reproduce el daño pero **no los efectos de secuencia ni el esfuerzo medio variable**. Un ensayo a amplitud constante con $\\sigma_{\\mathrm{eq}}$ puede dar vidas sistemáticamente distintas de las del espectro real, en general más cortas, porque pierde el retardo que producen los picos ocasionales. Si lo que buscas es correlación con el ensayo, ensaya el espectro; si lo que buscas es una cifra de especificación, usa $\\sigma_{\\mathrm{eq}}$.',
            en: 'The equivalent amplitude reproduces the damage but **not the sequence effects nor the varying mean stress**. A constant-amplitude test at $\\sigma_{\\mathrm{eq}}$ can give lives systematically different from the real spectrum’s, generally shorter, because it loses the retardation that occasional peaks produce. If you want correlation with test, test the spectrum; if you want a specification figure, use $\\sigma_{\\mathrm{eq}}$.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Queda un cabo suelto importante: hasta ahora hemos trabajado con la amplitud y hemos ignorado el esfuerzo medio, que en cargas reales casi nunca es cero. Lo recogemos en [la sesión siguiente](/learn/fatigue/mean-stress-corrections).',
            en: 'One important loose end remains: so far we have worked with amplitude and ignored mean stress, which in real loads is almost never zero. We pick it up in [the next session](/learn/fatigue/mean-stress-corrections).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'mean-stress-corrections',
      minutes: 18,
      title: {
        es: 'Efecto del esfuerzo medio: Goodman, Gerber, Soderberg',
        en: 'The mean stress effect: Goodman, Gerber, Soderberg',
      },
      summary: {
        es: 'Un esfuerzo medio de tracción reduce la amplitud admisible. Tres criterios clásicos, cuál es conservador, y por qué la compresión media es tu amiga.',
        en: 'A tensile mean stress cuts the allowable amplitude. Three classical criteria, which one is conservative, and why a compressive mean is your friend.',
      },
      objectives: [
        { es: 'Explicar físicamente por qué el esfuerzo medio afecta a la vida.', en: 'Explain physically why mean stress affects life.' },
        { es: 'Construir y leer un diagrama de Haigh.', en: 'Build and read a Haigh diagram.' },
        { es: 'Aplicar Goodman, Gerber y Soderberg, y ordenarlos por conservadurismo.', en: 'Apply Goodman, Gerber and Soderberg, and rank them by conservatism.' },
        { es: 'Comprobar también la fluencia en el primer ciclo.', en: 'Also check first-cycle yielding.' },
      ],
      keyTerms: ['mean-stress', 'endurance-limit', 'stress-ratio-r'],
      exercises: ['ex-fatig-goodman'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La curva S-N de laboratorio se mide a $\\sigma_m = 0$. Tu pieza casi nunca trabaja así: un recipiente a presión cicla entre 0 y $p$, un tornillo tiene pretensión, un resorte tiene precarga. El esfuerzo medio cambia la respuesta a fatiga, y lo hace en una dirección muy clara.',
            en: 'The laboratory S-N curve is measured at $\\sigma_m = 0$. Your part almost never works that way: a pressure vessel cycles between 0 and $p$, a bolt has preload, a spring has pre-compression. Mean stress changes the fatigue response, and in a very definite direction.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La razón física', en: 'The physical reason' },
          text: {
            es: 'Una grieta de fatiga solo crece cuando está **abierta**. Un esfuerzo medio de tracción la mantiene abierta durante más fracción del ciclo y facilita su avance: la vida cae. Un esfuerzo medio de compresión la mantiene cerrada parte del ciclo, y entonces esa parte del ciclo no hace daño: la vida aumenta. Toda la teoría de esfuerzo medio es una formalización de esta sola idea.',
            en: 'A fatigue crack only grows while it is **open**. A tensile mean stress holds it open for a greater fraction of the cycle and eases its advance: life falls. A compressive mean holds it shut for part of the cycle, and that part does no damage: life rises. The entire mean-stress theory is a formalisation of that single idea.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'De ahí sale una de las técnicas de fabricación más eficaces que existen: el **granallado** (*shot peening*) y el rodillado introducen esfuerzos residuales de compresión en la superficie, que es donde nacen las grietas. Un eje granallado puede duplicar su vida a fatiga sin cambiar ni el material ni la geometría.',
            en: 'This gives rise to one of the most effective manufacturing techniques there is: **shot peening** and roller burnishing introduce compressive residual stresses at the surface, which is where cracks are born. A peened shaft can double its fatigue life without changing material or geometry.',
          },
        },

        { kind: 'h', text: { es: 'El diagrama de Haigh', en: 'The Haigh diagram' } },
        {
          kind: 'p',
          text: {
            es: 'Se representa la amplitud $\\sigma_a$ frente al esfuerzo medio $\\sigma_m$. Cada punto es una combinación de carga; cada criterio es una curva que separa lo admisible de lo que no lo es.',
            en: 'Plot amplitude $\\sigma_a$ against mean stress $\\sigma_m$. Each point is a load combination; each criterion is a curve separating what is allowable from what is not.',
          },
        },
        {
          kind: 'figure',
          diagram: 'mean-stress-diagram',
          caption: {
            es: 'Diagrama de Haigh con los tres criterios y la línea de fluencia de Langer. El punto de trabajo y su recta de carga (de pendiente $\\sigma_a/\\sigma_m$ constante) determinan el factor de seguridad: es la razón entre la distancia al criterio y la distancia al punto.',
            en: 'A Haigh diagram with the three criteria and the Langer yield line. The operating point and its load line (of constant $\\sigma_a/\\sigma_m$ slope) set the safety factor: the ratio of the distance to the criterion over the distance to the point.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-goodman',
          name: { es: 'Criterio de Goodman modificado', en: 'Modified Goodman criterion' },
          tex: '\\frac{\\sigma_a}{S_e} + \\frac{\\sigma_m}{S_{ut}} = \\frac{1}{n}',
          tags: ['fatigue', 'mean-stress', 'design'],
          caption: {
            es: 'Una recta de $(0, S_e)$ a $(S_{ut}, 0)$. Es el criterio **estándar de la industria** para materiales frágiles y de uso general: conservador, simple y con un comportamiento razonable en todo el rango.',
            en: 'A straight line from $(0, S_e)$ to $(S_{ut}, 0)$. It is the **industry standard** for brittle and general-purpose materials: conservative, simple, and sensibly behaved across the whole range.',
          },
          vars: [
            { sym: 'S_e', desc: { es: 'Límite de fatiga corregido (factores de Marin)', en: 'Corrected endurance limit (Marin factors)' }, unit: '\\mathrm{Pa}' },
            { sym: 'n', desc: { es: 'Factor de seguridad a fatiga', en: 'Fatigue safety factor' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'fatig-gerber',
          name: { es: 'Criterio de Gerber', en: 'Gerber criterion' },
          tex: '\\frac{n\\,\\sigma_a}{S_e} + \\left(\\frac{n\\,\\sigma_m}{S_{ut}}\\right)^{\\!2} = 1',
          tags: ['fatigue', 'mean-stress', 'design'],
          caption: {
            es: 'Una parábola que pasa por los mismos extremos pero se abomba hacia arriba. **Ajusta mejor los datos experimentales** de materiales dúctiles: los puntos de ensayo caen alrededor de la parábola, no de la recta. Menos conservador que Goodman.',
            en: 'A parabola through the same endpoints but bulging upward. It **fits experimental data better** for ductile materials: test points scatter around the parabola, not the straight line. Less conservative than Goodman.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-soderberg',
          name: { es: 'Criterio de Soderberg', en: 'Soderberg criterion' },
          tex: '\\frac{\\sigma_a}{S_e} + \\frac{\\sigma_m}{S_{y}} = \\frac{1}{n}',
          tags: ['fatigue', 'mean-stress', 'design'],
          caption: {
            es: 'Igual que Goodman pero cortando en el **límite elástico** en lugar de la rotura. Es el más conservador de los tres y el único que garantiza, por construcción, que no hay fluencia en el primer ciclo.',
            en: 'Like Goodman but intercepting at **yield** rather than ultimate. It is the most conservative of the three and the only one that guarantees, by construction, no first-cycle yielding.',
          },
          vars: [
            { sym: 'S_y', desc: { es: 'Límite elástico del material', en: 'Material yield strength' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Criterio', en: 'Criterion' },
            { es: 'Conservadurismo', en: 'Conservatism' },
            { es: 'Cuándo usarlo', en: 'When to use it' },
          ],
          rows: [
            [
              { es: '**Soderberg**', en: '**Soderberg**' },
              { es: 'El mayor', en: 'The greatest' },
              { es: 'Cuando la fluencia es inaceptable y quieres una sola comprobación', en: 'When yielding is unacceptable and you want a single check' },
            ],
            [
              { es: '**Goodman**', en: '**Goodman**' },
              { es: 'Alto', en: 'High' },
              { es: 'Por defecto en diseño mecánico; materiales frágiles; normativa', en: 'The default in machine design; brittle materials; codes' },
            ],
            [
              { es: '**Gerber**', en: '**Gerber**' },
              { es: 'El menor', en: 'The least' },
              { es: 'Materiales dúctiles, cuando quieres el mejor ajuste a los datos', en: 'Ductile materials, when you want the best fit to data' },
            ],
            [
              { es: '**Langer** (fluencia)', en: '**Langer** (yield)' },
              { es: 'Comprobación aparte', en: 'A separate check' },
              { es: '**Siempre, además del anterior**: $\\sigma_a + \\sigma_m \\le S_y$', en: '**Always, in addition**: $\\sigma_a + \\sigma_m \\le S_y$' },
            ],
          ],
          caption: {
            es: 'Los tres coinciden cuando $\\sigma_m = 0$ y divergen cuanto mayor es la media. Para $\\sigma_m \\approx 0.5\\,S_{ut}$, Gerber puede dar un 25 % más de amplitud admisible que Goodman.',
            en: 'All three agree at $\\sigma_m = 0$ and diverge as the mean grows. At $\\sigma_m \\approx 0.5\\,S_{ut}$, Gerber can allow 25 % more amplitude than Goodman.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La comprobación de fluencia no es opcional', en: 'The yield check is not optional' },
          text: {
            es: 'Goodman y Gerber permiten combinaciones con $\\sigma_a + \\sigma_m > S_y$, es decir, piezas que plastifican en el primer ciclo y luego, formalmente, «cumplen fatiga». Hay que añadir **siempre** la línea de Langer: $n_y = S_y/(\\sigma_a+\\sigma_m)$. El factor de seguridad real de la pieza es el **menor** de los dos.',
            en: 'Goodman and Gerber allow combinations with $\\sigma_a + \\sigma_m > S_y$ - that is, parts that yield on the first cycle and then, formally, “pass fatigue”. You must **always** add the Langer line: $n_y = S_y/(\\sigma_a+\\sigma_m)$. The part’s real safety factor is the **smaller** of the two.',
          },
        },

        { kind: 'h', text: { es: 'Esfuerzo alternante equivalente', en: 'Equivalent alternating stress' } },
        {
          kind: 'p',
          text: {
            es: 'Para meter un espectro con medias variables dentro de la regla de Miner hace falta traducir cada par $(\\sigma_a, \\sigma_m)$ a una amplitud equivalente **a media nula**, que es la única que la curva S-N sabe interpretar:',
            en: 'To feed a spectrum with varying means into Miner’s rule, each $(\\sigma_a, \\sigma_m)$ pair must be translated into an equivalent amplitude **at zero mean**, which is the only thing the S-N curve knows how to read:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-equivalent-alternating',
          name: { es: 'Esfuerzo alternante equivalente (Goodman)', en: 'Equivalent alternating stress (Goodman)' },
          tex: '\\sigma_{ar} = \\frac{\\sigma_a}{1 - \\sigma_m/S_{ut}}',
          tags: ['fatigue', 'mean-stress', 'spectrum'],
          caption: {
            es: 'Con $\\sigma_m = 0.3\\,S_{ut}$ el denominador vale 0.7 y la amplitud equivalente es un **43 % mayor** que la real. Eso, elevado a la potencia doce de la curva S-N, divide la vida por más de cien.',
            en: 'At $\\sigma_m = 0.3\\,S_{ut}$ the denominator is 0.7 and the equivalent amplitude is **43 % higher** than the real one. That, raised to the S-N curve’s twelfth power, divides life by more than a hundred.',
          },
          vars: [
            { sym: '\\sigma_{ar}', desc: { es: 'Amplitud equivalente a media nula', en: 'Equivalent zero-mean amplitude' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'fatig-swt',
          name: { es: 'Parámetro de Smith–Watson–Topper', en: 'Smith–Watson–Topper parameter' },
          tex: '\\sigma_{\\max}\\,\\varepsilon_a\\,E = \\left(\\sigma_f^{\\prime}\\right)^2 (2N_f)^{2b} + \\sigma_f^{\\prime}\\varepsilon_f^{\\prime} E\\,(2N_f)^{b+c}',
          tags: ['fatigue', 'mean-stress', 'strain-life'],
          caption: {
            es: 'La corrección por esfuerzo medio dentro del enfoque de **deformación-vida**. Es la opción por defecto en durabilidad de automoción y tiene una propiedad útil: si $\\sigma_{\\max} \\le 0$ predice vida infinita, recogiendo correctamente que un ciclo enteramente en compresión no daña.',
            en: 'The mean-stress correction inside the **strain-life** framework. It is the default in automotive durability and has a useful property: if $\\sigma_{\\max} \\le 0$ it predicts infinite life, correctly capturing that a wholly compressive cycle does no damage.',
          },
          vars: [
            { sym: '\\sigma_{\\max}', desc: { es: 'Esfuerzo máximo del ciclo, $\\sigma_m + \\sigma_a$', en: 'Peak cycle stress, $\\sigma_m + \\sigma_a$' }, unit: '\\mathrm{Pa}' },
          ],
        },
        { kind: 'h', text: { es: 'Cómo se aplica sobre un resultado de MEF', en: 'How it is applied to an FEM result' } },
        {
          kind: 'p',
          text: {
            es: 'Hasta ahora hemos razonado con un punto y dos números. En un modelo real tienes medio millón de nodos y un tensor en cada uno. El procedimiento que ejecuta cualquier módulo de fatiga comercial es éste, repetido nodo a nodo:',
            en: 'So far we have reasoned with one point and two numbers. In a real model you have half a million nodes and a tensor at each. The procedure any commercial fatigue module runs is this, repeated node by node:',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Dos casos de carga, no uno', en: 'Two load cases, not one' },
              text: {
                es: 'Se resuelven los estados correspondientes a la carga máxima y a la mínima. La amplitud y la media se obtienen después, componente a componente del tensor - nunca a partir de un único análisis escalado.',
                en: 'The states for peak and trough load are solved. Amplitude and mean are obtained afterwards, component by component of the tensor - never from a single scaled analysis.',
              },
              tex: '\\{\\sigma_a\\} = \\tfrac{1}{2}\\left(\\{\\sigma_{\\max}\\}-\\{\\sigma_{\\min}\\}\\right), \\qquad \\{\\sigma_m\\} = \\tfrac{1}{2}\\left(\\{\\sigma_{\\max}\\}+\\{\\sigma_{\\min}\\}\\right)',
            },
            {
              title: { es: 'Reducir a escalares', en: 'Reduce to scalars' },
              text: {
                es: 'La amplitud se reduce normalmente con von Mises sobre el tensor de amplitudes. La media **no**: se usa la traza, $\\sigma_m = (\\sigma_1+\\sigma_2+\\sigma_3)/3 \\times 3$, es decir la componente hidrostática, porque es la que abre o cierra la grieta.',
                en: 'The amplitude is normally reduced with von Mises on the amplitude tensor. The mean is **not**: the trace is used, $\\sigma_m = \\sigma_1+\\sigma_2+\\sigma_3$, i.e. the hydrostatic component, because that is what opens or closes the crack.',
              },
            },
            {
              title: { es: 'Corregir y entrar en la curva', en: 'Correct and enter the curve' },
              text: {
                es: 'Con $\\sigma_{ar}$ se lee $N$ en la curva S-N corregida por los factores de Marin y por $K_f$ si procede.',
                en: 'With $\\sigma_{ar}$ you read $N$ off the S-N curve, corrected by the Marin factors and by $K_f$ where applicable.',
              },
            },
            {
              title: { es: 'Pintar el mapa', en: 'Plot the map' },
              text: {
                es: 'El resultado es un contorno de vida o de factor de seguridad a fatiga sobre toda la pieza. Es el entregable típico, y conviene leerlo con escepticismo: hereda todas las incertidumbres de la curva, del espectro y de los factores.',
                en: 'The result is a life or fatigue-safety-factor contour over the whole part. It is the typical deliverable, and worth reading sceptically: it inherits every uncertainty of the curve, the spectrum and the factors.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El von Mises no tiene signo', en: 'Von Mises has no sign' },
          text: {
            es: 'Si reduces el esfuerzo medio con von Mises, pierdes la distinción entre tracción y compresión - y esa distinción **es** todo el efecto que intentas capturar. Una media de $-150$ MPa y otra de $+150$ MPa darían el mismo von Mises y el mismo resultado de fatiga, cuando la primera alarga la vida y la segunda la acorta. Usa von Mises con signo (el del primer invariante), o directamente el esfuerzo hidrostático.',
            en: 'If you reduce the mean stress with von Mises, you lose the tension-compression distinction - and that distinction **is** the whole effect you are trying to capture. A mean of $-150$ MPa and one of $+150$ MPa would give the same von Mises and the same fatigue result, when the first extends life and the second shortens it. Use signed von Mises (signed by the first invariant), or the hydrostatic stress directly.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Cuando el estado es multiaxial **y las direcciones principales giran durante el ciclo** - un eje con flexión y torsión simultáneas desfasadas, por ejemplo - ninguna reducción escalar funciona. Entonces hay que ir a métodos de **plano crítico**: se barren todos los planos posibles en cada punto, se calcula el daño en cada uno y se queda el peor. Es caro y es lo correcto.',
            en: 'When the state is multiaxial **and the principal directions rotate during the cycle** - a shaft with simultaneous out-of-phase bending and torsion, say - no scalar reduction works. You must then go to **critical plane** methods: every possible plane at each point is swept, damage computed on each, and the worst kept. It is expensive and it is correct.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Ciclo', en: 'Cycle' },
            { es: '$\\sigma_m/\\sigma_a$', en: '$\\sigma_m/\\sigma_a$' },
            { es: 'Penalización de Goodman sobre $\\sigma_a$ admisible', en: 'Goodman penalty on allowable $\\sigma_a$' },
          ],
          rows: [
            [
              { es: '$R=-1$ (alternante)', en: '$R=-1$ (reversed)' },
              { es: '0', en: '0' },
              { es: 'Ninguna - es el caso de referencia', en: 'None - the reference case' },
            ],
            [
              { es: '$R=0$ (pulsante)', en: '$R=0$ (pulsating)' },
              { es: '1', en: '1' },
              { es: '$\\approx -23\\,\\%$ con $S_e/S_{ut}=0.3$', en: '$\\approx -23\\,\\%$ with $S_e/S_{ut}=0.3$' },
            ],
            [
              { es: '$R=0.5$', en: '$R=0.5$' },
              { es: '3', en: '3' },
              { es: '$\\approx -47\\,\\%$ - la mitad de la capacidad', en: '$\\approx -47\\,\\%$ - half the capacity' },
            ],
            [
              { es: '$R=-2$ (compresión dominante)', en: '$R=-2$ (compression dominant)' },
              { es: '$-1/3$', en: '$-1/3$' },
              { es: 'Ninguna: se toma $\\sigma_m \\le 0 \\Rightarrow$ sin corrección', en: 'None: $\\sigma_m \\le 0 \\Rightarrow$ no correction applied' },
            ],
          ],
          caption: {
            es: 'La convención habitual y conservadora es **no dar crédito** al esfuerzo medio de compresión: se trunca en $\\sigma_m = 0$. Si tu diseño depende de ese crédito, necesitas datos de ensayo, no una fórmula.',
            en: 'The usual, conservative convention is to **take no credit** for compressive mean stress: it is truncated at $\\sigma_m = 0$. If your design depends on that credit, you need test data, not a formula.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Resumen operativo de la sesión: **la amplitud te dice cuánto daño hay; la media te dice cuánto cuenta.** Calcula ambas, corrige con Goodman salvo que tengas razones para otra cosa, comprueba la fluencia aparte, y no olvides que una soldadura ya viene con su esfuerzo medio de regalo.',
            en: 'The session’s operational summary: **amplitude tells you how much damage there is; the mean tells you how much it counts.** Compute both, correct with Goodman unless you have reason to do otherwise, check yielding separately, and remember that a weld arrives with its mean stress already included.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Los esfuerzos residuales son esfuerzo medio', en: 'Residual stresses are mean stress' },
          text: {
            es: 'Una soldadura deja residuales de tracción del orden del límite elástico. Eso es, a efectos de fatiga, un $\\sigma_m \\approx S_y$ permanente - razón por la que las normas de uniones soldadas (Eurocódigo 3, IIW) usan curvas de **rango de esfuerzo** que ya incorporan el efecto y no aplican corrección por media. Al revés, el granallado introduce compresión y regala vida. En ambos casos, el proceso de fabricación importa tanto como el cálculo.',
            en: 'A weld leaves tensile residual stresses of the order of yield. For fatigue purposes that is a permanent $\\sigma_m \\approx S_y$ - which is why welded joint codes (Eurocode 3, IIW) use **stress range** curves that already bake in the effect and apply no mean correction. Conversely, shot peening introduces compression and gifts you life. In both cases the manufacturing process matters as much as the calculation.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'fracture-mechanics',
      minutes: 18,
      title: { es: 'Introducción a la mecánica de fractura', en: 'Introduction to fracture mechanics' },
      summary: {
        es: 'Qué hacer cuando ya hay una grieta. Los tres modos de apertura, el factor de intensidad de esfuerzos, la tenacidad y la ley de Paris para el crecimiento.',
        en: 'What to do when there is already a crack. The three opening modes, the stress intensity factor, toughness, and Paris’s law for growth.',
      },
      objectives: [
        { es: 'Identificar los tres modos de apertura de grieta.', en: 'Identify the three crack opening modes.' },
        { es: 'Calcular el factor de intensidad de esfuerzos y el tamaño crítico de grieta.', en: 'Compute the stress intensity factor and the critical crack size.' },
        { es: 'Aplicar la ley de Paris para estimar vida remanente.', en: 'Apply Paris’s law to estimate remaining life.' },
        { es: 'Entender la filosofía de tolerancia al daño.', en: 'Understand the damage-tolerance philosophy.' },
      ],
      keyTerms: ['stress-intensity-factor', 'paris-law'],
      exercises: ['ex-fatig-paris-crack'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Todo el módulo hasta aquí responde a la pregunta *¿cuánto tarda en aparecer una grieta?*. La mecánica de fractura responde a la otra mitad: **ya hay una grieta - ¿cuánto queda?** No es una pregunta académica: toda estructura soldada tiene defectos, toda pieza fundida tiene poros, y las técnicas de inspección no detectan nada por debajo de cierto tamaño.',
            en: 'Everything in this module so far answers *how long until a crack appears?*. Fracture mechanics answers the other half: **there already is a crack - how long is left?** This is not academic: every welded structure has defects, every casting has porosity, and inspection techniques detect nothing below a certain size.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'El cambio de filosofía', en: 'The change of philosophy' },
          text: {
            es: 'El diseño por **vida segura** dice: no habrá grietas durante la vida de servicio; cuando se cumpla, se retira. El diseño por **tolerancia al daño** acepta que las grietas existen y exige demostrar que, partiendo del mayor defecto que la inspección podría no haber visto, la grieta tarda al menos dos intervalos de inspección en llegar al tamaño crítico. Es la filosofía obligatoria en aeronáutica desde los accidentes de los Comet, y se basa íntegramente en lo que viene a continuación.',
            en: '**Safe-life** design says: no cracks will appear during the service life; when it is up, retire the part. **Damage-tolerant** design accepts that cracks exist and requires proof that, starting from the largest defect inspection might have missed, the crack takes at least two inspection intervals to reach critical size. It has been mandatory in aerospace since the Comet accidents, and rests entirely on what follows.',
          },
        },

        { kind: 'h', text: { es: 'Los tres modos de apertura', en: 'The three opening modes' } },
        {
          kind: 'figure',
          diagram: 'crack-modes',
          caption: {
            es: 'Modo I (apertura), Modo II (cizalladura en el plano) y Modo III (desgarro fuera del plano). Cualquier solicitación real es una combinación de los tres, pero el Modo I es casi siempre el que manda.',
            en: 'Mode I (opening), Mode II (in-plane shear) and Mode III (out-of-plane tearing). Any real loading is a combination of all three, but Mode I almost always governs.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El **Modo I** es el crítico por una razón física: es el único que separa las caras de la grieta, y una grieta solo crece si sus caras se separan. Además es el que requiere menos energía. Por eso una grieta sometida a carga mixta tiende a girar hasta orientarse perpendicular a la tracción principal máxima - si alguna vez has visto una grieta de fatiga que se curva, acabas de observar este fenómeno.',
            en: '**Mode I** is the critical one for a physical reason: it is the only one that separates the crack faces, and a crack only grows if its faces separate. It is also the lowest-energy mode. That is why a crack under mixed loading tends to turn until it lies perpendicular to the maximum principal tension - if you have ever seen a fatigue crack curve, you have just watched this happen.',
          },
        },

        { kind: 'h', text: { es: 'El factor de intensidad de esfuerzos', en: 'The stress intensity factor' } },
        {
          kind: 'p',
          text: {
            es: 'En la punta de una grieta ideal, la teoría de la elasticidad predice esfuerzo **infinito**. Eso no es un fallo de la teoría que haya que arreglar refinando la malla: es una singularidad genuina del modelo, igual que las que vimos en el [Módulo 6](/learn/statics). La solución de Irwin fue brillante: no mires el valor del esfuerzo, mira **la intensidad con que diverge**.',
            en: 'At the tip of an ideal crack, elasticity theory predicts **infinite** stress. That is not a flaw to be fixed by refining the mesh: it is a genuine model singularity, like those seen in [Module 6](/learn/statics). Irwin’s solution was brilliant: do not look at the stress value, look at **how intensely it diverges**.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-stress-intensity',
          name: { es: 'Factor de intensidad de esfuerzos', en: 'Stress intensity factor' },
          tex: 'K_I = Y\\,\\sigma\\,\\sqrt{\\pi a} \\qquad\\text{con}\\qquad \\sigma_{yy}(r) \\simeq \\frac{K_I}{\\sqrt{2\\pi r}}',
          tags: ['fracture', 'fatigue', 'crack'],
          caption: {
            es: 'Todos los campos cerca de la punta tienen la misma forma $1/\\sqrt{r}$; lo único que cambia de un caso a otro es el **coeficiente** $K_I$. Por eso un solo número caracteriza por completo el estado de la punta de grieta, independientemente de la geometría.',
            en: 'Every field near the tip has the same $1/\\sqrt{r}$ shape; the only thing that changes between cases is the **coefficient** $K_I$. That is why a single number completely characterises the crack-tip state, whatever the geometry.',
          },
          vars: [
            { sym: 'K_I', desc: { es: 'Factor de intensidad de esfuerzos en Modo I', en: 'Mode I stress intensity factor' }, unit: '\\mathrm{Pa\\sqrt{m}}' },
            {
              sym: 'Y',
              desc: {
                es: 'Factor geométrico adimensional: 1.0 grieta central en placa infinita, 1.12 grieta de borde, $\\approx 0.73$ semielíptica superficial',
                en: 'Dimensionless geometry factor: 1.0 central crack in an infinite plate, 1.12 edge crack, $\\approx 0.73$ semi-elliptical surface crack',
              },
              unit: '-',
            },
            { sym: 'a', desc: { es: 'Longitud de grieta (semilongitud si es central)', en: 'Crack length (half-length if central)' }, unit: '\\mathrm{m}' },
            { sym: 'r', desc: { es: 'Distancia a la punta de la grieta', en: 'Distance from the crack tip' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El criterio de fallo es entonces trivialmente simple: la rotura frágil ocurre cuando $K_I$ alcanza un valor crítico del material, la **tenacidad a fractura** $K_{IC}$. De ahí sale el tamaño crítico de grieta, que es el número que define la seguridad de una estructura agrietada:',
            en: 'The failure criterion is then trivially simple: brittle fracture occurs when $K_I$ reaches a material critical value, the **fracture toughness** $K_{IC}$. From that comes the critical crack size, the number that defines the safety of a cracked structure:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-critical-crack',
          name: { es: 'Tamaño crítico de grieta', en: 'Critical crack size' },
          tex: 'a_c = \\frac{1}{\\pi}\\left(\\frac{K_{IC}}{Y\\,\\sigma_{\\max}}\\right)^{\\!2}',
          tags: ['fracture', 'design', 'inspection'],
          caption: {
            es: 'Fíjate en el cuadrado: **duplicar el esfuerzo divide por cuatro el tamaño crítico de grieta**. Y en que $a_c$ depende de la tenacidad, no de la resistencia - un acero de alta resistencia suele tener baja tenacidad, y tolera grietas mucho más pequeñas.',
            en: 'Note the square: **doubling the stress quarters the critical crack size**. And note that $a_c$ depends on toughness, not strength - a high-strength steel usually has low toughness and tolerates far smaller cracks.',
          },
          vars: [
            { sym: 'K_{IC}', desc: { es: 'Tenacidad a fractura en deformación plana', en: 'Plane-strain fracture toughness' }, unit: '\\mathrm{Pa\\sqrt{m}}' },
            { sym: 'a_c', desc: { es: 'Longitud crítica de grieta', en: 'Critical crack length' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: '$K_{IC}$ [MPa·√m]', en: '$K_{IC}$ [MPa·√m]' },
            { es: '$a_c$ a 200 MPa, $Y=1.12$', en: '$a_c$ at 200 MPa, $Y=1.12$' },
          ],
          rows: [
            [{ es: 'Acero estructural dúctil', en: 'Ductile structural steel' }, { es: '100 – 150', en: '100 – 150' }, { es: '63 – 143 mm', en: '63 – 143 mm' }],
            [{ es: 'Acero de alta resistencia (4340)', en: 'High-strength steel (4340)' }, { es: '50 – 60', en: '50 – 60' }, { es: '16 – 23 mm', en: '16 – 23 mm' }],
            [{ es: 'Aluminio 7075-T6', en: 'Aluminium 7075-T6' }, { es: '24', en: '24' }, { es: '3.7 mm', en: '3.7 mm' }],
            [{ es: 'Titanio Ti-6Al-4V', en: 'Titanium Ti-6Al-4V' }, { es: '75', en: '75' }, { es: '36 mm', en: '36 mm' }],
            [{ es: 'Cerámica, vidrio', en: 'Ceramic, glass' }, { es: '0.7 – 5', en: '0.7 – 5' }, { es: '< 0.2 mm', en: '< 0.2 mm' }],
          ],
          caption: {
            es: 'Compara la tercera fila con la primera: una grieta de 4 mm en aluminio 7075 es catastrófica, mientras que un acero dúctil tolera 10 cm. **Ésta es la razón de que el acero de alta resistencia no siempre sea la mejor opción**, aunque el cálculo estático diga lo contrario.',
            en: 'Compare the third row with the first: a 4 mm crack in 7075 aluminium is catastrophic, while ductile steel tolerates 10 cm. **This is why high-strength steel is not always the better choice**, whatever the static calculation says.',
          },
        },

        { kind: 'h', text: { es: 'La ley de Paris: cómo crece la grieta', en: 'Paris’s law: how the crack grows' } },
        {
          kind: 'p',
          text: {
            es: 'Bajo carga cíclica, la grieta avanza un poquito en cada ciclo. Paris y Erdogan descubrieron en 1963 que esa velocidad depende únicamente del **rango** del factor de intensidad, con otra ley potencial:',
            en: 'Under cyclic load the crack advances a little each cycle. Paris and Erdogan found in 1963 that this rate depends only on the **range** of the intensity factor, through another power law:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-paris-law',
          name: { es: 'Ley de Paris', en: 'Paris’s law' },
          tex: '\\frac{\\dd a}{\\dd N} = C\\,(\\Delta K)^{m}, \\qquad \\Delta K = Y\\,\\Delta\\sigma\\,\\sqrt{\\pi a}',
          tags: ['fracture', 'fatigue', 'crack-growth'],
          caption: {
            es: 'Para aceros ferrítico-perlíticos, $m \\approx 3$ y $C \\approx 6.9\\times10^{-12}$ (con $\\dd a/\\dd N$ en m/ciclo y $\\Delta K$ en MPa·√m). Como $\\Delta K$ crece con $\\sqrt{a}$, el crecimiento se **acelera**: la última mitad de la vida de propagación ocurre en los últimos milímetros.',
            en: 'For ferritic-pearlitic steels, $m \\approx 3$ and $C \\approx 6.9\\times10^{-12}$ (with $\\dd a/\\dd N$ in m/cycle and $\\Delta K$ in MPa·√m). Since $\\Delta K$ grows as $\\sqrt{a}$, growth **accelerates**: the last half of the propagation life happens in the final few millimetres.',
          },
          vars: [
            { sym: 'C,\\ m', desc: { es: 'Constantes del material medidas en ensayo de propagación', en: 'Material constants measured in a growth test' }, unit: '-' },
            { sym: '\\Delta K', desc: { es: 'Rango del factor de intensidad en el ciclo', en: 'Range of the intensity factor over the cycle' }, unit: '\\mathrm{Pa\\sqrt{m}}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La ley de Paris solo describe la región central - en escala log-log, la recta intermedia de una curva con forma de S. Fuera de ella hay dos regímenes con sus propios umbrales:',
            en: 'Paris’s law describes only the central region - on log-log axes, the straight middle of an S-shaped curve. Outside it lie two regimes with their own thresholds:',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Región I - umbral.** Por debajo de $\\Delta K_{th}$ (≈ 5–7 MPa·√m en aceros a $R=0$) la grieta **no crece**. Es el equivalente en mecánica de fractura del límite de fatiga, y es lo que permite que una estructura con defectos pequeños tenga vida indefinida.',
              en: '**Region I - threshold.** Below $\\Delta K_{th}$ (≈ 5–7 MPa·√m in steels at $R=0$) the crack **does not grow**. It is fracture mechanics’ equivalent of the endurance limit, and it is what lets a structure with small defects last indefinitely.',
            },
            {
              es: '**Región II - Paris.** Crecimiento estable y predecible. Es donde transcurre casi toda la vida de propagación y donde se hacen los cálculos.',
              en: '**Region II - Paris.** Stable, predictable growth. Almost all of the propagation life happens here, and it is where the calculations are done.',
            },
            {
              es: '**Región III - inestabilidad.** Al acercarse $K_{\\max}$ a $K_{IC}$ la velocidad se dispara y la rotura es inminente. Dura muy pocos ciclos.',
              en: '**Region III - instability.** As $K_{\\max}$ approaches $K_{IC}$ the rate explodes and fracture is imminent. It lasts very few cycles.',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Integrando la ley de Paris entre el tamaño inicial detectable y el crítico se obtiene la vida remanente. Para $m \\ne 2$ y $Y$ aproximadamente constante, la integral es cerrada:',
            en: 'Integrating Paris’s law between the detectable initial size and the critical one gives the remaining life. For $m \\ne 2$ and roughly constant $Y$, the integral is closed-form:',
          },
        },
        {
          kind: 'math',
          id: 'fatig-paris-integrated',
          name: { es: 'Vida de propagación integrada', en: 'Integrated propagation life' },
          tex: 'N_p = \\frac{2}{(m-2)\\,C\\,\\left(Y\\Delta\\sigma\\sqrt{\\pi}\\right)^{m}}\\left[\\frac{1}{a_i^{(m-2)/2}} - \\frac{1}{a_c^{(m-2)/2}}\\right] \\;\\xrightarrow{\\ m=3\\ }\\; \\frac{2}{C\\left(Y\\Delta\\sigma\\right)^3 \\pi^{3/2}}\\left[\\frac{1}{\\sqrt{a_i}} - \\frac{1}{\\sqrt{a_c}}\\right]',
          tags: ['fracture', 'fatigue', 'crack-growth', 'inspection'],
          caption: {
            es: 'La vida depende sobre todo de $a_i$, el tamaño **inicial**, y muy poco de $a_c$. Por eso en tolerancia al daño se invierte tanto en mejorar la capacidad de detección de la inspección: reducir $a_i$ de 5 a 2 mm casi duplica la vida remanente.',
            en: 'Life depends mostly on $a_i$, the **initial** size, and very little on $a_c$. That is why damage tolerance invests so heavily in better inspection detection: cutting $a_i$ from 5 to 2 mm nearly doubles the remaining life.',
          },
          vars: [
            { sym: 'N_p', desc: { es: 'Ciclos de propagación hasta la rotura', en: 'Propagation cycles to fracture' }, unit: '-' },
            { sym: 'a_i', desc: { es: 'Tamaño inicial de grieta (el límite de detección de la inspección)', en: 'Initial crack size (the inspection detection limit)' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'La malla en la punta de grieta', en: 'Meshing at the crack tip' },
          text: {
            es: 'Si modelas una grieta en elementos finitos, no intentes capturar el esfuerzo refinando: **diverge, y nunca convergerá**. Lo que se hace es extraer $K$ por métodos energéticos - la integral $J$ o la técnica de cierre virtual de grieta - que convergen rápido y son insensibles a la malla. Para mejorar la representación local se usan **elementos singulares** (*quarter-point*), con los nodos intermedios desplazados a un cuarto del lado, que reproducen exactamente la singularidad $1/\\sqrt{r}$.',
            en: 'If you model a crack in finite elements, do not try to capture the stress by refining: **it diverges and will never converge**. What you do is extract $K$ by energy methods - the $J$-integral or virtual crack closure - which converge fast and are mesh-insensitive. To improve the local representation, **quarter-point singular elements** are used, with mid-side nodes shifted to one quarter of the edge, reproducing the $1/\\sqrt{r}$ singularity exactly.',
          },
        },
        { kind: 'h', text: { es: 'Hasta dónde vale la mecánica de fractura elástica', en: 'How far linear elastic fracture mechanics holds' } },
        {
          kind: 'p',
          text: {
            es: 'Todo lo anterior supone material elástico. Pero el esfuerzo en la punta no es infinito en la realidad: el material plastifica en una pequeña zona. La mecánica de fractura **elástico-lineal** (MFEL) sigue siendo válida mientras esa zona sea pequeña frente a todas las dimensiones del problema - condición de *plasticidad confinada*.',
            en: 'All of the above assumes elastic material. But the tip stress is not infinite in reality: the material yields in a small zone. **Linear elastic** fracture mechanics (LEFM) remains valid as long as that zone is small compared with every dimension of the problem - the *small-scale yielding* condition.',
          },
        },
        {
          kind: 'math',
          id: 'fatig-plastic-zone',
          name: { es: 'Tamaño de la zona plástica y validez de la MFEL', en: 'Plastic zone size and LEFM validity' },
          tex: 'r_p = \\frac{1}{2\\pi}\\left(\\frac{K_I}{\\sigma_y}\\right)^{\\!2} \\qquad\\text{válida si}\\qquad B,\\ a,\\ (W-a) \\;\\ge\\; 2.5\\left(\\frac{K_{IC}}{\\sigma_y}\\right)^{\\!2}',
          tags: ['fracture', 'plasticity', 'validity'],
          caption: {
            es: 'El criterio de la ASTM E399. Para un acero dúctil con $K_{IC}=150$ MPa·√m y $\\sigma_y = 350$ MPa exige un espesor de **460 mm** - por eso el $K_{IC}$ de los aceros dúctiles casi nunca se mide de verdad, y se recurre a la integral $J$ o al CTOD.',
            en: 'The ASTM E399 criterion. For a ductile steel with $K_{IC}=150$ MPa·√m and $\\sigma_y = 350$ MPa it demands a thickness of **460 mm** - which is why the $K_{IC}$ of ductile steels is almost never genuinely measured, and the $J$-integral or CTOD is used instead.',
          },
          vars: [
            { sym: 'r_p', desc: { es: 'Radio de la zona plástica en la punta', en: 'Plastic zone radius at the tip' }, unit: '\\mathrm{m}' },
            { sym: 'B,\\ W', desc: { es: 'Espesor y anchura del componente', en: 'Component thickness and width' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El espesor cambia la tenacidad', en: 'Thickness changes the toughness' },
          text: {
            es: 'La tenacidad **no es una constante del material a secas**: depende del estado tensional. En una chapa fina domina la tensión plana, la zona plástica es grande y la tenacidad aparente es alta; al aumentar el espesor se pasa a deformación plana, la plasticidad queda confinada y la tenacidad **cae** hasta un valor mínimo, que es el $K_{IC}$ tabulado. Por eso una chapa de 3 mm tolera mucho mejor una grieta que la misma aleación en 50 mm de espesor, y por eso los valores de catálogo son siempre el caso desfavorable.',
            en: 'Toughness **is not simply a material constant**: it depends on the stress state. In thin sheet, plane stress dominates, the plastic zone is large and apparent toughness is high; as thickness grows you move to plane strain, plasticity becomes confined and toughness **falls** to a minimum - the tabulated $K_{IC}$. That is why a 3 mm sheet tolerates a crack far better than the same alloy at 50 mm, and why catalogue values are always the unfavourable case.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Cómo encaja todo el módulo', en: 'How the whole module fits together' },
          text: {
            es: 'Vida total = **iniciación** + **propagación**. En componentes pulidos y poco cargados, la iniciación es el 90 % de la vida y se calcula con S-N o deformación-vida. En estructuras soldadas, grandes o con defectos de fabricación, la iniciación es prácticamente cero - la grieta ya está ahí - y toda la vida es propagación, que se calcula con Paris. Saber en cuál de los dos mundos estás es la primera decisión de cualquier análisis de durabilidad.',
            en: 'Total life = **initiation** + **propagation**. In polished, lightly loaded components, initiation is 90 % of life and is computed with S-N or strain-life. In welded, large or defect-bearing structures, initiation is essentially zero - the crack is already there - and all of life is propagation, computed with Paris. Knowing which of those two worlds you are in is the first decision of any durability analysis.',
          },
        },
      ],
    },
  ],
}
