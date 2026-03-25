import { createContext, useContext, useState, ReactNode } from 'react'
import { type SubmitResult } from '../hooks/useAPIs'

type QuizSubmissionContextType = {
  submitResult: SubmitResult | null
  quizData: any | null
  setSubmissionData: (result: SubmitResult, quizData: any) => void
  clearSubmissionData: () => void
}

const QuizSubmissionContext = createContext<
  QuizSubmissionContextType | undefined
>(undefined)

export function QuizSubmissionProvider({ children }: { children: ReactNode }) {
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null)
  const [quizData, setQuizData] = useState<any | null>(null)

  const setSubmissionData = (result: SubmitResult, data: any) => {
    setSubmitResult(result)
    setQuizData(data)
  }

  const clearSubmissionData = () => {
    setSubmitResult(null)
    setQuizData(null)
  }

  return (
    <QuizSubmissionContext.Provider
      value={{ submitResult, quizData, setSubmissionData, clearSubmissionData }}
    >
      {children}
    </QuizSubmissionContext.Provider>
  )
}

export function useQuizSubmission() {
  const context = useContext(QuizSubmissionContext)
  if (context === undefined) {
    throw new Error(
      'useQuizSubmission must be used within a QuizSubmissionProvider',
    )
  }
  return context
}
