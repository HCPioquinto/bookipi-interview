import type { Question } from '../hooks/useAPIs'
import { parseTextWithCodeBlocks } from '../utils/parseText'

type Props = {
  question: Question
  questionNumber: number
  selectedAnswer?: number
  onAnswerChange: (questionId: number, value: number) => void
}

export function MCQ({ question, questionNumber, selectedAnswer, onAnswerChange }: Props) {
  if (!question.options) return null

  return (
    <div className="mb-8 p-5 border border-gray-300 rounded-lg bg-gray-50">
      <h3 className="mb-4">
        Question {questionNumber} (MCQ)
      </h3>
      <div className="mb-4 text-base">
        {parseTextWithCodeBlocks(question.prompt).map((part, partIndex) =>
          part.type === 'code' ? (
            <pre
              key={partIndex}
              className="bg-[#2d2d2d] text-[#f8f8f2] p-3 rounded overflow-auto font-mono text-sm my-2.5"
            >
              <code>{part.content}</code>
            </pre>
          ) : (
            <span key={partIndex} className="whitespace-pre-wrap">
              {part.content}
            </span>
          )
        )}
      </div>

      <div>
        {question.options.map((option, optionIndex) => (
          <label
            key={optionIndex}
            className="block p-2.5 mb-2 bg-white border border-gray-300 rounded cursor-pointer hover:bg-gray-50"
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={optionIndex}
              checked={selectedAnswer === optionIndex}
              onChange={(e) => onAnswerChange(question.id, parseInt(e.target.value))}
              className="mr-2.5"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  )
}
