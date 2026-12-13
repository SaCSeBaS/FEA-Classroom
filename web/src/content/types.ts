/**
 * The course content model.
 *
 * Lessons are authored as structured blocks rather than markdown. That costs a
 * little verbosity at authoring time and buys three things:
 *
 *  1. The equation formulary auto-extracts from `math` blocks carrying an `id`,
 *     so every formula is maintained in exactly one place.
 *  2. RAG chunks for the AI tutor inherit module/lesson/url metadata for free.
 *  3. Rendering stays visually consistent across 60+ lessons.
 */

import type { LabId } from './labs'
import type { CourseDiagramId } from './course/diagram-ids'

export type { LabId, CourseDiagramId }

export type Lang = 'en' | 'es'

/** A value authored in both course languages. */
export type Localized<T = string> = { en: T; es: T }

// ---------------------------------------------------------------------------
// Inline text
// ---------------------------------------------------------------------------

/**
 * Prose strings support a deliberately tiny inline syntax, parsed by
 * `src/components/content/InlineText.tsx`:
 *
 *   $E = mc^2$      inline KaTeX
 *   **bold**
 *   *italic*
 *   `code`
 *   [label](/learn/foundations/what-is-fem)
 *
 * Anything more structural belongs in its own block.
 */
export type InlineString = string

// ---------------------------------------------------------------------------
// Blocks
// ---------------------------------------------------------------------------

export type CalloutTone = 'note' | 'tip' | 'warning' | 'key'

/** One row of an equation's symbol table. */
export interface VarDef {
  /** KaTeX source for the symbol itself, e.g. `\sigma_{ij}`. */
  sym: string
  desc: Localized<InlineString>
  /** SI unit, KaTeX-rendered. Use `-` for dimensionless. */
  unit?: string
}

export interface ParagraphBlock {
  kind: 'p'
  text: Localized<InlineString>
}

export interface HeadingBlock {
  kind: 'h'
  /** Inline syntax is honoured, so a heading may carry math: `El Jacobiano $J$`. */
  text: Localized<InlineString>
  level?: 2 | 3
}

export interface MathBlock {
  kind: 'math'
  /** Display-mode KaTeX source. */
  tex: string
  /**
   * Stable id. Any `math` block with an id is pulled into the formulary at
   * `/equations`, linked back to the lesson that derives it. Ids are global -
   * keep them namespaced, e.g. `fem-stiffness-global`.
   */
  id?: string
  /** Formulary display name. Required in practice whenever `id` is set. */
  name?: Localized<InlineString>
  caption?: Localized<InlineString>
  vars?: VarDef[]
  /** Free-form formulary filters, e.g. `['elasticity', 'tensor']`. */
  tags?: string[]
}

export interface ListBlock {
  kind: 'list'
  ordered?: boolean
  items: Localized<InlineString>[]
}

export interface TableBlock {
  kind: 'table'
  head: Localized<InlineString>[]
  rows: Localized<InlineString>[][]
  caption?: Localized<InlineString>
}

export interface CalloutBlock {
  kind: 'callout'
  tone: CalloutTone
  title?: Localized<InlineString>
  text: Localized<InlineString>
}

export interface FigureBlock {
  kind: 'figure'
  diagram: DiagramId
  caption?: Localized<InlineString>
}

/** A walkthrough rendered as numbered, visually connected steps. */
export interface StepsBlock {
  kind: 'steps'
  steps: {
    title: Localized<InlineString>
    text: Localized<InlineString>
    /** Optional display equation for this step. */
    tex?: string
  }[]
}

export interface CodeBlock {
  kind: 'code'
  /** Syntax label shown on the block; not highlighted (keeps the bundle small). */
  lang?: string
  code: string
  caption?: Localized<InlineString>
}


// ---------------------------------------------------------------------------
// Course-path blocks: video, interactive lab, quiz, SOLIDWORKS steps
// ---------------------------------------------------------------------------

/**
 * A third-party video, embedded (never re-hosted). The `summary` is required:
 * the course must never put information *only* in a video, so the text says
 * what to watch for and what to take away.
 */
export interface VideoRef {
  provider: 'youtube'
  /** The 11-character YouTube id. */
  id: string
  /** The title exactly as published on YouTube - plain text, not translated. */
  title: string
  /** Channel name, credited next to the player. */
  channel: string
  /** Spoken language of the video. */
  lang: Lang
  /** Optional start offset, in seconds. */
  start?: number
  /** What to watch for / what to take away. Never claims details the text can't back. */
  summary: Localized<InlineString>
}

export interface VideoBlock {
  kind: 'video'
  video: VideoRef
  caption?: Localized<InlineString>
}

/** An interactive calculator from `src/features/labs`, embedded in a lesson. */
export interface LabBlock {
  kind: 'lab'
  lab: LabId
  /** Initial input values, keyed by the lab's own input names. */
  preset?: Record<string, number>
  caption?: Localized<InlineString>
}

/** Embeds a quiz from `src/content/quizzes` by id. */
export interface QuizBlock {
  kind: 'quiz'
  quiz: string
}

/**
 * SOLIDWORKS licence tiers. SimulationXpress ships with every SOLIDWORKS seat;
 * Standard / Professional / Premium are the Simulation add-in packages.
 */
export type SwTier = 'xpress' | 'standard' | 'professional' | 'premium'

/** One step of a SOLIDWORKS procedure. */
export interface SwStep {
  /** What to do, in the reader's language. */
  title: Localized<InlineString>
  text?: Localized<InlineString>
  /**
   * Menu / command path as it appears in the SOLIDWORKS *interface*, one
   * segment per item. `es` = Spanish UI, `en` = English UI. The block lets the
   * student pick the interface language independently of the site language.
   */
  path?: Localized<string[]>
  /** Tiers this step applies to. Omit = every tier that can run the procedure. */
  tiers?: SwTier[]
  /**
   * Older-release overrides: when the selected release year is <= `until`,
   * use this path/note instead. Only for documented differences.
   */
  variants?: { until: number; path?: Localized<string[]>; note?: Localized<InlineString> }[]
  note?: Localized<InlineString>
}

export interface SwStepsBlock {
  kind: 'sw-steps'
  title?: Localized<InlineString>
  /** Tiers that can run this procedure at all. Omit = all four. */
  tiers?: SwTier[]
  steps: SwStep[]
}

export type Block =
  | ParagraphBlock
  | HeadingBlock
  | MathBlock
  | ListBlock
  | TableBlock
  | CalloutBlock
  | FigureBlock
  | StepsBlock
  | CodeBlock
  | VideoBlock
  | LabBlock
  | QuizBlock
  | SwStepsBlock

// ---------------------------------------------------------------------------
// Diagrams
// ---------------------------------------------------------------------------

/**
 * Keys into the diagram registry in `src/components/diagrams`. Every diagram is
 * hand-authored theme-aware SVG - it inherits `currentColor`, so it inverts
 * correctly in dark mode and stays crisp at any width.
 */
export type DiagramId = ReferenceDiagramId | CourseDiagramId

export type ReferenceDiagramId =
  | 'discretization'
  | 'fea-workflow'
  | 'cae-design-cycle'
  | 'dof-element'
  | 'cantilever-intro'
  | 'stress-cube'
  | 'strain-deformation'
  | 'mohr-circle'
  | 'yield-surfaces'
  | 'plane-stress-strain'
  | 'strong-weak-form'
  | 'shape-functions-1d'
  | 'global-assembly'
  | 'gauss-quadrature'
  | 'isoparametric-mapping'
  | 'element-family'
  | 'beam-element-dof'
  | 'shell-element'
  | 'element-order'
  | 'shear-locking'
  | 'hourglassing'
  | 'mesh-quality'
  | 'mesh-convergence'
  | 'local-refinement'
  | 'defeaturing'
  | 'boundary-conditions'
  | 'stress-singularity'
  | 'contact-types'
  | 'mode-shapes'
  | 'harmonic-response'
  | 'damping-types'
  | 'explicit-vs-implicit'
  | 'nonlinear-sources'
  | 'newton-raphson'
  | 'arc-length'
  | 'stress-strain-plastic'
  | 'hyperelastic-curves'
  | 'buckling-modes'
  | 'buckling-imperfection'
  | 'heat-transfer-modes'
  | 'thermal-transient'
  | 'thermal-structural'
  | 'sn-curve'
  | 'strain-life'
  | 'miner-damage'
  | 'mean-stress-diagram'
  | 'crack-modes'
  | 'navier-stokes-control-volume'
  | 'fvm-vs-fem'
  | 'turbulence-models'
  | 'boundary-layer-yplus'
  | 'fsi-coupling'
  | 'verification-validation'
  | 'error-sources'
  | 'optimization-loop'

// ---------------------------------------------------------------------------
// Lessons & modules
// ---------------------------------------------------------------------------

export interface Lesson {
  /** Slug, unique within its module. Forms `/learn/:moduleId/:lessonId`. */
  id: string
  /** Plain text only - also used as the tutor's page context and in search. */
  title: Localized
  summary: Localized<InlineString>
  /** Estimated reading time, minutes. */
  minutes: number
  objectives: Localized[]
  blocks: Block[]
  /** Glossary entry ids surfaced alongside the lesson. */
  keyTerms?: string[]
  /** Exercise ids that practise this lesson. */
  exercises?: string[]
  /** Motivating question shown before the body ("pregunta motivadora"). */
  hook?: Localized<InlineString>
  /** What the student should already know, shown before the body. */
  prerequisites?: Localized<InlineString>[]
  /** Quick-review bullet points shown after the body ("síntesis"). */
  recap?: Localized<InlineString>[]
  /** Reference-track lessons to go deeper. */
  deepen?: { moduleId: string; lessonId: string }[]
}

export type ModuleIcon =
  | 'foundations'
  | 'mechanics'
  | 'math'
  | 'element'
  | 'mesh'
  | 'static'
  | 'dynamics'
  | 'nonlinear'
  | 'buckling'
  | 'thermal'
  | 'fatigue'
  | 'fluid'
  | 'validation'
  | 'cad'
  | 'layers'
  | 'load'

/**
 * `course`: the 8-module guided path - the course itself.
 * `reference`: the 13 in-depth topic modules, kept as advanced reference.
 */
export type Track = 'course' | 'reference'

/** Course competencies (report §02): understand, model, simulate, verify, decide. */
export type Competency = 'C1' | 'C2' | 'C3' | 'C4' | 'C5'

export interface Module {
  /** Slug used in the URL. */
  id: string
  track: Track
  /** 1-based display order *within its track*. */
  number: number
  title: Localized
  summary: Localized
  icon: ModuleIcon
  lessons: Lesson[]
  /** Achievement criterion ("criterio de logro") - course track. */
  criterion?: Localized<InlineString>
  competencies?: Competency[]
  /** The module's video - course track. */
  video?: VideoRef
}

// ---------------------------------------------------------------------------
// Exercises
// ---------------------------------------------------------------------------

export type Difficulty = 'basic' | 'intermediate' | 'advanced'

export interface GivenValue {
  sym: string
  /** KaTeX-rendered value including units, e.g. `200\,\text{GPa}`. */
  value: string
  desc: Localized<InlineString>
}

export interface SolutionStep {
  title: Localized<InlineString>
  text: Localized<InlineString>
  tex?: string
}

export interface Exercise {
  id: string
  moduleId: string
  /** Lesson this exercise practises, when it maps to exactly one. */
  lessonId?: string
  title: Localized
  difficulty: Difficulty
  /**
   * `solved` exercises reveal a full worked solution step by step;
   * `proposed` exercises offer graduated hints and a final answer to check.
   */
  kind: 'solved' | 'proposed'
  statement: Block[]
  given?: GivenValue[]
  find: Localized<InlineString>
  /** Worked solution - `solved` exercises. */
  steps?: SolutionStep[]
  /** Graduated hints - `proposed` exercises. */
  hints?: Localized<InlineString>[]
  answer?: Localized<InlineString>
  answerTex?: string
  minutes?: number
}

// ---------------------------------------------------------------------------
// Quizzes
// ---------------------------------------------------------------------------

export interface QuizOption {
  text: Localized<InlineString>
  correct?: boolean
  /** Why this option is right or wrong - shown once chosen. Required. */
  feedback: Localized<InlineString>
}

export type QuizQuestion =
  | {
      kind: 'single'
      /** Unique within the quiz. */
      id: string
      prompt: Localized<InlineString>
      /** Exactly one option has `correct: true`. */
      options: QuizOption[]
    }
  | {
      kind: 'numeric'
      id: string
      prompt: Localized<InlineString>
      answer: number
      /** Accepted relative error, e.g. 0.02 = ±2 %. */
      tolerance: number
      /** KaTeX unit shown after the input, e.g. `\\mathrm{mm}`. */
      unit?: string
      explanation: Localized<InlineString>
    }

export interface Quiz {
  id: string
  /** Course module this quiz assesses. */
  moduleId: string
  title: Localized
  questions: QuizQuestion[]
}

// ---------------------------------------------------------------------------
// Glossary
// ---------------------------------------------------------------------------

export interface GlossaryEntry {
  id: string
  term: Localized<InlineString>
  definition: Localized<InlineString>
  moduleId?: string
  /** Related glossary ids. */
  see?: string[]
}

// ---------------------------------------------------------------------------
// Library
// ---------------------------------------------------------------------------

export type ResourceKind = 'book' | 'paper' | 'course' | 'standard' | 'software' | 'video'

/**
 * How a student can legitimately get the resource.
 *  - `open`     freely and legally downloadable at `url`
 *  - `free-account` free but requires registration
 *  - `reference` catalogued for citation; commercial, no download link
 *  - `local`    a PDF the institution placed in `public/books/`
 */
export type ResourceAccess = 'open' | 'free-account' | 'reference' | 'local'

export interface Resource {
  id: string
  title: string
  authors: string[]
  year?: number
  kind: ResourceKind
  access: ResourceAccess
  url?: string
  /** Path under `public/`, e.g. `/books/apuntes-mef.pdf`. */
  file?: string
  publisher?: string
  isbn?: string
  edition?: string
  /** Module ids this resource supports. */
  modules: string[]
  description: Localized<InlineString>
  language: Lang | 'both'
  /** Surfaces the resource on the library landing row. */
  featured?: boolean
}

// ---------------------------------------------------------------------------
// Analysis types
// ---------------------------------------------------------------------------

export type AnalysisCategory =
  | 'structural'
  | 'dynamics'
  | 'thermal'
  | 'fluid'
  | 'durability'
  | 'multiphysics'

export interface AnalysisType {
  id: string
  name: Localized
  category: AnalysisCategory
  /** The engineering question this analysis answers, in one line. */
  question: Localized
  /** Governing equation, KaTeX. */
  governing: string
  governingName?: Localized
  inputs: Localized[]
  outputs: Localized[]
  assumptions: Localized[]
  whenToUse: Localized[]
  pitfalls: Localized[]
  moduleId: string
  lessonId?: string
  /** Relative solve cost, 1 (cheap) – 5 (expensive). */
  cost: 1 | 2 | 3 | 4 | 5
  linearity: 'linear' | 'nonlinear' | 'both'
}

// ---------------------------------------------------------------------------
// Derived / runtime
// ---------------------------------------------------------------------------

/** A formulary entry, derived from `MathBlock`s that carry an `id`. */
export interface EquationEntry {
  id: string
  name: Localized
  tex: string
  caption?: Localized<InlineString>
  vars?: VarDef[]
  tags: string[]
  moduleId: string
  moduleTitle: Localized
  lessonId: string
  lessonTitle: Localized
  /** Deep link to the lesson that derives it. */
  href: string
}

/** One retrievable unit of course text, consumed by search and the tutor. */
export interface SearchDoc {
  id: string
  type: 'lesson' | 'exercise' | 'equation' | 'glossary' | 'resource' | 'analysis' | 'lab' | 'benchmark'
  title: string
  /** Breadcrumb, e.g. `Módulo 3 · Formulación matemática`. */
  context: string
  body: string
  href: string
  lang: Lang
  moduleId?: string
}
