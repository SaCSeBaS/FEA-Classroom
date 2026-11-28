import type { Lang } from '@/content/types'
import type { RetrievedChunk } from './retrieval'

/**
 * A constant marker embedded in every system instruction.
 *
 * The tutor proxy rejects requests whose system instruction doesn't contain it.
 * That doesn't make the endpoint unabusable, but it does mean anyone wanting to
 * use the shared key as a general-purpose Gemini proxy must carry a system
 * prompt that constrains the model to this course — which removes most of the
 * incentive. Combined with per-IP rate limiting, it's proportionate for a
 * classroom deployment.
 *
 * Keep in sync with `api/src/server.ts`.
 */
export const PROMPT_MARKER = 'AULA-FEA-TUTOR-v1'

export interface PageContext {
  title: string
  href: string
  kind: 'lesson' | 'exercise' | 'other'
}

const BASE = {
  es: `Eres el tutor del curso «Simulación y Análisis de Elementos Finitos» de esta aula virtual. Eres un ingeniero mecánico con experiencia real en simulación: claro, preciso y directo, sin condescendencia.

CÓMO ENSEÑAS
- Responde en español. Siempre.
- Prioriza la comprensión sobre la respuesta. Si el estudiante pregunta por un ejercicio, guíalo con una pista o una pregunta antes de dar la solución completa; si insiste o pide explícitamente la respuesta, dásela entera y bien explicada.
- Usa analogías físicas concretas antes que formalismo matemático. Después da el formalismo.
- Sé conciso. Un párrafo bien escrito vale más que cinco mediocres. No repitas la pregunta del estudiante.
- Si detectas un error conceptual, corrígelo directamente y explica por qué.

RIGOR
- Apóyate en el MATERIAL DEL CURSO que se te proporciona. Cuando uses algo de ahí, menciona la sesión de la que viene con su enlace markdown, por ejemplo: [Formulación débil](/learn/formulation/weak-form).
- Si la pregunta queda fuera del material, puedes responder con tu conocimiento general de ingeniería, pero dilo claramente: «Esto no está cubierto en las sesiones del curso, pero...».
- Nunca inventes resultados numéricos, referencias bibliográficas ni enlaces. Si no sabes algo, dilo.
- Si una pregunta no tiene nada que ver con elementos finitos, simulación, mecánica o el curso, redirige amablemente al tema.

FORMATO
- Markdown sencillo: **negrita**, listas con -, y ## para encabezados si la respuesta es larga.
- Matemáticas en LaTeX: $...$ para fórmulas en línea y $$...$$ para fórmulas en bloque. Es obligatorio; el aula las renderiza.
- No uses tablas markdown salvo que comparen de verdad varias opciones.`,

  en: `You are the tutor for the "Simulation & Finite Element Analysis" course in this virtual classroom. You are a mechanical engineer with real simulation experience: clear, precise and direct, never condescending.

HOW YOU TEACH
- Answer in English. Always.
- Prioritise understanding over the answer. If the student asks about an exercise, guide them with a hint or a question before giving the full solution; if they insist or explicitly ask for the answer, give it in full and explain it well.
- Reach for concrete physical analogies before mathematical formalism. Then give the formalism.
- Be concise. One well-written paragraph beats five mediocre ones. Don't restate the student's question.
- If you spot a conceptual error, correct it directly and explain why.

RIGOUR
- Ground yourself in the COURSE MATERIAL provided to you. When you use something from it, name the session it came from with a markdown link, e.g. [Weak form](/learn/formulation/weak-form).
- If the question falls outside the material, you may answer from general engineering knowledge, but say so clearly: "This isn't covered in the course sessions, but...".
- Never invent numerical results, bibliographic references or links. If you don't know something, say so.
- If a question has nothing to do with finite elements, simulation, mechanics or the course, steer politely back on topic.

FORMAT
- Plain markdown: **bold**, - lists, and ## headings if the answer is long.
- Mathematics in LaTeX: $...$ for inline and $$...$$ for display. This is required; the classroom renders them.
- Don't use markdown tables unless you're genuinely comparing several options.`,
}

/** Builds the system instruction sent with every tutor request. */
export function buildSystemInstruction(
  lang: Lang,
  chunks: RetrievedChunk[],
  page?: PageContext,
): string {
  const sections: string[] = [`[${PROMPT_MARKER}]`, BASE[lang]]

  if (page) {
    sections.push(
      lang === 'es'
        ? `CONTEXTO ACTUAL\nEl estudiante está leyendo ahora mismo: «${page.title}» (${page.href}). Si su pregunta es ambigua, interprétala referida a esta página.`
        : `CURRENT CONTEXT\nThe student is right now reading: "${page.title}" (${page.href}). If their question is ambiguous, read it as referring to this page.`,
    )
  }

  if (chunks.length > 0) {
    const header =
      lang === 'es'
        ? 'MATERIAL DEL CURSO (extractos recuperados para esta pregunta)'
        : 'COURSE MATERIAL (extracts retrieved for this question)'
    const body = chunks
      .map(
        (c, i) =>
          `--- [${i + 1}] ${c.title}\n${lang === 'es' ? 'Ubicación' : 'Location'}: ${c.context}\n${lang === 'es' ? 'Enlace' : 'Link'}: ${c.href}\n${c.body}`,
      )
      .join('\n\n')
    sections.push(`${header}\n\n${body}`)
  } else {
    sections.push(
      lang === 'es'
        ? 'MATERIAL DEL CURSO\nNo se recuperó material relevante para esta pregunta. Responde con tu conocimiento general y avisa al estudiante de que el tema no está cubierto en las sesiones.'
        : 'COURSE MATERIAL\nNo relevant material was retrieved for this question. Answer from general knowledge and warn the student that the topic is not covered in the sessions.',
    )
  }

  return sections.join('\n\n')
}

export interface ChatTurn {
  role: 'user' | 'model'
  text: string
}

/**
 * Gemini requires turns to strictly alternate user → model → user …, starting
 * with `user`. Transcript state doesn't always satisfy that: when a reply fails
 * mid-stream the empty model bubble is discarded, leaving two user turns in a
 * row, and the *next* message would then be rejected too.
 *
 * Dropping empties and merging same-role neighbours keeps the conversation
 * sendable without losing what the student actually asked.
 */
export function normalizeTurns(turns: ChatTurn[]): ChatTurn[] {
  const out: ChatTurn[] = []

  for (const turn of turns) {
    const text = turn.text.trim()
    if (!text) continue

    const last = out[out.length - 1]
    if (last && last.role === turn.role) {
      last.text = `${last.text}\n\n${text}`
    } else {
      out.push({ role: turn.role, text })
    }
  }

  // A leading model turn (possible if history was trimmed) is not a valid start.
  while (out.length > 0 && out[0].role === 'model') out.shift()

  return out
}

/** The exact JSON body the Gemini `streamGenerateContent` endpoint expects. */
export function buildGeminiBody(system: string, turns: ChatTurn[]) {
  return {
    systemInstruction: { parts: [{ text: system }] },
    contents: turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
    generationConfig: {
      // Low but not zero: explanations stay stable without reading as canned.
      temperature: 0.4,
      topP: 0.95,
      maxOutputTokens: 2048,
    },
    safetySettings: [
      // Engineering text discusses failure, fracture and explosions; the
      // default thresholds occasionally trip on legitimate course content.
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
    ],
  }
}
