/**
 * Content model for the Verification page (`/verification`, report §06, §08, §10).
 *
 * Kept separate from `content/types.ts` on purpose: these structures only
 * exist on one page. Every item that can be deep-linked (`/verification#<id>`)
 * carries a stable, globally unique `id` and a plain-text `title` and
 * `summary`, so the search index can pick them up without parsing markup.
 */
import type { InlineString, LabId, Localized } from '../types'

/** The 8 course-track modules (`track: 'course'`). */
export type CourseModuleId =
  | 'intro'
  | 'review'
  | 'discretization'
  | 'bar-1d'
  | 'assembly'
  | 'first-simulation'
  | 'idealization'
  | 'materials-loads'

/** Reference-track modules a verification item may point to for depth. */
export type ReferenceModuleId =
  | 'foundations'
  | 'mechanics'
  | 'formulation'
  | 'elements'
  | 'meshing'
  | 'statics'
  | 'dynamics'
  | 'nonlinear'
  | 'buckling'
  | 'thermal'
  | 'fatigue'
  | 'fluid'
  | 'validation'

/** Hand-drawn figures registered in `features/verification/figures.tsx`. */
export type VerificationFigureId =
  | 'axial-bar'
  | 'cantilever'
  | 'ss-beam'
  | 'torsion-shaft'
  | 'plane-truss'
  | 'thick-cylinder'
  | 'plate-hole'
  | 'euler-column'
  | 'conduction-1d'
  | 'mass-spring'
  | 'nafems-le1'
  | 'nafems-le10'

/** One row of a V&V concept table (report §06). */
export interface VvConcept {
  id: string
  name: Localized
  question: Localized<InlineString>
  evidence: Localized<InlineString>
}

/** One input datum of a reference problem. */
export interface InputDatum {
  /** KaTeX symbol. */
  sym: string
  label: Localized
  /** Value as displayed (already formatted, e.g. `200 000`). */
  value: string
  /** Unit as plain text (e.g. `MPa`, `mm²`). Empty for dimensionless. */
  unit: string
}

/** A numeric reference value, computed with python3 and cross-checked. */
export interface ReferenceValue {
  /** KaTeX symbol for the quantity. */
  sym: string
  label: Localized
  /** Value as displayed, with the digits that are meaningful. */
  value: string
  unit: string
}

export interface Citation {
  text: Localized
  url?: string
}

/**
 * A verification problem: either one of the course's own reference problems
 * (closed-form solution under stated assumptions) or a published benchmark
 * (NAFEMS, manufacturer) whose target value is quoted from its source.
 */
export interface Benchmark {
  /** Stable, globally unique: `ref-*` for course problems, `nafems-*` for benchmarks. */
  id: string
  origin: 'course' | 'standard'
  /** Plain text. */
  title: Localized
  /** Plain text, one sentence. */
  summary: Localized
  statement: Localized<InlineString>
  figure: VerificationFigureId
  figureAlt: Localized
  inputs: InputDatum[]
  /** Closed-form solution, display KaTeX. Empty for benchmarks with no closed form. */
  solution: string[]
  results: ReferenceValue[]
  assumptions: Localized<InlineString>[]
  /** What to compare in SOLIDWORKS, and where. */
  compare: Localized<InlineString>[]
  /** What *not* to compare (singular maxima, etc.). */
  avoid?: Localized<InlineString>
  tolerance: { value: string; why: Localized<InlineString> }
  courseModule: CourseModuleId
  referenceModule?: ReferenceModuleId
  lab?: LabId
  sources: Citation[]
}

/** One option of the "diagnose it yourself" question. */
export interface Hypothesis {
  id: string
  text: Localized<InlineString>
  correct: boolean
  /** Why this hypothesis is right or wrong. */
  feedback: Localized<InlineString>
}

/** A deliberate-error case (report §10). */
export interface ErrorCase {
  /** Stable, globally unique, prefixed `err-`. */
  id: string
  /** Plain text. */
  title: Localized
  /** Plain text, one sentence. */
  summary: Localized
  /** What the student sees. */
  symptom: Localized<InlineString>
  hypotheses: Hypothesis[]
  /** The likely cause, stated as the hypothesis to test. */
  cause: Localized<InlineString>
  diagnostic: Localized<InlineString>
  correction: Localized<InlineString>
  courseModule: CourseModuleId
  referenceModule?: ReferenceModuleId
}

/** One item of the result-acceptance protocol (report §08). */
export interface AcceptanceCheck {
  id: string
  title: Localized
  how: Localized<InlineString>
  evidence: Localized<InlineString>
}

/** One stage of the practice documentation protocol (report §10). */
export interface PracticeStage {
  id: string
  title: Localized
  evidence: Localized<InlineString>
}

/** A row of example convergence data. */
export interface ConvergenceRow {
  h: number
  elements: number
  q: number
}
