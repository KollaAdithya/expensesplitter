---
name: Mobile auth endpoints removed
description: This is a web-only app; mobile-auth endpoints and their Zod schemas were intentionally removed.
---

## Rule
`artifacts/api-server/src/routes/auth.ts` does NOT include `/mobile-auth/token-exchange` or `/mobile-auth/logout`.

**Why:** The OpenAPI spec is web-only. The Orval-generated api-zod package does not export `ExchangeMobileAuthorizationCodeBody`, `ExchangeMobileAuthorizationCodeResponse`, or `LogoutMobileSessionResponse` — importing them causes esbuild build failure.

**How to apply:** If auth.ts is ever replaced from a template that includes mobile endpoints, strip those routes and their imports before building.
