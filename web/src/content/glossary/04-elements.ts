import type { GlossaryEntry } from '../types'

export const elementsGlossary: GlossaryEntry[] = [
  {
    id: 'truss-element',
    moduleId: 'elements',
    term: { es: 'Elemento barra', en: 'Truss element' },
    definition: {
      es: 'Elemento 1D de dos nodos que solo transmite fuerza axial. Sus extremos actúan como rótulas, así que un modelo de barras únicamente es válido si todas las cargas entran por los nodos.',
      en: 'A two-node 1-D element carrying axial force only. Its ends act as pins, so a truss model is valid only if every load enters through a node.',
    },
    see: ['beam-element'],
  },
  {
    id: 'beam-element',
    moduleId: 'elements',
    term: { es: 'Elemento viga', en: 'Beam element' },
    definition: {
      es: 'Elemento 1D con grados de libertad de **rotación** además de traslación — 3 por nodo en 2D, 6 en 3D — lo que le permite transmitir flexión y torsión. Con cargas nodales, un solo elemento reproduce la solución exacta.',
      en: 'A 1-D element with **rotational** degrees of freedom on top of translations — 3 per node in 2-D, 6 in 3-D — which lets it carry bending and torsion. Under nodal loads, a single element reproduces the exact solution.',
    },
    see: ['truss-element', 'euler-bernoulli-beam', 'timoshenko-beam'],
  },
  {
    id: 'euler-bernoulli-beam',
    moduleId: 'elements',
    term: { es: 'Viga de Euler–Bernoulli', en: 'Euler–Bernoulli beam' },
    definition: {
      es: 'Teoría de vigas que supone que las secciones planas permanecen planas **y perpendiculares** al eje deformado. Ignora la deformación por cortante, lo que es aceptable cuando $L/h > 10$.',
      en: 'Beam theory assuming plane sections remain plane **and perpendicular** to the deformed axis. It ignores shear deformation, which is acceptable when $L/h > 10$.',
    },
    see: ['timoshenko-beam', 'beam-element'],
  },
  {
    id: 'timoshenko-beam',
    moduleId: 'elements',
    term: { es: 'Viga de Timoshenko', en: 'Timoshenko beam' },
    definition: {
      es: 'Teoría de vigas en la que el giro de la sección es **independiente** de la pendiente de la deformada, de modo que incluye la deformación por cortante. Obligatoria en vigas cortas y la que implementan casi todos los paquetes modernos.',
      en: 'Beam theory in which the section rotation is **independent** of the deflection slope, so that shear deformation is included. Mandatory for short beams, and what almost every modern package implements.',
    },
    see: ['euler-bernoulli-beam', 'shear-locking'],
  },
  {
    id: 'cst-element',
    moduleId: 'elements',
    term: { es: 'Triángulo de deformación constante (CST)', en: 'Constant strain triangle (CST)' },
    definition: {
      es: 'Triángulo de 3 nodos con interpolación lineal. Su matriz $[B]$ es constante, luego esfuerzo y deformación son uniformes dentro del elemento: **no puede representar flexión** y resulta demasiado rígido.',
      en: 'A three-node triangle with linear interpolation. Its $[B]$ matrix is constant, so stress and strain are uniform inside the element: it **cannot represent bending** and comes out far too stiff.',
    },
    see: ['quadrilateral-element', 'quadratic-element', 'shear-locking'],
  },
  {
    id: 'quadrilateral-element',
    moduleId: 'elements',
    term: { es: 'Elemento cuadrilátero', en: 'Quadrilateral element' },
    definition: {
      es: 'Elemento plano de 4 u 8 nodos. Las funciones de forma bilineales del Q4 incluyen un término cruzado $\\xi\\eta$ que le da una capacidad de flexión muy superior a la del triángulo lineal con el mismo número de nodos.',
      en: 'A planar element with 4 or 8 nodes. The Q4’s bilinear shape functions include a cross term $\\xi\\eta$ that gives it far more bending capability than a linear triangle with the same node count.',
    },
    see: ['cst-element', 'hexahedral-element'],
  },
  {
    id: 'tetrahedral-element',
    moduleId: 'elements',
    term: { es: 'Elemento tetraédrico', en: 'Tetrahedral element' },
    definition: {
      es: 'Elemento sólido de 4 nodos (lineal) o 10 (cuadrático). El **Tet4 no debe usarse para leer esfuerzos**: es el CST en 3D. El **Tet10** es el caballo de batalla de la industria porque se malla automáticamente sobre cualquier geometría.',
      en: 'A solid element with 4 nodes (linear) or 10 (quadratic). The **Tet4 must not be used to read stress**: it is the CST in 3-D. The **Tet10** is industry’s workhorse because it meshes automatically onto any geometry.',
    },
    see: ['hexahedral-element', 'quadratic-element', 'cst-element'],
  },
  {
    id: 'hexahedral-element',
    moduleId: 'elements',
    term: { es: 'Elemento hexaédrico', en: 'Hexahedral element' },
    definition: {
      es: 'Elemento sólido de 8 nodos (Hex8) o 20 (Hex20). Es el más preciso por grado de libertad, pero solo se puede mallar automáticamente en geometrías barribles — extrusiones y revoluciones. Esa dificultad es la razón por la que la industria usa tetraedros.',
      en: 'A solid element with 8 nodes (Hex8) or 20 (Hex20). The most accurate per degree of freedom, but only automatically meshable on sweepable geometry — extrusions and revolutions. That difficulty is why industry uses tetrahedra.',
    },
    see: ['tetrahedral-element', 'reduced-integration'],
  },
  {
    id: 'shell-element',
    moduleId: 'elements',
    term: { es: 'Elemento de cáscara', en: 'Shell element' },
    definition: {
      es: 'Elemento superficial que representa una pared delgada combinando comportamiento de membrana y de flexión, con el espesor como **propiedad** en lugar de geometría mallada. Válido cuando $t/L < 1/10$.',
      en: 'A surface element representing a thin wall by combining membrane and bending behaviour, with thickness carried as a **property** rather than meshed geometry. Valid when $t/L < 1/10$.',
    },
    see: ['midsurface', 'shear-locking'],
  },
  {
    id: 'midsurface',
    moduleId: 'elements',
    term: { es: 'Superficie media', en: 'Midsurface' },
    definition: {
      es: 'Superficie situada a media altura del espesor sobre la que se construye la malla de cáscaras. Extraerla y coserla correctamente desde el CAD es el trabajo real de un modelo de cáscaras; los bordes sin coser producen modos de cuerpo rígido invisibles.',
      en: 'The surface halfway through the thickness on which a shell mesh is built. Extracting and stitching it correctly from CAD is the real work of a shell model; unstitched edges produce invisible rigid-body modes.',
    },
    see: ['shell-element'],
  },
  {
    id: 'quadratic-element',
    moduleId: 'elements',
    term: { es: 'Elemento cuadrático', en: 'Quadratic element' },
    definition: {
      es: 'Elemento con nodos intermedios en las aristas, cuyo desplazamiento es cuadrático y cuya deformación es lineal. Puede curvar sus aristas para seguir la geometría real y no sufre bloqueo por cortante. **Un tetraedro cuadrático vale por varios lineales.**',
      en: 'An element with midside nodes, whose displacement is quadratic and whose strain is linear. It can curve its edges to follow the real geometry and does not suffer shear locking. **One quadratic tet is worth several linear ones.**',
    },
    see: ['tetrahedral-element', 'cst-element', 'shear-locking'],
  },
  {
    id: 'shear-locking',
    moduleId: 'elements',
    term: { es: 'Bloqueo por cortante', en: 'Shear locking' },
    definition: {
      es: 'Patología de los elementos lineales en flexión: como no pueden curvar sus aristas, aparece una deformación de cortante espuria cuya energía crece con $(L/h)^2$. El elemento resulta artificialmente rígido y la flecha sale muy por debajo de la real.',
      en: 'A pathology of linear elements in bending: unable to curve their edges, they develop a spurious shear strain whose energy grows as $(L/h)^2$. The element comes out artificially stiff and the deflection falls well below reality.',
    },
    see: ['reduced-integration', 'quadratic-element', 'volumetric-locking'],
  },
  {
    id: 'volumetric-locking',
    moduleId: 'elements',
    term: { es: 'Bloqueo volumétrico', en: 'Volumetric locking' },
    definition: {
      es: 'Rigidez artificial que aparece cuando el material es cuasi-incompresible ($\\nu \\to 0.5$, cauchos, plasticidad desarrollada) y cada punto de integración impone una restricción $\\varepsilon_v = 0$ que agota los grados de libertad del elemento. Se corrige con elementos híbridos o integración selectiva.',
      en: 'Artificial stiffness arising when the material is nearly incompressible ($\\nu \\to 0.5$, rubbers, developed plasticity) and each integration point imposes an $\\varepsilon_v = 0$ constraint that exhausts the element’s degrees of freedom. Cured with hybrid elements or selective integration.',
    },
    see: ['shear-locking', 'reduced-integration', 'poissons-ratio'],
  },
  {
    id: 'reduced-integration',
    moduleId: 'elements',
    term: { es: 'Integración reducida', en: 'Reduced integration' },
    definition: {
      es: 'Evaluar la integral de rigidez con menos puntos de Gauss de los exactos — uno en lugar de $2\\times2$ para un Q4. Abarata el ensamblaje y cura el bloqueo, porque los términos parásitos se anulan justo en el centro del elemento. A cambio, la matriz pierde rango.',
      en: 'Evaluating the stiffness integral with fewer Gauss points than exactness requires — one instead of $2\\times2$ for a Q4. It cheapens assembly and cures locking, because the parasitic terms vanish exactly at the element centre. In exchange, the matrix loses rank.',
    },
    see: ['hourglassing', 'shear-locking', 'volumetric-locking'],
  },
  {
    id: 'hourglassing',
    moduleId: 'elements',
    term: { es: 'Hourglassing (modo de reloj de arena)', en: 'Hourglassing' },
    definition: {
      es: 'Modo de deformación de energía nula que la integración reducida deja libre: el elemento se deforma pero la deformación en su único punto de Gauss es cero. Se propaga por la malla como un patrón de damero. Si la energía de hourglass supera el **5 %** de la interna, el resultado no es fiable.',
      en: 'A zero-energy deformation mode left free by reduced integration: the element deforms but the strain at its single Gauss point is zero. It propagates through the mesh as a chequerboard pattern. If hourglass energy exceeds **5 %** of internal energy, the result is not trustworthy.',
    },
    see: ['reduced-integration', 'hexahedral-element'],
  },
]
