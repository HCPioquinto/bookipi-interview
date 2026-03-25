import { useState, useCallback, useEffect, useRef } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useAPIs, useSubmitAnswer, useSubmitQuiz } from './useAPIs'
import { debounce } from '../utils/debounce'
import { useQuizSubmission } from '../context/QuizSubmissionContext'

type Props = {
  quizId: number
}

export function useLogic({ quizId }: Props) {
  const navigate = useNavigate()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [attemptId, setAttemptId] = useState<number | null>(null)
  const [localAnswers, setLocalAnswers] = useState<
    Record<number, string | number>
  >({})
  const [quizData, setQuizData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  const { setSubmissionData } = useQuizSubmission()
  const { startAttempt } = useAPIs(quizId)
  const submitAnswerHook = useSubmitAnswer(attemptId || 0)
  const submitQuizHook = useSubmitQuiz(attemptId || 0)

  // Initialize attempt on mount
  useEffect(() => {
    const initAttempt = async () => {
      try {
        const data = await startAttempt()
        setQuizData(data)
        setAttemptId(data.id)

        // Populate existing answers if any
        const existingAnswers: Record<number, string | number> = {}
        data.answers.forEach((answer) => {
          existingAnswers[answer.questionId] = answer.value
        })
        setLocalAnswers(existingAnswers)
      } catch (error) {
        console.error('Failed to start attempt:', error)
      } finally {
        setIsLoading(false)
      }
    }

    initAttempt()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizId])

  // Create debounced submit function
  const debouncedSubmitAnswer = useRef(
    debounce(
      async (
        attemptId: number,
        questionId: number,
        value: string | number,
        submitHook: any,
      ) => {
        try {
          await submitHook.submitAnswer(questionId, value)
        } catch (error) {
          console.error('Failed to submit answer:', error)
        }
      },
      300,
    ),
  ).current

  const handleAnswerChange = useCallback(
    (questionId: number, value: string | number) => {
      // Update local state immediately for responsive UI
      setLocalAnswers((prev) => ({ ...prev, [questionId]: value }))

      // Debounce the API call
      if (attemptId) {
        debouncedSubmitAnswer(attemptId, questionId, value, submitAnswerHook)
      }
    },
    [attemptId],
  )

  const handleNext = useCallback(() => {
    if (quizData && currentQuestionIndex < quizData.quiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }, [currentQuestionIndex, quizData])

  const handlePrevious = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }, [currentQuestionIndex])

  const handleSubmit = useCallback(async () => {
    if (!attemptId) return

    try {
      const result = await submitQuizHook.submitQuiz()
      console.log('sadfasdfasdf', result)
      setSubmissionData(result, quizData)
      navigate({
        to: '/quiz/$id/submission',
        params: { id: String(quizId) },
      })
    } catch (error) {
      console.error('Failed to submit quiz:', error)
    }
  }, [attemptId, quizData, setSubmissionData, navigate, quizId])

  const handleTimerExpired = useCallback(() => {
    alert('Timer is up')
    navigate({
      to: '/quiz/$id/submission',
      params: { id: String(quizId) },
    })
  }, [navigate, quizId])

  return {
    currentQuestionIndex,
    localAnswers,
    quizData,
    isLoading,
    handleTimerExpired,
    attemptId,
    handleAnswerChange,
    handleNext,
    handlePrevious,
    handleSubmit,
  }
}
