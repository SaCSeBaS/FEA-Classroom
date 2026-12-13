/**
 * Course content integrity check.
 *
 * The curriculum is large and cross-referenced - lessons link to other lessons,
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
import { quizzes } from '../src/content/quizzes/index.js'
import { LAB_IDS, LAB_PRESET_KEYS } from '../src/content/labs.js'
import type { Block, Lesson, Localized, VideoRef } from '../src/content/types.js'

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
const quizIds = new Set(quizzes.map((q) => q.id))
const labIds = new Set<string>(LAB_IDS)
const SW_TIERS = new Set(['xpress', 'standard', 'professional', 'premium'])

// Diagram ids actually registered in the component files.
const diagramDir = join(here, '..', 'src', 'components', 'diagrams')
const registeredDiagrams = new Set<string>()
for (const file of readdirSync(diagramDir)) {
  if (!file.endsWith('.tsx') || file === 'Diagram.tsx' || file === 'primitives.tsx') continue
  const src = readFileSync(join(diagramDir, file), 'utf8')
  // Parse only the registry object literal - scanning the whole file would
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
const PLACEHOLDER = /^(todo|tbd|pendiente|placeholder|xxx|lorem ipsum|\.\.\.)[\s.:;!\u2014-]*$/i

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
      fail(`${where}: placeholder ${lang} text - "${text.slice(0, 50)}"`)
    }
  }
}

/**
 * A handful of fields are consumed as plain strings - lesson titles become the
 * tutor's page context and search result labels, module titles appear in
 * breadcrumbs. Inline markup there would leak `$\sigma$` into a prompt or a
 * result row, so flag it. Everywhere else now goes through `InlineText`.
 */
const INLINE_MARKUP = /(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/

function checkPlain(value: Localized | undefined, where: string) {
  if (!value) return
  for (const lang of ['es', 'en'] as const) {
    if (typeof value[lang] === 'string' && INLINE_MARKUP.test(value[lang])) {
      fail(`${where}: ${lang} must be plain text - it is rendered unparsed (found inline markup)`)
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
    fail(`${where}: KaTeX error - ${message}`)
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

function checkVideo(v: VideoRef, where: string) {
  if (v.provider !== 'youtube') fail(`${where}: unknown video provider "${v.provider}"`)
  if (!/^[A-Za-z0-9_-]{11}$/.test(v.id)) fail(`${where}: "${v.id}" is not a YouTube video id`)
  if (!v.title.trim()) fail(`${where}: video has no title`)
  if (!v.channel.trim()) fail(`${where}: video has no channel credit`)
  if (v.start !== undefined && (!Number.isInteger(v.start) || v.start < 0)) {
    fail(`${where}: video start must be a non-negative integer number of seconds`)
  }
  // The text must stand on its own - a video never carries information alone.
  checkLocalized(v.summary, `${where} video summary`)
  for (const s of localizedStrings(v.summary)) checkLinks(s, `${where} video summary`)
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
    case 'video':
      checkVideo(block.video, where)
      checkLocalized(block.caption, `${where} caption`)
      break
    case 'lab':
      if (!labIds.has(block.lab)) fail(`${where}: unknown lab "${block.lab}"`)
      checkLocalized(block.caption, `${where} caption`)
      for (const [k, v] of Object.entries(block.preset ?? {})) {
        if (!Number.isFinite(v)) fail(`${where}: preset "${k}" is not a finite number`)
        const allowed: Record<string, string> | undefined = (LAB_PRESET_KEYS as Record<string, Record<string, string>>)[block.lab]
        if (allowed && !(k in allowed)) fail(`${where}: lab "${block.lab}" has no preset input "${k}"`)
      }
      break
    case 'quiz':
      if (!quizIds.has(block.quiz)) fail(`${where}: quiz "${block.quiz}" does not exist`)
      break
    case 'sw-steps':
      checkLocalized(block.title, `${where} title`)
      if (block.steps.length === 0) fail(`${where}: no steps`)
      for (const t of block.tiers ?? []) if (!SW_TIERS.has(t)) fail(`${where}: unknown tier "${t}"`)
      block.steps.forEach((st, i) => {
        const sw = `${where} step ${i}`
        checkLocalized(st.title, `${sw} title`)
        checkLocalized(st.text, `${sw} text`)
        checkLocalized(st.note, `${sw} note`)
        for (const s of [...localizedStrings(st.text), ...localizedStrings(st.note)]) checkLinks(s, sw)
        for (const t of st.tiers ?? []) if (!SW_TIERS.has(t)) fail(`${sw}: unknown tier "${t}"`)
        const paths = [st.path, ...(st.variants ?? []).map((v) => v.path)]
        for (const path of paths) {
          if (!path) continue
          if (path.es.length === 0 || path.en.length === 0) fail(`${sw}: menu path missing in one interface language`)
          if ([...path.es, ...path.en].some((seg) => !seg.trim())) fail(`${sw}: empty menu path segment`)
        }
        for (const v of st.variants ?? []) {
          if (!Number.isInteger(v.until) || v.until < 2010 || v.until > 2030) fail(`${sw}: variant "until" must be a release year`)
          checkLocalized(v.note, `${sw} variant note`)
        }
      })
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

const positionInTrack = new Map<string, number>()
modules.forEach((m) => {
  const where = `module ${m.id}`
  const position = (positionInTrack.get(m.track) ?? 0) + 1
  positionInTrack.set(m.track, position)
  if (m.track !== 'course' && m.track !== 'reference') fail(`${where}: unknown track "${m.track}"`)
  if (m.number !== position) {
    fail(`${where}: number is ${m.number} but it sits at position ${position} of the ${m.track} track`)
  }
  if (m.track === 'course') {
    if (!m.criterion) fail(`${where}: course module has no achievement criterion`)
    checkLocalized(m.criterion, `${where} criterion`)
    if (!m.video) fail(`${where}: course module has no video`)
    else checkVideo(m.video, where)
    if (!m.competencies?.length) warn(`${where}: no competencies`)
    if (!quizzes.some((q) => q.moduleId === m.id)) warn(`${where}: no quiz`)
    if (!exercises.some((e) => e.moduleId === m.id)) warn(`${where}: no exercises`)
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
    if (lesson.blocks.length < 5) warn(`${lw}: only ${lesson.blocks.length} blocks - thin lesson`)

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

    checkLocalized(lesson.hook, `${lw} hook`)
    lesson.prerequisites?.forEach((p, i) => checkLocalized(p, `${lw} prerequisite ${i}`))
    lesson.recap?.forEach((r, i) => checkLocalized(r, `${lw} recap ${i}`))
    for (const text of [
      ...localizedStrings(lesson.hook),
      ...(lesson.prerequisites ?? []).flatMap(localizedStrings),
      ...(lesson.recap ?? []).flatMap(localizedStrings),
    ]) {
      checkLinks(text, lw)
    }
    for (const d of lesson.deepen ?? []) {
      if (!lessonKeys.has(`${d.moduleId}/${d.lessonId}`)) fail(`${lw}: deepen link ${d.moduleId}/${d.lessonId} does not exist`)
    }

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
// Quizzes
// ---------------------------------------------------------------------------

const seenQuizIds = new Set<string>()
let questionCount = 0
quizzes.forEach((q) => {
  const where = `quiz ${q.id}`
  if (seenQuizIds.has(q.id)) fail(`${where}: duplicate id`)
  seenQuizIds.add(q.id)
  if (!moduleIds.has(q.moduleId)) fail(`${where}: unknown moduleId "${q.moduleId}"`)
  checkLocalized(q.title, `${where} title`)
  checkPlain(q.title, `${where} title`)
  if (q.questions.length === 0) fail(`${where}: no questions`)
  const seenQ = new Set<string>()
  q.questions.forEach((question) => {
    questionCount++
    const qw = `${where} question ${question.id}`
    if (seenQ.has(question.id)) fail(`${qw}: duplicate question id`)
    seenQ.add(question.id)
    checkLocalized(question.prompt, `${qw} prompt`)
    for (const s of localizedStrings(question.prompt)) checkLinks(s, qw)
    if (question.kind === 'single') {
      if (question.options.length < 2) fail(`${qw}: needs at least two options`)
      const correct = question.options.filter((o) => o.correct).length
      if (correct !== 1) fail(`${qw}: must have exactly one correct option (has ${correct})`)
      question.options.forEach((o, i) => {
        checkLocalized(o.text, `${qw} option ${i}`)
        // Explanatory feedback on every option, not just right/wrong (report §13).
        if (!o.feedback) fail(`${qw} option ${i}: no feedback`)
        checkLocalized(o.feedback, `${qw} option ${i} feedback`)
        for (const s of localizedStrings(o.feedback)) checkLinks(s, `${qw} option ${i}`)
      })
    } else if (question.kind === 'numeric') {
      if (!Number.isFinite(question.answer)) fail(`${qw}: answer is not a finite number`)
      if (!(question.tolerance > 0 && question.tolerance < 1)) fail(`${qw}: tolerance must be a relative value in (0, 1)`)
      if (question.unit) checkTex(question.unit, `${qw} unit`)
      checkLocalized(question.explanation, `${qw} explanation`)
      for (const s of localizedStrings(question.explanation)) checkLinks(s, qw)
    } else {
      fail(`${qw}: unknown question kind`)
    }
  })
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
    fail(`${where}: access is "reference" but it has a url - commercial titles must not be linked`)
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

// Diagrams that exist but nothing uses - not an error, just dead weight.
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
console.log(`  modules        ${modules.length} (${modules.filter((m) => m.track === 'course').length} course, ${modules.filter((m) => m.track === 'reference').length} reference)`)
console.log(`  lessons        ${lessonCount}`)
console.log(`  blocks         ${blockCount}`)
console.log(`  equations      ${equationCount} (with formulary ids)`)
console.log(`  exercises      ${exercises.length} (${exercises.filter((e) => e.kind === 'solved').length} solved)`)
console.log(`  quizzes        ${quizzes.length} (${questionCount} questions)`)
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
