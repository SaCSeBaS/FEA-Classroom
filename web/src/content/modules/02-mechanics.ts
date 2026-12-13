import type { Module } from '../types'

export const mechanics: Module = {
  id: 'mechanics',
  track: 'reference',
  number: 2,
  icon: 'mechanics',
  title: { es: 'Mecánica de sólidos', en: 'Solid mechanics' },
  summary: {
    es: 'Esfuerzo, deformación y la relación entre ambos. Es la física que el solver resuelve y el lenguaje en el que lee sus resultados.',
    en: 'Stress, strain, and the relation between them. This is the physics the solver solves, and the language its results are written in.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'stress-tensor',
      minutes: 16,
      title: { es: 'Esfuerzo y el tensor de esfuerzos', en: 'Stress and the stress tensor' },
      summary: {
        es: 'Por qué un número no basta para describir el estado de un punto, qué significan las nueve componentes y de dónde salen los esfuerzos principales.',
        en: 'Why one number cannot describe the state at a point, what the nine components mean, and where principal stresses come from.',
      },
      objectives: [
        { es: 'Construir el tensor de esfuerzos a partir del vector tracción.', en: 'Build the stress tensor from the traction vector.' },
        { es: 'Justificar por qué el tensor de Cauchy es simétrico.', en: 'Justify why the Cauchy tensor is symmetric.' },
        { es: 'Calcular esfuerzos principales e invariantes.', en: 'Compute principal stresses and invariants.' },
        { es: 'Separar la parte hidrostática de la desviadora y decir qué hace cada una.', en: 'Split the hydrostatic from the deviatoric part and say what each one does.' },
      ],
      keyTerms: ['stress', 'cauchy-stress-tensor', 'principal-stress', 'deviatoric-stress'],
      exercises: ['ex-mech-principal-stresses'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'En resistencia de materiales aprendiste $\\sigma = P/A$ y pasaste página. Esa fórmula esconde una decisión: **elegiste un plano**, el perpendicular al eje, y calculaste la fuerza por unidad de área sobre *ese* plano. Si cortas la misma barra con un plano a 45°, el mismo estado interno te da un esfuerzo normal distinto y, además, cortante.',
            en: 'In strength of materials you learned $\\sigma = P/A$ and moved on. That formula hides a decision: **you picked a plane** - the one perpendicular to the axis - and computed force per unit area on *that* plane. Cut the same bar at 45° and the very same internal state gives you a different normal stress, plus shear.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El esfuerzo en un punto no es un número, ni siquiera un vector: es un objeto que, dado cualquier plano, te devuelve la fuerza por unidad de área que actúa sobre él. Ese objeto es el **tensor de esfuerzos de Cauchy**, y es lo que el solver guarda en cada punto de integración de cada elemento.',
            en: 'Stress at a point is not a number, nor even a vector: it is an object that, given any plane, hands you back the force per unit area acting on it. That object is the **Cauchy stress tensor**, and it is what the solver stores at every integration point of every element.',
          },
        },

        { kind: 'h', text: { es: 'El postulado de Cauchy', en: 'Cauchy’s postulate' } },
        {
          kind: 'p',
          text: {
            es: 'Corta mentalmente el cuerpo por un plano cuya normal exterior es $\\mathbf{n}$. Sobre el área cortada aparece una fuerza distribuida: el **vector tracción** $\\mathbf{t}$. Cauchy demostró que la dependencia de $\\mathbf{t}$ con $\\mathbf{n}$ es **lineal**, y esa linealidad es exactamente lo que define el tensor.',
            en: 'Cut the body mentally along a plane whose outward normal is $\\mathbf{n}$. A distributed force appears on the cut area: the **traction vector** $\\mathbf{t}$. Cauchy proved that the dependence of $\\mathbf{t}$ on $\\mathbf{n}$ is **linear**, and that linearity is precisely what defines the tensor.',
          },
        },
        {
          kind: 'math',
          id: 'mech-traction-vector',
          name: { es: 'Fórmula de Cauchy (vector tracción)', en: 'Cauchy’s formula (traction vector)' },
          tex: '\\mathbf{t}(\\mathbf{n}) = \\boldsymbol{\\sigma} \\cdot \\mathbf{n} \\qquad t_i = \\sigma_{ij} n_j',
          tags: ['stress', 'tensor', 'elasticity'],
          caption: {
            es: 'Un solo tensor contiene la información de **infinitos** planos. Dale una normal y te devuelve la tracción sobre ese plano.',
            en: 'A single tensor holds the information of **infinitely many** planes. Hand it a normal and it returns the traction on that plane.',
          },
          vars: [
            { sym: '\\mathbf{t}', desc: { es: 'Vector tracción sobre el plano de normal $\\mathbf{n}$', en: 'Traction vector on the plane with normal $\\mathbf{n}$' }, unit: '\\mathrm{Pa}' },
            { sym: '\\boldsymbol{\\sigma}', desc: { es: 'Tensor de esfuerzos de Cauchy', en: 'Cauchy stress tensor' }, unit: '\\mathrm{Pa}' },
            { sym: '\\mathbf{n}', desc: { es: 'Normal unitaria exterior al plano de corte', en: 'Outward unit normal of the cutting plane' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'La tracción **no** es en general paralela a la normal. Esa es toda la diferencia entre $\\sigma = P/A$ y la mecánica del continuo: la fuerza sobre un plano puede tener componente normal y componente tangencial a la vez.',
            en: 'The traction is **not** generally parallel to the normal. That is the whole difference between $\\sigma = P/A$ and continuum mechanics: the force on a plane can have a normal and a tangential component at the same time.',
          },
        },

        { kind: 'h', text: { es: 'Las nueve componentes', en: 'The nine components' } },
        {
          kind: 'p',
          text: {
            es: 'Aplica la fórmula a los tres planos coordenados y obtienes las nueve componentes. La notación es universal: el **primer** índice dice sobre qué plano actúa (por su normal), el **segundo** en qué dirección apunta.',
            en: 'Apply the formula to the three coordinate planes and you get the nine components. The notation is universal: the **first** index says which plane it acts on (by its normal), the **second** says which direction it points.',
          },
        },
        { kind: 'figure', diagram: 'stress-cube', caption: {
          es: 'Cada cara visible del cubo elemental lleva un esfuerzo normal y dos cortantes. Las caras ocultas llevan las mismas componentes en sentido contrario - eso es equilibrio de fuerzas.',
          en: 'Each visible face of the elemental cube carries one normal and two shear stresses. The hidden faces carry the same components with opposite sense - that is force equilibrium.',
        } },
        {
          kind: 'math',
          id: 'mech-stress-tensor',
          name: { es: 'Tensor de esfuerzos de Cauchy', en: 'Cauchy stress tensor' },
          tex: '\\boldsymbol{\\sigma} = \\begin{bmatrix} \\sigma_{xx} & \\tau_{xy} & \\tau_{xz} \\\\ \\tau_{yx} & \\sigma_{yy} & \\tau_{yz} \\\\ \\tau_{zx} & \\tau_{zy} & \\sigma_{zz} \\end{bmatrix}',
          tags: ['stress', 'tensor', 'elasticity'],
          caption: {
            es: 'Diagonal: esfuerzos **normales** (tracción positiva, compresión negativa). Fuera de la diagonal: esfuerzos **cortantes**.',
            en: 'Diagonal: **normal** stresses (tension positive, compression negative). Off-diagonal: **shear** stresses.',
          },
          vars: [
            { sym: '\\sigma_{xx}', desc: { es: 'Esfuerzo normal sobre el plano de normal $x$, en dirección $x$', en: 'Normal stress on the plane with normal $x$, acting along $x$' }, unit: '\\mathrm{Pa}' },
            { sym: '\\tau_{xy}', desc: { es: 'Esfuerzo cortante sobre el plano de normal $x$, en dirección $y$', en: 'Shear stress on the plane with normal $x$, acting along $y$' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Signo.** Tracción positiva, compresión negativa. En geotecnia la convención es la contraria - si abres un software de suelos, revísalo antes de interpretar nada.',
              en: '**Sign.** Tension positive, compression negative. Geotechnics uses the opposite convention - if you open a soil-mechanics package, check it before interpreting anything.',
            },
            {
              es: '**Unidades.** Pascales. En la práctica MPa, que es $\\mathrm{N/mm^2}$: por eso casi todo el mundo modela en milímetros y newtons.',
              en: '**Units.** Pascals. In practice MPa, which is $\\mathrm{N/mm^2}$: that’s why almost everyone models in millimetres and newtons.',
            },
            {
              es: '**Dependencia del sistema de referencia.** Las nueve componentes cambian si giras los ejes. El estado físico no. Esto es exactamente lo que resuelven los esfuerzos principales.',
              en: '**Frame dependence.** All nine components change if you rotate the axes. The physical state does not. That is exactly what principal stresses resolve.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Por qué es simétrico', en: 'Why it is symmetric' } },
        {
          kind: 'p',
          text: {
            es: 'Toma el cubo elemental y plantea equilibrio de **momentos** respecto a su eje $z$. Los cortantes $\\tau_{xy}$ actúan en las dos caras $x$ formando un par; los $\\tau_{yx}$ hacen lo mismo en las caras $y$, en sentido contrario. Para que el cubo no gire con aceleración angular infinita cuando su tamaño tiende a cero, los dos pares tienen que cancelarse.',
            en: 'Take the elemental cube and write **moment** equilibrium about its $z$ axis. The $\\tau_{xy}$ shears act on the two $x$ faces as a couple; the $\\tau_{yx}$ do the same on the $y$ faces, in the opposite sense. For the cube not to spin with unbounded angular acceleration as its size goes to zero, the two couples must cancel.',
          },
        },
        {
          kind: 'math',
          id: 'mech-stress-symmetry',
          name: { es: 'Simetría del tensor de esfuerzos', en: 'Symmetry of the stress tensor' },
          tex: '\\tau_{xy} = \\tau_{yx}, \\quad \\tau_{yz} = \\tau_{zy}, \\quad \\tau_{zx} = \\tau_{xz} \\quad \\Longleftrightarrow \\quad \\boldsymbol{\\sigma} = \\boldsymbol{\\sigma}\\T',
          tags: ['stress', 'tensor', 'equilibrium'],
          caption: {
            es: 'Consecuencia del equilibrio de momentos. De nueve componentes quedan **seis** independientes.',
            en: 'A consequence of moment equilibrium. Of nine components, **six** remain independent.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Seis números, no nueve', en: 'Six numbers, not nine' },
          text: {
            es: 'Esta simetría tiene consecuencias prácticas inmediatas: el solver guarda seis componentes por punto de integración en lugar de nueve, la matriz constitutiva es $6\\times6$ y no $9\\times9$, y la matriz de rigidez global sale simétrica. Toda la economía del MEF en elasticidad cuelga de aquí.',
            en: 'This symmetry has immediate practical consequences: the solver stores six components per integration point instead of nine, the constitutive matrix is $6\\times6$ rather than $9\\times9$, and the global stiffness matrix comes out symmetric. The whole economy of FEM in elasticity hangs on this.',
          },
        },

        { kind: 'h', text: { es: 'Esfuerzos principales', en: 'Principal stresses' } },
        {
          kind: 'p',
          text: {
            es: 'Si las componentes cambian con la orientación de los ejes, ¿qué es lo que de verdad caracteriza al estado? La pregunta correcta es: **¿existe alguna orientación en la que los cortantes desaparezcan?** La respuesta es sí, siempre, y es un problema de valores propios.',
            en: 'If the components change with the orientation of the axes, what actually characterises the state? The right question is: **is there an orientation in which the shears vanish?** The answer is yes, always, and it is an eigenvalue problem.',
          },
        },
        {
          kind: 'math',
          id: 'mech-principal-stresses',
          name: { es: 'Problema de esfuerzos principales', en: 'Principal stress problem' },
          tex: '(\\boldsymbol{\\sigma} - \\sigma\\,\\mathbf{I})\\,\\mathbf{n} = \\mathbf{0} \\quad\\Longrightarrow\\quad \\sigma^3 - I_1\\sigma^2 + I_2\\sigma - I_3 = 0',
          tags: ['stress', 'principal', 'eigenvalue'],
          caption: {
            es: 'Las tres raíces son $\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$, los **esfuerzos principales**. Sus direcciones propias son mutuamente ortogonales porque el tensor es simétrico.',
            en: 'The three roots are $\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$, the **principal stresses**. Their eigenvectors are mutually orthogonal because the tensor is symmetric.',
          },
          vars: [
            { sym: '\\sigma_1', desc: { es: 'Esfuerzo principal máximo - gobierna la fractura frágil', en: 'Maximum principal stress - governs brittle fracture' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma_3', desc: { es: 'Esfuerzo principal mínimo (el más compresivo)', en: 'Minimum principal stress (the most compressive)' }, unit: '\\mathrm{Pa}' },
            { sym: '\\mathbf{n}', desc: { es: 'Dirección principal: el plano sobre el que no hay cortante', en: 'Principal direction: the plane on which there is no shear' }, unit: '-' },
          ],
        },
        {
          kind: 'math',
          id: 'mech-stress-invariants',
          name: { es: 'Invariantes del tensor de esfuerzos', en: 'Stress tensor invariants' },
          tex: 'I_1 = \\operatorname{tr}\\boldsymbol{\\sigma} = \\sigma_{xx}+\\sigma_{yy}+\\sigma_{zz}, \\qquad I_2 = \\tfrac{1}{2}\\!\\left(I_1^2 - \\operatorname{tr}\\boldsymbol{\\sigma}^2\\right), \\qquad I_3 = \\det\\boldsymbol{\\sigma}',
          tags: ['stress', 'invariant', 'tensor'],
          caption: {
            es: 'No cambian al girar los ejes. Por eso cualquier criterio de falla serio se escribe con invariantes: un material no sabe cómo orientaste tu CAD.',
            en: 'They do not change when the axes rotate. That is why any serious failure criterion is written with invariants: a material has no idea how you oriented your CAD.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'En 2D hay fórmula cerrada', en: 'In 2-D there is a closed form' },
          text: {
            es: 'Para un estado plano no hace falta resolver la cúbica: $\\sigma_{1,2} = \\frac{\\sigma_x+\\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}$. Es la expresión que usarás a mano para verificar lo que te devuelve el post-procesador - y es el círculo de Mohr escrito con letras.',
            en: 'For a plane state you don’t need the cubic: $\\sigma_{1,2} = \\frac{\\sigma_x+\\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}$. This is what you’ll use by hand to check what the post-processor reports - and it is Mohr’s circle written with letters.',
          },
        },

        { kind: 'h', text: { es: 'Hidrostático y desviador', en: 'Hydrostatic and deviatoric' } },
        {
          kind: 'p',
          text: {
            es: 'Hay una separación del tensor que lo explica casi todo sobre plasticidad y sobre criterios de falla. Cualquier estado de esfuerzos se descompone en una parte que **cambia el volumen** y otra que **cambia la forma**.',
            en: 'There is one split of the tensor that explains almost everything about plasticity and failure criteria. Any stress state decomposes into a part that **changes volume** and a part that **changes shape**.',
          },
        },
        {
          kind: 'math',
          id: 'mech-deviatoric-split',
          name: { es: 'Descomposición hidrostática–desviadora', en: 'Hydrostatic–deviatoric decomposition' },
          tex: '\\boldsymbol{\\sigma} = \\underbrace{\\sigma_m \\mathbf{I}}_{\\text{hidrostático}} + \\underbrace{\\mathbf{s}}_{\\text{desviador}}, \\qquad \\sigma_m = \\frac{I_1}{3} = \\frac{\\sigma_{xx}+\\sigma_{yy}+\\sigma_{zz}}{3}',
          tags: ['stress', 'deviatoric', 'plasticity'],
          caption: {
            es: 'La parte hidrostática es una presión pura: comprime sin distorsionar. La desviadora $\\mathbf{s}$ distorsiona sin cambiar el volumen, y es la responsable de la fluencia de los metales.',
            en: 'The hydrostatic part is a pure pressure: it compresses without distorting. The deviatoric part $\\mathbf{s}$ distorts without changing volume, and it is what makes metals yield.',
          },
          vars: [
            { sym: '\\sigma_m', desc: { es: 'Esfuerzo medio o hidrostático', en: 'Mean or hydrostatic stress' }, unit: '\\mathrm{Pa}' },
            { sym: '\\mathbf{s}', desc: { es: 'Tensor desviador, $\\mathbf{s} = \\boldsymbol{\\sigma} - \\sigma_m\\mathbf{I}$, con traza nula', en: 'Deviatoric tensor, $\\mathbf{s} = \\boldsymbol{\\sigma} - \\sigma_m\\mathbf{I}$, with zero trace' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El dato experimental que justifica todo esto: somete un acero a 10 000 bar de presión hidrostática y **no plastifica**, solo se comprime elásticamente. Aplícale una fracción de esa magnitud en corte y fluye de inmediato. Los metales dúctiles fluyen por distorsión, no por presión. De ahí sale von Mises, que veremos en la [cuarta sesión](/learn/mechanics/failure-criteria).',
            en: 'The experimental fact behind all of this: squeeze a steel at 10,000 bar of hydrostatic pressure and it **will not yield** - it just compresses elastically. Apply a fraction of that in shear and it yields immediately. Ductile metals yield by distortion, not by pressure. That is where von Mises comes from, and we get to it in the [fourth session](/learn/mechanics/failure-criteria).',
          },
        },

        { kind: 'h', text: { es: 'Qué de todo esto te muestra el software', en: 'Which of these the software shows you' } },
        {
          kind: 'table',
          head: [
            { es: 'Resultado', en: 'Result' },
            { es: 'Qué es', en: 'What it is' },
            { es: 'Cuándo mirarlo', en: 'When to look at it' },
          ],
          rows: [
            [
              { es: 'von Mises', en: 'von Mises' },
              { es: 'Escalar derivado del desviador', en: 'A scalar derived from the deviator' },
              { es: 'Metales dúctiles - el contorno por defecto', en: 'Ductile metals - the default contour' },
            ],
            [
              { es: 'Máximo principal $\\sigma_1$', en: 'Max principal $\\sigma_1$' },
              { es: 'Mayor valor propio del tensor', en: 'Largest eigenvalue of the tensor' },
              { es: 'Frágiles, fundición, hormigón, fatiga, dirección de grieta', en: 'Brittle, cast iron, concrete, fatigue, crack direction' },
            ],
            [
              { es: 'Mínimo principal $\\sigma_3$', en: 'Min principal $\\sigma_3$' },
              { es: 'Menor valor propio (el más compresivo)', en: 'Smallest eigenvalue (most compressive)' },
              { es: 'Aplastamiento, contacto, hormigón en compresión', en: 'Crushing, contact, concrete in compression' },
            ],
            [
              { es: 'Cortante máximo', en: 'Max shear' },
              { es: '$(\\sigma_1-\\sigma_3)/2$', en: '$(\\sigma_1-\\sigma_3)/2$' },
              { es: 'Criterio de Tresca, bandas de deslizamiento', en: 'Tresca criterion, slip bands' },
            ],
            [
              { es: 'Componentes $\\sigma_{xx}, \\tau_{xy}, \\dots$', en: 'Components $\\sigma_{xx}, \\tau_{xy}, \\dots$' },
              { es: 'El tensor en los ejes globales', en: 'The tensor in the global axes' },
              { es: 'Comparar con un cálculo a mano o con una galga', en: 'Comparing against a hand calculation or a strain gauge' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El esfuerzo nodal es un promedio', en: 'Nodal stress is an average' },
          text: {
            es: 'El solver calcula los esfuerzos en los **puntos de integración**, dentro del elemento, no en los nodos. Lo que ves en pantalla está extrapolado a los nodos y promediado entre los elementos que comparten cada nodo. Si la diferencia entre el valor promediado y el no promediado es grande, tu malla **no** ha convergido: es el indicador de error más barato que tienes, y lo usamos sistemáticamente en el Módulo 5.',
            en: 'The solver computes stresses at the **integration points** inside the element, not at the nodes. What you see on screen has been extrapolated to the nodes and averaged across the elements sharing each node. If averaged and unaveraged values differ a lot, your mesh has **not** converged: it is the cheapest error indicator you have, and we use it systematically in Module 5.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'El tensor de esfuerzos describe las fuerzas internas. Falta la otra mitad: cómo se mueve y se distorsiona el material. Esa es la [siguiente sesión](/learn/mechanics/strain-tensor).',
            en: 'The stress tensor describes internal forces. The other half is still missing: how the material moves and distorts. That is the [next session](/learn/mechanics/strain-tensor).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'strain-tensor',
      minutes: 14,
      title: { es: 'Deformación y el tensor de deformaciones', en: 'Strain and the strain tensor' },
      summary: {
        es: 'Del campo de desplazamientos al tensor de deformaciones, y el factor 2 entre la deformación cortante ingenieril y la tensorial que causa más errores de los que debería.',
        en: 'From the displacement field to the strain tensor - and the factor of 2 between engineering and tensorial shear strain that causes more errors than it should.',
      },
      objectives: [
        { es: 'Derivar las componentes de deformación a partir del campo de desplazamientos.', en: 'Derive the strain components from the displacement field.' },
        { es: 'Distinguir deformación cortante ingenieril de tensorial y saber cuál usa tu software.', en: 'Tell engineering from tensorial shear strain and know which one your software uses.' },
        { es: 'Explicar la notación de Voigt y por qué existe.', en: 'Explain Voigt notation and why it exists.' },
        { es: 'Reconocer cuándo la hipótesis de pequeñas deformaciones deja de valer.', en: 'Recognise when the small-strain assumption stops holding.' },
      ],
      keyTerms: ['strain', 'engineering-shear-strain', 'principal-stress'],
      exercises: ['ex-mech-strain-rosette'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'La incógnita primaria del MEF no es el esfuerzo: es el **desplazamiento**. El solver resuelve $[K]\\{u\\}=\\{F\\}$ y obtiene un campo $\\mathbf{u}(x,y,z)$. Todo lo demás se deriva de ahí, y el primer paso de esa derivación es la deformación.',
            en: 'The primary unknown in FEM is not stress: it is **displacement**. The solver solves $[K]\\{u\\}=\\{F\\}$ and gets a field $\\mathbf{u}(x,y,z)$. Everything else is derived from it, and the first step of that derivation is strain.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'La idea clave: **el desplazamiento por sí solo no deforma nada**. Si trasladas o giras un cuerpo rígidamente, hay desplazamiento y no hay esfuerzo. Lo que deforma son las *diferencias* de desplazamiento entre puntos vecinos, es decir, las derivadas.',
            en: 'The key idea: **displacement alone does not deform anything**. Translate or rotate a body rigidly and you have displacement with no stress. What deforms is the *difference* in displacement between neighbouring points - the derivatives.',
          },
        },

        { kind: 'h', text: { es: 'El gradiente de desplazamientos y su parte simétrica', en: 'The displacement gradient and its symmetric part' } },
        {
          kind: 'p',
          text: {
            es: 'El gradiente $\\nabla\\mathbf{u}$ contiene nueve derivadas, pero mezcla dos cosas distintas: la deformación real y la rotación local del material. Separarlas es exactamente partir el gradiente en su parte simétrica y su parte antisimétrica.',
            en: 'The gradient $\\nabla\\mathbf{u}$ holds nine derivatives, but it mixes two different things: actual deformation and local material rotation. Separating them is exactly splitting the gradient into its symmetric and antisymmetric parts.',
          },
        },
        {
          kind: 'math',
          id: 'mech-strain-displacement',
          name: { es: 'Relación deformación–desplazamiento', en: 'Strain–displacement relation' },
          tex: '\\boldsymbol{\\varepsilon} = \\tfrac{1}{2}\\!\\left(\\nabla\\mathbf{u} + \\nabla\\mathbf{u}\\T\\right) \\qquad \\varepsilon_{ij} = \\frac{1}{2}\\left(\\pd{u_i}{x_j} + \\pd{u_j}{x_i}\\right)',
          tags: ['strain', 'kinematics', 'tensor'],
          caption: {
            es: 'La parte **simétrica** del gradiente es la deformación. La antisimétrica es la rotación de cuerpo rígido local, que no produce esfuerzo alguno.',
            en: 'The **symmetric** part of the gradient is strain. The antisymmetric part is local rigid-body rotation, which produces no stress at all.',
          },
          vars: [
            { sym: '\\boldsymbol{\\varepsilon}', desc: { es: 'Tensor de deformaciones infinitesimales, simétrico', en: 'Infinitesimal strain tensor, symmetric' }, unit: '-' },
            { sym: 'u_i', desc: { es: 'Componente $i$ del campo de desplazamientos', en: 'Component $i$ of the displacement field' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Esta ecuación es la que, discretizada, se convierte en la **matriz $[B]$** del elemento: $\\{\\varepsilon\\} = [B]\\{u^e\\}$. Es decir, $[B]$ no es más que la relación deformación–desplazamiento escrita con funciones de forma. Lo construiremos paso a paso en el [Módulo 3](/learn/formulation/minimum-potential-energy).',
            en: 'Discretised, this equation becomes the element’s **$[B]$ matrix**: $\\{\\varepsilon\\} = [B]\\{u^e\\}$. In other words, $[B]$ is nothing more than the strain–displacement relation written with shape functions. We build it step by step in [Module 3](/learn/formulation/minimum-potential-energy).',
          },
        },
        {
          kind: 'math',
          id: 'mech-strain-components',
          name: { es: 'Componentes de la deformación', en: 'Strain components' },
          tex: '\\varepsilon_{xx} = \\pd{u}{x}, \\quad \\varepsilon_{yy} = \\pd{v}{y}, \\quad \\varepsilon_{zz} = \\pd{w}{z}, \\qquad \\varepsilon_{xy} = \\frac{1}{2}\\left(\\pd{u}{y} + \\pd{v}{x}\\right)',
          tags: ['strain', 'kinematics'],
          caption: {
            es: 'Las normales son estiramientos relativos por unidad de longitud. Las cortantes miden el cambio del ángulo recto entre dos fibras inicialmente perpendiculares.',
            en: 'Normal strains are relative stretches per unit length. Shear strains measure the change in the right angle between two initially perpendicular fibres.',
          },
          vars: [
            { sym: 'u, v, w', desc: { es: 'Desplazamientos en $x$, $y$, $z$', en: 'Displacements along $x$, $y$, $z$' }, unit: '\\mathrm{m}' },
            { sym: '\\varepsilon_{xx}', desc: { es: 'Deformación normal: adimensional, se reporta en mm/mm o en $\\mu\\varepsilon$', en: 'Normal strain: dimensionless, reported in mm/mm or $\\mu\\varepsilon$' }, unit: '-' },
          ],
        },
        { kind: 'figure', diagram: 'strain-deformation', caption: {
          es: 'Izquierda: deformación normal, un cambio de longitud. Derecha: deformación cortante, un cambio de ángulo. Observa que la deformación cortante **tensorial** es la mitad del cambio total de ángulo.',
          en: 'Left: normal strain, a change of length. Right: shear strain, a change of angle. Note that the **tensorial** shear strain is half the total angle change.',
        } },

        { kind: 'h', text: { es: 'El factor 2 que todo el mundo olvida', en: 'The factor of 2 everybody forgets' } },
        {
          kind: 'p',
          text: {
            es: 'La ingeniería lleva doscientos años midiendo el corte como el **cambio total del ángulo recto**, $\\gamma$. El tensor, por construcción, lleva la mitad. Las dos definiciones conviven en el mismo software y en el mismo libro.',
            en: 'Engineering has spent two hundred years measuring shear as the **total change of the right angle**, $\\gamma$. The tensor, by construction, carries half of that. Both definitions live side by side in the same software and the same textbook.',
          },
        },
        {
          kind: 'math',
          id: 'mech-engineering-shear',
          name: { es: 'Deformación cortante ingenieril', en: 'Engineering shear strain' },
          tex: '\\gamma_{xy} = \\theta_1 + \\theta_2 = \\pd{u}{y} + \\pd{v}{x} = 2\\,\\varepsilon_{xy}',
          tags: ['strain', 'shear', 'convention'],
          caption: {
            es: '$\\gamma$ es lo que mide una galga y lo que aparece en $\\tau = G\\gamma$. $\\varepsilon_{xy}$ es lo que vive dentro del tensor. **Factor 2 entre ambas.**',
            en: '$\\gamma$ is what a strain gauge measures and what appears in $\\tau = G\\gamma$. $\\varepsilon_{xy}$ is what lives inside the tensor. **A factor of 2 between them.**',
          },
          vars: [
            { sym: '\\gamma_{xy}', desc: { es: 'Deformación cortante ingenieril', en: 'Engineering shear strain' }, unit: '\\mathrm{rad}' },
            { sym: '\\varepsilon_{xy}', desc: { es: 'Componente cortante del tensor', en: 'Shear component of the tensor' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Dónde muerde esto en la práctica', en: 'Where this actually bites' },
          text: {
            es: 'Si escribes la ley de Hooke en forma matricial con $\\varepsilon_{xy}$ en vez de $\\gamma_{xy}$, el término de corte de la matriz constitutiva te sale al doble y la pieza resulta el doble de rígida en torsión. Es un error silencioso: el análisis corre, converge y da un número razonable… y equivocado. **Por convención universal, la notación de Voigt usa $\\gamma$, no $\\varepsilon_{xy}$.**',
            en: 'If you write Hooke’s law in matrix form with $\\varepsilon_{xy}$ instead of $\\gamma_{xy}$, the shear term of the constitutive matrix comes out twice as large and the part ends up twice as stiff in torsion. It is a silent error: the analysis runs, converges and returns a plausible number… that is wrong. **By universal convention, Voigt notation uses $\\gamma$, not $\\varepsilon_{xy}$.**',
          },
        },

        { kind: 'h', text: { es: 'Notación de Voigt', en: 'Voigt notation' } },
        {
          kind: 'p',
          text: {
            es: 'Un tensor simétrico de 3×3 tiene seis componentes independientes. Trabajar con matrices de matrices es incómodo de programar, así que el MEF las apila en vectores de seis. Es puro pragmatismo: convierte la ley constitutiva en una multiplicación matriz–vector ordinaria.',
            en: 'A symmetric 3×3 tensor has six independent components. Working with matrices of matrices is awkward to program, so FEM stacks them into vectors of six. It is pure pragmatism: it turns the constitutive law into an ordinary matrix–vector product.',
          },
        },
        {
          kind: 'math',
          id: 'mech-voigt-vectors',
          name: { es: 'Notación de Voigt', en: 'Voigt notation' },
          tex: '\\{\\sigma\\} = \\begin{Bmatrix} \\sigma_{xx} \\\\ \\sigma_{yy} \\\\ \\sigma_{zz} \\\\ \\tau_{xy} \\\\ \\tau_{yz} \\\\ \\tau_{zx} \\end{Bmatrix}, \\qquad \\{\\varepsilon\\} = \\begin{Bmatrix} \\varepsilon_{xx} \\\\ \\varepsilon_{yy} \\\\ \\varepsilon_{zz} \\\\ \\gamma_{xy} \\\\ \\gamma_{yz} \\\\ \\gamma_{zx} \\end{Bmatrix}',
          tags: ['strain', 'stress', 'notation', 'fem'],
          caption: {
            es: 'Fíjate: el vector de deformaciones lleva $\\gamma$, el ingenieril. Con esta elección, $\\{\\sigma\\}\\T\\{\\varepsilon\\}$ es exactamente el doble de la densidad de energía de deformación, sin factores sueltos.',
            en: 'Note the strain vector carries $\\gamma$, the engineering one. With that choice, $\\{\\sigma\\}\\T\\{\\varepsilon\\}$ is exactly twice the strain energy density, with no stray factors.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Unidades.** La deformación es adimensional. Se reporta en mm/mm, en porcentaje o en **microdeformaciones** ($1\\,\\mu\\varepsilon = 10^{-6}$). Un acero en servicio ronda las 1 000 $\\mu\\varepsilon$; si tu post-procesador te muestra 0.001, es lo mismo.',
              en: '**Units.** Strain is dimensionless. It is reported in mm/mm, as a percentage, or in **microstrain** ($1\\,\\mu\\varepsilon = 10^{-6}$). A steel in service sits around 1,000 $\\mu\\varepsilon$; if your post-processor shows 0.001, that is the same number.',
            },
            {
              es: '**Es lo que mide un ensayo.** Una galga extensométrica mide deformación, nunca esfuerzo. El esfuerzo del informe de ensayo siempre está calculado a partir de una deformación y un modelo de material supuesto.',
              en: '**It is what a test measures.** A strain gauge measures strain, never stress. The stress in a test report is always computed from a strain plus an assumed material model.',
            },
            {
              es: '**Deformación principal máxima.** Igual que con los esfuerzos, el tensor de deformaciones tiene valores y direcciones propias. Son las que se usan para comparar con una roseta y para los criterios de fallo de composites.',
              en: '**Maximum principal strain.** As with stress, the strain tensor has eigenvalues and eigenvectors. They are what you compare against a rosette, and what composite failure criteria use.',
            },
            {
              es: '**Deformación plástica equivalente.** En análisis no lineal es el resultado que de verdad importa: dice cuánto se ha consumido de la ductilidad del material (Módulo 8).',
              en: '**Equivalent plastic strain.** In nonlinear analysis it is the result that actually matters: it says how much of the material’s ductility has been used up (Module 8).',
            },
          ],
        },
        {
          kind: 'math',
          id: 'mech-volumetric-strain',
          name: { es: 'Deformación volumétrica', en: 'Volumetric strain' },
          tex: '\\varepsilon_v = \\frac{\\Delta V}{V} = \\varepsilon_{xx} + \\varepsilon_{yy} + \\varepsilon_{zz} = \\operatorname{tr}\\boldsymbol{\\varepsilon}',
          tags: ['strain', 'volumetric'],
          caption: {
            es: 'La traza del tensor es el cambio relativo de volumen. Es el espejo cinemático del esfuerzo hidrostático, y la cantidad que se vuelve problemática cuando $\\nu \\to 0.5$.',
            en: 'The trace of the tensor is the relative change of volume. It is the kinematic mirror of hydrostatic stress, and the quantity that becomes troublesome as $\\nu \\to 0.5$.',
          },
        },

        { kind: 'h', text: { es: 'Pequeñas deformaciones: la hipótesis silenciosa', en: 'Small strains: the silent assumption' } },
        {
          kind: 'p',
          text: {
            es: 'La expresión $\\varepsilon = \\frac{1}{2}(\\nabla\\mathbf{u} + \\nabla\\mathbf{u}\\T)$ es una **linealización**. La medida exacta de deformación incluye un término cuadrático que hemos tirado:',
            en: 'The expression $\\varepsilon = \\frac{1}{2}(\\nabla\\mathbf{u} + \\nabla\\mathbf{u}\\T)$ is a **linearisation**. The exact strain measure includes a quadratic term we threw away:',
          },
        },
        {
          kind: 'math',
          id: 'mech-green-lagrange',
          name: { es: 'Deformación de Green–Lagrange', en: 'Green–Lagrange strain' },
          tex: 'E_{ij} = \\frac{1}{2}\\left(\\pd{u_i}{x_j} + \\pd{u_j}{x_i} + \\pd{u_k}{x_i}\\pd{u_k}{x_j}\\right)',
          tags: ['strain', 'nonlinear', 'large-deformation'],
          caption: {
            es: 'El tercer término es el que hace no lineal al problema geométrico. Despreciarlo es válido mientras los gradientes de desplazamiento sean pequeños frente a la unidad.',
            en: 'The third term is what makes the geometric problem nonlinear. Dropping it is legitimate as long as the displacement gradients are small compared with unity.',
          },
          vars: [
            { sym: 'E_{ij}', desc: { es: 'Tensor de deformación de Green–Lagrange (deformaciones finitas)', en: 'Green–Lagrange strain tensor (finite strains)' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Situación', en: 'Situation' },
            { es: 'Deformación típica', en: 'Typical strain' },
            { es: '¿Vale la teoría lineal?', en: 'Is linear theory valid?' },
          ],
          rows: [
            [
              { es: 'Acero estructural en servicio', en: 'Structural steel in service' },
              { es: '$< 0.2\\,\\%$', en: '$< 0.2\\,\\%$' },
              { es: 'Sí, con amplio margen', en: 'Yes, with plenty of margin' },
            ],
            [
              { es: 'Aluminio cerca de fluencia', en: 'Aluminium near yield' },
              { es: '$\\approx 0.5\\,\\%$', en: '$\\approx 0.5\\,\\%$' },
              { es: 'Sí para la cinemática; revisa el material', en: 'Yes for kinematics; check the material' },
            ],
            [
              { es: 'Chapa delgada que pandea o se abomba', en: 'Thin sheet buckling or bulging' },
              { es: 'Pequeña, pero con **rotaciones grandes**', en: 'Small, but with **large rotations**' },
              { es: 'No - hace falta no linealidad geométrica', en: 'No - geometric nonlinearity is needed' },
            ],
            [
              { es: 'Elastómero, junta, sello', en: 'Elastomer, gasket, seal' },
              { es: '$> 50\\,\\%$', en: '$> 50\\,\\%$' },
              { es: 'Rotundamente no (Módulo 8)', en: 'Absolutely not (Module 8)' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Deformación pequeña no implica rotación pequeña', en: 'Small strain does not mean small rotation' },
          text: {
            es: 'Es el malentendido más caro de esta sesión. Una lámina de acero puede enrollarse sobre sí misma con deformaciones de apenas el 0.1 % - pero con rotaciones de 90°. La teoría lineal predice ahí disparates, porque supone que la geometría **no cambia** al cargarse. Si tus desplazamientos son comparables al espesor de la pieza, activa gran desplazamiento.',
            en: 'This is the most expensive misunderstanding in this session. A steel strip can roll up on itself with strains of barely 0.1 % - but with rotations of 90°. Linear theory predicts nonsense there, because it assumes the geometry **does not change** under load. If your displacements are comparable to the part’s thickness, turn large displacement on.',
          },
        },

        { kind: 'h', text: { es: 'Compatibilidad', en: 'Compatibility' } },
        {
          kind: 'p',
          text: {
            es: 'Seis componentes de deformación proceden de solo tres de desplazamiento, así que no pueden ser independientes: deben satisfacer las **ecuaciones de compatibilidad**. Físicamente significan que el cuerpo deformado encaja consigo mismo, sin huecos ni solapes.',
            en: 'Six strain components come from only three displacement components, so they cannot be independent: they must satisfy the **compatibility equations**. Physically, they say the deformed body fits together with itself - no gaps, no overlaps.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Buena noticia práctica: el MEF basado en desplazamientos **cumple la compatibilidad automáticamente**, porque parte del campo $\\mathbf{u}$ y deriva. Nunca tendrás que comprobarla. Lo que el MEF *no* cumple exactamente es el equilibrio punto a punto - lo satisface solo en promedio, y por eso los esfuerzos saltan entre elementos vecinos en una malla gruesa.',
            en: 'A useful practical consequence: displacement-based FEM **satisfies compatibility automatically**, because it starts from the field $\\mathbf{u}$ and differentiates. You will never have to check it. What FEM does *not* satisfy exactly is pointwise equilibrium - it only satisfies it on average, which is why stresses jump between neighbouring elements on a coarse mesh.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Ya tenemos las fuerzas internas y la cinemática. Falta el puente entre ambas, que es donde entra el material: la [ley de Hooke generalizada](/learn/mechanics/hookes-law).',
            en: 'We now have internal forces and kinematics. What is missing is the bridge between them, and that is where the material enters: the [generalised Hooke’s law](/learn/mechanics/hookes-law).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'hookes-law',
      minutes: 16,
      title: { es: 'Relaciones constitutivas y la ley de Hooke generalizada', en: 'Constitutive relations and generalised Hooke’s law' },
      summary: {
        es: 'La matriz $[D]$ completa, de dónde salen sus coeficientes y por qué solo necesitas dos constantes para un metal - y por qué $\\nu = 0.5$ rompe el solver.',
        en: 'The full $[D]$ matrix, where its coefficients come from, why two constants are enough for a metal - and why $\\nu = 0.5$ breaks the solver.',
      },
      objectives: [
        { es: 'Escribir la ley de Hooke generalizada en forma matricial.', en: 'Write generalised Hooke’s law in matrix form.' },
        { es: 'Relacionar $E$, $\\nu$, $G$ y $K$ y saber cuáles son independientes.', en: 'Relate $E$, $\\nu$, $G$ and $K$ and know which are independent.' },
        { es: 'Identificar qué constantes exige cada clase de material.', en: 'Identify which constants each material class demands.' },
        { es: 'Anticipar los problemas numéricos de la cuasi-incompresibilidad.', en: 'Anticipate the numerical trouble of near-incompressibility.' },
      ],
      keyTerms: ['hookes-law', 'poissons-ratio', 'shear-modulus', 'constitutive-matrix'],
      exercises: ['ex-mech-hooke-3d'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El equilibrio vale para cualquier material. La cinemática también. Lo único que distingue al acero del caucho es la **relación constitutiva**: la ecuación que dice cuánto esfuerzo aparece para una deformación dada. Es la única parte del modelo que es física experimental y no matemática.',
            en: 'Equilibrium holds for any material. So does kinematics. The only thing that tells steel from rubber is the **constitutive relation**: the equation saying how much stress appears for a given strain. It is the only part of the model that is experimental physics rather than mathematics.',
          },
        },

        { kind: 'h', text: { es: 'El caso 1D, y por qué no basta', en: 'The 1-D case, and why it is not enough' } },
        {
          kind: 'math',
          id: 'mech-hooke-1d',
          name: { es: 'Ley de Hooke uniaxial', en: 'Uniaxial Hooke’s law' },
          tex: '\\sigma = E\\,\\varepsilon',
          tags: ['elasticity', 'constitutive'],
          caption: {
            es: 'Válida solo en un estado uniaxial puro. El módulo $E$ es la pendiente de la parte recta de la curva de tracción.',
            en: 'Valid only in a pure uniaxial state. The modulus $E$ is the slope of the straight portion of the tensile curve.',
          },
          vars: [
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Estira una probeta en $x$ y mídela en $y$: **se estrecha**, aunque no hayas aplicado nada en esa dirección. Ese acoplamiento es el coeficiente de Poisson, y es la razón por la que la ley 1D no sirve para un estado general.',
            en: 'Stretch a specimen along $x$ and measure it across $y$: **it narrows**, even though you applied nothing in that direction. That coupling is Poisson’s ratio, and it is why the 1-D law is useless for a general state.',
          },
        },
        {
          kind: 'math',
          id: 'mech-poisson-ratio',
          name: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' },
          tex: '\\nu = -\\frac{\\varepsilon_{\\text{transversal}}}{\\varepsilon_{\\text{axial}}}',
          tags: ['elasticity', 'material'],
          caption: {
            es: 'Adimensional, positivo para prácticamente todos los materiales. Termodinámicamente acotado entre $-1$ y $0.5$.',
            en: 'Dimensionless, positive for practically every material. Thermodynamically bounded between $-1$ and $0.5$.',
          },
          vars: [
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'La ley generalizada', en: 'The generalised law' } },
        {
          kind: 'p',
          text: {
            es: 'Superponiendo el efecto de cada esfuerzo normal sobre cada dirección se obtiene la forma en **flexibilidad** - deformaciones en función de esfuerzos. Es la versión que se lee de forma intuitiva:',
            en: 'Superposing the effect of each normal stress on each direction gives the **compliance** form - strains as a function of stresses. It is the version that reads intuitively:',
          },
        },
        {
          kind: 'math',
          id: 'mech-hooke-compliance',
          name: { es: 'Ley de Hooke generalizada (forma en flexibilidad)', en: 'Generalised Hooke’s law (compliance form)' },
          tex: '\\varepsilon_{xx} = \\frac{1}{E}\\left[\\sigma_{xx} - \\nu(\\sigma_{yy} + \\sigma_{zz})\\right], \\qquad \\gamma_{xy} = \\frac{\\tau_{xy}}{G}',
          tags: ['elasticity', 'constitutive', 'isotropic'],
          caption: {
            es: 'Las otras dos normales se obtienen permutando índices. Observa que **los cortantes no se acoplan con las normales** en un material isótropo: ésa es la definición operativa de isotropía.',
            en: 'The other two normal strains follow by permuting indices. Note that **shears do not couple to normal components** in an isotropic material: that is the working definition of isotropy.',
          },
          vars: [
            { sym: 'G', desc: { es: 'Módulo de rigidez a cortante', en: 'Shear modulus' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'El MEF necesita la relación en el sentido contrario: dada la deformación (que sale de $[B]\\{u\\}$), calcular el esfuerzo. Invirtiendo y escribiendo en Voigt aparece la matriz constitutiva $[D]$, el objeto que vive dentro de la integral de rigidez $[k^e] = \\int [B]\\T[D][B]\\,\\dd V$.',
            en: 'FEM needs the relation the other way around: given strain (which comes from $[B]\\{u\\}$), compute stress. Inverting it and writing it in Voigt form produces the constitutive matrix $[D]$, the object that lives inside the stiffness integral $[k^e] = \\int [B]\\T[D][B]\\,\\dd V$.',
          },
        },
        {
          kind: 'math',
          id: 'mech-hooke-matrix',
          name: { es: 'Matriz constitutiva isótropa 3D', en: 'Isotropic 3-D constitutive matrix' },
          tex: '\\{\\sigma\\} = [D]\\{\\varepsilon\\}, \\qquad [D] = \\frac{E}{(1+\\nu)(1-2\\nu)}\\begin{bmatrix} 1-\\nu & \\nu & \\nu & 0 & 0 & 0 \\\\ \\nu & 1-\\nu & \\nu & 0 & 0 & 0 \\\\ \\nu & \\nu & 1-\\nu & 0 & 0 & 0 \\\\ 0 & 0 & 0 & \\tfrac{1-2\\nu}{2} & 0 & 0 \\\\ 0 & 0 & 0 & 0 & \\tfrac{1-2\\nu}{2} & 0 \\\\ 0 & 0 & 0 & 0 & 0 & \\tfrac{1-2\\nu}{2} \\end{bmatrix}',
          tags: ['elasticity', 'constitutive', 'fem', 'isotropic'],
          caption: {
            es: 'Toda la elasticidad isótropa en una matriz de 36 números, de los que solo **dos** son independientes. El bloque inferior derecho vale $G$: comprueba que $\\frac{E}{(1+\\nu)(1-2\\nu)}\\cdot\\frac{1-2\\nu}{2} = \\frac{E}{2(1+\\nu)} = G$.',
            en: 'All of isotropic elasticity in a matrix of 36 numbers, of which only **two** are independent. The lower-right block equals $G$: check that $\\frac{E}{(1+\\nu)(1-2\\nu)}\\cdot\\frac{1-2\\nu}{2} = \\frac{E}{2(1+\\nu)} = G$.',
          },
          vars: [
            { sym: '[D]', desc: { es: 'Matriz constitutiva o matriz de elasticidad', en: 'Constitutive or elasticity matrix' }, unit: '\\mathrm{Pa}' },
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{Pa}' },
            { sym: '\\nu', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Mira el denominador: $(1-2\\nu)$. Cuando $\\nu \\to 0.5$ la matriz **diverge**. No es un accidente algebraico: es la física diciendo que un material incompresible necesita una presión infinita para cambiar de volumen. Volveremos sobre esto, porque destruye análisis reales.',
            en: 'Look at the denominator: $(1-2\\nu)$. As $\\nu \\to 0.5$ the matrix **blows up**. That is not an algebraic accident: it is the physics saying an incompressible material needs infinite pressure to change volume. We come back to this, because it destroys real analyses.',
          },
        },

        { kind: 'h', text: { es: 'Solo dos constantes independientes', en: 'Only two independent constants' } },
        {
          kind: 'p',
          text: {
            es: 'Para un material isótropo, $E$, $\\nu$, $G$ y $K$ no son cuatro datos: son dos, expresados de cuatro maneras. Si tu software te pide $E$ y $G$ por separado y los introduces sin coherencia, estás definiendo un material anisótropo sin saberlo.',
            en: 'For an isotropic material, $E$, $\\nu$, $G$ and $K$ are not four data: they are two, written four ways. If your software asks for $E$ and $G$ separately and you enter them inconsistently, you are defining an anisotropic material without realising it.',
          },
        },
        {
          kind: 'math',
          id: 'mech-shear-modulus',
          name: { es: 'Módulo de cortante', en: 'Shear modulus' },
          tex: 'G = \\frac{E}{2(1+\\nu)}',
          tags: ['elasticity', 'material', 'isotropic'],
          caption: {
            es: 'Para un acero con $\\nu = 0.3$: $G \\approx 0.385\\,E \\approx 77$ GPa. Un buen control mental rápido al revisar un material mal definido.',
            en: 'For a steel with $\\nu = 0.3$: $G \\approx 0.385\\,E \\approx 77$ GPa. A good quick sanity check when reviewing a suspicious material card.',
          },
          vars: [
            { sym: 'G', desc: { es: 'Módulo de cortante o de rigidez', en: 'Shear or rigidity modulus' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'mech-bulk-modulus',
          name: { es: 'Módulo volumétrico', en: 'Bulk modulus' },
          tex: 'K = \\frac{E}{3(1-2\\nu)}, \\qquad \\sigma_m = K\\,\\varepsilon_v',
          tags: ['elasticity', 'material', 'volumetric'],
          caption: {
            es: 'Relaciona presión con cambio de volumen. Es el que se dispara en materiales cuasi-incompresibles, y el que gobierna el bloqueo volumétrico de los elementos.',
            en: 'Relates pressure to volume change. It is the one that explodes for nearly incompressible materials, and the one governing volumetric locking in elements.',
          },
          vars: [
            { sym: 'K', desc: { es: 'Módulo volumétrico', en: 'Bulk modulus' }, unit: '\\mathrm{Pa}' },
            { sym: '\\varepsilon_v', desc: { es: 'Deformación volumétrica, $\\operatorname{tr}\\boldsymbol{\\varepsilon}$', en: 'Volumetric strain, $\\operatorname{tr}\\boldsymbol{\\varepsilon}$' }, unit: '-' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: '$E$ (GPa)', en: '$E$ (GPa)' },
            { es: '$\\nu$', en: '$\\nu$' },
            { es: '$G$ (GPa)', en: '$G$ (GPa)' },
            { es: '$\\rho$ (kg/m³)', en: '$\\rho$ (kg/m³)' },
          ],
          rows: [
            [{ es: 'Acero estructural', en: 'Structural steel' }, { es: '200–210', en: '200–210' }, { es: '0.30', en: '0.30' }, { es: '≈ 79', en: '≈ 79' }, { es: '7850', en: '7850' }],
            [{ es: 'Aluminio 6061', en: 'Aluminium 6061' }, { es: '69', en: '69' }, { es: '0.33', en: '0.33' }, { es: '≈ 26', en: '≈ 26' }, { es: '2700', en: '2700' }],
            [{ es: 'Titanio Ti-6Al-4V', en: 'Titanium Ti-6Al-4V' }, { es: '114', en: '114' }, { es: '0.34', en: '0.34' }, { es: '≈ 43', en: '≈ 43' }, { es: '4430', en: '4430' }],
            [{ es: 'Fundición gris', en: 'Grey cast iron' }, { es: '100–120', en: '100–120' }, { es: '0.26', en: '0.26' }, { es: '≈ 44', en: '≈ 44' }, { es: '7200', en: '7200' }],
            [{ es: 'Hormigón', en: 'Concrete' }, { es: '25–35', en: '25–35' }, { es: '0.20', en: '0.20' }, { es: '≈ 13', en: '≈ 13' }, { es: '2400', en: '2400' }],
            [{ es: 'Caucho (natural)', en: 'Rubber (natural)' }, { es: '0.001–0.01', en: '0.001–0.01' }, { es: '≈ 0.4999', en: '≈ 0.4999' }, { es: '≈ E/3', en: '≈ E/3' }, { es: '1100', en: '1100' }],
          ],
          caption: {
            es: 'Memoriza el orden de magnitud de las dos primeras filas: te permitirá detectar un error de unidades en tres segundos.',
            en: 'Memorise the order of magnitude of the first two rows: it lets you spot a units error in three seconds.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Cuasi-incompresibilidad', en: 'Near-incompressibility' },
          text: {
            es: 'Caucho, elastómeros, tejidos biológicos y metales en **plasticidad desarrollada** se comportan con $\\nu \\to 0.5$. En esa situación los elementos sólidos estándar sufren **bloqueo volumétrico**: salen absurdamente rígidos porque no pueden deformarse sin cambiar de volumen. La solución es usar formulaciones mixtas (presión–desplazamiento, *hybrid*) o integración selectiva. Lo detallamos en [patologías de elementos](/learn/elements/element-pathologies).',
            en: 'Rubber, elastomers, biological tissue and metals in **developed plasticity** behave with $\\nu \\to 0.5$. In that regime standard solid elements suffer **volumetric locking**: they come out absurdly stiff because they cannot deform without changing volume. The fix is mixed formulations (pressure–displacement, *hybrid*) or selective integration. We detail it in [element pathologies](/learn/elements/element-pathologies).',
          },
        },

        {
          kind: 'list',
          items: [
            {
              es: '**Estático lineal:** $E$ y $\\nu$. Nada más. Si el software te pide densidad y no hay peso propio ni inercia, puedes dejarla en cualquier valor sin afectar al resultado.',
              en: '**Linear static:** $E$ and $\\nu$. Nothing else. If the software asks for density and there is no self-weight or inertia, any value leaves the result unchanged.',
            },
            {
              es: '**Modal y dinámico:** $E$, $\\nu$ y $\\rho$. Las frecuencias escalan con $\\sqrt{E/\\rho}$, así que un error en la densidad se traslada directamente a las frecuencias propias (Módulo 7).',
              en: '**Modal and dynamic:** $E$, $\\nu$ and $\\rho$. Frequencies scale with $\\sqrt{E/\\rho}$, so a density error goes straight into the natural frequencies (Module 7).',
            },
            {
              es: '**Térmico estructural:** añade el coeficiente de dilatación $\\alpha$ y la temperatura de referencia. Olvidar esa temperatura de referencia es un clásico: la pieza arranca el análisis ya deformada (Módulo 10).',
              en: '**Thermal–structural:** add the expansion coefficient $\\alpha$ and the reference temperature. Forgetting the reference temperature is a classic: the part starts the analysis already strained (Module 10).',
            },
            {
              es: '**No lineal de material:** la curva $\\sigma$–$\\varepsilon$ completa, y conviene saber si el software la espera en valores **reales** o **de ingeniería**. La diferencia es grande a partir del 5 % de deformación (Módulo 8).',
              en: '**Material nonlinear:** the full $\\sigma$–$\\varepsilon$ curve - and you need to know whether the software expects **true** or **engineering** values. The difference is large beyond 5 % strain (Module 8).',
            },
          ],
        },

        { kind: 'h', text: { es: 'Más allá de la isotropía', en: 'Beyond isotropy' } },
        {
          kind: 'table',
          head: [
            { es: 'Clase de material', en: 'Material class' },
            { es: 'Constantes independientes', en: 'Independent constants' },
            { es: 'Ejemplos', en: 'Examples' },
          ],
          rows: [
            [
              { es: 'Isótropo', en: 'Isotropic' },
              { es: '**2** ($E$, $\\nu$)', en: '**2** ($E$, $\\nu$)' },
              { es: 'Metales, vidrio, hormigón sin fisurar', en: 'Metals, glass, uncracked concrete' },
            ],
            [
              { es: 'Isótropo transversal', en: 'Transversely isotropic' },
              { es: '**5**', en: '**5**' },
              { es: 'Lámina unidireccional de fibra, madera, roca estratificada', en: 'Unidirectional fibre ply, timber, layered rock' },
            ],
            [
              { es: 'Ortótropo', en: 'Orthotropic' },
              { es: '**9** ($E_1,E_2,E_3,\\nu_{12},\\dots,G_{12},\\dots$)', en: '**9** ($E_1,E_2,E_3,\\nu_{12},\\dots,G_{12},\\dots$)' },
              { es: 'Tejidos de composite, laminados, acero laminado en frío', en: 'Woven composites, laminates, cold-rolled steel' },
            ],
            [
              { es: 'Anisótropo general', en: 'Fully anisotropic' },
              { es: '**21**', en: '**21**' },
              { es: 'Monocristales, materiales impresos en 3D caracterizados', en: 'Single crystals, characterised 3-D-printed materials' },
            ],
          ],
          caption: {
            es: 'Los 21 del caso general salen de que $[D]$ es simétrica de 6×6. Toda simetría material va reduciendo ese número.',
            en: 'The 21 of the general case follow from $[D]$ being a symmetric 6×6. Every material symmetry cuts that number down.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'Si defines un material ortótropo, el software te pedirá además un **sistema de coordenadas material**. Olvidarse de orientarlo es el fallo clásico en composites: la pieza sale con la fibra apuntando en la dirección global $x$ aunque tu laminado esté a 45°, y el resultado no tiene ningún valor.',
            en: 'If you define an orthotropic material, the software will also ask for a **material coordinate system**. Forgetting to orient it is the classic composite mistake: the part ends up with its fibres pointing along global $x$ even though your laminate is at 45°, and the result is worthless.',
          },
        },

        { kind: 'h', text: { es: 'Energía de deformación', en: 'Strain energy' } },
        {
          kind: 'math',
          id: 'mech-strain-energy-density',
          name: { es: 'Densidad de energía de deformación', en: 'Strain energy density' },
          tex: 'U_0 = \\tfrac{1}{2}\\{\\varepsilon\\}\\T[D]\\{\\varepsilon\\} = \\tfrac{1}{2}\\{\\sigma\\}\\T\\{\\varepsilon\\}',
          tags: ['energy', 'elasticity', 'fem'],
          caption: {
            es: 'El área bajo la curva $\\sigma$–$\\varepsilon$, generalizada a 3D. Integrada sobre el volumen da la energía de deformación que aparece en el principio de energía potencial mínima - y es, literalmente, de donde sale $[k^e]$.',
            en: 'The area under the $\\sigma$–$\\varepsilon$ curve, generalised to 3-D. Integrated over the volume it gives the strain energy appearing in the principle of minimum potential energy - and it is, literally, where $[k^e]$ comes from.',
          },
          vars: [
            { sym: 'U_0', desc: { es: 'Energía de deformación por unidad de volumen', en: 'Strain energy per unit volume' }, unit: '\\mathrm{J/m^3}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'La energía de deformación por elemento es un indicador de error excelente y muy poco usado: los elementos con más energía son los que más influyen en el resultado y los que primero debes refinar. Casi todos los post-procesadores pueden mostrarla.',
            en: 'Strain energy per element is an excellent and badly underused error indicator: the elements carrying the most energy are the ones driving the result and the first ones you should refine. Nearly every post-processor can plot it.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Con $[D]$ ya sabes calcular esfuerzos. Lo que todavía no sabes es **cuánto es demasiado**. Eso son los [criterios de falla](/learn/mechanics/failure-criteria).',
            en: 'With $[D]$ you know how to compute stresses. What you still don’t know is **how much is too much**. That is what [failure criteria](/learn/mechanics/failure-criteria) are for.',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'failure-criteria',
      minutes: 18,
      title: { es: 'Criterios de falla: von Mises, Tresca, Mohr–Coulomb', en: 'Failure criteria: von Mises, Tresca, Mohr–Coulomb' },
      summary: {
        es: 'Cómo se reduce un tensor de seis componentes a un número comparable con un ensayo de tracción, y cuál de los tres criterios corresponde a tu material.',
        en: 'How a six-component tensor collapses to one number comparable with a tensile test, and which of the three criteria belongs to your material.',
      },
      objectives: [
        { es: 'Calcular el esfuerzo equivalente de von Mises desde principales o desde componentes.', en: 'Compute von Mises equivalent stress from principal stresses or from components.' },
        { es: 'Explicar por qué von Mises es el contorno por defecto de todo post-procesador.', en: 'Explain why von Mises is every post-processor’s default contour.' },
        { es: 'Elegir entre von Mises, Tresca, máximo principal y Mohr–Coulomb.', en: 'Choose between von Mises, Tresca, max principal and Mohr–Coulomb.' },
        { es: 'Leer un contorno de esfuerzos sin dejarse engañar por una singularidad.', en: 'Read a stress contour without being fooled by a singularity.' },
      ],
      keyTerms: ['von-mises-stress', 'tresca-criterion', 'mohr-coulomb-criterion', 'principal-stress'],
      exercises: ['ex-mech-von-mises-vessel', 'ex-mech-principal-stresses'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El ensayo de tracción te da **un** número: $\\sigma_y$. Tu pieza tiene en cada punto un estado de **seis** componentes. Un criterio de falla es la función que convierte esas seis en una sola, de modo que la comparación con $\\sigma_y$ tenga sentido físico.',
            en: 'A tensile test gives you **one** number: $\\sigma_y$. Your part has a **six**-component state at every point. A failure criterion is the function collapsing those six into one, so that comparing with $\\sigma_y$ means something physically.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Un criterio de falla **no** es una propiedad del material: es una **hipótesis** sobre qué mecanismo microscópico provoca el fallo. Elegir el criterio equivocado para un material no da un error del 5 %: puede dar un factor de 2 en el lado inseguro.',
            en: 'A failure criterion is **not** a material property: it is a **hypothesis** about which microscopic mechanism causes failure. Picking the wrong criterion for a material is not a 5 % error - it can be a factor of 2 on the unsafe side.',
          },
        },

        { kind: 'h', text: { es: 'von Mises: la energía de distorsión', en: 'von Mises: distortion energy' } },
        {
          kind: 'p',
          text: {
            es: 'Vimos que la presión hidrostática no hace fluir a un metal. Von Mises formaliza esa observación: la fluencia ocurre cuando la **energía de distorsión** - la asociada a la parte desviadora del tensor - alcanza el valor que tiene en el ensayo de tracción en el momento de fluir.',
            en: 'We saw that hydrostatic pressure does not make a metal yield. Von Mises formalises that observation: yielding occurs when the **distortion energy** - the part associated with the deviatoric tensor - reaches the value it has in a tensile test at the moment of yield.',
          },
        },
        {
          kind: 'math',
          id: 'mech-von-mises-principal',
          name: { es: 'Esfuerzo equivalente de von Mises', en: 'von Mises equivalent stress' },
          tex: '\\sigma_{vm} = \\sqrt{\\tfrac{1}{2}\\left[(\\sigma_1-\\sigma_2)^2 + (\\sigma_2-\\sigma_3)^2 + (\\sigma_3-\\sigma_1)^2\\right]}',
          tags: ['failure', 'yield', 'von-mises', 'plasticity'],
          caption: {
            es: 'Solo aparecen **diferencias** de esfuerzos principales. Sumar la misma presión a los tres no cambia nada: es la incompresibilidad plástica escrita en una fórmula.',
            en: 'Only **differences** of principal stresses appear. Adding the same pressure to all three changes nothing: it is plastic incompressibility written as a formula.',
          },
          vars: [
            { sym: '\\sigma_{vm}', desc: { es: 'Esfuerzo equivalente de von Mises', en: 'von Mises equivalent stress' }, unit: '\\mathrm{Pa}' },
            { sym: '\\sigma_1,\\sigma_2,\\sigma_3', desc: { es: 'Esfuerzos principales', en: 'Principal stresses' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'mech-von-mises-components',
          name: { es: 'von Mises en componentes', en: 'von Mises in components' },
          tex: '\\sigma_{vm} = \\sqrt{\\tfrac{1}{2}\\left[(\\sigma_{xx}-\\sigma_{yy})^2 + (\\sigma_{yy}-\\sigma_{zz})^2 + (\\sigma_{zz}-\\sigma_{xx})^2\\right] + 3\\left(\\tau_{xy}^2+\\tau_{yz}^2+\\tau_{zx}^2\\right)}',
          tags: ['failure', 'yield', 'von-mises'],
          caption: {
            es: 'Equivalente a la anterior, pero sin resolver el problema de valores propios. Es la que implementa el post-procesador, porque es directa desde lo que ya tiene almacenado.',
            en: 'Equivalent to the previous one but with no eigenvalue problem to solve. This is what the post-processor implements, because it works straight off what it already stores.',
          },
        },
        { kind: 'figure', diagram: 'yield-surfaces', caption: {
          es: 'Superficies de fluencia en esfuerzo plano. Dentro de la curva, el material es elástico. Observa que Tresca va **inscrito** en von Mises: siempre predice fluencia antes o igual, nunca después.',
          en: 'Yield surfaces in plane stress. Inside the curve the material is elastic. Note that Tresca is **inscribed** in von Mises: it always predicts yield at or before, never after.',
        } },
        {
          kind: 'h', text: { es: 'Por qué es el contorno por defecto', en: 'Why it is the default contour' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Es escalar y positivo.** Un solo contorno de colores resume todo el estado tensional, sin tener que mirar seis mapas.',
              en: '**It is scalar and positive.** One colour contour summarises the whole stress state, with no need to look at six maps.',
            },
            {
              es: '**Se compara directamente con $\\sigma_y$.** El factor de seguridad sale de dividir, sin más conversiones.',
              en: '**It compares directly with $\\sigma_y$.** The safety factor is a division, with no further conversion.',
            },
            {
              es: '**Describe muy bien los metales dúctiles.** Concuerda con los ensayos biaxiales con errores típicos del 3–5 %, mejor que Tresca.',
              en: '**It describes ductile metals very well.** It matches biaxial tests to within a typical 3–5 %, better than Tresca.',
            },
            {
              es: '**Es suave.** Sin esquinas, lo que la hace numéricamente estable como superficie de fluencia en plasticidad (Módulo 8). Tresca tiene vértices y los algoritmos sufren en ellos.',
              en: '**It is smooth.** No corners, which makes it numerically stable as a yield surface in plasticity (Module 8). Tresca has vertices and algorithms struggle there.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Su mayor defecto', en: 'Its biggest flaw' },
          text: {
            es: 'Von Mises **pierde el signo**. Un estado de $-400$ MPa de compresión pura y otro de $+400$ MPa de tracción pura dan exactamente el mismo valor. Para un acero dúctil eso está bien. Para una fundición gris, un hormigón o un material compuesto - cuya resistencia a compresión es varias veces la de tracción - es sencillamente falso. **Si tu material es frágil, von Mises no es tu criterio.**',
            en: 'Von Mises **loses the sign**. A state of $-400$ MPa pure compression and one of $+400$ MPa pure tension give exactly the same value. For a ductile steel that is fine. For grey cast iron, concrete or a composite - whose compressive strength is several times their tensile strength - it is simply false. **If your material is brittle, von Mises is not your criterion.**',
          },
        },

        { kind: 'h', text: { es: 'Tresca: el cortante máximo', en: 'Tresca: maximum shear' } },
        {
          kind: 'p',
          text: {
            es: 'Tresca parte de otra hipótesis, igual de razonable: los metales fluyen por deslizamiento de planos cristalinos, y el deslizamiento lo provoca el **cortante**. Luego la fluencia debería ocurrir cuando el cortante máximo alcanza su valor crítico.',
            en: 'Tresca starts from a different, equally reasonable hypothesis: metals yield by slip of crystal planes, and slip is driven by **shear**. So yielding should occur when the maximum shear reaches its critical value.',
          },
        },
        {
          kind: 'math',
          id: 'mech-tresca',
          name: { es: 'Criterio de Tresca', en: 'Tresca criterion' },
          tex: '\\sigma_{T} = \\sigma_1 - \\sigma_3 = 2\\,\\tau_{\\max} \\;\\le\\; \\sigma_y',
          tags: ['failure', 'yield', 'tresca', 'shear'],
          caption: {
            es: 'En tracción pura $\\sigma_1 = \\sigma_y$ y $\\sigma_3 = 0$, de donde $\\tau_{\\max} = \\sigma_y/2$. Tresca ignora por completo el esfuerzo principal intermedio $\\sigma_2$ - ése es a la vez su atractivo y su limitación.',
            en: 'In pure tension $\\sigma_1 = \\sigma_y$ and $\\sigma_3 = 0$, hence $\\tau_{\\max} = \\sigma_y/2$. Tresca ignores the intermediate principal stress $\\sigma_2$ entirely - which is both its appeal and its limitation.',
          },
          vars: [
            { sym: '\\tau_{\\max}', desc: { es: 'Esfuerzo cortante máximo del estado', en: 'Maximum shear stress of the state' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Estado', en: 'State' },
            { es: 'von Mises', en: 'von Mises' },
            { es: 'Tresca', en: 'Tresca' },
            { es: 'Diferencia', en: 'Difference' },
          ],
          rows: [
            [
              { es: 'Tracción uniaxial $\\sigma$', en: 'Uniaxial tension $\\sigma$' },
              { es: '$\\sigma$', en: '$\\sigma$' },
              { es: '$\\sigma$', en: '$\\sigma$' },
              { es: '0 % - los dos están calibrados ahí', en: '0 % - both are calibrated there' },
            ],
            [
              { es: 'Corte puro $\\tau$', en: 'Pure shear $\\tau$' },
              { es: '$\\sqrt{3}\\,\\tau = 1.732\\tau$', en: '$\\sqrt{3}\\,\\tau = 1.732\\tau$' },
              { es: '$2\\tau$', en: '$2\\tau$' },
              { es: '**15.5 %** - el caso de máxima discrepancia', en: '**15.5 %** - the point of maximum disagreement' },
            ],
            [
              { es: 'Tracción biaxial igual $\\sigma=\\sigma$', en: 'Equal biaxial tension $\\sigma=\\sigma$' },
              { es: '$\\sigma$', en: '$\\sigma$' },
              { es: '$\\sigma$', en: '$\\sigma$' },
              { es: '0 %', en: '0 %' },
            ],
            [
              { es: 'Recipiente a presión ($\\sigma$, $\\sigma/2$)', en: 'Pressure vessel ($\\sigma$, $\\sigma/2$)' },
              { es: '$0.866\\,\\sigma$', en: '$0.866\\,\\sigma$' },
              { es: '$\\sigma$', en: '$\\sigma$' },
              { es: '**15.5 %** - es corte puro disfrazado; por eso ASME usa Tresca', en: '**15.5 %** - pure shear in disguise; which is why ASME uses Tresca' },
            ],
          ],
          caption: {
            es: 'Tresca nunca es menos conservador que von Mises, y como mucho lo es en un 15.5 %. Muchas normas de recipientes a presión lo prefieren exactamente por eso.',
            en: 'Tresca is never less conservative than von Mises, and at most 15.5 % more so. Many pressure-vessel codes prefer it for exactly that reason.',
          },
        },

        { kind: 'h', text: { es: 'Mohr–Coulomb: materiales friccionales', en: 'Mohr–Coulomb: frictional materials' } },
        {
          kind: 'p',
          text: {
            es: 'Hormigón, roca, suelo y fundición no fallan por distorsión: fallan por **deslizamiento sobre un plano**, y ese deslizamiento lo dificulta la compresión normal a ese plano. Es fricción de Coulomb a escala del material. La consecuencia es que la resistencia **depende de la presión**, justo lo contrario de von Mises.',
            en: 'Concrete, rock, soil and cast iron do not fail by distortion: they fail by **sliding on a plane**, and that sliding is resisted by the compression normal to that plane. It is Coulomb friction at the material scale. The consequence is that strength **depends on pressure** - exactly the opposite of von Mises.',
          },
        },
        {
          kind: 'math',
          id: 'mech-mohr-coulomb',
          name: { es: 'Criterio de Mohr–Coulomb', en: 'Mohr–Coulomb criterion' },
          tex: '\\frac{\\sigma_1 - \\sigma_3}{2} = c\\cos\\phi - \\frac{\\sigma_1 + \\sigma_3}{2}\\sin\\phi',
          tags: ['failure', 'brittle', 'mohr-coulomb', 'geotechnical'],
          caption: {
            es: 'Equivale a decir que el círculo de Mohr del estado es tangente a la recta $|\\tau| = c - \\sigma_n\\tan\\phi$. En forma de resistencias: $\\dfrac{\\sigma_1}{S_{ut}} - \\dfrac{\\sigma_3}{S_{uc}} = 1$.',
            en: 'Equivalent to saying the state’s Mohr circle is tangent to the line $|\\tau| = c - \\sigma_n\\tan\\phi$. In strength form: $\\dfrac{\\sigma_1}{S_{ut}} - \\dfrac{\\sigma_3}{S_{uc}} = 1$.',
          },
          vars: [
            { sym: 'c', desc: { es: 'Cohesión: la resistencia al corte con presión normal nula', en: 'Cohesion: shear strength at zero normal pressure' }, unit: '\\mathrm{Pa}' },
            { sym: '\\phi', desc: { es: 'Ángulo de fricción interna', en: 'Angle of internal friction' }, unit: '^\\circ' },
            { sym: 'S_{ut},\\,S_{uc}', desc: { es: 'Resistencias últimas a tracción y a compresión', en: 'Ultimate tensile and compressive strengths' }, unit: '\\mathrm{Pa}' },
          ],
        },
        { kind: 'figure', diagram: 'mohr-circle', caption: {
          es: 'El círculo de Mohr representa todos los planos posibles por un punto. Mohr–Coulomb dice que el material falla cuando el círculo toca la envolvente de resistencia - de ahí viene su nombre.',
          en: 'Mohr’s circle represents every possible plane through a point. Mohr–Coulomb says the material fails when the circle touches the strength envelope - hence the name.',
        } },
        {
          kind: 'table',
          head: [
            { es: 'Material', en: 'Material' },
            { es: 'Criterio adecuado', en: 'Right criterion' },
            { es: 'Por qué', en: 'Why' },
          ],
          rows: [
            [
              { es: 'Acero, aluminio, cobre (dúctiles)', en: 'Steel, aluminium, copper (ductile)' },
              { es: '**von Mises**', en: '**von Mises**' },
              { es: 'Fluyen por distorsión; simétricos en tracción y compresión', en: 'Yield by distortion; symmetric in tension and compression' },
            ],
            [
              { es: 'Recipientes a presión según código', en: 'Code-designed pressure vessels' },
              { es: '**Tresca** (ASME, EN)', en: '**Tresca** (ASME, EN)' },
              { es: 'Margen extra por norma', en: 'Extra code margin' },
            ],
            [
              { es: 'Fundición gris, cerámicas, vidrio', en: 'Grey cast iron, ceramics, glass' },
              { es: '**Máximo principal** o Mohr–Coulomb', en: '**Max principal** or Mohr–Coulomb' },
              { es: 'Fallan por apertura de grieta en tracción', en: 'Fail by crack opening in tension' },
            ],
            [
              { es: 'Hormigón, roca, suelo', en: 'Concrete, rock, soil' },
              { es: '**Mohr–Coulomb** o Drucker–Prager', en: '**Mohr–Coulomb** or Drucker–Prager' },
              { es: 'Resistencia dependiente de la presión de confinamiento', en: 'Strength depends on confining pressure' },
            ],
            [
              { es: 'Composites laminados', en: 'Laminated composites' },
              { es: 'Tsai–Wu, Hashin, máxima deformación', en: 'Tsai–Wu, Hashin, max strain' },
              { es: 'Anisótropos, con modos de fallo distintos por capa', en: 'Anisotropic, with distinct failure modes per ply' },
            ],
          ],
        },
        {
          kind: 'math',
          id: 'mech-safety-factor',
          name: { es: 'Factor de seguridad frente a fluencia', en: 'Factor of safety against yield' },
          tex: 'n = \\frac{\\sigma_y}{\\sigma_{eq}}',
          tags: ['failure', 'design', 'safety'],
          caption: {
            es: 'Con $\\sigma_{eq}$ el equivalente del criterio que corresponda. Un $n$ calculado sobre el criterio equivocado es un número decorativo.',
            en: 'With $\\sigma_{eq}$ the equivalent stress of whichever criterion applies. An $n$ computed with the wrong criterion is decorative.',
          },
          vars: [
            { sym: 'n', desc: { es: 'Factor de seguridad', en: 'Factor of safety' }, unit: '-' },
            { sym: '\\sigma_y', desc: { es: 'Límite elástico (o resistencia última, según el caso)', en: 'Yield strength (or ultimate strength, as appropriate)' }, unit: '\\mathrm{Pa}' },
          ],
        },

        { kind: 'h', text: { es: 'Cómo leer un contorno sin engañarte', en: 'How to read a contour without fooling yourself' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Mira dónde está el máximo, no cuánto vale', en: 'Look at where the maximum is, not what it reads' },
              text: {
                es: 'Si el pico está sobre una arista viva, un vértice de un empotramiento o el punto exacto de aplicación de una carga puntual, **ese número no converge**. Es una singularidad matemática y crece indefinidamente al refinar.',
                en: 'If the peak sits on a sharp edge, the corner of a fixed support, or the exact point of a point load, **that number does not converge**. It is a mathematical singularity and grows without bound as you refine.',
              },
            },
            {
              title: { es: 'Comprueba el criterio contra el material', en: 'Check the criterion against the material' },
              text: {
                es: 'Abre la ficha del material. ¿Es dúctil? von Mises. ¿Es frágil, o su resistencia a compresión supera con claridad a la de tracción? Cambia a máximo principal o Mohr–Coulomb antes de mirar nada más.',
                en: 'Open the material card. Ductile? von Mises. Brittle, or clearly stronger in compression than in tension? Switch to max principal or Mohr–Coulomb before looking at anything else.',
              },
            },
            {
              title: { es: 'Fija la escala de colores', en: 'Pin the colour scale' },
              text: {
                es: 'Deja el límite superior en $\\sigma_y$ en vez de en el máximo del modelo. Así, todo lo rojo es material que ha fluido, y dejas de comparar escalas distintas entre variantes de diseño.',
                en: 'Set the upper limit to $\\sigma_y$ instead of the model’s maximum. Then everything red is yielded material, and you stop comparing different scales between design variants.',
              },
            },
            {
              title: { es: 'Pregunta si la hipótesis lineal sobrevivió', en: 'Ask whether the linear assumption survived' },
              text: {
                es: 'Si el análisis es lineal y el contorno supera $\\sigma_y$ en una región extensa, el resultado **ya no es válido**: el material habría redistribuido esfuerzos al plastificar. Un pico aislado por encima de $\\sigma_y$ en un acero dúctil suele ser tolerable; una zona amplia no lo es.',
                en: 'If the analysis is linear and the contour exceeds $\\sigma_y$ over an extended region, the result is **no longer valid**: the material would have redistributed stress as it yielded. An isolated peak above $\\sigma_y$ in a ductile steel is usually tolerable; a broad zone is not.',
              },
            },
            {
              title: { es: 'Compara promediado y no promediado', en: 'Compare averaged against unaveraged' },
              text: {
                es: 'Si el máximo cambia más de un 10 % al desactivar el promediado nodal, la malla no basta en esa zona. Es la verificación más rápida que existe, y no cuesta ni un segundo de cálculo.',
                en: 'If the maximum changes by more than 10 % when you switch nodal averaging off, the mesh is not good enough there. It is the fastest verification there is, and costs no compute at all.',
              },
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Un hábito que distingue al analista experimentado: antes de abrir el contorno de esfuerzos, estima a mano el valor que esperas. Si el software dice 180 MPa y tú esperabas 170, te lo crees. Si dice 1800, buscas el error - y lo encuentras, porque lo hay.',
            en: 'A habit that marks the experienced analyst: before opening the stress contour, estimate by hand the value you expect. If the software says 180 MPa and you expected 170, you believe it. If it says 1800, you go looking for the mistake - and you find it, because there is one.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Queda una última pieza de la teoría antes de entrar en los elementos: cuándo puedes dejar de modelar en 3D sin perder nada. Eso es el [esfuerzo plano y la deformación plana](/learn/mechanics/plane-stress-strain).',
            en: 'One last piece of theory before we get to elements: when you can stop modelling in 3-D without losing anything. That is [plane stress and plane strain](/learn/mechanics/plane-stress-strain).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'plane-stress-strain',
      minutes: 13,
      title: { es: 'Esfuerzo plano y deformación plana', en: 'Plane stress and plane strain' },
      summary: {
        es: 'Dos idealizaciones 2D que se parecen en la interfaz y son opuestas en la física. Elegir mal cambia la rigidez de la pieza sin avisar.',
        en: 'Two 2-D idealisations that look alike in the interface and are opposite in the physics. Picking the wrong one changes the part’s stiffness with no warning.',
      },
      objectives: [
        { es: 'Enunciar las hipótesis de esfuerzo plano y de deformación plana.', en: 'State the assumptions of plane stress and plane strain.' },
        { es: 'Escribir la matriz $[D]$ reducida de cada caso.', en: 'Write the reduced $[D]$ matrix for each case.' },
        { es: 'Decidir cuál corresponde a un problema real, o si ninguno.', en: 'Decide which one a real problem calls for - or whether neither does.' },
        { es: 'Reconocer cuándo procede un modelo axisimétrico.', en: 'Recognise when an axisymmetric model is the right move.' },
      ],
      keyTerms: ['plane-stress', 'plane-strain', 'constitutive-matrix'],
      exercises: ['ex-mech-plane-choice'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un modelo 2D cuesta entre cien y mil veces menos que su equivalente 3D y admite mallas finísimas donde haría falta. No es una reliquia de los años setenta: sigue siendo la forma correcta de analizar una sección de presa, un tubo de pared gruesa, una placa con agujero o una junta soldada. Pero exige una decisión, y la decisión no es cosmética.',
            en: 'A 2-D model costs between a hundred and a thousand times less than its 3-D equivalent, and lets you mesh very finely where it matters. This is not a leftover from the seventies: it is still the right way to analyse a dam section, a thick-walled pipe, a plate with a hole or a welded joint. But it demands a decision, and the decision is not cosmetic.',
          },
        },
        { kind: 'figure', diagram: 'plane-stress-strain', caption: {
          es: 'Izquierda: lo delgado se deja adelgazar libremente, así que no hay esfuerzo fuera del plano. Derecha: lo largo no puede alargarse en $z$ porque el material vecino lo impide, así que aparece un esfuerzo $\\sigma_{zz}$ aunque no haya deformación.',
          en: 'Left: the thin body is free to thin down, so there is no out-of-plane stress. Right: the long body cannot stretch along $z$ because the neighbouring material prevents it, so a stress $\\sigma_{zz}$ appears even though there is no strain.',
        } },

        { kind: 'h', text: { es: 'Esfuerzo plano', en: 'Plane stress' } },
        {
          kind: 'p',
          text: {
            es: 'Una chapa delgada cargada en su propio plano. Las dos caras grandes son **superficies libres**: no hay nada que empuje sobre ellas, luego $\\sigma_{zz} = \\tau_{xz} = \\tau_{yz} = 0$ en ellas. Si el espesor es pequeño, esa condición de borde se propaga a todo el espesor con buena aproximación.',
            en: 'A thin sheet loaded in its own plane. The two large faces are **free surfaces**: nothing pushes on them, so $\\sigma_{zz} = \\tau_{xz} = \\tau_{yz} = 0$ there. If the thickness is small, that boundary condition propagates through the whole thickness to a good approximation.',
          },
        },
        {
          kind: 'math',
          id: 'mech-plane-stress-d',
          name: { es: 'Matriz constitutiva en esfuerzo plano', en: 'Plane stress constitutive matrix' },
          tex: '[D]_{\\text{EP}} = \\frac{E}{1-\\nu^2}\\begin{bmatrix} 1 & \\nu & 0 \\\\ \\nu & 1 & 0 \\\\ 0 & 0 & \\tfrac{1-\\nu}{2} \\end{bmatrix}',
          tags: ['elasticity', 'plane-stress', 'constitutive', 'fem'],
          caption: {
            es: 'Tres componentes: $\\sigma_{xx}$, $\\sigma_{yy}$, $\\tau_{xy}$. El denominador es $1-\\nu^2$, que nunca se anula para $\\nu < 1$: el esfuerzo plano no tiene problemas de incompresibilidad.',
            en: 'Three components: $\\sigma_{xx}$, $\\sigma_{yy}$, $\\tau_{xy}$. The denominator is $1-\\nu^2$, which never vanishes for $\\nu < 1$: plane stress has no incompressibility trouble.',
          },
          vars: [
            { sym: '[D]_{\\text{EP}}', desc: { es: 'Matriz constitutiva para esfuerzo plano', en: 'Plane stress constitutive matrix' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'mech-plane-stress-ez',
          name: { es: 'Deformación fuera del plano (esfuerzo plano)', en: 'Out-of-plane strain (plane stress)' },
          tex: '\\varepsilon_{zz} = -\\frac{\\nu}{E}\\left(\\sigma_{xx} + \\sigma_{yy}\\right) = -\\frac{\\nu}{1-\\nu}\\left(\\varepsilon_{xx}+\\varepsilon_{yy}\\right)',
          tags: ['plane-stress', 'strain'],
          caption: {
            es: 'Existe y es no nula: la chapa adelgaza. Simplemente no se resuelve como incógnita, se recupera después si hace falta.',
            en: 'It exists and is non-zero: the sheet thins. It is just not solved for as an unknown - it is recovered afterwards if needed.',
          },
        },

        { kind: 'h', text: { es: 'Deformación plana', en: 'Plane strain' } },
        {
          kind: 'p',
          text: {
            es: 'Un cuerpo **muy largo** en $z$, con sección y carga constantes a lo largo de esa dirección. Toma una rebanada en el centro: el material de delante y de atrás es idéntico y está igualmente cargado, así que no hay razón para que esa rebanada se mueva en $z$. Luego $\\varepsilon_{zz} = \\gamma_{xz} = \\gamma_{yz} = 0$.',
            en: 'A body that is **very long** along $z$, with constant section and constant loading along that direction. Take a slice in the middle: the material in front and behind is identical and equally loaded, so there is no reason for that slice to move along $z$. Hence $\\varepsilon_{zz} = \\gamma_{xz} = \\gamma_{yz} = 0$.',
          },
        },
        {
          kind: 'math',
          id: 'mech-plane-strain-d',
          name: { es: 'Matriz constitutiva en deformación plana', en: 'Plane strain constitutive matrix' },
          tex: '[D]_{\\text{DP}} = \\frac{E}{(1+\\nu)(1-2\\nu)}\\begin{bmatrix} 1-\\nu & \\nu & 0 \\\\ \\nu & 1-\\nu & 0 \\\\ 0 & 0 & \\tfrac{1-2\\nu}{2} \\end{bmatrix}',
          tags: ['elasticity', 'plane-strain', 'constitutive', 'fem'],
          caption: {
            es: 'Es literalmente el bloque superior izquierdo de la $[D]$ tridimensional. Reaparece el $(1-2\\nu)$: la deformación plana **sí** sufre bloqueo volumétrico cuando $\\nu \\to 0.5$.',
            en: 'It is literally the top-left block of the three-dimensional $[D]$. The $(1-2\\nu)$ is back: plane strain **does** suffer volumetric locking as $\\nu \\to 0.5$.',
          },
          vars: [
            { sym: '[D]_{\\text{DP}}', desc: { es: 'Matriz constitutiva para deformación plana', en: 'Plane strain constitutive matrix' }, unit: '\\mathrm{Pa}' },
          ],
        },
        {
          kind: 'math',
          id: 'mech-plane-strain-sz',
          name: { es: 'Esfuerzo fuera del plano (deformación plana)', en: 'Out-of-plane stress (plane strain)' },
          tex: '\\sigma_{zz} = \\nu\\left(\\sigma_{xx} + \\sigma_{yy}\\right)',
          tags: ['plane-strain', 'stress'],
          caption: {
            es: 'No es despreciable: para $\\nu = 0.3$ vale el 30 % de la suma de las otras dos, y **entra en el cálculo de von Mises**. Ignorarlo al verificar a mano es un error frecuente.',
            en: 'It is not negligible: for $\\nu = 0.3$ it is 30 % of the sum of the other two, and **it enters the von Mises calculation**. Ignoring it in a hand check is a frequent mistake.',
          },
        },

        { kind: 'h', text: { es: 'Los dos casos, lado a lado', en: 'The two cases, side by side' } },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Esfuerzo plano', en: 'Plane stress' },
            { es: 'Deformación plana', en: 'Plane strain' },
          ],
          rows: [
            [
              { es: 'Geometría', en: 'Geometry' },
              { es: 'Espesor **pequeño** frente al resto', en: 'Thickness **small** relative to everything else' },
              { es: 'Longitud **grande** frente a la sección', en: 'Length **large** relative to the section' },
            ],
            [
              { es: 'Hipótesis', en: 'Assumption' },
              { es: '$\\sigma_{zz}=\\tau_{xz}=\\tau_{yz}=0$', en: '$\\sigma_{zz}=\\tau_{xz}=\\tau_{yz}=0$' },
              { es: '$\\varepsilon_{zz}=\\gamma_{xz}=\\gamma_{yz}=0$', en: '$\\varepsilon_{zz}=\\gamma_{xz}=\\gamma_{yz}=0$' },
            ],
            [
              { es: 'Lo que sí existe fuera del plano', en: 'What does exist out of plane' },
              { es: '$\\varepsilon_{zz} \\ne 0$ (adelgaza)', en: '$\\varepsilon_{zz} \\ne 0$ (it thins)' },
              { es: '$\\sigma_{zz} = \\nu(\\sigma_{xx}+\\sigma_{yy}) \\ne 0$', en: '$\\sigma_{zz} = \\nu(\\sigma_{xx}+\\sigma_{yy}) \\ne 0$' },
            ],
            [
              { es: 'Rigidez aparente', en: 'Apparent stiffness' },
              { es: 'Menor', en: 'Lower' },
              { es: '**Mayor** - el confinamiento rigidiza', en: '**Higher** - confinement stiffens it' },
            ],
            [
              { es: 'Espesor del modelo', en: 'Model thickness' },
              { es: 'Es un dato: el espesor real', en: 'Is an input: the real thickness' },
              { es: 'Se toma una unidad (1 m, 1 mm)', en: 'Taken as unity (1 m, 1 mm)' },
            ],
            [
              { es: 'Ejemplos', en: 'Examples' },
              { es: 'Chapa con agujero, ménsula recortada, placa traccionada', en: 'Plate with a hole, cut-out bracket, tensioned sheet' },
              { es: 'Presa, túnel, tubería larga, rodamiento de rodillos, extrusión', en: 'Dam, tunnel, long pipeline, roller bearing, extrusion' },
            ],
            [
              { es: 'Riesgo numérico', en: 'Numerical risk' },
              { es: 'Ninguno especial', en: 'Nothing special' },
              { es: 'Bloqueo volumétrico si $\\nu \\to 0.5$', en: 'Volumetric locking if $\\nu \\to 0.5$' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error clásico', en: 'The classic mistake' },
          text: {
            es: 'Mallar una **chapa delgada** y dejar activada la opción de deformación plana (que suele ser la predeterminada en varios paquetes). El modelo corre perfectamente y te devuelve una pieza **más rígida de lo real**: estás diciéndole al solver que el material de alrededor impide la contracción de Poisson en el espesor, cuando en realidad no hay nada ahí. Para $\\nu = 0.3$ la rigidez aparente sube cerca de un 10 %; para un elastómero, varios órdenes de magnitud. Nada en la pantalla te avisa.',
            en: 'Meshing a **thin sheet** and leaving plane strain switched on (it is the default in several packages). The model runs perfectly and hands you a part that is **stiffer than reality**: you have told the solver that surrounding material prevents the Poisson contraction through the thickness, when in fact there is nothing there. For $\\nu = 0.3$ the apparent stiffness rises by roughly 10 %; for an elastomer, by orders of magnitude. Nothing on screen warns you.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Regla mnemotécnica que funciona: **lo delgado respira, lo largo está atrapado.** Si la dirección $z$ es un espesor libre, es esfuerzo plano. Si la dirección $z$ es material que continúa indefinidamente, es deformación plana.',
            en: 'A mnemonic that works: **thin things breathe, long things are trapped.** If the $z$ direction is a free thickness, it is plane stress. If the $z$ direction is material that keeps going, it is plane strain.',
          },
        },

        { kind: 'h', text: { es: 'El tercer caso: axisimetría', en: 'The third case: axisymmetry' } },
        {
          kind: 'p',
          text: {
            es: 'Si la geometría, el material, las cargas y los apoyos son todos de revolución alrededor de un eje, basta con mallar la **sección meridiana**. Un recipiente a presión, una brida, un disco de freno o una probeta de tracción con entalla entran aquí. Es la idealización 2D más rentable que existe: resultados 3D completos con una malla plana.',
            en: 'If geometry, material, loads and supports are all of revolution about an axis, you only need to mesh the **meridian section**. A pressure vessel, a flange, a brake disc or a notched tensile specimen all qualify. It is the most profitable 2-D idealisation there is: full 3-D results from a flat mesh.',
          },
        },
        {
          kind: 'math',
          id: 'mech-axisymmetric-strain',
          name: { es: 'Deformación circunferencial en axisimetría', en: 'Hoop strain in axisymmetry' },
          tex: '\\varepsilon_{\\theta} = \\frac{u_r}{r}',
          tags: ['axisymmetric', 'strain', 'fem'],
          caption: {
            es: 'La cuarta componente del problema axisimétrico. Aparece sin derivar nada: simplemente, mover un punto hacia fuera en $r$ alarga la circunferencia que lo contiene.',
            en: 'The fourth component of the axisymmetric problem. It appears without differentiating anything: moving a point outward in $r$ simply lengthens the circle it sits on.',
          },
          vars: [
            { sym: '\\varepsilon_{\\theta}', desc: { es: 'Deformación circunferencial (*hoop*)', en: 'Hoop (circumferential) strain' }, unit: '-' },
            { sym: 'u_r', desc: { es: 'Desplazamiento radial', en: 'Radial displacement' }, unit: '\\mathrm{m}' },
            { sym: 'r', desc: { es: 'Radio del punto', en: 'Radius of the point' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'La axisimetría exige que **todo** sea de revolución, incluidas las cargas. Un recipiente con una tubuladura lateral, una brida con agujeros de tornillo o un disco con una carga puntual no son axisimétricos, por muy redonda que sea la pieza.',
            en: 'Axisymmetry requires **everything** to be of revolution, loads included. A vessel with a side nozzle, a flange with bolt holes, or a disc with a point load are not axisymmetric, however round the part looks.',
          },
        },

        { kind: 'h', text: { es: 'Cómo decidir en treinta segundos', en: 'How to decide in thirty seconds' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: '¿Es de revolución, con cargas de revolución?', en: 'Is it of revolution, with loads of revolution?' },
              text: {
                es: 'Si sí: **axisimétrico**. Mallas la sección meridiana y obtienes esfuerzos radiales, axiales, circunferenciales y cortantes. Es la opción más barata y más precisa de las tres.',
                en: 'If yes: **axisymmetric**. Mesh the meridian section and you get radial, axial, hoop and shear stresses. It is the cheapest and most accurate of the three.',
              },
            },
            {
              title: { es: '¿La tercera dimensión es un espesor pequeño y libre?', en: 'Is the third dimension a small, free thickness?' },
              text: {
                es: 'Si sí, y la carga está contenida en el plano: **esfuerzo plano**. Regla práctica: espesor menor que una décima parte de la dimensión menor en el plano.',
                en: 'If yes, and the load lies in the plane: **plane stress**. Rule of thumb: thickness below one tenth of the smallest in-plane dimension.',
              },
            },
            {
              title: { es: '¿La tercera dimensión es larga y de sección constante?', en: 'Is the third dimension long and of constant section?' },
              text: {
                es: 'Si sí, y la carga no varía a lo largo de ella: **deformación plana**, y modelas una rebanada de espesor unidad lejos de los extremos.',
                en: 'If yes, and the loading does not vary along it: **plane strain**, modelling a unit-thickness slice far from the ends.',
              },
            },
            {
              title: { es: 'Si ninguna responde que sí', en: 'If none of them says yes' },
              text: {
                es: 'Entonces el problema es **tridimensional** y cualquier idealización 2D introducirá un error que no puedes acotar. No fuerces: el ahorro no compensa.',
                en: 'Then the problem is **three-dimensional** and any 2-D idealisation introduces an error you cannot bound. Don’t force it: the saving isn’t worth it.',
              },
            },
            {
              title: { es: 'Verifica siempre contra los extremos', en: 'Always check against the ends' },
              text: {
                es: 'Las idealizaciones 2D fallan cerca de los bordes libres de la dirección ignorada. En una presa, la deformación plana vale en el centro y no vale junto a los estribos. Si lo que te interesa está precisamente ahí, necesitas 3D.',
                en: '2-D idealisations fail near the free ends of the ignored direction. In a dam, plane strain holds in the middle and fails next to the abutments. If what interests you is precisely there, you need 3-D.',
              },
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Con esto cierras la física. Ya sabes qué resuelve el solver y cómo leerlo. Lo que viene ahora es la maquinaria: cómo se convierte todo esto en matrices ([Módulo 3](/learn/formulation/minimum-potential-energy)) y con qué elementos lo discretizas ([Módulo 4](/learn/elements/2d-elements)).',
            en: 'That closes the physics. You now know what the solver solves and how to read it. What comes next is the machinery: how all this becomes matrices ([Module 3](/learn/formulation/minimum-potential-energy)) and which elements you discretise it with ([Module 4](/learn/elements/2d-elements)).',
          },
        },
      ],
    },
  ],
}
