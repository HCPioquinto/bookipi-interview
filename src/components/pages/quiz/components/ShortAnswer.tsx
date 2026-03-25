import type { Question } from '../hooks/useAPIs'
import { parseTextWithCodeBlocks } from '../utils/parseText'

type Props = {
  question: Question
  questionNumber: number
  answer?: string
  onAnswerChange: (questionId: number, value: string) => void
}

export function ShortAnswer({ question, questionNumber, answer, onAnswerChange }: Props) {
  return (
    <div className="mb-8 p-5 border border-gray-300 rounded-lg bg-gray-50">
      <h3 className="mb-4">
        Question {questionNumber} (Short Answer)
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

      <input
        type="text"
        value={answer || ''}
        onChange={(e) => onAnswerChange(question.id, e.target.value)}
        placeholder="Type your answer here..."
        className="w-full p-2.5 text-sm border border-gray-300 rounded"
      />
    </div>
  )
}
