import type { Localized } from '@/content/types'

/**
 * UI strings — Quizzes, the evaluation page, milestone checklist and rubric.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'quiz.title'`). Both languages are required.
 */
export const quizUi = {} satisfies Record<string, Localized>
