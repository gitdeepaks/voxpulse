# VoxPulse — Agent Guidelines

## Stack
- Runtime: Bun (native Bun.serve — no Express, no Hono)
- API: tRPC v11 (queries + mutations + subscriptions via wsLink)
- Auth: Better-Auth (mounted directly on Bun fetch handler)
- DB: Prisma 7 + Neon PostgreSQL (@prisma/adapter-pg)
- Frontend: React 19 + TanStack Router v1 (file-based) + TanStack Query v5
- Validation: Zod (shared via @voxpulse/validators)
- Real-time: WebSocket via ws package on PORT+1

## Prisma 7 Conventions
- Generator: provider = "prisma-client", output = "../src/generated/prisma"
- URL lives in packages/db/prisma.config.ts (NOT in schema.prisma)
- Client import: from "./generated/prisma/client.js"
- Adapter: PrismaPg from "@prisma/adapter-pg"
- Run `prisma generate` after EVERY schema change (v7 does not auto-generate)
- DB import in api: `import { prisma } from '@voxpulse/db'`
- Type import: `import type { Prisma } from '@voxpulse/db'`

## Architecture Rules
- Zero `any` types — strict TypeScript everywhere
- Prisma calls: ONLY inside apps/api/src/services/ — never in routers
- Routers call services, services call prisma
- Shared Zod schemas: @voxpulse/validators (used in tRPC .input() AND RHF resolver)
- Shared types: @voxpulse/types (PollEvent, PollStatus — zero runtime cost)
- AppRouter type: imported as `import type` in web — zero bundle cost

## Port Convention
- HTTP: process.env.PORT (default 3001)
- WebSocket: PORT + 1 (default 3002)

## Skills Reference
- Bun:          https://bun.sh/docs
- tRPC:         https://trpc.io/docs
- Better-Auth:  https://www.better-auth.com/docs
- Prisma:       https://www.prisma.io/docs
- TanStack Router: https://tanstack.com/router/latest/docs
- TanStack Query:  https://tanstack.com/query/latest/docs
- Zod:          https://zod.dev
- Zustand:      https://zustand.docs.pmnd.rs
- shadcn/ui:    https://ui.shadcn.com/docs
- Recharts:     https://recharts.org/en-US/api

## Upgrade References
- Prisma 7: https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7

---
