---
name: Orval codegen quirks
description: Known sharp edges with Orval codegen in this repo — duplicate export strip and zod/v4 esbuild issue.
---

## Rule
The codegen post-process script (in `lib/api-spec/package.json`) strips the auto-injected `export * from './generated/types'` line from `lib/api-zod/src/index.ts` after every run. Without this, TS2308 duplicate export errors occur.

**Why:** Orval's zod output mode injects this line automatically, but the repo's api-zod barrel already re-exports everything, causing a conflict.

**How to apply:** Never remove this post-process step from the codegen npm script. Run `pnpm --filter @workspace/api-spec run codegen` (not just `orval`) to get both generation and cleanup.

## Rule
Do NOT use `import { z } from "zod/v4"` in `artifacts/api-server`. The esbuild bundler can't resolve the `/v4` subpath.

**Why:** esbuild resolves `zod/v4` differently from Node's module resolution at runtime.

**How to apply:** Always use `import { z } from "zod"` in api-server route files.
