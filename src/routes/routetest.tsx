import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/routetest')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/test"!</div>
}
