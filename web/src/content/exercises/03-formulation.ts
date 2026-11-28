import type { Exercise } from '../types'

export const formulationExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-form-weak-bar',
    moduleId: 'formulation',
    lessonId: 'weak-form',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 25,
    title: {
      es: 'De la forma fuerte a la débil, y Galerkin con dos términos',
      en: 'From strong to weak form, and two-term Galerkin',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra prismática de aluminio está empotrada en $x = 0$ y libre en $x = L$, donde actúa una fuerza axial $P$. Además soporta una carga axial uniforme $q$ repartida a lo largo de toda su longitud. Deriva la forma débil del problema y resuélvela por Galerkin con una aproximación cuadrática de dos términos.',
          en: 'A prismatic aluminium bar is fixed at $x = 0$ and free at $x = L$, where an axial force $P$ acts. It also carries a uniform axial load $q$ spread over its whole length. Derive the weak form of the problem and solve it by Galerkin with a two-term quadratic approximation.',
        },
      },
      {
        kind: 'math',
        tex: '\\frac{\\dd}{\\dd x}\\!\\left(EA\\,\\frac{\\dd u}{\\dd x}\\right) + q = 0, \\qquad u(0) = 0, \\qquad EA\\,\\frac{\\dd u}{\\dd x}\\bigg|_{x=L} = P',
      },
      {
        kind: 'callout',
        tone: 'tip',
        text: {
          es: 'Usa como funciones de prueba $\\phi_1 = x$ y $\\phi_2 = x^2$. Ambas cumplen la condición esencial $u(0)=0$, que es obligatorio antes de hacer cualquier otra cosa.',
          en: 'Use $\\phi_1 = x$ and $\\phi_2 = x^2$ as trial functions. Both satisfy the essential condition $u(0)=0$, which is mandatory before doing anything else.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '70\\,\\text{GPa}', desc: { es: 'Módulo de Young del aluminio', en: 'Young’s modulus of aluminium' } },
      { sym: 'A', value: '200\\,\\text{mm}^2', desc: { es: 'Área de la sección', en: 'Cross-sectional area' } },
      { sym: 'L', value: '2\\,\\text{m}', desc: { es: 'Longitud de la barra', en: 'Length of the bar' } },
      { sym: 'q', value: '5\\,\\text{kN/m}', desc: { es: 'Carga axial distribuida uniforme', en: 'Uniform distributed axial load' } },
      { sym: 'P', value: '10\\,\\text{kN}', desc: { es: 'Fuerza axial en el extremo libre', en: 'Axial force at the free end' } },
    ],
    find: {
      es: 'La forma débil, los coeficientes $a_1$ y $a_2$ de la aproximación de Galerkin, y el desplazamiento del extremo libre.',
      en: 'The weak form, the Galerkin coefficients $a_1$ and $a_2$, and the displacement of the free end.',
    },
    steps: [
      {
        title: { es: 'Multiplicar por el peso e integrar', en: 'Multiply by the weight and integrate' },
        text: {
          es: 'Tomamos una función de peso $w(x)$ con la única restricción $w(0) = 0$ — se anula donde el desplazamiento está impuesto. Multiplicamos el residuo por ella e integramos sobre la barra.',
          en: 'Take a weight function $w(x)$ with the single restriction $w(0) = 0$ — it vanishes where displacement is prescribed. Multiply the residual by it and integrate over the bar.',
        },
        tex: '\\int_0^L w\\left[\\frac{\\dd}{\\dd x}\\!\\left(EA\\,u\'\\right) + q\\right]\\dd x = 0',
      },
      {
        title: { es: 'Integrar por partes', en: 'Integrate by parts' },
        text: {
          es: 'Trasladamos una derivada de $u$ a $w$. El corchete se evalúa en los dos extremos: en $x=0$ se anula porque $w(0)=0$, y en $x=L$ la condición natural aporta directamente $w(L)\\,P$.',
          en: 'Move one derivative from $u$ onto $w$. The bracket is evaluated at both ends: at $x=0$ it vanishes because $w(0)=0$, and at $x=L$ the natural condition contributes $w(L)\\,P$ directly.',
        },
        tex: '\\underbrace{\\left[w\\,EA\\,u\'\\right]_0^L}_{= \\,w(L)\\,P} - \\int_0^L w\'\\,EA\\,u\'\\,\\dd x + \\int_0^L w\\,q\\,\\dd x = 0',
      },
      {
        title: { es: 'La forma débil', en: 'The weak form' },
        text: {
          es: 'Reordenando queda el enunciado sobre el que trabajaremos. Observa que $u$ sólo aparece con **una** derivada, y que la fuerza del extremo ya está dentro: nunca hubo que imponerla aparte.',
          en: 'Rearranging gives the statement we will work with. Note $u$ appears with only **one** derivative, and the end force is already inside: it never had to be imposed separately.',
        },
        tex: '\\int_0^L w\'\\,EA\\,u\'\\,\\dd x = \\int_0^L w\\,q\\,\\dd x + w(L)\\,P \\qquad \\forall\\,w \\text{ con } w(0)=0',
      },
      {
        title: { es: 'Proponer la aproximación', en: 'Propose the approximation' },
        text: {
          es: 'Dos funciones, dos incógnitas. Por Galerkin, las funciones de peso son las **mismas**: $w_1 = x$ con $w_1\' = 1$, y $w_2 = x^2$ con $w_2\' = 2x$. Ambas se anulan en $x=0$, como exige la forma débil.',
          en: 'Two functions, two unknowns. By Galerkin the weight functions are the **same**: $w_1 = x$ with $w_1\' = 1$, and $w_2 = x^2$ with $w_2\' = 2x$. Both vanish at $x=0$, as the weak form requires.',
        },
        tex: '\\tilde{u}(x) = a_1 x + a_2 x^2, \\qquad \\tilde{u}\'(x) = a_1 + 2a_2 x',
      },
      {
        title: { es: 'Primera ecuación: w = x', en: 'First equation: w = x' },
        text: {
          es: 'Sustituimos en la forma débil. Todas las integrales son elementales. Dividiendo entre $L$ se obtiene una relación limpia entre $a_1$ y $a_2$.',
          en: 'Substitute into the weak form. All the integrals are elementary. Dividing by $L$ gives a clean relation between $a_1$ and $a_2$.',
        },
        tex: 'EA\\!\\int_0^L (a_1 + 2a_2x)\\,\\dd x = \\int_0^L q\\,x\\,\\dd x + L\\,P \\;\\Longrightarrow\\; a_1 + a_2 L = \\frac{qL/2 + P}{EA}',
      },
      {
        title: { es: 'Segunda ecuación: w = x²', en: 'Second equation: w = x²' },
        text: {
          es: 'Mismo procedimiento con la segunda función de peso. Aquí $w\' = 2x$, de modo que el integrando de la izquierda es $2x(a_1+2a_2x)$.',
          en: 'Same procedure with the second weight function. Here $w\' = 2x$, so the left integrand is $2x(a_1+2a_2x)$.',
        },
        tex: 'EA\\left(a_1 L^2 + \\tfrac{4}{3}a_2 L^3\\right) = \\frac{qL^3}{3} + P L^2 \\;\\Longrightarrow\\; a_1 + \\tfrac{4}{3}a_2 L = \\frac{qL/3 + P}{EA}',
      },
      {
        title: { es: 'Resolver el sistema de 2×2', en: 'Solve the 2×2 system' },
        text: {
          es: 'Restando la primera ecuación de la segunda se elimina $a_1$ y queda $\\tfrac{1}{3}a_2 L = -\\tfrac{qL}{6EA}$. Sustituyendo hacia atrás se obtiene $a_1$.',
          en: 'Subtracting the first equation from the second eliminates $a_1$ and leaves $\\tfrac{1}{3}a_2 L = -\\tfrac{qL}{6EA}$. Back-substitution gives $a_1$.',
        },
        tex: 'a_2 = -\\frac{q}{2EA}, \\qquad a_1 = \\frac{qL + P}{EA}',
      },
      {
        title: { es: 'Sustituir los números', en: 'Put the numbers in' },
        text: {
          es: '$EA = 70\\times10^{9}\\times200\\times10^{-6} = 1.4\\times10^{7}$ N. Con $qL = 10$ kN y $P = 10$ kN:',
          en: '$EA = 70\\times10^{9}\\times200\\times10^{-6} = 1.4\\times10^{7}$ N. With $qL = 10$ kN and $P = 10$ kN:',
        },
        tex: 'a_1 = \\frac{20\\,000}{1.4\\times10^{7}} = 1.4286\\times10^{-3}, \\qquad a_2 = \\frac{-5\\,000}{2.8\\times10^{7}} = -1.7857\\times10^{-4}\\ \\mathrm{m^{-1}}',
      },
      {
        title: { es: 'Desplazamiento del extremo', en: 'End displacement' },
        text: {
          es: 'Evaluamos la aproximación en $x = L = 2$ m.',
          en: 'Evaluate the approximation at $x = L = 2$ m.',
        },
        tex: '\\tilde{u}(L) = a_1 L + a_2 L^2 = 2.8571\\times10^{-3} - 7.1429\\times10^{-4} = 2.143\\times10^{-3}\\ \\mathrm{m} = 2.14\\ \\mathrm{mm}',
      },
      {
        title: { es: 'Comparar con la solución exacta', en: 'Compare with the exact solution' },
        text: {
          es: 'Integrando dos veces la forma fuerte, la solución exacta es $u(x) = \\left[(P+qL)x - \\tfrac{q}{2}x^2\\right]/EA$. **Es idéntica a la que acabamos de obtener.** No es suerte: la solución exacta es un polinomio de segundo grado que se anula en $x=0$, es decir, **pertenece al espacio de prueba que elegimos**. Por la ortogonalidad de Galerkin, el error es entonces exactamente cero. Es el mismo motivo por el que una barra con carga puntual sale exacta con un solo elemento lineal.',
          en: 'Integrating the strong form twice, the exact solution is $u(x) = \\left[(P+qL)x - \\tfrac{q}{2}x^2\\right]/EA$. **It is identical to the one we just obtained.** That is not luck: the exact solution is a second-degree polynomial vanishing at $x=0$, i.e. it **belongs to the trial space we chose**. By Galerkin orthogonality the error is then exactly zero. It is the same reason a bar with an end load comes out exact with a single linear element.',
        },
        tex: 'u_{\\text{exacta}}(L) = \\frac{PL + qL^2/2}{EA} = \\frac{30\\,000}{1.4\\times10^{7}} = 2.143\\ \\mathrm{mm} \\quad \\checkmark',
      },
    ],
    answer: {
      es: 'Forma débil: $\\int_0^L w\'EA\\,u\'\\,\\dd x = \\int_0^L wq\\,\\dd x + w(L)P$. Coeficientes: $a_1 = (qL+P)/EA = 1.4286\\times10^{-3}$, $a_2 = -q/(2EA) = -1.7857\\times10^{-4}$ m⁻¹. Desplazamiento del extremo: $u(L) = 2.14$ mm, **exacto**, porque la solución verdadera pertenece al espacio de prueba.',
      en: 'Weak form: $\\int_0^L w\'EA\\,u\'\\,\\dd x = \\int_0^L wq\\,\\dd x + w(L)P$. Coefficients: $a_1 = (qL+P)/EA = 1.4286\\times10^{-3}$, $a_2 = -q/(2EA) = -1.7857\\times10^{-4}$ m⁻¹. End displacement: $u(L) = 2.14$ mm, **exact**, because the true solution lies inside the trial space.',
    },
    answerTex: 'u(L) = 2.14\\ \\mathrm{mm} \\quad (\\text{exacta})',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-form-bar-stiffness',
    moduleId: 'formulation',
    lessonId: 'element-stiffness-matrix',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 22,
    title: {
      es: 'Derivar la matriz de rigidez de la barra desde cero',
      en: 'Deriving the bar stiffness matrix from scratch',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Construye la matriz de rigidez de un elemento de barra de dos nodos partiendo únicamente de las funciones de forma, evaluando la integral $[k] = \\int \\mat{B}\\T\\mat{D}\\,\\mat{B}\\,\\dd\\Omega$. Después comprueba sus propiedades y obtén su valor numérico.',
          en: 'Build the stiffness matrix of a two-node bar element starting only from the shape functions, by evaluating the integral $[k] = \\int \\mat{B}\\T\\mat{D}\\,\\mat{B}\\,\\dd\\Omega$. Then check its properties and get its numerical value.',
        },
      },
      {
        kind: 'callout',
        tone: 'key',
        text: {
          es: 'Este es el ejercicio fundacional del módulo. Hazlo entero una vez y entenderás de dónde sale cualquier matriz de elemento, incluidas las de cáscara y las de sólido.',
          en: 'This is the module’s foundational exercise. Do it fully once and you will understand where any element matrix comes from, including shells and solids.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young del acero', en: 'Young’s modulus of steel' } },
      { sym: 'A', value: '500\\,\\text{mm}^2', desc: { es: 'Área de la sección', en: 'Cross-sectional area' } },
      { sym: 'L', value: '0.4\\,\\text{m}', desc: { es: 'Longitud del elemento', en: 'Element length' } },
      { sym: 'N_1, N_2', value: '\\tfrac{1}{2}(1\\mp\\xi)', desc: { es: 'Funciones de forma lineales', en: 'Linear shape functions' } },
    ],
    find: {
      es: 'La matriz $\\mat{B}$, la matriz $[k]$ simbólica y numérica, y la verificación de sus propiedades.',
      en: 'The $\\mat{B}$ matrix, the symbolic and numerical $[k]$, and a check of its properties.',
    },
    steps: [
      {
        title: { es: 'Escribir la interpolación', en: 'Write the interpolation' },
        text: {
          es: 'El desplazamiento dentro del elemento se obtiene interpolando los dos valores nodales. Usamos la coordenada natural $\\xi\\in[-1,1]$ porque así la fórmula vale para cualquier elemento de la malla.',
          en: 'The displacement inside the element comes from interpolating the two nodal values. We use the natural coordinate $\\xi\\in[-1,1]$ so the formula serves every element in the mesh.',
        },
        tex: 'u(\\xi) = N_1 u_1 + N_2 u_2 = \\frac{1-\\xi}{2}u_1 + \\frac{1+\\xi}{2}u_2',
      },
      {
        title: { es: 'El Jacobiano del elemento', en: 'The element Jacobian' },
        text: {
          es: 'La relación entre $x$ y $\\xi$ es lineal: $x = N_1x_1 + N_2x_2$. Derivando, $\\dd x/\\dd\\xi = (x_2-x_1)/2 = L/2$. Este factor aparece dos veces: al derivar las $N_i$ y al cambiar el diferencial de la integral.',
          en: 'The relation between $x$ and $\\xi$ is linear: $x = N_1x_1 + N_2x_2$. Differentiating, $\\dd x/\\dd\\xi = (x_2-x_1)/2 = L/2$. This factor appears twice: when differentiating the $N_i$ and when changing the integral’s differential.',
        },
        tex: 'J = \\frac{\\dd x}{\\dd\\xi} = \\frac{L}{2} = 0.2\\ \\mathrm{m}, \\qquad \\dd x = J\\,\\dd\\xi',
      },
      {
        title: { es: 'Construir la matriz B', en: 'Build the B matrix' },
        text: {
          es: 'La deformación es la derivada del desplazamiento respecto de $x$, no de $\\xi$. Aplicamos la regla de la cadena: $\\dd N_i/\\dd x = (\\dd N_i/\\dd\\xi)\\,J^{-1}$. Con $\\dd N_1/\\dd\\xi = -1/2$ y $\\dd N_2/\\dd\\xi = +1/2$:',
          en: 'Strain is the derivative of displacement with respect to $x$, not $\\xi$. Apply the chain rule: $\\dd N_i/\\dd x = (\\dd N_i/\\dd\\xi)\\,J^{-1}$. With $\\dd N_1/\\dd\\xi = -1/2$ and $\\dd N_2/\\dd\\xi = +1/2$:',
        },
        tex: '\\mat{B} = \\begin{bmatrix} -\\dfrac{1}{2}\\cdot\\dfrac{2}{L} & \\dfrac{1}{2}\\cdot\\dfrac{2}{L} \\end{bmatrix} = \\begin{bmatrix} -\\dfrac{1}{L} & \\dfrac{1}{L} \\end{bmatrix}',
      },
      {
        title: { es: 'Comprobar que B tiene sentido', en: 'Check B makes sense' },
        text: {
          es: 'Antes de integrar nada, verifica el significado físico: $\\varepsilon = \\mat{B}\\{u\\} = (u_2-u_1)/L$, que es la definición elemental de deformación axial. Y si $u_1 = u_2$ (traslación rígida), $\\varepsilon = 0$: el elemento no se auto-tensiona. Ambas comprobaciones tardan diez segundos y detectan la mayoría de los errores de signo.',
          en: 'Before integrating anything, check the physical meaning: $\\varepsilon = \\mat{B}\\{u\\} = (u_2-u_1)/L$, the elementary definition of axial strain. And if $u_1 = u_2$ (rigid translation), $\\varepsilon = 0$: the element does not stress itself. Both checks take ten seconds and catch most sign errors.',
        },
      },
      {
        title: { es: 'Montar el integrando', en: 'Set up the integrand' },
        text: {
          es: 'En 1D la matriz constitutiva es un escalar, $\\mat{D} = E$, y $\\dd\\Omega = A\\,\\dd x$. El producto $\\mat{B}\\T E\\,\\mat{B}$ es una matriz $2\\times2$ constante: el elemento lineal tiene deformación uniforme.',
          en: 'In 1-D the constitutive matrix is a scalar, $\\mat{D} = E$, and $\\dd\\Omega = A\\,\\dd x$. The product $\\mat{B}\\T E\\,\\mat{B}$ is a constant $2\\times2$ matrix: the linear element has uniform strain.',
        },
        tex: '\\mat{B}\\T E\\,\\mat{B} = \\begin{Bmatrix} -1/L \\\\ 1/L \\end{Bmatrix} E \\begin{bmatrix} -1/L & 1/L \\end{bmatrix} = \\frac{E}{L^2}\\begin{bmatrix} \\ \\ 1 & -1 \\\\ -1 & \\ \\ 1 \\end{bmatrix}',
      },
      {
        title: { es: 'Integrar', en: 'Integrate' },
        text: {
          es: 'Como el integrando no depende de $x$, la integral se reduce a multiplicar por la longitud. Nota de paso: **un único punto de Gauss basta** para evaluarla exactamente, porque el integrando es de grado cero.',
          en: 'Since the integrand does not depend on $x$, the integral reduces to multiplying by the length. In passing: **a single Gauss point suffices** to evaluate it exactly, because the integrand is of degree zero.',
        },
        tex: '[k] = \\int_0^L \\frac{EA}{L^2}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}\\dd x = \\frac{EA}{L}\\begin{bmatrix} \\ \\ 1 & -1 \\\\ -1 & \\ \\ 1 \\end{bmatrix}',
      },
      {
        title: { es: 'Valor numérico', en: 'Numerical value' },
        text: {
          es: 'Con $E = 200$ GPa y $A = 500$ mm$^2 = 5\\times10^{-4}$ m$^2$, la rigidez axial es $EA = 10^{8}$ N. Dividida entre $L = 0.4$ m:',
          en: 'With $E = 200$ GPa and $A = 500$ mm$^2 = 5\\times10^{-4}$ m$^2$, the axial stiffness is $EA = 10^{8}$ N. Divided by $L = 0.4$ m:',
        },
        tex: '[k] = 2.5\\times10^{8}\\begin{bmatrix} \\ \\ 1 & -1 \\\\ -1 & \\ \\ 1 \\end{bmatrix}\\ \\mathrm{N/m} = 250\\begin{bmatrix} \\ \\ 1 & -1 \\\\ -1 & \\ \\ 1 \\end{bmatrix}\\ \\mathrm{MN/m}',
      },
      {
        title: { es: 'Verificar las propiedades', en: 'Verify the properties' },
        text: {
          es: '**Simétrica:** $k_{12} = k_{21}$ ✓. **Filas suman cero:** $250 - 250 = 0$ ✓, equilibrio bajo traslación rígida. **Singular:** $\\det[k] = (EA/L)^2(1\\cdot1 - 1\\cdot1) = 0$ ✓, el elemento suelto puede flotar; necesita un apoyo. **Semidefinida positiva:** $\\{u\\}\\T[k]\\{u\\} = \\frac{EA}{L}(u_2-u_1)^2 \\geq 0$ ✓, la energía de deformación nunca es negativa.',
          en: '**Symmetric:** $k_{12} = k_{21}$ ✓. **Rows sum to zero:** $250 - 250 = 0$ ✓, equilibrium under rigid translation. **Singular:** $\\det[k] = (EA/L)^2(1\\cdot1 - 1\\cdot1) = 0$ ✓, a loose element can float; it needs a support. **Positive semi-definite:** $\\{u\\}\\T[k]\\{u\\} = \\frac{EA}{L}(u_2-u_1)^2 \\geq 0$ ✓, strain energy is never negative.',
        },
      },
      {
        title: { es: 'Cerrar el círculo', en: 'Close the loop' },
        text: {
          es: 'Compara con la matriz del resorte del [Módulo 1](/learn/foundations/what-is-fem): es la misma, con $k = EA/L$. Lo que en aquella sesión parecía una analogía intuitiva resulta ser el valor exacto de una integral. Si repites estos siete pasos con un $\\mat{B}$ de $3\\times8$ y un $\\mat{D}$ de plano esfuerzo obtienes el Q4 — mismo guion, más álgebra.',
          en: 'Compare with the spring matrix from [Module 1](/learn/foundations/what-is-fem): it is the same one, with $k = EA/L$. What looked like an intuitive analogy back then turns out to be the exact value of an integral. Repeat these seven steps with a $3\\times8$ $\\mat{B}$ and a plane-stress $\\mat{D}$ and you get the Q4 — same script, more algebra.',
        },
      },
    ],
    answer: {
      es: '$\\mat{B} = [-1/L \\ \\ 1/L]$ y $[k] = \\frac{EA}{L}\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix} = 250\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ MN/m. Es simétrica, singular ($\\det = 0$), semidefinida positiva, y sus filas suman cero.',
      en: '$\\mat{B} = [-1/L \\ \\ 1/L]$ and $[k] = \\frac{EA}{L}\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix} = 250\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ MN/m. It is symmetric, singular ($\\det = 0$), positive semi-definite, and its rows sum to zero.',
    },
    answerTex: '[k] = 2.5\\times10^{8}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}\\ \\mathrm{N/m}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-form-gauss-2pt',
    moduleId: 'formulation',
    lessonId: 'gauss-quadrature',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 18,
    title: {
      es: 'Cuadratura de Gauss: cuándo es exacta y cuándo falla',
      en: 'Gauss quadrature: when it is exact and when it fails',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Evalúa las tres integrales siguientes mediante cuadratura de Gauss y compara con el valor exacto. El objetivo no es practicar aritmética, sino ver la regla $2n-1$ funcionando y fallando.',
          en: 'Evaluate the three integrals below by Gauss quadrature and compare with the exact value. The point is not arithmetic practice but seeing the $2n-1$ rule work and fail.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: '$I_1 = \\int_{-1}^{1}\\left(2\\xi^3 - 3\\xi^2 + 4\\xi + 5\\right)\\dd\\xi$ con **2 puntos**.',
            en: '$I_1 = \\int_{-1}^{1}\\left(2\\xi^3 - 3\\xi^2 + 4\\xi + 5\\right)\\dd\\xi$ with **2 points**.',
          },
          {
            es: '$I_2 = \\int_{-1}^{1}\\xi^4\\,\\dd\\xi$ con **2 puntos** y con **3 puntos**.',
            en: '$I_2 = \\int_{-1}^{1}\\xi^4\\,\\dd\\xi$ with **2 points** and with **3 points**.',
          },
          {
            es: '$I_3 = \\int_{0}^{2}x^3\\,\\dd x$ con **2 puntos**, previo cambio de intervalo.',
            en: '$I_3 = \\int_{0}^{2}x^3\\,\\dd x$ with **2 points**, after mapping the interval.',
          },
        ],
      },
    ],
    given: [
      { sym: '\\xi_{1,2}', value: '\\mp 0.5773503', desc: { es: 'Puntos de Gauss, regla de 2 puntos', en: 'Gauss points, 2-point rule' } },
      { sym: 'w_{1,2}', value: '1,\\ 1', desc: { es: 'Pesos, regla de 2 puntos', en: 'Weights, 2-point rule' } },
      { sym: '\\xi_{1,2,3}', value: '-0.7745967,\\ 0,\\ 0.7745967', desc: { es: 'Puntos de Gauss, regla de 3 puntos', en: 'Gauss points, 3-point rule' } },
      { sym: 'w_{1,2,3}', value: '5/9,\\ 8/9,\\ 5/9', desc: { es: 'Pesos, regla de 3 puntos', en: 'Weights, 3-point rule' } },
    ],
    find: {
      es: 'El valor numérico de cada integral, el error cometido y la explicación de por qué unas salen exactas y otra no.',
      en: 'The numerical value of each integral, the error committed, and why some come out exact and one does not.',
    },
    steps: [
      {
        title: { es: 'Predecir antes de calcular', en: 'Predict before computing' },
        text: {
          es: 'Con $n = 2$, la regla es exacta hasta grado $2n-1 = 3$. $I_1$ es una cúbica: debe salir exacta. $I_2$ es de grado 4: debe fallar con 2 puntos y acertar con 3 ($2\\cdot3-1 = 5$). $I_3$ es cúbica: exacta. **Predecir el resultado antes de calcular es la mejor forma de comprobar que entiendes la regla.**',
          en: 'With $n = 2$ the rule is exact up to degree $2n-1 = 3$. $I_1$ is a cubic: it must come out exact. $I_2$ is degree 4: it must fail with 2 points and succeed with 3 ($2\\cdot3-1 = 5$). $I_3$ is cubic: exact. **Predicting the result before computing is the best way to check you understand the rule.**',
        },
      },
      {
        title: { es: 'I₁ — valor exacto', en: 'I₁ — exact value' },
        text: {
          es: 'Las potencias impares integran a cero sobre un intervalo simétrico, lo que simplifica mucho el cálculo.',
          en: 'Odd powers integrate to zero over a symmetric interval, which simplifies the calculation a lot.',
        },
        tex: 'I_1 = \\underbrace{0}_{2\\xi^3} - 3\\cdot\\tfrac{2}{3} + \\underbrace{0}_{4\\xi} + 5\\cdot 2 = -2 + 10 = 8',
      },
      {
        title: { es: 'I₁ — cuadratura de 2 puntos', en: 'I₁ — 2-point quadrature' },
        text: {
          es: 'Evaluamos el polinomio en $\\xi = \\pm 0.5773503$, donde $\\xi^2 = 1/3$ y $\\xi^3 = 0.1924501$, y sumamos con peso 1 cada uno.',
          en: 'Evaluate the polynomial at $\\xi = \\pm 0.5773503$, where $\\xi^2 = 1/3$ and $\\xi^3 = 0.1924501$, and sum with weight 1 each.',
        },
        tex: 'f(+) = 6.694301, \\quad f(-) = 1.305699 \\quad\\Longrightarrow\\quad I_1 \\approx 6.694301 + 1.305699 = 8.000000 \\ \\checkmark',
      },
      {
        title: { es: 'I₂ con 2 puntos — el fallo', en: 'I₂ with 2 points — the failure' },
        text: {
          es: 'Valor exacto: $\\int_{-1}^{1}\\xi^4\\dd\\xi = 2/5 = 0.4$. Con dos puntos, $\\xi^4 = (1/3)^2 = 1/9$ en ambos.',
          en: 'Exact value: $\\int_{-1}^{1}\\xi^4\\dd\\xi = 2/5 = 0.4$. With two points, $\\xi^4 = (1/3)^2 = 1/9$ at both.',
        },
        tex: 'I_2^{(2)} = 1\\cdot\\tfrac{1}{9} + 1\\cdot\\tfrac{1}{9} = \\tfrac{2}{9} = 0.2222 \\quad\\text{frente a}\\quad 0.4 \\;\\Longrightarrow\\; \\text{error } 44.4\\,\\%',
      },
      {
        title: { es: 'I₂ con 3 puntos — exacta otra vez', en: 'I₂ with 3 points — exact again' },
        text: {
          es: 'En $\\xi = \\pm\\sqrt{3/5}$ se tiene $\\xi^4 = (3/5)^2 = 0.36$; en $\\xi = 0$ el integrando se anula, así que el peso central no aporta nada.',
          en: 'At $\\xi = \\pm\\sqrt{3/5}$ we have $\\xi^4 = (3/5)^2 = 0.36$; at $\\xi = 0$ the integrand vanishes, so the central weight contributes nothing.',
        },
        tex: 'I_2^{(3)} = 2\\cdot\\tfrac{5}{9}\\cdot 0.36 + \\tfrac{8}{9}\\cdot 0 = 0.400000 \\ \\checkmark',
      },
      {
        title: { es: 'I₃ — cambiar de intervalo', en: 'I₃ — map the interval' },
        text: {
          es: 'Gauss sólo está tabulado en $[-1,1]$. Se mapea con $x = \\frac{a+b}{2} + \\frac{b-a}{2}\\xi = 1 + \\xi$, y el jacobiano del cambio es $(b-a)/2 = 1$. Es exactamente el mismo factor $\\det\\mat{J}$ que aparece en los elementos isoparamétricos.',
          en: 'Gauss is only tabulated on $[-1,1]$. Map with $x = \\frac{a+b}{2} + \\frac{b-a}{2}\\xi = 1 + \\xi$, and the Jacobian of the change is $(b-a)/2 = 1$. It is exactly the same $\\det\\mat{J}$ factor that appears in isoparametric elements.',
        },
        tex: '\\int_0^2 x^3\\,\\dd x = 1\\cdot\\int_{-1}^{1}(1+\\xi)^3\\,\\dd\\xi',
      },
      {
        title: { es: 'I₃ — evaluar', en: 'I₃ — evaluate' },
        text: {
          es: '$x_1 = 1 - 0.5773503 = 0.4226497$ y $x_2 = 1 + 0.5773503 = 1.5773503$. Elevando al cubo y sumando con peso 1:',
          en: '$x_1 = 1 - 0.5773503 = 0.4226497$ and $x_2 = 1 + 0.5773503 = 1.5773503$. Cube and sum with weight 1:',
        },
        tex: 'I_3 \\approx 0.075499 + 3.924501 = 4.000000 \\quad\\text{frente al exacto}\\quad \\tfrac{2^4}{4} = 4 \\ \\checkmark',
      },
      {
        title: { es: 'Qué significa esto para tu malla', en: 'What this means for your mesh' },
        text: {
          es: 'Para un Q4 **no distorsionado**, el integrando de $\\mat{B}\\T\\mat{D}\\mat{B}\\det\\mat{J}$ es de grado 2 en cada dirección, y $2\\times2$ puntos lo integran exactamente. Pero en cuanto el elemento se distorsiona, $\\mat{J}^{-1}$ introduce un **cociente** de polinomios que ya no es polinómico: ninguna regla de Gauss lo integra exacto. Esa es, en una frase, la razón matemática de que los elementos distorsionados pierdan precisión — y de que el *Jacobian ratio* sea una métrica de calidad de malla.',
          en: 'For an **undistorted** Q4, the integrand $\\mat{B}\\T\\mat{D}\\mat{B}\\det\\mat{J}$ is degree 2 in each direction, and $2\\times2$ points integrate it exactly. But as soon as the element distorts, $\\mat{J}^{-1}$ introduces a **ratio** of polynomials that is no longer polynomial: no Gauss rule integrates it exactly. That is, in one sentence, the mathematical reason distorted elements lose accuracy — and why the Jacobian ratio is a mesh quality metric.',
        },
      },
    ],
    answer: {
      es: '$I_1 = 8$ exacto con 2 puntos (cúbica, grado $\\le 3$). $I_2$: con 2 puntos da $2/9 = 0.2222$ frente a $0.4$ exacto, error del 44 %; con 3 puntos da $0.4$ exacto. $I_3 = 4$ exacto con 2 puntos tras mapear el intervalo. La regla $2n-1$ predice los tres resultados sin hacer una sola cuenta.',
      en: '$I_1 = 8$, exact with 2 points (cubic, degree $\\le 3$). $I_2$: 2 points give $2/9 = 0.2222$ against the exact $0.4$, a 44 % error; 3 points give exactly $0.4$. $I_3 = 4$, exact with 2 points after mapping the interval. The $2n-1$ rule predicts all three results without a single calculation.',
    },
    answerTex: 'I_1 = 8,\\quad I_2^{(2)} = 0.2222,\\quad I_2^{(3)} = 0.4,\\quad I_3 = 4',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-form-quadratic-shape',
    moduleId: 'formulation',
    lessonId: 'shape-functions',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 25,
    title: {
      es: 'Funciones de forma de la barra cuadrática de tres nodos',
      en: 'Shape functions of the three-node quadratic bar',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un elemento de barra de **tres nodos** ocupa $0 \\le x \\le 0.6$ m, con el nodo intermedio exactamente en el centro. Tras resolver un modelo, los desplazamientos nodales resultan ser $u_1 = 0$, $u_2 = 0.4$ mm y $u_3 = 1.0$ mm.',
          en: 'A **three-node** bar element occupies $0 \\le x \\le 0.6$ m, with the mid node exactly at the centre. After solving a model, the nodal displacements come out as $u_1 = 0$, $u_2 = 0.4$ mm and $u_3 = 1.0$ mm.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Construye $N_1$, $N_2$ y $N_3$ en coordenada natural $\\xi\\in[-1,1]$ usando interpolación de Lagrange, y verifica las propiedades de delta de Kronecker y partición de la unidad.',
            en: 'Build $N_1$, $N_2$ and $N_3$ in the natural coordinate $\\xi\\in[-1,1]$ using Lagrange interpolation, and verify the Kronecker delta and partition of unity properties.',
          },
          {
            es: 'Calcula el desplazamiento en $\\xi = 0.5$.',
            en: 'Compute the displacement at $\\xi = 0.5$.',
          },
          {
            es: 'Obtén la deformación $\\varepsilon$ en los tres nodos ($\\xi = -1, 0, +1$) y describe cómo varía dentro del elemento.',
            en: 'Obtain the strain $\\varepsilon$ at the three nodes ($\\xi = -1, 0, +1$) and describe how it varies within the element.',
          },
          {
            es: 'Compara con lo que daría un elemento lineal de dos nodos que compartiese los extremos.',
            en: 'Compare with what a two-node linear element sharing the same end nodes would give.',
          },
        ],
      },
    ],
    given: [
      { sym: 'L', value: '0.6\\,\\text{m}', desc: { es: 'Longitud del elemento', en: 'Element length' } },
      { sym: 'u_1', value: '0', desc: { es: 'Desplazamiento del nodo 1 (ξ = −1)', en: 'Displacement of node 1 (ξ = −1)' } },
      { sym: 'u_2', value: '0.4\\,\\text{mm}', desc: { es: 'Desplazamiento del nodo central (ξ = 0)', en: 'Displacement of the centre node (ξ = 0)' } },
      { sym: 'u_3', value: '1.0\\,\\text{mm}', desc: { es: 'Desplazamiento del nodo 3 (ξ = +1)', en: 'Displacement of node 3 (ξ = +1)' } },
    ],
    find: {
      es: 'Las tres funciones de forma, $u(\\xi=0.5)$, la deformación en los tres nodos y la comparación con el elemento lineal.',
      en: 'The three shape functions, $u(\\xi=0.5)$, the strain at the three nodes, and the comparison with the linear element.',
    },
    hints: [
      {
        es: 'La fórmula de Lagrange es $N_i(\\xi) = \\prod_{j\\neq i}\\dfrac{\\xi-\\xi_j}{\\xi_i-\\xi_j}$, con $\\xi_1 = -1$, $\\xi_2 = 0$, $\\xi_3 = +1$. Para $N_1$, el numerador es $(\\xi-0)(\\xi-1)$ y el denominador $(-1-0)(-1-1)$.',
        en: 'The Lagrange formula is $N_i(\\xi) = \\prod_{j\\neq i}\\dfrac{\\xi-\\xi_j}{\\xi_i-\\xi_j}$, with $\\xi_1 = -1$, $\\xi_2 = 0$, $\\xi_3 = +1$. For $N_1$ the numerator is $(\\xi-0)(\\xi-1)$ and the denominator $(-1-0)(-1-1)$.',
      },
      {
        es: 'Para la partición de la unidad, suma las tres funciones simbólicamente: los términos en $\\xi^2$ y en $\\xi$ deben cancelarse y debe quedar exactamente 1.',
        en: 'For the partition of unity, add the three functions symbolically: the $\\xi^2$ and $\\xi$ terms must cancel and exactly 1 must remain.',
      },
      {
        es: 'Con los nodos equiespaciados, el Jacobiano es constante: $J = \\dd x/\\dd\\xi = L/2 = 0.3$ m. La deformación es $\\varepsilon = J^{-1}\\sum (\\dd N_i/\\dd\\xi)\\,u_i$.',
        en: 'With equally spaced nodes the Jacobian is constant: $J = \\dd x/\\dd\\xi = L/2 = 0.3$ m. The strain is $\\varepsilon = J^{-1}\\sum (\\dd N_i/\\dd\\xi)\\,u_i$.',
      },
      {
        es: 'Las derivadas son $\\dd N_1/\\dd\\xi = \\xi - \\tfrac{1}{2}$, $\\dd N_2/\\dd\\xi = -2\\xi$ y $\\dd N_3/\\dd\\xi = \\xi + \\tfrac{1}{2}$. Comprueba que suman cero para cualquier $\\xi$ — es la partición de la unidad derivada, y garantiza deformación nula bajo traslación rígida.',
        en: 'The derivatives are $\\dd N_1/\\dd\\xi = \\xi - \\tfrac{1}{2}$, $\\dd N_2/\\dd\\xi = -2\\xi$ and $\\dd N_3/\\dd\\xi = \\xi + \\tfrac{1}{2}$. Check they sum to zero for any $\\xi$ — that is the differentiated partition of unity, and it guarantees zero strain under rigid translation.',
      },
    ],
    answer: {
      es: '**(1)** $N_1 = \\tfrac{1}{2}\\xi(\\xi-1)$, $N_2 = 1-\\xi^2$, $N_3 = \\tfrac{1}{2}\\xi(\\xi+1)$. En $\\xi=-1$ valen $(1,0,0)$; en $\\xi=0$, $(0,1,0)$; en $\\xi=+1$, $(0,0,1)$ ✓. Suma: $\\tfrac{1}{2}\\xi^2-\\tfrac{1}{2}\\xi + 1 - \\xi^2 + \\tfrac{1}{2}\\xi^2+\\tfrac{1}{2}\\xi = 1$ ✓. **(2)** En $\\xi=0.5$: $N_1 = -0.125$, $N_2 = 0.75$, $N_3 = 0.375$, luego $u = 0.75(0.4) + 0.375(1.0) = 0.675$ mm. Nota que $N_1$ es negativa: es normal en elementos cuadráticos. **(3)** Con $J = 0.3$ m: $\\varepsilon(-1) = 1.000\\times10^{-3}$, $\\varepsilon(0) = 1.667\\times10^{-3}$, $\\varepsilon(+1) = 2.333\\times10^{-3}$. La deformación varía **linealmente**, y su valor central es la media de los extremos. **(4)** Un elemento lineal con los mismos nodos extremos daría una deformación **constante** $\\varepsilon = (1.0-0)\\times10^{-3}/0.6 = 1.667\\times10^{-3}$: capta el valor medio pero pierde por completo el gradiente. Ésta es exactamente la razón por la que los elementos cuadráticos son el estándar para cálculo de esfuerzos.',
      en: '**(1)** $N_1 = \\tfrac{1}{2}\\xi(\\xi-1)$, $N_2 = 1-\\xi^2$, $N_3 = \\tfrac{1}{2}\\xi(\\xi+1)$. At $\\xi=-1$ they are $(1,0,0)$; at $\\xi=0$, $(0,1,0)$; at $\\xi=+1$, $(0,0,1)$ ✓. Sum: $\\tfrac{1}{2}\\xi^2-\\tfrac{1}{2}\\xi + 1 - \\xi^2 + \\tfrac{1}{2}\\xi^2+\\tfrac{1}{2}\\xi = 1$ ✓. **(2)** At $\\xi=0.5$: $N_1 = -0.125$, $N_2 = 0.75$, $N_3 = 0.375$, hence $u = 0.75(0.4) + 0.375(1.0) = 0.675$ mm. Note $N_1$ is negative: that is normal in quadratic elements. **(3)** With $J = 0.3$ m: $\\varepsilon(-1) = 1.000\\times10^{-3}$, $\\varepsilon(0) = 1.667\\times10^{-3}$, $\\varepsilon(+1) = 2.333\\times10^{-3}$. Strain varies **linearly**, and its central value is the average of the ends. **(4)** A linear element with the same end nodes would give a **constant** strain $\\varepsilon = (1.0-0)\\times10^{-3}/0.6 = 1.667\\times10^{-3}$: it captures the mean but loses the gradient entirely. This is exactly why quadratic elements are the standard for stress work.',
    },
    answerTex: 'u(0.5) = 0.675\\ \\mathrm{mm}, \\qquad \\varepsilon = \\left\\{1.000,\\ 1.667,\\ 2.333\\right\\}\\times10^{-3}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-form-jacobian-quad',
    moduleId: 'formulation',
    lessonId: 'isoparametric-elements',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 30,
    title: {
      es: 'Jacobiano de un cuadrilátero distorsionado',
      en: 'Jacobian of a distorted quadrilateral',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un elemento Q4 tiene sus cuatro nodos, numerados en sentido antihorario, en $(0,0)$, $(4,0)$, $(5,3)$ y $(0,3)$ metros. Analiza la calidad del mapeo isoparamétrico y después estudia qué ocurre si el mallador coloca mal el tercer nodo.',
          en: 'A Q4 element has its four nodes, numbered counter-clockwise, at $(0,0)$, $(4,0)$, $(5,3)$ and $(0,3)$ metres. Analyse the quality of the isoparametric mapping and then study what happens if the mesher misplaces the third node.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Calcula la matriz jacobiana $\\mat{J}$ y su determinante en el centro del elemento ($\\xi = \\eta = 0$).',
            en: 'Compute the Jacobian matrix $\\mat{J}$ and its determinant at the element centre ($\\xi = \\eta = 0$).',
          },
          {
            es: 'Verifica el resultado comprobando que $\\int\\int \\det\\mat{J}\\,\\dd\\xi\\,\\dd\\eta$ reproduce el área real del cuadrilátero.',
            en: 'Verify the result by checking that $\\int\\int \\det\\mat{J}\\,\\dd\\xi\\,\\dd\\eta$ reproduces the real area of the quadrilateral.',
          },
          {
            es: 'Calcula $\\det\\mat{J}$ en los cuatro nodos esquina y obtén el *Jacobian ratio* del elemento.',
            en: 'Compute $\\det\\mat{J}$ at the four corner nodes and obtain the element’s Jacobian ratio.',
          },
          {
            es: 'Repite el cálculo en el nodo 3 suponiendo que éste se desplaza a $(1.5,\\,1)$. Interpreta el signo del resultado.',
            en: 'Repeat the calculation at node 3 assuming it moves to $(1.5,\\,1)$. Interpret the sign of the result.',
          },
        ],
      },
    ],
    given: [
      { sym: '(x_1,y_1)', value: '(0,\\,0)\\,\\text{m}', desc: { es: 'Nodo 1, en (ξ, η) = (−1, −1)', en: 'Node 1, at (ξ, η) = (−1, −1)' } },
      { sym: '(x_2,y_2)', value: '(4,\\,0)\\,\\text{m}', desc: { es: 'Nodo 2, en (ξ, η) = (+1, −1)', en: 'Node 2, at (ξ, η) = (+1, −1)' } },
      { sym: '(x_3,y_3)', value: '(5,\\,3)\\,\\text{m}', desc: { es: 'Nodo 3, en (ξ, η) = (+1, +1)', en: 'Node 3, at (ξ, η) = (+1, +1)' } },
      { sym: '(x_4,y_4)', value: '(0,\\,3)\\,\\text{m}', desc: { es: 'Nodo 4, en (ξ, η) = (−1, +1)', en: 'Node 4, at (ξ, η) = (−1, +1)' } },
    ],
    find: {
      es: '$\\mat{J}$ y $\\det\\mat{J}$ en el centro y en las esquinas, el *Jacobian ratio*, y el signo del determinante con el nodo 3 desplazado.',
      en: '$\\mat{J}$ and $\\det\\mat{J}$ at the centre and corners, the Jacobian ratio, and the determinant sign with node 3 displaced.',
    },
    hints: [
      {
        es: 'Para el Q4, $\\dfrac{\\partial N_i}{\\partial\\xi} = \\tfrac{1}{4}\\xi_i(1+\\eta_i\\eta)$ y $\\dfrac{\\partial N_i}{\\partial\\eta} = \\tfrac{1}{4}\\eta_i(1+\\xi_i\\xi)$, con $(\\xi_i,\\eta_i)$ las coordenadas naturales del nodo $i$, siempre $\\pm1$.',
        en: 'For the Q4, $\\dfrac{\\partial N_i}{\\partial\\xi} = \\tfrac{1}{4}\\xi_i(1+\\eta_i\\eta)$ and $\\dfrac{\\partial N_i}{\\partial\\eta} = \\tfrac{1}{4}\\eta_i(1+\\xi_i\\xi)$, where $(\\xi_i,\\eta_i)$ are node $i$’s natural coordinates, always $\\pm1$.',
      },
      {
        es: 'En el centro ($\\xi=\\eta=0$) las derivadas se simplifican mucho: $\\partial N_i/\\partial\\xi = \\tfrac{1}{4}\\xi_i$ y $\\partial N_i/\\partial\\eta = \\tfrac{1}{4}\\eta_i$. Es decir, $\\tfrac{1}{4}[-1,+1,+1,-1]$ y $\\tfrac{1}{4}[-1,-1,+1,+1]$.',
        en: 'At the centre ($\\xi=\\eta=0$) the derivatives simplify a lot: $\\partial N_i/\\partial\\xi = \\tfrac{1}{4}\\xi_i$ and $\\partial N_i/\\partial\\eta = \\tfrac{1}{4}\\eta_i$. That is, $\\tfrac{1}{4}[-1,+1,+1,-1]$ and $\\tfrac{1}{4}[-1,-1,+1,+1]$.',
      },
      {
        es: 'El área real del cuadrilátero sale de la fórmula del zapatero (shoelace). Si tu $\\det\\mat{J}$ en el centro multiplicado por 4 — el área del elemento padre — coincide con ella, el cálculo es correcto.',
        en: 'The real area of the quadrilateral comes from the shoelace formula. If your centre $\\det\\mat{J}$ times 4 — the parent element’s area — matches it, the calculation is right.',
      },
      {
        es: 'Para el apartado 4, antes de calcular dibuja el cuadrilátero con el nodo 3 en $(1.5, 1)$. ¿Sigue siendo convexo? Un ángulo interior mayor de 180° anticipa el signo que vas a obtener.',
        en: 'For part 4, sketch the quadrilateral with node 3 at $(1.5, 1)$ before computing. Is it still convex? An interior angle above 180° predicts the sign you will get.',
      },
    ],
    answer: {
      es: '**(1)** En el centro: $\\partial x/\\partial\\xi = \\tfrac{1}{4}(-0+4+5-0) = 2.25$, $\\partial y/\\partial\\xi = \\tfrac{1}{4}(0+0+3-3) = 0$, $\\partial x/\\partial\\eta = \\tfrac{1}{4}(0-4+5+0) = 0.25$, $\\partial y/\\partial\\eta = \\tfrac{1}{4}(0-0+3+3) = 1.5$. Luego $\\det\\mat{J} = 2.25(1.5) - 0(0.25) = 3.375$ m². **(2)** Área por shoelace $= 13.5$ m²; y $3.375 \\times 4 = 13.5$ ✓ (vale la comprobación porque $\\det\\mat{J}$ es bilineal y su media coincide con el valor central). **(3)** Nodos 1 y 2: $\\det\\mat{J} = 3.0$; nodos 3 y 4: $\\det\\mat{J} = 3.75$. *Jacobian ratio* $= 3.75/3.0 = 1.25$, excelente — un elemento sin distorsión daría exactamente 1. **(4)** Con el nodo 3 en $(1.5,1)$: $\\partial x/\\partial\\xi = 0.75$, $\\partial y/\\partial\\xi = -1$, $\\partial x/\\partial\\eta = -1.25$, $\\partial y/\\partial\\eta = 0.5$, de donde $\\det\\mat{J} = 0.375 - 1.25 = -0.875$ m². **Negativo**: el cuadrilátero se ha vuelto cóncavo en ese vértice y el mapeo ha dejado de ser biunívoco. El elemento es matemáticamente inválido, $\\mat{J}^{-1}$ no tiene sentido físico allí y el solver se detendrá con el error *negative Jacobian*. No se arregla bajando la tolerancia de calidad: hay que remallar.',
      en: '**(1)** At the centre: $\\partial x/\\partial\\xi = \\tfrac{1}{4}(-0+4+5-0) = 2.25$, $\\partial y/\\partial\\xi = \\tfrac{1}{4}(0+0+3-3) = 0$, $\\partial x/\\partial\\eta = \\tfrac{1}{4}(0-4+5+0) = 0.25$, $\\partial y/\\partial\\eta = \\tfrac{1}{4}(0-0+3+3) = 1.5$. Hence $\\det\\mat{J} = 2.25(1.5) - 0(0.25) = 3.375$ m². **(2)** Shoelace area $= 13.5$ m²; and $3.375 \\times 4 = 13.5$ ✓ (the check works because $\\det\\mat{J}$ is bilinear and its mean equals the centre value). **(3)** Nodes 1 and 2: $\\det\\mat{J} = 3.0$; nodes 3 and 4: $\\det\\mat{J} = 3.75$. Jacobian ratio $= 3.75/3.0 = 1.25$, excellent — an undistorted element would give exactly 1. **(4)** With node 3 at $(1.5,1)$: $\\partial x/\\partial\\xi = 0.75$, $\\partial y/\\partial\\xi = -1$, $\\partial x/\\partial\\eta = -1.25$, $\\partial y/\\partial\\eta = 0.5$, giving $\\det\\mat{J} = 0.375 - 1.25 = -0.875$ m². **Negative**: the quadrilateral has become concave at that vertex and the mapping is no longer one-to-one. The element is mathematically invalid, $\\mat{J}^{-1}$ has no physical meaning there, and the solver will stop with a *negative Jacobian* error. Lowering the quality tolerance does not fix it: you must remesh.',
    },
    answerTex: '\\det\\mat{J}\\big|_{\\text{centro}} = 3.375\\ \\mathrm{m^2}, \\qquad \\det\\mat{J}\\big|_{\\text{nodo 3 movido}} = -0.875\\ \\mathrm{m^2}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-form-assembly-penalty',
    moduleId: 'formulation',
    lessonId: 'global-assembly',
    kind: 'proposed',
    difficulty: 'intermediate',
    minutes: 28,
    title: {
      es: 'Ensamblaje y dos formas de empotrar',
      en: 'Assembly and two ways to clamp',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Una barra de acero de sección constante se modela con **dos elementos** de igual longitud y tres nodos. El nodo 1 está empotrado y sobre el nodo 3 actúa una fuerza axial de tracción $P$.',
          en: 'A constant-section steel bar is modelled with **two elements** of equal length and three nodes. Node 1 is clamped and an axial tensile force $P$ acts on node 3.',
        },
      },
      {
        kind: 'code',
        lang: 'modelo',
        code:
          '   //|                                                   \n' +
          '   //|=====(1)=====o=====(2)=====o  --->  P             \n' +
          '   //|      L/2    2      L/2    3                      \n' +
          '    1 (empotrado)                                       ',
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          {
            es: 'Ensambla la matriz de rigidez global $3\\times3$ a partir de las dos matrices elementales.',
            en: 'Assemble the $3\\times3$ global stiffness matrix from the two element matrices.',
          },
          {
            es: 'Comprueba que es singular y explica por qué, antes de aplicar ninguna condición.',
            en: 'Check it is singular and explain why, before applying any condition.',
          },
          {
            es: 'Impón $u_1 = 0$ por **eliminación**, resuelve y recupera la reacción.',
            en: 'Impose $u_1 = 0$ by **elimination**, solve, and recover the reaction.',
          },
          {
            es: 'Impón $u_1 = 0$ por **penalización** con $\\alpha = 10^{4}\\,k$ y cuantifica el error cometido en $u_1$ y en $u_2$.',
            en: 'Impose $u_1 = 0$ by **penalty** with $\\alpha = 10^{4}\\,k$ and quantify the error made in $u_1$ and $u_2$.',
          },
        ],
      },
    ],
    given: [
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: 'A', value: '100\\,\\text{mm}^2', desc: { es: 'Área de la sección', en: 'Cross-sectional area' } },
      { sym: 'L_e', value: '0.5\\,\\text{m}', desc: { es: 'Longitud de cada elemento', en: 'Length of each element' } },
      { sym: 'P', value: '20\\,\\text{kN}', desc: { es: 'Fuerza axial en el nodo 3', en: 'Axial force at node 3' } },
      { sym: '\\alpha', value: '10^{4}\\,k', desc: { es: 'Parámetro de penalización', en: 'Penalty parameter' } },
    ],
    find: {
      es: 'La matriz global, los desplazamientos $u_2$ y $u_3$, la reacción $R_1$, y la comparación entre eliminación y penalización.',
      en: 'The global matrix, the displacements $u_2$ and $u_3$, the reaction $R_1$, and the comparison between elimination and penalty.',
    },
    hints: [
      {
        es: 'Cada elemento aporta $\\frac{EA}{L_e}\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ en las filas y columnas de **sus** nodos. El nodo 2 pertenece a los dos elementos, así que su término diagonal recibe las dos contribuciones.',
        en: 'Each element contributes $\\frac{EA}{L_e}\\begin{bmatrix}1&-1\\\\-1&1\\end{bmatrix}$ in the rows and columns of **its** nodes. Node 2 belongs to both elements, so its diagonal term receives both contributions.',
      },
      {
        es: 'Para ver la singularidad no hace falta calcular el determinante: fíjate en que todas las filas suman cero. Eso significa que el vector $\\{1,1,1\\}$ — una traslación rígida — está en el núcleo de la matriz.',
        en: 'To see the singularity you need not compute a determinant: notice every row sums to zero. That means the vector $\\{1,1,1\\}$ — a rigid translation — lies in the matrix null space.',
      },
      {
        es: 'En la eliminación, tacha la fila y la columna 1 y resuelve el sistema $2\\times2$ restante. La fila tachada se usa **después** para obtener $R_1 = k(u_1 - u_2)$.',
        en: 'For elimination, delete row and column 1 and solve the remaining $2\\times2$ system. The deleted row is used **afterwards** to get $R_1 = k(u_1 - u_2)$.',
      },
      {
        es: 'En la penalización no se tacha nada: suma $\\alpha$ a $K_{11}$ y resuelve el sistema $3\\times3$ completo. Observa que ahora $u_1 \\ne 0$ exactamente, sino del orden de $P/\\alpha$.',
        en: 'In the penalty approach nothing is deleted: add $\\alpha$ to $K_{11}$ and solve the full $3\\times3$ system. Note that $u_1$ is now not exactly zero but of order $P/\\alpha$.',
      },
    ],
    answer: {
      es: 'Con $k = EA/L_e = 200\\times10^{9}\\cdot10^{-4}/0.5 = 4\\times10^{7}$ N/m = 40 MN/m. **(1)** $[K] = k\\begin{bmatrix}1&-1&0\\\\-1&2&-1\\\\0&-1&1\\end{bmatrix}$; el $2k$ central es la suma de las aportaciones de ambos elementos. **(2)** Las tres filas suman cero, luego $[K]\\{1,1,1\\}\\T = \\{0,0,0\\}\\T$: una traslación rígida no produce fuerzas, el determinante es nulo y la matriz no tiene inversa. Es el problema de Neumann puro. **(3)** Eliminando fila y columna 1: $k\\begin{bmatrix}2&-1\\\\-1&1\\end{bmatrix}\\{u_2,u_3\\}\\T = \\{0,\\ 20\\,000\\}\\T$, de donde $u_2 = 0.50$ mm y $u_3 = 1.00$ mm. Reacción: $R_1 = k(0 - u_2) = -20$ kN, que equilibra exactamente a $P$ ✓. Comprobación analítica: $u_3 = PL/(AE) = 20\\,000(1.0)/(10^{-4}\\cdot200\\times10^{9}) = 1.00$ mm ✓. **(4)** Con $\\alpha = 4\\times10^{11}$ N/m: $u_1 = 2.5\\times10^{-8}$ m = 25 nm, es decir un 0.0025 % de $u_3$ en lugar de cero exacto; $u_2 = 0.500025$ mm, con un error relativo de $5\\times10^{-5}$. La restricción se cumple **aproximadamente**, con un error del orden de $k/\\alpha = 10^{-4}$. Subir $\\alpha$ reduce ese error pero dispara el número de condición de $[K]$: con $\\alpha = 10^{16}k$ la factorización en doble precisión pierde todos los dígitos significativos de la fila 1 y las reacciones se vuelven ruido.',
      en: 'With $k = EA/L_e = 200\\times10^{9}\\cdot10^{-4}/0.5 = 4\\times10^{7}$ N/m = 40 MN/m. **(1)** $[K] = k\\begin{bmatrix}1&-1&0\\\\-1&2&-1\\\\0&-1&1\\end{bmatrix}$; the central $2k$ is the sum of both elements’ contributions. **(2)** All three rows sum to zero, so $[K]\\{1,1,1\\}\\T = \\{0,0,0\\}\\T$: a rigid translation produces no forces, the determinant vanishes and the matrix has no inverse. It is the pure Neumann problem. **(3)** Deleting row and column 1: $k\\begin{bmatrix}2&-1\\\\-1&1\\end{bmatrix}\\{u_2,u_3\\}\\T = \\{0,\\ 20\\,000\\}\\T$, giving $u_2 = 0.50$ mm and $u_3 = 1.00$ mm. Reaction: $R_1 = k(0 - u_2) = -20$ kN, exactly balancing $P$ ✓. Analytical check: $u_3 = PL/(AE) = 20\\,000(1.0)/(10^{-4}\\cdot200\\times10^{9}) = 1.00$ mm ✓. **(4)** With $\\alpha = 4\\times10^{11}$ N/m: $u_1 = 2.5\\times10^{-8}$ m = 25 nm, i.e. 0.0025 % of $u_3$ instead of exactly zero; $u_2 = 0.500025$ mm, a relative error of $5\\times10^{-5}$. The constraint is satisfied **approximately**, with error of order $k/\\alpha = 10^{-4}$. Raising $\\alpha$ shrinks that error but inflates the condition number of $[K]$: with $\\alpha = 10^{16}k$ a double-precision factorisation loses every significant digit of row 1 and the reactions become noise.',
    },
    answerTex: 'u_2 = 0.50\\ \\mathrm{mm}, \\quad u_3 = 1.00\\ \\mathrm{mm}, \\quad R_1 = -20\\ \\mathrm{kN}',
  },
]
