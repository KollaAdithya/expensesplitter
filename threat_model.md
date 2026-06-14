# Threat Model

## Project Overview

Smart Expense Splitter is a Splitwise-style web application with a React frontend (`artifacts/expense-splitter`) and an Express API (`artifacts/api-server`) backed by PostgreSQL via Drizzle. Users authenticate through Replit OIDC and receive a server-side session stored in the database, but the business data model for groups, participants, expenses, payments, comments, and activity is separate from the auth tables.

Production assumptions for this scan:
- `NODE_ENV` is `production` in deployed environments.
- Replit provides TLS for deployed traffic.
- `artifacts/mockup-sandbox` is dev-only and out of scope unless production reachability is later demonstrated.
- This repl is not currently deployed, so exposure is assessed based on production code paths rather than a live URL.

## Assets

- **User accounts and sessions** — OIDC identities, session IDs, access tokens, refresh tokens, and session cookies. Compromise allows user impersonation.
- **Expense data** — groups, participants, expenses, payments, comments, balances, and activity history. This is the core business data and may reveal private financial relationships and notes.
- **Application secrets and infrastructure access** — database credentials and OIDC client configuration from environment variables.
- **Audit-style history** — server-written activity entries and comment metadata that users may rely on to understand who changed shared financial data.

## Trust Boundaries

- **Browser to API** — all client input crosses into the Express API and must be treated as untrusted.
- **API to PostgreSQL** — the API has full read/write access to application tables; query scoping and authorization must be enforced before database access.
- **Unauthenticated to authenticated surface** — login and health routes may be public, while expense-management routes should only expose data and mutations to authorized users.
- **Auth identity to group membership** — authenticated users are distinct from group participants in the current schema, so server-side mapping between identity and business data is a critical security boundary.
- **Production to dev-only artifacts** — `artifacts/mockup-sandbox`, codegen assets, and local scripts should normally be ignored during production scans.

## Scan Anchors

- **Production entry points:** `artifacts/api-server/src/index.ts`, `artifacts/api-server/src/app.ts`, `artifacts/expense-splitter/src/main.tsx`, `artifacts/expense-splitter/src/App.tsx`
- **Highest-risk server areas:** `artifacts/api-server/src/routes/*.ts`, `artifacts/api-server/src/middlewares/authMiddleware.ts`, `artifacts/api-server/src/lib/auth.ts`
- **Public vs authenticated surface:** frontend gates main pages behind auth in `artifacts/expense-splitter/src/App.tsx`; server mounts all `/api` routes in `artifacts/api-server/src/routes/index.ts`
- **Dev-only areas usually out of scope:** `artifacts/mockup-sandbox/`, `lib/api-spec/`, `scripts/`, `attached_assets/`, `lib/db/drizzle.config.ts`

## Threat Categories

### Spoofing

Authentication is handled through Replit OIDC with a server-stored session ID cookie. The application must ensure only a valid authenticated user can reach sensitive routes, and it must not rely on client-side route guards as proof of identity. Any workflow that records user-attributed actions must bind those actions to the authenticated principal rather than user-supplied display fields.

### Tampering

The API accepts mutations for groups, participants, expenses, payments, comments, and deletions. Because the browser is untrusted, all authorization and object scoping guarantees must be enforced server-side before writes occur. Expense exports must also neutralize spreadsheet-active content so untrusted notes and descriptions cannot become executable formulas when opened offline.

### Information Disclosure

Expense groups, comments, balances, payments, and dashboard totals are financially sensitive. Every read endpoint that returns this data must be scoped to the authenticated user and, where relevant, to authorized group membership. Responses and logs must avoid leaking session material, database internals, or cross-tenant aggregate data.

### Denial of Service

Public or weakly protected endpoints that return large datasets or trigger repeated database work can be abused for scraping or resource exhaustion. The application should ensure sensitive endpoints are not anonymously callable and that expensive list or export routes are bounded to reasonable scopes.

### Elevation of Privilege

This project’s main privilege boundary is between an arbitrary internet client, an authenticated user, and a user who is authorized for a particular group. The server must enforce that boundary for every route. Missing authorization, IDOR patterns, or trust in path parameters alone would allow attackers to read or modify other users’ financial data.