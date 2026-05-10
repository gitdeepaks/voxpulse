import { createFileRoute, Link } from "@tanstack/react-router"
import { useSession } from "@/lib/auth-client"

export const Route = createFileRoute("/")({
  component: IndexPage,
})

function IndexPage() {
  const { data: session, isPending } = useSession()
  const loggedIn = Boolean(session?.user)

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center text-center gap-6">
      <h1 className="text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
        VoxPulse
      </h1>
      <p className="text-lg text-neutral-600 max-w-md">
        Create polls, collect responses, see live results.
      </p>
      {isPending ? null : (
        <Link
          to={loggedIn ? "/dashboard" : "/login"}
          className="inline-flex items-center justify-center rounded-md bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
        >
          {loggedIn ? "Go to Dashboard" : "Get Started"}
        </Link>
      )}
    </div>
  )
}
