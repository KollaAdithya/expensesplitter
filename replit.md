# Smart Expense Splitter

A full-featured Splitwise-clone web app for splitting expenses fairly among groups of people.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Frontend: React + Vite + Wouter + TanStack Query + shadcn/ui + Tailwind

## Where things live

- `lib/db/src/schema/` — DB schema (groups, participants, expenses, payments, activity, comments, auth/sessions)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contracts)
- `lib/api-client-react/src/generated/` — generated React Query hooks (don't edit)
- `lib/api-zod/src/generated/` — generated Zod schemas (don't edit)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/expense-splitter/src/pages/` — React page components

## Architecture decisions

- Contract-first API: OpenAPI spec → Orval codegen → typed hooks + Zod schemas used by both client and server
- Orval codegen post-processes `api-zod/index.ts` to strip auto-injected duplicate `types` export (prevents TS2308)
- Balances factor in both expense splits AND recorded payments for accurate net balance
- Activity log is written server-side on every mutating action (expense CRUD, payments, member changes)
- CSV export uses a direct `/api/groups/:groupId/expenses/export` endpoint with `text/csv` response

## Product

- **F1 Edit Expenses**: Edit any expense in place with a pre-filled dialog (PUT endpoint)
- **F2 Split Types**: Equal (default), Exact amounts, or Percentage splits per expense
- **F3 Settle Up**: Record direct payments between members; factored into net balances
- **F4 Activity Feed**: Per-group chronological log of all actions with emoji icons
- **F5 Comments**: Expandable comment threads on each expense card
- **F6 Filters & Search**: Filter by category, paidBy, or keyword search in real-time
- **F7 CSV Export**: Download all group expenses as a CSV file from the Summary tab
- **F8 Dashboard**: Home page shows total spent, group count, and expense count across all groups

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `zod/v4` cannot be used in api-server routes (esbuild can't resolve it) — use `import { z } from "zod"` instead
- `lib/replit-auth-web` tsconfig needs `composite`, `declarationMap`, `emitDeclarationOnly`, `types: ["vite/client"]`
- Orval codegen post-process script strips the extra `export * from './generated/types'` line from api-zod
- Mobile auth endpoints (`/mobile-auth/token-exchange`, `/mobile-auth/logout`) are excluded — this is a web-only app
- CSV export route MUST be defined before `/:expenseId` routes to avoid route shadowing in Express

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
