import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/p/$slug/results")({
  component: () => <div>Results</div>,
})
