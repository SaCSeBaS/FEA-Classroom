/**
 * Combining diacritical marks (U+0300–U+036F), left behind by NFD
 * decomposition. Built from an escaped string rather than a regex literal so
 * the range survives any editor or transport that normalises source text.
 */
const COMBINING_MARKS = new RegExp('[\\u0300-\\u036f]', 'g')

/**
 * Turns a heading into a URL-safe anchor id. Decomposing first means `Mallado`
 * and `Análisis` both reduce cleanly — accents are stripped rather than turned
 * into separator dashes.
 */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
