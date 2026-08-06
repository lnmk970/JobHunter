# ADR 0004: Auth foundation schema and RLS policies

## Status

Accepted

## Context

Account bootstrap and session routing need durable database structures before candidate profiles, CV uploads, or job data are introduced. The product must be prepared for Supabase Auth and PostgreSQL row-level security.

## Decision

Add the first SQL migration at `packages/database/migrations/0001_auth_foundation.sql`. The migration creates `users`, `organizations`, `organization_members`, `consent_records`, and `audit_logs`; adds indexes for user-scoped and organization-scoped queries; enables row-level security; and defines initial read policies for authenticated users.

## Scope

This schema supports:

- Application user profiles synchronized from Supabase Auth identities.
- Individual organizations for each user.
- Organization memberships for authorization.
- Privacy-policy and AI-processing consent records.
- User and organization audit log summaries.

This schema does not yet include candidate profiles, documents, jobs, matches, applications, AI runs, background jobs, or billing records.

## Security and privacy implications

Row-level security is enabled for every table in this migration. Account bootstrap writes are expected to use a trusted server-side service role because the application user row may not exist before the first transaction completes.

## Acceptance criteria

- The migration is deterministic and can run against PostgreSQL with Supabase Auth helpers available.
- Every table in the migration has row-level security enabled.
- User and organization reads are scoped through `auth.uid()` and membership records.
- Consent records are represented separately from audit logs so consent can be queried and exported clearly.
