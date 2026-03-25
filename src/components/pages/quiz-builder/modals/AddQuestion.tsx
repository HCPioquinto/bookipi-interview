import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/ui/dialog'
import { useQuestion } from '#/lib/context/QuestionContext'
import { Label } from '#/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Textarea } from '#/components/ui/textarea'
import { Input } from '#/components/ui/input'
import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { useQuestionsAPI } from '#/lib/api/question'
import { useParams } from '@tanstack/react-router'

type QuestionType = 'short' | 'mcq' | 'code'

interface FormState {
  type: QuestionType
  questionText: string
  shortAnswer: string
  mcqChoices: string[]
  mcqCorrectAnswer: number
}

function useLogic() {
  const { questionModalOpen, selectedQuestion, closeModal } = useQuestion()
  const params = useParams({ strict: false }) as { id?: string }
  const quizId = Number(params.id)
  const [isLoading, setIsLoading] = useState(false)
  const questionsAPI = useQuestionsAPI()

  // Form state
  const [form, setForm] = useState<FormState>({
    type: 'short',
    questionText: '',
    shortAnswer: '',
    mcqChoices: [''],
    mcqCorrectAnswer: 0,
  })

  // Update form when selectedQuestion changes
  useEffect(() => {
    if (selectedQuestion) {
      setForm({
        type: (selectedQuestion.type as QuestionType) || 'short',
        questionText: selectedQuestion.prompt || '',
        shortAnswer:
          typeof selectedQuestion.correctAnswer === 'string'
            ? selectedQuestion.correctAnswer
            : '',
        mcqChoices: selectedQuestion.options || [''],
        mcqCorrectAnswer:
          typeof selectedQuestion.correctAnswer === 'number'
            ? selectedQuestion.correctAnswer
            : 0,
      })
    } else {
      setForm({
        type: 'short',
        questionText: '',
        shortAnswer: '',
        mcqChoices: [''],
        mcqCorrectAnswer: 0,
      })
    }
  }, [selectedQuestion?.id])

  // Form actions
  const updateForm = (updates: Partial<FormState>) => {
    setForm((prev) => ({ ...prev, ...updates }))
  }

  const addChoice = () => {
    setForm((prev) => ({
      ...prev,
      mcqChoices: [...prev.mcqChoices, ''],
    }))
  }

  const updateChoice = (index: number, value: string) => {
    setForm((prev) => ({
      ...prev,
      mcqChoices: prev.mcqChoices.map((choice, i) =>
        i === index ? value : choice,
      ),
    }))
  }

  const removeChoice = (index: number) => {
    if (form.mcqChoices.length > 1) {
      setForm((prev) => ({
        ...prev,
        mcqChoices: prev.mcqChoices.filter((_, i) => i !== index),
        // Adjust correct answer index if needed
        mcqCorrectAnswer:
          prev.mcqCorrectAnswer === index
            ? 0
            : prev.mcqCorrectAnswer > index
              ? prev.mcqCorrectAnswer - 1
              : prev.mcqCorrectAnswer,
      }))
    }
  }

  const setCorrectAnswer = (index: number) => {
    setForm((prev) => ({ ...prev, mcqCorrectAnswer: index }))
  }

  const handleChoiceKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Tab' && index === form.mcqChoices.length - 1) {
      e.preventDefault()
      addChoice()
    }
  }

  const saveQuestion = async () => {
    try {
      setIsLoading(true)
      const questionData = {
        quizId,
        type: form.type,
        prompt: form.questionText,
        correctAnswer:
          form.type === 'short'
            ? form.shortAnswer
            : form.type === 'mcq'
              ? form.mcqCorrectAnswer
              : undefined,
        options: form.type === 'mcq' ? form.mcqChoices : undefined,
      }

      if (selectedQuestion?.id) {
        await questionsAPI.updateQuestion({
          ...questionData,
          id: selectedQuestion.id,
        })
      } else {
        await questionsAPI.createQuestion(questionData)
      }

      closeModal(true) // Close modal and trigger refetch
    } catch (error) {
      console.error('Failed to save question:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    questionModalOpen,
    closeModal,
    form,
    updateForm,
    updateChoice,
    removeChoice,
    handleChoiceKeyDown,
    addChoice,
    setCorrectAnswer,
    saveQuestion,
    selectedQuestion,
    isLoading,
  }
}

const QuestionModal = () => {
  const logic = useLogic()

  const MCQ = (
    <>
      <div className="flex flex-col gap-2">
        <Label>Options</Label>

        <p className="text-sm text-muted-foreground">Mark the correct answer</p>

        {logic.form.mcqChoices.map((choice, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="radio"
              name="correct-answer"
              checked={logic.form.mcqCorrectAnswer === index}
              onChange={() => logic.setCorrectAnswer(index)}
              className="size-4 cursor-pointer"
            />

            <Input
              value={choice}
              onChange={(e) => logic.updateChoice(index, e.target.value)}
              onKeyDown={(e) => logic.handleChoiceKeyDown(e, index)}
              placeholder={`Choice ${index + 1}`}
            />

            <button onClick={logic.addChoice} type="button">
              <Plus className="size-4" />
            </button>

            {logic.form.mcqChoices.length > 1 && (
              <button
                onClick={() => logic.removeChoice(index)}
                className="hover:text-destructive"
                type="button"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        ))}
        <p className="text-sm text-muted-foreground">
          Press Tab on the last choice to add a new one
        </p>
      </div>
    </>
  )

  return (
    <Dialog
      open={logic.questionModalOpen}
      onOpenChange={(open) => !open && logic.closeModal()}
    >
      <DialogContent className="w-[700px] max-w-[700px]!">
        <DialogHeader>
          <DialogTitle>
            {logic.selectedQuestion ? 'Edit Question' : 'Add Question'}
          </DialogTitle>
          <DialogDescription>
            {logic.selectedQuestion
              ? 'Update the question details'
              : 'Create a new question for your quiz'}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="type">Type</Label>
            <Select
              value={logic.form.type}
              onValueChange={(value) =>
                logic.updateForm({ type: value as QuestionType })
              }
            >
              <SelectTrigger id="type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="short">Short Answer</SelectItem>
                <SelectItem value="mcq">Multiple Choice</SelectItem>
                <SelectItem value="code">Code</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="question">Question</Label>
            <p className="text-sm text-muted-foreground">
              Add a code on the prompt by enclosing it in ```
            </p>
            <Textarea
              id="question"
              value={logic.form.questionText}
              onChange={(e) =>
                logic.updateForm({ questionText: e.target.value })
              }
              placeholder="Enter your question here..."
              rows={4}
            />
          </div>

          <div className="flex flex-col gap-2">
            {logic.form.type === 'short' && (
              <>
                <Label>Answer</Label>
                <Input
                  value={logic.form.shortAnswer}
                  onChange={(e) =>
                    logic.updateForm({ shortAnswer: e.target.value })
                  }
                  placeholder="Enter the correct answer"
                />
              </>
            )}

            {logic.form.type === 'mcq' ? MCQ : null}

            {logic.form.type === 'code' && (
              <p className="text-sm text-muted-foreground">
                No answer input required for code questions
              </p>
            )}
          </div>
        </div>

        <DialogFooter showCloseButton closeText="Cancel">
          <Button
            onClick={() => logic.saveQuestion()}
            disabled={logic.isLoading}
          >
            {logic.isLoading ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default QuestionModal
