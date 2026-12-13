import type { Quiz } from '../types'
import { introQuiz } from './c01-intro'
import { reviewQuiz } from './c02-review'
import { discretizationQuiz } from './c03-discretization'
import { bar1dQuiz } from './c04-bar-1d'
import { assemblyQuiz } from './c05-assembly'
import { firstSimulationQuiz } from './c06-first-simulation'
import { idealizationQuiz } from './c07-idealization'
import { materialsLoadsQuiz } from './c08-materials-loads'

/** One quiz per course module (report §13), in course order. */
export const quizzes: Quiz[] = [
  ...introQuiz,
  ...reviewQuiz,
  ...discretizationQuiz,
  ...bar1dQuiz,
  ...assemblyQuiz,
  ...firstSimulationQuiz,
  ...idealizationQuiz,
  ...materialsLoadsQuiz,
]

const byId = new Map(quizzes.map((q) => [q.id, q]))

export function getQuiz(id: string | undefined): Quiz | undefined {
  return id ? byId.get(id) : undefined
}

export function quizzesForModule(moduleId: string): Quiz[] {
  return quizzes.filter((q) => q.moduleId === moduleId)
}
