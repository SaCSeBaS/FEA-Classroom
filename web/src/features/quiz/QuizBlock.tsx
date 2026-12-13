import { getQuiz } from '@/content'

/**
 * STUB — replaced by the quiz branch. Renders a quiz inline in a lesson or on
 * the evaluation page. Must stay SSR-safe (`check:render`).
 */
export default function QuizBlock({ quizId }: { quizId: string }) {
  const quiz = getQuiz(quizId)
  return <div className="card p-4 text-sm">quiz: {quiz ? quiz.title.es : quizId}</div>
}
