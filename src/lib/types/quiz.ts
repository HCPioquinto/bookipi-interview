export type Quiz = {
  id: number
  title: string
  description: string
  timeLimitSeconds: number
  isPublished: boolean
  createdAt: string
}

export type Question = {
  id: number
  quizId: number
  type: 'short' | 'mcq' | 'code'
  prompt: string
  options?: string[]
  correctAnswer: number | string
  position: number
}

export interface QuizDetails extends Quiz {
  questions: Question[]
}
