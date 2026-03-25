import { Button } from '#/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { useQueryWrapper } from '#/hooks/useQueryWrapper'
import type { Quiz } from '#/lib/types/quiz'
import { Pencil, Trash } from 'lucide-react'
import DeleteModal from 'modules/modals/Delete'
import { useState } from 'react'
import AddQuizModal from './modals/AddQuiz'
import { QuizProvider, useQuiz } from '#/lib/context/QuizContext'
import { deleteQuiz as deleteQuizApi } from '#/lib/api/quiz'

function useLogic() {
  const { data: quizzes = [] } = useQueryWrapper<Quiz[]>('/quizzes', 'GET')
  const [deleteQuiz, setDeleteQuiz] = useState<Quiz | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const { setQuizModalOpen, setSelectedQuiz } = useQuiz()

  const onEdit = (quiz: Quiz, e: React.MouseEvent) => {
    e.stopPropagation()
    setSelectedQuiz(quiz)
    setQuizModalOpen(true)
  }

  const onDelete = (item: Quiz) => {
    setDeleteQuiz(item)
  }

  const onConfirmDelete = async (item: Quiz) => {
    setIsDeleting(true)
    try {
      await deleteQuizApi(item.id)
      setDeleteQuiz(null)
      window.location.reload()
    } catch (error) {
      console.error('Failed to delete quiz:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  const onCancelDelete = (item: Quiz) => {
    setDeleteQuiz(null)
  }

  const onAdd = () => {
    setSelectedQuiz(null)
    setQuizModalOpen(true)
  }

  return {
    quizzes,
    onEdit,
    onDelete,
    deleteQuiz,
    onCancelDelete,
    onConfirmDelete,
    onAdd,
    isDeleting,
  }
}

function View() {
  const logic = useLogic()

  return (
    <>
      <div className="flex flex-col flex-1 gap-6 p-6">
        <div className="flex justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold">Quiz Dashboard</h1>
            <p className="text-muted-foreground">Manage your quizzes</p>
          </div>
          <div>
            <Button onClick={() => logic.onAdd()}>Add Quiz</Button>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Time Limit</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logic.quizzes.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center text-muted-foreground"
                >
                  No quizzes found
                </TableCell>
              </TableRow>
            ) : (
              logic.quizzes.map((quiz) => (
                <TableRow
                  key={quiz.id}
                  className="cursor-pointer"
                  onClick={() =>
                    (window.location.href = `/builder/quiz/${quiz.id}`)
                  }
                >
                  <TableCell className="font-medium">{quiz.title}</TableCell>
                  <TableCell>{quiz.description}</TableCell>
                  <TableCell>{quiz.timeLimitSeconds}s</TableCell>
                  <TableCell>
                    {quiz.isPublished ? 'Published' : 'Draft'}
                  </TableCell>
                  <TableCell>
                    {new Date(quiz.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2 z-50">
                      <button
                        onClick={(e) => logic.onEdit(quiz, e)}
                        className="hover:text-primary"
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        onClick={() => logic.onDelete(quiz)}
                        className="text-red-900 hover:text-destructive"
                      >
                        <Trash className="size-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AddQuizModal />

      <DeleteModal
        showModal={!!logic.deleteQuiz?.id}
        title={`Deleting Quiz: ${logic.deleteQuiz?.title}`}
        description={`Are you sure you want to delete this quiz: ${logic.deleteQuiz?.title}`}
        onCancel={() => logic.onCancelDelete(logic.deleteQuiz!)}
        onConfirm={() => logic.onConfirmDelete(logic.deleteQuiz!)}
      />
    </>
  )
}

const Dashboard = () => {
  return (
    <QuizProvider>
      <View />
    </QuizProvider>
  )
}

export default Dashboard
