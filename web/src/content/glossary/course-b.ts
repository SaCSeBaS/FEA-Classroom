import type { GlossaryEntry } from '../types'

/**
 * Glossary entries introduced by course modules 4–5 (bar-1d, assembly).
 * Reuse existing entries (see the other files in this folder) before adding new ones.
 */
export const courseBGlossary: GlossaryEntry[] = [
  {
    id: 'axial-stiffness',
    moduleId: 'bar-1d',
    term: { es: 'Rigidez axial', en: 'Axial stiffness' },
    definition: {
      es: 'Fuerza necesaria para alargar una barra una unidad de longitud: $k = EA/L$. Con $E$ en MPa, $A$ en mm² y $L$ en mm sale en N/mm. Hace que una barra con carga axial se comporte como un resorte.',
      en: 'The force needed to stretch a bar by one unit of length: $k = EA/L$. With $E$ in MPa, $A$ in mm² and $L$ in mm it comes out in N/mm. It makes a bar under axial load behave like a spring.',
    },
    see: ['truss-element', 'element-stiffness'],
  },
  {
    id: 'consistent-nodal-load',
    moduleId: 'bar-1d',
    term: { es: 'Carga nodal equivalente (consistente)', en: 'Equivalent (consistent) nodal load' },
    definition: {
      es: 'Fuerza en los nodos que reemplaza a una carga repartida sobre el elemento, calculada con las mismas funciones de forma que la rigidez: $f_i = \\int N_i\\,q\\,dx$. Para una carga axial uniforme en un elemento lineal, cada nodo recibe $qL_e/2$.',
      en: 'The force at the nodes that replaces a load spread over the element, computed with the same shape functions as the stiffness: $f_i = \\int N_i\\,q\\,dx$. For a uniform axial load on a linear element, each node receives $qL_e/2$.',
    },
    see: ['shape-function', 'natural-bc'],
  },
  {
    id: 'connectivity-table',
    moduleId: 'assembly',
    term: { es: 'Tabla de conectividad', en: 'Connectivity table' },
    definition: {
      es: 'Lista que indica, para cada elemento, qué nodos globales une y en qué orden. Es la «dirección» que usa el ensamblaje para saber en qué filas y columnas de $[K]$ suma cada término de la matriz del elemento.',
      en: 'A list stating, for each element, which global nodes it joins and in what order. It is the “address” assembly uses to know into which rows and columns of $[K]$ each term of the element matrix is added.',
    },
    see: ['assembly', 'node'],
  },
  {
    id: 'dof-partitioning',
    moduleId: 'assembly',
    term: { es: 'Partición de grados de libertad', en: 'DOF partitioning' },
    definition: {
      es: 'Separar los grados de libertad en libres ($f$), con desplazamiento desconocido, y restringidos ($r$), con desplazamiento conocido. Primero se resuelve $K_{ff}u_f = F_f - K_{fr}u_r$; después las reacciones salen de $R = K_{rf}u_f + K_{rr}u_r - F_r$.',
      en: 'Splitting the degrees of freedom into free ($f$), with unknown displacement, and restrained ($r$), with known displacement. First solve $K_{ff}u_f = F_f - K_{fr}u_r$; then the reactions follow from $R = K_{rf}u_f + K_{rr}u_r - F_r$.',
    },
    see: ['essential-bc', 'reaction-force'],
  },
  {
    id: 'direction-cosines',
    moduleId: 'assembly',
    term: { es: 'Cosenos directores', en: 'Direction cosines' },
    definition: {
      es: 'En una barra plana, $c = \\cos\\theta = \\Delta x/L$ y $s = \\sin\\theta = \\Delta y/L$. Proyectan los desplazamientos globales sobre el eje de la barra y permiten escribir su matriz de rigidez $4\\times4$ en coordenadas globales.',
      en: 'For a plane bar, $c = \\cos\\theta = \\Delta x/L$ and $s = \\sin\\theta = \\Delta y/L$. They project global displacements onto the bar axis and let you write its $4\\times4$ stiffness matrix in global coordinates.',
    },
    see: ['truss-element'],
  },
  {
    id: 'mechanism',
    moduleId: 'assembly',
    term: { es: 'Mecanismo', en: 'Mechanism' },
    definition: {
      es: 'Estructura o modelo que puede moverse sin deformar ningún elemento, por falta de apoyos o de barras, o por una geometría degenerada (barras alineadas). Su matriz de rigidez global restringida es singular y el sistema no tiene solución única.',
      en: 'A structure or model that can move without deforming any element, because of missing supports or bars, or a degenerate geometry (aligned bars). Its restrained global stiffness matrix is singular and the system has no unique solution.',
    },
    see: ['rigid-body-motion', 'over-constraint'],
  },
  {
    id: 'method-of-joints',
    moduleId: 'assembly',
    term: { es: 'Método de los nudos', en: 'Method of joints' },
    definition: {
      es: 'Cálculo de las fuerzas en las barras de un reticulado isostático planteando $\\sum F_x = 0$ y $\\sum F_y = 0$ en cada nudo. Es una referencia manual independiente para comprobar las fuerzas axiales que da el MEF.',
      en: 'Computing the bar forces of a statically determinate truss by writing $\\sum F_x = 0$ and $\\sum F_y = 0$ at each joint. It is an independent hand reference for checking the axial forces FEM gives.',
    },
    see: ['truss-element', 'reaction-force'],
  },
]
