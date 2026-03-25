import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/ui/dialog'
import { Input } from '#/components/ui/input'
import { Textarea } from '#/components/ui/textarea'
import { Label } from '#/components/ui/label'
import { Button } from '#/components/ui/button'
import { Checkbox } from '#/components/ui/checkbox'
import { useQuiz } from '#/lib/context/QuizContext'
import { useEffect, useState } from 'react'
import { createQuiz, updateQuiz } from '#/lib/api/quiz'

interface FormState {
  title: string
  description: string
  timeLimitSeconds: number
  isPublished: boolean
}

async function handleSaveQuiz(
  form: FormState,
  selectedQuizId: number | undefined,
) {
  if (selectedQuizId) {
    await updateQuiz({ ...form, id: selectedQuizId })
  } else {
    await createQuiz(form)
  }
}

function useLogic() {
  const { quizModalOpen, selectedQuiz, setQuizModalOpen } = useQuiz()
  const [isLoading, setIsLoading] = useState(false)

  const [form, setForm] = useState<FormState>({
    title: selectedQuiz?.title || '',
    description: selectedQuiz?.description || '',
    timeLimitSeconds: selectedQuiz?.timeLimitSeconds || 0,
    isPublished: selectedQuiz?.isPublished || false,
  })

  useEffect(() => {
    setForm({
      title: selectedQuiz?.title || '',
      description: selectedQuiz?.description || '',
      timeLimitSeconds: selectedQuiz?.timeLimitSeconds || 0,
      isPublished: selectedQuiz?.isPublished || false,
    })
  }, [selectedQuiz?.id])

  const updateForm = (updates: Partial<FormState>) => {
    setForm((prev) => ({ ...prev, ...updates }))
  }

  const saveQuiz = async () => {
    setIsLoading(true)
    try {
      await handleSaveQuiz(form, selectedQuiz?.id)
      setQuizModalOpen(false)
      window.location.reload()
    } catch (error) {
      console.error('Failed to save quiz:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const closeModal = () => setQuizModalOpen(false)

  return {
    quizModalOpen,
    selectedQuiz,
    closeModal,
    form,
    updateForm,
    saveQuiz,
    isLoading,
  }
}

const AddQuizModal = () => {
  const logic = useLogic()

  return (
    <Dialog open={logic.quizModalOpen} onOpenChange={logic.closeModal}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {logic.selectedQuiz ? 'Edit Quiz' : 'Add Quiz'}
          </DialogTitle>
          <DialogDescription>
            {logic.selectedQuiz
              ? 'Update quiz details'
              : 'Create a new quiz from scratch'}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={logic.form.title}
              onChange={(e) => logic.updateForm({ title: e.target.value })}
              placeholder="Enter quiz title"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={logic.form.description}
              onChange={(e) =>
                logic.updateForm({ description: e.target.value })
              }
              placeholder="Enter quiz description..."
              rows={4}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="timeLimit">Time Limit (seconds)</Label>
            <Input
              id="timeLimit"
              type="number"
              value={logic.form.timeLimitSeconds}
              onChange={(e) =>
                logic.updateForm({ timeLimitSeconds: Number(e.target.value) })
              }
              placeholder="Enter time limit in seconds"
              min={0}
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="published"
              checked={logic.form.isPublished}
              onCheckedChange={(checked) =>
                logic.updateForm({ isPublished: checked as boolean })
              }
            />
            <Label htmlFor="published" className="cursor-pointer">
              Published
            </Label>
          </div>
        </div>

        <DialogFooter showCloseButton>
          <Button onClick={() => logic.saveQuiz()} disabled={logic.isLoading}>
            {logic.isLoading ? 'Saving...' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default AddQuizModal
