# Aula Virtual - Simulación y Análisis de Elementos Finitos

An installable, offline-capable virtual classroom for a single course: **Simulation & Finite Element Analysis**. Fully bilingual (Spanish / English), dark mode, responsive, and static apart from the AI tutor.

- **Course** - an 8-module guided path for a first finite element course with SOLIDWORKS Simulation: introduction, fundamentals refresher, discretization, 1D bar, matrix assembly, first SOLIDWORKS simulation, idealization, materials and loads. Each module has a third-party YouTube video (click-to-load, privacy-enhanced, always backed by text), an achievement criterion, lessons, exercises and a quiz.
- **Advanced reference** - the original thirteen in-depth modules, from "what is simulation?" to validating a nonlinear model, linked from the course lessons for going deeper.
- **Labs** - nine interactive calculators and small in-browser FEM solves (axial bar, cantilever, springs, 2D truss, mesh convergence, plate with a hole, boundary conditions, Euler buckling, thermal/failure criteria).
- **Verification** - reference problems with closed-form solutions, published NAFEMS benchmarks, a convergence calculator, a result-acceptance checklist and "diagnose it yourself" deliberate-error cases.
- **Assessment** - a quiz per course module with explanatory feedback on every answer, the end-of-course milestone checklist and a weighted rubric. Results stay in the browser; no account.
- **SOLIDWORKS steps** - procedures that switch by licence tier (SimulationXpress → Premium), release year and *interface* language (ES/EN menu names), independent of the site language.
- **Exercises** - worked solutions that reveal step by step, and proposed problems with graduated hints.
- **Formulary** - every equation in the course, with symbols, SI units, and a link back to the lesson that derives it.
- **Analysis types** - side-by-side comparison of each simulation analysis, plus a "which analysis do I need?" guide.
- **Library** - books, open courseware, standards and open-source tools.
- **Glossary** - bilingual ES↔EN technical vocabulary, because the course is in Spanish and the software is in English.
- **AI tutor** - a Gemini-powered tutor grounded in every lesson, equation and exercise in the classroom.
- **PWA** - installs on Android, iOS and desktop; the whole course works with no connection.

---

## Repository layout

```
.
├── web/          Vite + React + TypeScript + Tailwind  → Render Static Site
│   ├── src/
│   │   ├── content/      the course itself, as typed data
│   │   ├── components/   UI, lesson block renderers, hand-drawn SVG diagrams
│   │   ├── features/     i18n, theme, progress, search, tutor
│   │   └── pages/
│   └── public/
│       └── books/        drop institutionally-licensed PDFs here
├── api/          Express tutor proxy (holds the Gemini key)  → Render Web Service
└── render.yaml   Blueprint deploying both services
```

---

## Running locally

Requires **Node 20+**.

```bash
# Terminal 1 - the tutor proxy
cd api
npm install
cp .env.example .env        # then paste your Gemini key into .env
npm run dev                 # http://localhost:8787

# Terminal 2 - the classroom
cd web
npm install
npm run dev                 # http://localhost:5173
```

Vite proxies `/api` to `localhost:8787`, so the browser stays on one origin and `VITE_TUTOR_API` can be left unset in development.

The classroom runs fine without the API - every page works; only the tutor reports that it needs a connection.

Get a free Gemini key at <https://aistudio.google.com/app/apikey>.

### Useful commands

| Command | Where | What |
|---|---|---|
| `npm run dev` | `web/` | Dev server with HMR |
| `npm run build` | `web/` | Typecheck + production build to `dist/` |
| `npm run preview` | `web/` | Serve the production build (needed to test the service worker) |
| `npm run check` | `web/` | **Typecheck + content integrity + render smoke test + labs + verification** |
| `npm run check:content` | `web/` | Cross-reference and content integrity (see below) |
| `npm run check:render` | `web/` | Renders every diagram, lesson, exercise, quiz and the assessment page in Node |
| `npm run check:labs` | `web/` | Tests every lab's computation against hand-calculated values |
| `npm run check:verification` | `web/` | Integrity of the verification page's problems, benchmarks and error cases |
| `npm run diagrams` | `web/` | Contact sheet of all figures → `diagram-sheet.html` |
| `npm run dev` | `api/` | Tutor proxy with watch-reload |
| `npm run build` | `api/` | Compile to `dist/` |
| `powershell -File scripts/make-icons.ps1` | `web/` | Regenerate the PWA icon set |

### Content quality gates

`tsc` checks the *shape* of the course. Extra scripts check the things that
actually rot in a 100-plus-lesson, heavily cross-referenced curriculum:

**`npm run check:content`** verifies that every internal link resolves to a real
lesson, that `keyTerms` and `exercises` references exist, that equation /
exercise / glossary ids are globally unique (duplicates would silently
misdirect the formulary's deep links), that every `figure` names a registered
diagram, that every string is written in *both* languages with no stubs, that
all KaTeX parses, that table rows match their headers, and that the library's
licensing rule holds - no `reference` entry may carry a download link. It also
checks the course track: every course module has an achievement criterion and a
video (valid YouTube id, channel credit, a text summary), module numbers match
their position within each track, lab blocks name a real lab and only its
allowed preset inputs, every quiz option has explanatory feedback with exactly
one correct answer, and `sw-steps` menu paths exist in both interface languages.

**`npm run check:labs`** runs over two hundred assertions against values worked
out by hand - the cantilever base case must give 0.800 mm and 60 MPa, trusses
are checked by the method of joints, singular systems must be detected.

**`npm run check:render`** renders every diagram, lesson, exercise statement and
quiz, plus the assessment page, to static HTML. The diagrams are hand-drawn SVG, so an out-of-bounds
index in one of them would blank a whole lesson at runtime; `tsc` cannot see
that, and this does.

**`npm run diagrams`** is a review aid, not a gate: it renders every figure in
both languages into one page with a dark-mode toggle, so the full figure set can
be eyeballed without walking the course. Run `npm run build` first - it inlines
the compiled CSS.

> **Windows + WSL note.** If the repo lives on a `\\wsl.localhost\...` share, run `npm` through a mapped drive (`net use W: \\wsl.localhost\Ubuntu`, then work in `W:\...`). `cmd.exe` refuses UNC working directories, which breaks any package with a postinstall script - `esbuild`, among others.

---

## Deploying to Render

Both services run on Render's free tier.

1. Push this repository to GitHub.
2. In Render: **New +** → **Blueprint**, point it at the repo. `render.yaml` creates `aula-fea-web` (Static Site) and `aula-fea-api` (Web Service).
3. After the first deploy, set the three values that reference each other's URLs:
   - `aula-fea-api` → Environment → **`GEMINI_API_KEY`** = your key
   - `aula-fea-api` → Environment → **`ALLOWED_ORIGINS`** = `https://<your-web-url>`
   - `aula-fea-web` → Environment → **`VITE_TUTOR_API`** = `https://<your-api-url>`
4. **Redeploy the web service manually.** Vite inlines `VITE_*` variables at build time, so it has to rebuild to pick up the API URL.

### The free-tier cold start

Free Render Web Services sleep after ~15 minutes idle and take roughly 50 seconds to wake.

Only the **tutor** is affected - the classroom is a Static Site on Render's CDN and is always instant, online or off. To soften it, the app pings `/api/health` on load so the proxy wakes while the student is reading; if the first message still arrives cold, the chat says so explicitly rather than looking broken. A student who hits this often can paste their own free Gemini key in **Settings** and bypass the proxy entirely.

Upgrading `aula-fea-api` to Render's $7/month plan removes the sleep.

### Environment variables

**`api/`**

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `GEMINI_API_KEY` | **yes** | - | Server-side only. Never reaches the browser. |
| `GEMINI_MODEL` | no | `gemini-2.5-flash` | Model used by the proxy. |
| `ALLOWED_ORIGINS` | production | any | Comma-separated CORS allowlist. |
| `RATE_LIMIT_PER_MINUTE` | no | `12` | Per-IP cap on the shared key. |
| `UPSTREAM_TIMEOUT_MS` | no | `90000` | Give up on the provider rather than hang the browser. |
| `PORT` | no | `8787` | Render sets this automatically. |

**`web/`**

| Variable | Required | Purpose |
|---|---|---|
| `VITE_TUTOR_API` | production | Base URL of the tutor proxy. Empty = same-origin `/api`. |
| `VITE_GEMINI_MODEL` | no | Model used in student-own-key mode. |

---

## How the AI tutor works

```
Browser                               Render Web Service              Google
  MiniSearch retrieves top-8    →     POST /api/tutor             →   Gemini
  course chunks for the question      validate · rate-limit            (streaming)
  renders markdown + KaTeX      ←     SSE passthrough             ←
                                      GEMINI_API_KEY (env var)
```

**Retrieval.** A build-time index is unnecessary: the whole course is bundled as typed data, so the browser builds a MiniSearch index over every lesson, exercise, equation and glossary entry on first use. The tutor retrieves against that same index, which means it can only ever cite something a student could have found with `⌘K`. Keyword retrieval rather than embeddings - no build-time API cost, no vector store, and retrieval still works offline.

**Key safety.** The key lives only in Render's environment. `npm run build` output contains no key; verify with:

```bash
grep -r "AIza" web/dist   # must return nothing
```

**Design trade-off, stated plainly.** The classroom builds the complete model request - system prompt, retrieved context, conversation - and the proxy only validates it and attaches the key. That keeps one prompt definition shared between proxy mode and student-own-key mode, which would otherwise drift apart. The cost is that the endpoint accepts a model request body, so the proxy defends itself three ways: a required prompt marker (`AULA-FEA-TUTOR-v1`) that forces any caller to carry the FEA tutor system prompt, a CORS origin allowlist, and a per-IP rate limit. That's proportionate for a classroom. If this were a public product, the system prompt should move server-side instead.

---

## Authoring content

All course content is typed data under `web/src/content/`. `web/src/content/types.ts` is the contract; `web/src/content/modules/01-foundations.ts` is the reference for voice and depth.

Lessons are **structured blocks** rather than markdown. That costs some verbosity and buys three things:

1. The formulary at `/equations` auto-extracts from any `math` block carrying an `id`, so an equation is maintained in exactly one place.
2. Tutor retrieval chunks inherit module/lesson/URL metadata for free.
3. Rendering stays visually consistent across sixty-plus lessons.

### Two tracks

Every `Module` has a `track`. **`course`** modules live in `content/course/` and form the guided path (`courseModules`); **`reference`** modules live in `content/modules/`. Prev/next never crosses tracks, and `moduleLabel()` gives "Módulo 3" or "Referencia 3". Course modules also carry `criterion` (achievement criterion), `competencies` (C1–C5) and `video`.

### Adding a lesson

Add a `Lesson` to the relevant module file. It appears immediately in the module index, the prev/next chain of its track, search and tutor retrieval - no registration step. Course lessons follow the report's sequence: `hook` (motivating question) → `objectives` → `prerequisites` → explanation with figures → worked example → SOLIDWORKS → verification → common mistake (`warning` callout) → challenge (`tip` callout) → `recap`, with `deepen` links into the reference track.

### Course-path blocks

- **`video`** - `{ kind: 'video', video }` with a `VideoRef` (YouTube id, original title, channel, spoken language, optional `start`, and a required `summary` of what to watch for). Never put information only in a video.
- **`lab`** - `{ kind: 'lab', lab: 'cantilever', preset: { F: 100, L: 200, … } }`. Lab ids and each lab's allowed preset inputs (N–mm–MPa) are in `content/labs.ts`; implementations in `features/labs/`.
- **`quiz`** - `{ kind: 'quiz', quiz: 'c4-quiz' }`. Quizzes live in `content/quizzes/`, one per course module; every option needs `feedback`.
- **`sw-steps`** - SOLIDWORKS procedures. `path` is the menu path as it appears in the SOLIDWORKS interface, `{ es: [...], en: [...] }`; `tiers` limits a step or block to licence tiers; `variants` holds documented older-release differences only.

### Adding an equation to the formulary

Give its `math` block an `id`, a `name`, `vars` and `tags`:

```ts
{
  kind: 'math',
  id: 'form-element-stiffness',     // globally unique
  name: { es: 'Matriz de rigidez del elemento', en: 'Element stiffness matrix' },
  tex: '[k^{(e)}] = \\int_{\\Omega^e} [B]\\T [D] [B] \\, \\dd\\Omega',
  tags: ['fem', 'stiffness'],
  vars: [{ sym: '[B]', desc: { es: 'Matriz deformación-desplazamiento', en: 'Strain-displacement matrix' }, unit: '1/\\mathrm{m}' }],
}
```

Remember that **LaTeX backslashes must be doubled** inside TypeScript strings.

Prose supports a small inline syntax: `$math$`, `**bold**`, `*italic*`, `` `code` ``, `[label](/learn/module/lesson)`.

### Adding library resources

`content/library/index.ts`. The rule: a `url` may only point to a legitimately free copy - an author's own page, open courseware, a public technical report, an open-source project. Commercial titles are catalogued with `access: 'reference'`, full bibliographic data and **no link**. To add material your institution has licensed, drop the PDF in `web/public/books/` and reference it with `access: 'local'` and a `file` path.

---

## Accessibility and browser support

Keyboard navigable throughout, `⌘K` / `Ctrl+K` / `/` for search, visible focus rings, `prefers-reduced-motion` respected, theme applied before first paint so there's no flash of the wrong one. Wide tables, equations and code scroll inside their own containers so the page body never scrolls horizontally on a phone.

Targets evergreen Chrome, Edge, Firefox and Safari. Installation works via the browser prompt on Chromium and via Share → "Add to Home Screen" on iOS, which the Settings page explains rather than showing a button that could never work there.
