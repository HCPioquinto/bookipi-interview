import { useAPI } from '#/hooks/useAPI'
import type { Quiz } from '../types/quiz'

interface CreateQuizData {
  title: string
  description: string
  timeLimitSeconds: number
  isPublished: boolean
}

interface UpdateQuizData extends CreateQuizData {
  id: number
}

export async function createQuiz(data: CreateQuizData): Promise<Quiz> {
  const api = useAPI()
  return api.createQuiz(data)
}

export async function updateQuiz(data: UpdateQuizData): Promise<Quiz> {
  const api = useAPI()
  return api.updateQuiz(data)
}

export async function deleteQuiz(id: number): Promise<void> {
  const api = useAPI()
  return api.deleteQuiz(id)
}
