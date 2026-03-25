import { useNavigate } from '@tanstack/react-router'
import { useQuizSubmission } from './context/QuizSubmissionContext'
import AntiCheatSummary from './components/AntiCheatSummary'

type Props = {
  quizId: string
}

function useLogic({ quizId }: Props) {
  const navigate = useNavigate()
  const { submitResult, quizData, clearSubmissionData } = useQuizSubmission()

  const handleGoHome = () => {
    clearSubmissionData()
    navigate({ to: '/' })
  }

  const handleRetakeQuiz = () => {
    clearSubmissionData()
    navigate({ to: `/quiz/${quizId}` })
  }

  const handleGoToQuiz = () => {
    navigate({ to: `/quiz/${quizId}` })
  }

  const sortedQuestions = quizData?.quiz?.questions
    ? [...quizData.quiz.questions].sort((a, b) => a.position - b.position)
    : []

  return {
    submitResult,
    sortedQuestions,
    handleGoHome,
    handleRetakeQuiz,
    handleGoToQuiz,
  }
}

function View({ logic }: { logic: ReturnType<typeof useLogic> }) {
  // If no submission result, show message to take quiz first
  if (!logic.submitResult) {
    return (
      <div className="p-5 max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">No Submission Found</h1>
        <p className="mb-6">Please take the quiz first to see your results.</p>
        <button
          onClick={logic.handleGoToQuiz}
          className="px-6 py-2 bg-blue-600 text-white rounded border-none hover:bg-blue-700 cursor-pointer mr-3"
        >
          Go to Quiz
        </button>
        <button
          onClick={logic.handleGoHome}
          className="px-6 py-2 bg-gray-600 text-white rounded border-none hover:bg-gray-700 cursor-pointer"
        >
          Go to Home Page
        </button>
      </div>
    )
  }

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Quiz Submitted!</h1>
      <div className="bg-gray-100 p-5 rounded-lg mt-5">
        <h2 className="text-2xl font-semibold mb-3">
          Your Score: {logic.submitResult.score}
        </h2>
        <h3 className="text-xl font-medium mb-2">Results:</h3>
        <ul>
          {logic.submitResult.details.map((detail) => {
            const question = logic.sortedQuestions.find(
              (q) => q.id === detail.questionId,
            )
            return (
              <li
                key={detail.questionId}
                className={`mb-2.5 ${detail.correct ? 'text-green-600' : 'text-red-600'}`}
              >
                Question {question?.position || detail.questionId}:{' '}
                {detail.correct ? '✓ Correct' : '✗ Incorrect'}
                {detail.expected && ` (Expected: ${detail.expected})`}
                <br />
                <small className="text-gray-600">{question?.prompt}</small>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Anti-Cheat Summary */}
      <AntiCheatSummary events={logic.submitResult.antiCheatEvents || []} />

      <div className="mt-6 flex gap-3">
        <button
          onClick={logic.handleRetakeQuiz}
          className="px-6 py-2 bg-blue-600 text-white rounded border-none hover:bg-blue-700 cursor-pointer"
        >
          Retake Quiz
        </button>
        <button
          onClick={logic.handleGoHome}
          className="px-6 py-2 bg-gray-600 text-white rounded border-none hover:bg-gray-700 cursor-pointer"
        >
          Go to Home Page
        </button>
      </div>
    </div>
  )
}

function Submission({ quizId }: Props) {
  const logic = useLogic({ quizId })
  return <View logic={logic} />
}

export default Submission
