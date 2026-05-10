import { router, publicProcedure } from "../init"

export const analyticsRouter = router({
  health: publicProcedure.query(() => ({ ok: true, router: "analytics" })),
})
