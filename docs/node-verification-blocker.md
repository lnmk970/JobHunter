# Node verification blocker

## Status

`JP-OPS-001` is blocked on the local development machine. Repository formatting has been repaired and `pnpm format:check` passes, but the Node executable does not complete even for a one-line command.

## Evidence

```powershell
node -e "console.log('node-ok')"
```

The command times out without output. As a result, pnpm, ESLint, Turbo, TypeScript, Vitest, and Next.js checks cannot be trusted or completed.

## Required remediation

1. Close all terminals running Node, pnpm, Turbo, or Next.js.
2. Open a new PowerShell terminal and run `node -v` and the one-line command above.
3. If either hangs, restart Windows or reinstall/activate Node 20 through the local NVM/Corepack setup.
4. Run `pnpm install --frozen-lockfile`, then the five baseline verification commands.
5. Record successful results in `docs/product-tracker.md` and close `JP-OPS-001` only then.
