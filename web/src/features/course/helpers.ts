import type { Competency, Lesson, Module } from '@/content/types'

/** Total reading time of a module, in minutes. */
export function moduleMinutes(module: Module): number {
  return module.lessons.reduce((sum, l) => sum + l.minutes, 0)
}

/**
 * The lesson a student should open next in a module: the first one not yet
 * completed, or the first lesson when everything is done (to review).
 */
export function nextLessonIn(
  module: Module,
  isLessonDone: (moduleId: string, lessonId: string) => boolean,
): { lesson: Lesson | undefined; state: 'start' | 'resume' | 'review' } {
  const firstOpen = module.lessons.find((l) => !isLessonDone(module.id, l.id))
  const doneAny = module.lessons.some((l) => isLessonDone(module.id, l.id))
  if (!firstOpen) return { lesson: module.lessons[0], state: 'review' }
  return { lesson: firstOpen, state: doneAny ? 'resume' : 'start' }
}

export const COMPETENCIES: Competency[] = ['C1', 'C2', 'C3', 'C4', 'C5']
