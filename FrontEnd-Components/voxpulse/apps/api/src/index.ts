import { fetchRequestHandler } from "@trpc/server/adapters/fetch"
import { applyWSSHandler } from "@trpc/server/adapters/ws"
import { WebSocketServer } from "ws"
import { appRouter } from "./trpc/routers/index"
import { createContext } from "./trpc/context"
import { auth } from "./auth.config"

const PORT = Number(process.env.PORT ?? 3001)
const WS_PORT = PORT + 1

const CORS_HEADERS = {
  "Access-Control-Allow-Origin":
    process.env.PUBLIC_APP_URL ?? "http://localhost:5173",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, Cookie, X-Requested-With, Accept",
  "Access-Control-Allow-Credentials": "true",
}

function withCors(res: Response): Response {
  const headers = new Headers(res.headers)
  Object.entries(CORS_HEADERS).forEach(([k, v]) => headers.set(k, v))
  return new Response(res.body, { status: res.status, headers })
}

Bun.serve({
  port: PORT,
  async fetch(req) {
    if (req.method === "OPTIONS")
      return new Response(null, { status: 204, headers: CORS_HEADERS })

    const { pathname } = new URL(req.url)

    if (pathname.startsWith("/api/auth"))
      return withCors(await auth.handler(req))

    if (pathname.startsWith("/trpc")) {
      const res = await fetchRequestHandler({
        endpoint: "/trpc",
        req,
        router: appRouter,
        createContext: () => createContext({ req }),
      })
      return withCors(res)
    }

    if (pathname === "/health")
      return Response.json({ ok: true, ts: Date.now() })

    return new Response("Not found", { status: 404 })
  },
})

const wss = new WebSocketServer({ port: WS_PORT })
applyWSSHandler({
  wss,
  router: appRouter,
  createContext: ({ req }) => createContext({ req }),
})

console.log(`\n🚀 VoxPulse API`)
console.log(`   HTTP  → http://localhost:${PORT}`)
console.log(`   WS    → ws://localhost:${WS_PORT}\n`)
