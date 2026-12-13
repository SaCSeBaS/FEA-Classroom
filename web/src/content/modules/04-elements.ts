import type { Module } from '../types'

export const elements: Module = {
  id: 'elements',
  track: 'reference',
  number: 4,
  icon: 'element',
  title: { es: 'Tipos de elementos', en: 'Element types' },
  summary: {
    es: 'Barras, vigas, triángulos, cuadriláteros, tetraedros, hexaedros y cáscaras: qué sabe hacer cada uno, cuál elegir y cómo fallan cuando te equivocas.',
    en: 'Trusses, beams, triangles, quads, tets, hexes and shells: what each one can do, which to choose, and how they fail when you choose wrong.',
  },
  lessons: [
    // =======================================================================
    {
      id: 'bar-and-beam-elements',
      minutes: 16,
      title: { es: 'Elementos 1D: barra y viga', en: '1-D elements: truss and beam' },
      summary: {
        es: 'Dos elementos de dos nodos que parecen el mismo dibujo y no lo son. La diferencia está en los grados de libertad de rotación, y lo cambia todo.',
        en: 'Two two-node elements that look like the same drawing and are not. The difference is the rotational degrees of freedom, and it changes everything.',
      },
      objectives: [
        { es: 'Distinguir barra de viga por sus grados de libertad.', en: 'Tell truss from beam by their degrees of freedom.' },
        { es: 'Escribir la matriz de rigidez de ambos elementos.', en: 'Write the stiffness matrix of both elements.' },
        { es: 'Decidir entre Euler–Bernoulli y Timoshenko con un criterio numérico.', en: 'Decide between Euler–Bernoulli and Timoshenko with a numerical criterion.' },
        { es: 'Reconocer cuándo un modelo 1D es mejor que uno sólido.', en: 'Recognise when a 1-D model beats a solid one.' },
      ],
      keyTerms: ['truss-element', 'beam-element', 'euler-bernoulli-beam', 'timoshenko-beam'],
      exercises: ['ex-elem-truss-stiffness'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un elemento 1D representa un cuerpo en el que **una dimensión domina a las otras dos**. En lugar de mallar la sección, se la describe con propiedades: área, momentos de inercia, constante de torsión. El resultado es un modelo de decenas de grados de libertad donde el sólido equivalente tendría cientos de miles.',
            en: 'A 1-D element represents a body in which **one dimension dominates the other two**. Instead of meshing the cross-section, you describe it with properties: area, second moments of area, torsion constant. The result is a model with tens of degrees of freedom where the equivalent solid would have hundreds of thousands.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Los modelos de vigas no son un recurso anticuado. Una estructura de 2 000 barras resuelve en un segundo, se modifica en minutos y te permite comparar veinte variantes en una tarde. Ningún modelo sólido te da eso. La ingeniería estructural entera se hace así.',
            en: 'Beam models are not an outdated fallback. A 2,000-member structure solves in a second, takes minutes to modify, and lets you compare twenty variants in an afternoon. No solid model gives you that. All of structural engineering runs this way.',
          },
        },
        { kind: 'figure', diagram: 'element-family', caption: {
          es: 'El catálogo completo. Lo que distingue a cada familia no es su dibujo, sino qué campo de desplazamientos puede representar su interior.',
          en: 'The full catalogue. What separates each family is not the drawing, but which displacement field its interior can represent.',
        } },

        { kind: 'h', text: { es: 'La barra: solo axial', en: 'The truss: axial only' } },
        {
          kind: 'p',
          text: {
            es: 'Una barra (*truss*, *rod*, *link*) transmite únicamente fuerza a lo largo de su eje. Sus extremos se comportan como rótulas perfectas. Es el elemento más simple que existe y es, literalmente, un resorte con dirección en el espacio.',
            en: 'A truss element (*rod*, *link*) carries force only along its axis. Its ends behave as perfect pins. It is the simplest element there is — literally a spring with a direction in space.',
          },
        },
        {
          kind: 'math',
          id: 'elem-truss-stiffness',
          name: { es: 'Rigidez de un elemento barra (local)', en: 'Truss element stiffness (local)' },
          tex: '[k^e] = \\frac{AE}{L}\\begin{bmatrix} \\ \\ 1 & -1 \\\\ -1 & \\ \\ 1 \\end{bmatrix}',
          tags: ['element', 'truss', 'stiffness', '1d'],
          caption: {
            es: 'Idéntica a la de un resorte con $k = AE/L$. Sus filas suman cero — equilibrio — y por eso es singular por sí sola.',
            en: 'Identical to a spring with $k = AE/L$. Its rows sum to zero — equilibrium — which is why it is singular on its own.',
          },
          vars: [
            { sym: 'A', desc: { es: 'Área de la sección transversal', en: 'Cross-sectional area' }, unit: '\\mathrm{m^2}' },
            { sym: 'E', desc: { es: 'Módulo de Young', en: 'Young’s modulus' }, unit: '\\mathrm{Pa}' },
            { sym: 'L', desc: { es: 'Longitud del elemento', en: 'Element length' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'math',
          id: 'elem-transformation',
          name: { es: 'Transformación a coordenadas globales', en: 'Transformation to global coordinates' },
          tex: '[k^e]_{\\text{global}} = [T]\\T\\,[k^e]_{\\text{local}}\\,[T]',
          tags: ['element', 'assembly', 'fem'],
          caption: {
            es: 'La matriz $[T]$ contiene los cosenos directores del eje del elemento. Es el paso que permite ensamblar barras orientadas en cualquier dirección dentro del mismo sistema global.',
            en: 'The matrix $[T]$ holds the direction cosines of the element axis. It is the step that lets you assemble members at any orientation into one global system.',
          },
          vars: [
            { sym: '[T]', desc: { es: 'Matriz de rotación local → global', en: 'Local → global rotation matrix' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El modelo de barras que no se sostiene', en: 'The truss model that collapses' },
          text: {
            es: 'Si cargas un modelo de barras transversalmente a una de ellas, el nodo intermedio no tiene nada que lo sujete: la barra no ofrece rigidez perpendicular a su eje. El solver te dará «matriz singular» o desplazamientos enormes. **Una celosía solo es válida si todas las cargas entran por los nodos.**',
            en: 'Load a truss model transversely to one of its members and the mid node has nothing holding it: a truss offers no stiffness perpendicular to its axis. The solver gives you “singular matrix” or enormous displacements. **A truss model is only valid if every load enters through a node.**',
          },
        },

        { kind: 'h', text: { es: 'La viga: rotaciones y momentos', en: 'The beam: rotations and moments' } },
        {
          kind: 'p',
          text: {
            es: 'Una viga añade a cada nodo **grados de libertad de rotación**. Eso es lo que le permite transmitir momento flector y torsor, y lo que la convierte en el elemento de uso general para estructuras de barras.',
            en: 'A beam adds **rotational degrees of freedom** at each node. That is what lets it carry bending and torsional moment, and what makes it the general-purpose element for framed structures.',
          },
        },
        { kind: 'figure', diagram: 'beam-element-dof', caption: {
          es: 'Mismo dibujo, elementos distintos. La barra no sabe qué hacer con un momento; la viga lo transmite a través de la rotación nodal.',
          en: 'Same drawing, different elements. The truss has no idea what to do with a moment; the beam carries it through the nodal rotation.',
        } },
        {
          kind: 'math',
          id: 'elem-beam-stiffness',
          name: { es: 'Rigidez de un elemento viga 2D', en: '2-D beam element stiffness' },
          tex: '[k^e] = \\frac{EI}{L^3}\\begin{bmatrix} 12 & 6L & -12 & 6L \\\\ 6L & 4L^2 & -6L & 2L^2 \\\\ -12 & -6L & 12 & -6L \\\\ 6L & 2L^2 & -6L & 4L^2 \\end{bmatrix}',
          tags: ['element', 'beam', 'stiffness', 'bending'],
          caption: {
            es: 'Grados de libertad en el orden $\\{v_1, \\theta_1, v_2, \\theta_2\\}$. Sale de integrar la energía de flexión con funciones de forma **cúbicas de Hermite**, que interpolan a la vez el desplazamiento y su pendiente.',
            en: 'Degrees of freedom ordered $\\{v_1, \\theta_1, v_2, \\theta_2\\}$. It comes from integrating bending energy with **cubic Hermite** shape functions, which interpolate displacement and slope at once.',
          },
          vars: [
            { sym: 'I', desc: { es: 'Segundo momento de área respecto al eje de flexión', en: 'Second moment of area about the bending axis' }, unit: '\\mathrm{m^4}' },
            { sym: 'v_i', desc: { es: 'Flecha en el nodo $i$', en: 'Deflection at node $i$' }, unit: '\\mathrm{m}' },
            { sym: '\\theta_i', desc: { es: 'Giro en el nodo $i$', en: 'Rotation at node $i$' }, unit: '\\mathrm{rad}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'Un solo elemento viga ya es exacto', en: 'A single beam element is already exact' },
          text: {
            es: 'Como las funciones de forma son cúbicas y la deformada exacta de una viga con cargas nodales también lo es, **un único elemento reproduce la solución analítica sin error**. Por eso una viga en voladizo con carga en punta sale exactamente $PL^3/3EI$ con un elemento. Si tu modelo de vigas no da eso, el error está en las condiciones de frontera, no en la malla.',
            en: 'Because the shape functions are cubic and the exact deflected shape of a beam under nodal loads is also cubic, **a single element reproduces the analytical solution with no error**. That is why a cantilever with a tip load comes out exactly $PL^3/3EI$ with one element. If your beam model doesn’t, the error is in the boundary conditions, not in the mesh.',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'GDL por nodo (2D)', en: 'DOF per node (2-D)' },
            { es: 'GDL por nodo (3D)', en: 'DOF per node (3-D)' },
            { es: 'Qué transmite', en: 'What it carries' },
          ],
          rows: [
            [
              { es: 'Barra', en: 'Truss' },
              { es: '2 ($u, v$)', en: '2 ($u, v$)' },
              { es: '3 ($u, v, w$)', en: '3 ($u, v, w$)' },
              { es: 'Solo axial', en: 'Axial only' },
            ],
            [
              { es: 'Viga', en: 'Beam' },
              { es: '3 ($u, v, \\theta_z$)', en: '3 ($u, v, \\theta_z$)' },
              { es: '6 ($u,v,w,\\theta_x,\\theta_y,\\theta_z$)', en: '6 ($u,v,w,\\theta_x,\\theta_y,\\theta_z$)' },
              { es: 'Axial, cortante, flexión en 2 planos, torsión', en: 'Axial, shear, bending in 2 planes, torsion' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'Euler–Bernoulli contra Timoshenko', en: 'Euler–Bernoulli versus Timoshenko' } },
        {
          kind: 'p',
          text: {
            es: 'Las dos teorías de viga difieren en una sola hipótesis: qué le pasa a una sección transversal cuando la viga flecta.',
            en: 'The two beam theories differ in exactly one assumption: what happens to a cross-section when the beam bends.',
          },
        },
        {
          kind: 'math',
          id: 'elem-euler-bernoulli',
          name: { es: 'Ecuación de la viga de Euler–Bernoulli', en: 'Euler–Bernoulli beam equation' },
          tex: 'EI\\,\\frac{\\dd^4 w}{\\dd x^4} = q(x), \\qquad \\theta = \\frac{\\dd w}{\\dd x}',
          tags: ['beam', 'bending', 'euler-bernoulli'],
          caption: {
            es: 'Hipótesis: las secciones planas permanecen planas **y perpendiculares** al eje. El giro es exactamente la pendiente, luego la deformación por cortante es nula por construcción.',
            en: 'Assumption: plane sections remain plane **and perpendicular** to the axis. The rotation is exactly the slope, so shear deformation is zero by construction.',
          },
          vars: [
            { sym: 'w', desc: { es: 'Flecha transversal', en: 'Transverse deflection' }, unit: '\\mathrm{m}' },
            { sym: 'q', desc: { es: 'Carga distribuida por unidad de longitud', en: 'Distributed load per unit length' }, unit: '\\mathrm{N/m}' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Timoshenko relaja esa hipótesis: las secciones siguen planas, pero **se les permite girar respecto a la normal al eje**. La diferencia entre el giro de la sección y la pendiente de la deformada es la deformación por cortante, $\\gamma = \\dd w/\\dd x - \\theta$. Con dos campos independientes ($w$ y $\\theta$) el elemento necesita menos continuidad, lo que lo hace más fácil de formular — y más propenso al bloqueo.',
            en: 'Timoshenko relaxes that assumption: sections stay plane, but are **allowed to rotate relative to the axis normal**. The difference between the section rotation and the slope of the deflected shape is the shear strain, $\\gamma = \\dd w/\\dd x - \\theta$. With two independent fields ($w$ and $\\theta$) the element needs less continuity, which makes it easier to formulate — and more prone to locking.',
          },
        },
        {
          kind: 'math',
          id: 'elem-timoshenko-shear',
          name: { es: 'Peso relativo de la deformación por cortante', en: 'Relative weight of shear deformation' },
          tex: '\\frac{\\delta_{\\text{cortante}}}{\\delta_{\\text{flexión}}} = \\frac{3EI}{\\kappa G A L^2} \\approx 0.78\\left(\\frac{h}{L}\\right)^{2} \\quad\\text{(sección rectangular, }\\nu=0.3)',
          tags: ['beam', 'timoshenko', 'shear'],
          caption: {
            es: 'Con $L/h = 10$ el cortante aporta un 0.8 %: Euler–Bernoulli sobra. Con $L/h = 3$ aporta casi un 9 %, y Euler–Bernoulli subestima la flecha de forma inaceptable.',
            en: 'At $L/h = 10$ shear contributes 0.8 %: Euler–Bernoulli is plenty. At $L/h = 3$ it contributes nearly 9 %, and Euler–Bernoulli underestimates the deflection unacceptably.',
          },
          vars: [
            { sym: '\\kappa', desc: { es: 'Factor de corrección por cortante ($5/6$ para sección rectangular)', en: 'Shear correction factor ($5/6$ for a rectangular section)' }, unit: '-' },
            { sym: 'h', desc: { es: 'Canto de la sección', en: 'Section depth' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Criterio', en: 'Criterion' },
            { es: 'Euler–Bernoulli', en: 'Euler–Bernoulli' },
            { es: 'Timoshenko', en: 'Timoshenko' },
          ],
          rows: [
            [
              { es: 'Esbeltez $L/h$', en: 'Slenderness $L/h$' },
              { es: '$> 10$', en: '$> 10$' },
              { es: 'Cualquiera; obligatorio si $< 10$', en: 'Any; mandatory below 10' },
            ],
            [
              { es: 'Deformación por cortante', en: 'Shear deformation' },
              { es: 'Ignorada', en: 'Ignored' },
              { es: 'Incluida', en: 'Included' },
            ],
            [
              { es: 'Rigidez resultante', en: 'Resulting stiffness' },
              { es: 'Mayor (menos flecha)', en: 'Higher (less deflection)' },
              { es: 'Menor, más realista en vigas cortas', en: 'Lower, more realistic for short beams' },
            ],
            [
              { es: 'Riesgo numérico', en: 'Numerical risk' },
              { es: 'Ninguno', en: 'None' },
              { es: 'Bloqueo por cortante si la formulación es ingenua', en: 'Shear locking if the formulation is naive' },
            ],
            [
              { es: 'Qué usa tu software', en: 'What your software uses' },
              { es: 'Raro hoy en día', en: 'Rare nowadays' },
              { es: 'Lo normal: BEAM188/189, B31, Timoshenko por defecto', en: 'The norm: BEAM188/189, B31, Timoshenko by default' },
            ],
          ],
          caption: {
            es: 'Casi todos los paquetes modernos usan Timoshenko con integración reducida o formulaciones mixtas, porque converge a Euler–Bernoulli cuando la viga es esbelta y además acierta cuando no lo es.',
            en: 'Almost every modern package uses Timoshenko with reduced integration or mixed formulations, because it converges to Euler–Bernoulli for slender beams and gets short ones right too.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          text: {
            es: 'Un perfil de pared delgada — IPE, tubo cuadrado, canal — modelado con vigas **no captura la abolladura local ni el alabeo restringido**. La teoría de vigas supone que la sección es indeformable en su plano. Si lo que te preocupa es el pandeo local del ala o la distorsión de la sección, necesitas cáscaras, no vigas.',
            en: 'A thin-walled profile — I-beam, square tube, channel — modelled with beams **captures neither local buckling nor restrained warping**. Beam theory assumes the section is rigid in its own plane. If local flange buckling or section distortion is what worries you, you need shells, not beams.',
          },
        },

        { kind: 'h', text: { es: 'Cuándo un modelo 1D es la respuesta correcta', en: 'When a 1-D model is the right answer' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Estructuras de barras:** naves, celosías, torres, chasis tubulares, andamios. Cientos de elementos, segundos de cálculo, resultados directamente comparables con la norma.',
              en: '**Framed structures:** industrial buildings, trusses, towers, tubular chassis, scaffolding. Hundreds of elements, seconds of compute, results that compare directly against the code.',
            },
            {
              es: '**Ejes y árboles de transmisión:** flexión, torsión y análisis modal con una fracción del costo de un sólido.',
              en: '**Shafts and drivelines:** bending, torsion and modal analysis at a fraction of the cost of a solid.',
            },
            {
              es: '**Tuberías:** el análisis de flexibilidad de un trazado de tubería es, por norma, un modelo de vigas con codos y expansión térmica.',
              en: '**Piping:** flexibility analysis of a pipe run is, by code, a beam model with elbows and thermal expansion.',
            },
            {
              es: '**Modelos mixtos:** la pieza crítica en sólidos o cáscaras, el resto en vigas, unidos por acoplamientos. Es la práctica habitual en modelos grandes.',
              en: '**Mixed models:** the critical part in solids or shells, the rest in beams, joined with couplings. Standard practice in large models.',
            },
            {
              es: '**Verificación.** Antes de creerte un modelo sólido, idealízalo como viga y compara. Si difieren en un orden de magnitud, el error está en el modelo grande.',
              en: '**Verification.** Before believing a solid model, idealise it as a beam and compare. If they differ by an order of magnitude, the error is in the big model.',
            },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Cuando el cuerpo ya no admite una dimensión dominante sino dos, el siguiente escalón son los [elementos 2D](/learn/elements/2d-elements).',
            en: 'When the body no longer has one dominant dimension but two, the next step up is [2-D elements](/learn/elements/2d-elements).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: '2d-elements',
      minutes: 15,
      title: { es: 'Elementos 2D: triángulos y cuadriláteros', en: '2-D elements: triangles and quadrilaterals' },
      summary: {
        es: 'El triángulo lineal es el elemento más fácil de programar y el peor de usar. Entender por qué explica la mitad de las decisiones de mallado.',
        en: 'The linear triangle is the easiest element to program and the worst to use. Understanding why explains half of all meshing decisions.',
      },
      objectives: [
        { es: 'Escribir las funciones de forma del CST y del Q4.', en: 'Write the shape functions of the CST and the Q4.' },
        { es: 'Explicar por qué un triángulo lineal es demasiado rígido.', en: 'Explain why a linear triangle is too stiff.' },
        { es: 'Elegir entre triángulos y cuadriláteros con criterio.', en: 'Choose between triangles and quads on purpose.' },
        { es: 'Conectar el elemento 2D con la idealización plana del Módulo 2.', en: 'Connect the 2-D element with the plane idealisation from Module 2.' },
      ],
      keyTerms: ['cst-element', 'quadrilateral-element', 'quadratic-element'],
      exercises: ['ex-elem-cantilever-order'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un elemento 2D vive en un plano y tiene dos grados de libertad por nodo. Lo que representa — una chapa delgada, una rebanada de un cuerpo largo o una sección de revolución — lo decides tú al elegir [esfuerzo plano, deformación plana o axisimetría](/learn/mechanics/plane-stress-strain). El elemento es el mismo; solo cambia la matriz $[D]$ que lleva dentro.',
            en: 'A 2-D element lives in a plane and carries two degrees of freedom per node. What it represents — a thin sheet, a slice of a long body or a section of revolution — is your decision when you pick [plane stress, plane strain or axisymmetry](/learn/mechanics/plane-stress-strain). The element is the same; only the $[D]$ matrix inside it changes.',
          },
        },

        { kind: 'h', text: { es: 'El triángulo de deformación constante (CST)', en: 'The constant strain triangle (CST)' } },
        {
          kind: 'p',
          text: {
            es: 'Tres nodos, seis grados de libertad, interpolación lineal. Es el primer elemento de la historia del MEF y el que aparece en todos los libros, porque todas sus integrales se resuelven a mano.',
            en: 'Three nodes, six degrees of freedom, linear interpolation. It is the first element in the history of FEM and the one every textbook uses, because all its integrals can be done by hand.',
          },
        },
        {
          kind: 'math',
          id: 'elem-cst-shape-functions',
          name: { es: 'Funciones de forma del triángulo lineal', en: 'Linear triangle shape functions' },
          tex: 'N_i(x,y) = \\frac{1}{2A}\\left(a_i + b_i x + c_i y\\right), \\qquad \\sum_{i=1}^{3} N_i = 1',
          tags: ['element', 'shape-function', 'triangle', '2d'],
          caption: {
            es: 'Son las **coordenadas de área**: $N_i$ vale 1 en el nodo $i$, 0 en los otros dos, y varía linealmente entre ellos. Los coeficientes salen solo de las coordenadas nodales.',
            en: 'These are the **area coordinates**: $N_i$ equals 1 at node $i$, 0 at the other two, and varies linearly in between. The coefficients come purely from the nodal coordinates.',
          },
          vars: [
            { sym: 'A', desc: { es: 'Área del triángulo', en: 'Area of the triangle' }, unit: '\\mathrm{m^2}' },
            { sym: 'b_i, c_i', desc: { es: 'Diferencias de coordenadas de los otros dos nodos', en: 'Coordinate differences of the other two nodes' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'math',
          id: 'elem-cst-strain',
          name: { es: 'Matriz $[B]$ del triángulo lineal', en: 'Linear triangle $[B]$ matrix' },
          tex: '[B] = \\frac{1}{2A}\\begin{bmatrix} b_1 & 0 & b_2 & 0 & b_3 & 0 \\\\ 0 & c_1 & 0 & c_2 & 0 & c_3 \\\\ c_1 & b_1 & c_2 & b_2 & c_3 & b_3 \\end{bmatrix}',
          tags: ['element', 'strain', 'triangle', 'b-matrix'],
          caption: {
            es: 'Todos sus términos son **constantes**. Como $\\{\\varepsilon\\} = [B]\\{u^e\\}$, la deformación — y por tanto el esfuerzo — es uniforme dentro del elemento. De ahí el nombre: *constant strain triangle*.',
            en: 'Every term is **constant**. Since $\\{\\varepsilon\\} = [B]\\{u^e\\}$, strain — and therefore stress — is uniform inside the element. Hence the name: constant strain triangle.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Esa constancia es exactamente el problema. Pon un CST a flexionar: la flexión exige que el esfuerzo varíe **linealmente** a través del canto, de tracción a compresión. Un elemento que solo puede dar un valor constante no puede representarla. Para aproximarla necesita muchos elementos apilados, y hasta que no los tienes el elemento responde con rigidez excesiva.',
            en: 'That constancy is exactly the problem. Put a CST in bending: bending requires stress to vary **linearly** through the depth, from tension to compression. An element that can only produce one constant value cannot represent it. To approximate it you need many elements stacked through the depth, and until you have them the element responds far too stiffly.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'No malles nada importante con triángulos lineales', en: 'Do not mesh anything important with linear triangles' },
          text: {
            es: 'Un CST puede dar flechas de **la mitad** de las reales en un problema de flexión con malla gruesa. Converge, sí, pero desde muy abajo y muy despacio: necesita entre cuatro y diez veces más elementos que un cuadrilátero para la misma precisión. Úsalo solo como relleno en zonas de transición de una malla dominada por cuadriláteros.',
            en: 'A CST can report deflections **half** the true value in a coarse bending mesh. It does converge, but from far below and very slowly: it needs four to ten times more elements than a quad for the same accuracy. Use it only as filler in the transition zones of a quad-dominated mesh.',
          },
        },

        { kind: 'h', text: { es: 'El triángulo cuadrático (T6)', en: 'The quadratic triangle (T6)' } },
        {
          kind: 'p',
          text: {
            es: 'Añade un nodo en el centro de cada lado: seis nodos, doce GDL. El desplazamiento pasa a ser cuadrático, la deformación lineal, y la patología desaparece. Un T6 flecta correctamente, sigue contornos curvos y mantiene la ventaja de los triángulos: **se puede mallar cualquier geometría automáticamente**.',
            en: 'Add a node at the midpoint of each edge: six nodes, twelve DOF. Displacement becomes quadratic, strain linear, and the pathology disappears. A T6 bends correctly, follows curved boundaries, and keeps the triangle’s advantage: **any geometry can be meshed automatically**.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Si tu malla 2D acaba en triángulos — porque la geometría es complicada o porque el mallador no supo hacer otra cosa — **sube el orden a cuadrático antes de refinar el tamaño**. Es más barato y mucho más efectivo.',
            en: 'If your 2-D mesh ends up triangular — because the geometry is awkward or the mesher could do nothing else — **raise the order to quadratic before shrinking the element size**. It is cheaper and far more effective.',
          },
        },

        { kind: 'h', text: { es: 'El cuadrilátero bilineal (Q4)', en: 'The bilinear quadrilateral (Q4)' } },
        {
          kind: 'math',
          id: 'elem-q4-shape-functions',
          name: { es: 'Funciones de forma del cuadrilátero de 4 nodos', en: 'Four-node quadrilateral shape functions' },
          tex: 'N_i(\\xi,\\eta) = \\tfrac{1}{4}\\left(1+\\xi\\xi_i\\right)\\left(1+\\eta\\eta_i\\right), \\qquad \\xi_i,\\eta_i = \\pm 1',
          tags: ['element', 'shape-function', 'quad', 'isoparametric'],
          caption: {
            es: 'Escritas en el elemento de referencia $[-1,1]\\times[-1,1]$ y llevadas a la geometría real por el mapeo isoparamétrico. El término $\\xi\\eta$ es lo que las hace **bilineales** y no lineales.',
            en: 'Written on the reference element $[-1,1]\\times[-1,1]$ and carried onto the real geometry by the isoparametric map. The $\\xi\\eta$ term is what makes them **bilinear** rather than linear.',
          },
          vars: [
            { sym: '\\xi, \\eta', desc: { es: 'Coordenadas naturales del elemento de referencia', en: 'Natural coordinates of the reference element' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Ese término cruzado $\\xi\\eta$ marca la diferencia. Permite que la deformación varíe **linealmente** en una dirección dentro del elemento, lo que le da una capacidad de flexión que el CST no tiene. Con la misma densidad de nodos, un Q4 es claramente superior a dos CST.',
            en: 'That cross term $\\xi\\eta$ makes the difference. It lets strain vary **linearly** in one direction inside the element, giving it a bending capability the CST lacks. At equal node density, a Q4 is clearly superior to two CSTs.',
          },
        },
        {
          kind: 'math',
          id: 'elem-stiffness-integral',
          name: { es: 'Rigidez de un elemento 2D', en: '2-D element stiffness' },
          tex: '[k^e] = \\int_{-1}^{1}\\!\\!\\int_{-1}^{1} [B]\\T [D] [B]\\, t\\, \\lvert \\mat{J} \\rvert \\,\\dd\\xi\\,\\dd\\eta',
          tags: ['element', 'stiffness', 'integration', 'fem'],
          caption: {
            es: 'La integral que el solver evalúa numéricamente, punto de Gauss a punto de Gauss. $[D]$ trae el material, $[B]$ la geometría, $t$ el espesor y $\\lvert\\mat{J}\\rvert$ la distorsión del mapeo. Un jacobiano negativo significa que el elemento está invertido.',
            en: 'The integral the solver evaluates numerically, Gauss point by Gauss point. $[D]$ brings the material, $[B]$ the geometry, $t$ the thickness and $\\lvert\\mat{J}\\rvert$ the distortion of the mapping. A negative Jacobian means the element is inverted.',
          },
          vars: [
            { sym: 't', desc: { es: 'Espesor (1 en deformación plana)', en: 'Thickness (1 in plane strain)' }, unit: '\\mathrm{m}' },
            { sym: '\\lvert \\mat{J} \\rvert', desc: { es: 'Determinante del jacobiano del mapeo isoparamétrico', en: 'Determinant of the isoparametric mapping Jacobian' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'Los cuatro, comparados', en: 'The four, compared' } },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Nodos', en: 'Nodes' },
            { es: 'Campo $u$', en: '$u$ field' },
            { es: 'Deformación', en: 'Strain' },
            { es: 'Veredicto', en: 'Verdict' },
          ],
          rows: [
            [
              { es: 'T3 (CST)', en: 'T3 (CST)' },
              { es: '3', en: '3' },
              { es: 'Lineal', en: 'Linear' },
              { es: 'Constante', en: 'Constant' },
              { es: 'Evítalo salvo como relleno', en: 'Avoid except as filler' },
            ],
            [
              { es: 'T6', en: 'T6' },
              { es: '6', en: '6' },
              { es: 'Cuadrático', en: 'Quadratic' },
              { es: 'Lineal', en: 'Linear' },
              { es: 'Excelente; mallado automático fiable', en: 'Excellent; reliable automatic meshing' },
            ],
            [
              { es: 'Q4', en: 'Q4' },
              { es: '4', en: '4' },
              { es: 'Bilineal', en: 'Bilinear' },
              { es: 'Lineal en una dirección', en: 'Linear in one direction' },
              { es: 'Buen caballo de batalla; cuidado con el bloqueo', en: 'Good workhorse; watch for locking' },
            ],
            [
              { es: 'Q8', en: 'Q8' },
              { es: '8', en: '8' },
              { es: 'Cuadrático', en: 'Quadratic' },
              { es: 'Lineal', en: 'Linear' },
              { es: 'El más preciso por GDL en problemas de flexión', en: 'The most accurate per DOF in bending problems' },
            ],
          ],
          caption: {
            es: 'Regla general: para una misma precisión, el orden importa más que el tamaño, y la forma importa más que la cantidad.',
            en: 'General rule: for a given accuracy, order matters more than size, and shape matters more than count.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'La elección entre triángulos y cuadriláteros es un intercambio honesto: **los cuadriláteros son más precisos por grado de libertad, los triángulos son más fáciles de generar.** En 2D el mallador casi siempre puede darte cuadriláteros, así que pídeselos. En 3D, como verás en la siguiente sesión, ese equilibrio se invierte por completo.',
            en: 'The triangle-versus-quad choice is an honest trade: **quads are more accurate per degree of freedom, triangles are easier to generate.** In 2-D the mesher can nearly always give you quads, so ask for them. In 3-D, as you will see next session, that balance flips entirely.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Mallado estructurado y no estructurado', en: 'Structured and unstructured meshing' },
          text: {
            es: 'Un mallado de cuadriláteros **estructurado** (en rejilla) es el ideal: elementos bien formados, alineados con el flujo de esfuerzos y de tamaño controlado. Requiere que dividas la geometría en regiones de cuatro lados a mano. En piezas sencillas vale cada minuto que cuesta.',
            en: 'A **structured** quad mesh (a grid) is the ideal: well-shaped elements, aligned with the stress flow, with controlled size. It requires you to split the geometry into four-sided regions by hand. On simple parts it is worth every minute it costs.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Todo lo anterior vale igual en tres dimensiones, pero con un giro importante: allí el mallador **no** puede darte siempre lo que quieres. Eso lo vemos en [elementos 3D](/learn/elements/3d-elements).',
            en: 'Everything above carries over to three dimensions, with one important twist: there the mesher **cannot** always give you what you want. That is the subject of [3-D elements](/learn/elements/3d-elements).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: '3d-elements',
      minutes: 14,
      title: { es: 'Elementos 3D: tetraedros y hexaedros', en: '3-D elements: tetrahedra and hexahedra' },
      summary: {
        es: 'El hexaedro es más preciso. El tetraedro se malla solo. Entre esos dos hechos se decide el 90 % de los modelos sólidos que verás en tu vida.',
        en: 'The hex is more accurate. The tet meshes itself. Ninety per cent of the solid models you will ever see are decided between those two facts.',
      },
      objectives: [
        { es: 'Identificar las familias de elementos sólidos y sus nodos.', en: 'Identify the solid element families and their node counts.' },
        { es: 'Explicar por qué el tetraedro lineal no debe usarse para esfuerzos.', en: 'Explain why the linear tetrahedron must not be used for stress.' },
        { es: 'Evaluar el compromiso entre precisión y costo de mallado.', en: 'Weigh the accuracy-versus-meshing-cost trade-off.' },
        { es: 'Elegir el elemento sólido adecuado para un caso concreto.', en: 'Choose the right solid element for a concrete case.' },
      ],
      keyTerms: ['tetrahedral-element', 'hexahedral-element', 'quadratic-element'],
      exercises: ['ex-elem-tet-vs-hex'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un elemento sólido lleva tres grados de libertad por nodo — $u$, $v$, $w$ — y **ninguna rotación**. Esto tiene una consecuencia práctica inmediata: no puedes aplicar un momento directamente sobre un nodo de una malla sólida. Hay que repartirlo como un par de fuerzas o usar un acoplamiento rígido.',
            en: 'A solid element carries three degrees of freedom per node — $u$, $v$, $w$ — and **no rotations**. That has an immediate practical consequence: you cannot apply a moment directly to a node of a solid mesh. It must be distributed as a force couple or applied through a rigid coupling.',
          },
        },

        { kind: 'h', text: { es: 'El tetraedro lineal (Tet4)', en: 'The linear tetrahedron (Tet4)' } },
        {
          kind: 'math',
          id: 'elem-tet4-shape-functions',
          name: { es: 'Funciones de forma del tetraedro lineal', en: 'Linear tetrahedron shape functions' },
          tex: 'N_i(x,y,z) = \\frac{1}{6V}\\left(a_i + b_i x + c_i y + d_i z\\right), \\qquad i = 1\\dots4',
          tags: ['element', 'shape-function', 'tetrahedron', '3d'],
          caption: {
            es: 'Son las **coordenadas de volumen**, la extensión directa del CST. Y heredan su defecto: el desplazamiento es lineal, luego la deformación es **constante** en todo el elemento.',
            en: 'These are the **volume coordinates**, the direct extension of the CST. And they inherit its flaw: displacement is linear, so strain is **constant** throughout the element.',
          },
          vars: [
            { sym: 'V', desc: { es: 'Volumen del tetraedro', en: 'Volume of the tetrahedron' }, unit: '\\mathrm{m^3}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El Tet4 es el peor elemento sólido que existe', en: 'The Tet4 is the worst solid element there is' },
          text: {
            es: 'Es el CST en 3D, con todos sus defectos amplificados: deformación constante, incapacidad total de flexionar, bloqueo por cortante severo y bloqueo volumétrico garantizado si $\\nu > 0.45$. Una viga en voladizo mallada con Tet4 puede dar **menos de la mitad** de la flecha real. Prácticamente ningún paquete moderno lo ofrece por defecto, y si lo encuentras activado en un modelo heredado, cámbialo.',
            en: 'It is the CST in 3-D, with every flaw amplified: constant strain, total inability to bend, severe shear locking, and guaranteed volumetric locking if $\\nu > 0.45$. A cantilever meshed with Tet4 can report **less than half** the true deflection. Virtually no modern package offers it as a default, and if you find it switched on in a legacy model, change it.',
          },
        },

        { kind: 'h', text: { es: 'El tetraedro cuadrático (Tet10)', en: 'The quadratic tetrahedron (Tet10)' } },
        {
          kind: 'p',
          text: {
            es: 'Cuatro nodos en los vértices más seis en los puntos medios de las aristas. El campo de desplazamientos es cuadrático completo, la deformación lineal, las aristas pueden curvarse y el bloqueo por cortante desaparece. **Es el caballo de batalla real de la industria**: el 80 % de los análisis de piezas mecánicas del mundo se hacen con Tet10.',
            en: 'Four corner nodes plus six at the edge midpoints. The displacement field is fully quadratic, strain is linear, edges can curve, and shear locking disappears. **This is the industry’s actual workhorse**: 80 % of the world’s mechanical part analyses are run with Tet10.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'La regla práctica que de verdad usarás: **un tetraedro cuadrático vale más que varios lineales.** Si tu malla es de tetraedros — y lo será, porque es lo que el mallador automático produce — asegúrate de que sean de segundo orden. No es una optimización menor: es la diferencia entre un resultado creíble y uno inútil.',
            en: 'The rule of thumb you will actually use: **one quadratic tet beats several linear ones.** If your mesh is tetrahedral — and it will be, because that is what the automatic mesher produces — make sure it is second order. This is not a marginal optimisation: it is the difference between a credible result and a useless one.',
          },
        },

        { kind: 'h', text: { es: 'Hexaedros: Hex8 y Hex20', en: 'Hexahedra: Hex8 and Hex20' } },
        {
          kind: 'math',
          id: 'elem-hex8-shape-functions',
          name: { es: 'Funciones de forma del hexaedro de 8 nodos', en: 'Eight-node hexahedron shape functions' },
          tex: 'N_i(\\xi,\\eta,\\zeta) = \\tfrac{1}{8}\\left(1+\\xi\\xi_i\\right)\\left(1+\\eta\\eta_i\\right)\\left(1+\\zeta\\zeta_i\\right)',
          tags: ['element', 'shape-function', 'hexahedron', '3d', 'isoparametric'],
          caption: {
            es: 'La extensión natural del Q4. Los términos cruzados $\\xi\\eta$, $\\eta\\zeta$, $\\xi\\zeta$ y $\\xi\\eta\\zeta$ le dan una capacidad de deformación muy superior a la del Tet4 con un número comparable de nodos.',
            en: 'The natural extension of the Q4. The cross terms $\\xi\\eta$, $\\eta\\zeta$, $\\xi\\zeta$ and $\\xi\\eta\\zeta$ give it far more deformation capability than the Tet4 at a comparable node count.',
          },
          vars: [
            { sym: '\\xi,\\eta,\\zeta', desc: { es: 'Coordenadas naturales del cubo de referencia', en: 'Natural coordinates of the reference cube' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'Un Hex8 con integración reducida y control de *hourglass* es, grado de libertad a grado de libertad, el elemento sólido más eficiente que existe. El Hex20 añade nodos intermedios y es extraordinariamente preciso, aunque empieza a ser caro. El problema no es el elemento: **es generar la malla.**',
            en: 'A Hex8 with reduced integration and hourglass control is, degree of freedom for degree of freedom, the most efficient solid element there is. The Hex20 adds midside nodes and is extraordinarily accurate, though it starts getting expensive. The problem is not the element: **it is generating the mesh.**',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Elemento', en: 'Element' },
            { es: 'Nodos', en: 'Nodes' },
            { es: 'Deformación', en: 'Strain' },
            { es: 'Mallado automático', en: 'Automatic meshing' },
            { es: 'Uso recomendado', en: 'Recommended use' },
          ],
          rows: [
            [
              { es: 'Tet4', en: 'Tet4' },
              { es: '4', en: '4' },
              { es: 'Constante', en: 'Constant' },
              { es: 'Trivial', en: 'Trivial' },
              { es: 'Solo relleno o estudios de volumen; **no para esfuerzos**', en: 'Fill or volume studies only; **not for stress**' },
            ],
            [
              { es: 'Tet10', en: 'Tet10' },
              { es: '10', en: '10' },
              { es: 'Lineal', en: 'Linear' },
              { es: 'Trivial', en: 'Trivial' },
              { es: 'El estándar para geometría compleja', en: 'The standard for complex geometry' },
            ],
            [
              { es: 'Hex8', en: 'Hex8' },
              { es: '8', en: '8' },
              { es: 'Trilineal', en: 'Trilinear' },
              { es: 'Difícil', en: 'Hard' },
              { es: 'Geometría barrible; dinámica explícita', en: 'Sweepable geometry; explicit dynamics' },
            ],
            [
              { es: 'Hex20', en: 'Hex20' },
              { es: '20', en: '20' },
              { es: 'Cuadrática', en: 'Quadratic' },
              { es: 'Difícil', en: 'Hard' },
              { es: 'Máxima precisión cuando la geometría lo permite', en: 'Maximum accuracy when geometry allows' },
            ],
            [
              { es: 'Cuña / prisma', en: 'Wedge / prism' },
              { es: '6 o 15', en: '6 or 15' },
              { es: 'Mixta', en: 'Mixed' },
              { es: 'Por barrido', en: 'By sweeping' },
              { es: 'Capas de contorno, geometrías extruidas', en: 'Boundary layers, extruded geometry' },
            ],
            [
              { es: 'Pirámide', en: 'Pyramid' },
              { es: '5 o 13', en: '5 or 13' },
              { es: 'Mixta', en: 'Mixed' },
              { es: 'Automático', en: 'Automatic' },
              { es: 'Solo transición entre hexaedros y tetraedros', en: 'Only as a hex-to-tet transition' },
            ],
          ],
        },

        { kind: 'h', text: { es: 'El compromiso real', en: 'The real trade-off' } },
        {
          kind: 'p',
          text: {
            es: 'Compara dos mallas de la misma pieza con precisión equivalente y sale este cuadro, que es la razón por la que la industria malla con tetraedros aunque sepa que el hexaedro es mejor:',
            en: 'Compare two meshes of the same part at equivalent accuracy and you get the picture below — the reason industry meshes with tets even knowing the hex is better:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Concepto', en: 'Aspect' },
            { es: 'Malla de Tet10', en: 'Tet10 mesh' },
            { es: 'Malla de Hex8/Hex20', en: 'Hex8/Hex20 mesh' },
          ],
          rows: [
            [
              { es: 'Tiempo de mallado de una pieza compleja', en: 'Meshing time for a complex part' },
              { es: 'Minutos, automático', en: 'Minutes, automatic' },
              { es: 'Horas o días, con partición manual', en: 'Hours or days, with manual partitioning' },
            ],
            [
              { es: 'Nodos para la misma precisión', en: 'Nodes for the same accuracy' },
              { es: 'Entre 2 y 5 veces más', en: '2 to 5 times more' },
              { es: 'Referencia', en: 'Baseline' },
            ],
            [
              { es: 'Tiempo de cálculo', en: 'Solve time' },
              { es: 'Mayor', en: 'Higher' },
              { es: 'Menor', en: 'Lower' },
            ],
            [
              { es: 'Tiempo total del ingeniero', en: 'Total engineer time' },
              { es: '**Mucho menor**', en: '**Much lower**' },
              { es: 'Mayor', en: 'Higher' },
            ],
            [
              { es: 'Grandes deformaciones y contacto', en: 'Large deformation and contact' },
              { es: 'Aceptable', en: 'Acceptable' },
              { es: '**Claramente mejor**', en: '**Clearly better**' },
            ],
          ],
          caption: {
            es: 'El cómputo es barato; tus horas no. Por eso la respuesta correcta casi siempre es Tet10, salvo cuando la física exige hexaedros.',
            en: 'Compute is cheap; your hours are not. That is why the right answer is nearly always Tet10 — except when the physics demands hexes.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Malla con hexaedros** si la pieza es barrible (extrusión, revolución), si haces dinámica explícita (Módulo 7), si hay grandes deformaciones plásticas o si el modelo es tan grande que el tiempo de cálculo domina.',
              en: '**Mesh with hexes** if the part is sweepable (extrusion, revolution), if you are running explicit dynamics (Module 7), if there is large plastic deformation, or if the model is big enough that solve time dominates.',
            },
            {
              es: '**Malla con tetraedros cuadráticos** en todo lo demás: piezas fundidas, mecanizadas, con nervios y radios, análisis estático lineal, iteraciones de diseño.',
              en: '**Mesh with quadratic tets** for everything else: castings, machined parts with ribs and fillets, linear static analysis, design iteration.',
            },
            {
              es: '**Nunca uses tetraedros lineales** para leer esfuerzos. Ni siquiera «para una primera estimación»: la estimación saldrá equivocada en la dirección insegura.',
              en: '**Never use linear tets** to read stress. Not even “for a first estimate”: the estimate will be wrong in the unsafe direction.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'tip',
          title: { es: 'Mallas híbridas', en: 'Hybrid meshes' },
          text: {
            es: 'Es perfectamente legítimo barrer con hexaedros la parte prismática de una pieza y rellenar con tetraedros la zona complicada, conectando ambas con pirámides. Los malladores modernos lo hacen solos. Lo que **no** debes hacer es conectar un Hex8 con un Tet10 sin elemento de transición: las caras no casan y aparecen huecos en el campo de desplazamientos.',
            en: 'It is perfectly legitimate to sweep the prismatic portion of a part with hexes and fill the awkward region with tets, joining them with pyramids. Modern meshers do it automatically. What you must **not** do is connect a Hex8 to a Tet10 with no transition element: the faces do not match and gaps appear in the displacement field.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Hay un caso en el que ningún elemento sólido es la respuesta correcta, por mucho que afines la malla: las paredes delgadas. Ésa es la [siguiente sesión](/learn/elements/plate-and-shell-elements).',
            en: 'There is one case where no solid element is the right answer, however much you refine: thin walls. That is the [next session](/learn/elements/plate-and-shell-elements).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'plate-and-shell-elements',
      minutes: 17,
      title: { es: 'Elementos de placa y cáscara', en: 'Plate and shell elements' },
      summary: {
        es: 'Cuando una pared es delgada, mallarla con sólidos es peor y más caro a la vez. La cáscara no es una simplificación: es la formulación correcta.',
        en: 'When a wall is thin, meshing it with solids is both worse and more expensive. The shell is not a simplification: it is the correct formulation.',
      },
      objectives: [
        { es: 'Distinguir placa de cáscara y membrana.', en: 'Tell plate, shell and membrane apart.' },
        { es: 'Enunciar las hipótesis de Kirchhoff y de Mindlin–Reissner.', en: 'State the Kirchhoff and Mindlin–Reissner assumptions.' },
        { es: 'Decidir cuándo idealizar como cáscara en lugar de sólido.', en: 'Decide when to idealise as a shell instead of a solid.' },
        { es: 'Interpretar correctamente los esfuerzos de superficie superior, media e inferior.', en: 'Correctly interpret top, middle and bottom surface stresses.' },
      ],
      keyTerms: ['shell-element', 'midsurface', 'beam-element'],
      exercises: ['ex-elem-shell-vs-solid'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Una chapa de 2 mm en una pieza de 500 mm no es un problema de malla fina: es un problema de **formulación**. Para que un sólido lineal represente bien la flexión necesitas al menos tres o cuatro elementos a través del espesor, con relación de aspecto razonable. Eso significa elementos de medio milímetro en toda la pieza, decenas de millones de grados de libertad, y aun así un resultado peor que el de una cáscara.',
            en: 'A 2 mm sheet inside a 500 mm part is not a fine-mesh problem: it is a **formulation** problem. For a linear solid to represent bending properly you need at least three or four elements through the thickness, at a reasonable aspect ratio. That means half-millimetre elements across the whole part, tens of millions of degrees of freedom — and still a worse answer than a shell gives.',
          },
        },
        { kind: 'figure', diagram: 'shell-element', caption: {
          es: 'La cáscara sustituye el volumen por su superficie media, con el espesor como propiedad. A la derecha, la única diferencia entre las dos teorías: si la fibra transversal se mantiene perpendicular a la superficie deformada o no.',
          en: 'The shell replaces the volume with its midsurface, carrying thickness as a property. On the right, the only difference between the two theories: whether the transverse fibre stays perpendicular to the deformed surface or not.',
        } },

        { kind: 'h', text: { es: 'Placa, membrana, cáscara', en: 'Plate, membrane, shell' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Membrana:** superficie plana o curva que solo resiste esfuerzos **en su plano**. Sin rigidez a flexión. Una lona, un globo, un diafragma.',
              en: '**Membrane:** a flat or curved surface carrying only **in-plane** stress. No bending stiffness. A tarpaulin, a balloon, a diaphragm.',
            },
            {
              es: '**Placa:** superficie **plana** que resiste flexión fuera de su plano. Una tapa, un fondo de depósito plano, un suelo.',
              en: '**Plate:** a **flat** surface resisting out-of-plane bending. A cover, a flat tank bottom, a floor slab.',
            },
            {
              es: '**Cáscara:** superficie **curva** que combina ambos comportamientos: membrana y flexión acopladas. Es el caso general y el que usa tu software.',
              en: '**Shell:** a **curved** surface combining both behaviours: coupled membrane and bending. The general case, and what your software actually uses.',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'La curvatura no es un detalle geométrico: es lo que **acopla** membrana y flexión. Un depósito cilíndrico a presión resiste casi todo por tracción de membrana; aplánalo y la misma carga tendría que ir por flexión, que es órdenes de magnitud menos eficiente. Por eso los recipientes son redondos.',
            en: 'Curvature is not a geometric detail: it is what **couples** membrane and bending. A cylindrical pressure vessel resists almost everything through membrane tension; flatten it and the same load would have to travel through bending, which is orders of magnitude less efficient. That is why vessels are round.',
          },
        },

        { kind: 'h', text: { es: 'Teoría de Kirchhoff: placas delgadas', en: 'Kirchhoff theory: thin plates' } },
        {
          kind: 'p',
          text: {
            es: 'Kirchhoff–Love es la teoría de vigas de Euler–Bernoulli llevada a dos dimensiones: las normales a la superficie media permanecen rectas, inextensibles **y perpendiculares** a la superficie deformada. La deformación por cortante transversal es nula por construcción.',
            en: 'Kirchhoff–Love is Euler–Bernoulli beam theory taken to two dimensions: normals to the midsurface stay straight, inextensible **and perpendicular** to the deformed surface. Transverse shear strain is zero by construction.',
          },
        },
        {
          kind: 'math',
          id: 'elem-plate-rigidity',
          name: { es: 'Rigidez a flexión de una placa', en: 'Plate flexural rigidity' },
          tex: 'D = \\frac{E\\,t^3}{12\\left(1-\\nu^2\\right)}',
          tags: ['plate', 'shell', 'bending', 'stiffness'],
          caption: {
            es: 'El equivalente placa del $EI$ de una viga. El **cubo** del espesor es la cifra más importante de esta sesión: duplicar el espesor multiplica por ocho la rigidez a flexión.',
            en: 'The plate equivalent of a beam’s $EI$. The **cube** of the thickness is the most important number in this session: doubling the thickness multiplies bending stiffness by eight.',
          },
          vars: [
            { sym: 'D', desc: { es: 'Rigidez a flexión de la placa', en: 'Plate flexural rigidity' }, unit: '\\mathrm{N\\,m}' },
            { sym: 't', desc: { es: 'Espesor de la placa', en: 'Plate thickness' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'math',
          id: 'elem-kirchhoff-plate',
          name: { es: 'Ecuación de placa de Kirchhoff', en: 'Kirchhoff plate equation' },
          tex: 'D\\,\\nabla^4 w = D\\left(\\pd{^4 w}{x^4} + 2\\pd{^4 w}{x^2 \\partial y^2} + \\pd{^4 w}{y^4}\\right) = q(x,y)',
          tags: ['plate', 'bending', 'kirchhoff', 'pde'],
          caption: {
            es: 'Una ecuación de cuarto orden. Esto obliga a que las funciones de forma tengan continuidad $C^1$ — derivadas continuas entre elementos — lo que hace que los elementos de Kirchhoff sean notoriamente difíciles de formular.',
            en: 'A fourth-order equation. It forces the shape functions to be $C^1$ continuous — continuous derivatives between elements — which makes Kirchhoff elements notoriously hard to formulate.',
          },
        },

        { kind: 'h', text: { es: 'Teoría de Mindlin–Reissner: placas gruesas', en: 'Mindlin–Reissner theory: thick plates' } },
        {
          kind: 'math',
          id: 'elem-mindlin-kinematics',
          name: { es: 'Cinemática de Mindlin–Reissner', en: 'Mindlin–Reissner kinematics' },
          tex: '\\gamma_{xz} = \\pd{w}{x} - \\theta_y, \\qquad \\gamma_{yz} = \\pd{w}{y} + \\theta_x',
          tags: ['plate', 'shell', 'mindlin', 'shear'],
          caption: {
            es: 'Los giros $\\theta_x$, $\\theta_y$ son **independientes** de la pendiente de la superficie. Kirchhoff es el caso particular $\\gamma_{xz}=\\gamma_{yz}=0$. Al ser de segundo orden, basta continuidad $C^0$: por eso casi todos los elementos de cáscara comerciales son de Mindlin.',
            en: 'The rotations $\\theta_x$, $\\theta_y$ are **independent** of the surface slope. Kirchhoff is the special case $\\gamma_{xz}=\\gamma_{yz}=0$. Being second order it only needs $C^0$ continuity, which is why almost every commercial shell element is Mindlin-based.',
          },
          vars: [
            { sym: '\\gamma_{xz}, \\gamma_{yz}', desc: { es: 'Deformaciones por cortante transversal', en: 'Transverse shear strains' }, unit: '\\mathrm{rad}' },
            { sym: '\\theta_x, \\theta_y', desc: { es: 'Giros de la normal, independientes de $w$', en: 'Rotations of the normal, independent of $w$' }, unit: '\\mathrm{rad}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Kirchhoff (delgada)', en: 'Kirchhoff (thin)' },
            { es: 'Mindlin–Reissner (gruesa)', en: 'Mindlin–Reissner (thick)' },
          ],
          rows: [
            [
              { es: 'Rango de validez', en: 'Validity range' },
              { es: '$t/L < 1/20$', en: '$t/L < 1/20$' },
              { es: '$1/20 < t/L < 1/5$, y también delgadas', en: '$1/20 < t/L < 1/5$, and thin ones too' },
            ],
            [
              { es: 'Cortante transversal', en: 'Transverse shear' },
              { es: 'Nulo', en: 'Zero' },
              { es: 'Incluido', en: 'Included' },
            ],
            [
              { es: 'GDL por nodo', en: 'DOF per node' },
              { es: '3 ($w, \\theta_x, \\theta_y$)', en: '3 ($w, \\theta_x, \\theta_y$)' },
              { es: '5 o 6 con membrana', en: '5 or 6 with membrane' },
            ],
            [
              { es: 'Continuidad exigida', en: 'Required continuity' },
              { es: '$C^1$ — difícil', en: '$C^1$ — hard' },
              { es: '$C^0$ — fácil', en: '$C^0$ — easy' },
            ],
            [
              { es: 'Problema numérico', en: 'Numerical issue' },
              { es: 'Ninguno', en: 'None' },
              { es: 'Bloqueo por cortante si $t \\to 0$ sin tratamiento', en: 'Shear locking as $t \\to 0$ if untreated' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Los elementos de cáscara comerciales (SHELL181, S4R, CQUAD4…) son **Mindlin con tratamiento del bloqueo**: integración reducida selectiva, deformaciones cortantes asumidas o formulaciones MITC. Así valen para todo el rango de espesores. No tienes que elegir la teoría: tienes que elegir bien el **espesor** y la **superficie media**.',
            en: 'Commercial shell elements (SHELL181, S4R, CQUAD4…) are **Mindlin with locking treatment**: selective reduced integration, assumed shear strains, or MITC formulations. That makes them valid across the whole thickness range. You don’t have to choose the theory — you have to choose the **thickness** and the **midsurface** correctly.',
          },
        },

        { kind: 'h', text: { es: 'Cuándo idealizar como cáscara', en: 'When to idealise as a shell' } },
        {
          kind: 'math',
          id: 'elem-shell-thickness-rule',
          name: { es: 'Criterio de esbeltez para cáscaras', en: 'Shell slenderness criterion' },
          tex: '\\frac{t}{L} < \\frac{1}{10} \\ \\Rightarrow \\ \\text{cáscara válida}; \\qquad \\frac{t}{L} < \\frac{1}{20} \\ \\Rightarrow \\ \\text{teoría delgada válida}',
          tags: ['shell', 'modelling', 'idealisation'],
          caption: {
            es: '$L$ es la menor dimensión característica en el plano — el lado de un panel, el radio de curvatura, la distancia entre nervios. No es la dimensión total de la pieza.',
            en: '$L$ is the smallest characteristic in-plane dimension — a panel side, a radius of curvature, the spacing between stiffeners. It is not the part’s overall size.',
          },
          vars: [
            { sym: 't', desc: { es: 'Espesor de la pared', en: 'Wall thickness' }, unit: '\\mathrm{m}' },
            { sym: 'L', desc: { es: 'Dimensión característica en el plano', en: 'Characteristic in-plane dimension' }, unit: '\\mathrm{m}' },
          ],
        },
        {
          kind: 'table',
          head: [
            { es: 'Pieza', en: 'Part' },
            { es: 'Idealización', en: 'Idealisation' },
            { es: 'Por qué', en: 'Why' },
          ],
          rows: [
            [
              { es: 'Chapa plegada, carrocería, chasis de chapa', en: 'Folded sheet, car body, sheet chassis' },
              { es: '**Cáscara**', en: '**Shell**' },
              { es: 'Espesor uniforme, mucho menor que todo lo demás', en: 'Uniform thickness, far smaller than everything else' },
            ],
            [
              { es: 'Depósito, tubería, silo', en: 'Tank, pipe, silo' },
              { es: '**Cáscara**', en: '**Shell**' },
              { es: 'Pared delgada; además la curvatura hace el trabajo', en: 'Thin wall; curvature does the work' },
            ],
            [
              { es: 'Perfil laminado en estructura de edificio', en: 'Rolled profile in a building frame' },
              { es: 'Viga, o cáscara si hay abolladura local', en: 'Beam, or shell if local buckling matters' },
              { es: 'Depende de qué quieras ver', en: 'Depends on what you need to see' },
            ],
            [
              { es: 'Pieza fundida con nervios de 8 mm y pared de 6 mm', en: 'Casting with 8 mm ribs and 6 mm walls' },
              { es: '**Sólido** (Tet10)', en: '**Solid** (Tet10)' },
              { es: 'Las uniones nervio–pared son volumétricas; no hay superficie media clara', en: 'Rib-to-wall junctions are volumetric; there is no clean midsurface' },
            ],
            [
              { es: 'Soldadura, cordón, zona de transición de espesor', en: 'Weld, bead, thickness transition zone' },
              { es: '**Sólido** localmente', en: '**Solid** locally' },
              { es: 'El esfuerzo en el pie del cordón es tridimensional', en: 'Stress at the weld toe is three-dimensional' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Extraer la superficie media no es gratis', en: 'Midsurface extraction is not free' },
          text: {
            es: 'El trabajo real de un modelo de cáscaras es geométrico: extraer la superficie media del CAD, coser las superficies en las esquinas, asignar espesores distintos por región y gestionar los **desfases (*offsets*)** cuando dos chapas de distinto espesor se unen. Un modelo de cáscaras mal cosido tiene bordes libres invisibles, y el solver te devolverá modos de cuerpo rígido sin decirte dónde.',
            en: 'The real work in a shell model is geometric: extracting the midsurface from CAD, stitching surfaces at corners, assigning different thicknesses per region, and handling **offsets** where two sheets of different thickness meet. A badly stitched shell model has invisible free edges, and the solver will hand you rigid-body modes without telling you where.',
          },
        },

        { kind: 'h', text: { es: 'Cómo se construye un modelo de cáscaras', en: 'How a shell model gets built' } },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Extraer la superficie media', en: 'Extract the midsurface' },
              text: {
                es: 'Desde el sólido del CAD, con la herramienta de *midsurface* del pre-procesador. En paredes de espesor uniforme sale sola; en transiciones de espesor hay que decidir a mano dónde cae la superficie.',
                en: 'From the CAD solid, with the pre-processor’s midsurface tool. On uniform-thickness walls it comes out automatically; at thickness transitions you must decide by hand where the surface falls.',
              },
            },
            {
              title: { es: 'Coser y extender', en: 'Stitch and extend' },
              text: {
                es: 'Las superficies medias de dos paredes que se cortan **no se tocan**: cada una queda a media altura de su propia pared. Hay que extenderlas hasta su intersección y coserlas. Sin este paso, el modelo tiene grietas y el solver devuelve modos de cuerpo rígido.',
                en: 'The midsurfaces of two intersecting walls **do not touch**: each sits halfway through its own wall. You must extend them to their intersection and stitch them. Skip this and the model has cracks, and the solver returns rigid-body modes.',
              },
            },
            {
              title: { es: 'Asignar espesores y desfases', en: 'Assign thicknesses and offsets' },
              text: {
                es: 'Cada región lleva su espesor. Si lo que importa es que una cara quede alineada con otra — una chapa atornillada contra otra — define el **desfase** en lugar de mover la superficie.',
                en: 'Each region gets its thickness. If what matters is keeping one face flush with another — a sheet bolted against another — define the **offset** instead of moving the surface.',
              },
            },
            {
              title: { es: 'Comprobar las normales', en: 'Check the normals' },
              text: {
                es: 'Todas las normales de una misma pared deben apuntar al mismo lado. Si no, «superior» e «inferior» se intercambian entre elementos vecinos y el contorno de esfuerzos sale en damero, con signos alternos.',
                en: 'Every normal on one wall must point the same way. Otherwise “top” and “bottom” swap between neighbouring elements and the stress contour comes out as a chequerboard of alternating signs.',
              },
            },
            {
              title: { es: 'Mallar y verificar la masa', en: 'Mesh and check the mass' },
              text: {
                es: 'La verificación más rápida de todas: compara la masa del modelo con la del sólido original. Si no coincide en un 2–3 %, falta espesor en alguna región o las superficies se solapan en las esquinas.',
                en: 'The fastest check of all: compare the model’s mass against the original solid. If they differ by more than 2–3 %, some region is missing its thickness or the surfaces overlap at the corners.',
              },
            },
          ],
        },

        { kind: 'h', text: { es: 'Leer resultados de cáscara', en: 'Reading shell results' } },
        {
          kind: 'math',
          id: 'elem-shell-stress-recovery',
          name: { es: 'Recuperación de esfuerzos en una cáscara', en: 'Shell stress recovery' },
          tex: '\\sigma_{\\text{sup/inf}} = \\underbrace{\\frac{N}{t}}_{\\text{membrana}} \\;\\pm\\; \\underbrace{\\frac{6M}{t^2}}_{\\text{flexión}}',
          tags: ['shell', 'stress', 'post-processing'],
          caption: {
            es: 'El elemento calcula fuerzas y momentos por unidad de longitud; los esfuerzos se reconstruyen después en cada superficie. Por eso tu post-procesador te ofrece **superior, media e inferior**.',
            en: 'The element computes forces and moments per unit length; stresses are reconstructed afterwards on each surface. That is why your post-processor offers you **top, middle and bottom**.',
          },
          vars: [
            { sym: 'N', desc: { es: 'Fuerza de membrana por unidad de longitud', en: 'Membrane force per unit length' }, unit: '\\mathrm{N/m}' },
            { sym: 'M', desc: { es: 'Momento flector por unidad de longitud', en: 'Bending moment per unit length' }, unit: '\\mathrm{N}' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El error de leer la superficie media', en: 'The mistake of reading the midsurface' },
          text: {
            es: 'Si dejas el post-procesador en «*middle*», el término de flexión **se anula** y verás solo la membrana. En una placa dominada por flexión eso significa leer prácticamente cero donde el esfuerzo real es máximo. Mira siempre superior **e** inferior, o pide el máximo entre ambas.',
            en: 'If you leave the post-processor on “middle”, the bending term **cancels** and you see only the membrane part. In a bending-dominated plate that means reading almost zero where the real stress peaks. Always look at top **and** bottom, or ask for the envelope of both.',
          },
        },
        {
          kind: 'callout',
          tone: 'tip',
          text: {
            es: 'Comprobación rápida de todo modelo de cáscaras: muestra el espesor renderizado. Verás de inmediato las superficies con el espesor por defecto sin asignar, las normales invertidas (que arruinan el signo de superior/inferior) y los desfases mal puestos. Diez segundos que ahorran medio día.',
            en: 'A quick check for any shell model: render the thickness. You will immediately see surfaces left at the default thickness, flipped normals (which ruin the top/bottom sign convention) and misapplied offsets. Ten seconds that save half a day.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Hasta aquí hemos hablado de la *forma* del elemento. Queda la otra decisión, igual de importante y mucho más barata de corregir: su [orden](/learn/elements/element-order).',
            en: 'So far we have talked about the element’s *shape*. One more decision remains, equally important and far cheaper to change: its [order](/learn/elements/element-order).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'element-order',
      minutes: 13,
      title: { es: 'Orden del elemento: lineal contra cuadrático', en: 'Element order: linear versus quadratic' },
      summary: {
        es: 'La decisión de un solo clic que más afecta a la precisión de un modelo sólido, y la que más gente deja en su valor por defecto.',
        en: 'The single-click decision that most affects the accuracy of a solid model, and the one most people leave at its default.',
      },
      objectives: [
        { es: 'Relacionar el orden del elemento con el orden del campo de deformaciones.', en: 'Relate element order to the order of the strain field.' },
        { es: 'Explicar qué aportan los nodos intermedios a la geometría.', en: 'Explain what midside nodes contribute to the geometry.' },
        { es: 'Comparar el costo de subir el orden con el de refinar el tamaño.', en: 'Compare the cost of raising the order against refining the size.' },
        { es: 'Aplicar la regla práctica en flexión.', en: 'Apply the practical rule for bending.' },
      ],
      keyTerms: ['quadratic-element', 'tetrahedral-element', 'cst-element'],
      exercises: ['ex-elem-cantilever-order'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'El orden de un elemento es el grado del polinomio con que interpola el desplazamiento en su interior. Suena abstracto; sus consecuencias no lo son en absoluto.',
            en: 'An element’s order is the degree of the polynomial it uses to interpolate displacement inside itself. It sounds abstract; its consequences are not abstract at all.',
          },
        },
        {
          kind: 'math',
          id: 'elem-linear-interpolation',
          name: { es: 'Interpolación lineal 1D', en: '1-D linear interpolation' },
          tex: 'N_1 = \\tfrac{1}{2}(1-\\xi), \\quad N_2 = \\tfrac{1}{2}(1+\\xi) \\qquad\\Longrightarrow\\qquad \\varepsilon = \\text{constante}',
          tags: ['element', 'shape-function', 'order'],
          caption: {
            es: 'Dos nodos, polinomio de grado uno. Al derivar para obtener la deformación queda una constante: el elemento no puede representar ningún gradiente interno.',
            en: 'Two nodes, degree-one polynomial. Differentiating for strain leaves a constant: the element cannot represent any internal gradient.',
          },
        },
        {
          kind: 'math',
          id: 'elem-quadratic-interpolation',
          name: { es: 'Interpolación cuadrática 1D', en: '1-D quadratic interpolation' },
          tex: 'N_1 = -\\tfrac{1}{2}\\xi(1-\\xi), \\quad N_2 = \\tfrac{1}{2}\\xi(1+\\xi), \\quad N_3 = 1-\\xi^2 \\qquad\\Longrightarrow\\qquad \\varepsilon = \\text{lineal}',
          tags: ['element', 'shape-function', 'order', 'quadratic'],
          caption: {
            es: 'El nodo intermedio ($N_3$) es el que aporta el término $\\xi^2$. Sin él no hay curvatura posible dentro del elemento.',
            en: 'The midside node ($N_3$) is what contributes the $\\xi^2$ term. Without it no curvature inside the element is possible.',
          },
        },
        { kind: 'figure', diagram: 'element-order', caption: {
          es: 'Arriba: el elemento lineal no puede curvar sus aristas y deja un hueco contra la geometría real. Abajo: con el mismo número de elementos, el campo de esfuerzos pasa de escalonado a prácticamente exacto.',
          en: 'Top: the linear element cannot curve its edges and leaves a gap against the real geometry. Bottom: with the same element count, the stress field goes from stair-stepped to essentially exact.',
        } },

        { kind: 'h', text: { es: 'Las tres cosas que cambian', en: 'The three things that change' } },
        {
          kind: 'table',
          head: [
            { es: 'Aspecto', en: 'Aspect' },
            { es: 'Lineal (orden 1)', en: 'Linear (order 1)' },
            { es: 'Cuadrático (orden 2)', en: 'Quadratic (order 2)' },
          ],
          rows: [
            [
              { es: 'Campo de desplazamientos', en: 'Displacement field' },
              { es: 'Lineal', en: 'Linear' },
              { es: 'Cuadrático', en: 'Quadratic' },
            ],
            [
              { es: 'Campo de deformaciones y esfuerzos', en: 'Strain and stress field' },
              { es: '**Constante** en el elemento', en: '**Constant** in the element' },
              { es: '**Lineal** en el elemento', en: '**Linear** in the element' },
            ],
            [
              { es: 'Aristas', en: 'Edges' },
              { es: 'Rectas: la geometría curva se faceta', en: 'Straight: curved geometry is faceted' },
              { es: 'Curvas: siguen el contorno real', en: 'Curved: they follow the true boundary' },
            ],
            [
              { es: 'Nodos (tetraedro)', en: 'Nodes (tetrahedron)' },
              { es: '4', en: '4' },
              { es: '10', en: '10' },
            ],
            [
              { es: 'Comportamiento en flexión', en: 'Bending behaviour' },
              { es: 'Rígido (bloqueo por cortante)', en: 'Stiff (shear locking)' },
              { es: 'Correcto', en: 'Correct' },
            ],
            [
              { es: 'Convergencia del esfuerzo', en: 'Stress convergence' },
              { es: '$\\mathcal{O}(h)$', en: '$\\mathcal{O}(h)$' },
              { es: '$\\mathcal{O}(h^2)$', en: '$\\mathcal{O}(h^2)$' },
            ],
          ],
        },
        {
          kind: 'math',
          id: 'elem-convergence-rate',
          name: { es: 'Tasa de convergencia con el orden', en: 'Convergence rate with order' },
          tex: '\\lVert e \\rVert_{E} \\le C\\,h^{p}, \\qquad \\lVert e \\rVert_{u} \\le C\\,h^{p+1}',
          tags: ['convergence', 'error', 'order', 'fem'],
          caption: {
            es: 'Con $p$ el orden del elemento y $h$ el tamaño. Pasar de $p=1$ a $p=2$ **duplica el exponente**: reducir $h$ a la mitad mejora el error un factor 2 con elementos lineales y un factor 4 con cuadráticos.',
            en: 'With $p$ the element order and $h$ the size. Going from $p=1$ to $p=2$ **doubles the exponent**: halving $h$ improves the error by a factor of 2 with linear elements and a factor of 4 with quadratics.',
          },
          vars: [
            { sym: 'h', desc: { es: 'Tamaño característico del elemento', en: 'Characteristic element size' }, unit: '\\mathrm{m}' },
            { sym: 'p', desc: { es: 'Orden polinómico del elemento', en: 'Polynomial order of the element' }, unit: '-' },
          ],
        },

        { kind: 'h', text: { es: 'La geometría curva', en: 'Curved geometry' } },
        {
          kind: 'p',
          text: {
            es: 'Un elemento cuadrático puede curvar sus aristas porque el nodo intermedio no tiene por qué estar en el punto medio de la recta: puede colocarse sobre la superficie real. Es la misma interpolación que usa para el desplazamiento, aplicada a la geometría — de ahí el nombre **isoparamétrico**.',
            en: 'A quadratic element can curve its edges because the midside node need not sit at the midpoint of the straight line: it can be placed on the real surface. It is the same interpolation used for displacement, applied to geometry — hence the name **isoparametric**.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Esto importa mucho más de lo que parece en piezas con agujeros y radios de acuerdo, que es donde están las concentraciones de esfuerzo. Un agujero mallado con elementos lineales es un **polígono**, y las esquinas del polígono generan picos de esfuerzo ficticios que no convergen nunca.',
            en: 'This matters far more than it looks on parts with holes and fillets — which is exactly where stress concentrations live. A hole meshed with linear elements is a **polygon**, and the polygon’s corners produce fictitious stress peaks that never converge.',
          },
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Nodos intermedios desplazados', en: 'Displaced midside nodes' },
          text: {
            es: 'Si un nodo intermedio se aparta mucho del centro de su arista — más de un cuarto de la longitud — el jacobiano del elemento puede volverse negativo en algún punto de Gauss y el solver aborta. Es el fallo típico al curvar aristas sobre radios muy pequeños con elementos grandes. Solución: más elementos en el radio, no elementos más retorcidos.',
            en: 'If a midside node strays far from the centre of its edge — more than a quarter of the length — the element Jacobian can go negative at some Gauss point and the solver aborts. It is the classic failure when curving edges onto very small radii with large elements. The fix: more elements around the fillet, not more contorted elements.',
          },
        },

        { kind: 'h', text: { es: 'La prueba decisiva: flexión', en: 'The decisive test: bending' } },
        {
          kind: 'p',
          text: {
            es: 'Una viga en voladizo de acero, $L/h = 10$, mallada con tetraedros de distinto orden. Los números son típicos de lo que verás tú mismo si lo pruebas:',
            en: 'A steel cantilever at $L/h = 10$, meshed with tetrahedra of different order. The numbers are typical of what you will see if you run it yourself:',
          },
        },
        {
          kind: 'table',
          head: [
            { es: 'Malla', en: 'Mesh' },
            { es: 'Nodos', en: 'Nodes' },
            { es: 'Flecha / exacta', en: 'Deflection / exact' },
            { es: 'Esfuerzo / exacto', en: 'Stress / exact' },
          ],
          rows: [
            [
              { es: 'Tet4, 4 por el canto', en: 'Tet4, 4 through depth' },
              { es: '≈ 1 500', en: '≈ 1,500' },
              { es: '0.38', en: '0.38' },
              { es: '0.45', en: '0.45' },
            ],
            [
              { es: 'Tet4, 12 por el canto', en: 'Tet4, 12 through depth' },
              { es: '≈ 28 000', en: '≈ 28,000' },
              { es: '0.82', en: '0.82' },
              { es: '0.79', en: '0.79' },
            ],
            [
              { es: 'Tet10, 2 por el canto', en: 'Tet10, 2 through depth' },
              { es: '≈ 1 800', en: '≈ 1,800' },
              { es: '**0.99**', en: '**0.99**' },
              { es: '**0.96**', en: '**0.96**' },
            ],
            [
              { es: 'Hex8 reducido, 4 por el canto', en: 'Reduced Hex8, 4 through depth' },
              { es: '≈ 900', en: '≈ 900' },
              { es: '1.00', en: '1.00' },
              { es: '0.97', en: '0.97' },
            ],
          ],
          caption: {
            es: 'Con un número de nodos comparable, el Tet10 acierta y el Tet4 se equivoca en más de un 60 %. No hay discusión posible.',
            en: 'At comparable node counts, the Tet10 is right and the Tet4 is over 60 % wrong. There is no argument to be had.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          title: { es: 'La regla que debes recordar', en: 'The rule to remember' },
          text: {
            es: '**Un tetraedro cuadrático vale por varios lineales.** Si dudas entre subir el orden y refinar la malla, sube el orden primero: casi siempre ganas más precisión por grado de libertad, y encima arreglas la geometría curva gratis.',
            en: '**One quadratic tet is worth several linear ones.** If you are torn between raising the order and refining the mesh, raise the order first: you nearly always gain more accuracy per degree of freedom, and you fix the curved geometry for free.',
          },
        },

        { kind: 'h', text: { es: 'Lo que cuesta', en: 'What it costs' } },
        {
          kind: 'list',
          items: [
            {
              es: '**Más nodos por elemento.** Un Tet10 tiene 2.5 veces los nodos de un Tet4 para el mismo volumen mallado. A 3 GDL por nodo, el sistema crece en la misma proporción.',
              en: '**More nodes per element.** A Tet10 has 2.5 times the nodes of a Tet4 for the same meshed volume. At 3 DOF per node, the system grows in the same proportion.',
            },
            {
              es: '**Matriz más densa.** Cada nodo se conecta con más vecinos, así que el ancho de banda crece y la factorización cuesta más que el simple aumento de GDL.',
              en: '**A denser matrix.** Each node connects to more neighbours, so the bandwidth grows and factorisation costs more than the raw DOF increase suggests.',
            },
            {
              es: '**Más puntos de integración.** Un Tet10 usa 4 o más puntos de Gauss frente a 1 del Tet4; el ensamblaje se encarece proporcionalmente.',
              en: '**More integration points.** A Tet10 uses 4 or more Gauss points against the Tet4’s 1; assembly gets proportionally more expensive.',
            },
            {
              es: '**Peor para contacto y dinámica explícita.** Los nodos intermedios complican los algoritmos de contacto y reducen el paso de tiempo estable. Ahí los elementos lineales — hexaédricos, eso sí — siguen reinando (Módulo 7).',
              en: '**Worse for contact and explicit dynamics.** Midside nodes complicate contact algorithms and shrink the stable time step. There, linear elements — hexahedral ones, that is — still rule (Module 7).',
            },
          ],
        },

        { kind: 'h', text: { es: 'Refinamiento h y refinamiento p', en: 'h-refinement and p-refinement' } },
        {
          kind: 'p',
          text: {
            es: 'Hay dos maneras de reducir el error: hacer los elementos más pequeños (**refinamiento h**) o subir su orden polinómico (**refinamiento p**). Cuando la solución es suave, el refinamiento p converge exponencialmente y gana con claridad. Cuando hay una singularidad — una esquina viva, una carga puntual — ninguno de los dos converge al valor real, y lo único sensato es arreglar el modelo.',
            en: 'There are two ways to cut the error: make elements smaller (**h-refinement**) or raise their polynomial order (**p-refinement**). When the solution is smooth, p-refinement converges exponentially and wins clearly. When there is a singularity — a sharp corner, a point load — neither converges to the true value, and the only sensible move is to fix the model.',
          },
        },
        {
          kind: 'callout',
          tone: 'note',
          text: {
            es: 'La estrategia que mejor funciona en la práctica no es elegir una: es **cuadrático en todas partes y refinamiento local del tamaño donde el gradiente es alto**. El Módulo 5 lo convierte en un procedimiento sistemático con estudio de convergencia.',
            en: 'The strategy that works best in practice is not picking one: it is **quadratic everywhere, with local size refinement where the gradient is steep**. Module 5 turns that into a systematic procedure with a convergence study.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Queda una última pregunta incómoda: ¿por qué un elemento perfectamente formulado puede dar resultados absurdos? Eso son las [patologías](/learn/elements/element-pathologies).',
            en: 'One uncomfortable question is left: why can a perfectly formulated element still return absurd results? That is the subject of [pathologies](/learn/elements/element-pathologies).',
          },
        },
      ],
    },

    // =======================================================================
    {
      id: 'element-pathologies',
      minutes: 18,
      title: { es: 'Patologías: shear locking y hourglassing', en: 'Pathologies: shear locking and hourglassing' },
      summary: {
        es: 'Los dos modos en que un elemento te miente: volviéndose rígido porque no puede deformarse como debe, o blando porque puede deformarse como no debe.',
        en: 'The two ways an element lies to you: going stiff because it cannot deform as it should, or going soft because it can deform as it should not.',
      },
      objectives: [
        { es: 'Explicar el mecanismo del bloqueo por cortante.', en: 'Explain the mechanism of shear locking.' },
        { es: 'Identificar el bloqueo volumétrico y sus causas.', en: 'Identify volumetric locking and its causes.' },
        { es: 'Entender qué hace la integración reducida y qué abre a cambio.', en: 'Understand what reduced integration does and what it opens up in exchange.' },
        { es: 'Diagnosticar hourglassing en un resultado y corregirlo.', en: 'Diagnose hourglassing in a result and fix it.' },
      ],
      keyTerms: ['shear-locking', 'volumetric-locking', 'reduced-integration', 'hourglassing'],
      exercises: ['ex-elem-diagnose-pathology', 'ex-elem-cantilever-order'],
      blocks: [
        {
          kind: 'p',
          text: {
            es: 'Un elemento finito es una restricción: obliga al material a deformarse dentro del repertorio de formas que sus funciones de forma pueden describir. Casi siempre esa restricción es inocua, porque la forma real está cerca del repertorio. Cuando no lo está, el elemento no avisa: devuelve un número equivocado con la misma seguridad que uno correcto.',
            en: 'A finite element is a constraint: it forces the material to deform within the repertoire of shapes its shape functions can describe. Nearly always that constraint is harmless, because the true shape is close to the repertoire. When it is not, the element gives no warning: it returns a wrong number with exactly the same confidence as a right one.',
          },
        },

        { kind: 'h', text: { es: 'Bloqueo por cortante (*shear locking*)', en: 'Shear locking' } },
        { kind: 'figure', diagram: 'shear-locking', caption: {
          es: 'En flexión pura real, una fibra transversal gira pero sigue perpendicular al eje: no hay cortante. Un elemento lineal no puede curvar sus aristas, así que el ángulo recto se pierde y aparece una deformación de cortante que no existe.',
          en: 'In true pure bending, a transverse fibre rotates but stays perpendicular to the axis: there is no shear. A linear element cannot curve its edges, so the right angle is lost and a shear strain that does not exist appears.',
        } },
        {
          kind: 'p',
          text: {
            es: 'El mecanismo es mecánico, no numérico, y conviene entenderlo exactamente. En flexión pura el campo real es $u = \\kappa x y$ y $v = -\\tfrac{\\kappa}{2}x^2$. El segundo término es **cuadrático en $x$**, y un elemento bilineal no puede representarlo: su $v$ solo puede ser bilineal. Al faltar ese término, la deformación por cortante deja de cancelarse.',
            en: 'The mechanism is mechanical, not numerical, and it is worth getting exactly right. In pure bending the true field is $u = \\kappa x y$ and $v = -\\tfrac{\\kappa}{2}x^2$. That second term is **quadratic in $x$**, and a bilinear element cannot represent it: its $v$ can only be bilinear. With that term missing, the shear strain stops cancelling.',
          },
        },
        {
          kind: 'math',
          id: 'elem-shear-locking-ratio',
          name: { es: 'Energía de cortante espuria en flexión', en: 'Spurious shear energy in bending' },
          tex: '\\gamma_{xy}^{\\text{espurio}} = \\pd{u}{y} + \\pd{v}{x} = \\kappa x - 0 \\ne 0, \\qquad \\frac{U_{\\text{cortante}}}{U_{\\text{flexión}}} \\;\\sim\\; \\left(\\frac{L}{h}\\right)^{2}',
          tags: ['locking', 'element', 'shear', 'pathology'],
          caption: {
            es: 'La energía parásita crece con el **cuadrado** de la relación de aspecto. Un elemento con $L/h = 10$ puede salir más de cien veces más rígido de lo que debería en flexión.',
            en: 'The parasitic energy grows with the **square** of the aspect ratio. An element at $L/h = 10$ can come out more than a hundred times stiffer than it should be in bending.',
          },
          vars: [
            { sym: '\\kappa', desc: { es: 'Curvatura impuesta por la flexión', en: 'Curvature imposed by the bending' }, unit: '\\mathrm{m^{-1}}' },
            { sym: 'L/h', desc: { es: 'Relación de aspecto del elemento', en: 'Aspect ratio of the element' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'Cómo lo reconoces', en: 'How you recognise it' },
          text: {
            es: 'Los desplazamientos salen **demasiado pequeños** y mejoran lentamente al refinar; el contorno de esfuerzo cortante muestra valores apreciables donde debería haber flexión pura; y una viga sencilla da una flecha muy por debajo de $PL^3/3EI$. Si usas sólidos lineales con un solo elemento a través del espesor, dalo por hecho.',
            en: 'Displacements come out **too small** and improve only slowly on refinement; the shear stress contour shows appreciable values where there should be pure bending; and a simple beam gives a deflection well below $PL^3/3EI$. If you are using linear solids with one element through the thickness, assume it is happening.',
          },
        },
        {
          kind: 'list',
          items: [
            {
              es: '**Elementos cuadráticos.** El término $x^2$ ya existe en el repertorio, así que el cortante espurio desaparece. Es la solución más robusta.',
              en: '**Quadratic elements.** The $x^2$ term is already in the repertoire, so the spurious shear vanishes. The most robust fix.',
            },
            {
              es: '**Integración reducida.** Evalúa el cortante solo en el centro del elemento, donde $\\kappa x = 0$ y el término parásito vale cero. Eficaz y barato — y con un precio, que veremos en seguida.',
              en: '**Reduced integration.** Evaluate shear only at the element centre, where $\\kappa x = 0$ and the parasitic term vanishes. Effective and cheap — at a price we come to shortly.',
            },
            {
              es: '**Modos incompatibles** (*incompatible modes*, elementos mejorados EAS). Se añaden internamente los términos cuadráticos que faltan, sin añadir nodos. Es lo que hacen los elementos «mejorados» de tu software.',
              en: '**Incompatible modes** (enhanced assumed strain, EAS). The missing quadratic terms are added internally without adding nodes. It is what your software’s “enhanced” elements do.',
            },
            {
              es: '**Más elementos a través del espesor.** Funciona, pero es la opción más cara de todas: necesitas tres o cuatro mínimo, y eso multiplica la malla entera.',
              en: '**More elements through the thickness.** It works, but it is the most expensive option of all: you need three or four minimum, and that multiplies the whole mesh.',
            },
          ],
        },

        { kind: 'h', text: { es: 'Bloqueo volumétrico', en: 'Volumetric locking' } },
        {
          kind: 'p',
          text: {
            es: 'Es la misma idea aplicada al volumen. Cuando $\\nu \\to 0.5$ el material no puede cambiar de volumen, así que cada punto de integración impone una restricción $\\varepsilon_v = 0$. Si el elemento tiene pocos grados de libertad y muchos puntos de integración, las restricciones **agotan** su capacidad de deformarse y el elemento se vuelve rígido.',
            en: 'The same idea applied to volume. As $\\nu \\to 0.5$ the material cannot change volume, so every integration point imposes a constraint $\\varepsilon_v = 0$. If the element has few degrees of freedom and many integration points, the constraints **exhaust** its ability to deform and the element goes rigid.',
          },
        },
        {
          kind: 'math',
          id: 'elem-volumetric-constraint',
          name: { es: 'Razón de restricción volumétrica', en: 'Volumetric constraint ratio' },
          tex: 'r = \\frac{n_{\\text{GDL libres}}}{n_{\\text{restricciones}}}, \\qquad n_{\\text{restricciones}} = n_{\\text{puntos de Gauss}}',
          tags: ['locking', 'element', 'incompressibility', 'pathology'],
          caption: {
            es: 'Un Q4 en deformación plana con integración completa aporta 2 GDL nuevos por elemento y 4 restricciones: $r = 0.5$, muy por debajo del mínimo deseable. La integración reducida sube $r$ a 2 dividiendo por cuatro las restricciones.',
            en: 'A plane-strain Q4 with full integration adds 2 new DOF per element and 4 constraints: $r = 0.5$, well below the desirable minimum. Reduced integration raises $r$ to 2 by cutting the constraints fourfold.',
          },
          vars: [
            { sym: 'r', desc: { es: 'Razón de restricción; cuanto menor, más bloqueo', en: 'Constraint ratio; the smaller, the more locking' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          text: {
            es: 'Dos situaciones muy comunes caen aquí y mucha gente no las ve venir: **cauchos y elastómeros** ($\\nu \\approx 0.4999$) y **metales en plasticidad desarrollada**, porque el flujo plástico es incompresible aunque el material elástico no lo sea. Si tu análisis no lineal se vuelve absurdamente rígido al plastificar, no busques un error en la curva del material: busca el tipo de elemento. La solución es usar elementos **híbridos** (presión–desplazamiento) o integración selectiva, y evitar siempre los tetraedros lineales.',
            en: 'Two very common situations land here, and many people do not see them coming: **rubbers and elastomers** ($\\nu \\approx 0.4999$), and **metals in developed plasticity**, because plastic flow is incompressible even when the elastic material is not. If your nonlinear analysis goes absurdly stiff once it yields, don’t go hunting for an error in the material curve: look at the element type. The fix is **hybrid** (pressure–displacement) elements or selective integration, and never linear tets.',
          },
        },

        { kind: 'h', text: { es: 'Integración reducida', en: 'Reduced integration' } },
        {
          kind: 'math',
          id: 'elem-gauss-points',
          name: { es: 'Cuadratura de Gauss y orden exacto', en: 'Gauss quadrature and exact order' },
          tex: '\\int_{-1}^{1} f(\\xi)\\,\\dd\\xi \\approx \\sum_{i=1}^{n} w_i\\,f(\\xi_i) \\qquad \\text{exacta si } \\deg f \\le 2n-1',
          tags: ['integration', 'gauss', 'element', 'fem'],
          caption: {
            es: 'Para un Q4, la integración **completa** son $2\\times2$ puntos; la **reducida**, $1\\times1$. Para un Hex8, $2\\times2\\times2$ frente a un único punto central.',
            en: 'For a Q4, **full** integration is $2\\times2$ points; **reduced** is $1\\times1$. For a Hex8, $2\\times2\\times2$ against a single central point.',
          },
          vars: [
            { sym: 'w_i, \\xi_i', desc: { es: 'Pesos y abscisas de Gauss', en: 'Gauss weights and abscissae' }, unit: '-' },
          ],
        },
        {
          kind: 'p',
          text: {
            es: 'La integración reducida nació como un ahorro de cómputo y resultó ser, además, una cura del bloqueo. La razón es elegante: los términos parásitos de cortante y de volumen se anulan justamente en el centro del elemento, así que evaluando solo ahí **desaparecen de la matriz de rigidez**. Es una subintegración deliberada y perfectamente legítima.',
            en: 'Reduced integration started life as a compute saving and turned out to cure locking as well. The reason is elegant: the parasitic shear and volumetric terms vanish precisely at the element centre, so evaluating only there **removes them from the stiffness matrix**. It is deliberate, perfectly legitimate under-integration.',
          },
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'Pero integrar de menos tiene una consecuencia inevitable: la matriz de rigidez **pierde rango**. Aparecen modos de deformación para los que el elemento calcula deformación nula — y por tanto energía nula — en su único punto de integración. Son los **modos de energía nula**, y si no se controlan destruyen el modelo.',
            en: 'But under-integrating has an unavoidable consequence: the stiffness matrix **loses rank**. Deformation modes appear for which the element computes zero strain — and therefore zero energy — at its single integration point. These are the **zero-energy modes**, and if left uncontrolled they destroy the model.',
          },
        },

        { kind: 'h', text: { es: 'Hourglassing', en: 'Hourglassing' } },
        { kind: 'figure', diagram: 'hourglassing', caption: {
          es: 'El modo espurio deforma el elemento manteniendo nula la deformación en el punto central. Al propagarse por la malla produce el patrón de zigzag que le da nombre: una secuencia de «relojes de arena».',
          en: 'The spurious mode deforms the element while keeping strain zero at the central point. Propagating through the mesh it produces the zig-zag pattern that gives it its name: a run of hourglasses.',
        } },
        {
          kind: 'p',
          text: {
            es: 'Observa el detalle incómodo: el modo de *hourglass* de un Q4 es exactamente el modo de **flexión**. Es decir, la integración reducida cura el bloqueo precisamente porque libera ese modo… y lo libera **demasiado**: queda sin ninguna rigidez asociada.',
            en: 'Note the uncomfortable detail: a Q4’s hourglass mode is exactly its **bending** mode. In other words, reduced integration cures locking precisely because it frees that mode… and it frees it **too much**: no stiffness is left associated with it.',
          },
        },
        {
          kind: 'math',
          id: 'elem-hourglass-control',
          name: { es: 'Control de hourglass', en: 'Hourglass control' },
          tex: '\\mathbf{f}_{hg} = \\alpha\\,k_{hg}\\,\\mathbf{h}\\left(\\mathbf{h}\\T\\mathbf{u}^e\\right), \\qquad \\mathbf{h} = \\{1,\\,-1,\\,1,\\,-1\\}\\T',
          tags: ['hourglass', 'element', 'stabilisation', 'pathology'],
          caption: {
            es: 'Se añade una rigidez artificial que solo actúa sobre el modo espurio $\\mathbf{h}$ y no sobre la deformación física. El coeficiente $\\alpha$ es típicamente de 0.03 a 0.1; demasiado alto reintroduce rigidez parásita, demasiado bajo no estabiliza nada.',
            en: 'An artificial stiffness is added that acts only on the spurious mode $\\mathbf{h}$ and not on physical deformation. The coefficient $\\alpha$ is typically 0.03 to 0.1; too high reintroduces parasitic stiffness, too low stabilises nothing.',
          },
          vars: [
            { sym: '\\mathbf{h}', desc: { es: 'Vector del modo de hourglass', en: 'Hourglass mode vector' }, unit: '-' },
            { sym: '\\alpha', desc: { es: 'Coeficiente de estabilización', en: 'Stabilisation coefficient' }, unit: '-' },
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: { es: 'El criterio de la energía de hourglass', en: 'The hourglass energy criterion' },
          text: {
            es: 'Todo código explícito reporta la **energía de hourglass** frente a la energía interna total. La regla aceptada en la industria: si supera el **5 %**, el resultado no es fiable y hay que rehacer el modelo. Si supera el 10 %, lo que estás viendo en pantalla es en buena parte un artefacto numérico.',
            en: 'Every explicit code reports **hourglass energy** against total internal energy. The accepted industry rule: above **5 %**, the result is not trustworthy and the model must be redone. Above 10 %, much of what you see on screen is a numerical artefact.',
          },
        },
        {
          kind: 'steps',
          steps: [
            {
              title: { es: 'Mira la deformada, muy exagerada', en: 'Look at the deformed shape, heavily exaggerated' },
              text: {
                es: 'El hourglassing es visualmente inconfundible: un patrón de zigzag alternante entre elementos contiguos, como un damero deformado. Si lo ves, deja de leer esfuerzos inmediatamente.',
                en: 'Hourglassing is visually unmistakable: an alternating zig-zag between adjacent elements, like a warped chequerboard. If you see it, stop reading stresses immediately.',
              },
            },
            {
              title: { es: 'Comprueba el balance de energía', en: 'Check the energy balance' },
              text: {
                es: 'Compara energía de hourglass con energía interna. Es la verificación cuantitativa, y en dinámica explícita debería formar parte de tu informe siempre.',
                en: 'Compare hourglass energy against internal energy. It is the quantitative check, and in explicit dynamics it belongs in your report every time.',
              },
            },
            {
              title: { es: 'Refina localmente', en: 'Refine locally' },
              text: {
                es: 'El modo espurio pierde fuerza con mallas más finas, porque los elementos vecinos se restringen mutuamente. Suele ser suficiente donde el problema está localizado — típicamente bajo una carga concentrada o en un contacto.',
                en: 'The spurious mode weakens on finer meshes, because neighbouring elements restrain each other. It is often enough where the problem is local — typically under a concentrated load or at a contact.',
              },
            },
            {
              title: { es: 'Reparte las cargas puntuales', en: 'Spread out point loads' },
              text: {
                es: 'Una fuerza aplicada sobre un único nodo es el disparador clásico, porque excita directamente el patrón alternante. Repártela sobre una cara o usa un acoplamiento distribuido.',
                en: 'A force applied at a single node is the classic trigger, because it directly excites the alternating pattern. Spread it over a face or use a distributed coupling.',
              },
            },
            {
              title: { es: 'Cambia la formulación del elemento', en: 'Change the element formulation' },
              text: {
                es: 'Si nada de lo anterior basta, usa integración completa con modos incompatibles, o elementos cuadráticos. Pagas más por elemento y dejas de pelearte con el modo espurio.',
                en: 'If none of that is enough, switch to full integration with incompatible modes, or to quadratic elements. You pay more per element and stop fighting the spurious mode.',
              },
            },
          ],
        },

        { kind: 'h', text: { es: 'Matriz de decisión', en: 'Decision matrix' } },
        {
          kind: 'table',
          head: [
            { es: 'Síntoma', en: 'Symptom' },
            { es: 'Patología', en: 'Pathology' },
            { es: 'Remedio', en: 'Fix' },
          ],
          rows: [
            [
              { es: 'Flecha muy por debajo de la teórica en flexión', en: 'Deflection far below theory in bending' },
              { es: 'Bloqueo por cortante', en: 'Shear locking' },
              { es: 'Elementos cuadráticos, integración reducida o modos incompatibles', en: 'Quadratic elements, reduced integration or incompatible modes' },
            ],
            [
              { es: 'Rigidez absurda al plastificar o con caucho', en: 'Absurd stiffness on yielding or with rubber' },
              { es: 'Bloqueo volumétrico', en: 'Volumetric locking' },
              { es: 'Elementos híbridos, integración selectiva; nunca Tet4', en: 'Hybrid elements, selective integration; never Tet4' },
            ],
            [
              { es: 'Patrón de damero en la deformada', en: 'Chequerboard pattern in the deformed shape' },
              { es: 'Hourglassing', en: 'Hourglassing' },
              { es: 'Control de hourglass, refinar, repartir cargas', en: 'Hourglass control, refine, spread loads' },
            ],
            [
              { es: 'Esfuerzo que no converge nunca al refinar', en: 'Stress that never converges on refinement' },
              { es: 'Singularidad del modelo, no del elemento', en: 'A model singularity, not an element one' },
              { es: 'Redondear la arista, repartir la carga (Módulo 6)', en: 'Round the edge, spread the load (Module 6)' },
            ],
            [
              { es: 'Jacobiano negativo al ensamblar', en: 'Negative Jacobian at assembly' },
              { es: 'Elemento distorsionado o invertido', en: 'Distorted or inverted element' },
              { es: 'Mejorar la calidad de la malla (Módulo 5)', en: 'Improve mesh quality (Module 5)' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'key',
          text: {
            es: 'La lección general del módulo, y quizá la del curso entero: **un elemento no es un trozo de material, es una hipótesis sobre cómo se deforma el material.** Cuando esa hipótesis no encaja con la física del problema, el solver no falla — converge tranquilamente a la respuesta equivocada. Tu trabajo consiste precisamente en saber qué hipótesis has elegido.',
            en: 'The general lesson of this module, and perhaps of the whole course: **an element is not a piece of material, it is a hypothesis about how material deforms.** When that hypothesis does not match the physics of the problem, the solver does not fail — it converges calmly to the wrong answer. Your job is precisely to know which hypothesis you picked.',
          },
        },
        {
          kind: 'p',
          text: {
            es: 'Con el elemento elegido y sus trampas conocidas, lo que queda es construir la malla y demostrar que el resultado no depende de ella. Eso es el Módulo 5.',
            en: 'With the element chosen and its traps understood, what remains is building the mesh and proving the result does not depend on it. That is Module 5.',
          },
        },
      ],
    },
  ],
}
