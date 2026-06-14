---
name: Express route ordering — static before param
description: Static path segments must be registered before dynamic param routes in Express 5.
---

## Rule
In `artifacts/api-server/src/routes/expenses.ts`, the CSV export route `/groups/:groupId/expenses/export` must be declared BEFORE `/groups/:groupId/expenses/:expenseId`.

**Why:** Express matches routes in declaration order. If `:expenseId` is registered first, the literal string "export" is matched as an expense ID, sending a DB lookup that returns 404 instead of the CSV file.

**How to apply:** Whenever adding any static sub-route under a dynamic-param prefix, place it above the param route in the same router file.
