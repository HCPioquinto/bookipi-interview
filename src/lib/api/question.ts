import { useAPI } from '#/hooks/useAPI'
import type { Question } from '../types/quiz'

export function useQuestionsAPI() {
  const { fetchAPI } = useAPI()

  function createQuestion(data: {
    quizId: number
    type: 'short' | 'mcq' | 'code'
    prompt: string
    correctAnswer?: string
    options?: string[]
  }) {
    return fetchAPI<Question>(`/quizzes/${data.quizId}/questions`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  function updateQuestion(data: {
    id: number
    quizId: number
    type: 'short' | 'mcq' | 'code'
    prompt: string
    correctAnswer?: string
    options?: string[]
  }) {
    const { id, ...updateData } = data
    return fetchAPI<Question>(`/questions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updateData),
    })
  }

  function deleteQuestion(quizId: number, questionId: number) {
    return fetchAPI<void>(`/questions/${questionId}`, {
      method: 'DELETE',
    })
  }

  return {
    createQuestion,
    updateQuestion,
    deleteQuestion,
  }
}
