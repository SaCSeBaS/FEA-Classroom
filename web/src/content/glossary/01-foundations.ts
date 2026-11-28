import type { GlossaryEntry } from '../types'

/**
 * Bilingual technical vocabulary. Worth its own section because students almost
 * always run Spanish-language courses on English-language software — the term
 * in the lesson and the term in the menu need to connect.
 */
export const foundationsGlossary: GlossaryEntry[] = [
  {
    id: 'simulation',
    moduleId: 'foundations',
    term: { es: 'Simulación', en: 'Simulation' },
    definition: {
      es: 'Resolver numéricamente las ecuaciones que gobiernan un fenómeno físico sobre una geometría concreta, para predecir su comportamiento sin construirla.',
      en: 'Numerically solving the equations governing a physical phenomenon on a specific geometry, to predict its behaviour without building it.',
    },
    see: ['numerical-method', 'cae'],
  },
  {
    id: 'analytical-solution',
    moduleId: 'foundations',
    term: { es: 'Solución analítica', en: 'Analytical solution' },
    definition: {
      es: 'Fórmula cerrada que resuelve exactamente un problema, válida para cualquier valor de sus parámetros. Solo existe para geometrías idealizadas, y se usa para verificar simulaciones.',
      en: 'A closed-form formula that solves a problem exactly, valid for any value of its parameters. It exists only for idealised geometry, and is used to verify simulations.',
    },
    see: ['numerical-method', 'verification'],
  },
  {
    id: 'numerical-method',
    moduleId: 'foundations',
    term: { es: 'Método numérico', en: 'Numerical method' },
    definition: {
      es: 'Procedimiento que reemplaza un problema continuo, de infinitas incógnitas, por uno discreto con un número finito de ellas, resoluble por computadora.',
      en: 'A procedure that replaces a continuous problem with infinitely many unknowns by a discrete one with finitely many, solvable by computer.',
    },
    see: ['finite-element', 'analytical-solution'],
  },
  {
    id: 'boundary-value-problem',
    moduleId: 'foundations',
    term: { es: 'Problema de valores en la frontera', en: 'Boundary value problem' },
    definition: {
      es: 'Una ecuación diferencial válida en el interior de un dominio, más las condiciones que la solución debe cumplir en su frontera. Es la forma matemática de todo análisis estructural.',
      en: 'A differential equation holding inside a domain, plus the conditions its solution must satisfy on the boundary. It is the mathematical form of every structural analysis.',
    },
    see: ['boundary-condition'],
  },
  {
    id: 'finite-element',
    moduleId: 'foundations',
    term: { es: 'Elemento finito', en: 'Finite element' },
    definition: {
      es: 'Cada una de las porciones simples en que se divide el dominio. Dentro del elemento la solución se interpola a partir de los valores de sus nodos mediante funciones de forma.',
      en: 'One of the simple pieces the domain is divided into. Inside the element, the solution is interpolated from its nodal values using shape functions.',
    },
    see: ['node', 'mesh', 'shape-function'],
  },
  {
    id: 'node',
    moduleId: 'foundations',
    term: { es: 'Nodo', en: 'Node' },
    definition: {
      es: 'Punto donde se conectan los elementos y donde el solver calcula las incógnitas. Los grados de libertad viven en los nodos.',
      en: 'A point where elements connect and where the solver computes the unknowns. Degrees of freedom live at the nodes.',
    },
    see: ['degree-of-freedom', 'finite-element'],
  },
  {
    id: 'mesh',
    moduleId: 'foundations',
    term: { es: 'Malla', en: 'Mesh' },
    definition: {
      es: 'El conjunto de elementos y nodos que representa la geometría. Su tamaño y calidad determinan directamente la precisión del resultado.',
      en: 'The set of elements and nodes representing the geometry. Its size and quality directly determine the accuracy of the result.',
    },
    see: ['finite-element', 'node'],
  },
  {
    id: 'degree-of-freedom',
    moduleId: 'foundations',
    term: { es: 'Grado de libertad (GDL)', en: 'Degree of freedom (DOF)' },
    definition: {
      es: 'Componente independiente del movimiento de un nodo — una traslación o una rotación. Son las incógnitas del sistema $[K]\\{u\\}=\\{F\\}$.',
      en: 'An independent component of a node’s motion — one translation or one rotation. These are the unknowns of the system $[K]\\{u\\}=\\{F\\}$.',
    },
    see: ['node', 'rigid-body-motion'],
  },
  {
    id: 'stiffness-matrix',
    moduleId: 'foundations',
    term: { es: 'Matriz de rigidez', en: 'Stiffness matrix' },
    definition: {
      es: 'Matriz $[K]$ que relaciona fuerzas con desplazamientos nodales. Es simétrica, dispersa y singular mientras no se apliquen restricciones.',
      en: 'The matrix $[K]$ relating forces to nodal displacements. It is symmetric, sparse, and singular until restraints are applied.',
    },
    see: ['degree-of-freedom', 'shape-function'],
  },
  {
    id: 'shape-function',
    moduleId: 'foundations',
    term: { es: 'Función de forma', en: 'Shape function' },
    definition: {
      es: 'Función $N_i$ que interpola la solución dentro de un elemento a partir de sus valores nodales. Vale 1 en su propio nodo y 0 en los demás.',
      en: 'A function $N_i$ interpolating the solution inside an element from its nodal values. It equals 1 at its own node and 0 at all others.',
    },
    see: ['finite-element', 'stiffness-matrix'],
  },
  {
    id: 'pre-processing',
    moduleId: 'foundations',
    term: { es: 'Pre-proceso', en: 'Pre-processing' },
    definition: {
      es: 'Etapa de preparación del modelo: geometría, material, tipo de elemento, malla, cargas y restricciones. Consume la mayor parte del tiempo y concentra la mayoría de los errores.',
      en: 'The model preparation stage: geometry, material, element type, mesh, loads and restraints. It takes most of the time and holds most of the errors.',
    },
    see: ['solver', 'post-processing'],
  },
  {
    id: 'solver',
    moduleId: 'foundations',
    term: { es: 'Solver', en: 'Solver' },
    definition: {
      es: 'El motor numérico que ensambla la matriz de rigidez, aplica las restricciones y resuelve el sistema de ecuaciones.',
      en: 'The numerical engine that assembles the stiffness matrix, applies the restraints, and solves the system of equations.',
    },
    see: ['stiffness-matrix', 'pre-processing'],
  },
  {
    id: 'post-processing',
    moduleId: 'foundations',
    term: { es: 'Post-proceso', en: 'Post-processing' },
    definition: {
      es: 'Interpretación de los resultados: deformadas, contornos de esfuerzo, reacciones. Es donde se decide si el análisis es creíble.',
      en: 'Interpreting the results: deformed shapes, stress contours, reactions. This is where you decide whether the analysis is credible.',
    },
    see: ['verification', 'solver'],
  },
  {
    id: 'boundary-condition',
    moduleId: 'foundations',
    term: { es: 'Condición de frontera', en: 'Boundary condition' },
    definition: {
      es: 'Restricción impuesta en la frontera del dominio. Las **esenciales** fijan desplazamientos (apoyos); las **naturales** fijan tracciones (cargas).',
      en: 'A constraint imposed on the domain boundary. **Essential** conditions prescribe displacements (supports); **natural** conditions prescribe tractions (loads).',
    },
    see: ['boundary-value-problem', 'constraint'],
  },
  {
    id: 'constraint',
    moduleId: 'foundations',
    term: { es: 'Restricción', en: 'Restraint / Constraint' },
    definition: {
      es: 'Grado de libertad cuyo valor se impone en lugar de calcularse. Debe eliminar todos los movimientos de cuerpo rígido, sin añadir rigidez artificial.',
      en: 'A degree of freedom whose value is prescribed rather than computed. It must remove every rigid-body motion without adding artificial stiffness.',
    },
    see: ['rigid-body-motion', 'boundary-condition'],
  },
  {
    id: 'rigid-body-motion',
    moduleId: 'foundations',
    term: { es: 'Movimiento de cuerpo rígido', en: 'Rigid body motion' },
    definition: {
      es: 'Desplazamiento del cuerpo completo sin deformarlo: 3 traslaciones y 3 rotaciones en 3D. Si alguno queda libre, la matriz de rigidez es singular y el análisis falla.',
      en: 'Motion of the whole body without deforming it: 3 translations and 3 rotations in 3-D. If any is left free, the stiffness matrix is singular and the analysis fails.',
    },
    see: ['constraint', 'degree-of-freedom'],
  },
  {
    id: 'cae',
    moduleId: 'foundations',
    term: { es: 'CAE (Ingeniería Asistida por Computadora)', en: 'CAE (Computer-Aided Engineering)' },
    definition: {
      es: 'Conjunto de herramientas de simulación usadas para evaluar y optimizar un diseño antes de fabricarlo. El MEF es una de ellas.',
      en: 'The set of simulation tools used to evaluate and optimise a design before manufacturing it. FEM is one of them.',
    },
    see: ['simulation', 'design-cycle'],
  },
  {
    id: 'design-cycle',
    moduleId: 'foundations',
    term: { es: 'Ciclo de diseño', en: 'Design cycle' },
    definition: {
      es: 'Iteración concepto → CAD → simulación → prototipo → ensayo. Cuanto antes se detecta un problema, más barato resulta corregirlo.',
      en: 'The concept → CAD → simulation → prototype → test iteration. The earlier a problem is found, the cheaper it is to fix.',
    },
    see: ['cae'],
  },
  {
    id: 'verification',
    moduleId: 'foundations',
    term: { es: 'Verificación', en: 'Verification' },
    definition: {
      es: '¿Estoy resolviendo **bien** las ecuaciones? Comprobación matemática: convergencia de malla, calidad de elementos, equilibrio de reacciones. No requiere ensayo físico.',
      en: 'Am I solving the equations **right**? A mathematical check: mesh convergence, element quality, reaction equilibrium. It needs no physical test.',
    },
    see: ['validation', 'post-processing'],
  },
  {
    id: 'validation',
    moduleId: 'foundations',
    term: { es: 'Validación', en: 'Validation' },
    definition: {
      es: '¿Estoy resolviendo las ecuaciones **correctas**? Comprobación física: ¿representa el modelo la realidad? Solo se responde comparando contra un ensayo.',
      en: 'Am I solving the **right** equations? A physical check: does the model represent reality? Only answerable by comparing against a test.',
    },
    see: ['verification'],
  },
]
