# Testing Instructions

Use this file to verify JobPilot Germany locally or in CI. Run commands from the repository root unless a step says otherwise.

## 1. Prerequisites

Install these tools:

1. Node.js 20.x.
2. pnpm 10.28.1 or compatible 10.x release.
3. Git.
4. GitHub CLI if you need to create pull requests from the terminal.

Confirm versions:

```bash
node -v
pnpm -v
git --version
gh --version
```

## 2. Install dependencies

```bash
pnpm install
```

Expected result:

- `node_modules` is created.
- `pnpm-lock.yaml` is created or updated.
- No registry, proxy, or authentication errors are reported.

If this fails with `ERR_PNPM_FETCH_403`, follow `docs/environment-troubleshooting.md` before running any other checks.

## 3. Format check

```bash
pnpm format --check
```

Expected result:

- Prettier reports that all matched files use the expected style.
- If files are rewritten, review the diff and commit the formatting changes.

## 4. Lint

```bash
pnpm lint
```

Expected result:

- Turborepo runs lint tasks across all workspaces.
- No ESLint errors remain.

## 5. Type check

```bash
pnpm typecheck
```

Expected result:

- TypeScript validates all configured packages and the web app.
- Workspace path aliases resolve correctly.

## 6. Unit tests

```bash
pnpm test
```

Expected result:

- Vitest runs package and app unit tests.
- `packages/auth` tests verify organization access, account bootstrap, required consent, and route-access behavior.
- `apps/web` tests verify dashboard data wiring.

## 7. Production build

```bash
pnpm build
```

Expected result:

- Turborepo builds all required workspaces.
- Next.js builds `apps/web` successfully.

## 8. Manual web verification

Start the web app:

```bash
pnpm dev
```

Open the local web URL printed by Next.js, usually:

```text
http://localhost:3000
```

Verify these pages manually:

1. `/` shows the JobPilot Germany landing page.
2. `/dashboard` shows the Milestone 1 dashboard cards and database entities.
3. `/register` shows full name, email, workspace, privacy consent, AI-processing consent, and continue button.
4. `/sign-in` shows email sign-in and magic-link copy.

## 9. Pull request creation

First confirm GitHub CLI authentication:

```bash
gh auth status
```

If unauthenticated, run one of these:

```bash
gh auth login
```

or in a non-interactive environment:

```bash
export GH_TOKEN="your-github-token-here"
gh auth status
```

Then create the PR:

```bash
gh pr create --title "Feature slice" --body "Describe the feature and verification results."
```

## 10. Full verification sequence

Run this before requesting review:

```bash
pnpm install
pnpm format --check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
git status --short
```

All checks should pass before merging. If a command is blocked by the environment rather than code, document the exact command, output, and remediation link in the PR description.
