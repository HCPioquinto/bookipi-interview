import { createFileRoute } from '@tanstack/react-router'
import Submission from 'pages/quiz/Submission'

export const Route = createFileRoute('/quiz/$id/submission')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <Submission quizId={id} />
}
