import { router, publicProcedure } from "../init"

export const pollRouter = router({
  health: publicProcedure.query(() => ({ ok: true, router: "poll" })),
})
