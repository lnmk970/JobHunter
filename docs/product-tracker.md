# Product delivery tracker

This file is the canonical source of truth for project delivery. Update it before starting and after completing every feature, bug fix, dependency change, migration, or operational change.

## Current position

**Active milestone:** Phase 3 — database, migrations, and row-level security.  
**Active ticket:** `JP-030` — reproducible development workflow and durable persistence foundation.  
**Last verified behaviour:** The Next.js development server starts at `http://localhost:3000`; landing page, dashboard, registration, and sign-in pages render.  
**Known blockers:** Supabase is not configured; database tooling/ORM is not selected; CI scripts need correction before a green pipeline can be claimed.

## Required ticket workflow

1. Set the ticket to `In progress` before changing code.
2. Record scope, rationale, prerequisites, and planned verification.
3. For bugs, record observed behaviour, root cause, fix approach, and regression test.
4. Add packages, secrets, environment variables, migrations, and manual setup to the ticket and the relevant document under `docs/`.
5. Mark `Done` only after the specified tests pass and record the result.

## Milestone tickets

| Ticket | Milestone                                     | Status      | Key features / subtasks                                                                                      |
| ------ | --------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------ |
| JP-000 | Phase 0 — discovery and validation            | Planned     | Interviews; consented examples; prototype; concierge test; pricing validation.                               |
| JP-010 | Phase 1 — product and architecture foundation | Done        | Monorepo; web shell; shared contracts; baseline UI; tests; documentation.                                    |
| JP-020 | Phase 2 — authentication and workspaces       | In progress | Supabase setup; persistent account bootstrap; sessions; protected routes; audit events; authorization tests. |
| JP-030 | Phase 3 — database and RLS                    | In progress | ORM/migration runner; local database; RLS tests; seed data; backup/restore guide.                            |
| JP-040 | Phase 4 — candidate profile and CV upload     | Planned     | Profile UI; secure PDF/DOCX upload; private storage; scanning hook; asynchronous extraction.                 |
| JP-050 | Phase 5 — CV parsing and evidence             | Planned     | Parsing schemas; evidence links; confidence; review and confirmation UI; fixtures.                           |
| JP-060 | Phase 6 — AI gateway                          | Planned     | Provider interfaces; prompt versioning; output validation; retries; cost/privacy logging; rate limits.       |
| JP-070 | Phase 7 — job ingestion                       | Planned     | Manual jobs; safe URL ingestion; requirements extraction; deduplication; evaluations.                        |
| JP-080 | Phase 8 — matching engine                     | Planned     | Deterministic scoring; hard blockers; evidence links; explanations; rule tests.                              |
| JP-090 | Phase 9 — application tracker                 | Planned     | Pipeline; list/Kanban; contacts; activity log; reminders; metrics.                                           |
| JP-100 | Phase 10 — tailored CVs                       | Planned     | Evidence-grounded drafts; comparison; approval; versions; PDF export; factuality tests.                      |
| JP-110 | Phase 11 — cover letters                      | Planned     | German/English generation; DIN 5008 layout; editor; versions; PDF export.                                    |
| JP-120 | Phase 12 — GDPR and deletion                  | Planned     | Consent; export; deletion/anonymization; retention; privacy UI.                                              |
| JP-130 | Phase 13 — administration and operations      | Planned     | Admin controls; billing limits; monitoring; logs; alerts; backups.                                           |
| JP-140 | Phase 14 — evaluation and quality             | Planned     | Evaluation data; accuracy/factuality metrics; prompt comparisons; regression gates.                          |
| JP-150 | Phase 15 — discovery integrations             | Planned     | ATS connectors; scheduled ingestion; recommendations; notifications; extension.                              |
| JP-160 | Phase 16 — launch readiness                   | Planned     | End-to-end, accessibility, security, load, backup, support, and beta validation.                             |

## Active ticket: JP-030

- **Status:** In progress
- **Goal:** Make persistence reproducible locally and in CI, then connect it to real authentication.
- **Open subtasks:** `JP-OPS-001` fix verification scripts; `JP-031` select/configure ORM; `JP-032` add Supabase/local PostgreSQL setup and environment template; `JP-033` test migrations, seeds, and RLS; `JP-021` persist account bootstrap and enforce sessions.
- **Prerequisites:** Node 20 LTS, pnpm 10.28.1, reachable npm registry. Supabase credentials are needed only when auth/database integration begins.
- **Close criteria:** formatting, lint, typecheck, test, build, migration tests, and cross-user RLS tests pass.

## Change-log template

```md
### YYYY-MM-DD — TICKET-ID — short title

- Status: Planned | In progress | Blocked | Done
- Scope: files/components affected
- Why: feature objective, or observed bug behaviour
- Root cause: required for bugs; otherwise Not applicable
- Plan/fix: implementation approach and shared code to reuse
- Prerequisites: packages, environment variables, migrations, or manual setup
- Verification: exact commands/tests and result
- Handover: next action, known risk, or blocker
```

## Visual tracker

`docs/product-tracker.html` is the interactive view of milestone and sub-ticket status and priority. Keep its ticket IDs, status, and priority synchronized with this document whenever a ticket changes.

### 2026-08-06 — JP-OPS-001 — verification baseline

- Status: In progress
- Scope: package scripts, ESLint configuration, Prettier ignore rules, CI, and setup documentation.
- Why: the old format command accepted incompatible arguments and package linting lacked TypeScript support.
- Root cause: a write-only formatter script was reused as a CI check; ESLint had no TypeScript parser/plugin.
- Plan/fix: add a dedicated format check script, limit generated-file scanning, and configure the shared TypeScript ESLint rules.
- Prerequisites: @typescript-eslint/parser and @typescript-eslint/eslint-plugin are root development dependencies.
- Verification: pending full format, lint, typecheck, test, and build run.
- Handover: resolve any check failures before closing JP-OPS-001.

### 2026-08-06 — JP-OPS-001 — verification baseline repair

- Status: Blocked
- Scope: repository-wide formatting, merge-conflict artifact repair, package-manager verification.
- Why: repository checks were blocked by nested unresolved merge-conflict artifacts and then by a non-responsive local Node runtime.
- Root cause: repeated conflict markers had corrupted configuration/source files; after repair, `node -e "console.log('node-ok')"` itself timed out, blocking every Node-based verification command.
- Plan/fix: restore a responsive local Node 20 runtime, then rerun format, lint, typecheck, test, and build before closing this ticket.
- Prerequisites: Node 20 must execute a one-line script successfully; pnpm 10.28.1 remains required.
- Verification: `pnpm format:check` passed after formatting. Lint/typecheck/test/build are blocked by the Node runtime timeout.
- Handover: do not close JP-OPS-001 until all five checks pass.

### Ticket mapping — current branch

- `JP-031` — Drizzle database foundation: completed by commits `047d065` and `55f777e` (runtime/tooling dependencies, schema/client scaffolding, and migration configuration).
- `JP-032` — environment and local database setup: partially completed by `55f777e` (`.env.example` and `docs/database-local-development.md`). It remains open until a real local Supabase/PostgreSQL instance is configured and documented with verification results.
- `JP-033`, `JP-034`, `JP-021`, `JP-022`, `JP-023`, `JP-024`, and `JP-025`: not started; remain planned.
