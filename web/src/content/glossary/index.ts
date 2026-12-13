import type { GlossaryEntry } from '../types'
import { courseAGlossary } from './course-a'
import { courseBGlossary } from './course-b'
import { courseCGlossary } from './course-c'
import { courseDGlossary } from './course-d'
import { foundationsGlossary } from './01-foundations'
import { mechanicsGlossary } from './02-mechanics'
import { formulationGlossary } from './03-formulation'
import { elementsGlossary } from './04-elements'
import { meshingGlossary } from './05-meshing'
import { staticsGlossary } from './06-statics'
import { dynamicsGlossary } from './07-dynamics'
import { nonlinearGlossary } from './08-nonlinear'
import { bucklingGlossary } from './09-buckling'
import { thermalGlossary } from './10-thermal'
import { fatigueGlossary } from './11-fatigue'
import { fluidGlossary } from './12-fluid'
import { validationGlossary } from './13-validation'

/**
 * Bilingual technical vocabulary, assembled from one file per module.
 *
 * Worth its own section because students almost always take a Spanish-language
 * course on English-language software — the term in the lesson and the term in
 * the software menu need to connect.
 */
export const glossary: GlossaryEntry[] = [
  ...foundationsGlossary,
  ...mechanicsGlossary,
  ...formulationGlossary,
  ...elementsGlossary,
  ...meshingGlossary,
  ...staticsGlossary,
  ...dynamicsGlossary,
  ...nonlinearGlossary,
  ...bucklingGlossary,
  ...thermalGlossary,
  ...fatigueGlossary,
  ...fluidGlossary,
  ...validationGlossary,
  ...courseAGlossary,
  ...courseBGlossary,
  ...courseCGlossary,
  ...courseDGlossary,
]

const byId = new Map(glossary.map((g) => [g.id, g]))

export function getGlossaryEntry(id: string): GlossaryEntry | undefined {
  return byId.get(id)
}

// A duplicate id would make `see` cross-references and `keyTerms` links
// silently resolve to the wrong entry, so surface it during development.
if (import.meta.env?.DEV && byId.size !== glossary.length) {
  const seen = new Set<string>()
  for (const g of glossary) {
    if (seen.has(g.id)) console.error(`[content] Duplicate glossary id "${g.id}".`)
    seen.add(g.id)
  }
}
