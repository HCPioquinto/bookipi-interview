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
import { useMemo, useState } from 'react'
import { QuizProvider, useQuiz } from '#/lib/context/QuizContext'
import { useQuizzesAPI } from '#/lib/api/quizzes'

function useLogic() {
  const { data: _quizzes = [] } = useQueryWrapper<Quiz[]>('/quizzes')
  const [deleteQuiz, setDeleteQuiz] = useState<Quiz | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const { setQuizModalOpen, setSelectedQuiz } = useQuiz()
  const quizzesAPI = useQuizzesAPI()

  const quizzes = useMemo(() => {
    return _quizzes.filter((x: Quiz) => x.isPublished)
  }, [_quizzes.length])

  const onEdit = (quiz: Quiz) => {
    setSelectedQuiz(quiz)
    setQuizModalOpen(true)
  }

  const onDelete = (item: Quiz) => {
    setDeleteQuiz(item)
  }

  const onConfirmDelete = async (item: Quiz) => {
    setIsDeleting(true)
    try {
      await quizzesAPI.deleteQuiz(item.id)
      setDeleteQuiz(null)
      window.location.reload()
    } catch (error) {
      console.error('Failed to delete quiz:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  return {
    quizzes,
    onEdit,
    onDelete,
    deleteQuiz,
    onConfirmDelete,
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
            <h1 className="text-3xl font-bold">Take a Quiz!</h1>
            <p className="text-muted-foreground">
              Test your knowledge with our extensive questionaires
            </p>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Time Limit</TableHead>
              <TableHead>Created At</TableHead>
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
                  onClick={() => (window.location.href = `/quiz/${quiz.id}`)}
                >
                  <TableCell className="font-medium">{quiz.title}</TableCell>
                  <TableCell>{quiz.description}</TableCell>
                  <TableCell>{quiz.timeLimitSeconds}s</TableCell>

                  <TableCell>
                    {new Date(quiz.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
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
