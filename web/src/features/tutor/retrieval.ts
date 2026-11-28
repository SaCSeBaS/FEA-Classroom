import type { Lang } from '@/content/types'
import { search } from '@/features/search'

export interface RetrievedChunk {
  id: string
  title: string
  context: string
  href: string
  body: string
}

/** Characters of each chunk's body sent to the model. */
const CHUNK_CHARS = 1800
/** Total characters of retrieved material, across all chunks. */
const TOTAL_CHARS = 11000

/**
 * Retrieval for the tutor, over the same MiniSearch index that powers ⌘K.
 *
 * Keyword retrieval rather than embeddings, deliberately: it costs nothing at
 * build time, needs no vector store, and keeps working offline. The index is
 * small enough (a single course) that BM25-style ranking finds the right lesson
 * reliably. Embeddings are a clean upgrade if answer quality ever demands it.
 */
export function retrieve(lang: Lang, query: string, k = 8): RetrievedChunk[] {
  // The last few turns are included in `query` by the caller, so a long
  // conversation doesn't drown the current question in stale terms.
  const hits = search(lang, query, k * 2)

  const chunks: RetrievedChunk[] = []
  let total = 0

  for (const hit of hits) {
    if (chunks.length >= k || total >= TOTAL_CHARS) break
    const body = hit.body.slice(0, CHUNK_CHARS)
    total += body.length
    chunks.push({
      id: hit.id,
      title: hit.title,
      context: hit.context,
      href: hit.href,
      body,
    })
  }

  return chunks
}

/**
 * Builds the retrieval query from the latest question plus a little recent
 * conversation, so follow-ups like "and why does that happen?" still retrieve
 * against the actual topic.
 */
export function buildRetrievalQuery(question: string, recentUserTurns: string[]): string {
  const prior = recentUserTurns.slice(-2).join(' ')
  // Weight the current question by putting it first and keeping prior context short.
  return `${question} ${prior.slice(0, 300)}`.trim()
}
