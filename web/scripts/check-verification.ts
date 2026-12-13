/**
 * Verification-page content check (reference problems, benchmarks, error
 * cases, protocol): both languages, KaTeX, plain titles, unique anchors,
 * links, module and lab references.
 *
 *   npm run check:verification
 */
import katex from 'katex'
import * as V from '../src/content/verification/index.js'
import { verificationUi } from '../src/features/verification/strings.js'
import { ui } from '../src/features/i18n/strings.js'
import { modules } from '../src/content/modules/index.js'
import { LAB_IDS } from '../src/content/labs.js'

const fails: string[] = []
const ids = new Set<string>()
const macros = { '\\dd': '\\mathrm{d}', '\\vec': '\\boldsymbol{#1}', '\\mat': '\\boldsymbol{#1}', '\\T': '^{\\mathsf{T}}', '\\pd': '\\frac{\\partial #1}{\\partial #2}', '\\avg': '\\langle #1 \\rangle' }
const tex = (s: string, w: string) => { try { katex.renderToString(s, { throwOnError: true, strict: false, macros }) } catch (e) { fails.push(`${w}: katex ${(e as Error).message.slice(0, 80)} :: ${s}`) } }
const MARK = /(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/
const allIds = new Set(V.verificationItems.map((i) => i.id).concat(V.vvConcepts.map((c) => c.id)))
function inline(s: string, w: string) {
  if ((s.match(/\$/g) ?? []).length % 2) fails.push(`${w}: odd $ count`)
  for (const m of s.matchAll(/\$([^$]+?)\$/g)) tex(m[1], w)
  for (const m of s.matchAll(/\]\(([^)]+)\)/g)) {
    const href = m[1]
    if (href.startsWith('/verification#')) { if (!allIds.has(href.split('#')[1])) fails.push(`${w}: bad anchor ${href}`) }
    else if (href.startsWith('/learn/')) { if (!modules.some((mm) => mm.id === href.split('/')[2])) fails.push(`${w}: bad module ${href}`) }
    else if (!href.startsWith('http')) fails.push(`${w}: odd link ${href}`)
  }
}
function loc(v: any, w: string, plain = false) {
  for (const l of ['es', 'en']) {
    const s = v?.[l]
    if (typeof s !== 'string' || !s.trim()) { fails.push(`${w}.${l} empty`); continue }
    if (plain && MARK.test(s)) fails.push(`${w}.${l} not plain`)
    inline(s, `${w}.${l}`)
  }
  // Bibliographic citations are legitimately identical in both languages.
  if (!/\.src\d+$/.test(w) && v.es === v.en && v.es.length > 25) fails.push(`${w}: es === en (untranslated?) ${v.es.slice(0, 40)}`)
}
for (const it of V.verificationItems) { if (ids.has(it.id)) fails.push(`dup id ${it.id}`); ids.add(it.id); loc(it.title, it.id + '.title', true); if (it.summary) loc(it.summary, it.id + '.summary', true) }
for (const b of V.benchmarks) {
  for (const k of ['statement', 'figureAlt'] as const) loc(b[k], `${b.id}.${k}`)
  b.inputs.forEach((d, i) => { tex(d.sym, `${b.id}.in${i}`); loc(d.label, `${b.id}.in${i}`) })
  b.results.forEach((d, i) => { tex(d.sym, `${b.id}.res${i}`); loc(d.label, `${b.id}.res${i}`) })
  b.solution.forEach((s, i) => tex(s, `${b.id}.sol${i}`))
  b.assumptions.forEach((a, i) => loc(a, `${b.id}.as${i}`)); b.compare.forEach((a, i) => loc(a, `${b.id}.cmp${i}`))
  if (b.avoid) loc(b.avoid, `${b.id}.avoid`); loc(b.tolerance.why, `${b.id}.tol`); b.sources.forEach((s, i) => loc(s.text, `${b.id}.src${i}`))
  if (!modules.some((m) => m.id === b.courseModule && m.track === 'course')) fails.push(`${b.id}: course module ${b.courseModule}`)
  if (b.referenceModule && !modules.some((m) => m.id === b.referenceModule && m.track === 'reference')) fails.push(`${b.id}: ref module`)
  if (b.lab && !(LAB_IDS as readonly string[]).includes(b.lab)) fails.push(`${b.id}: lab`)
}
for (const c of V.errorCases) {
  for (const k of ['symptom', 'cause', 'diagnostic', 'correction'] as const) loc(c[k], `${c.id}.${k}`)
  c.hypotheses.forEach((h) => { loc(h.text, `${c.id}.${h.id}`); loc(h.feedback, `${c.id}.${h.id}.fb`) })
  if (c.hypotheses.filter((h) => h.correct).length !== 1) fails.push(`${c.id}: needs exactly one correct`)
  if (!modules.some((m) => m.id === c.courseModule && m.track === 'course')) fails.push(`${c.id}: course module`)
  if (c.referenceModule && !modules.some((m) => m.id === c.referenceModule)) fails.push(`${c.id}: ref module`)
}
V.vvConcepts.forEach((c) => { loc(c.name, c.id, true); loc(c.question, c.id + '.q'); loc(c.evidence, c.id + '.e') })
V.acceptanceChecks.forEach((c) => { loc(c.how, c.id + '.how'); loc(c.evidence, c.id + '.ev') })
V.practiceStages.forEach((c) => loc(c.evidence, c.id + '.ev'))
V.manufacturerReferences.forEach((r, i) => loc(r.text, `mref${i}`))
for (const [k, v] of Object.entries(verificationUi)) { loc(v, `ui:${k}`); if ((ui as any)[k] !== v) fails.push(`ui key collision ${k}`) }
console.log(`${V.benchmarks.length} benchmarks, ${V.errorCases.length} error cases, ${V.verificationItems.length} items, ${Object.keys(verificationUi).length} ui strings`)
console.log(fails.length ? fails.join('\n') : 'OK')
process.exit(fails.length ? 1 : 0)
