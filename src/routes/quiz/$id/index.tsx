import { createFileRoute } from '@tanstack/react-router'
import Quiz from 'pages/quiz/Quiz'

export const Route = createFileRoute('/quiz/$id/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <Quiz quizId={+id} />
}
