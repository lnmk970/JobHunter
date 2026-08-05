# ADR 0001: Milestone 1 foundation

## Status

Accepted

## Context

The existing repository only contained a README. Milestone 1 must establish the technical and product foundation without starting CV parsing, job ingestion, matching, or document generation.

## Decision

Use a pnpm and Turborepo TypeScript monorepo with a Next.js App Router web app and reusable packages for database metadata, shared types, authentication, UI, validation, and observability. Use a modular monolith so domain logic stays outside route handlers and UI pages.

## Milestone 1 architecture assessment

The product starts from an empty codebase, so the highest-value first step is a strict, testable foundation: workspace tooling, typed domain contracts, a thin web shell, and CI. Supabase Auth and PostgreSQL are the target production services, but local Milestone 1 code exposes provider-independent interfaces first.

## Assumptions

- Supabase will provide authentication, hosted PostgreSQL, and storage in later milestones.
- Each user gets an individual organization on registration; career-coach organizations can be added without changing the membership model.
- AI, CV parsing, job parsing, and matching are intentionally deferred until later milestones.

## Proposed repository structure

- `apps/web`: Next.js web application.
- `apps/worker`: reserved for background jobs.
- `packages/database`: database entities and future migrations.
- `packages/auth`: authorization/session contracts.
- `packages/shared-types`: shared Zod schemas and TypeScript types.
- `packages/ui`: reusable UI primitives.
- `docs`: product, architecture, security, privacy, and operations documentation.

## Database entities required for Milestone 1

- `users`: synchronized application profile for an authenticated Supabase user.
- `organizations`: personal workspace now, coach/team workspace later.
- `organization_members`: authorization role assignments.
- `audit_logs`: auditable security and privacy events.

## Authentication and authorization design

Authentication is delegated to Supabase Auth. Application code must derive the user ID from the authenticated session, never from client-submitted IDs. Authorization checks happen against `organization_members`; admin access is explicit and separated from ordinary organization membership.

## Implementation plan

1. Create pnpm/Turborepo workspace.
2. Add strict shared TypeScript configuration.
3. Add Next.js web shell with dashboard, sign-in, and registration routes.
4. Add shared user, organization, and membership schemas.
5. Add authorization helpers and tests.
6. Add CI verification workflow.
7. Document the foundation and acceptance criteria.

## Risks

- Supabase project configuration is not yet present.
- No real database migrations run in Milestone 1.
- UI is functional but intentionally minimal until product flows are implemented.

## Acceptance criteria

- Repository installs with pnpm.
- Web app builds successfully.
- Linting, type checking, and tests pass.
- Dashboard displays Milestone 1 readiness and database entities.
- Documentation explains architecture, assumptions, risks, and acceptance criteria.
