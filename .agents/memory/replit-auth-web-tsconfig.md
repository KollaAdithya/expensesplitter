---
name: replit-auth-web tsconfig
description: Required tsconfig settings for lib/replit-auth-web to pass tsc --build as a composite lib.
---

## Rule
`lib/replit-auth-web/tsconfig.json` must have:
- `composite: true`, `declarationMap: true`, `emitDeclarationOnly: true` (composite lib requirements)
- `types: ["vite/client"]` (for `import.meta.env` in use-auth.ts)
- `references: [{ path: "../../lib/api-client-react" }]` (for AuthUser type)
- devDeps: `vite` and `@types/react` must be installed in the package

**Why:** Without these, `tsc --build` fails with "cannot find module react", "property env does not exist on ImportMeta", and missing AuthUser type errors — blocking codegen which runs typecheck:libs at the end.

**How to apply:** If replit-auth-web tsconfig is ever regenerated, restore these settings before running codegen.
