import type { Exercise } from '../types'

export const mechanicsExercises: Exercise[] = [
  // -------------------------------------------------------------------------
  {
    id: 'ex-mech-principal-stresses',
    moduleId: 'mechanics',
    lessonId: 'stress-tensor',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 18,
    title: {
      es: 'Del estado plano a los principales, von Mises y Tresca',
      en: 'From a plane state to principal stresses, von Mises and Tresca',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'En un punto de una ménsula de acero, el post-procesador reporta el estado plano de esfuerzos que se da más abajo. Obtén los esfuerzos principales, la orientación de los planos principales, el cortante máximo y los esfuerzos equivalentes de von Mises y de Tresca. Termina comparando los factores de seguridad.',
          en: 'At a point in a steel bracket, the post-processor reports the plane stress state given below. Find the principal stresses, the orientation of the principal planes, the maximum shear, and the von Mises and Tresca equivalent stresses. Finish by comparing the resulting factors of safety.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Es un estado **plano**, así que el tercer esfuerzo principal es $\\sigma_z = 0$ — pero sigue existiendo y hay que incluirlo al ordenar $\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$. Olvidarlo es el error más habitual de este cálculo.',
          en: 'This is a **plane** state, so the third principal stress is $\\sigma_z = 0$ — but it still exists and must be included when ordering $\\sigma_1 \\ge \\sigma_2 \\ge \\sigma_3$. Forgetting it is the most common slip in this calculation.',
        },
      },
    ],
    given: [
      { sym: '\\sigma_{xx}', value: '120\\,\\text{MPa}', desc: { es: 'Esfuerzo normal en $x$', en: 'Normal stress along $x$' } },
      { sym: '\\sigma_{yy}', value: '-40\\,\\text{MPa}', desc: { es: 'Esfuerzo normal en $y$ (compresión)', en: 'Normal stress along $y$ (compression)' } },
      { sym: '\\tau_{xy}', value: '60\\,\\text{MPa}', desc: { es: 'Esfuerzo cortante', en: 'Shear stress' } },
      { sym: '\\sigma_y', value: '250\\,\\text{MPa}', desc: { es: 'Límite elástico del acero', en: 'Yield strength of the steel' } },
    ],
    find: {
      es: '$\\sigma_1$, $\\sigma_2$, $\\sigma_3$, el ángulo $\\theta_p$, $\\tau_{\\max}$, $\\sigma_{vm}$, $\\sigma_T$ y los factores de seguridad.',
      en: '$\\sigma_1$, $\\sigma_2$, $\\sigma_3$, the angle $\\theta_p$, $\\tau_{\\max}$, $\\sigma_{vm}$, $\\sigma_T$ and the factors of safety.',
    },
    steps: [
      {
        title: { es: 'Centro y radio del círculo de Mohr', en: 'Centre and radius of Mohr’s circle' },
        text: {
          es: 'Todo el cálculo plano se reduce a dos números: el esfuerzo medio en el plano, que es el centro del círculo, y el radio. Calcúlalos primero y el resto sale solo.',
          en: 'The whole plane calculation reduces to two numbers: the in-plane mean stress, which is the centre of the circle, and the radius. Get those first and everything else follows.',
        },
        tex: '\\sigma_{\\text{prom}} = \\frac{120 + (-40)}{2} = 40\\ \\mathrm{MPa} \\qquad R = \\sqrt{\\left(\\frac{120-(-40)}{2}\\right)^2 + 60^2} = \\sqrt{80^2+60^2} = 100\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Esfuerzos principales en el plano', en: 'In-plane principal stresses' },
        text: {
          es: 'Centro más y menos radio. El tercer principal es el de fuera del plano, que en esfuerzo plano vale cero.',
          en: 'Centre plus and minus the radius. The third principal is the out-of-plane one, which in plane stress is zero.',
        },
        tex: '\\sigma_{a,b} = 40 \\pm 100 \\;\\Rightarrow\\; 140\\ \\text{y}\\ -60\\ \\mathrm{MPa} \\qquad \\sigma_z = 0',
      },
      {
        title: { es: 'Ordenar los tres', en: 'Order all three' },
        text: {
          es: 'Aquí es donde se pierden los puntos. Ordenados de mayor a menor: $\\sigma_1 = 140$, $\\sigma_2 = 0$, $\\sigma_3 = -60$ MPa. El cero del eje $z$ queda **en medio**, no al final.',
          en: 'This is where marks are lost. Sorted from largest to smallest: $\\sigma_1 = 140$, $\\sigma_2 = 0$, $\\sigma_3 = -60$ MPa. The zero from the $z$ axis sits **in the middle**, not at the end.',
        },
        tex: '\\sigma_1 = 140\\ \\mathrm{MPa}, \\quad \\sigma_2 = 0, \\quad \\sigma_3 = -60\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Orientación de los planos principales', en: 'Orientation of the principal planes' },
        text: {
          es: 'El ángulo $2\\theta_p$ se mide en el círculo de Mohr desde el punto $(\\sigma_x, \\tau_{xy})$ hasta el eje horizontal. En la pieza, el giro real es la mitad.',
          en: 'The angle $2\\theta_p$ is measured on Mohr’s circle from the point $(\\sigma_x, \\tau_{xy})$ to the horizontal axis. On the actual part, the physical rotation is half of it.',
        },
        tex: '\\tan 2\\theta_p = \\frac{2\\tau_{xy}}{\\sigma_x - \\sigma_y} = \\frac{120}{160} = 0.75 \\;\\Rightarrow\\; 2\\theta_p = 36.87^\\circ \\;\\Rightarrow\\; \\theta_p = 18.4^\\circ',
      },
      {
        title: { es: 'Cortante máximo', en: 'Maximum shear' },
        text: {
          es: 'Cuidado: el cortante máximo **absoluto** usa $\\sigma_1$ y $\\sigma_3$, no el radio del círculo en el plano. Aquí coinciden en valor porque $\\sigma_2 = 0$ está entre ambos, pero en general no es así.',
          en: 'Careful: the **absolute** maximum shear uses $\\sigma_1$ and $\\sigma_3$, not the in-plane circle radius. Here they happen to agree because $\\sigma_2 = 0$ lies between them, but in general they do not.',
        },
        tex: '\\tau_{\\max} = \\frac{\\sigma_1 - \\sigma_3}{2} = \\frac{140-(-60)}{2} = 100\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'von Mises', en: 'von Mises' },
        text: {
          es: 'Con los tres principales ya ordenados, la fórmula es directa. Fíjate en que el resultado (177.8 MPa) es **menor** que $\\sigma_1 - \\sigma_3 = 200$ MPa: von Mises casi siempre es menos conservador que Tresca.',
          en: 'With all three principals ordered, the formula is direct. Note the result (177.8 MPa) is **lower** than $\\sigma_1 - \\sigma_3 = 200$ MPa: von Mises is almost always less conservative than Tresca.',
        },
        tex: '\\sigma_{vm} = \\sqrt{\\tfrac{1}{2}\\left[(140-0)^2 + (0+60)^2 + (-60-140)^2\\right]} = \\sqrt{\\tfrac{19600+3600+40000}{2}} = 177.8\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Tresca', en: 'Tresca' },
        text: {
          es: 'Tresca es simplemente el rango de principales, y equivale a dos veces el cortante máximo.',
          en: 'Tresca is simply the range of the principals, and equals twice the maximum shear.',
        },
        tex: '\\sigma_T = \\sigma_1 - \\sigma_3 = 200\\ \\mathrm{MPa} = 2\\tau_{\\max}',
      },
      {
        title: { es: 'Factores de seguridad y lectura final', en: 'Factors of safety and the final reading' },
        text: {
          es: 'Según von Mises $n = 250/177.8 = 1.41$; según Tresca $n = 250/200 = 1.25$. La diferencia es del **12.5 %**, y Tresca siempre cae del lado seguro. Para una ménsula de acero dúctil usarías von Mises; si la pieza fuera un recipiente a presión bajo código ASME, usarías Tresca por obligación normativa, no por física.',
          en: 'By von Mises $n = 250/177.8 = 1.41$; by Tresca $n = 250/200 = 1.25$. The difference is **12.5 %**, and Tresca always lands on the safe side. For a ductile steel bracket you would use von Mises; if the part were an ASME-code pressure vessel you would use Tresca by regulation, not physics.',
        },
        tex: 'n_{vm} = 1.41 \\qquad n_{T} = 1.25',
      },
    ],
    answer: {
      es: '$\\sigma_1 = 140$ MPa, $\\sigma_2 = 0$, $\\sigma_3 = -60$ MPa, $\\theta_p = 18.4^\\circ$, $\\tau_{\\max} = 100$ MPa, $\\sigma_{vm} = 177.8$ MPa ($n = 1.41$), $\\sigma_T = 200$ MPa ($n = 1.25$).',
      en: '$\\sigma_1 = 140$ MPa, $\\sigma_2 = 0$, $\\sigma_3 = -60$ MPa, $\\theta_p = 18.4^\\circ$, $\\tau_{\\max} = 100$ MPa, $\\sigma_{vm} = 177.8$ MPa ($n = 1.41$), $\\sigma_T = 200$ MPa ($n = 1.25$).',
    },
    answerTex: '\\sigma_1 = 140\\ \\mathrm{MPa},\\ \\sigma_3 = -60\\ \\mathrm{MPa},\\ \\sigma_{vm} = 177.8\\ \\mathrm{MPa},\\ \\sigma_T = 200\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mech-hooke-3d',
    moduleId: 'mechanics',
    lessonId: 'hookes-law',
    kind: 'solved',
    difficulty: 'intermediate',
    minutes: 16,
    title: {
      es: 'Hooke generalizada: un bloque confinado lateralmente',
      en: 'Generalised Hooke: a laterally confined block',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un bloque cúbico de aluminio se aloja sin holgura dentro de una cavidad de acero muy rígida, que le impide expandirse en $x$ y en $y$ pero lo deja libre en $z$. Se aplica una compresión $\\sigma_{zz}$ sobre la cara superior. Calcula los esfuerzos laterales que aparecen, la deformación axial resultante y el módulo aparente del bloque confinado.',
          en: 'A cubic aluminium block sits with no clearance inside a very stiff steel cavity that prevents it from expanding along $x$ and $y$ but leaves it free along $z$. A compression $\\sigma_{zz}$ is applied on the top face. Find the lateral stresses that appear, the resulting axial strain, and the apparent modulus of the confined block.',
        },
      },
      {
        kind: 'callout',
        tone: 'key',
        text: {
          es: 'Este problema es la versión manual de lo que le pasa a cualquier material **cuasi-incompresible** metido en un modelo de elementos finitos. Hazlo una vez y entenderás de dónde sale el bloqueo volumétrico.',
          en: 'This problem is the hand-worked version of what happens to any **nearly incompressible** material inside a finite element model. Do it once and you will see where volumetric locking comes from.',
        },
      },
    ],
    given: [
      { sym: 'E', value: '69\\,\\text{GPa}', desc: { es: 'Módulo de Young del aluminio', en: 'Young’s modulus of the aluminium' } },
      { sym: '\\nu', value: '0.33', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' } },
      { sym: '\\sigma_{zz}', value: '-100\\,\\text{MPa}', desc: { es: 'Compresión axial aplicada', en: 'Applied axial compression' } },
      { sym: '\\varepsilon_{xx}, \\varepsilon_{yy}', value: '0', desc: { es: 'Confinamiento lateral total', en: 'Full lateral confinement' } },
    ],
    find: {
      es: '$\\sigma_{xx}$, $\\sigma_{yy}$, $\\varepsilon_{zz}$ y el módulo aparente $E^{*} = \\sigma_{zz}/\\varepsilon_{zz}$.',
      en: '$\\sigma_{xx}$, $\\sigma_{yy}$, $\\varepsilon_{zz}$ and the apparent modulus $E^{*} = \\sigma_{zz}/\\varepsilon_{zz}$.',
    },
    steps: [
      {
        title: { es: 'Plantear la condición de confinamiento', en: 'Write the confinement condition' },
        text: {
          es: 'El dato no es un esfuerzo lateral, es una **deformación** lateral nula. Por simetría, $\\sigma_{xx} = \\sigma_{yy} = \\sigma_{lat}$. Escribimos la ley de Hooke en $x$ e imponemos $\\varepsilon_{xx} = 0$.',
          en: 'The given quantity is not a lateral stress, it is a zero lateral **strain**. By symmetry, $\\sigma_{xx} = \\sigma_{yy} = \\sigma_{lat}$. Write Hooke’s law along $x$ and impose $\\varepsilon_{xx} = 0$.',
        },
        tex: '\\varepsilon_{xx} = \\frac{1}{E}\\left[\\sigma_{lat} - \\nu(\\sigma_{lat} + \\sigma_{zz})\\right] = 0',
      },
      {
        title: { es: 'Despejar el esfuerzo lateral', en: 'Solve for the lateral stress' },
        text: {
          es: 'El término $1/E$ se cancela porque el segundo miembro es cero: el esfuerzo lateral **no depende de la rigidez** del material, solo de $\\nu$. Es un resultado que sorprende la primera vez.',
          en: 'The $1/E$ cancels because the right-hand side is zero: the lateral stress **does not depend on the material’s stiffness**, only on $\\nu$. It surprises people the first time.',
        },
        tex: '\\sigma_{lat}(1-\\nu) = \\nu\\sigma_{zz} \\;\\Rightarrow\\; \\sigma_{lat} = \\frac{\\nu}{1-\\nu}\\,\\sigma_{zz} = \\frac{0.33}{0.67}(-100) = -49.3\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Interpretar el valor', en: 'Interpret the value' },
        text: {
          es: 'El bloque empuja contra las paredes con casi la mitad de la presión axial, sin que nadie haya aplicado nada en esa dirección. El factor $\\nu/(1-\\nu)$ se llama **coeficiente de empuje en reposo** en geotecnia, y vale 0.49 aquí. Para un caucho con $\\nu = 0.4999$ valdría 0.9998: la presión se transmite casi íntegra en todas direcciones, como en un fluido.',
          en: 'The block pushes against the walls with almost half the axial pressure, without anyone applying anything in that direction. The factor $\\nu/(1-\\nu)$ is called the **coefficient of earth pressure at rest** in geotechnics, and equals 0.49 here. For a rubber with $\\nu = 0.4999$ it would be 0.9998: pressure is transmitted almost undiminished in every direction, like a fluid.',
        },
      },
      {
        title: { es: 'Deformación axial', en: 'Axial strain' },
        text: {
          es: 'Ahora aplicamos Hooke en $z$, incluyendo el efecto Poisson de los dos esfuerzos laterales que acabamos de encontrar. Son compresivos, así que **se oponen** a la contracción axial.',
          en: 'Now apply Hooke along $z$, including the Poisson effect of the two lateral stresses we just found. They are compressive, so they **oppose** the axial contraction.',
        },
        tex: '\\varepsilon_{zz} = \\frac{1}{E}\\left[\\sigma_{zz} - \\nu(\\sigma_{xx}+\\sigma_{yy})\\right] = \\frac{-100 - 0.33(-98.6)}{69\\,000} = \\frac{-67.5}{69\\,000} = -9.78\\times10^{-4}',
      },
      {
        title: { es: 'Módulo aparente', en: 'Apparent modulus' },
        text: {
          es: 'El bloque confinado se comporta como si fuera un 48 % más rígido que el aluminio libre. Es el **módulo edométrico**, y su fórmula cerrada confirma el número.',
          en: 'The confined block behaves as if it were 48 % stiffer than free aluminium. This is the **oedometric modulus**, and its closed form confirms the number.',
        },
        tex: 'E^{*} = \\frac{\\sigma_{zz}}{\\varepsilon_{zz}} = 102.2\\ \\mathrm{GPa} = E\\,\\frac{1-\\nu}{(1+\\nu)(1-2\\nu)} = 69\\cdot 1.481',
      },
      {
        title: { es: 'La lección para el MEF', en: 'The lesson for FEM' },
        text: {
          es: 'Mira el denominador: $(1-2\\nu)$. Con $\\nu = 0.33$ el factor es 1.48, manejable. Con $\\nu = 0.49$ sube a 17. Con $\\nu = 0.4999$ llega a **1667**. Ese es exactamente el mecanismo del bloqueo volumétrico: cuando el material no puede cambiar de volumen, cualquier restricción cinemática — incluida la que impone un elemento lineal — lo vuelve artificialmente rígido. Es también la razón por la que [deformación plana no es lo mismo que esfuerzo plano](/learn/mechanics/plane-stress-strain): la deformación plana es un confinamiento.',
          en: 'Look at the denominator: $(1-2\\nu)$. With $\\nu = 0.33$ the factor is 1.48, manageable. With $\\nu = 0.49$ it rises to 17. With $\\nu = 0.4999$ it reaches **1667**. That is exactly the mechanism of volumetric locking: when a material cannot change volume, any kinematic restriction — including the one a linear element imposes — makes it artificially stiff. It is also why [plane strain is not the same as plane stress](/learn/mechanics/plane-stress-strain): plane strain *is* a confinement.',
        },
      },
    ],
    answer: {
      es: '$\\sigma_{xx} = \\sigma_{yy} = -49.3$ MPa, $\\varepsilon_{zz} = -9.78\\times10^{-4}$ (−0.098 %), $E^{*} = 102.2$ GPa, un 48 % por encima de $E$.',
      en: '$\\sigma_{xx} = \\sigma_{yy} = -49.3$ MPa, $\\varepsilon_{zz} = -9.78\\times10^{-4}$ (−0.098 %), $E^{*} = 102.2$ GPa, 48 % above $E$.',
    },
    answerTex: '\\sigma_{lat} = -49.3\\ \\mathrm{MPa}, \\quad \\varepsilon_{zz} = -9.78\\times10^{-4}, \\quad E^{*} = 102.2\\ \\mathrm{GPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mech-von-mises-vessel',
    moduleId: 'mechanics',
    lessonId: 'failure-criteria',
    kind: 'solved',
    difficulty: 'basic',
    minutes: 14,
    title: {
      es: 'Recipiente a presión: von Mises contra Tresca',
      en: 'Pressure vessel: von Mises versus Tresca',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Un recipiente cilíndrico de pared delgada está sometido a presión interna. Lejos de las tapas, el estado de esfuerzos es biaxial: circunferencial y longitudinal. Calcula ambos esfuerzos, evalúa los dos criterios de falla y decide la presión admisible con cada uno.',
          en: 'A thin-walled cylindrical vessel is under internal pressure. Far from the end caps, the stress state is biaxial: hoop and longitudinal. Compute both stresses, evaluate the two failure criteria, and decide the allowable pressure under each.',
        },
      },
      {
        kind: 'callout',
        tone: 'note',
        text: {
          es: 'Este es el caso donde las normas de recipientes a presión se juegan su margen. La diferencia entre los dos criterios aquí es del 15.5 % — la máxima posible — y es exactamente la razón por la que ASME VIII se escribió sobre Tresca.',
          en: 'This is the case where pressure-vessel codes spend their margin. The gap between the two criteria here is 15.5 % — the largest it can ever be — and it is exactly why ASME VIII was written on Tresca.',
        },
      },
    ],
    given: [
      { sym: 'p', value: '4\\,\\text{MPa}', desc: { es: 'Presión interna manométrica', en: 'Internal gauge pressure' } },
      { sym: 'D', value: '1.2\\,\\text{m}', desc: { es: 'Diámetro interior', en: 'Inside diameter' } },
      { sym: 't', value: '12\\,\\text{mm}', desc: { es: 'Espesor de pared', en: 'Wall thickness' } },
      { sym: '\\sigma_y', value: '345\\,\\text{MPa}', desc: { es: 'Límite elástico del acero', en: 'Yield strength of the steel' } },
    ],
    find: {
      es: 'Los esfuerzos circunferencial y longitudinal, $\\sigma_{vm}$, $\\sigma_T$, y el factor de seguridad según cada criterio.',
      en: 'The hoop and longitudinal stresses, $\\sigma_{vm}$, $\\sigma_T$, and the factor of safety under each criterion.',
    },
    steps: [
      {
        title: { es: 'Comprobar la hipótesis de pared delgada', en: 'Check the thin-wall assumption' },
        text: {
          es: 'La teoría de membrana exige $D/t > 20$. Aquí $1200/12 = 100$, de sobra. Si fuera menor, habría que usar la solución de Lamé para pared gruesa y el estado dejaría de ser biaxial.',
          en: 'Membrane theory needs $D/t > 20$. Here $1200/12 = 100$, comfortably. If it were lower you would need Lamé’s thick-wall solution and the state would stop being biaxial.',
        },
        tex: '\\frac{D}{t} = \\frac{1200}{12} = 100 \\;\\gg\\; 20 \\quad \\checkmark',
      },
      {
        title: { es: 'Esfuerzo circunferencial', en: 'Hoop stress' },
        text: {
          es: 'Del equilibrio de media sección longitudinal: la presión actúa sobre el área proyectada $D\\cdot L$ y la resisten dos espesores de pared.',
          en: 'From equilibrium of half a longitudinal section: pressure acts on the projected area $D\\cdot L$ and is resisted by two wall thicknesses.',
        },
        tex: '\\sigma_\\theta = \\frac{pD}{2t} = \\frac{4 \\times 1200}{2 \\times 12} = 200\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Esfuerzo longitudinal', en: 'Longitudinal stress' },
        text: {
          es: 'Del equilibrio de una tapa: la presión empuja sobre $\\pi D^2/4$ y la resiste el anillo de pared $\\pi D t$. Sale exactamente la mitad del circunferencial — por eso los cilindros revientan por una grieta **longitudinal**, no anular.',
          en: 'From equilibrium of one cap: pressure pushes on $\\pi D^2/4$ and is resisted by the wall ring $\\pi D t$. It comes out exactly half the hoop stress — which is why cylinders burst along a **longitudinal** crack, not a circumferential one.',
        },
        tex: '\\sigma_L = \\frac{pD}{4t} = 100\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Los tres esfuerzos principales', en: 'The three principal stresses' },
        text: {
          es: 'Las direcciones circunferencial, longitudinal y radial son principales por simetría. En pared delgada el esfuerzo radial va de $-p$ en la cara interior a 0 en la exterior, y se desprecia frente a 200 MPa.',
          en: 'Hoop, longitudinal and radial directions are principal by symmetry. In a thin wall the radial stress goes from $-p$ on the inside to 0 on the outside, and is negligible next to 200 MPa.',
        },
        tex: '\\sigma_1 = 200, \\quad \\sigma_2 = 100, \\quad \\sigma_3 \\approx 0 \\ \\mathrm{MPa}',
      },
      {
        title: { es: 'von Mises', en: 'von Mises' },
        text: {
          es: 'Sustituyendo directamente. El resultado es $\\sqrt{3}/2$ veces el circunferencial: en un cilindro a presión, von Mises siempre vale $0.866\\,\\sigma_\\theta$.',
          en: 'Substituting directly. The result is $\\sqrt{3}/2$ times the hoop stress: in a pressurised cylinder, von Mises always equals $0.866\\,\\sigma_\\theta$.',
        },
        tex: '\\sigma_{vm} = \\sqrt{\\tfrac{1}{2}\\left[(200-100)^2+(100-0)^2+(0-200)^2\\right]} = \\sqrt{30\\,000} = 173.2\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Tresca', en: 'Tresca' },
        text: {
          es: 'El rango entre el mayor y el menor principal. Tresca ignora $\\sigma_2 = 100$ MPa por completo, y por eso sale más alto.',
          en: 'The range between the largest and smallest principal. Tresca ignores $\\sigma_2 = 100$ MPa entirely, which is why it comes out higher.',
        },
        tex: '\\sigma_T = \\sigma_1 - \\sigma_3 = 200 - 0 = 200\\ \\mathrm{MPa}',
      },
      {
        title: { es: 'Factores de seguridad y presión admisible', en: 'Factors of safety and allowable pressure' },
        text: {
          es: 'La diferencia es del 15.5 % en el factor de seguridad, el máximo teórico entre ambos criterios. Traducido a presión: con von Mises el recipiente aguantaría 7.97 MPa antes de fluir; con Tresca, 6.90 MPa. Más de una tonelada de margen en una brida, decidida por una hipótesis de laboratorio del siglo XIX.',
          en: 'The gap is 15.5 % in the factor of safety, the theoretical maximum between the two criteria. Translated into pressure: by von Mises the vessel would reach 7.97 MPa before yielding; by Tresca, 6.90 MPa. More than a tonne of margin on a flange, decided by a nineteenth-century laboratory hypothesis.',
        },
        tex: 'n_{vm} = \\frac{345}{173.2} = 1.99 \\qquad n_{T} = \\frac{345}{200} = 1.73',
      },
      {
        title: { es: 'Qué harías en la práctica', en: 'What you would do in practice' },
        text: {
          es: 'Si el recipiente se certifica bajo código, usas Tresca porque la norma lo exige. Si estás dimensionando un depósito no reglado, von Mises describe mejor la física del acero dúctil. En ningún caso mezcles: elige un criterio y mantenlo coherente con el factor de seguridad que estés aplicando.',
          en: 'If the vessel is certified to a code, you use Tresca because the code demands it. If you are sizing an unregulated tank, von Mises describes ductile steel better. Never mix: pick one criterion and keep it consistent with the safety factor you are applying.',
        },
      },
    ],
    answer: {
      es: '$\\sigma_\\theta = 200$ MPa, $\\sigma_L = 100$ MPa, $\\sigma_{vm} = 173.2$ MPa ($n = 1.99$), $\\sigma_T = 200$ MPa ($n = 1.73$). Tresca es un 15.5 % más conservador.',
      en: '$\\sigma_\\theta = 200$ MPa, $\\sigma_L = 100$ MPa, $\\sigma_{vm} = 173.2$ MPa ($n = 1.99$), $\\sigma_T = 200$ MPa ($n = 1.73$). Tresca is 15.5 % more conservative.',
    },
    answerTex: '\\sigma_\\theta = 200\\ \\mathrm{MPa}, \\quad \\sigma_{vm} = 173.2\\ \\mathrm{MPa}, \\quad \\sigma_T = 200\\ \\mathrm{MPa}',
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mech-plane-choice',
    moduleId: 'mechanics',
    lessonId: 'plane-stress-strain',
    kind: 'proposed',
    difficulty: 'basic',
    minutes: 12,
    title: {
      es: 'Elegir la idealización 2D correcta',
      en: 'Choosing the right 2-D idealisation',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Para cada una de las situaciones siguientes, decide si corresponde esfuerzo plano, deformación plana, axisimetría o un modelo tridimensional completo. Justifica con una frase y, cuando elijas una idealización plana, di qué componente fuera del plano es nula y cuál no lo es.',
          en: 'For each of the following, decide whether plane stress, plane strain, axisymmetry or a full three-dimensional model applies. Justify in one sentence and, when you pick a plane idealisation, say which out-of-plane component vanishes and which one does not.',
        },
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { es: 'Una chapa de 3 mm con un agujero central, traccionada en su plano.', en: 'A 3 mm plate with a central hole, loaded in tension in its plane.' },
          { es: 'La sección transversal de una presa de gravedad de hormigón de 300 m de longitud.', en: 'The cross-section of a 300 m long concrete gravity dam.' },
          { es: 'Una tubería de pared gruesa muy larga sometida a presión interna.', en: 'A very long thick-walled pipe under internal pressure.' },
          { es: 'Una brida circular con ocho agujeros para tornillos, apretada uniformemente.', en: 'A circular flange with eight bolt holes, uniformly tightened.' },
          { es: 'Un rodillo de acero apoyado sobre una placa plana, ambos muy largos (contacto hertziano).', en: 'A steel roller resting on a flat plate, both very long (Hertzian contact).' },
          { es: 'Una probeta cilíndrica de tracción con una entalla anular en el centro.', en: 'A cylindrical tensile specimen with a circumferential notch at mid-length.' },
          { es: 'Una ménsula soldada en L, de 10 mm de espesor, cargada perpendicularmente a su plano.', en: 'A welded L-bracket, 10 mm thick, loaded perpendicular to its plane.' },
        ],
      },
    ],
    find: {
      es: 'La idealización adecuada para cada caso, con su justificación y las componentes fuera del plano.',
      en: 'The right idealisation for each case, with justification and the out-of-plane components.',
    },
    hints: [
      {
        es: 'Empieza siempre preguntando si la geometría **y las cargas** son de revolución. La axisimetría es la más barata de las tres, pero es la que más fácilmente se rompe: basta un agujero de tornillo.',
        en: 'Always start by asking whether the geometry **and the loads** are of revolution. Axisymmetry is the cheapest of the three, but also the easiest to break: one bolt hole is enough.',
      },
      {
        es: 'Para distinguir las dos idealizaciones planas, pregúntate si la tercera dimensión es un espesor que puede **adelgazar libremente** o material que **continúa** e impide el movimiento.',
        en: 'To tell the two plane idealisations apart, ask whether the third dimension is a thickness free to **thin down**, or material that **continues** and blocks the motion.',
      },
      {
        es: 'Cuidado con la dirección de la carga: una idealización plana exige que la carga esté contenida en el plano de la malla. Una carga perpendicular al plano no es un problema plano, es flexión de placa.',
        en: 'Watch the load direction: a plane idealisation requires the load to lie in the mesh plane. A load perpendicular to the plane is not a plane problem — it is plate bending.',
      },
      {
        es: 'El contacto hertziano entre cilindros largos es el ejemplo canónico de un caso en el que el confinamiento es real: el material adyacente a lo largo del eje sí impide la deformación longitudinal.',
        en: 'Hertzian contact between long cylinders is the canonical case where the confinement is genuine: the adjacent material along the axis really does prevent longitudinal strain.',
      },
    ],
    answer: {
      es: '**1. Esfuerzo plano** — espesor pequeño y libre; $\\sigma_{zz}=0$ pero $\\varepsilon_{zz}\\ne0$ (adelgaza junto al agujero). **2. Deformación plana** — larga y de sección constante; $\\varepsilon_{zz}=0$ pero $\\sigma_{zz}=\\nu(\\sigma_{xx}+\\sigma_{yy})\\ne0$. Vale en el centro, no junto a los estribos. **3. Deformación plana** o axisimétrica con deformación plana impuesta; es el problema clásico de Lamé. **4. 3D** — los ocho agujeros rompen la revolución; solo sería axisimétrico si el apriete fuera una presión uniforme continua y no hubiera agujeros. **5. Deformación plana** — el caso canónico del contacto de rodillos largos; el confinamiento longitudinal es real. **6. Axisimétrico** — geometría y carga de revolución; además permite mallar finísimo el fondo de la entalla a un costo ridículo. **7. Ninguna de las tres: 3D** (o cáscara) — la carga es perpendicular al plano de la chapa, luego es un problema de flexión de placa, no un estado plano. El criterio general: **la idealización plana exige que la geometría, la carga y la restricción cumplan la hipótesis a la vez, no solo la geometría.**',
      en: '**1. Plane stress** — small, free thickness; $\\sigma_{zz}=0$ but $\\varepsilon_{zz}\\ne0$ (it thins next to the hole). **2. Plane strain** — long with constant section; $\\varepsilon_{zz}=0$ but $\\sigma_{zz}=\\nu(\\sigma_{xx}+\\sigma_{yy})\\ne0$. Valid at midspan, not beside the abutments. **3. Plane strain**, or axisymmetric with plane strain imposed; it is the classic Lamé problem. **4. 3-D** — the eight holes break the revolution; it would only be axisymmetric if the tightening were a continuous uniform pressure and the holes were absent. **5. Plane strain** — the canonical long-roller contact case; the longitudinal confinement is genuine. **6. Axisymmetric** — geometry and load of revolution; it also lets you mesh the notch root extremely finely for almost nothing. **7. None of the three: 3-D** (or shell) — the load is perpendicular to the sheet plane, so it is a plate bending problem, not a plane state. The general rule: **a plane idealisation requires geometry, loading and restraint to satisfy the assumption together, not geometry alone.**',
    },
  },

  // -------------------------------------------------------------------------
  {
    id: 'ex-mech-strain-rosette',
    moduleId: 'mechanics',
    lessonId: 'strain-tensor',
    kind: 'proposed',
    difficulty: 'advanced',
    minutes: 22,
    title: {
      es: 'De una roseta de galgas al esfuerzo de von Mises',
      en: 'From a strain gauge rosette to von Mises stress',
    },
    statement: [
      {
        kind: 'p',
        text: {
          es: 'Validando un modelo de elementos finitos, pegas una roseta rectangular de tres galgas (0°, 45° y 90°) sobre la superficie libre de una ménsula de acero y mides las deformaciones que se indican abajo. El MEF predice en ese punto $\\sigma_{vm} = 168$ MPa. Comprueba si el modelo está validado.',
          en: 'Validating a finite element model, you bond a rectangular three-gauge rosette (0°, 45° and 90°) on the free surface of a steel bracket and measure the strains listed below. FEM predicts $\\sigma_{vm} = 168$ MPa at that point. Check whether the model is validated.',
        },
      },
      {
        kind: 'callout',
        tone: 'warning',
        text: {
          es: 'Dos trampas en este ejercicio. La primera: la galga a 45° **no** mide $\\gamma_{xy}$ directamente. La segunda: una superficie libre está en **esfuerzo plano**, no en deformación plana — la galga mide $\\varepsilon_{xx}$ y $\\varepsilon_{yy}$, pero $\\varepsilon_{zz}\\ne 0$ y no puedes ignorarlo al convertir a esfuerzos.',
          en: 'Two traps here. First: the 45° gauge does **not** measure $\\gamma_{xy}$ directly. Second: a free surface is in **plane stress**, not plane strain — the rosette measures $\\varepsilon_{xx}$ and $\\varepsilon_{yy}$, but $\\varepsilon_{zz}\\ne 0$ and you cannot ignore it when converting to stresses.',
        },
      },
    ],
    given: [
      { sym: '\\varepsilon_a', value: '620\\,\\mu\\varepsilon', desc: { es: 'Galga a 0°', en: 'Gauge at 0°' } },
      { sym: '\\varepsilon_b', value: '240\\,\\mu\\varepsilon', desc: { es: 'Galga a 45°', en: 'Gauge at 45°' } },
      { sym: '\\varepsilon_c', value: '-180\\,\\mu\\varepsilon', desc: { es: 'Galga a 90°', en: 'Gauge at 90°' } },
      { sym: 'E', value: '200\\,\\text{GPa}', desc: { es: 'Módulo de Young', en: 'Young’s modulus' } },
      { sym: '\\nu', value: '0.3', desc: { es: 'Coeficiente de Poisson', en: 'Poisson’s ratio' } },
    ],
    find: {
      es: '$\\gamma_{xy}$, las deformaciones principales, los esfuerzos principales, $\\sigma_{vm}$ medido, y el error del modelo.',
      en: '$\\gamma_{xy}$, the principal strains, the principal stresses, the measured $\\sigma_{vm}$, and the model error.',
    },
    hints: [
      {
        es: 'La transformación de deformación a un ángulo $\\theta$ es $\\varepsilon_\\theta = \\varepsilon_{xx}\\cos^2\\theta + \\varepsilon_{yy}\\sin^2\\theta + \\gamma_{xy}\\sin\\theta\\cos\\theta$. Aplícala a $\\theta = 45^\\circ$ y despeja $\\gamma_{xy}$.',
        en: 'The strain transformation at angle $\\theta$ is $\\varepsilon_\\theta = \\varepsilon_{xx}\\cos^2\\theta + \\varepsilon_{yy}\\sin^2\\theta + \\gamma_{xy}\\sin\\theta\\cos\\theta$. Apply it at $\\theta = 45^\\circ$ and solve for $\\gamma_{xy}$.',
      },
      {
        es: 'Con $\\theta = 45^\\circ$ los tres cosenos valen $1/2$, así que la relación se reduce a $\\gamma_{xy} = 2\\varepsilon_b - (\\varepsilon_a + \\varepsilon_c)$. Es la fórmula estándar de la roseta rectangular.',
        en: 'At $\\theta = 45^\\circ$ all three cosine terms equal $1/2$, so the relation reduces to $\\gamma_{xy} = 2\\varepsilon_b - (\\varepsilon_a + \\varepsilon_c)$. It is the standard rectangular-rosette formula.',
      },
      {
        es: 'Las deformaciones principales se obtienen igual que los esfuerzos: centro $\\pm$ radio, pero con $\\gamma/2$ en el eje vertical del círculo de Mohr de deformaciones. Ése es el factor 2 de la sesión.',
        en: 'Principal strains follow the same pattern as stresses: centre $\\pm$ radius, but with $\\gamma/2$ on the vertical axis of the strain Mohr circle. That is the factor of 2 from the session.',
      },
      {
        es: 'Para pasar a esfuerzos usa la matriz de **esfuerzo plano**: $\\sigma_1 = \\frac{E}{1-\\nu^2}(\\varepsilon_1 + \\nu\\varepsilon_2)$ y su simétrica. Con $\\sigma_3 = 0$, calcula von Mises con los tres principales ordenados.',
        en: 'To get stresses use the **plane stress** matrix: $\\sigma_1 = \\frac{E}{1-\\nu^2}(\\varepsilon_1 + \\nu\\varepsilon_2)$ and its mirror. With $\\sigma_3 = 0$, compute von Mises from all three ordered principals.',
      },
    ],
    answer: {
      es: '$\\gamma_{xy} = 2(240) - (620 - 180) = 40\\,\\mu\\varepsilon$. Centro de deformaciones $= 220\\,\\mu\\varepsilon$, radio $= \\sqrt{400^2 + 20^2} = 400.5\\,\\mu\\varepsilon$, luego $\\varepsilon_1 = 620.5$ y $\\varepsilon_2 = -180.5\\,\\mu\\varepsilon$ (prácticamente los valores de las galgas: la roseta estaba casi alineada con los ejes principales, $\\theta_p = 1.4^\\circ$). Esfuerzos: $\\sigma_1 = \\frac{200\\,000}{0.91}(620.5 - 54.2)\\times10^{-6} = 124.5$ MPa y $\\sigma_2 = \\frac{200\\,000}{0.91}(-180.5 + 186.2)\\times10^{-6} = 1.3$ MPa, con $\\sigma_3 = 0$. De ahí $\\sigma_{vm} = 123.9$ MPa. El MEF predice 168 MPa: un error del **+36 %**, demasiado para considerar validado el modelo. Las causas habituales, en orden de probabilidad: condiciones de frontera demasiado rígidas (un empotramiento total donde hay un atornillado real), la carga aplicada no coincide con la del ensayo, o la galga no está exactamente donde se leyó el resultado en el modelo — en un gradiente fuerte, 3 mm de desplazamiento del punto de lectura explican fácilmente un 30 %.',
      en: '$\\gamma_{xy} = 2(240) - (620 - 180) = 40\\,\\mu\\varepsilon$. Strain centre $= 220\\,\\mu\\varepsilon$, radius $= \\sqrt{400^2 + 20^2} = 400.5\\,\\mu\\varepsilon$, hence $\\varepsilon_1 = 620.5$ and $\\varepsilon_2 = -180.5\\,\\mu\\varepsilon$ (essentially the gauge readings: the rosette was almost aligned with the principal axes, $\\theta_p = 1.4^\\circ$). Stresses: $\\sigma_1 = \\frac{200\\,000}{0.91}(620.5 - 54.2)\\times10^{-6} = 124.5$ MPa and $\\sigma_2 = \\frac{200\\,000}{0.91}(-180.5 + 186.2)\\times10^{-6} = 1.3$ MPa, with $\\sigma_3 = 0$. Therefore $\\sigma_{vm} = 123.9$ MPa. FEM predicts 168 MPa: a **+36 %** error, too large to call the model validated. The usual causes, in order of likelihood: over-stiff boundary conditions (a full fixed support where the real joint is bolted), applied load not matching the test, or the gauge not sitting exactly where the result was probed in the model — in a steep gradient, moving the probe 3 mm easily explains 30 %.',
    },
  },
]
