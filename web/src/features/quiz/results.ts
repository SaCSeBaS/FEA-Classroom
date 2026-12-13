import { useMemo } from 'react'
import type { Quiz, QuizQuestion } from '@/content/types'
import {
  asFiniteNumber,
  asIsoDate,
  asString,
  createLocalStore,
  isRecord,
} from '@/lib/localStore'

/**
 * Quiz results, kept only in this browser (report §14: no compulsory account).
 *
 * Scoring rule: a quiz "round" is complete once every question has been
 * checked. Its score counts the questions answered correctly **at the first
 * check**: retrying a question lets the student read the feedback for another
 * option, but does not inflate the score. "Reset" starts a new round and keeps
 * the last/best history.
 */
export const QUIZ_STORAGE_KEY = 'aula-fea:quiz'

export interface AnswerRecord {
  /** Fingerprint of the question when answered; a mismatch drops the answer. */
  sig: string
  /** Option index (single) or the text typed (numeric). Absent while retrying. */
  value?: string
  /** Result of the first check this round. */
  first: boolean
}

export interface ScoreRecord {
  score: number
  total: number
  /** ISO timestamp. */
  at: string
}

export interface QuizRecord {
  answers: Record<string, AnswerRecord>
  last?: ScoreRecord
  best?: ScoreRecord
  /** When the quiz was first completed (ISO). */
  completedAt?: string
}

export interface QuizResultsData {
  v: 1
  quizzes: Record<string, QuizRecord>
}

const EMPTY: QuizResultsData = { v: 1, quizzes: {} }

// ---------------------------------------------------------------------------
// Parsing - anything unexpected is dropped, never thrown
// ---------------------------------------------------------------------------

function parseScore(v: unknown): ScoreRecord | undefined {
  if (!isRecord(v)) return undefined
  const score = asFiniteNumber(v.score)
  const total = asFiniteNumber(v.total)
  const at = asIsoDate(v.at)
  if (score === undefined || total === undefined || at === undefined) return undefined
  if (total <= 0 || score < 0 || score > total) return undefined
  return { score, total, at }
}

function parseRecord(v: unknown): QuizRecord | undefined {
  if (!isRecord(v)) return undefined
  const answers: Record<string, AnswerRecord> = {}
  if (isRecord(v.answers)) {
    for (const [qid, a] of Object.entries(v.answers)) {
      if (!isRecord(a)) continue
      const sig = asString(a.sig)
      if (sig === undefined || typeof a.first !== 'boolean') continue
      const value = asString(a.value)
      answers[qid] = value === undefined ? { sig, first: a.first } : { sig, value, first: a.first }
    }
  }
  return {
    answers,
    last: parseScore(v.last),
    best: parseScore(v.best),
    completedAt: asIsoDate(v.completedAt),
  }
}

export function parseQuizResults(raw: unknown): QuizResultsData {
  if (!isRecord(raw) || !isRecord(raw.quizzes)) return EMPTY
  const quizzes: Record<string, QuizRecord> = {}
  for (const [id, rec] of Object.entries(raw.quizzes)) {
    const parsed = parseRecord(rec)
    if (parsed) quizzes[id] = parsed
  }
  return { v: 1, quizzes }
}

export const quizStore = createLocalStore<QuizResultsData>(QUIZ_STORAGE_KEY, parseQuizResults, EMPTY)

// ---------------------------------------------------------------------------
// Answer checking
// ---------------------------------------------------------------------------

/** FNV-1a, enough to notice that a question changed. */
function hash(text: string): string {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(36)
}

/**
 * What an answer depends on. Fixing a typo in feedback keeps saved answers;
 * changing the options, the correct one or the expected number drops them.
 */
export function questionSignature(q: QuizQuestion): string {
  if (q.kind === 'single') {
    return hash(`s|${q.options.map((o) => `${o.correct ? '*' : ''}${o.text.es}`).join('|')}`)
  }
  return hash(`n|${q.answer}|${q.tolerance}|${q.unit ?? ''}`)
}

/**
 * Parses a decimal typed by a student. Accepts `0,8` and `0.8`, a leading `+`
 * or `−`, spaces as digit grouping, an exponent (`2,1e5`) and, when both
 * separators appear, treats the last one as the decimal mark (`1.234,5`,
 * `1,234.5`). Returns `null` if it is not a number.
 */
export function parseDecimal(input: string): number | null {
  let s = input
    .trim()
    .replace(/[−‒–]/g, '-')
    .replace(/[\s   ']/g, '')
  if (!s) return null
  const lastComma = s.lastIndexOf(',')
  const lastDot = s.lastIndexOf('.')
  if (lastComma >= 0 && lastDot >= 0) {
    const decimal = lastComma > lastDot ? ',' : '.'
    const group = decimal === ',' ? '.' : ','
    s = s.split(group).join('').replace(decimal, '.')
  } else if (lastComma >= 0) {
    // One comma is a decimal mark; several are digit grouping.
    s = s.indexOf(',') === lastComma ? s.replace(',', '.') : s.split(',').join('')
  } else if (lastDot >= 0 && s.indexOf('.') !== lastDot) {
    s = s.split('.').join('')
  }
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return null
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

/** Relative tolerance; an expected value of 0 falls back to an absolute one. */
export function withinTolerance(value: number, expected: number, tolerance: number): boolean {
  const scale = Math.abs(expected) > 0 ? Math.abs(expected) : 1
  return Math.abs(value - expected) <= tolerance * scale + Number.EPSILON * scale
}

/** `true`/`false` for a valid answer, `null` when the input can't be judged. */
export function evaluateAnswer(q: QuizQuestion, value: string): boolean | null {
  if (q.kind === 'single') {
    if (!/^\d+$/.test(value)) return null
    const option = q.options[Number(value)]
    return option ? Boolean(option.correct) : null
  }
  const n = parseDecimal(value)
  return n === null ? null : withinTolerance(n, q.answer, q.tolerance)
}

// ---------------------------------------------------------------------------
// Status - always computed against the quiz as it is *now*
// ---------------------------------------------------------------------------

/** Saved answers that still match the current questions. */
export function validAnswers(quiz: Quiz, record: QuizRecord | undefined): Record<string, AnswerRecord> {
  const out: Record<string, AnswerRecord> = {}
  if (!record) return out
  for (const q of quiz.questions) {
    const a = record.answers[q.id]
    if (!a || a.sig !== questionSignature(q)) continue
    // A stored value that no longer evaluates (an option index out of range)
    // is treated as "retrying" rather than trusted.
    if (a.value !== undefined && evaluateAnswer(q, a.value) === null) {
      out[q.id] = { sig: a.sig, first: a.first }
    } else {
      out[q.id] = a
    }
  }
  return out
}

export interface QuizStatus {
  total: number
  /** Questions checked at least once this round. */
  answered: number
  /** Correct at the first check this round. */
  firstCorrect: number
  /** Every question checked this round. */
  complete: boolean
  /** Anything saved at all, including history. */
  started: boolean
  last?: ScoreRecord
  best?: ScoreRecord
  completedAt?: string
}

export function quizStatus(quiz: Quiz, record: QuizRecord | undefined): QuizStatus {
  const answers = validAnswers(quiz, record)
  const list = Object.values(answers)
  const total = quiz.questions.length
  return {
    total,
    answered: list.length,
    firstCorrect: list.filter((a) => a.first).length,
    complete: total > 0 && list.length === total,
    started: list.length > 0 || Boolean(record?.last),
    last: record?.last,
    best: record?.best,
    completedAt: record?.completedAt,
  }
}

const ratio = (s: ScoreRecord) => s.score / s.total

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

/**
 * Saves a checked answer. The first check of a question in a round fixes its
 * contribution to the score; later checks (after "retry") only update what is
 * shown. Completing the round records last / best / first-completion time.
 */
export function checkAnswer(quiz: Quiz, questionId: string, value: string, now = new Date()): void {
  const q = quiz.questions.find((x) => x.id === questionId)
  if (!q) return
  const correct = evaluateAnswer(q, value)
  if (correct === null) return

  quizStore.set((data) => {
    const record = data.quizzes[quiz.id]
    const before = quizStatus(quiz, record)
    const answers = validAnswers(quiz, record)
    const existing = answers[questionId]
    answers[questionId] = existing
      ? { ...existing, value }
      : { sig: questionSignature(q), value, first: correct }

    const next: QuizRecord = { ...record, answers }
    const after = quizStatus(quiz, next)
    if (!before.complete && after.complete) {
      const at = now.toISOString()
      const score: ScoreRecord = { score: after.firstCorrect, total: after.total, at }
      next.last = score
      if (!next.best || ratio(score) > ratio(next.best)) next.best = score
      if (!next.completedAt) next.completedAt = at
    }
    return { ...data, quizzes: { ...data.quizzes, [quiz.id]: next } }
  })
}

/** Clears the shown answer of one question so it can be tried again. */
export function retryQuestion(quizId: string, questionId: string): void {
  quizStore.set((data) => {
    const record = data.quizzes[quizId]
    const a = record?.answers[questionId]
    if (!record || !a) return data
    const answers = { ...record.answers, [questionId]: { sig: a.sig, first: a.first } }
    return { ...data, quizzes: { ...data.quizzes, [quizId]: { ...record, answers } } }
  })
}

/** Starts a new round: answers cleared, last / best history kept. */
export function resetQuiz(quizId: string): void {
  quizStore.set((data) => {
    const record = data.quizzes[quizId]
    if (!record) return data
    return { ...data, quizzes: { ...data.quizzes, [quizId]: { ...record, answers: {} } } }
  })
}

/** Forgets everything about every quiz (Settings). */
export function clearAllQuizResults(): void {
  quizStore.set(EMPTY)
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

export function useQuizRecord(quizId: string): QuizRecord | undefined {
  return quizStore.use().quizzes[quizId]
}

/** Everything the evaluation page and settings need. */
export function useQuizResults() {
  const data = quizStore.use()
  return useMemo(
    () => ({
      data,
      statusFor: (quiz: Quiz) => quizStatus(quiz, data.quizzes[quiz.id]),
      /** Quizzes with anything saved. */
      savedCount: Object.keys(data.quizzes).length,
      resetQuiz,
      clearAll: clearAllQuizResults,
    }),
    [data],
  )
}
