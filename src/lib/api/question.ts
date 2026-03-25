import { useAPI } from '#/hooks/useAPI'
import type { Question } from '../types/quiz'

interface CreateQuestionData {
  quizId: number
  type: 'short' | 'mcq' | 'code'
  prompt: string
  correctAnswer?: string
  options?: string[]
}

interface UpdateQuestionData extends CreateQuestionData {
  id: number
}

export async function createQuestion(
  data: CreateQuestionData,
): Promise<Question> {
  const api = useAPI()
  return api.createQuestion(data)
}

export async function updateQuestion(
  data: UpdateQuestionData,
): Promise<Question> {
  const api = useAPI()
  return api.updateQuestion(data)
}

export async function deleteQuestion(
  quizId: number,
  questionId: number,
): Promise<void> {
  const api = useAPI()
  return api.deleteQuestion(quizId, questionId)
}
