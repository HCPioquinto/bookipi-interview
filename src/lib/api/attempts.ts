import { useAPI } from '#/hooks/useAPI'

export type AttemptResponse = {
  id: number
  quizId: number
  startedAt: string
  submittedAt: string | null
  answers: Array<{
    questionId: number
    value: string | number
  }>
  quiz: {
    id: number
    title: string
    description: string
    timeLimitSeconds?: number
    questions: any[]
  }
}

export type SubmitResult = {
  score: number
  details: Array<{
    questionId: number
    correct: boolean
    expected?: string
  }>
  antiCheatEvents?: Array<{
    event: string
    timestamp: string
  }>
}

export function useAttemptsAPI() {
  const { fetchAPI } = useAPI()

  function startAttempt(quizId: number) {
    return fetchAPI<AttemptResponse>('/attempts', {
      method: 'POST',
      body: JSON.stringify({ quizId }),
    })
  }

  function submitAnswer(
    attemptId: number,
    questionId: number,
    value: string | number,
  ) {
    return fetchAPI<{ ok: boolean }>(`/attempts/${attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ questionId, value }),
    })
  }

  function submitAttempt(attemptId: number) {
    return fetchAPI<SubmitResult>(`/attempts/${attemptId}/submit`, {
      method: 'POST',
    })
  }

  function sendAntiCheatEvent(attemptId: number, event: string) {
    return fetchAPI<{ ok: boolean }>(`/attempts/${attemptId}/events`, {
      method: 'POST',
      body: JSON.stringify({ event }),
    })
  }

  return {
    startAttempt,
    submitAnswer,
    submitAttempt,
    sendAntiCheatEvent,
  }
}
