# Local course materials

PDFs placed in this folder are served by the classroom. They are **not**
precached — a few large books would dwarf the app and make the first install
crawl. Instead each PDF is cached the first time a student opens it, so it then
works offline.

To make one appear in the library, add an entry to
`web/src/content/library/index.ts`:

```ts
{
  id: 'apuntes-mef-2026',
  title: 'Apuntes del curso — Simulación y Análisis de Elementos Finitos',
  authors: ['Nombre del docente'],
  year: 2026,
  kind: 'book',
  access: 'local',
  file: '/books/apuntes-mef-2026.pdf',   // path is relative to public/
  modules: ['foundations', 'formulation'],
  language: 'es',
  description: {
    es: 'Apuntes completos del curso, con los ejemplos resueltos en clase.',
    en: 'Full course notes, with the examples worked through in class.',
  },
}
```

**Only add material the institution is licensed to distribute.** Commercial
textbooks belong in the library as `access: 'reference'` entries — full
bibliographic detail, no file and no link.

Cached PDFs are kept for 180 days, up to 40 files.
