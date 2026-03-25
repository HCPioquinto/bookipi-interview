import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Question, QuizDetails } from '../types/quiz'
import { useQueryWrapper } from '#/hooks/useQueryWrapper'

interface QuestionContextValue {
  // Quiz data
  quizDetails: QuizDetails
  questions: Question[]
  isLoading: boolean

  // Modal state
  questionModalOpen: boolean
  selectedQuestion: Question | null

  // Modal actions
  openAddModal: () => void
  openEditModal: (question: Question) => void
  closeModal: (shouldRefetch?: boolean) => void
}

const QuestionContext = createContext<QuestionContextValue | undefined>(
  undefined,
)

interface QuestionProviderProps {
  children: ReactNode
  quizId: number
}

export function QuestionProvider({ children, quizId }: QuestionProviderProps) {
  const [refetchCounter, setRefetchCounter] = useState(0)

  const { data: quizDetails = {} as QuizDetails, isLoading } =
    useQueryWrapper<QuizDetails>(
      `/quizzes/${quizId}?refetch=${refetchCounter}`,
      'GET',
    )

  const { questions = [], ...details } = quizDetails

  const [questionModalOpen, _setQuestionModalOpen] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(
    null,
  )

  const openAddModal = () => {
    setSelectedQuestion(null)
    _setQuestionModalOpen(true)
  }

  const openEditModal = (question: Question) => {
    setSelectedQuestion(question)
    _setQuestionModalOpen(true)
  }

  const closeModal = (shouldRefetch = false) => {
    _setQuestionModalOpen(false)
    setSelectedQuestion(null)
    if (shouldRefetch) {
      setRefetchCounter((prev) => prev + 1)
    }
  }

  return (
    <QuestionContext.Provider
      value={{
        // Quiz data
        quizDetails: { ...details, questions } as QuizDetails,
        questions,
        isLoading,

        // Modal state
        questionModalOpen,
        selectedQuestion,

        // Modal actions
        openAddModal,
        openEditModal,
        closeModal,
      }}
    >
      {children}
    </QuestionContext.Provider>
  )
}

export function useQuestion() {
  const context = useContext(QuestionContext)
  if (context === undefined) {
    throw new Error('useQuestion must be used within a QuestionProvider')
  }
  return context
}
