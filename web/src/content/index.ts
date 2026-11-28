import type { EquationEntry, Lesson, Module } from './types'
import { modules } from './modules'

export { modules }
export * from './types'
export { exercises, getExercise, exercisesForModule, exercisesForLesson } from './exercises'
export { glossary, getGlossaryEntry } from './glossary'
export { resources } from './library'
export { analysisTypes, getAnalysisType } from './analysis'

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------

const moduleById = new Map(modules.map((m) => [m.id, m]))

export function getModule(id: string | undefined): Module | undefined {
  return id ? moduleById.get(id) : undefined
}

export function getLesson(
  moduleId: string | undefined,
  lessonId: string | undefined,
): { module: Module; lesson: Lesson } | undefined {
  const module = getModule(moduleId)
  if (!module) return undefined
  const lesson = module.lessons.find((l) => l.id === lessonId)
  return lesson ? { module, lesson } : undefined
}

export function lessonHref(moduleId: string, lessonId: string): string {
  return `/learn/${moduleId}/${lessonId}`
}

// ---------------------------------------------------------------------------
// Flat lesson order — powers prev/next and overall progress
// ---------------------------------------------------------------------------

export interface FlatLesson {
  module: Module
  lesson: Lesson
  /** Zero-based position across the whole course. */
  index: number
}

export const allLessons: FlatLesson[] = modules.flatMap((module) =>
  module.lessons.map((lesson) => ({ module, lesson, index: 0 })),
).map((entry, index) => ({ ...entry, index }))

export const totalLessons = allLessons.length

const flatIndex = new Map(allLessons.map((f) => [`${f.module.id}/${f.lesson.id}`, f.index]))

/** The lessons either side of the given one, in course order. */
export function lessonNeighbours(
  moduleId: string,
  lessonId: string,
): { prev?: FlatLesson; next?: FlatLesson; current?: FlatLesson } {
  const i = flatIndex.get(`${moduleId}/${lessonId}`)
  if (i === undefined) return {}
  return {
    prev: i > 0 ? allLessons[i - 1] : undefined,
    next: i < allLessons.length - 1 ? allLessons[i + 1] : undefined,
    current: allLessons[i],
  }
}

// ---------------------------------------------------------------------------
// Formulary — derived, never authored twice
// ---------------------------------------------------------------------------

/**
 * Every `math` block carrying an `id` becomes a formulary entry, tagged with
 * the module and lesson that derives it. Authoring an equation in a lesson is
 * therefore the only step needed to get it into `/equations`.
 */
export const equations: EquationEntry[] = modules.flatMap((module) =>
  module.lessons.flatMap((lesson) =>
    lesson.blocks.flatMap((block) => {
      if (block.kind !== 'math' || !block.id) return []
      return [
        {
          id: block.id,
          name: block.name ?? lesson.title,
          tex: block.tex,
          caption: block.caption,
          vars: block.vars,
          tags: block.tags ?? [],
          moduleId: module.id,
          moduleTitle: module.title,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          href: `${lessonHref(module.id, lesson.id)}#${block.id}`,
        } satisfies EquationEntry,
      ]
    }),
  ),
)

/** Distinct formulary tags, alphabetised — drives the `/equations` filter. */
export const equationTags: string[] = [...new Set(equations.flatMap((e) => e.tags))].sort()

// Duplicate equation ids would silently break the anchor links from the
// formulary back into lessons, so fail loudly during development instead.
if (import.meta.env?.DEV) {
  const seen = new Set<string>()
  for (const eq of equations) {
    if (seen.has(eq.id)) {
      console.error(
        `[content] Duplicate equation id "${eq.id}" — ids must be unique across the whole course.`,
      )
    }
    seen.add(eq.id)
  }
}
