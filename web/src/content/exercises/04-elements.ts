import type { Exercise } from '../types'

export const elementsExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-elem-truss-stiffness',
    moduleId: 'elements',
    lessonId: 'bar-and-beam-elements',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 20,
    title: {
      es: 'Celosía de dos barras: ensamblaje con transformación',
      en: 'Two-bar truss: assembly with transformation',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Dos barras de acero articuladas forman una celosía simétrica. Los nodos 1 y 2 están articulados a un techo rígido y el nodo 3, donde se juntan las dos barras, soporta una carga vertical. Ensambla la rigidez del nodo libre, resuelve los desplazamientos y recupera la fuerza axial y el esfuerzo de cada barra.',
          en: 'Two pin-jointed steel bars form a symmetric truss. Nodes 1 and 2 are pinned to a rigid ceiling, and node 3, where the two bars meet, carries a vertical load. Assemble the free node’s stiffness, solve for displacements, and recover the axial force and stress in each bar.',
        },
      },
      {
        kind: 'code',
        lang: 'modelo',
        code:
          '  ////1////            ////2////                     \n' +
          '      \\ (-1.5, 0)    / (1.5, 0)                     \n' +
          '       \\            /     L = 2.5 m cada barra      \n' +
          '        \\          /      sin θ = 0.8, cos θ = 0.6  \n' +
          '         \\        /                                 \n' +
          '          \\      /                                  \n' +
          '           \\    /                                   \n' +
          '            \\  /                                    \n' +
          '             \\/  3  (0, -2)                         \n' +
          '              |                                      \n' +
          '              v  P = 20 kN                           ',
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Dos barras bastan para sujetar el nodo 3 porque eliminan los dos movimientos de cuerpo rígido que tiene un punto en 2D. Si quitaras una, el nodo podría girar libremente alrededor de la otra y la matriz saldría singular.',
          en: 'Two bars are enough to hold node 3 because they remove the two rigid-body motions a point has in 2-D. Remove one and the node could swing freely about the other, and the matrix would come out singular.',
        },
      },
    ],
    given: [
      { sym: 'A', value: '500\\,\\text{mm}^2', desc: { es: 'Área de cada barra', en: 'Area of each bar' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young del acero', en: 'Young’s modulus of the steel' } },
      { sym: 'L', value: '2.5\\,\\text{m}', desc: { es: 'Longitud de cada barra', en: 'Length of each bar' } },
      { sym: 'P', value: '20\\,\\text{kN}', desc: { es: 'Carga vertical descendente en el nodo 3', en: 'Downward vertical load at node 3' } },
    ],
    find: {
      es: 'Los desplazamientos $u_3$ y $v_3$, la fuerza axial de cada barra y el esfuerzo normal.',
      en: 'The displacements $u_3$ and $v_3$, the axial force in each bar, and the normal stress.',
    },
    steps: [
      {
        title: { es: 'Rigidez axial de una barra', en: 'Axial stiffness of one bar' },
        text: {
          es: 'En su propio eje, cada barra es un resorte. Trabajamos todo en unidades SI base desde el principio.',
          en: 'Along its own axis each bar is a spring. We work in base SI units throughout.',
        },
        tex: '\\frac{AE}{L} = \\frac{(5\\times10^{-4})(200\\times10^{9})}{2.5} = \\frac{1\\times10^{8}}{2.5} = 4\\times10^{7}\\ \\mathrm{N/m}',
      },
      {
        title: { es: 'Cosenos directores', en: 'Direction cosines' },
        text: {
          es: 'La transformación a globales solo necesita la orientación del eje de cada barra, medida desde el nodo libre. Barra 3–1 apunta arriba y a la izquierda; barra 3–2, arriba y a la derecha.',
          en: 'The transformation to global axes needs only each bar’s axis orientation, measured from the free node. Bar 3–1 points up and left; bar 3–2, up and right.',
        },
        tex: '\\text{barra 3–1}: (c,s) = (-0.6,\\,0.8) \\qquad \\text{barra 3–2}: (c,s) = (0.6,\\,0.8)',
      },
      {
        title: { es: 'Contribución de cada barra al nodo libre', en: 'Each bar’s contribution at the free node' },
        text: {
          es: 'El bloque $2\\times2$ de la rigidez global que afecta al nodo 3 se obtiene proyectando la rigidez axial sobre los ejes globales. Es el producto $[T]\\T[k][T]$ reducido a los GDL que nos interesan.',
          en: 'The $2\\times2$ block of global stiffness acting on node 3 comes from projecting the axial stiffness onto the global axes. It is the product $[T]\\T[k][T]$ restricted to the DOF we care about.',
        },
        tex: '[k_{33}^{(e)}] = \\frac{AE}{L}\\begin{bmatrix} c^2 & cs \\\\ cs & s^2 \\end{bmatrix}',
      },
      {
        title: { es: 'Ensamblar: sumar las dos', en: 'Assemble: add the two' },
        text: {
          es: 'Barra 3–1 aporta $c^2=0.36$, $s^2=0.64$, $cs=-0.48$. Barra 3–2 aporta lo mismo pero con $cs=+0.48$. **Los términos cruzados se cancelan por simetría**, y eso nos dice de antemano que el nodo 3 no se moverá horizontalmente.',
          en: 'Bar 3–1 contributes $c^2=0.36$, $s^2=0.64$, $cs=-0.48$. Bar 3–2 contributes the same but with $cs=+0.48$. **The cross terms cancel by symmetry**, which tells us in advance that node 3 will not move horizontally.',
        },
        tex: '[K_{33}] = 4\\times10^{7}\\begin{bmatrix} 0.72 & 0 \\\\ 0 & 1.28 \\end{bmatrix} = \\begin{bmatrix} 2.88\\times10^{7} & 0 \\\\ 0 & 5.12\\times10^{7} \\end{bmatrix}\\ \\mathrm{N/m}',
      },
      {
        title: { es: 'Resolver', en: 'Solve' },
        text: {
          es: 'Como la matriz es diagonal, las dos ecuaciones se desacoplan. La horizontal da cero porque no hay carga horizontal y no hay acoplamiento.',
          en: 'Since the matrix is diagonal the two equations uncouple. The horizontal one gives zero because there is no horizontal load and no coupling.',
        },
        tex: 'u_3 = 0, \\qquad v_3 = \\frac{-20\\,000}{5.12\\times10^{7}} = -3.91\\times10^{-4}\\ \\mathrm{m} = -0.391\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Recuperar la fuerza axial', en: 'Recover the axial force' },
        text: {
          es: 'El alargamiento de una barra es la **proyección** del desplazamiento nodal sobre su eje. Para la barra 1–3, el vector unitario de 1 hacia 3 es $(0.6, -0.8)$.',
          en: 'A bar’s elongation is the **projection** of the nodal displacement onto its axis. For bar 1–3, the unit vector from 1 to 3 is $(0.6, -0.8)$.',
        },
        tex: '\\delta_{\\text{axial}} = (0)(0.6) + (-3.91\\times10^{-4})(-0.8) = 3.13\\times10^{-4}\\ \\mathrm{m}',
      },
      {
        title: { es: 'Fuerza y esfuerzo', en: 'Force and stress' },
        text: {
          es: 'Alargamiento positivo significa **tracción**, lo cual tiene sentido: la carga cuelga del nodo 3 y estira las dos barras.',
          en: 'A positive elongation means **tension**, which makes sense: the load hangs from node 3 and stretches both bars.',
        },
        tex: 'F = \\frac{AE}{L}\\,\\delta_{\\text{axial}} = 4\\times10^{7}(3.13\\times10^{-4}) = 12.5\\ \\mathrm{kN} \\qquad \\sigma = \\frac{F}{A} = \\frac{12\\,500}{5\\times10^{-4}} = 25\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Verificar con estática elemental', en: 'Verify with elementary statics' },
        text: {
          es: 'El equilibrio vertical del nodo 3 exige $2F\\sin\\theta = P$, es decir $F = 20/(2 \\times 0.8) = 12.5$ kN ✓. Y la rigidez equivalente debe ser $k = 2(AE/L)\\sin^2\\theta = 2(4\\times10^7)(0.64) = 5.12\\times10^7$ N/m ✓. El MEF ha reproducido exactamente la solución analítica, porque el campo de desplazamientos real de una barra traccionada es lineal y el elemento lineal lo representa sin error.',
          en: 'Vertical equilibrium at node 3 requires $2F\\sin\\theta = P$, i.e. $F = 20/(2 \\times 0.8) = 12.5$ kN ✓. And the equivalent stiffness must be $k = 2(AE/L)\\sin^2\\theta = 2(4\\times10^7)(0.64) = 5.12\\times10^7$ N/m ✓. FEM reproduced the analytical solution exactly, because the true displacement field of an axially loaded bar is linear and the linear element represents it with no error.',
        },
      },
    ],
    answer: {
      es: '$u_3 = 0$, $v_3 = -0.391$ mm, $F = 12.5$ kN de tracción en cada barra, $\\sigma = 25$ MPa.',
      en: '$u_3 = 0$, $v_3 = -0.391$ mm, $F = 12.5$ kN tension in each bar, $\\sigma = 25$ MPa.',
    },
    answerTex: 'v_3 = -0.391\\ \\mathrm{mm}, \\quad F = 12.5\\ \\mathrm{kN}, \\quad \\sigma = 25\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-elem-cantilever-order',
    moduleId: 'elements',
    lessonId: 'element-order',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Orden del elemento en una viga en voladizo',
      en: 'Element order on a cantilever',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de acero de sección cuadrada está empotrada en un extremo y cargada transversalmente en el otro. Se analiza con tres mallas distintas. Calcula la solución analítica de referencia y evalúa qué malla sirve y cuál no.',
          en: 'A square-section steel bar is built in at one end and loaded transversely at the other. It is analysed with three different meshes. Compute the analytical reference and judge which mesh is usable and which is not.',
        },
      },
      {
        kind: 'table',
        head: [
          { es: 'Malla', en: 'Mesh' },
          { es: 'Elemento', en: 'Element' },
          { es: 'Tamaño', en: 'Size' },
          { es: 'Nodos', en: 'Nodes' },
          { es: 'Flecha en punta', en: 'Tip deflection' },
        ],
        rows: [
          [{ es: 'A', en: 'A' }, { es: 'Tet4', en: 'Tet4' }, { es: '10 mm', en: '10 mm' }, { es: '350', en: '350' }, { es: '0.38 mm', en: '0.38 mm' }],
          [{ es: 'B', en: 'B' }, { es: 'Tet4', en: 'Tet4' }, { es: '2.5 mm', en: '2.5 mm' }, { es: '22 000', en: '22,000' }, { es: '0.87 mm', en: '0.87 mm' }],
          [{ es: 'C', en: 'C' }, { es: 'Tet10', en: 'Tet10' }, { es: '10 mm', en: '10 mm' }, { es: '1 900', en: '1,900' }, { es: '0.99 mm', en: '0.99 mm' }],
        ],
      },
    ],
    given: [
      { sym: 'L', value: '200\\,\\text{mm}', desc: { es: 'Longitud del voladizo', en: 'Cantilever length' } },
      { sym: 'b \\times h', value: '20 \\times 20\\,\\text{mm}', desc: { es: 'Sección cuadrada', en: 'Square section' } },
      { sym: 'P', value: '1000\\,\\text{N}', desc: { es: 'Carga transversal en la punta', en: 'Transverse tip load' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
    ],
    find: {
      es: 'La flecha y el esfuerzo máximo teóricos, el error de cada malla y los GDL de cada una.',
      en: 'The theoretical deflection and peak stress, each mesh’s error, and each one’s DOF count.',
    },
    steps: [
      {
        title: { es: 'Momento de inercia', en: 'Second moment of area' },
        text: {
          es: 'Trabajamos en N y mm, que es el sistema coherente habitual: los esfuerzos saldrán directamente en MPa.',
          en: 'We work in N and mm, the usual consistent system: stresses will come out directly in MPa.',
        },
        tex: 'I = \\frac{bh^3}{12} = \\frac{20 \\times 20^3}{12} = 13\\,333\\ \\mathrm{mm^4}',
      },
      {
        title: { es: 'Flecha teórica', en: 'Theoretical deflection' },
        text: {
          es: 'Solución clásica de Euler–Bernoulli para voladizo con carga en punta. Sale exactamente 1 mm, lo que hace muy cómodo comparar.',
          en: 'The classic Euler–Bernoulli solution for a tip-loaded cantilever. It comes out at exactly 1 mm, which makes comparison easy.',
        },
        tex: '\\delta = \\frac{PL^3}{3EI} = \\frac{1000 \\times 200^3}{3 \\times 200\\,000 \\times 13\\,333} = \\frac{8\\times10^{9}}{8\\times10^{9}} = 1.00\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Corrección por cortante', en: 'Shear correction' },
        text: {
          es: 'Con $L/h = 10$, la teoría de Timoshenko añade un 0.8 % más de flecha. Es decir, la referencia «exacta» 3D está en torno a 1.008 mm — despreciable aquí, pero conviene saber que existe para no confundirla con el error de malla.',
          en: 'At $L/h = 10$, Timoshenko theory adds another 0.8 % of deflection. So the “exact” 3-D reference is around 1.008 mm — negligible here, but worth knowing so you do not confuse it with mesh error.',
        },
        tex: '\\frac{\\delta_{\\text{cortante}}}{\\delta_{\\text{flexión}}} \\approx 0.78\\left(\\frac{h}{L}\\right)^2 = 0.78(0.1)^2 = 0.008',
      },
      {
        title: { es: 'Esfuerzo máximo', en: 'Peak stress' },
        text: {
          es: 'En la fibra extrema del empotramiento. Ojo: en el modelo de elementos finitos ese punto está sobre una arista empotrada, así que allí habrá una **singularidad**; compara el esfuerzo un poco alejado del empotramiento, no justo encima.',
          en: 'At the extreme fibre of the built-in end. Careful: in the finite element model that point sits on a fixed edge, so there will be a **singularity** there; compare the stress slightly away from the support, not right on it.',
        },
        tex: '\\sigma_{\\max} = \\frac{Mc}{I} = \\frac{(1000 \\times 200)(10)}{13\\,333} = 150\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Errores de cada malla', en: 'Error of each mesh' },
        text: {
          es: 'La malla A, con elementos de 10 mm, tiene solo dos elementos a través del canto y da un error del **62 %** por el lado inseguro: predice una pieza mucho más rígida de lo real. La malla B mejora al refinar, pero sigue un 13 % por debajo después de multiplicar los nodos por 60.',
          en: 'Mesh A, with 10 mm elements, has just two elements through the depth and is **62 %** wrong on the unsafe side: it predicts a far stiffer part than reality. Mesh B improves on refinement but is still 13 % low after multiplying the node count by 60.',
        },
        tex: 'e_A = \\frac{0.38-1.00}{1.00} = -62\\,\\% \\qquad e_B = -13\\,\\% \\qquad e_C = -1\\,\\%',
      },
      {
        title: { es: 'Grados de libertad', en: 'Degrees of freedom' },
        text: {
          es: 'A 3 GDL por nodo. La malla C alcanza un error del 1 % con **menos de la décima parte** de las incógnitas que la malla B necesita para quedarse en el 13 %. Y como el costo del solver escala entre $\\mathcal{O}(n^2)$ y $\\mathcal{O}(n^3)$, la diferencia de tiempo es mucho mayor que el factor 35.',
          en: 'At 3 DOF per node. Mesh C reaches 1 % error with **less than a tenth** of the unknowns mesh B needs to sit at 13 %. And since solver cost scales between $\\mathcal{O}(n^2)$ and $\\mathcal{O}(n^3)$, the time difference is far larger than the factor of 35.',
        },
        tex: 'n_A = 1\\,050, \\qquad n_B = 66\\,000, \\qquad n_C = 5\\,700',
      },
      {
        title: { es: 'La conclusión', en: 'The conclusion' },
        text: {
          es: 'La malla C gana en todo: menos nodos que B, menos tiempo, menos memoria y veinte veces menos error. Y el cambio costó **un clic** — subir el orden del elemento. Éste es el experimento que conviene hacer una vez en tu propio software, porque después ya no vuelves a dejar la malla en lineal por descuido.',
          en: 'Mesh C wins outright: fewer nodes than B, less time, less memory and twenty times less error. And the change cost **one click** — raising the element order. This is the experiment worth running once in your own software, because afterwards you never leave a mesh linear by accident again.',
        },
      },
    ],
    answer: {
      es: '$\\delta_{\\text{teórica}} = 1.00$ mm (1.008 mm con cortante), $\\sigma_{\\max} = 150$ MPa. Errores: A $-62\\,\\%$ (1 050 GDL), B $-13\\,\\%$ (66 000 GDL), C $-1\\,\\%$ (5 700 GDL). Se usa la malla C: menos incógnitas que B y veinte veces menos error.',
      en: '$\\delta_{\\text{theory}} = 1.00$ mm (1.008 mm with shear), $\\sigma_{\\max} = 150$ MPa. Errors: A $-62\\,\\%$ (1,050 DOF), B $-13\\,\\%$ (66,000 DOF), C $-1\\,\\%$ (5,700 DOF). Use mesh C: fewer unknowns than B and twenty times less error.',
    },
    answerTex: '\\delta = 1.00\\ \\mathrm{mm}, \\quad \\sigma_{\\max} = 150\\ \\mathrm{MPa}, \\quad e_C = -1\\,\\%',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-elem-shell-vs-solid',
    moduleId: 'elements',
    lessonId: 'plate-and-shell-elements',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 20,
    title: {
      es: 'Panel rigidizado: ¿cáscara o sólido?',
      en: 'Stiffened panel: shell or solid?',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Hay que analizar un panel de acero de 800 × 600 mm y 3 mm de espesor, rigidizado con nervios cada 200 mm, sometido a una presión uniforme. Justifica con números la elección del tipo de elemento, estima el tamaño de cada modelo y comprueba si la hipótesis de pequeños desplazamientos se sostiene.',
          en: 'An 800 × 600 mm steel panel, 3 mm thick, stiffened every 200 mm, has to be analysed under uniform pressure. Justify the element choice with numbers, estimate the size of each model, and check whether the small-displacement assumption holds.',
        },
      },
    ],
    given: [
      { sym: 't', value: '3\\,\\text{mm}', desc: { es: 'Espesor de la chapa', en: 'Sheet thickness' } },
      { sym: 'a', value: '200\\,\\text{mm}', desc: { es: 'Separación entre nervios (lado del vano)', en: 'Stiffener spacing (bay side)' } },
      { sym: 'p', value: '0.15\\,\\text{MPa}', desc: { es: 'Presión uniforme (1.5 bar)', en: 'Uniform pressure (1.5 bar)' } },
      { sym: 'E,\\ \\nu', value: '200\\,\\text{GPa},\\ 0.3', desc: { es: 'Propiedades del acero', en: 'Steel properties' } },
    ],
    find: {
      es: 'La relación $t/a$, la rigidez a flexión $D$, la flecha de un vano, el tamaño de ambos modelos y la decisión final.',
      en: 'The $t/a$ ratio, the flexural rigidity $D$, a bay’s deflection, the size of both models, and the final decision.',
    },
    steps: [
      {
        title: { es: 'Comprobar la esbeltez', en: 'Check the slenderness' },
        text: {
          es: 'La dimensión característica no es el panel completo, sino el **vano entre nervios**: es ahí donde ocurre la flexión local. Con $t/a = 1/67$, muy por debajo de $1/20$, la teoría de cáscara delgada es plenamente válida.',
          en: 'The characteristic dimension is not the full panel but the **bay between stiffeners**: that is where local bending happens. With $t/a = 1/67$, well under $1/20$, thin shell theory is fully valid.',
        },
        tex: '\\frac{t}{a} = \\frac{3}{200} = \\frac{1}{67} \\;<\\; \\frac{1}{20} \\quad \\checkmark',
      },
      {
        title: { es: 'Rigidez a flexión de la chapa', en: 'Flexural rigidity of the sheet' },
        text: {
          es: 'El equivalente del $EI$ de una viga, por unidad de ancho. Fíjate en el cubo del espesor: un error de 0.5 mm al asignar $t$ cambia la rigidez un 60 %.',
          en: 'The plate equivalent of a beam’s $EI$, per unit width. Note the thickness cubed: a 0.5 mm slip when assigning $t$ changes the stiffness by 60 %.',
        },
        tex: 'D = \\frac{Et^3}{12(1-\\nu^2)} = \\frac{200\\,000 \\times 27}{12 \\times 0.91} = 4.95\\times10^{5}\\ \\mathrm{N\\,mm}',
      },
      {
        title: { es: 'Flecha de un vano', en: 'Deflection of one bay' },
        text: {
          es: 'Tomando un vano cuadrado simplemente apoyado en los nervios, el coeficiente clásico de Timoshenko para placa cuadrada es 0.00406.',
          en: 'Taking one square bay simply supported on the stiffeners, Timoshenko’s classical coefficient for a square plate is 0.00406.',
        },
        tex: 'w_{\\max} = 0.00406\\,\\frac{p\\,a^4}{D} = 0.00406 \\times \\frac{0.15 \\times 200^4}{4.95\\times10^{5}} = 1.97\\ \\mathrm{mm}',
      },
      {
        title: { es: 'La comprobación que casi nadie hace', en: 'The check almost nobody runs' },
        text: {
          es: 'La teoría lineal de placas vale mientras $w \\lesssim t/2$. Aquí $w/t = 1.97/3 = 0.66$: **estamos fuera del rango lineal**. A partir de ahí la chapa empieza a resistir por efecto membrana, se vuelve mucho más rígida que lo que predice la teoría lineal y el análisis lineal **sobrestima** la flecha. Conclusión: este panel pide un análisis con grandes desplazamientos activados.',
          en: 'Linear plate theory holds while $w \\lesssim t/2$. Here $w/t = 1.97/3 = 0.66$: **we are outside the linear range**. Beyond that the sheet starts carrying load by membrane action, becomes far stiffer than linear theory predicts, and the linear analysis **overestimates** deflection. Conclusion: this panel calls for large-displacement analysis.',
        },
        tex: '\\frac{w_{\\max}}{t} = 0.66 \\;>\\; 0.5 \\quad \\Rightarrow \\quad \\text{no lineal geométrico}',
      },
      {
        title: { es: 'Tamaño del modelo de cáscaras', en: 'Size of the shell model' },
        text: {
          es: 'Con elementos de 10 mm tenemos 20 elementos por vano, de sobra para captar la flexión local. A 6 GDL por nodo, el modelo cabe holgadamente en cualquier portátil.',
          en: 'With 10 mm elements we get 20 per bay, plenty to capture the local bending. At 6 DOF per node the model fits comfortably on any laptop.',
        },
        tex: 'n_{\\text{elem}} = \\frac{800 \\times 600}{10^2} = 4\\,800 \\;\\Rightarrow\\; \\approx 4\\,900\\ \\text{nodos} \\;\\Rightarrow\\; \\approx 29\\,000\\ \\mathrm{GDL}',
      },
      {
        title: { es: 'Tamaño del modelo sólido equivalente', en: 'Size of the equivalent solid model' },
        text: {
          es: 'Para que elementos sólidos representen bien la flexión hacen falta al menos tres a través del espesor, es decir elementos de 1 mm. Y por calidad de malla la relación de aspecto no debería pasar de 5 o 10, lo que obliga a elementos pequeños también en el plano.',
          en: 'For solid elements to capture bending you need at least three through the thickness, i.e. 1 mm elements. And for mesh quality the aspect ratio should not exceed 5 or 10, which forces small elements in-plane too.',
        },
        tex: 'n_{\\text{elem}} \\approx \\frac{800 \\times 600 \\times 3}{1 \\times 5 \\times 5} \\approx 5.8\\times10^{4}\\ \\text{(aspecto 5)} \\;\\Rightarrow\\; \\approx 2\\times10^{5}\\ \\mathrm{GDL}',
      },
      {
        title: { es: 'Y aun así el sólido sería peor', en: 'And the solid would still be worse' },
        text: {
          es: 'El argumento decisivo no es el tamaño: es que con **tres elementos lineales a través del espesor** sigues sufriendo bloqueo por cortante, y con relaciones de aspecto de 5 la malla está en el límite de lo aceptable. Para igualar la precisión de la cáscara harían falta elementos cuadráticos y relación de aspecto más baja: fácilmente un millón de grados de libertad. El elemento de cáscara está formulado exactamente para este problema; el sólido no.',
          en: 'The decisive argument is not size: it is that with **three linear elements through the thickness** you still suffer shear locking, and at aspect ratios of 5 the mesh sits at the edge of acceptable. Matching the shell’s accuracy would need quadratic elements and lower aspect ratios: easily a million degrees of freedom. The shell element is formulated for exactly this problem; the solid is not.',
        },
      },
      {
        title: { es: 'Decisión y plan', en: 'Decision and plan' },
        text: {
          es: 'Cáscaras de 3 mm para la chapa, cáscaras o vigas para los nervios según su esbeltez, elementos de 10 mm, grandes desplazamientos activados y lectura de esfuerzos en superficie superior **e** inferior. Si además hubiera que estudiar el pie de una soldadura concreta, se hace un submodelo sólido local de esa zona, no el panel entero.',
          en: 'Shells of 3 mm for the sheet, shells or beams for the stiffeners depending on their slenderness, 10 mm elements, large displacement switched on, and stress read on top **and** bottom surfaces. If a particular weld toe also has to be assessed, build a local solid submodel of that region — not of the whole panel.',
        },
      },
    ],
    answer: {
      es: '$t/a = 1/67$: cáscara delgada plenamente válida. $D = 4.95\\times10^{5}$ N·mm, $w_{\\max} = 1.97$ mm, con $w/t = 0.66 > 0.5$, así que hace falta no linealidad geométrica. Modelo de cáscaras: ≈ 29 000 GDL; modelo sólido comparable: ≈ 200 000 GDL y **menos** preciso por bloqueo. Se elige cáscara.',
      en: '$t/a = 1/67$: thin shell fully valid. $D = 4.95\\times10^{5}$ N·mm, $w_{\\max} = 1.97$ mm, with $w/t = 0.66 > 0.5$, so geometric nonlinearity is needed. Shell model: ≈ 29,000 DOF; comparable solid model: ≈ 200,000 DOF and **less** accurate because of locking. Choose the shell.',
    },
    answerTex: 'D = 4.95\\times10^{5}\\ \\mathrm{N\\,mm}, \\quad w_{\\max} = 1.97\\ \\mathrm{mm}, \\quad w/t = 0.66',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-elem-tet-vs-hex',
    moduleId: 'elements',
    lessonId: '3d-elements',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 15,
    title: {
      es: 'Elegir el elemento sólido para cinco piezas',
      en: 'Choosing the solid element for five parts',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada una de estas cinco situaciones, elige el tipo de elemento sólido (Tet4, Tet10, Hex8 con integración reducida, Hex20) o la idealización alternativa, y justifica la elección en una frase. Donde proceda, estima el orden de magnitud del modelo.',
          en: 'For each of these five situations, choose the solid element type (Tet4, Tet10, reduced-integration Hex8, Hex20) or the alternative idealisation, and justify your choice in one sentence. Where relevant, estimate the model’s order of magnitude.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Un soporte fundido de aluminio con nervios, agujeros y radios de acuerdo variables, análisis estático lineal, se van a comparar seis variantes de diseño esta semana.',
            en: 'An aluminium cast bracket with ribs, holes and varying fillets, linear static analysis, six design variants to be compared this week.',
          },
          {
            es: 'Un bloque de caucho de 40 × 40 × 20 mm comprimido entre dos placas de acero, $\\nu = 0.4997$.',
            en: 'A 40 × 40 × 20 mm rubber block compressed between two steel plates, $\\nu = 0.4997$.',
          },
          {
            es: 'Una viga de sección rectangular maciza, 300 × 40 × 40 mm, en voladizo, para verificar un modelo contra $PL^3/3EI$.',
            en: 'A solid rectangular beam, 300 × 40 × 40 mm, cantilevered, to verify a model against $PL^3/3EI$.',
          },
          {
            es: 'La simulación de estampado de una chapa de 1.5 mm con contacto y grandes deformaciones plásticas, con código explícito.',
            en: 'Stamping simulation of a 1.5 mm sheet with contact and large plastic deformation, explicit code.',
          },
          {
            es: 'Un eje escalonado con un chavetero, donde interesa la concentración de esfuerzos en el fondo del chavetero.',
            en: 'A stepped shaft with a keyway, where the stress concentration at the keyway root is what matters.',
          },
        ],
      },
    ],
    find: {
      es: 'El tipo de elemento o idealización para cada caso, con justificación y, donde aplique, la estrategia de mallado.',
      en: 'The element type or idealisation for each case, with justification and, where relevant, the meshing strategy.',
    },
    hints: [
      {
        es: 'Empieza siempre por la misma pregunta: ¿tiene esta pieza una dimensión claramente más pequeña que las otras dos? Si la tiene, la respuesta puede no ser un elemento sólido en absoluto.',
        en: 'Always start with the same question: does this part have one dimension clearly smaller than the other two? If so, the answer may not be a solid element at all.',
      },
      {
        es: 'Para el caucho, piensa en el denominador $(1-2\\nu)$ de la matriz constitutiva. ¿Qué le pasa a un elemento estándar cuando el material no puede cambiar de volumen?',
        en: 'For the rubber, think about the $(1-2\\nu)$ denominator in the constitutive matrix. What happens to a standard element when the material cannot change volume?',
      },
      {
        es: 'Para el caso 3, recuerda que un prisma recto es trivialmente barrible: el mallador te dará hexaedros sin esfuerzo, y en flexión pura son imbatibles por grado de libertad.',
        en: 'For case 3, remember a straight prism is trivially sweepable: the mesher will give you hexes effortlessly, and in pure bending they are unbeatable per degree of freedom.',
      },
      {
        es: 'En dinámica explícita el paso de tiempo estable depende del tamaño del elemento más pequeño, y los nodos intermedios lo reducen. Eso elimina una familia entera de la lista.',
        en: 'In explicit dynamics the stable time step depends on the smallest element, and midside nodes shrink it. That eliminates one whole family from the list.',
      },
    ],
    answer: {
      es: '**1. Tet10.** La geometría con nervios y radios no es barrible; mallar con hexaedros costaría días y hay seis variantes. Tet10 es automático, correcto en flexión y sigue los radios con aristas curvas. Tamaño típico: 300 000–800 000 GDL. **2. Hexaedros híbridos** (formulación mixta presión–desplazamiento, *hybrid*), con material hiperelástico y grandes deformaciones. Con elementos estándar habría **bloqueo volumétrico** severo: el bloque saldría órdenes de magnitud más rígido. Un Tet4 aquí es directamente inútil. **3. Hex8 con integración reducida**, barrido a lo largo del eje, 4–6 elementos por el canto. El prisma es trivialmente barrible y el Hex8 reducido reproduce la flexión casi exactamente con muy pocos GDL; es la mejor verificación posible contra $PL^3/3EI$. Un Tet10 también valdría, con más nodos. **4. Ninguno de los sólidos: elementos de cáscara** con varios puntos de integración a través del espesor. $t/L$ es diminuto, el estampado es flexión pura de chapa, y los códigos explícitos están diseñados para cáscaras lineales con integración reducida y control de hourglass. Elementos cuadráticos reducirían el paso de tiempo estable sin ninguna ventaja. **5. Tet10 con refinamiento local**, o mejor aún **submodelado**: malla gruesa del eje completo para capturar la distribución global y un submodelo fino del chavetero con el campo de desplazamientos del modelo grande como condición de frontera. El fondo del chavetero es un radio pequeño; necesitas al menos 6–8 elementos cuadráticos a lo largo de ese radio, y hacerlo en toda la pieza sería un desperdicio.',
      en: '**1. Tet10.** Geometry with ribs and fillets is not sweepable; hex meshing would take days and there are six variants. Tet10 is automatic, correct in bending, and follows fillets with curved edges. Typical size: 300,000–800,000 DOF. **2. Hybrid hexahedra** (mixed pressure–displacement formulation), with a hyperelastic material and large strains. Standard elements would suffer severe **volumetric locking**: the block would come out orders of magnitude too stiff. A Tet4 here is simply useless. **3. Reduced-integration Hex8**, swept along the axis, 4–6 elements through the depth. The prism is trivially sweepable and the reduced Hex8 reproduces bending almost exactly with very few DOF; it is the best possible verification against $PL^3/3EI$. A Tet10 would also work, with more nodes. **4. None of the solids: shell elements** with several through-thickness integration points. $t/L$ is tiny, stamping is pure sheet bending, and explicit codes are built around linear reduced-integration shells with hourglass control. Quadratic elements would cut the stable time step for no benefit. **5. Tet10 with local refinement**, or better still **submodelling**: a coarse mesh of the whole shaft to capture the global distribution, plus a fine submodel of the keyway driven by the big model’s displacement field. The keyway root is a small radius; you need at least 6–8 quadratic elements along it, and doing that across the whole part would be waste.',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-elem-diagnose-pathology',
    moduleId: 'elements',
    lessonId: 'element-pathologies',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 18,
    title: {
      es: 'Diagnosticar cinco modelos sospechosos',
      en: 'Diagnosing five suspicious models',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Cinco colegas te enseñan resultados que no les cuadran. Para cada uno, identifica la patología, explica el mecanismo en una frase y propón el remedio más barato que lo resuelva de verdad.',
          en: 'Five colleagues show you results that do not add up. For each, identify the pathology, explain the mechanism in one sentence, and propose the cheapest fix that genuinely solves it.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Una chapa de 2 mm modelada con un único hexaedro lineal a través del espesor da una flecha seis veces menor que la calculada a mano con teoría de placas.',
            en: 'A 2 mm sheet modelled with a single linear hexahedron through the thickness gives a deflection six times smaller than a hand plate-theory calculation.',
          },
          {
            es: 'Un análisis elastoplástico corre bien en el régimen elástico, pero en cuanto la pieza plastifica la curva carga–desplazamiento se vuelve casi vertical y las reacciones se disparan.',
            en: 'An elastoplastic analysis runs fine in the elastic regime, but as soon as the part yields the load–displacement curve goes almost vertical and reactions shoot up.',
          },
          {
            es: 'Una simulación de impacto con hexaedros de integración reducida muestra, al exagerar la deformada, un patrón alternante de elementos estirados y comprimidos en forma de damero. La energía de hourglass es del 14 % de la interna.',
            en: 'An impact simulation with reduced-integration hexes shows, on an exaggerated deformed shape, an alternating chequerboard of stretched and compressed elements. Hourglass energy is 14 % of internal energy.',
          },
          {
            es: 'El esfuerzo máximo de von Mises en una esquina interior viva sube de 420 a 610 y a 880 MPa en tres refinamientos sucesivos, sin estabilizarse.',
            en: 'Peak von Mises stress at a sharp internal corner rises from 420 to 610 to 880 MPa over three successive refinements, never settling.',
          },
          {
            es: 'Una ménsula mallada con tetraedros lineales a 5 mm da 0.41 mm de flecha; con los mismos tetraedros a 1 mm da 0.88 mm; el cálculo a mano da 1.05 mm. El colega concluye que su cálculo a mano está mal.',
            en: 'A bracket meshed with 5 mm linear tets deflects 0.41 mm; with the same tets at 1 mm, 0.88 mm; the hand calculation gives 1.05 mm. The colleague concludes the hand calculation is wrong.',
          },
        ],
      },
    ],
    find: {
      es: 'La patología, el mecanismo y el remedio más eficiente en cada caso.',
      en: 'The pathology, the mechanism, and the most efficient fix in each case.',
    },
    hints: [
      {
        es: 'Dos de los cinco casos son **bloqueo**: el modelo sale demasiado rígido. Uno es un modo espurio: el modelo sale demasiado blando. Uno no es una patología del elemento en absoluto.',
        en: 'Two of the five are **locking**: the model comes out too stiff. One is a spurious mode: the model comes out too soft. One is not an element pathology at all.',
      },
      {
        es: 'Para el caso 2, piensa qué le pasa al coeficiente de Poisson efectivo cuando el flujo plástico empieza. El flujo plástico conserva el volumen.',
        en: 'For case 2, think about what happens to the effective Poisson’s ratio once plastic flow starts. Plastic flow conserves volume.',
      },
      {
        es: 'En el caso 4, fíjate en que el valor **crece** sin converger. Compara ese comportamiento con el del caso 5, donde crece pero hacia un límite.',
        en: 'In case 4, notice the value **grows** without converging. Compare that behaviour with case 5, where it grows towards a limit.',
      },
      {
        es: 'Para el caso 5, calcula cuánto tendría que refinar el colega para llegar al 2 % de error extrapolando la tendencia, y compáralo con el costo de cambiar el orden del elemento.',
        en: 'For case 5, work out how much further the colleague would have to refine to reach 2 % error by extrapolating the trend, and compare that with the cost of changing the element order.',
      },
    ],
    answer: {
      es: '**1. Bloqueo por cortante.** Un hexaedro lineal no puede curvar sus aristas, así que la flexión genera una deformación de cortante espuria cuya energía crece con $(L/h)^2$ — con un solo elemento en 2 mm y aristas de 10 mm, el factor es enorme. Remedio más barato: **elemento de cáscara**, que además reduce el modelo. Si tiene que seguir siendo sólido: integración reducida con control de hourglass, modos incompatibles o elementos cuadráticos. **2. Bloqueo volumétrico.** El flujo plástico es incompresible, así que el material se comporta efectivamente con $\\nu \\to 0.5$ y cada punto de Gauss impone una restricción $\\varepsilon_v = 0$ que agota los GDL del elemento. Remedio: elementos **híbridos** o con integración selectiva (B-bar), y nunca tetraedros lineales. **3. Hourglassing.** La integración reducida deja sin rigidez el modo de flexión del elemento, y éste se propaga por la malla en damero. Con un 14 % de energía de hourglass el resultado **no es utilizable**: muy por encima del límite del 5 %. Remedio: subir el coeficiente de control de hourglass, refinar localmente y, sobre todo, repartir las cargas o los contactos puntuales que lo excitan. **4. No es una patología del elemento: es una singularidad del modelo.** Una esquina interior viva tiene esfuerzo matemáticamente infinito, así que el valor crece indefinidamente al refinar y **nunca** convergerá. Remedio: modelar el radio de acuerdo real, o evaluar por un método que no dependa del pico (linearización de esfuerzos, esfuerzo estructural, criterio de distancia crítica). **5. Bloqueo por cortante otra vez, y el colega se equivoca.** Los tetraedros lineales convergen al valor correcto, pero desde abajo y muy despacio: la secuencia 0.41 → 0.88 va claramente hacia 1.05. Extrapolando, llegar al 2 % exigiría elementos de unos 0.3 mm, es decir multiplicar los GDL por un factor de treinta y pico. Remedio: **cambiar a tetraedros cuadráticos** y volver a la malla de 5 mm; dará del orden de 1.03 mm con menos nodos que la malla de 1 mm.',
      en: '**1. Shear locking.** A linear hexahedron cannot curve its edges, so bending generates a spurious shear strain whose energy grows as $(L/h)^2$ — with one element across 2 mm and 10 mm in-plane edges, the factor is enormous. Cheapest fix: a **shell element**, which also shrinks the model. If it must stay solid: reduced integration with hourglass control, incompatible modes, or quadratic elements. **2. Volumetric locking.** Plastic flow is incompressible, so the material effectively behaves with $\\nu \\to 0.5$ and every Gauss point imposes an $\\varepsilon_v = 0$ constraint that exhausts the element’s DOF. Fix: **hybrid** or selectively integrated (B-bar) elements, and never linear tets. **3. Hourglassing.** Reduced integration leaves the element’s bending mode with no stiffness, and it propagates through the mesh as a chequerboard. At 14 % hourglass energy the result is **unusable**: far above the 5 % limit. Fix: raise the hourglass control coefficient, refine locally, and above all spread the point loads or contacts exciting it. **4. Not an element pathology: a model singularity.** A sharp internal corner has mathematically infinite stress, so the value grows without bound on refinement and will **never** converge. Fix: model the real fillet radius, or assess by a method that does not depend on the peak (stress linearisation, structural stress, critical distance). **5. Shear locking again — and the colleague is wrong.** Linear tets do converge to the right value, but from below and very slowly: the sequence 0.41 → 0.88 is clearly heading for 1.05. Extrapolating, reaching 2 % would need roughly 0.3 mm elements, i.e. thirty-odd times the DOF. Fix: **switch to quadratic tets** and go back to the 5 mm mesh; it will give around 1.03 mm with fewer nodes than the 1 mm mesh had.',
    },
  },
]
