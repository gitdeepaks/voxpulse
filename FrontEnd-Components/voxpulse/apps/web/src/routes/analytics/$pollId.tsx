import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/analytics/$pollId")({
  component: () => <div>Analytics</div>,
})
