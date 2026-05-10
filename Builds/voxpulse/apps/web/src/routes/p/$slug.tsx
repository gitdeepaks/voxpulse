import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/p/$slug")({
  component: () => <div>Respond</div>,
})
