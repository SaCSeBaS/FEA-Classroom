import type { Localized } from '@/content/types'

/**
 * UI strings — Course path UI: track labels, module pages, lesson hook/recap/deepen, video player, home.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'course.title'`). Both languages are required.
 */
export const courseUi = {
  // --- tracks -------------------------------------------------------------
  'course.track.course': { es: 'Curso', en: 'Course' },
  'course.track.reference': { es: 'Referencia avanzada', en: 'Advanced reference' },
  'course.reference.title': { es: 'Referencia avanzada', en: 'Advanced reference' },
  'course.reference.intro': {
    es: 'Trece módulos de consulta para profundizar cuando un tema del curso te pida más: no forman parte de la ruta guiada y puedes abrirlos en cualquier orden.',
    en: 'Thirteen in-depth modules to consult when a course topic leaves you wanting more: they are not part of the guided path and you can open them in any order.',
  },
  'course.reference.count': { es: '{n} módulos', en: '{n} modules' },
  'course.reference.badge': { es: 'Referencia avanzada', en: 'Advanced reference' },
  'course.reference.backToCourse': { es: 'Volver al curso guiado', en: 'Back to the guided course' },

  // --- /learn -------------------------------------------------------------
  'course.index.intro': {
    es: 'El curso guiado tiene **8 módulos**. Síguelos en orden: cada uno termina con un criterio de logro que puedes comprobar tú mismo antes de pasar al siguiente.',
    en: 'The guided course has **8 modules**. Follow them in order: each one ends with an achievement criterion you can check for yourself before moving on.',
  },
  'course.index.startHere': { es: 'Empezar por el Módulo 1', en: 'Start with Module 1' },
  'course.index.continue': { es: 'Continuar el curso', en: 'Continue the course' },
  'course.index.courseHeading': { es: 'Módulos del curso', en: 'Course modules' },
  'course.module.criterion': { es: 'Criterio de logro', en: 'Achievement criterion' },
  'course.module.competencies': { es: 'Competencias', en: 'Competencies' },
  'course.module.hasVideo': { es: 'Incluye video', en: 'Includes a video' },
  'course.module.lessonsCount': { es: '{n} sesiones', en: '{n} lessons' },
  'course.module.lessonsCountOne': { es: '1 sesión', en: '1 lesson' },
  'course.module.minutesTotal': { es: '{n} min en total', en: '{n} min in total' },
  'course.module.progress': { es: 'Completadas: {done} de {total}', en: 'Completed: {done} of {total}' },
  'course.module.open': { es: 'Abrir el módulo', en: 'Open the module' },
  'course.module.start': { es: 'Empezar', en: 'Start' },
  'course.module.resume': { es: 'Continuar', en: 'Continue' },
  'course.module.review': { es: 'Repasar', en: 'Review' },
  'course.module.lessonsHeading': { es: 'Sesiones del módulo', en: 'Lessons in this module' },
  'course.module.videoHeading': { es: 'Video del módulo', en: 'Module video' },
  'course.module.practice': { es: 'Practica y evalúate', en: 'Practise and assess yourself' },
  'course.module.exercises': { es: 'Ejercicios del módulo', en: 'Exercises for this module' },
  'course.module.exercisesCount': { es: '{n} ejercicios', en: '{n} exercises' },
  'course.module.exercisesNone': { es: 'Ver el banco de ejercicios', en: 'Browse the exercise bank' },
  'course.module.selfAssessment': { es: 'Autoevaluación del módulo', en: 'Module self-assessment' },
  'course.module.selfAssessmentDesc': {
    es: 'Preguntas con explicación para comprobar el criterio de logro.',
    en: 'Questions with explanations to check the achievement criterion.',
  },
  'course.module.next': { es: 'Módulo siguiente', en: 'Next module' },
  'course.module.prev': { es: 'Módulo anterior', en: 'Previous module' },

  // --- competencies (report §02) -------------------------------------------
  'course.comp.C1': { es: 'Comprender', en: 'Understand' },
  'course.comp.C2': { es: 'Modelar', en: 'Model' },
  'course.comp.C3': { es: 'Simular', en: 'Simulate' },
  'course.comp.C4': { es: 'Verificar', en: 'Verify' },
  'course.comp.C5': { es: 'Decidir', en: 'Decide' },
  'course.comp.C1.desc': {
    es: 'Explicar nodos, elementos, grados de libertad, rigidez y aproximación.',
    en: 'Explain nodes, elements, degrees of freedom, stiffness and approximation.',
  },
  'course.comp.C2.desc': {
    es: 'Elegir geometría idealizada, material, elementos y condiciones de contorno.',
    en: 'Choose the idealised geometry, material, elements and boundary conditions.',
  },
  'course.comp.C3.desc': {
    es: 'Construir y resolver un estudio en SOLIDWORKS con parámetros trazables.',
    en: 'Build and solve a SOLIDWORKS study with traceable parameters.',
  },
  'course.comp.C4.desc': {
    es: 'Contrastar equilibrio, convergencia y una referencia independiente.',
    en: 'Check equilibrium, convergence and an independent reference.',
  },
  'course.comp.C5.desc': {
    es: 'Interpretar resultados, incertidumbre y límites, y proponer mejoras.',
    en: 'Interpret results, uncertainty and limits, and propose improvements.',
  },

  // --- lesson page ----------------------------------------------------------
  'course.lesson.breadcrumb': { es: 'Ruta de navegación', en: 'Breadcrumb' },
  'course.lesson.pager': { es: 'Sesión anterior y siguiente', en: 'Previous and next lesson' },
  'course.lesson.hook': { es: 'Para pensar antes de empezar', en: 'Think about this first' },
  'course.lesson.prerequisites': { es: 'Antes de empezar, conviene que sepas', en: 'Before you start, you should know' },
  'course.lesson.recap': { es: 'Síntesis', en: 'Recap' },
  'course.lesson.recapHint': { es: 'Repaso rápido de lo esencial', en: 'A quick review of the essentials' },
  'course.lesson.deepen': { es: 'Para profundizar', en: 'Go deeper' },
  'course.lesson.deepenHint': {
    es: 'Sesiones de la referencia avanzada que amplían este tema.',
    en: 'Advanced-reference lessons that expand on this topic.',
  },
  'course.lesson.endTitle': { es: 'Has terminado el curso guiado', en: 'You have finished the guided course' },
  'course.lesson.endDesc': {
    es: 'El último hito es la evaluación: comprueba los criterios de logro de los 8 módulos.',
    en: 'The last milestone is the assessment: check the achievement criteria of all 8 modules.',
  },
  'course.lesson.endCta': { es: 'Ir a la evaluación', en: 'Go to the assessment' },

  // --- video ----------------------------------------------------------------
  'course.video.play': { es: 'Reproducir el video', en: 'Play the video' },
  'course.video.playLabel': { es: 'Reproducir el video: {title}', en: 'Play the video: {title}' },
  'course.video.thirdParty': { es: 'Video de terceros', en: 'Third-party video' },
  'course.video.openOnYoutube': { es: 'Ver en YouTube', en: 'Watch on YouTube' },
  'course.video.newTab': { es: '(se abre en una pestaña nueva)', en: '(opens in a new tab)' },
  'course.video.watchFor': { es: 'Qué observar', en: 'What to watch for' },
  'course.video.langOther.en': {
    es: 'Video en inglés · activa los subtítulos en YouTube si los necesitas',
    en: 'Video in English · turn on YouTube captions if you need them',
  },
  'course.video.langOther.es': {
    es: 'Video en español · activa los subtítulos en YouTube si los necesitas',
    en: 'Video in Spanish · turn on YouTube captions if you need them',
  },
  'course.video.privacy': {
    es: 'Nada se carga desde YouTube hasta que pulsas reproducir.',
    en: 'Nothing loads from YouTube until you press play.',
  },
  'course.video.offline': {
    es: 'Sin conexión no se puede reproducir el video. Lo esencial está en el texto de abajo; vuelve a intentarlo cuando tengas señal.',
    en: 'The video can’t play while you are offline. The essentials are in the text below; try again once you have a signal.',
  },
  'course.video.retry': { es: 'Reintentar', en: 'Try again' },
  'course.video.iframeTitle': { es: 'Video de YouTube: {title}', en: 'YouTube video: {title}' },

  // --- home -----------------------------------------------------------------
  'course.home.entryTitle': { es: 'Accesos directos', en: 'Quick access' },
  'course.home.entry.labs': {
    es: 'Calculadoras interactivas para ver cómo responde un modelo.',
    en: 'Interactive calculators to see how a model responds.',
  },
  'course.home.entry.verification': {
    es: 'Problemas de referencia y listas de control para confiar en un resultado.',
    en: 'Benchmarks and checklists to trust a result.',
  },
  'course.home.entry.evaluation': {
    es: 'Autoevaluación por módulo con explicación de cada respuesta.',
    en: 'Per-module self-assessment with every answer explained.',
  },
  'course.home.entry.reference': {
    es: 'Trece módulos en profundidad para consultar cuando lo necesites.',
    en: 'Thirteen in-depth modules to consult whenever you need them.',
  },
  'course.home.modulesHint': {
    es: 'Ocho módulos en orden: de la idea del MEF y el cálculo a mano de una barra a tu primera simulación en SOLIDWORKS, con idealización, materiales y cargas.',
    en: 'Eight modules in order: from the idea of FEM and a hand-solved bar to your first SOLIDWORKS simulation, with idealization, materials and loads.',
  },
  'course.home.referenceDone': {
    es: 'Referencia avanzada: {n} completadas',
    en: 'Advanced reference: {n} completed',
  },
  'course.home.resumeLabel': { es: 'Última sesión abierta', en: 'Last lesson opened' },

  // --- header ---------------------------------------------------------------
  'course.nav.more': { es: 'Más', en: 'More' },
  'course.nav.moreLabel': { es: 'Más secciones', en: 'More sections' },
  'course.nav.mainGroup': { es: 'Ruta principal', en: 'Main path' },
  'course.nav.consultGroup': { es: 'Consulta', en: 'Look-up' },
  'course.nav.otherGroup': { es: 'Tu aula', en: 'Your classroom' },
  'course.nav.skip': { es: 'Saltar al contenido', en: 'Skip to content' },

  // --- filters --------------------------------------------------------------
  'course.filter.module': { es: 'Filtrar por módulo', en: 'Filter by module' },
  'course.filter.moduleQuery': {
    es: 'Mostrando los ejercicios de {module}.',
    en: 'Showing the exercises for {module}.',
  },
  'course.filter.clear': { es: 'Ver todos', en: 'Show all' },
} satisfies Record<string, Localized>
