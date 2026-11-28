import type { GlossaryEntry } from '../types'

export const meshingGlossary: GlossaryEntry[] = [
  {
    id: 'structured-mesh',
    moduleId: 'meshing',
    term: { es: 'Malla estructurada', en: 'Structured mesh' },
    definition: {
      es: 'Malla cuya conectividad es regular y se puede indexar con $(i,j,k)$: todo nodo interior tiene el mismo número de vecinos. Se construye con hexaedros o cuadriláteros y permite alinear los elementos con el flujo de esfuerzos.',
      en: 'A mesh whose connectivity is regular and indexable by $(i,j,k)$: every interior node has the same number of neighbours. Built from hexahedra or quadrilaterals, it lets you align elements with the stress flow.',
    },
    see: ['unstructured-mesh', 'mapped-meshing'],
  },
  {
    id: 'unstructured-mesh',
    moduleId: 'meshing',
    term: { es: 'Malla no estructurada', en: 'Unstructured mesh' },
    definition: {
      es: 'Malla cuya conectividad debe almacenarse elemento a elemento. Típicamente de tetraedros o triángulos, la genera automáticamente el mallador libre sobre cualquier geometría, a cambio de más elementos para la misma precisión.',
      en: 'A mesh whose connectivity must be stored element by element. Typically tetrahedra or triangles, generated automatically by a free mesher on any geometry, at the cost of more elements for equal accuracy.',
    },
    see: ['structured-mesh', 'mapped-meshing'],
  },
  {
    id: 'mapped-meshing',
    moduleId: 'meshing',
    term: { es: 'Mallado mapeado y por barrido', en: 'Mapped and swept meshing' },
    definition: {
      es: 'Técnicas que proyectan una malla regular sobre una región de topología reconocible (cuatro lados, seis caras) o la extruyen a lo largo de un cuerpo prismático. Exige partir la geometría, y a cambio da hexaedros bien orientados.',
      en: 'Techniques that project a regular mesh onto a region with recognisable topology (four sides, six faces) or extrude it along a prismatic body. It demands partitioning the geometry, and repays you with well-oriented hexahedra.',
    },
    see: ['structured-mesh', 'defeaturing'],
  },
  {
    id: 'aspect-ratio',
    moduleId: 'meshing',
    term: { es: 'Relación de aspecto', en: 'Aspect ratio' },
    definition: {
      es: 'Cociente entre la dimensión mayor y la menor de un elemento. Por debajo de 5 es seguro; por encima de 10 se rechaza, salvo que el elemento esté estirado en una dirección en la que la solución no varía.',
      en: 'Ratio of an element’s largest to smallest dimension. Below 5 it is safe; above 10 it is rejected, unless the element is stretched in a direction where the solution does not vary.',
    },
    see: ['skewness', 'jacobian-ratio'],
  },
  {
    id: 'skewness',
    moduleId: 'meshing',
    term: { es: 'Asimetría (skewness)', en: 'Skewness' },
    definition: {
      es: 'Medida de cuánto se aparta un elemento de su forma ideal, entre 0 (perfecto) y 1 (degenerado). Límites prácticos: 0.85 en hexaedros y cuadriláteros, 0.95 en tetraedros y triángulos.',
      en: 'A measure of how far an element departs from its ideal shape, between 0 (perfect) and 1 (degenerate). Practical limits: 0.85 for hexes and quads, 0.95 for tets and triangles.',
    },
    see: ['aspect-ratio', 'jacobian-ratio'],
  },
  {
    id: 'jacobian-ratio',
    moduleId: 'meshing',
    term: { es: 'Razón de jacobiano', en: 'Jacobian ratio' },
    definition: {
      es: 'Cociente entre el mínimo y el máximo de $\\det\\mat{J}$ dentro del elemento. Un valor negativo significa que el elemento está invertido o es cóncavo: aporta volumen negativo a la integral de rigidez y el solver aborta.',
      en: 'Ratio of the minimum to the maximum of $\\det\\mat{J}$ inside the element. A negative value means the element is inverted or concave: it contributes negative volume to the stiffness integral and the solver aborts.',
    },
    see: ['skewness', 'warpage'],
  },
  {
    id: 'warpage',
    moduleId: 'meshing',
    term: { es: 'Alabeo', en: 'Warpage' },
    definition: {
      es: 'Ángulo entre las normales de los dos triángulos en que se divide un cuadrilátero: mide cuánto se sale el cuarto nodo del plano de los otros tres. Crítico en modelos de cáscara; límite habitual 5–10°.',
      en: 'Angle between the normals of the two triangles a quadrilateral splits into: it measures how far the fourth node leaves the plane of the other three. Critical in shell models; usual limit 5–10°.',
    },
    see: ['jacobian-ratio', 'aspect-ratio'],
  },
  {
    id: 'discretization-error',
    moduleId: 'meshing',
    term: { es: 'Error de discretización', en: 'Discretisation error' },
    definition: {
      es: 'Diferencia entre la solución exacta del problema continuo y la que da la malla. Decae como $h^{p+1}$ en desplazamientos y $h^{p}$ en esfuerzos. Es el único error del MEF que puedes acotar sin ensayos.',
      en: 'The difference between the exact solution of the continuous problem and the one the mesh gives. It decays as $h^{p+1}$ in displacements and $h^{p}$ in stresses. It is the one FEM error you can bound without testing.',
    },
    see: ['mesh-convergence', 'richardson-extrapolation'],
  },
  {
    id: 'mesh-convergence',
    moduleId: 'meshing',
    term: { es: 'Convergencia de malla', en: 'Mesh convergence' },
    definition: {
      es: 'Tendencia del resultado a estabilizarse conforme se refina la malla. En desplazamientos se converge **desde abajo**, porque una malla gruesa siempre es más rígida que la estructura real.',
      en: 'The tendency of a result to settle as the mesh is refined. In displacements convergence comes **from below**, because a coarse mesh is always stiffer than the real structure.',
    },
    see: ['h-refinement', 'p-refinement', 'richardson-extrapolation'],
  },
  {
    id: 'h-refinement',
    moduleId: 'meshing',
    term: { es: 'Refinamiento h', en: 'h-refinement' },
    definition: {
      es: 'Reducir el tamaño de elemento manteniendo el grado del polinomio. Converge de forma algebraica ($\\sim h^q$) y es la única opción práctica cuando el campo tiene gradientes fuertes o hay contacto.',
      en: 'Reducing element size while keeping the polynomial degree. It converges algebraically ($\\sim h^q$) and is the only practical option when the field has steep gradients or there is contact.',
    },
    see: ['p-refinement', 'mesh-convergence'],
  },
  {
    id: 'p-refinement',
    moduleId: 'meshing',
    term: { es: 'Refinamiento p', en: 'p-refinement' },
    definition: {
      es: 'Aumentar el grado del polinomio del elemento sin remallar. Converge exponencialmente si la solución es suave; en la práctica industrial se reduce a activar los nodos intermedios y pasar de elementos lineales a cuadráticos.',
      en: 'Raising the element’s polynomial degree without re-meshing. It converges exponentially for smooth solutions; in industrial practice it reduces to switching mid-side nodes on, going from linear to quadratic elements.',
    },
    see: ['h-refinement', 'mesh-convergence'],
  },
  {
    id: 'richardson-extrapolation',
    moduleId: 'meshing',
    term: { es: 'Extrapolación de Richardson', en: 'Richardson extrapolation' },
    definition: {
      es: 'Técnica que combina resultados de dos o tres mallas, con un factor de refinamiento constante, para estimar el valor que daría una malla infinitamente fina. Es la base del índice de convergencia de malla (GCI).',
      en: 'A technique combining results from two or three meshes, at a constant refinement factor, to estimate the value an infinitely fine mesh would give. It is the basis of the Grid Convergence Index (GCI).',
    },
    see: ['mesh-convergence', 'discretization-error'],
  },
  {
    id: 'mesh-transition-ratio',
    moduleId: 'meshing',
    term: { es: 'Razón de transición', en: 'Transition (growth) ratio' },
    definition: {
      es: 'Factor de crecimiento del tamaño de elemento entre capas consecutivas al pasar de una zona refinada al campo lejano. Valores de 1.2 a 1.5 dan transiciones suaves; por encima de 2 aparecen elementos distorsionados y saltos de esfuerzo artificiales.',
      en: 'Growth factor of element size between consecutive layers when moving from a refined zone to the far field. Values of 1.2 to 1.5 give smooth transitions; above 2 you get distorted elements and artificial stress jumps.',
    },
    see: ['h-refinement', 'aspect-ratio'],
  },
  {
    id: 'defeaturing',
    moduleId: 'meshing',
    term: { es: 'Simplificación (defeaturing)', en: 'Defeaturing' },
    definition: {
      es: 'Eliminar del modelo CAD los detalles que no afectan a la respuesta buscada: chaflanes pequeños, roscas, grabados, agujeros fuera del camino de carga. Nunca se elimina el acuerdo de una raíz cargada, porque eso crea una singularidad.',
      en: 'Removing from the CAD model the details that do not affect the answer sought: small chamfers, threads, engravings, holes off the load path. Never remove the fillet at a loaded root — that creates a singularity.',
    },
    see: ['saint-venant-principle', 'mapped-meshing'],
  },
  {
    id: 'saint-venant-principle',
    moduleId: 'meshing',
    term: { es: 'Principio de Saint-Venant', en: 'Saint-Venant’s principle' },
    definition: {
      es: 'Dos sistemas de carga estáticamente equivalentes producen campos de esfuerzo prácticamente iguales a más de una dimensión característica del punto de aplicación. Es el argumento que justifica simplificar la geometría y las cargas lejos de la zona de interés.',
      en: 'Two statically equivalent load systems produce practically identical stress fields more than one characteristic dimension from the point of application. It is the argument that justifies simplifying geometry and loads away from the zone of interest.',
    },
    see: ['defeaturing', 'discretization-error'],
  },
]
