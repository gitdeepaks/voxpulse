import { router } from "../init"
import { pollRouter } from "./poll"
import { responseRouter } from "./response"
import { analyticsRouter } from "./analytics"

export const appRouter = router({
  poll: pollRouter,
  response: responseRouter,
  analytics: analyticsRouter,
})

export type AppRouter = typeof appRouter
