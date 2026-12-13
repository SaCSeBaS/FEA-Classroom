import type { Localized } from '@/content/types'
import { courseUi } from '@/features/course/strings'
import { labsUi } from '@/features/labs/strings'
import { quizUi } from '@/features/quiz/strings'
import { verificationUi } from '@/features/verification/strings'
import { swUi } from '@/components/content/swStrings'

/**
 * UI chrome strings. Course *content* is not here - it lives beside the content
 * itself as `Localized` fields, so a lesson and its translation never drift apart.
 */
export const ui = {
  ...courseUi,
  ...labsUi,
  ...quizUi,
  ...verificationUi,
  ...swUi,

  // --- app ---------------------------------------------------------------
  'app.name': { en: 'FEA Classroom', es: 'Aula FEA' },
  'app.title': {
    en: 'Simulation & Finite Element Analysis',
    es: 'Simulación y Análisis de Elementos Finitos',
  },
  'app.tagline': {
    en: 'A guided 8-module course for your first finite element class with SOLIDWORKS Simulation - plus labs, verification, worked exercises, a formulary and an AI tutor.',
    es: 'Un curso guiado de 8 módulos para tu primer curso de elementos finitos con SOLIDWORKS Simulation - con laboratorio, verificación, ejercicios resueltos, formulario y un tutor con IA.',
  },

  // --- navigation --------------------------------------------------------
  'nav.home': { en: 'Home', es: 'Inicio' },
  'nav.learn': { en: 'Course', es: 'Curso' },
  'nav.analysis': { en: 'Analysis types', es: 'Tipos de análisis' },
  'nav.exercises': { en: 'Exercises', es: 'Ejercicios' },
  'nav.equations': { en: 'Formulary', es: 'Formulario' },
  'nav.library': { en: 'Library', es: 'Biblioteca' },
  'nav.glossary': { en: 'Glossary', es: 'Glosario' },
  'nav.labs': { en: 'Labs', es: 'Laboratorio' },
  'nav.verification': { en: 'Verification', es: 'Verificación' },
  'nav.evaluation': { en: 'Assessment', es: 'Evaluación' },
  'nav.tutor': { en: 'AI Tutor', es: 'Tutor IA' },
  'nav.settings': { en: 'Settings', es: 'Ajustes' },
  'nav.menu': { en: 'Menu', es: 'Menú' },
  'nav.close': { en: 'Close', es: 'Cerrar' },
  'nav.open': { en: 'Open navigation', es: 'Abrir navegación' },
  'nav.sections': { en: 'Sections', es: 'Secciones' },

  // --- actions -----------------------------------------------------------
  'action.search': { en: 'Search', es: 'Buscar' },
  'action.searchPlaceholder': {
    en: 'Search lessons, equations, exercises…',
    es: 'Buscar sesiones, ecuaciones, ejercicios…',
  },
  'action.start': { en: 'Start the course', es: 'Comenzar el curso' },
  'action.continue': { en: 'Continue where you left off', es: 'Continuar donde lo dejaste' },
  'action.resume': { en: 'Resume', es: 'Retomar' },
  'action.next': { en: 'Next', es: 'Siguiente' },
  'action.previous': { en: 'Previous', es: 'Anterior' },
  'action.markComplete': { en: 'Mark as complete', es: 'Marcar como completada' },
  'action.completed': { en: 'Completed', es: 'Completada' },
  'action.askTutor': { en: 'Ask the tutor', es: 'Preguntar al tutor' },
  'action.askAboutThis': { en: 'Ask the tutor about this', es: 'Preguntar al tutor sobre esto' },
  'action.copy': { en: 'Copy', es: 'Copiar' },
  'action.copied': { en: 'Copied', es: 'Copiado' },
  'action.clear': { en: 'Clear', es: 'Limpiar' },
  'action.reset': { en: 'Reset', es: 'Restablecer' },
  'action.install': { en: 'Install app', es: 'Instalar app' },
  'action.dismiss': { en: 'Dismiss', es: 'Descartar' },
  'action.retry': { en: 'Retry', es: 'Reintentar' },
  'action.save': { en: 'Save', es: 'Guardar' },
  'action.showAll': { en: 'Show all', es: 'Ver todo' },
  'action.back': { en: 'Back', es: 'Volver' },
  'action.download': { en: 'Download', es: 'Descargar' },
  'action.open': { en: 'Open', es: 'Abrir' },

  // --- home --------------------------------------------------------------
  'home.heroKicker': { en: 'Virtual classroom', es: 'Aula virtual' },
  'home.progressTitle': { en: 'Your progress', es: 'Tu progreso' },
  'home.lessonsDone': { en: '{done} of {total} lessons', es: '{done} de {total} sesiones' },
  'home.exercisesDone': {
    en: '{done} of {total} exercises',
    es: '{done} de {total} ejercicios',
  },
  'home.noProgress': {
    en: 'You haven’t started yet. Module 1 is a good place to begin.',
    es: 'Aún no has comenzado. El Módulo 1 es un buen punto de partida.',
  },
  'home.whatsInside': { en: 'What’s inside', es: 'Qué incluye' },
  'home.modulesTitle': { en: 'The 8 course modules', es: 'Los 8 módulos del curso' },
  'home.offlineReady': { en: 'Works offline', es: 'Funciona sin conexión' },
  'home.offlineReadyDesc': {
    en: 'Install it once and the whole course travels with you - no signal required (the YouTube videos are the only part that needs a connection).',
    es: 'Instálala una vez y el curso completo viaja contigo - sin necesidad de señal (solo los videos de YouTube necesitan conexión).',
  },

  // --- learn -------------------------------------------------------------
  'learn.title': { en: 'The course', es: 'El curso' },
  'learn.subtitle': {
    en: 'Eight guided modules that take you from “what is the finite element method?” to a first SOLIDWORKS simulation you can defend - with an advanced reference for when you want to go further.',
    es: 'Ocho módulos guiados que te llevan desde “¿qué es el método de elementos finitos?” hasta una primera simulación en SOLIDWORKS que puedas defender, con una referencia avanzada para cuando quieras ir más allá.',
  },
  'learn.module': { en: 'Module', es: 'Módulo' },
  'learn.lesson': { en: 'Lesson', es: 'Sesión' },
  'learn.lessons': { en: 'lessons', es: 'sesiones' },
  'learn.minutes': { en: 'min', es: 'min' },
  'learn.objectives': { en: 'What you’ll learn', es: 'Lo que aprenderás' },
  'learn.keyTerms': { en: 'Key terms', es: 'Términos clave' },
  'learn.relatedExercises': { en: 'Practise this', es: 'Practica esto' },
  'learn.inThisModule': { en: 'In this module', es: 'En este módulo' },
  'learn.allModules': { en: 'All modules', es: 'Todos los módulos' },
  'learn.endOfCourse': { en: 'End of the course', es: 'Fin del curso' },
  'learn.endOfCourseDesc': {
    en: 'You’ve reached the last lesson. Try the exercises next.',
    es: 'Has llegado a la última sesión. Continúa con los ejercicios.',
  },

  // --- analysis types ----------------------------------------------------
  'analysis.title': { en: 'Types of simulation analysis', es: 'Tipos de análisis de simulación' },
  'analysis.subtitle': {
    en: 'Every analysis answers a different engineering question. Compare them, then use the guide to pick.',
    es: 'Cada análisis responde una pregunta de ingeniería distinta. Compáralos y usa la guía para elegir.',
  },
  'analysis.question': { en: 'Question it answers', es: 'Pregunta que responde' },
  'analysis.governing': { en: 'Governing equation', es: 'Ecuación de gobierno' },
  'analysis.inputs': { en: 'Inputs', es: 'Entradas' },
  'analysis.outputs': { en: 'Outputs', es: 'Resultados' },
  'analysis.assumptions': { en: 'Assumptions', es: 'Supuestos' },
  'analysis.whenToUse': { en: 'Use it when', es: 'Úsalo cuando' },
  'analysis.pitfalls': { en: 'Common pitfalls', es: 'Errores comunes' },
  'analysis.cost': { en: 'Computational cost', es: 'Costo computacional' },
  'analysis.linearity': { en: 'Linearity', es: 'Linealidad' },
  'analysis.linear': { en: 'Linear', es: 'Lineal' },
  'analysis.nonlinear': { en: 'Nonlinear', es: 'No lineal' },
  'analysis.both': { en: 'Linear or nonlinear', es: 'Lineal o no lineal' },
  'analysis.chooser': { en: 'Which analysis do I need?', es: '¿Qué análisis necesito?' },
  'analysis.chooserDesc': {
    en: 'Answer one question and we’ll point you at the right analysis and the lesson that covers it.',
    es: 'Responde una pregunta y te señalamos el análisis correcto y la sesión que lo cubre.',
  },
  'analysis.studyIt': { en: 'Study this analysis', es: 'Estudiar este análisis' },

  // --- exercises ---------------------------------------------------------
  'ex.title': { en: 'Exercises', es: 'Ejercicios' },
  'ex.subtitle': {
    en: 'Worked solutions to study from, and proposed problems to test yourself on.',
    es: 'Soluciones resueltas para estudiar y problemas propuestos para ponerte a prueba.',
  },
  'ex.solved': { en: 'Solved', es: 'Resuelto' },
  'ex.proposed': { en: 'Proposed', es: 'Propuesto' },
  'ex.solvedPlural': { en: 'Solved exercises', es: 'Ejercicios resueltos' },
  'ex.proposedPlural': { en: 'Proposed exercises', es: 'Ejercicios propuestos' },
  'ex.given': { en: 'Given', es: 'Datos' },
  'ex.find': { en: 'Find', es: 'Se pide' },
  'ex.solution': { en: 'Solution', es: 'Solución' },
  'ex.step': { en: 'Step', es: 'Paso' },
  'ex.showStep': { en: 'Show next step', es: 'Mostrar siguiente paso' },
  'ex.showAllSteps': { en: 'Show the full solution', es: 'Mostrar la solución completa' },
  'ex.hideSteps': { en: 'Hide the solution', es: 'Ocultar la solución' },
  'ex.tryFirst': {
    en: 'Try it yourself before revealing the steps - that’s where the learning happens.',
    es: 'Inténtalo antes de revelar los pasos - ahí es donde se aprende.',
  },
  'ex.hint': { en: 'Hint', es: 'Pista' },
  'ex.showHint': { en: 'Show a hint', es: 'Mostrar una pista' },
  'ex.answer': { en: 'Answer', es: 'Respuesta' },
  'ex.showAnswer': { en: 'Check the answer', es: 'Comprobar la respuesta' },
  'ex.hideAnswer': { en: 'Hide the answer', es: 'Ocultar la respuesta' },
  'ex.markSolved': { en: 'Mark as solved', es: 'Marcar como resuelto' },
  'ex.markedSolved': { en: 'Solved', es: 'Resuelto' },
  'ex.difficulty': { en: 'Difficulty', es: 'Dificultad' },
  'ex.basic': { en: 'Basic', es: 'Básico' },
  'ex.intermediate': { en: 'Intermediate', es: 'Intermedio' },
  'ex.advanced': { en: 'Advanced', es: 'Avanzado' },
  'ex.allModules': { en: 'All modules', es: 'Todos los módulos' },
  'ex.allDifficulties': { en: 'Any difficulty', es: 'Cualquier dificultad' },
  'ex.allKinds': { en: 'Solved & proposed', es: 'Resueltos y propuestos' },
  'ex.none': { en: 'No exercises match these filters.', es: 'Ningún ejercicio coincide con estos filtros.' },

  // --- equations ---------------------------------------------------------
  'eq.title': { en: 'Formulary', es: 'Formulario' },
  'eq.subtitle': {
    en: 'Every equation in the course, with its symbols, units and the lesson that derives it.',
    es: 'Todas las ecuaciones del curso, con sus símbolos, unidades y la sesión que las deduce.',
  },
  'eq.symbols': { en: 'Symbols', es: 'Símbolos' },
  'eq.symbol': { en: 'Symbol', es: 'Símbolo' },
  'eq.meaning': { en: 'Meaning', es: 'Significado' },
  'eq.unit': { en: 'Unit', es: 'Unidad' },
  'eq.derivedIn': { en: 'Derived in', es: 'Se deduce en' },
  'eq.count': { en: '{n} equations', es: '{n} ecuaciones' },
  'eq.filterPlaceholder': { en: 'Filter equations…', es: 'Filtrar ecuaciones…' },
  'eq.allTags': { en: 'All topics', es: 'Todos los temas' },
  'eq.none': { en: 'No equations match.', es: 'Ninguna ecuación coincide.' },
  'eq.copyTex': { en: 'Copy LaTeX', es: 'Copiar LaTeX' },

  // --- library -----------------------------------------------------------
  'lib.title': { en: 'Virtual library', es: 'Biblioteca virtual' },
  'lib.subtitle': {
    en: 'Books, courses, standards and papers that go deeper than the lessons.',
    es: 'Libros, cursos, normas y artículos que profundizan más que las sesiones.',
  },
  'lib.kind.book': { en: 'Book', es: 'Libro' },
  'lib.kind.paper': { en: 'Paper', es: 'Artículo' },
  'lib.kind.course': { en: 'Course', es: 'Curso' },
  'lib.kind.standard': { en: 'Standard', es: 'Norma' },
  'lib.kind.software': { en: 'Software', es: 'Software' },
  'lib.kind.video': { en: 'Video', es: 'Video' },
  'lib.access.open': { en: 'Free & legal', es: 'Gratuito y legal' },
  'lib.access.free-account': { en: 'Free, sign-up', es: 'Gratis con registro' },
  'lib.access.reference': { en: 'Reference only', es: 'Solo referencia' },
  'lib.access.local': { en: 'In this classroom', es: 'En esta aula' },
  'lib.referenceNote': {
    en: 'Commercial title - catalogued for citation. Check your university library.',
    es: 'Título comercial - catalogado para citarlo. Consúltalo en tu biblioteca universitaria.',
  },
  'lib.allKinds': { en: 'All types', es: 'Todos los tipos' },
  'lib.allAccess': { en: 'Any access', es: 'Cualquier acceso' },
  'lib.none': { en: 'No resources match these filters.', es: 'Ningún recurso coincide con estos filtros.' },
  'lib.featured': { en: 'Start here', es: 'Empieza aquí' },

  // --- glossary ----------------------------------------------------------
  'glo.title': { en: 'Glossary', es: 'Glosario' },
  'glo.subtitle': {
    en: 'The vocabulary of simulation, in both languages - useful when your software is in English and your class isn’t.',
    es: 'El vocabulario de la simulación, en ambos idiomas - útil cuando tu software está en inglés y tu clase no.',
  },
  'glo.seeAlso': { en: 'See also', es: 'Véase también' },
  'glo.filterPlaceholder': { en: 'Filter terms…', es: 'Filtrar términos…' },
  'glo.none': { en: 'No terms match.', es: 'Ningún término coincide.' },

  // --- tutor -------------------------------------------------------------
  'tutor.title': { en: 'AI Tutor', es: 'Tutor IA' },
  'tutor.subtitle': {
    en: 'Trained on every lesson, equation and exercise in this classroom.',
    es: 'Formado con cada sesión, ecuación y ejercicio de esta aula.',
  },
  'tutor.placeholder': { en: 'Ask anything about the course…', es: 'Pregunta lo que sea sobre el curso…' },
  'tutor.send': { en: 'Send', es: 'Enviar' },
  'tutor.stop': { en: 'Stop', es: 'Detener' },
  'tutor.thinking': { en: 'Thinking…', es: 'Pensando…' },
  'tutor.waking': {
    en: 'Waking the tutor - the free server sleeps when idle. This first message can take up to a minute.',
    es: 'Despertando al tutor - el servidor gratuito se duerme cuando no se usa. Este primer mensaje puede tardar hasta un minuto.',
  },
  'tutor.greeting': {
    en: 'Hi! I’m your tutor for Simulation & Finite Element Analysis. Ask me about any concept, equation or exercise - I’ll point you to the lesson it comes from.',
    es: '¡Hola! Soy tu tutor de Simulación y Análisis de Elementos Finitos. Pregúntame por cualquier concepto, ecuación o ejercicio - te señalaré la sesión de la que proviene.',
  },
  'tutor.sources': { en: 'Based on', es: 'Basado en' },
  'tutor.context': { en: 'Context', es: 'Contexto' },
  'tutor.contextOn': { en: 'Reading with you', es: 'Leyendo contigo' },
  'tutor.clearChat': { en: 'New conversation', es: 'Nueva conversación' },
  'tutor.offline': {
    en: 'The tutor needs a connection. The rest of the classroom works offline.',
    es: 'El tutor necesita conexión. El resto del aula funciona sin internet.',
  },
  'tutor.error': {
    en: 'The tutor couldn’t answer just now.',
    es: 'El tutor no pudo responder en este momento.',
  },
  'tutor.rateLimited': {
    en: 'The shared tutor is busy. Wait a moment, or add your own Gemini key in Settings for unlimited use.',
    es: 'El tutor compartido está ocupado. Espera un momento, o añade tu propia clave de Gemini en Ajustes para uso ilimitado.',
  },
  'tutor.openPanel': { en: 'Open the tutor', es: 'Abrir el tutor' },
  'tutor.suggested': { en: 'Try asking', es: 'Prueba a preguntar' },
  'tutor.disclaimer': {
    en: 'AI can make mistakes. Check important results against the lessons.',
    es: 'La IA puede equivocarse. Verifica los resultados importantes con las sesiones.',
  },
  'tutor.usingOwnKey': { en: 'Using your own key', es: 'Usando tu propia clave' },
  'tutor.history': { en: 'Conversations', es: 'Conversaciones' },
  'tutor.showHistory': { en: 'Show saved conversations', es: 'Ver conversaciones guardadas' },
  'tutor.backToChat': { en: 'Back to the chat', es: 'Volver al chat' },
  'tutor.historyEmpty': {
    en: 'No saved conversations yet. Each conversation is saved here as you go.',
    es: 'Aún no hay conversaciones guardadas. Cada conversación se guarda aquí mientras avanzas.',
  },
  'tutor.historyNote': {
    en: 'Saved only in this browser, on this device.',
    es: 'Guardadas solo en este navegador, en este dispositivo.',
  },
  'tutor.deleteChat': { en: 'Delete conversation', es: 'Eliminar conversación' },
  'tutor.set.title': { en: 'Tutor conversations', es: 'Conversaciones con el tutor' },
  'tutor.set.desc': {
    en: 'Your conversations with the AI tutor are saved in this browser only, up to the 50 most recent.',
    es: 'Tus conversaciones con el tutor IA se guardan solo en este navegador, hasta las 50 más recientes.',
  },
  'tutor.set.count': { en: 'Saved conversations: {n}', es: 'Conversaciones guardadas: {n}' },
  'tutor.set.reset': { en: 'Delete all conversations', es: 'Eliminar todas las conversaciones' },
  'tutor.set.resetConfirm': {
    en: 'Delete every saved tutor conversation from this browser? This can’t be undone.',
    es: '¿Eliminar todas las conversaciones guardadas con el tutor en este navegador? No se puede deshacer.',
  },

  // --- settings ----------------------------------------------------------
  'set.title': { en: 'Settings', es: 'Ajustes' },
  'set.language': { en: 'Language', es: 'Idioma' },
  'set.languageDesc': {
    en: 'Changes the interface and all course content.',
    es: 'Cambia la interfaz y todo el contenido del curso.',
  },
  'set.theme': { en: 'Appearance', es: 'Apariencia' },
  'set.themeLight': { en: 'Light', es: 'Claro' },
  'set.themeDark': { en: 'Dark', es: 'Oscuro' },
  'set.themeSystem': { en: 'System', es: 'Sistema' },
  'set.apiKey': { en: 'Your Gemini API key', es: 'Tu clave API de Gemini' },
  'set.apiKeyDesc': {
    en: 'Optional. By default the tutor uses the classroom’s shared key. Add your own - free from Google AI Studio - to skip the shared rate limit and the server wake-up delay. It is stored only in this browser and sent only to Google.',
    es: 'Opcional. Por defecto el tutor usa la clave compartida del aula. Añade la tuya - gratuita en Google AI Studio - para evitar el límite compartido y la espera de arranque del servidor. Se guarda solo en este navegador y se envía solo a Google.',
  },
  'set.apiKeyPlaceholder': { en: 'AIza…', es: 'AIza…' },
  'set.apiKeyGet': { en: 'Get a free key', es: 'Obtener una clave gratis' },
  'set.apiKeySaved': { en: 'Key saved in this browser.', es: 'Clave guardada en este navegador.' },
  'set.apiKeyRemove': { en: 'Remove key', es: 'Eliminar clave' },
  'set.progress': { en: 'Progress', es: 'Progreso' },
  'set.progressDesc': {
    en: 'Completed lessons and solved exercises are stored in this browser only.',
    es: 'Las sesiones completadas y los ejercicios resueltos se guardan solo en este navegador.',
  },
  'set.resetProgress': { en: 'Reset all progress', es: 'Restablecer todo el progreso' },
  'set.resetConfirm': {
    en: 'This erases every completed lesson and solved exercise. Continue?',
    es: 'Esto borra cada sesión completada y ejercicio resuelto. ¿Continuar?',
  },
  'set.install': { en: 'Install', es: 'Instalación' },
  'set.installDesc': {
    en: 'Install the classroom on your phone or computer to use it offline, like a native app.',
    es: 'Instala el aula en tu teléfono o computadora para usarla sin conexión, como una app nativa.',
  },
  'set.installIos': {
    en: 'On iPhone or iPad: tap Share, then “Add to Home Screen”.',
    es: 'En iPhone o iPad: toca Compartir y luego “Añadir a pantalla de inicio”.',
  },
  'set.installed': { en: 'Already installed.', es: 'Ya está instalada.' },
  'set.about': { en: 'About', es: 'Acerca de' },

  // --- search ------------------------------------------------------------
  'search.title': { en: 'Search', es: 'Buscar' },
  'search.noResults': { en: 'Nothing found for “{q}”.', es: 'No se encontró nada para «{q}».' },
  'search.hint': {
    en: 'Search lessons, equations, exercises, glossary and library.',
    es: 'Busca en sesiones, ecuaciones, ejercicios, glosario y biblioteca.',
  },
  'search.type.lesson': { en: 'Lesson', es: 'Sesión' },
  'search.type.exercise': { en: 'Exercise', es: 'Ejercicio' },
  'search.type.equation': { en: 'Equation', es: 'Ecuación' },
  'search.type.glossary': { en: 'Term', es: 'Término' },
  'search.type.resource': { en: 'Resource', es: 'Recurso' },
  'search.type.analysis': { en: 'Analysis', es: 'Análisis' },
  'search.type.lab': { en: 'Lab', es: 'Laboratorio' },
  'search.type.benchmark': { en: 'Benchmark', es: 'Problema de referencia' },
  'search.openHint': { en: 'to open', es: 'para abrir' },
  'search.navHint': { en: 'to navigate', es: 'para navegar' },

  // --- misc --------------------------------------------------------------
  'misc.notFound': { en: 'Page not found', es: 'Página no encontrada' },
  'misc.notFoundDesc': {
    en: 'That link doesn’t lead anywhere in this classroom.',
    es: 'Ese enlace no lleva a ninguna parte de esta aula.',
  },
  'misc.goHome': { en: 'Go to the home page', es: 'Ir al inicio' },
  'misc.updateAvailable': { en: 'A new version is available.', es: 'Hay una nueva versión disponible.' },
  'misc.refresh': { en: 'Refresh', es: 'Actualizar' },
  'misc.offlineReady': { en: 'Ready to use offline.', es: 'Lista para usar sin conexión.' },
  'misc.note': { en: 'Note', es: 'Nota' },
  'misc.tip': { en: 'Tip', es: 'Consejo' },
  'misc.warning': { en: 'Careful', es: 'Cuidado' },
  'misc.key': { en: 'Key idea', es: 'Idea clave' },
  'misc.toggleTheme': { en: 'Toggle dark mode', es: 'Alternar modo oscuro' },
  'misc.toggleLang': { en: 'Switch language', es: 'Cambiar idioma' },
} satisfies Record<string, Localized>

export type UiKey = keyof typeof ui
