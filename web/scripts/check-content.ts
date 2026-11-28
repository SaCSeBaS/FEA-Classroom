/**
 * Course content integrity check.
 *
 * The curriculum is large and cross-referenced — lessons link to other lessons,
 * exercises point at lessons, equations anchor back into the lesson that
 * derives them, and figures name diagrams that live in a separate registry.
 * TypeScript checks the *shapes*; this checks the *references*, which is where
 * a sixty-lesson course actually rots.
 *
 *   npm run check:content
 */
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import katex from 'katex'
import { modules } from '../src/content/modules/index.js'
import { exercises } from '../src/content/exercises/index.js'
import { glossary } from '../src/content/glossary/index.js'
import { resources } from '../src/content/library/index.js'
import { analysisTypes } from '../src/content/analysis/index.js'
import type { Block, Lesson, Localized } from '../src/content/types.js'

const here = dirname(fileURLToPath(import.meta.url))
// Sets, not arrays: every Localized value is checked in both languages, so an
// issue in shared data (a dead link in a caption, say) would otherwise be
// reported once per language.
const problems = new Set<string>()
const warnings = new Set<string>()

const fail = (msg: string) => problems.add(msg)
const warn = (msg: string) => warnings.add(msg)

// ---------------------------------------------------------------------------
// Reference tables
// ---------------------------------------------------------------------------

const lessonKeys = new Set<string>()
const lessonTitles = new Map<string, string>()
for (const m of modules) {
  for (const l of m.lessons) {
    lessonKeys.add(`${m.id}/${l.id}`)
    lessonTitles.set(`${m.id}/${l.id}`, l.title.en)
  }
}
const glossaryIds = new Set(glossary.map((g) => g.id))
const exerciseIds = new Set(exercises.map((e) => e.id))
const moduleIds = new Set(modules.map((m) => m.id))

// Diagram ids actually registered in the component files.
const diagramDir = join(here, '..', 'src', 'components', 'diagrams')
const registeredDiagrams = new Set<string>()
for (const file of readdirSync(diagramDir)) {
  if (!file.endsWith('.tsx') || file === 'Diagram.tsx' || file === 'primitives.tsx') continue
  const src = readFileSync(join(diagramDir, file), 'utf8')
  // Parse only the registry object literal — scanning the whole file would
  // sweep up SVG prop names (x1, y2, cls…) as if they were diagram ids.
  // Registry bodies hold no nested braces, so a non-greedy match is safe.
  const registry = /export const \w+Diagrams\s*:\s*DiagramRegistry\s*=\s*\{([^}]*)\}/.exec(src)
  if (!registry) {
    fail(`${file}: no "export const …Diagrams: DiagramRegistry = { … }" found`)
    continue
  }
  for (const match of registry[1].matchAll(/'?([a-zA-Z0-9-]+)'?\s*:/g)) {
    registeredDiagrams.add(match[1])
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Matches a stub and nothing else.
 *
 * Anchored at both ends deliberately: *todo* is an extremely common Spanish
 * word, so a prefix match flags real prose like "Todo esto exige linealidad".
 * A genuine stub is the bare token, optionally with trailing punctuation.
 */
const PLACEHOLDER = /^(todo|tbd|pendiente|placeholder|xxx|lorem ipsum|\.\.\.)[\s.:;!—-]*$/i

function checkLocalized(
  value: Localized | undefined,
  where: string,
  /** Table header cells are legitimately blank above a row-label column. */
  opts: { allowEmpty?: boolean } = {},
) {
  if (!value) return
  for (const lang of ['es', 'en'] as const) {
    const text = value[lang]
    if (typeof text !== 'string') {
      fail(`${where}: ${lang} is not a string`)
    } else if (text.trim() === '') {
      if (!opts.allowEmpty) fail(`${where}: empty ${lang} string`)
    } else if (PLACEHOLDER.test(text.trim())) {
      fail(`${where}: placeholder ${lang} text — "${text.slice(0, 50)}"`)
    }
  }
}

/**
 * A handful of fields are consumed as plain strings — lesson titles become the
 * tutor's page context and search result labels, module titles appear in
 * breadcrumbs. Inline markup there would leak `$\sigma$` into a prompt or a
 * result row, so flag it. Everywhere else now goes through `InlineText`.
 */
const INLINE_MARKUP = /(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/

function checkPlain(value: Localized | undefined, where: string) {
  if (!value) return
  for (const lang of ['es', 'en'] as const) {
    if (typeof value[lang] === 'string' && INLINE_MARKUP.test(value[lang])) {
      fail(`${where}: ${lang} must be plain text — it is rendered unparsed (found inline markup)`)
    }
  }
}

function checkTex(tex: string, where: string) {
  try {
    katex.renderToString(tex, {
      displayMode: true,
      throwOnError: true,
      strict: false,
      trust: false,
      macros: {
        '\\dd': '\\mathrm{d}',
        '\\vec': '\\boldsymbol{#1}',
        '\\mat': '\\boldsymbol{#1}',
        '\\T': '^{\\mathsf{T}}',
        '\\pd': '\\frac{\\partial #1}{\\partial #2}',
        '\\avg': '\\langle #1 \\rangle',
      },
    })
  } catch (err) {
    const message = err instanceof Error ? err.message.split('\n')[0] : String(err)
    fail(`${where}: KaTeX error — ${message}`)
  }
}

/** Internal links in prose, e.g. [Weak form](/learn/formulation/weak-form). */
function checkLinks(text: string, where: string) {
  for (const match of text.matchAll(/\[[^\]]*\]\((\/[^)]*)\)/g)) {
    const href = match[1]
    const [path, hash] = href.split('#')
    const parts = path.split('/').filter(Boolean)

    if (parts[0] === 'learn' && parts.length === 3) {
      if (!lessonKeys.has(`${parts[1]}/${parts[2]}`)) {
        fail(`${where}: dead lesson link ${href}`)
      }
    } else if (parts[0] === 'learn' && parts.length === 2) {
      if (!moduleIds.has(parts[1])) fail(`${where}: dead module link ${href}`)
    } else if (parts[0] === 'exercises' && parts.length === 2) {
      if (!exerciseIds.has(parts[1])) fail(`${where}: dead exercise link ${href}`)
    } else if (parts[0] === 'glossary' && hash) {
      if (!glossaryIds.has(hash)) fail(`${where}: dead glossary link ${href}`)
    }
  }
}

function localizedStrings(value: Localized | undefined): string[] {
  return value ? [value.es, value.en].filter((s) => typeof s === 'string') : []
}

/** Walks every authored string in a block, checking text, links and TeX. */
function checkBlock(block: Block, where: string) {
  switch (block.kind) {
    case 'p':
    case 'h':
      checkLocalized(block.text, where)
      for (const s of localizedStrings(block.text)) checkLinks(s, where)
      break
    case 'math':
      checkTex(block.tex, where)
      checkLocalized(block.name, `${where} name`)
      checkLocalized(block.caption, `${where} caption`)
      for (const s of localizedStrings(block.caption)) checkLinks(s, where)
      if (block.id && !block.name) warn(`${where}: math block has id "${block.id}" but no name`)
      for (const v of block.vars ?? []) {
        checkLocalized(v.desc, `${where} var ${v.sym}`)
        checkTex(v.sym, `${where} var symbol`)
        if (v.unit) checkTex(v.unit, `${where} var unit`)
      }
      break
    case 'list':
      block.items.forEach((item, i) => {
        checkLocalized(item, `${where} item ${i}`)
        for (const s of localizedStrings(item)) checkLinks(s, `${where} item ${i}`)
      })
      break
    case 'table':
      block.head.forEach((h, i) =>
        checkLocalized(h, `${where} head ${i}`, { allowEmpty: true }),
      )
      block.rows.forEach((row, r) => {
        if (row.length !== block.head.length) {
          fail(`${where}: row ${r} has ${row.length} cells but header has ${block.head.length}`)
        }
        row.forEach((cell, c) => {
          checkLocalized(cell, `${where} cell ${r},${c}`)
          for (const s of localizedStrings(cell)) checkLinks(s, `${where} cell ${r},${c}`)
        })
      })
      checkLocalized(block.caption, `${where} caption`)
      break
    case 'callout':
      checkLocalized(block.title, `${where} title`)
      checkLocalized(block.text, where)
      for (const s of localizedStrings(block.text)) checkLinks(s, where)
      break
    case 'figure':
      if (!registeredDiagrams.has(block.diagram)) {
        fail(`${where}: figure "${block.diagram}" is not registered in any diagram file`)
      }
      checkLocalized(block.caption, `${where} caption`)
      break
    case 'steps':
      block.steps.forEach((step, i) => {
        checkLocalized(step.title, `${where} step ${i} title`)
        checkLocalized(step.text, `${where} step ${i} text`)
        for (const s of localizedStrings(step.text)) checkLinks(s, `${where} step ${i}`)
        if (step.tex) checkTex(step.tex, `${where} step ${i} tex`)
      })
      break
    case 'code':
      checkLocalized(block.caption, `${where} caption`)
      break
  }
}

// ---------------------------------------------------------------------------
// Modules & lessons
// ---------------------------------------------------------------------------

const seenEquationIds = new Map<string, string>()
let lessonCount = 0
let blockCount = 0
let equationCount = 0

modules.forEach((m, index) => {
  const where = `module ${m.id}`
  if (m.number !== index + 1) {
    fail(`${where}: number is ${m.number} but it sits at position ${index + 1}`)
  }
  checkLocalized(m.title, `${where} title`)
  checkPlain(m.title, `${where} title`)
  checkLocalized(m.summary, `${where} summary`)
  if (m.lessons.length === 0) fail(`${where}: has no lessons`)

  const seenLessonIds = new Set<string>()
  m.lessons.forEach((lesson: Lesson) => {
    lessonCount++
    const lw = `${m.id}/${lesson.id}`
    if (seenLessonIds.has(lesson.id)) fail(`${lw}: duplicate lesson id within module`)
    seenLessonIds.add(lesson.id)

    checkLocalized(lesson.title, `${lw} title`)
    checkPlain(lesson.title, `${lw} title`)
    checkLocalized(lesson.summary, `${lw} summary`)
    if (!lesson.minutes || lesson.minutes < 1) fail(`${lw}: missing or invalid minutes`)
    if (lesson.objectives.length === 0) warn(`${lw}: no objectives`)
    lesson.objectives.forEach((o, i) => checkLocalized(o, `${lw} objective ${i}`))
    if (lesson.blocks.length < 5) warn(`${lw}: only ${lesson.blocks.length} blocks — thin lesson`)

    lesson.blocks.forEach((block, i) => {
      blockCount++
      checkBlock(block, `${lw} block ${i} (${block.kind})`)
      if (block.kind === 'math' && block.id) {
        equationCount++
        const prior = seenEquationIds.get(block.id)
        if (prior) fail(`${lw}: duplicate equation id "${block.id}" (also in ${prior})`)
        else seenEquationIds.set(block.id, lw)
      }
    })

    for (const term of lesson.keyTerms ?? []) {
      if (!glossaryIds.has(term)) fail(`${lw}: keyTerm "${term}" is not in the glossary`)
    }
    for (const ex of lesson.exercises ?? []) {
      if (!exerciseIds.has(ex)) fail(`${lw}: exercise "${ex}" does not exist`)
    }
  })
})

// ---------------------------------------------------------------------------
// Exercises
// ---------------------------------------------------------------------------

const seenExerciseIds = new Set<string>()
exercises.forEach((ex) => {
  const where = `exercise ${ex.id}`
  if (seenExerciseIds.has(ex.id)) fail(`${where}: duplicate id`)
  seenExerciseIds.add(ex.id)

  if (!moduleIds.has(ex.moduleId)) fail(`${where}: unknown moduleId "${ex.moduleId}"`)
  if (ex.lessonId && !lessonKeys.has(`${ex.moduleId}/${ex.lessonId}`)) {
    fail(`${where}: lessonId "${ex.moduleId}/${ex.lessonId}" does not exist`)
  }

  checkLocalized(ex.title, `${where} title`)
  checkPlain(ex.title, `${where} title`)
  checkLocalized(ex.find, `${where} find`)
  ex.statement.forEach((b, i) => checkBlock(b, `${where} statement ${i}`))

  for (const g of ex.given ?? []) {
    if (g.sym !== '-') checkTex(g.sym, `${where} given symbol`)
    checkTex(g.value, `${where} given value`)
    checkLocalized(g.desc, `${where} given desc`)
  }

  if (ex.kind === 'solved') {
    if (!ex.steps || ex.steps.length === 0) fail(`${where}: solved exercise has no steps`)
  } else if (!ex.hints || ex.hints.length === 0) {
    warn(`${where}: proposed exercise has no hints`)
  }

  ex.steps?.forEach((s, i) => {
    checkLocalized(s.title, `${where} step ${i} title`)
    checkLocalized(s.text, `${where} step ${i} text`)
    if (s.tex) checkTex(s.tex, `${where} step ${i} tex`)
  })
  ex.hints?.forEach((h, i) => checkLocalized(h, `${where} hint ${i}`))
  checkLocalized(ex.answer, `${where} answer`)
  if (ex.answerTex) checkTex(ex.answerTex, `${where} answerTex`)
  if (!ex.answer) warn(`${where}: no answer`)
})

// ---------------------------------------------------------------------------
// Glossary, library, analysis types
// ---------------------------------------------------------------------------

const seenGlossaryIds = new Set<string>()
glossary.forEach((g) => {
  const where = `glossary ${g.id}`
  if (seenGlossaryIds.has(g.id)) fail(`${where}: duplicate id`)
  seenGlossaryIds.add(g.id)
  checkLocalized(g.term, `${where} term`)
  checkLocalized(g.definition, `${where} definition`)
  if (g.moduleId && !moduleIds.has(g.moduleId)) fail(`${where}: unknown moduleId "${g.moduleId}"`)
  for (const ref of g.see ?? []) {
    if (!glossaryIds.has(ref)) fail(`${where}: "see also" points at missing entry "${ref}"`)
  }
})

const seenResourceIds = new Set<string>()
resources.forEach((r) => {
  const where = `resource ${r.id}`
  if (seenResourceIds.has(r.id)) fail(`${where}: duplicate id`)
  seenResourceIds.add(r.id)
  checkLocalized(r.description, `${where} description`)
  if (!r.title.trim()) fail(`${where}: empty title`)
  if (r.authors.length === 0) warn(`${where}: no authors`)
  for (const m of r.modules) {
    if (!moduleIds.has(m)) fail(`${where}: unknown module "${m}"`)
  }
  // The library's legal rule: commercial titles are catalogued, never linked.
  if (r.access === 'reference' && r.url) {
    fail(`${where}: access is "reference" but it has a url — commercial titles must not be linked`)
  }
  if ((r.access === 'open' || r.access === 'free-account') && !r.url) {
    fail(`${where}: access is "${r.access}" but there is no url`)
  }
  if (r.access === 'local' && !r.file) fail(`${where}: access is "local" but there is no file path`)
})

const seenAnalysisIds = new Set<string>()
analysisTypes.forEach((a) => {
  const where = `analysis ${a.id}`
  if (seenAnalysisIds.has(a.id)) fail(`${where}: duplicate id`)
  seenAnalysisIds.add(a.id)
  checkLocalized(a.name, `${where} name`)
  checkLocalized(a.question, `${where} question`)
  checkTex(a.governing, `${where} governing`)
  if (!moduleIds.has(a.moduleId)) fail(`${where}: unknown moduleId "${a.moduleId}"`)
  if (a.lessonId && !lessonKeys.has(`${a.moduleId}/${a.lessonId}`)) {
    fail(`${where}: lessonId "${a.moduleId}/${a.lessonId}" does not exist`)
  }
  for (const [key, list] of [
    ['inputs', a.inputs],
    ['outputs', a.outputs],
    ['assumptions', a.assumptions],
    ['whenToUse', a.whenToUse],
    ['pitfalls', a.pitfalls],
  ] as const) {
    if (list.length === 0) warn(`${where}: empty ${key}`)
    list.forEach((v, i) => checkLocalized(v, `${where} ${key} ${i}`))
  }
})

// Diagrams that exist but nothing uses — not an error, just dead weight.
const usedDiagrams = new Set<string>()
for (const m of modules) {
  for (const l of m.lessons) {
    for (const b of l.blocks) if (b.kind === 'figure') usedDiagrams.add(b.diagram)
  }
}
for (const d of registeredDiagrams) {
  if (!usedDiagrams.has(d)) warn(`diagram "${d}" is registered but no lesson uses it`)
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log('Course content check')
console.log('────────────────────')
console.log(`  modules        ${modules.length}`)
console.log(`  lessons        ${lessonCount}`)
console.log(`  blocks         ${blockCount}`)
console.log(`  equations      ${equationCount} (with formulary ids)`)
console.log(`  exercises      ${exercises.length} (${exercises.filter((e) => e.kind === 'solved').length} solved)`)
console.log(`  glossary       ${glossary.length}`)
console.log(`  resources      ${resources.length}`)
console.log(`  analysis types ${analysisTypes.length}`)
console.log(`  diagrams       ${registeredDiagrams.size} registered, ${usedDiagrams.size} used`)
console.log('')

if (warnings.size) {
  console.log(`Warnings (${warnings.size}):`)
  for (const w of warnings) console.log(`  ! ${w}`)
  console.log('')
}

if (problems.size) {
  console.log(`Problems (${problems.size}):`)
  for (const p of problems) console.log(`  ✗ ${p}`)
  process.exit(1)
}

console.log('No problems found.')
