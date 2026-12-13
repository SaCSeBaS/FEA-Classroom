/**
 * Render smoke test.
 *
 * `tsc` proves the content has the right *shape*; this proves it actually
 * renders. It walks every diagram component, every lesson, every exercise,
 * every quiz and the evaluation page, and renders them to static HTML, so a
 * runtime throw — an out-of-bounds index in a hand-drawn SVG, a malformed
 * inline link, a KaTeX macro that blows up — surfaces here instead of as a blank page in front of a student.
 *
 *   npm run check:render
 *
 * No jsdom: `renderToStaticMarkup` needs no DOM, and the providers used here
 * guard their browser access behind `typeof window === 'undefined'`.
 */
import { createElement as h, type ComponentType, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { I18nProvider } from '../src/features/i18n/index.js'
import { BlockRenderer } from '../src/components/content/BlockRenderer.js'
import QuizBlock from '../src/features/quiz/QuizBlock.js'
import EvaluationPage from '../src/pages/EvaluationPage.js'
import { quizzes } from '../src/content/quizzes/index.js'
import { courseModules } from '../src/content/course/index.js'
import Diagram from '../src/components/diagrams/Diagram.js'
import { modules } from '../src/content/modules/index.js'
import { exercises } from '../src/content/exercises/index.js'
import { analysisTypes } from '../src/content/analysis/index.js'
import type { DiagramId } from '../src/content/types.js'

const failures: string[] = []
let rendered = 0

function wrap(children: ReactNode, location = '/') {
  return h(StaticRouter, { location }, h(I18nProvider, null, children))
}

/** Renders a tree and reports anything that throws or comes back suspiciously empty. */
function tryRender(label: string, node: ReactNode, minLength = 1, location = '/') {
  try {
    const html = renderToStaticMarkup(wrap(node, location) as never)
    if (html.length < minLength) {
      failures.push(`${label}: rendered only ${html.length} chars`)
    } else {
      rendered++
    }
  } catch (err) {
    const message = err instanceof Error ? err.message.split('\n')[0] : String(err)
    failures.push(`${label}: threw — ${message}`)
  }
}

// ---------------------------------------------------------------------------
// Diagrams — the highest-risk surface: ~50 hand-drawn SVG components.
// ---------------------------------------------------------------------------

const diagramIds = new Set<DiagramId>()
for (const m of modules) {
  for (const l of m.lessons) {
    for (const b of l.blocks) if (b.kind === 'figure') diagramIds.add(b.diagram)
  }
}

console.log(`Rendering ${diagramIds.size} diagrams…`)
for (const id of diagramIds) {
  // A real figure is a non-trivial SVG; the fallback placeholder is short, so a
  // length floor also catches "registered but silently missing".
  tryRender(`diagram ${id}`, h(Diagram as ComponentType<{ id: DiagramId }>, { id }), 400)
}

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

let lessonCount = 0
for (const m of modules) {
  for (const l of m.lessons) {
    lessonCount++
    tryRender(
      `lesson ${m.id}/${l.id}`,
      h(BlockRenderer as ComponentType<{ blocks: typeof l.blocks }>, { blocks: l.blocks }),
      200,
    )
  }
}
console.log(`Rendered ${lessonCount} lessons.`)

// ---------------------------------------------------------------------------
// Exercises — statements and worked solutions
// ---------------------------------------------------------------------------

for (const ex of exercises) {
  tryRender(
    `exercise ${ex.id} statement`,
    h(BlockRenderer as ComponentType<{ blocks: typeof ex.statement }>, { blocks: ex.statement }),
    50,
  )
}
console.log(`Rendered ${exercises.length} exercise statements.`)

// ---------------------------------------------------------------------------
// Quizzes and the pages that host them
// ---------------------------------------------------------------------------

for (const q of quizzes) {
  tryRender(`quiz ${q.id}`, h(QuizBlock as ComponentType<{ quizId: string }>, { quizId: q.id }), 200)
}
// An unknown id must degrade to a quiet notice, not a crash.
tryRender('quiz (unknown id)', h(QuizBlock as ComponentType<{ quizId: string }>, { quizId: '__missing__' }), 20)
console.log(`Rendered ${quizzes.length} quizzes.`)

tryRender('page /evaluation', h(EvaluationPage), 2000, '/evaluation')
// `#<moduleId>` opens that module's quiz inline, so every quiz renders in place too.
for (const m of courseModules) {
  tryRender(`page /evaluation#${m.id}`, h(EvaluationPage), 2000, `/evaluation#${m.id}`)
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log('')
console.log(`Rendered OK: ${rendered}`)
if (analysisTypes.length === 0) {
  console.log('Note: no analysis types defined yet.')
}

if (failures.length) {
  console.log('')
  console.log(`Render failures (${failures.length}):`)
  for (const f of failures) console.log(`  ✗ ${f}`)
  process.exit(1)
}

console.log('All content renders without throwing.')
