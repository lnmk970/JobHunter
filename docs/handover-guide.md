# Engineering handover guide

Read [product-tracker.md](./product-tracker.md) and the interactive [product-tracker.html](./product-tracker.html) before making changes.

## Architecture boundaries

- `apps/web`: Next.js user interface.
- `apps/worker`: future asynchronous processing.
- `packages/shared-types`: shared Zod schemas and types.
- `packages/auth`: provider-independent session and authorization rules.
- `packages/database`: database metadata and migrations.
- `packages/ui`, `packages/validation`, `packages/observability`: reusable shared functionality.
- `docs/`: canonical documentation, decisions, setup, and product tracker.
- `_build/`: generated application artifacts only. Do not put authored source, documentation, secrets, or user data there.

## Required workflow

1. Read the active ticket, update it to `In progress`, and add a change-log entry.
2. Record any package installation, environment variable, migration, or manual setup in `docs/`.
3. Write ADRs for meaningful architecture, security, data ownership, or provider decisions.
4. Implement domain logic once in the appropriate package; keep UI and route layers thin.
5. Add tests and update relevant documentation.
6. Record exact verification results, close the ticket only when successful, and update the next action/blocker.

## Local prerequisites

- Node.js 20 LTS
- pnpm 10.28.1 through Corepack
- npm registry access
- Supabase or local PostgreSQL only for authentication/database integration

## Verification baseline

```powershell
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

`pnpm dev` runs the local web app. Any database/auth ticket must add migration and integration verification to the tracker.
