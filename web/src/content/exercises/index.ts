import type { Exercise } from '../types'
import { foundationsExercises } from './01-foundations'
import { mechanicsExercises } from './02-mechanics'
import { formulationExercises } from './03-formulation'
import { elementsExercises } from './04-elements'
import { meshingExercises } from './05-meshing'
import { staticsExercises } from './06-statics'
import { dynamicsExercises } from './07-dynamics'
import { nonlinearExercises } from './08-nonlinear'
import { bucklingExercises } from './09-buckling'
import { thermalExercises } from './10-thermal'
import { fatigueExercises } from './11-fatigue'
import { fluidExercises } from './12-fluid'
import { validationExercises } from './13-validation'

/**
 * Exercises live beside the course rather than inside lessons, so `/exercises`
 * can filter across modules and a single problem can be referenced from more
 * than one lesson.
 */
export const exercises: Exercise[] = [
  ...foundationsExercises,
  ...mechanicsExercises,
  ...formulationExercises,
  ...elementsExercises,
  ...meshingExercises,
  ...staticsExercises,
  ...dynamicsExercises,
  ...nonlinearExercises,
  ...bucklingExercises,
  ...thermalExercises,
  ...fatigueExercises,
  ...fluidExercises,
  ...validationExercises,
]

const byId = new Map(exercises.map((e) => [e.id, e]))

export function getExercise(id: string | undefined): Exercise | undefined {
  return id ? byId.get(id) : undefined
}

export function exercisesForModule(moduleId: string): Exercise[] {
  return exercises.filter((e) => e.moduleId === moduleId)
}

export function exercisesForLesson(ids: string[] | undefined): Exercise[] {
  if (!ids) return []
  return ids.map((id) => byId.get(id)).filter((e): e is Exercise => Boolean(e))
}

// A duplicate id would make lesson "practise this" links resolve to the wrong
// problem, so surface it during development.
if (import.meta.env?.DEV && byId.size !== exercises.length) {
  const seen = new Set<string>()
  for (const e of exercises) {
    if (seen.has(e.id)) console.error(`[content] Duplicate exercise id "${e.id}".`)
    seen.add(e.id)
  }
}
