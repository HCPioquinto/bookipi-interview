import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { Pencil, Trash } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Skeleton } from '#/components/ui/skeleton'
import { Button } from '#/components/ui/button'
import QuestionModal from './modals/AddQuestion'
import { QuestionProvider, useQuestion } from '#/lib/context/QuestionContext'

interface Props {
  id: number
}

function useLogic() {
  const { questions, quizDetails, isLoading, openAddModal, openEditModal } =
    useQuestion()

  return {
    questions,
    details: quizDetails,
    isLoading,
    openAddModal,
    openEditModal,
  }
}

function View() {
  const logic = useLogic()
  const questions = logic.questions || []

  if (logic.isLoading) {
    return (
      <div className="flex flex-col flex-1 gap-6 p-6">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-64" />
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      </div>
    )
  }

  if (!logic.details.id && !logic.isLoading) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center gap-4 p-6">
        <h1 className="text-2xl font-bold">Quiz not found</h1>
        <Link to="/builder/quiz" className="text-primary hover:underline">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 gap-6 p-6">
      <div className="flex justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold">{logic.details.title}</h1>
          <p className="text-muted-foreground">{logic.details.description}</p>
          <p className="text-muted-foreground">
            Quiz link:{' '}
            <a href={`/quiz/${logic.details.id}`}>
              {' '}
              {window.location.origin}/quiz/{logic.details.id}
            </a>{' '}
          </p>
        </div>

        <div>
          <Button onClick={() => logic.openAddModal()}>Add Question</Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Number</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Question</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {questions.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center text-muted-foreground"
              >
                No quizzes found
              </TableCell>
            </TableRow>
          ) : (
            questions.map((question) => (
              <TableRow key={question.id}>
                <TableCell className="font-medium">
                  {question.position + 1}
                </TableCell>
                <TableCell className="capitalize">{question.type}</TableCell>
                <TableCell>{question.prompt}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <button
                      onClick={() => logic.openEditModal(question)}
                      className="hover:text-primary"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button className="text-red-900 hover:text-destructive">
                      <Trash className="size-4" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <QuestionModal />
    </div>
  )
}

const Builder = (props: Props) => {
  return (
    <QuestionProvider quizId={props.id}>
      <View />
    </QuestionProvider>
  )
}

export default Builder
