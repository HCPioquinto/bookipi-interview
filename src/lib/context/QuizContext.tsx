import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Quiz } from '../types/quiz'

interface QuizContextValue {
  quizModalOpen: boolean
  setQuizModalOpen: (open: boolean) => void
  selectedQuiz: Quiz | null
  setSelectedQuiz: (item: Quiz | null) => void
}

const QuizContext = createContext<QuizContextValue | undefined>(undefined)

interface QuizProviderProps {
  children: ReactNode
}

export function QuizProvider({ children }: QuizProviderProps) {
  const [quizModalOpen, setQuizModalOpen] = useState(false)
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null)

  return (
    <QuizContext.Provider
      value={{
        quizModalOpen,
        setQuizModalOpen,
        selectedQuiz,
        setSelectedQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider')
  }
  return context
}
