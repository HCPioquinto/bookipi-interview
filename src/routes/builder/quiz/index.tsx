import { createFileRoute } from '@tanstack/react-router'
import Dashboard from 'pages/quiz-builder/Dashboard'

export const Route = createFileRoute('/builder/quiz/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Dashboard />
}
