import { useCallback } from 'react'
import { useAPI } from '#/hooks/useAPI'

// Types
export type QuestionType = 'mcq' | 'short' | 'code'

export type Question = {
  id: number
  quizId: number
  type: QuestionType
  prompt: string
  options?: string[]
  position: number
}

export type Quiz = {
  id: number
  title: string
  description: string
  timeLimitSeconds?: number
  isPublished: boolean
  createdAt: string
}

export type Answer = {
  questionId: number
  value: string | number
}

export type QuizWithQuestions = Quiz & {
  questions: Question[]
}

export type AttemptResponse = {
  id: number
  quizId: number
  startedAt: string
  submittedAt: string | null
  answers: Answer[]
  quiz: QuizWithQuestions
}

export type AntiCheatEvent = {
  event: string
  timestamp: string
}

export type SubmitResult = {
  score: number
  details: Array<{
    questionId: number
    correct: boolean
    expected?: string
  }>
  antiCheatEvents?: AntiCheatEvent[]
}

export function useAPIs(quizId: number) {
  const api = useAPI()

  const startAttempt = useCallback(() => {
    return api.startAttempt(quizId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizId])

  return {
    startAttempt,
  }
}

// Separate hook for submitting answers (needs attemptId)
export function useSubmitAnswer(attemptId: number) {
  const api = useAPI()

  const submitAnswer = useCallback(
    (questionId: number, value: string | number) => {
      return api.submitAnswer(attemptId, questionId, value)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [attemptId]
  )

  return {
    submitAnswer,
  }
}

// Separate hook for submitting quiz (needs attemptId)
export function useSubmitQuiz(attemptId: number) {
  const api = useAPI()

  const submitQuiz = useCallback(() => {
    return api.submitQuiz(attemptId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attemptId])

  return {
    submitQuiz,
  }
}
