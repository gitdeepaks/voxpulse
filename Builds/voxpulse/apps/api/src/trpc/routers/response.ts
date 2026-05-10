import { router, publicProcedure } from "../init"

export const responseRouter = router({
  health: publicProcedure.query(() => ({ ok: true, router: "response" })),
})
