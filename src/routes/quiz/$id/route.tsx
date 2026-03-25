import { createFileRoute, Outlet } from '@tanstack/react-router'
import { QuizSubmissionProvider } from 'pages/quiz/context/QuizSubmissionContext'

export const Route = createFileRoute('/quiz/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <QuizSubmissionProvider>
      <Outlet />
    </QuizSubmissionProvider>
  )
}
