# Environment Troubleshooting

This guide explains how to fix the local environment blockers that can prevent installing dependencies, running checks, building the app, and creating a pull request.

## 1. Fix `pnpm install` returning npm registry `403 Forbidden`

### Symptom

```bash
pnpm install
```

fails with an error similar to:

```text
ERR_PNPM_FETCH_403 GET https://registry.npmjs.org/typescript: Forbidden - 403
No authorization header was set for the request.
```

### What it means

The project is configured correctly enough to start installation, but the current machine or CI runner cannot fetch packages from the npm registry. Common causes are:

1. A corporate proxy blocks registry access.
2. npm or pnpm is using the wrong registry.
3. an `.npmrc` file points scoped packages to a private registry without credentials.
4. Environment proxy variables are set but the proxy does not allow the request.
5. CI is missing `NPM_TOKEN` or another registry token required by the organization.

### Diagnosis steps

Run these commands from the repository root:

```bash
pnpm config get registry
npm config get registry
pnpm config list
npm config list
cat .npmrc 2>/dev/null || true
cat ~/.npmrc 2>/dev/null || true
env | sort | sed -n '/npm\|NPM\|proxy\|PROXY\|registry/p'
npm view typescript version --registry=https://registry.npmjs.org/
```

### Fix options

#### Option A: Use the public npm registry

Use this when the project should install public packages directly from npm:

```bash
pnpm config set registry https://registry.npmjs.org/
npm config set registry https://registry.npmjs.org/
pnpm install
```

If a local `.npmrc` has an incorrect registry entry, update it to:

```ini
registry=https://registry.npmjs.org/
```

#### Option B: Configure the required private registry token

Use this when your organization requires private registry access:

```bash
export NPM_TOKEN="your-token-here"
printf '//registry.npmjs.org/:_authToken=${NPM_TOKEN}\n' >> ~/.npmrc
pnpm install
```

For GitHub Actions, add `NPM_TOKEN` as a repository or organization secret and configure the workflow to write an authenticated `.npmrc` before `pnpm install`.

#### Option C: Fix proxy configuration

Use this when network traffic must go through a proxy:

```bash
pnpm config set proxy http://proxy-host:proxy-port
pnpm config set https-proxy http://proxy-host:proxy-port
npm config set proxy http://proxy-host:proxy-port
npm config set https-proxy http://proxy-host:proxy-port
pnpm install
```

If the proxy injects a custom TLS certificate, ensure Node trusts it:

```bash
export NODE_EXTRA_CA_CERTS=/path/to/company-ca.crt
pnpm install
```

#### Option D: Clear stale package-manager configuration

Use this when registry/proxy settings are stale or inconsistent:

```bash
pnpm config delete registry
pnpm config delete proxy
pnpm config delete https-proxy
npm config delete registry
npm config delete proxy
npm config delete https-proxy
pnpm store prune
pnpm install
```

Only delete proxy settings if your environment does not require them.

### Expected result

After fixing registry access, this command should complete and create `node_modules` plus `pnpm-lock.yaml`:

```bash
pnpm install
```

Commit `pnpm-lock.yaml` after the first successful install.

## 2. Fix `turbo: not found` for lint, typecheck, test, and build

### Symptom

Commands such as these fail:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

with:

```text
sh: 1: turbo: not found
Local package.json exists, but node_modules missing, did you mean to install?
```

### What it means

`turbo` is listed as a development dependency, but dependencies were not installed because `pnpm install` failed. This is a follow-on error, not a separate code issue.

### Fix

First fix package-registry access, then run:

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

### Expected result

Once dependencies are installed, pnpm will resolve `turbo` from `node_modules/.bin/turbo`, and the workspace scripts should run.

## 3. Fix `gh pr create` authentication failure

### Symptom

```bash
gh pr create --title "Add final product implementation plan" --body "..."
```

fails with:

```text
To get started with GitHub CLI, please run: gh auth login
Alternatively, populate the GH_TOKEN environment variable with a GitHub API authentication token.
```

### What it means

The GitHub CLI is installed, but it is not authenticated. Creating a pull request requires a GitHub token or an interactive login.

### Fix option A: Interactive local login

Use this on a developer machine:

```bash
gh auth login
```

Then retry:

```bash
gh pr create --title "Add final product implementation plan" --body "..."
```

### Fix option B: Non-interactive token login

Use this in CI or other non-interactive environments:

```bash
export GH_TOKEN="your-github-token-here"
gh auth status
gh pr create --title "Add final product implementation plan" --body "..."
```

The token needs permission to read the repository, push branches if needed, and create pull requests.

### Fix option C: Push branch first if there is no upstream branch

If `gh pr create` asks where to push the branch, run:

```bash
git push --set-upstream origin HEAD
gh pr create --title "Add final product implementation plan" --body "..."
```

## 4. Recommended verification sequence after fixes

After registry and GitHub authentication are fixed, run the following sequence from the repository root:

```bash
pnpm install
pnpm format --check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
git status --short
```

If all checks pass, create the pull request:

```bash
gh pr create --title "Milestone 1 foundation" --body "See README and docs for implementation details."
```

## 5. CI-specific checklist

If these failures happen in GitHub Actions:

1. Confirm the workflow uses the intended Node and pnpm versions.
2. Confirm registry access from GitHub-hosted or self-hosted runners.
3. Add `NPM_TOKEN` if a private registry is required.
4. Add `GH_TOKEN` only to jobs that need to create or update pull requests.
5. Do not print tokens in logs.
6. Keep `pnpm-lock.yaml` committed after dependency installation succeeds.
7. Re-run the failed workflow after fixing secrets or registry settings.
