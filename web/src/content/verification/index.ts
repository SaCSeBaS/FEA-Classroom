/**
 * Verification content (`/verification`). Every exported item has a stable id
 * that doubles as its anchor: `/verification#<id>` scrolls to it.
 *
 * For the search index, use `verificationItems`: one flat list with the id,
 * the kind and plain-text title/summary of every deep-linkable item.
 */
import type { Localized } from '../types'
import { referenceProblems } from './reference-problems'
import { standardBenchmarks, manufacturerReferences } from './standards'
import { errorCases } from './error-cases'
import { acceptanceChecks, practiceStages, vvConcepts, exampleConvergence } from './protocol'

export * from './types'
export {
  referenceProblems,
  standardBenchmarks,
  manufacturerReferences,
  errorCases,
  acceptanceChecks,
  practiceStages,
  vvConcepts,
  exampleConvergence,
}

/** All benchmarks: the course's own reference problems first, then published ones. */
export const benchmarks = [...referenceProblems, ...standardBenchmarks]

/** Top-level page sections, in order; their ids are anchors too. */
export const verificationSections = [
  { id: 'vv', title: { es: 'Verificación vs. validación', en: 'Verification vs. validation' } },
  { id: 'reference-library', title: { es: 'Biblioteca de problemas de referencia', en: 'Reference-problem library' } },
  { id: 'published-benchmarks', title: { es: 'Benchmarks publicados', en: 'Published benchmarks' } },
  { id: 'error-metric', title: { es: 'Métrica de error y tolerancias', en: 'Error metric and tolerances' } },
  { id: 'convergence-calculator', title: { es: 'Calculadora de convergencia', en: 'Convergence calculator' } },
  { id: 'acceptance', title: { es: 'Protocolo de aceptación de resultados', en: 'Result-acceptance protocol' } },
  { id: 'deliberate-errors', title: { es: 'Catálogo de errores deliberados', en: 'Deliberate-error catalogue' } },
  { id: 'documentation', title: { es: 'Cómo documentar una práctica', en: 'How to document a practice' } },
] as const satisfies readonly { id: string; title: Localized }[]

export type VerificationItemKind = 'section' | 'benchmark' | 'standard' | 'error-case' | 'acceptance' | 'stage'

export interface VerificationItem {
  id: string
  kind: VerificationItemKind
  title: Localized
  summary?: Localized
  /** Deep link. */
  href: string
}

const href = (id: string) => `/verification#${id}`

/** Flat, plain-text list of every deep-linkable item, for search. */
export const verificationItems: VerificationItem[] = [
  ...verificationSections.map((s) => ({ id: s.id, kind: 'section' as const, title: s.title, href: href(s.id) })),
  ...referenceProblems.map((b) => ({ id: b.id, kind: 'benchmark' as const, title: b.title, summary: b.summary, href: href(b.id) })),
  ...standardBenchmarks.map((b) => ({ id: b.id, kind: 'standard' as const, title: b.title, summary: b.summary, href: href(b.id) })),
  ...errorCases.map((e) => ({ id: e.id, kind: 'error-case' as const, title: e.title, summary: e.summary, href: href(e.id) })),
  ...acceptanceChecks.map((a) => ({ id: a.id, kind: 'acceptance' as const, title: a.title, href: href(a.id) })),
  ...practiceStages.map((s) => ({ id: s.id, kind: 'stage' as const, title: s.title, href: href(s.id) })),
]
