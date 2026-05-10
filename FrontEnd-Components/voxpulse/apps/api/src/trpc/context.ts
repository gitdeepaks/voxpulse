import type { IncomingMessage } from "node:http"
import { auth } from "../auth.config"
import { prisma } from "@voxpulse/db"

export function toHeaders(req: Request | IncomingMessage): Headers {
  if (req instanceof Request) {
    return req.headers
  }
  const headers = new Headers()
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) {
      continue
    }
    const v = Array.isArray(value) ? value.join(", ") : value
    headers.set(key, v)
  }
  return headers
}

export async function createContext({ req }: { req: Request | IncomingMessage }) {
  const headers = toHeaders(req)
  const session = await auth.api.getSession({ headers }).catch(() => null)
  return { user: session?.user ?? null, db: prisma }
}

export type Context = Awaited<ReturnType<typeof createContext>>
