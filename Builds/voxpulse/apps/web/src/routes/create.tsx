import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/create")({
  component: () => <div>Create Poll</div>,
})
