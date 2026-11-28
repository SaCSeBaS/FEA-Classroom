/**
 * Builds a self-contained contact sheet of every course diagram.
 *
 *   npm run build          # needed once, to produce the compiled CSS
 *   npm run diagrams       # writes diagram-sheet.html
 *
 * Open the result in a browser to eyeball all ~50 figures at once, in both
 * languages and both themes, without walking 66 lessons. Purely a review aid —
 * it is not part of the deployed app.
 */
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { I18nProvider } from '../src/features/i18n/index.js'
import Diagram from '../src/components/diagrams/Diagram.js'
import { modules } from '../src/content/modules/index.js'
import type { DiagramId, Lang } from '../src/content/types.js'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')

// Which module each diagram belongs to, and which lesson uses it.
interface Usage {
  id: DiagramId
  moduleTitle: string
  moduleNumber: number
  lessons: string[]
}

const usage = new Map<DiagramId, Usage>()
for (const m of modules) {
  for (const l of m.lessons) {
    for (const b of l.blocks) {
      if (b.kind !== 'figure') continue
      const existing = usage.get(b.diagram)
      if (existing) existing.lessons.push(l.title.en)
      else
        usage.set(b.diagram, {
          id: b.diagram,
          moduleTitle: m.title.en,
          moduleNumber: m.number,
          lessons: [l.title.en],
        })
    }
  }
}

const ordered = [...usage.values()].sort(
  (a, b) => a.moduleNumber - b.moduleNumber || a.id.localeCompare(b.id),
)

function render(id: DiagramId, lang: Lang): string {
  // The i18n provider falls back to navigator.language when nothing is stored.
  // Node 24 exposes `navigator` as a getter-only global, so plain assignment
  // throws — redefine the property instead.
  Object.defineProperty(globalThis, 'navigator', {
    value: { language: lang === 'es' ? 'es-PE' : 'en-GB' },
    configurable: true,
    writable: true,
  })
  try {
    return renderToStaticMarkup(
      h(StaticRouter, { location: '/' }, h(I18nProvider, null, h(Diagram, { id }))) as never,
    )
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return `<p style="color:#dc2626">render failed: ${msg}</p>`
  }
}

// Pull in the compiled Tailwind so the diagrams' colour classes resolve.
const assetsDir = join(root, 'dist', 'assets')
let css = ''
try {
  const cssFile = readdirSync(assetsDir).find((f) => f.endsWith('.css'))
  if (cssFile) css = readFileSync(join(assetsDir, cssFile), 'utf8')
} catch {
  /* handled below */
}
if (!css) {
  console.error('No compiled CSS found in dist/assets — run `npm run build` first.')
  process.exit(1)
}

const cards = ordered
  .map((u) => {
    const lessons = [...new Set(u.lessons)].join(' · ')
    return `
<section class="card">
  <header>
    <code>${u.id}</code>
    <span>Module ${u.moduleNumber} — ${escapeHtml(u.moduleTitle)}</span>
    <small>${escapeHtml(lessons)}</small>
  </header>
  <div class="pair">
    <figure><figcaption>Español</figcaption><div class="frame">${render(u.id, 'es')}</div></figure>
    <figure><figcaption>English</figcaption><div class="frame">${render(u.id, 'en')}</div></figure>
  </div>
</section>`
  })
  .join('\n')

function escapeHtml(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Course diagrams — contact sheet (${ordered.length})</title>
<style>${css}</style>
<style>
  body { margin: 0; font-family: Inter, system-ui, sans-serif; }
  .bar { position: sticky; top: 0; z-index: 10; display: flex; gap: 1rem; align-items: center;
         padding: .75rem 1.25rem; border-bottom: 1px solid #cbd5e1; background: #fff; }
  .dark .bar { background: #0f172a; border-color: #334155; }
  .wrap { padding: 1.25rem; display: grid; gap: 1.25rem; }
  .card { border: 1px solid #cbd5e1; border-radius: 12px; overflow: hidden; }
  .dark .card { border-color: #334155; }
  .card header { display: flex; flex-wrap: wrap; gap: .5rem 1rem; align-items: baseline;
                 padding: .6rem .9rem; border-bottom: 1px solid #e2e8f0; background: #f8fafc; }
  .dark .card header { background: #1e293b; border-color: #334155; }
  .card code { font: 600 13px ui-monospace, monospace; color: #0e7490; }
  .dark .card code { color: #67e8f9; }
  .card span { font-size: 12px; color: #475569; }
  .dark .card span { color: #94a3b8; }
  .card small { font-size: 11px; color: #94a3b8; margin-left: auto; }
  .pair { display: grid; grid-template-columns: 1fr 1fr; }
  @media (max-width: 800px) { .pair { grid-template-columns: 1fr; } }
  .pair figure { margin: 0; padding: 1rem; border-right: 1px solid #e2e8f0; }
  .dark .pair figure { border-color: #334155; }
  .pair figure:last-child { border-right: 0; }
  figcaption { font-size: 11px; text-transform: uppercase; letter-spacing: .06em;
               color: #94a3b8; margin-bottom: .5rem; }
  .frame { max-width: 560px; }
  button { font: inherit; padding: .35rem .8rem; border-radius: 8px; cursor: pointer;
           border: 1px solid #cbd5e1; background: #fff; }
  .dark button { background: #1e293b; border-color: #475569; color: #e2e8f0; }
</style>
</head>
<body class="bg-white text-ink-900 dark:bg-ink-950 dark:text-ink-100">
  <div class="bar">
    <strong>Course diagrams — ${ordered.length} figures</strong>
    <button onclick="document.documentElement.classList.toggle('dark')">Toggle dark mode</button>
    <small style="margin-left:auto;color:#94a3b8">Review aid; not part of the deployed app.</small>
  </div>
  <div class="wrap">${cards}</div>
</body>
</html>`

const out = join(root, 'diagram-sheet.html')
writeFileSync(out, html, 'utf8')
console.log(`Wrote ${out} — ${ordered.length} diagrams, both languages.`)
