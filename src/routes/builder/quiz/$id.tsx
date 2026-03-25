import { createFileRoute } from '@tanstack/react-router'
import Builder from 'pages/quiz-builder/Builder'

export const Route = createFileRoute('/builder/quiz/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <Builder id={+id} />
}
