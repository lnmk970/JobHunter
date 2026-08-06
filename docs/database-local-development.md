# Database and Supabase local development

## Required configuration

Copy `.env.example` to `.env.local` and supply real values. Never commit `.env.local` or a service-role key.

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL or local API URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: browser-safe anonymous key.
- `DATABASE_URL`: direct PostgreSQL URL used by Drizzle migration tooling.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only key for trusted account-bootstrap writes; never expose it to the browser.

## Tooling

The project uses Drizzle for typed PostgreSQL access and migration generation. SQL access policies remain in `packages/database/migrations/` because they depend on Supabase `auth.uid()`.

```powershell
pnpm exec drizzle-kit generate
pnpm exec drizzle-kit migrate
```

Generated Drizzle artifacts belong in `packages/database/drizzle/`; do not put user data or secrets in the repository.

## Verification required before closing JP-033

1. Apply the auth-foundation migration to a disposable local database.
2. Seed two non-sensitive test users and separate organizations.
3. Assert each authenticated user can read only their own profile, memberships, consent records, audit summaries, and organizations.
4. Record the exact commands and result in `docs/product-tracker.md`.
