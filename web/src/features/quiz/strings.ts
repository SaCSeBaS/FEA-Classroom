import type { Localized } from '@/content/types'

/**
 * UI strings — Quizzes, the evaluation page, milestone checklist and rubric.
 * Merged into the global `ui` table, so keys must be globally unique: every key
 * here starts with `quiz.`. Both languages are required.
 */
export const quizUi = {
  // --- quiz block ----------------------------------------------------------
  'quiz.kicker': { es: 'Autoevaluación', en: 'Self-assessment' },
  'quiz.questionOf': { es: 'Pregunta {n} de {total}', en: 'Question {n} of {total}' },
  'quiz.check': { es: 'Comprobar', en: 'Check' },
  'quiz.retry': { es: 'Reintentar', en: 'Try again' },
  'quiz.correct': { es: 'Correcto.', en: 'Correct.' },
  'quiz.incorrect': { es: 'Incorrecto.', en: 'Incorrect.' },
  'quiz.yourChoice': { es: 'tu elección', en: 'your choice' },
  'quiz.chooseFirst': {
    es: 'Elige una opción antes de comprobar.',
    en: 'Choose an option before checking.',
  },
  'quiz.yourAnswer': { es: 'Tu respuesta', en: 'Your answer' },
  'quiz.numericHint': {
    es: 'Escribe solo la cifra; vale coma o punto decimal (0,8 o 0.8). Margen aceptado: ±{tol} %.',
    en: 'Type just the figure; a decimal point or comma both work (0.8 or 0,8). Accepted margin: ±{tol} %.',
  },
  'quiz.emptyNumber': {
    es: 'Escribe un valor antes de comprobar.',
    en: 'Type a value before checking.',
  },
  'quiz.invalidNumber': {
    es: 'No reconozco «{value}» como número. Escribe solo la cifra, por ejemplo 0,8 o 0.8.',
    en: '“{value}” isn’t a number I can read. Type just the figure, for example 0.8 or 0,8.',
  },
  'quiz.youWrote': { es: 'Escribiste', en: 'You wrote' },
  'quiz.expected': { es: 'Valor esperado', en: 'Expected value' },
  'quiz.progress': { es: '{answered} de {total} respondidas', en: '{answered} of {total} answered' },
  'quiz.resultTitle': { es: 'Resultado', en: 'Result' },
  'quiz.score': {
    es: '{score} de {total} correctas al primer intento ({pct} %).',
    en: '{score} of {total} correct at the first attempt ({pct} %).',
  },
  'quiz.scoreNote': {
    es: 'Reintentar una pregunta te deja leer la explicación de otra opción, pero no cambia la puntuación de esta ronda. Para una ronda nueva, reinicia.',
    en: 'Retrying a question lets you read the explanation of another option, but doesn’t change this round’s score. For a new round, restart.',
  },
  'quiz.last': { es: 'Último', en: 'Last' },
  'quiz.best': { es: 'Mejor', en: 'Best' },
  'quiz.firstCompleted': { es: 'Completada por primera vez el {date}', en: 'First completed on {date}' },
  'quiz.restart': { es: 'Reiniciar autoevaluación', en: 'Restart self-assessment' },
  'quiz.unavailable': {
    es: 'Esta autoevaluación todavía no está disponible.',
    en: 'This self-assessment isn’t available yet.',
  },
  'quiz.savedLocally': {
    es: 'Tus respuestas se guardan solo en este navegador.',
    en: 'Your answers are saved in this browser only.',
  },

  // --- evaluation page -----------------------------------------------------
  'quiz.eval.subtitle': {
    es: 'Comprueba lo que has aprendido en cada módulo, prepara la entrega final del curso con su lista de evidencias y valórala con la misma rúbrica que usará tu docente.',
    en: 'Check what you have learned in each module, prepare the end-of-course deliverable with its evidence checklist and rate it with the same rubric your teacher will use.',
  },
  'quiz.eval.storage': {
    es: 'Sin cuenta: tus respuestas, puntuaciones, la lista de entrega y tu autoevaluación con la rúbrica se guardan solo en este navegador y no se envían a ningún servidor. Puedes borrarlas en Ajustes.',
    en: 'No account needed: your answers, scores, the deliverable checklist and your rubric self-assessment are saved in this browser only and never sent to a server. You can delete them in Settings.',
  },
  'quiz.eval.toc': { es: 'En esta página', en: 'On this page' },
  'quiz.eval.modulesTitle': { es: 'Autoevaluación por módulo', en: 'Module self-assessments' },
  'quiz.eval.modulesIntro': {
    es: 'Preguntas de predicción, diagnóstico y elección de modelo. Cada opción explica por qué es correcta o no: lee la explicación también cuando aciertes.',
    en: 'Prediction, diagnosis and model-choice questions. Every option explains why it is right or wrong: read the explanation even when you get it right.',
  },
  'quiz.eval.summary': {
    es: '{done} de {total} autoevaluaciones completadas',
    en: '{done} of {total} self-assessments completed',
  },
  'quiz.eval.notStarted': { es: 'Sin empezar', en: 'Not started' },
  'quiz.eval.inProgress': { es: 'En curso: {answered} de {total}', en: 'In progress: {answered} of {total}' },
  'quiz.eval.scoreChip': { es: 'Último {last} · mejor {best}', en: 'Last {last} · best {best}' },
  'quiz.eval.inPreparation': { es: 'En preparación', en: 'In preparation' },
  'quiz.eval.inPreparationDesc': {
    es: 'La autoevaluación de este módulo se está preparando.',
    en: 'This module’s self-assessment is being prepared.',
  },
  'quiz.eval.open': { es: 'Abrir autoevaluación', en: 'Open self-assessment' },
  'quiz.eval.close': { es: 'Ocultar autoevaluación', en: 'Hide self-assessment' },
  'quiz.eval.goToModule': { es: 'Ir al módulo', en: 'Go to module' },

  // --- milestone -------------------------------------------------------------
  'quiz.milestone.title': { es: 'Hito formativo: entrega final', en: 'Milestone: final deliverable' },
  'quiz.milestone.intro': {
    es: 'Al terminar los 8 módulos entregas una **simulación sencilla** (una barra, una viga o una placa) con cálculo independiente, reacciones, descripción de unidades, archivo de trabajo y discusión de hipótesis. La lista sigue las 8 etapas del protocolo de práctica: marca cada evidencia cuando la tengas en tu entrega.',
    en: 'When you finish the 8 modules you hand in a **simple simulation** (a bar, a beam or a plate) with an independent calculation, reactions, a description of units, the working file and a discussion of assumptions. The list follows the 8 stages of the practice protocol: tick each piece of evidence once it is in your deliverable.',
  },
  'quiz.milestone.rule': {
    es: 'Si falta evidencia de verificación, la entrega debe corregirse antes de darla por aprobada.',
    en: 'If verification evidence is missing, the deliverable must be corrected before it can pass.',
  },
  'quiz.milestone.progress': { es: '{done} de {total} evidencias', en: '{done} of {total} pieces of evidence' },
  'quiz.milestone.stageProgress': { es: '{done}/{total}', en: '{done}/{total}' },
  'quiz.milestone.essential': { es: 'Esencial', en: 'Essential' },
  'quiz.milestone.missing': {
    es: 'Falta evidencia esencial de verificación ({count}). Así, la entrega volvería para corrección.',
    en: 'Essential verification evidence is missing ({count}). As it stands, the deliverable would come back for correction.',
  },
  'quiz.milestone.ok': {
    es: 'Tienes marcadas todas las evidencias esenciales de verificación.',
    en: 'You have ticked all the essential verification evidence.',
  },
  'quiz.milestone.print': { es: 'Imprimir lista y rúbrica', en: 'Print checklist and rubric' },
  'quiz.milestone.reset': { es: 'Desmarcar todo', en: 'Untick all' },
  'quiz.milestone.resetConfirm': {
    es: '¿Desmarcar todas las evidencias de la lista? No se puede deshacer.',
    en: 'Untick every item on the list? This can’t be undone.',
  },
  'quiz.milestone.printName': { es: 'Nombre', en: 'Name' },
  'quiz.milestone.printDate': { es: 'Fecha', en: 'Date' },
  'quiz.milestone.printedFrom': { es: 'Impreso desde Aula FEA', en: 'Printed from FEA Classroom' },

  // --- rubric ---------------------------------------------------------------
  'quiz.rubric.title': { es: 'Rúbrica y autoevaluación', en: 'Rubric and self-assessment' },
  'quiz.rubric.intro': {
    es: 'Ocho criterios con su peso. Valora tu entrega de 0 a 5 en cada uno: cada criterio aporta peso × nivel / 5 puntos.',
    en: 'Eight weighted criteria. Rate your deliverable from 0 to 5 on each: every criterion adds weight × level / 5 points.',
  },
  'quiz.rubric.proposal': {
    es: 'Es una propuesta: tu docente puede ajustar los pesos y los descriptores.',
    en: 'This is a proposal: your teacher may adjust the weights and descriptors.',
  },
  'quiz.rubric.weight': { es: 'Peso', en: 'Weight' },
  'quiz.rubric.fullMarks': { es: 'Nota completa', en: 'Full marks' },
  'quiz.rubric.yourLevel': { es: 'Tu nivel', en: 'Your level' },
  'quiz.rubric.points': { es: '{points} de {weight} pts', en: '{points} of {weight} pts' },
  'quiz.rubric.levelsLegend': { es: 'Niveles', en: 'Levels' },
  'quiz.rubric.total': { es: 'Total ponderado', en: 'Weighted total' },
  'quiz.rubric.vigesimal': { es: 'equivale a {grade} en la escala de 0 a 20', en: 'equivalent to {grade} on a 0–20 scale' },
  'quiz.rubric.rated': { es: '{rated} de {total} criterios valorados', en: '{rated} of {total} criteria rated' },
  'quiz.rubric.reset': { es: 'Borrar valoración', en: 'Clear ratings' },
  'quiz.rubric.passTitle': { es: 'Criterio de aprobación técnica', en: 'Technical pass rule' },
  'quiz.rubric.passText': {
    es: 'Si faltan las evidencias esenciales de **equilibrio**, **convergencia** o **comparación independiente**, la entrega se devuelve para corrección aunque la presentación sea buena. Se permiten reentregas con registro de observaciones.',
    en: 'If essential evidence of **equilibrium**, **convergence** or an **independent comparison** is missing, the deliverable is returned for correction even if the presentation is good. Resubmissions are allowed, with a record of the comments.',
  },
  'quiz.rubric.passOk': { es: 'Cumple el criterio técnico', en: 'Meets the technical rule' },
  'quiz.rubric.passMissing': { es: 'Requiere corrección', en: 'Needs correction' },
  'quiz.rubric.passLink': { es: 'Revisa la verificación en la lista', en: 'Check verification on the list' },

  // --- project ----------------------------------------------------------------
  'quiz.project.title': { es: 'Proyecto opcional en dos partes', en: 'Optional two-part project' },
  'quiz.project.intro': {
    es: 'Para quien quiera ir más allá del hito: un proyecto que se evalúa con la misma rúbrica.',
    en: 'For those who want to go beyond the milestone: a project assessed with the same rubric.',
  },
  'quiz.project.verification': {
    es: 'Busca benchmarks y listas de verificación',
    en: 'Find benchmarks and verification checklists',
  },

  // --- settings ---------------------------------------------------------------
  'quiz.set.courseLessons': {
    es: '{done} de {total} sesiones del curso',
    en: '{done} of {total} course lessons',
  },
  'quiz.set.referenceLessons': {
    es: 'Referencia avanzada: {done} de {total} sesiones',
    en: 'Advanced reference: {done} of {total} lessons',
  },
  'quiz.set.quizTitle': { es: 'Autoevaluaciones', en: 'Self-assessments' },
  'quiz.set.quizDesc': {
    es: 'Respuestas y puntuaciones (última y mejor) de cada módulo, guardadas solo en este navegador.',
    en: 'Answers and scores (last and best) for each module, saved in this browser only.',
  },
  'quiz.set.noResults': {
    es: 'Aún no has respondido ninguna autoevaluación.',
    en: 'You haven’t answered any self-assessment yet.',
  },
  'quiz.set.resetQuizzes': { es: 'Borrar resultados de autoevaluación', en: 'Delete self-assessment results' },
  'quiz.set.resetQuizzesConfirm': {
    es: 'Se borrarán todas tus respuestas y puntuaciones, incluidas las mejores. No se puede deshacer.',
    en: 'All your answers and scores, best ones included, will be deleted. This can’t be undone.',
  },
  'quiz.set.milestoneTitle': { es: 'Hito formativo y rúbrica', en: 'Milestone and rubric' },
  'quiz.set.milestoneDesc': {
    es: 'Las evidencias que marcaste en la lista de entrega y tu autoevaluación con la rúbrica.',
    en: 'The evidence you ticked on the deliverable checklist and your rubric self-assessment.',
  },
  'quiz.set.milestoneSummary': {
    es: '{done} de {total} evidencias marcadas · rúbrica {score}/100',
    en: '{done} of {total} pieces of evidence ticked · rubric {score}/100',
  },
  'quiz.set.resetMilestone': { es: 'Borrar lista y rúbrica', en: 'Delete checklist and rubric' },
  'quiz.set.resetMilestoneConfirm': {
    es: 'Se desmarcará toda la lista de entrega y se borrará tu valoración de la rúbrica. No se puede deshacer.',
    en: 'The whole deliverable checklist will be unticked and your rubric ratings deleted. This can’t be undone.',
  },
  'quiz.set.open': { es: 'Ver en Evaluación', en: 'Open in Assessment' },
} satisfies Record<string, Localized>
