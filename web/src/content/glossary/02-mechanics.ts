import type { GlossaryEntry } from '../types'

export const mechanicsGlossary: GlossaryEntry[] = [
  {
    id: 'stress',
    moduleId: 'mechanics',
    term: { es: 'Esfuerzo', en: 'Stress' },
    definition: {
      es: 'Fuerza interna por unidad de área sobre un plano dado. No es un número asociado a un punto, sino a un punto **y** a un plano: por eso hace falta un tensor para describirlo.',
      en: 'Internal force per unit area on a given plane. It is not a number attached to a point, but to a point **and** a plane: which is why a tensor is needed to describe it.',
    },
    see: ['cauchy-stress-tensor', 'principal-stress'],
  },
  {
    id: 'cauchy-stress-tensor',
    moduleId: 'mechanics',
    term: { es: 'Tensor de esfuerzos de Cauchy', en: 'Cauchy stress tensor' },
    definition: {
      es: 'Tensor $\\boldsymbol{\\sigma}$ de 3×3 que, multiplicado por la normal de cualquier plano, devuelve la tracción sobre ese plano. Es simétrico por equilibrio de momentos, así que tiene 6 componentes independientes.',
      en: 'The 3×3 tensor $\\boldsymbol{\\sigma}$ which, multiplied by any plane’s normal, returns the traction on that plane. It is symmetric by moment equilibrium, so it has 6 independent components.',
    },
    see: ['stress', 'principal-stress', 'deviatoric-stress'],
  },
  {
    id: 'principal-stress',
    moduleId: 'mechanics',
    term: { es: 'Esfuerzo principal', en: 'Principal stress' },
    definition: {
      es: 'Valor propio del tensor de esfuerzos: el esfuerzo normal sobre uno de los tres planos en los que el cortante es nulo. Se ordenan $\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$ y no dependen de la orientación de los ejes del modelo.',
      en: 'An eigenvalue of the stress tensor: the normal stress on one of the three planes where shear vanishes. Ordered $\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$, and independent of how the model’s axes are oriented.',
    },
    see: ['cauchy-stress-tensor', 'von-mises-stress', 'tresca-criterion'],
  },
  {
    id: 'deviatoric-stress',
    moduleId: 'mechanics',
    term: { es: 'Esfuerzo desviador', en: 'Deviatoric stress' },
    definition: {
      es: 'Parte del tensor que queda al restarle el esfuerzo medio: $\\mathbf{s} = \\boldsymbol{\\sigma} - \\sigma_m\\mathbf{I}$. Cambia la forma sin cambiar el volumen, y es la que gobierna la fluencia de los metales dúctiles.',
      en: 'What remains of the tensor after subtracting the mean stress: $\\mathbf{s} = \\boldsymbol{\\sigma} - \\sigma_m\\mathbf{I}$. It changes shape without changing volume, and it is what governs yielding in ductile metals.',
    },
    see: ['von-mises-stress', 'cauchy-stress-tensor'],
  },
  {
    id: 'strain',
    moduleId: 'mechanics',
    term: { es: 'Deformación', en: 'Strain' },
    definition: {
      es: 'Medida adimensional del cambio relativo de longitud y de ángulo de un elemento material. Se obtiene derivando el campo de desplazamientos: un movimiento de cuerpo rígido no produce deformación.',
      en: 'A dimensionless measure of the relative change in length and angle of a material element. It comes from differentiating the displacement field: a rigid-body motion produces no strain.',
    },
    see: ['engineering-shear-strain', 'hookes-law'],
  },
  {
    id: 'engineering-shear-strain',
    moduleId: 'mechanics',
    term: { es: 'Deformación cortante ingenieril', en: 'Engineering shear strain' },
    definition: {
      es: 'El cambio **total** del ángulo recto entre dos fibras, $\\gamma_{xy} = 2\\varepsilon_{xy}$. Es la que miden las galgas, la que aparece en $\\tau = G\\gamma$ y la que usa la notación de Voigt. Confundirla con la componente tensorial duplica la rigidez a cortante.',
      en: 'The **total** change of the right angle between two fibres, $\\gamma_{xy} = 2\\varepsilon_{xy}$. It is what strain gauges measure, what appears in $\\tau = G\\gamma$, and what Voigt notation uses. Confusing it with the tensor component doubles the shear stiffness.',
    },
    see: ['strain', 'shear-modulus'],
  },
  {
    id: 'hookes-law',
    moduleId: 'mechanics',
    term: { es: 'Ley de Hooke generalizada', en: 'Generalised Hooke’s law' },
    definition: {
      es: 'Relación lineal entre los seis esfuerzos y las seis deformaciones, $\\{\\sigma\\} = [D]\\{\\varepsilon\\}$. Es la única parte del modelo que depende del material y no de la geometría ni del equilibrio.',
      en: 'The linear relation between the six stresses and the six strains, $\\{\\sigma\\} = [D]\\{\\varepsilon\\}$. It is the only part of the model that depends on the material rather than on geometry or equilibrium.',
    },
    see: ['constitutive-matrix', 'poissons-ratio'],
  },
  {
    id: 'poissons-ratio',
    moduleId: 'mechanics',
    term: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' },
    definition: {
      es: 'Cociente entre la contracción transversal y el alargamiento axial, cambiado de signo. Acotado entre $-1$ y $0.5$; al acercarse a $0.5$ el material se vuelve incompresible y los elementos sólidos estándar se bloquean.',
      en: 'The negative ratio of transverse contraction to axial elongation. Bounded between $-1$ and $0.5$; as it approaches $0.5$ the material becomes incompressible and standard solid elements lock.',
    },
    see: ['hookes-law', 'volumetric-locking', 'shear-modulus'],
  },
  {
    id: 'shear-modulus',
    moduleId: 'mechanics',
    term: { es: 'Módulo de cortante', en: 'Shear modulus' },
    definition: {
      es: 'Constante $G = E/[2(1+\\nu)]$ que relaciona el esfuerzo cortante con la deformación cortante ingenieril. En un material isótropo **no** es un dato independiente: queda fijado por $E$ y $\\nu$.',
      en: 'The constant $G = E/[2(1+\\nu)]$ relating shear stress to engineering shear strain. In an isotropic material it is **not** independent data: it is fixed by $E$ and $\\nu$.',
    },
    see: ['hookes-law', 'engineering-shear-strain'],
  },
  {
    id: 'constitutive-matrix',
    moduleId: 'mechanics',
    term: { es: 'Matriz constitutiva', en: 'Constitutive matrix' },
    definition: {
      es: 'La matriz $[D]$ de 6×6 (3×3 en problemas planos) que contiene las propiedades elásticas. Vive dentro de la integral de rigidez $[k^e] = \\int [B]^{\\mathsf{T}}[D][B]\\,\\mathrm{d}V$ y es lo único que cambia entre un acero y un composite.',
      en: 'The 6×6 matrix $[D]$ (3×3 in plane problems) holding the elastic properties. It lives inside the stiffness integral $[k^e] = \\int [B]^{\\mathsf{T}}[D][B]\\,\\mathrm{d}V$, and it is the only thing that changes between a steel and a composite.',
    },
    see: ['hookes-law', 'plane-stress', 'plane-strain'],
  },
  {
    id: 'von-mises-stress',
    moduleId: 'mechanics',
    term: { es: 'Esfuerzo de von Mises', en: 'von Mises stress' },
    definition: {
      es: 'Escalar derivado de la parte desviadora que se compara directamente con el límite elástico. Es el contorno por defecto de todo post-procesador porque describe bien los metales dúctiles — pero **pierde el signo**, así que no sirve para materiales frágiles.',
      en: 'A scalar derived from the deviatoric part, compared directly against the yield strength. It is every post-processor’s default contour because it describes ductile metals well — but it **loses the sign**, so it is useless for brittle materials.',
    },
    see: ['deviatoric-stress', 'tresca-criterion', 'mohr-coulomb-criterion'],
  },
  {
    id: 'tresca-criterion',
    moduleId: 'mechanics',
    term: { es: 'Criterio de Tresca', en: 'Tresca criterion' },
    definition: {
      es: 'La fluencia ocurre cuando el cortante máximo alcanza su valor crítico: $\\sigma_1 - \\sigma_3 \\le \\sigma_y$. Nunca es menos conservador que von Mises, y como mucho lo es un 15.5 %. Lo adoptan varias normas de recipientes a presión.',
      en: 'Yielding occurs when the maximum shear reaches its critical value: $\\sigma_1 - \\sigma_3 \\le \\sigma_y$. Never less conservative than von Mises, and at most 15.5 % more so. Several pressure-vessel codes adopt it.',
    },
    see: ['von-mises-stress', 'principal-stress'],
  },
  {
    id: 'mohr-coulomb-criterion',
    moduleId: 'mechanics',
    term: { es: 'Criterio de Mohr–Coulomb', en: 'Mohr–Coulomb criterion' },
    definition: {
      es: 'Criterio de falla para materiales friccionales — roca, suelo, hormigón, fundición — en los que la resistencia **crece con la presión de confinamiento**. Se define con la cohesión $c$ y el ángulo de fricción $\\phi$, o equivalentemente con $S_{ut}$ y $S_{uc}$.',
      en: 'A failure criterion for frictional materials — rock, soil, concrete, cast iron — whose strength **grows with confining pressure**. Defined by cohesion $c$ and friction angle $\\phi$, or equivalently by $S_{ut}$ and $S_{uc}$.',
    },
    see: ['von-mises-stress', 'principal-stress'],
  },
  {
    id: 'plane-stress',
    moduleId: 'mechanics',
    term: { es: 'Esfuerzo plano', en: 'Plane stress' },
    definition: {
      es: 'Idealización 2D de un cuerpo **delgado** cargado en su plano: $\\sigma_{zz} = \\tau_{xz} = \\tau_{yz} = 0$ porque las caras son superficies libres. La deformación fuera del plano sí existe — la chapa adelgaza.',
      en: 'A 2-D idealisation of a **thin** body loaded in its plane: $\\sigma_{zz} = \\tau_{xz} = \\tau_{yz} = 0$ because the faces are free surfaces. Out-of-plane strain does exist — the sheet thins.',
    },
    see: ['plane-strain', 'constitutive-matrix'],
  },
  {
    id: 'plane-strain',
    moduleId: 'mechanics',
    term: { es: 'Deformación plana', en: 'Plane strain' },
    definition: {
      es: 'Idealización 2D de un cuerpo **largo** de sección y carga constantes: $\\varepsilon_{zz} = \\gamma_{xz} = \\gamma_{yz} = 0$ porque el material contiguo impide el movimiento axial. Aparece $\\sigma_{zz} = \\nu(\\sigma_{xx}+\\sigma_{yy})$ y la pieza resulta más rígida que en esfuerzo plano.',
      en: 'A 2-D idealisation of a **long** body with constant section and loading: $\\varepsilon_{zz} = \\gamma_{xz} = \\gamma_{yz} = 0$ because the adjacent material blocks axial motion. A stress $\\sigma_{zz} = \\nu(\\sigma_{xx}+\\sigma_{yy})$ appears and the part comes out stiffer than in plane stress.',
    },
    see: ['plane-stress', 'poissons-ratio'],
  },
]
