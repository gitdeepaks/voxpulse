import {
  createRootRouteWithContext,
  Link,
  Outlet,
} from "@tanstack/react-router"
import { QueryClient } from "@tanstack/react-query"
import { signOut, useSession } from "@/lib/auth-client"

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    component: RootLayout,
  },
)

function RootLayout() {
  const { data: session, isPending } = useSession()
  const user = session?.user

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-neutral-200 bg-white">
        <nav className="container mx-auto px-4 max-w-4xl flex items-center justify-between py-4">
          <Link to="/" className="text-lg font-semibold text-neutral-900">
            VoxPulse
          </Link>
          <div className="flex items-center gap-4 text-sm">
            {isPending ? null : user ? (
              <>
                <span className="text-neutral-500">{user.name}</span>
                <Link
                  to="/dashboard"
                  className="text-neutral-800 hover:text-neutral-950"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  className="text-neutral-800 hover:text-neutral-950"
                  onClick={() => {
                    void signOut()
                  }}
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-neutral-800 hover:text-neutral-950"
              >
                Sign in
              </Link>
            )}
          </div>
        </nav>
      </header>
      <main className="container mx-auto px-4 py-8 max-w-4xl flex-1">
        <Outlet />
      </main>
    </div>
  )
}
