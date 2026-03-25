import { createFileRoute, useNavigate } from '@tanstack/react-router'
import Quiz from 'pages/quiz/Quiz'

export const Route = createFileRoute('/quiz/$id/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const navigate = useNavigate()

  const handleSubmitSuccess = () => {
    navigate({
      to: '/quiz/$id/submission',
      params: { id },
    })
  }

  return <Quiz quizId={+id} onSubmitSuccess={handleSubmitSuccess} />
}
