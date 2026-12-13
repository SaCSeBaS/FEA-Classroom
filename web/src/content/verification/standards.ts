import type { Benchmark, Citation } from './types'

/**
 * Published benchmarks (report §06 and §09): standards and manufacturer
 * references, kept apart from the course's own examples.
 *
 * Only targets confirmed in more than one independent source are given. LE1
 * and LE10 were checked against the NAFEMS-derived documentation published by
 * COMSOL, Autodesk, Abaqus and Altair, all citing the NAFEMS reports below.
 */

const nafemsTnsb: Citation = {
  text: {
    es: 'NAFEMS. *The Standard NAFEMS Benchmarks*, TNSB Rev. 3. NAFEMS, Glasgow, 1990.',
    en: 'NAFEMS. *The Standard NAFEMS Benchmarks*, TNSB Rev. 3. NAFEMS, Glasgow, 1990.',
  },
}

const nafemsBackground: Citation = {
  text: {
    es: 'Davies, G. A. O., Fenner, R. T. y Lewis, R. W. *Background to Benchmarks*. NAFEMS, Glasgow, 1993.',
    en: 'Davies, G. A. O., Fenner, R. T. and Lewis, R. W. *Background to Benchmarks*. NAFEMS, Glasgow, 1993.',
  },
}

export const standardBenchmarks: Benchmark[] = [
  {
    id: 'nafems-le1',
    origin: 'standard',
    title: { es: 'NAFEMS LE1: membrana elíptica', en: 'NAFEMS LE1: elliptic membrane' },
    summary: {
      es: 'Benchmark de tensión plana: anillo elíptico traccionado en su borde exterior; σyy = 92.7 MPa en el punto D.',
      en: 'Plane-stress benchmark: an elliptic ring pulled on its outer edge; σyy = 92.7 MPa at point D.',
    },
    statement: {
      es: 'Un cuarto de membrana elíptica de espesor constante, en tensión plana. Borde interior: elipse $(x/2)^2 + y^2 = 1$; borde exterior: elipse $(x/3.25)^2 + (y/2.75)^2 = 1$ (medidas en m). Sobre el borde exterior actúa una presión uniforme de 10 MPa **hacia afuera** (tracción). El borde interior está libre. Se pide la tensión $\\sigma_{yy}$ en el punto D $(2.0,\\ 0)$, en el borde interior sobre el eje $x$.',
      en: 'A quarter of an elliptic membrane of constant thickness, in plane stress. Inner edge: ellipse $(x/2)^2 + y^2 = 1$; outer edge: ellipse $(x/3.25)^2 + (y/2.75)^2 = 1$ (dimensions in m). A uniform 10 MPa pressure acts **outward** (tension) on the outer edge. The inner edge is free. The target is the stress $\\sigma_{yy}$ at point D $(2.0,\\ 0)$, on the inner edge on the $x$ axis.',
    },
    figure: 'nafems-le1',
    figureAlt: {
      es: 'Cuarto de anillo elíptico con restricciones de simetría en los ejes x e y, presión hacia afuera en el borde exterior y el punto D en el borde interior sobre el eje x.',
      en: 'Quarter elliptic ring with symmetry restraints on the x and y axes, outward pressure on the outer edge and point D on the inner edge on the x axis.',
    },
    inputs: [
      { sym: 'a_i,\\ b_i', label: { es: 'Semiejes del borde interior', en: 'Inner-edge semi-axes' }, value: '2.0 ; 1.0', unit: 'm' },
      { sym: 'a_o,\\ b_o', label: { es: 'Semiejes del borde exterior', en: 'Outer-edge semi-axes' }, value: '3.25 ; 2.75', unit: 'm' },
      { sym: 't', label: { es: 'Espesor', en: 'Thickness' }, value: '0.1', unit: 'm' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '210 000', unit: 'MPa' },
      { sym: '\\nu', label: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, value: '0.3', unit: '' },
      { sym: 'p', label: { es: 'Presión exterior, hacia afuera', en: 'Outer pressure, outward' }, value: '10', unit: 'MPa' },
    ],
    solution: [],
    results: [
      { sym: '\\sigma_{yy}(D)', label: { es: 'Valor objetivo NAFEMS en D (2.0, 0)', en: 'NAFEMS target at D (2.0, 0)' }, value: '92.7', unit: 'MPa' },
    ],
    assumptions: [
      {
        es: 'Elástico lineal, tensión plana. Simetría: el borde sobre el eje $x$ tiene $u_y = 0$; el borde sobre el eje $y$ tiene $u_x = 0$.',
        en: 'Linear elastic, plane stress. Symmetry: the edge on the $x$ axis has $u_y = 0$; the edge on the $y$ axis has $u_x = 0$.',
      },
      {
        es: 'El objetivo es un valor de referencia publicado, no una fórmula cerrada: se da con tres cifras significativas.',
        en: 'The target is a published reference value, not a closed-form formula: it is given to three significant figures.',
      },
      {
        es: 'En D el borde es libre, así que $\\sigma_{xx}$ y $\\tau_{xy}$ deben ser prácticamente cero allí: otra comprobación útil.',
        en: 'At D the edge is free, so $\\sigma_{xx}$ and $\\tau_{xy}$ must be practically zero there: another useful check.',
      },
    ],
    compare: [
      {
        es: 'Modela el cuarto como lámina o como sólido delgado de 0.1 m (en mm si prefieres: 2000, 1000, 3250, 2750 y 100 mm), con restricciones de **simetría** en los dos cortes.',
        en: 'Model the quarter as a shell or as a thin 0.1 m solid (in mm if you prefer: 2000, 1000, 3250, 2750 and 100 mm), with **symmetry** restraints on the two cuts.',
      },
      {
        es: 'Comprueba que las flechas de la presión apunten **hacia afuera** de la placa: el sentido por defecto de una presión es hacia la cara, así que hay que invertirlo.',
        en: 'Make sure the pressure arrows point **away** from the plate: a pressure acts toward the face by default, so its direction must be reversed.',
      },
      {
        es: '**Tensión normal en $y$** con una sonda en el punto D. Usa elementos de segundo orden y refina hacia D.',
        en: '**Normal stress in $y$** probed at point D. Use second-order elements and refine toward D.',
      },
    ],
    avoid: {
      es: 'Con elementos triangulares lineales este benchmark subestima mucho el objetivo incluso en mallas finas (la documentación de otros programas lo muestra): por eso sirve para elegir el tipo de elemento.',
      en: 'With linear triangular elements this benchmark underestimates the target badly even on fine meshes (other programs’ documentation shows it): that is why it is useful for choosing the element type.',
    },
    tolerance: {
      value: '≤ 2 %',
      why: {
        es: 'Convención docente del curso para una malla refinada de segundo orden. La referencia tiene tres cifras, así que el margen se dedica al error de discretización en el borde curvo.',
        en: 'Course teaching convention for a refined second-order mesh. The reference has three figures, so the margin goes to the discretisation error at the curved edge.',
      },
    },
    courseModule: 'discretization',
    referenceModule: 'validation',
    sources: [
      nafemsTnsb,
      nafemsBackground,
      {
        text: {
          es: 'Ayuda de SOLIDWORKS Simulation (2025), problema de verificación “Elliptic Membrane Under Pressure”, que reproduce este benchmark.',
          en: 'SOLIDWORKS Simulation help (2025), verification problem “Elliptic Membrane Under Pressure”, which reproduces this benchmark.',
        },
        url: 'https://help.solidworks.com/2025/English/simconntutorial/r_elliptic_membrane_pressure.htm',
      },
    ],
  },

  // -------------------------------------------------------------------------
  {
    id: 'nafems-le10',
    origin: 'standard',
    title: { es: 'NAFEMS LE10: placa gruesa a presión', en: 'NAFEMS LE10: thick plate under pressure' },
    summary: {
      es: 'Benchmark sólido 3D: placa elíptica gruesa con presión de 1 MPa; σyy = −5.38 MPa en el punto D de la cara superior.',
      en: '3D solid benchmark: thick elliptic plate under 1 MPa pressure; σyy = −5.38 MPa at point D on the top face.',
    },
    statement: {
      es: 'Un cuarto de placa elíptica gruesa con un agujero elíptico. Borde interior $(x/2)^2 + y^2 = 1$; borde exterior $(x/3.25)^2 + (y/2.75)^2 = 1$ (m); espesor 0.6 m. Sobre la cara superior actúa una presión uniforme de 1 MPa hacia abajo. Se pide la tensión $\\sigma_{yy}$ en el punto D: borde del agujero sobre el eje $x$ ($x = 2.0$ m, $y = 0$), en la **cara superior**.',
      en: 'A quarter of a thick elliptic plate with an elliptic hole. Inner edge $(x/2)^2 + y^2 = 1$; outer edge $(x/3.25)^2 + (y/2.75)^2 = 1$ (m); thickness 0.6 m. A uniform 1 MPa pressure acts downward on the top face. The target is the stress $\\sigma_{yy}$ at point D: the edge of the hole on the $x$ axis ($x = 2.0$ m, $y = 0$), on the **top face**.',
    },
    figure: 'nafems-le10',
    figureAlt: {
      es: 'Cuarto de placa elíptica gruesa en perspectiva con presión hacia abajo sobre la cara superior y el punto D en la cara superior, en el borde del agujero.',
      en: 'Quarter thick elliptic plate in perspective with downward pressure on the top face and point D on the top face at the edge of the hole.',
    },
    inputs: [
      { sym: 'a_i,\\ b_i', label: { es: 'Semiejes del agujero', en: 'Hole semi-axes' }, value: '2.0 ; 1.0', unit: 'm' },
      { sym: 'a_o,\\ b_o', label: { es: 'Semiejes del borde exterior', en: 'Outer-edge semi-axes' }, value: '3.25 ; 2.75', unit: 'm' },
      { sym: 't', label: { es: 'Espesor', en: 'Thickness' }, value: '0.6', unit: 'm' },
      { sym: 'E', label: { es: 'Módulo de Young', en: 'Young’s modulus' }, value: '210 000', unit: 'MPa' },
      { sym: '\\nu', label: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' }, value: '0.3', unit: '' },
      { sym: 'p', label: { es: 'Presión en la cara superior', en: 'Pressure on the top face' }, value: '1', unit: 'MPa' },
    ],
    solution: [],
    results: [
      { sym: '\\sigma_{yy}(D)', label: { es: 'Valor objetivo NAFEMS en D (cara superior)', en: 'NAFEMS target at D (top face)' }, value: '−5.38', unit: 'MPa' },
    ],
    assumptions: [
      {
        es: 'Sólido elástico lineal. Simetría en los planos $x = 0$ ($u_x = 0$) e $y = 0$ ($u_y = 0$).',
        en: 'Linear elastic solid. Symmetry on the planes $x = 0$ ($u_x = 0$) and $y = 0$ ($u_y = 0$).',
      },
      {
        es: 'Cara curva exterior: $u_x = u_y = 0$. Línea media de la cara exterior (a media altura): $u_z = 0$.',
        en: 'Outer curved face: $u_x = u_y = 0$. Mid-height line of the outer face: $u_z = 0$.',
      },
      {
        es: 'La restricción $u_z$ sobre una línea es singular: las tensiones junto a esa línea dependen de la malla. D está lejos, así que el objetivo sigue siendo válido. Es un buen ejemplo de singularidad aceptable lejos del punto de interés.',
        en: 'The $u_z$ restraint on a line is singular: stresses next to that line depend on the mesh. D is far away, so the target is still valid. It is a good example of an acceptable singularity away from the point of interest.',
      },
    ],
    compare: [
      {
        es: '**Tensión normal en $y$** con una sonda en D, en la cara superior (compresión, signo negativo).',
        en: '**Normal stress in $y$** probed at D, on the top face (compression, negative sign).',
      },
      {
        es: 'Usa varios elementos de segundo orden en el espesor: la tensión varía casi linealmente de la cara superior a la inferior, y un solo elemento no captura bien ese gradiente.',
        en: 'Use several second-order elements through the thickness: the stress varies almost linearly from top to bottom face, and a single element doesn’t capture that gradient well.',
      },
    ],
    avoid: {
      es: 'No compares tensiones junto a la línea de restricción vertical del borde exterior: es singular.',
      en: 'Don’t compare stresses next to the vertical-restraint line on the outer edge: it is singular.',
    },
    tolerance: {
      value: '≤ 3 %',
      why: {
        es: 'Convención docente: flexión 3D con gradiente fuerte en el espesor y en el borde del agujero. La documentación de otros programas muestra dispersión de algunos % entre tipos de elemento en mallas finas.',
        en: 'Teaching convention: 3D bending with a steep gradient through the thickness and at the edge of the hole. Other programs’ documentation shows a few % scatter between element types on fine meshes.',
      },
    },
    courseModule: 'idealization',
    referenceModule: 'validation',
    sources: [nafemsTnsb, nafemsBackground],
  },
]

/**
 * Where to find the manufacturer's verification material. We point to it
 * rather than copying numbers we cannot check against the live help.
 */
export const manufacturerReferences: Citation[] = [
  {
    text: {
      es: '**Verification Problems** de la ayuda de SOLIDWORKS Simulation: problemas resueltos por el fabricante con su solución de referencia, accesibles desde la ayuda de Simulation.',
      en: 'SOLIDWORKS Simulation help **Verification Problems**: problems solved by the manufacturer with their reference solution, reached from the Simulation help.',
    },
    url: 'https://help.solidworks.com/',
  },
  {
    text: {
      es: '**NAFEMS Benchmarks** de la misma ayuda: el fabricante reproduce benchmarks NAFEMS (por ejemplo, la membrana elíptica LE1) e indica la referencia y su resultado.',
      en: '**NAFEMS Benchmarks** in the same help: the manufacturer reproduces NAFEMS benchmarks (the LE1 elliptic membrane, for example) and gives the reference and its own result.',
    },
    url: 'https://help.solidworks.com/',
  },
  {
    text: {
      es: 'NAFEMS, *Verification and Validation in Scientific Computing* (recurso electrónico).',
      en: 'NAFEMS, *Verification and Validation in Scientific Computing* (e-learning resource).',
    },
    url: 'https://www.nafems.org/publications/resource_center/el_vvsc/',
  },
  {
    text: {
      es: 'NAFEMS, *Practical Introduction to Finite Element Analysis* (recurso electrónico).',
      en: 'NAFEMS, *Practical Introduction to Finite Element Analysis* (e-learning resource).',
    },
    url: 'https://www.nafems.org/publications/resource_center/el_pifea/',
  },
  {
    text: {
      es: 'Dassault Systèmes, *Mesh Quality Checks*, ayuda de diseño de SOLIDWORKS 2024.',
      en: 'Dassault Systèmes, *Mesh Quality Checks*, SOLIDWORKS Design Help 2024.',
    },
    url: 'https://help.solidworks.com/2024/English/SolidWorks/cworks/c_mesh_quality_checks.htm',
  },
]
