import { createTRPCReact } from "@trpc/react-query"
import {
  httpBatchStreamLink,
  wsLink,
  splitLink,
  createWSClient,
} from "@trpc/client"
import type { AppRouter } from "../../../api/src/trpc/routers/index"

export const trpc = createTRPCReact<AppRouter>()

const wsClient = createWSClient({
  url: import.meta.env.VITE_WS_URL ?? "ws://localhost:3002",
})

export const trpcClient = trpc.createClient({
  links: [
    splitLink({
      condition: (op) => op.type === "subscription",
      true: wsLink({ client: wsClient }),
      false: httpBatchStreamLink({
        url: "/trpc",
        fetch: (url, opts) =>
          fetch(url, { ...(opts as RequestInit), credentials: "include" }),
      }),
    }),
  ],
})
