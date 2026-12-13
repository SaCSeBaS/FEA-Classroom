import MiniSearch from 'minisearch'
import type { Lang, SearchDoc } from '@/content/types'
import {
  analysisTypes,
  equations,
  exercises,
  glossary,
  lessonHref,
  moduleLabel as labelFor,
  modules,
  resources,
} from '@/content'
import { stripInline } from '@/components/content/InlineText'
import { verificationItems } from '@/content/verification'
import { labMeta } from '@/features/labs/meta'

/**
 * Flattens the whole course into retrievable documents for one language.
 *
 * The same documents serve two consumers: the ⌘K palette, and the AI tutor's
 * retrieval step. Keeping them identical means the tutor can only ever cite
 * something a student could also have found by searching.
 */
export function buildSearchDocs(lang: Lang): SearchDoc[] {
  const docs: SearchDoc[] = []

  // --- lessons -------------------------------------------------------------
  for (const module of modules) {
    const moduleLabel = `${labelFor(module, lang)} · ${module.title[lang]}`
    for (const lesson of module.lessons) {
      const parts: string[] = [lesson.title[lang], lesson.summary[lang]]
      for (const o of lesson.objectives) parts.push(o[lang])
      if (lesson.hook) parts.push(lesson.hook[lang])
      for (const p of lesson.prerequisites ?? []) parts.push(p[lang])
      for (const r of lesson.recap ?? []) parts.push(r[lang])

      for (const block of lesson.blocks) {
        switch (block.kind) {
          case 'p':
          case 'h':
            parts.push(block.text[lang])
            break
          case 'list':
            for (const item of block.items) parts.push(item[lang])
            break
          case 'callout':
            if (block.title) parts.push(block.title[lang])
            parts.push(block.text[lang])
            break
          case 'math':
            if (block.name) parts.push(block.name[lang])
            if (block.caption) parts.push(block.caption[lang])
            if (block.vars) for (const v of block.vars) parts.push(v.desc[lang])
            break
          case 'table':
            for (const h of block.head) parts.push(h[lang])
            for (const row of block.rows) for (const cell of row) parts.push(cell[lang])
            if (block.caption) parts.push(block.caption[lang])
            break
          case 'steps':
            for (const s of block.steps) {
              parts.push(s.title[lang])
              parts.push(s.text[lang])
            }
            break
          case 'figure':
            if (block.caption) parts.push(block.caption[lang])
            break
          case 'code':
            if (block.caption) parts.push(block.caption[lang])
            break
          case 'video':
            parts.push(block.video.title, block.video.summary[lang])
            if (block.caption) parts.push(block.caption[lang])
            break
          case 'lab':
            if (block.caption) parts.push(block.caption[lang])
            break
          case 'sw-steps':
            if (block.title) parts.push(block.title[lang])
            for (const st of block.steps) {
              parts.push(st.title[lang])
              if (st.text) parts.push(st.text[lang])
              // Both interface languages: a student searching the English menu
              // name should land here even when reading in Spanish.
              if (st.path) parts.push(st.path.es.join(' '), st.path.en.join(' '))
              if (st.note) parts.push(st.note[lang])
            }
            break
          case 'quiz':
            // Deliberately not indexed: search must not surface quiz answers.
            break
        }
      }

      docs.push({
        id: `lesson:${module.id}/${lesson.id}`,
        type: 'lesson',
        title: lesson.title[lang],
        context: moduleLabel,
        body: stripInline(parts.join(' ')),
        href: lessonHref(module.id, lesson.id),
        lang,
        moduleId: module.id,
      })
    }
  }

  // --- exercises -----------------------------------------------------------
  for (const ex of exercises) {
    const parts: string[] = [ex.title[lang], ex.find[lang]]
    for (const block of ex.statement) {
      if (block.kind === 'p') parts.push(block.text[lang])
      if (block.kind === 'callout') parts.push(block.text[lang])
      if (block.kind === 'list') for (const i of block.items) parts.push(i[lang])
    }
    for (const s of ex.steps ?? []) {
      parts.push(s.title[lang])
      parts.push(s.text[lang])
    }
    for (const h of ex.hints ?? []) parts.push(h[lang])
    if (ex.answer) parts.push(ex.answer[lang])

    docs.push({
      id: `exercise:${ex.id}`,
      type: 'exercise',
      title: ex.title[lang],
      context:
        lang === 'es'
          ? ex.kind === 'solved'
            ? 'Ejercicio resuelto'
            : 'Ejercicio propuesto'
          : ex.kind === 'solved'
            ? 'Solved exercise'
            : 'Proposed exercise',
      body: stripInline(parts.join(' ')),
      href: `/exercises/${ex.id}`,
      lang,
      moduleId: ex.moduleId,
    })
  }

  // --- equations -----------------------------------------------------------
  for (const eq of equations) {
    const parts = [eq.name[lang], eq.tex, ...(eq.caption ? [eq.caption[lang]] : []), ...eq.tags]
    for (const v of eq.vars ?? []) parts.push(`${v.sym} ${v.desc[lang]}`)
    docs.push({
      id: `equation:${eq.id}`,
      type: 'equation',
      // Titles are shown raw in the palette and sent to the tutor as context,
      // so strip any inline markup rather than showing `$\sigma$` literally.
      title: stripInline(eq.name[lang]),
      context: `${lang === 'es' ? 'Fórmula' : 'Formula'} · ${eq.lessonTitle[lang]}`,
      body: stripInline(parts.join(' ')),
      href: eq.href,
      lang,
      moduleId: eq.moduleId,
    })
  }

  // --- glossary ------------------------------------------------------------
  for (const g of glossary) {
    docs.push({
      id: `glossary:${g.id}`,
      type: 'glossary',
      // Both languages in the body: a student searching the English term should
      // find the Spanish entry and vice versa.
      title: stripInline(g.term[lang]),
      context: lang === 'es' ? 'Glosario' : 'Glossary',
      body: stripInline(`${g.term.es} ${g.term.en} ${g.definition[lang]}`),
      href: `/glossary#${g.id}`,
      lang,
      moduleId: g.moduleId,
    })
  }

  // --- library -------------------------------------------------------------
  for (const r of resources) {
    docs.push({
      id: `resource:${r.id}`,
      type: 'resource',
      title: r.title,
      context: r.authors.join(', '),
      body: `${r.title} ${r.authors.join(' ')} ${r.description[lang]} ${r.publisher ?? ''}`,
      href: `/library#${r.id}`,
      lang,
    })
  }

  // --- interactive labs ----------------------------------------------------
  for (const lab of labMeta) {
    docs.push({
      id: `lab:${lab.id}`,
      type: 'lab',
      title: stripInline(lab.title[lang]),
      context:
        lang === 'es'
          ? `Laboratorio · ${lab.kind === 'fem' ? 'solución MEF' : 'calculadora analítica'}`
          : `Lab · ${lab.kind === 'fem' ? 'FEM solve' : 'analytical calculator'}`,
      body: stripInline(`${lab.title[lang]} ${lab.summary[lang]} ${lab.keywords.join(' ')}`),
      href: `/labs/${lab.id}`,
      lang,
    })
  }

  // --- verification: reference problems, benchmarks, error cases -----------
  for (const v of verificationItems) {
    if (v.kind === 'section') continue
    const kindLabel: Record<string, [string, string]> = {
      benchmark: ['Problema de referencia', 'Reference problem'],
      standard: ['Benchmark publicado', 'Published benchmark'],
      'error-case': ['Error deliberado', 'Deliberate error'],
      acceptance: ['Protocolo de aceptación', 'Acceptance protocol'],
      stage: ['Cómo documentar una práctica', 'Documenting a practice'],
    }
    const [es, en] = kindLabel[v.kind] ?? ['Verificación', 'Verification']
    docs.push({
      id: `verification:${v.id}`,
      type: 'benchmark',
      title: stripInline(v.title[lang]),
      context: `${lang === 'es' ? 'Verificación' : 'Verification'} · ${lang === 'es' ? es : en}`,
      body: stripInline(`${v.title[lang]} ${v.summary?.[lang] ?? ''}`),
      href: v.href,
      lang,
    })
  }

  // --- analysis types ------------------------------------------------------
  for (const a of analysisTypes) {
    const parts = [
      a.name[lang],
      a.question[lang],
      ...a.inputs.map((i) => i[lang]),
      ...a.outputs.map((o) => o[lang]),
      ...a.whenToUse.map((w) => w[lang]),
      ...a.pitfalls.map((p) => p[lang]),
    ]
    docs.push({
      id: `analysis:${a.id}`,
      type: 'analysis',
      title: a.name[lang],
      context: lang === 'es' ? 'Tipo de análisis' : 'Analysis type',
      body: stripInline(parts.join(' ')),
      href: `/analysis-types#${a.id}`,
      lang,
      moduleId: a.moduleId,
    })
  }

  return docs
}

// ---------------------------------------------------------------------------

function createIndex(docs: SearchDoc[]): MiniSearch<SearchDoc> {
  const index = new MiniSearch<SearchDoc>({
    fields: ['title', 'body', 'context'],
    storeFields: ['title', 'context', 'href', 'type', 'moduleId'],
    searchOptions: {
      // Titles carry far more signal than a term buried in body prose.
      boost: { title: 4, context: 1.5 },
      prefix: true,
      fuzzy: 0.2,
      combineWith: 'AND',
    },
  })
  index.addAll(docs)
  return index
}

// Building the index walks all course text, so do it once per language and
// only on first use - a student who never searches never pays for it.
const cache = new Map<Lang, { docs: SearchDoc[]; index: MiniSearch<SearchDoc> }>()

export function getSearchIndex(lang: Lang) {
  let entry = cache.get(lang)
  if (!entry) {
    const docs = buildSearchDocs(lang)
    entry = { docs, index: createIndex(docs) }
    cache.set(lang, entry)
  }
  return entry
}

export interface SearchHit extends SearchDoc {
  score: number
}

export function search(lang: Lang, query: string, limit = 20): SearchHit[] {
  const q = query.trim()
  if (!q) return []
  const { index, docs } = getSearchIndex(lang)
  const byId = new Map(docs.map((d) => [d.id, d]))

  let results = index.search(q)
  // A multi-word query that matches nothing with AND is usually a user typing
  // a phrase loosely - fall back to OR before declaring no results.
  if (results.length === 0) {
    results = index.search(q, { combineWith: 'OR' })
  }

  return results.slice(0, limit).flatMap((r) => {
    const doc = byId.get(String(r.id))
    return doc ? [{ ...doc, score: r.score }] : []
  })
}
