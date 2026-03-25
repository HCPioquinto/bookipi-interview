import { useAntiCheat } from './hooks/useAntiCheat'
import { useLogic } from './hooks/useLogic'
import { MCQ } from './components/MCQ'
import { ShortAnswer } from './components/ShortAnswer'
import { Code } from './components/Code'
import { Timer } from './components/Timer'

type Props = {
  quizId: number
}

function View({ logic }: { logic: ReturnType<typeof useLogic> }) {
  // All early returns for loading and error states
  if (logic.isLoading) {
    return (
      <div className="p-5 text-center">
        <h2>Loading quiz...</h2>
      </div>
    )
  }

  if (!logic.quizData?.quiz) {
    return (
      <div className="p-5 text-center">
        <h2>Quiz not found</h2>
      </div>
    )
  }

  const sortedQuestions = [...(logic.quizData.quiz.questions || [])].sort(
    (a, b) => a.position - b.position,
  )

  if (sortedQuestions.length === 0) {
    return (
      <div className="p-5 text-center">
        <h2>No questions available</h2>
      </div>
    )
  }

  const currentQuestion = sortedQuestions[logic.currentQuestionIndex]
  const isFirstQuestion = logic.currentQuestionIndex === 0
  const isLastQuestion =
    logic.currentQuestionIndex === sortedQuestions.length - 1

  // Quiz View with Navigation
  return (
    <div className="p-5 max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-6 pb-4 border-b border-gray-300">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold">{logic.quizData.quiz.title}</h1>
            <p className="text-gray-600 mt-1">
              {logic.quizData.quiz.description}
            </p>
          </div>
          {logic.quizData.quiz.timeLimitSeconds && (
            <Timer
              timeLimitSeconds={logic.quizData.quiz.timeLimitSeconds}
              onExpire={logic.handleTimerExpired}
            />
          )}
        </div>
      </header>

      {/* Question Window */}
      <div className="min-h-[400px] mb-6">
        {currentQuestion.type === 'mcq' && (
          <MCQ
            question={currentQuestion}
            questionNumber={logic.currentQuestionIndex + 1}
            selectedAnswer={logic.localAnswers[currentQuestion.id] as number}
            onAnswerChange={logic.handleAnswerChange}
          />
        )}

        {currentQuestion.type === 'short' && (
          <ShortAnswer
            question={currentQuestion}
            questionNumber={logic.currentQuestionIndex + 1}
            answer={logic.localAnswers[currentQuestion.id] as string}
            onAnswerChange={logic.handleAnswerChange}
          />
        )}

        {currentQuestion.type === 'code' && (
          <Code
            question={currentQuestion}
            questionNumber={logic.currentQuestionIndex + 1}
            answer={logic.localAnswers[currentQuestion.id] as string}
            onAnswerChange={logic.handleAnswerChange}
          />
        )}
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-between items-center border-t border-gray-300 pt-4 gap-4">
        <button
          onClick={logic.handlePrevious}
          disabled={isFirstQuestion}
          className={`px-6 py-2 rounded border ${
            isFirstQuestion
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300'
              : 'bg-white text-gray-700 border-gray-400 hover:bg-gray-50 cursor-pointer'
          }`}
        >
          ← Previous
        </button>

        <div className="text-sm text-gray-600">
          Question {logic.currentQuestionIndex + 1} of {sortedQuestions.length}
        </div>

        {isLastQuestion ? (
          <button
            onClick={logic.handleSubmit}
            className="px-6 py-2 bg-green-600 text-white rounded border-none hover:bg-green-700 cursor-pointer"
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={logic.handleNext}
            className="px-6 py-2 bg-blue-600 text-white rounded border-none hover:bg-blue-700 cursor-pointer"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}

function Quiz({ quizId }: Props) {
  const logic = useLogic({ quizId })
  useAntiCheat({ attemptId: logic.attemptId })

  return <View logic={logic} />
}

export default Quiz
