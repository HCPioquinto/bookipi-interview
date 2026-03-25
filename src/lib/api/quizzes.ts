import { useAPI } from '#/hooks/useAPI'
import type { Quiz } from '../types/quiz'

export function useQuizzesAPI() {
  const { fetchAPI } = useAPI()

  function getQuizzes() {
    return fetchAPI<Quiz[]>('/quizzes')
  }

  function getQuiz(id: number) {
    return fetchAPI<Quiz & { questions: any[] }>(`/quizzes/${id}`)
  }

  function createQuiz(data: {
    title: string
    description: string
    timeLimitSeconds: number
    isPublished: boolean
  }) {
    return fetchAPI<Quiz>('/quizzes', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  function updateQuiz(data: {
    id: number
    title: string
    description: string
    timeLimitSeconds: number
    isPublished: boolean
  }) {
    const { id, ...updateData } = data
    return fetchAPI<Quiz>(`/quizzes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updateData),
    })
  }

  function deleteQuiz(id: number) {
    return fetchAPI<void>(`/quizzes/${id}`, {
      method: 'DELETE',
    })
  }

  return {
    getQuizzes,
    getQuiz,
    createQuiz,
    updateQuiz,
    deleteQuiz,
  }
}
