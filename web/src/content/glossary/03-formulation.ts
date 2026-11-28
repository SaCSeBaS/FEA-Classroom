import type { GlossaryEntry } from '../types'

/**
 * Vocabulary of the mathematical formulation. These are the words that appear
 * in solver manuals and error messages — knowing them in both languages is the
 * difference between reading a log and guessing at it.
 */
export const formulationGlossary: GlossaryEntry[] = [
  {
    id: 'strong-form',
    moduleId: 'formulation',
    term: { es: 'Forma fuerte', en: 'Strong form' },
    definition: {
      es: 'La ecuación diferencial de gobierno más sus condiciones de frontera, exigida **en cada punto** del dominio. Requiere que la solución sea derivable tantas veces como el orden de la ecuación, lo que descarta la interpolación a trozos.',
      en: 'The governing differential equation plus its boundary conditions, required to hold **at every point** of the domain. It demands the solution be differentiable as many times as the equation’s order, which rules out piecewise interpolation.',
    },
    see: ['weak-form', 'essential-bc', 'natural-bc'],
  },
  {
    id: 'weak-form',
    moduleId: 'formulation',
    term: { es: 'Forma débil', en: 'Weak form' },
    definition: {
      es: 'Enunciado integral equivalente a la forma fuerte, obtenido multiplicando el residuo por una función de peso e integrando por partes. Sólo exige continuidad $C^0$ — la función continua entre elementos, su derivada puede saltar — y absorbe las condiciones naturales. Es el principio de los trabajos virtuales.',
      en: 'An integral statement equivalent to the strong form, obtained by multiplying the residual by a weight function and integrating by parts. It only requires $C^0$ continuity — the function continuous across elements, its derivative free to jump — and absorbs the natural conditions. It is the principle of virtual work.',
    },
    see: ['strong-form', 'weight-function', 'shape-function'],
  },
  {
    id: 'weighted-residuals',
    moduleId: 'formulation',
    term: { es: 'Residuos ponderados', en: 'Weighted residuals' },
    definition: {
      es: 'Familia de métodos que, en lugar de anular el residuo punto a punto, lo obliga a ser **ortogonal** a un conjunto finito de funciones de peso. Colocación, subdominios, mínimos cuadrados y Galerkin son sus miembros clásicos.',
      en: 'A family of methods that, instead of killing the residual pointwise, forces it to be **orthogonal** to a finite set of weight functions. Collocation, subdomain, least squares and Galerkin are its classical members.',
    },
    see: ['galerkin-method', 'weight-function', 'weak-form'],
  },
  {
    id: 'galerkin-method',
    moduleId: 'formulation',
    term: { es: 'Método de Galerkin', en: 'Galerkin method' },
    definition: {
      es: 'Residuos ponderados con las funciones de peso **iguales a las de forma**. Produce una matriz simétrica y, para operadores autoadjuntos, la mejor aproximación posible en norma de energía. Es la elección que hace el MEF.',
      en: 'Weighted residuals with the weight functions **equal to the shape functions**. It produces a symmetric matrix and, for self-adjoint operators, the best possible approximation in the energy norm. It is the choice FEM makes.',
    },
    see: ['weighted-residuals', 'rayleigh-ritz', 'weak-form'],
  },
  {
    id: 'weight-function',
    moduleId: 'formulation',
    term: { es: 'Función de peso (o de prueba)', en: 'Weight (test) function' },
    definition: {
      es: 'Función arbitraria $w$ por la que se multiplica el residuo en la forma débil. Debe anularse donde el desplazamiento está impuesto. Físicamente es un **desplazamiento virtual**: un movimiento imaginario compatible con los apoyos.',
      en: 'An arbitrary function $w$ multiplying the residual in the weak form. It must vanish wherever displacement is prescribed. Physically it is a **virtual displacement**: an imaginary motion compatible with the supports.',
    },
    see: ['weak-form', 'galerkin-method'],
  },
  {
    id: 'essential-bc',
    moduleId: 'formulation',
    term: { es: 'Condición esencial (Dirichlet)', en: 'Essential (Dirichlet) condition' },
    definition: {
      es: 'Condición que impone el **valor** de la incógnita en la frontera: un apoyo, un desplazamiento prescrito, una temperatura fijada. Hay que imponerla explícitamente, sobre la solución y sobre las funciones de peso.',
      en: 'A condition prescribing the **value** of the unknown on the boundary: a support, a prescribed displacement, a fixed temperature. It must be imposed explicitly, on the solution and on the weight functions.',
    },
    see: ['natural-bc', 'penalty-constraint', 'assembly'],
  },
  {
    id: 'natural-bc',
    moduleId: 'formulation',
    term: { es: 'Condición natural (Neumann)', en: 'Natural (Neumann) condition' },
    definition: {
      es: 'Condición que impone la **derivada** de la incógnita: una presión, una tracción, un flujo de calor. Aparece sola en el término de frontera de la forma débil, por eso una cara sin carga queda automáticamente libre de tracciones.',
      en: 'A condition prescribing the **derivative** of the unknown: a pressure, a traction, a heat flux. It appears by itself in the weak form’s boundary term, which is why an unloaded face is automatically traction-free.',
    },
    see: ['essential-bc', 'weak-form'],
  },
  {
    id: 'potential-energy',
    moduleId: 'formulation',
    term: { es: 'Energía potencial total', en: 'Total potential energy' },
    definition: {
      es: 'Funcional $\\Pi = U - W$: energía de deformación almacenada menos trabajo de las cargas. De todos los campos admisibles, el real la hace estacionaria. Hacer $\\delta\\Pi = 0$ devuelve exactamente la forma débil.',
      en: 'The functional $\\Pi = U - W$: stored strain energy minus the work of the loads. Of all admissible fields, the real one makes it stationary. Setting $\\delta\\Pi = 0$ recovers exactly the weak form.',
    },
    see: ['rayleigh-ritz', 'weak-form', 'element-stiffness'],
  },
  {
    id: 'rayleigh-ritz',
    moduleId: 'formulation',
    term: { es: 'Método de Rayleigh–Ritz', en: 'Rayleigh–Ritz method' },
    definition: {
      es: 'Minimizar la energía potencial dentro de una familia finita de funciones, anulando $\\partial\\Pi/\\partial a_i$. Coincide con Galerkin en problemas autoadjuntos. Como minimiza sobre un subespacio, el modelo resulta **más rígido** que la realidad.',
      en: 'Minimising potential energy within a finite family of functions, by setting $\\partial\\Pi/\\partial a_i = 0$. It coincides with Galerkin for self-adjoint problems. Because it minimises over a subspace, the model comes out **stiffer** than reality.',
    },
    see: ['potential-energy', 'galerkin-method'],
  },
  {
    id: 'partition-of-unity',
    moduleId: 'formulation',
    term: { es: 'Partición de la unidad', en: 'Partition of unity' },
    definition: {
      es: 'Propiedad $\\sum_i N_i = 1$ en todo punto del elemento. Garantiza que un movimiento de cuerpo rígido no genere deformaciones. Si falla, el elemento se auto-tensiona al trasladarse y los esfuerzos son pura ficción.',
      en: 'The property $\\sum_i N_i = 1$ at every point of the element. It guarantees a rigid-body motion generates no strain. If it fails, the element stresses itself merely by translating and the stresses are pure fiction.',
    },
    see: ['shape-function', 'kronecker-delta-property'],
  },
  {
    id: 'kronecker-delta-property',
    moduleId: 'formulation',
    term: { es: 'Propiedad delta de Kronecker', en: 'Kronecker delta property' },
    definition: {
      es: '$N_i(x_j) = \\delta_{ij}$: cada función de forma vale 1 en su nodo y 0 en los demás. Gracias a ella los coeficientes de la interpolación **son** los desplazamientos nodales, con significado físico directo.',
      en: '$N_i(x_j) = \\delta_{ij}$: each shape function is 1 at its own node and 0 at the others. Thanks to it the interpolation coefficients **are** the nodal displacements, with direct physical meaning.',
    },
    see: ['shape-function', 'partition-of-unity'],
  },
  {
    id: 'b-matrix',
    moduleId: 'formulation',
    term: { es: 'Matriz B (deformación–desplazamiento)', en: 'B matrix (strain–displacement)' },
    definition: {
      es: 'Matriz de derivadas de las funciones de forma que relaciona los desplazamientos nodales con las deformaciones en un punto: $\\vec{\\varepsilon} = \\mat{B}\\{u\\}$. Cada fila es una componente de deformación; cada columna, un grado de libertad.',
      en: 'The matrix of shape function derivatives relating nodal displacements to the strains at a point: $\\vec{\\varepsilon} = \\mat{B}\\{u\\}$. Each row is a strain component; each column, a degree of freedom.',
    },
    see: ['element-stiffness', 'shape-function', 'jacobian-matrix'],
  },
  {
    id: 'element-stiffness',
    moduleId: 'formulation',
    term: { es: 'Matriz de rigidez del elemento', en: 'Element stiffness matrix' },
    definition: {
      es: '$[k] = \\int \\mat{B}\\T\\mat{D}\\,\\mat{B}\\,\\dd\\Omega$. La misma fórmula para todos los elementos de todos los códigos: sólo cambian $\\mat{B}$ y $\\mat{D}$. Es simétrica, semidefinida positiva y singular mientras el elemento esté suelto.',
      en: '$[k] = \\int \\mat{B}\\T\\mat{D}\\,\\mat{B}\\,\\dd\\Omega$. The same formula for every element in every code: only $\\mat{B}$ and $\\mat{D}$ change. It is symmetric, positive semi-definite and singular while the element floats free.',
    },
    see: ['b-matrix', 'assembly', 'gauss-quadrature'],
  },
  {
    id: 'assembly',
    moduleId: 'formulation',
    term: { es: 'Ensamblaje', en: 'Assembly' },
    definition: {
      es: 'Superponer la contribución de cada elemento en las filas y columnas de sus propios grados de libertad para formar $[K]$ global. Como un nodo sólo interactúa con los de sus elementos, la matriz resultante es **dispersa**.',
      en: 'Superposing each element’s contribution into the rows and columns of its own degrees of freedom to form the global $[K]$. Since a node only interacts with those in its elements, the resulting matrix is **sparse**.',
    },
    see: ['element-stiffness', 'essential-bc', 'penalty-constraint'],
  },
  {
    id: 'penalty-constraint',
    moduleId: 'formulation',
    term: { es: 'Penalización de restricciones', en: 'Penalty constraint imposition' },
    definition: {
      es: 'Imponer una restricción añadiendo un resorte rigidísimo $\\alpha$ en la diagonal, en lugar de eliminar la ecuación. Conserva el tamaño del sistema pero la cumple sólo de forma aproximada y empeora el condicionamiento. Es la base de muchos algoritmos de contacto.',
      en: 'Imposing a constraint by adding a very stiff spring $\\alpha$ on the diagonal rather than eliminating the equation. It preserves the system size but satisfies the constraint only approximately and worsens conditioning. It underpins many contact algorithms.',
    },
    see: ['essential-bc', 'assembly'],
  },
  {
    id: 'gauss-quadrature',
    moduleId: 'formulation',
    term: { es: 'Cuadratura de Gauss', en: 'Gauss quadrature' },
    definition: {
      es: 'Integración numérica que evalúa la función en $n$ puntos óptimamente situados y suma con pesos. Es exacta para polinomios de grado $\\le 2n-1$. Los puntos de Gauss son también los puntos donde los esfuerzos del MEF son más precisos.',
      en: 'Numerical integration evaluating the function at $n$ optimally placed points and summing with weights. It is exact for polynomials of degree $\\le 2n-1$. The Gauss points are also where FEM stresses are most accurate.',
    },
    see: ['element-stiffness', 'isoparametric'],
  },
  {
    id: 'isoparametric',
    moduleId: 'formulation',
    term: { es: 'Elemento isoparamétrico', en: 'Isoparametric element' },
    definition: {
      es: 'Elemento que interpola la **geometría** con las mismas funciones de forma que el campo incógnita. Permite lados curvos y elementos distorsionados, y es lo que hace posible mallar geometría real.',
      en: 'An element interpolating the **geometry** with the same shape functions as the unknown field. It allows curved sides and distorted elements, and is what makes meshing real geometry possible.',
    },
    see: ['jacobian-matrix', 'shape-function', 'gauss-quadrature'],
  },
  {
    id: 'jacobian-matrix',
    moduleId: 'formulation',
    term: { es: 'Matriz jacobiana', en: 'Jacobian matrix' },
    definition: {
      es: 'Matriz $\\mat{J}$ de derivadas que relaciona las coordenadas naturales del elemento padre con las reales. Su inversa transforma las derivadas de las funciones de forma; su determinante escala el diferencial de volumen. **Un $\\det\\mat{J}$ negativo significa elemento invertido** y detiene el análisis.',
      en: 'The derivative matrix $\\mat{J}$ relating the parent element’s natural coordinates to the real ones. Its inverse transforms the shape function derivatives; its determinant scales the volume differential. **A negative $\\det\\mat{J}$ means an inverted element** and stops the analysis.',
    },
    see: ['isoparametric', 'b-matrix'],
  },
]
