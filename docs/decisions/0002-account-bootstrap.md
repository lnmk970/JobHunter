# ADR 0002: Account bootstrap feature slice

## Status

Accepted

## Context

The next incremental feature after the Milestone 1 foundation is registration and workspace bootstrapping. The product must never trust client-submitted user or organization IDs, and every user should start in a private workspace before candidate data, CV uploads, or job data are introduced.

## Decision

Add provider-independent account bootstrap logic in `@jobpilot/auth`. The bootstrap function validates registration input, creates an application user, creates an individual organization, assigns the user as owner, and records mandatory privacy-policy and AI-processing consent. Supabase Auth remains the target identity provider, but this feature keeps domain rules testable without coupling the domain package to a provider SDK.

## Scope

This feature includes:

- Registration input validation.
- User, individual organization, owner membership, and consent record construction.
- Tests for successful account bootstrap and required consent enforcement.
- A registration UI that reflects the data and consent required for the first product account.

This feature does not yet include:

- Supabase project configuration.
- Password or magic-link authentication calls.
- Database persistence.
- Email delivery.

## Security and privacy implications

User and organization identifiers are generated server-side by the account bootstrap layer. Required consent is explicit and represented as auditable records. Later persistence must write these records transactionally after the authenticated identity is established.

## Acceptance criteria

- Registration input requires valid email, full name, privacy-policy consent, and AI-processing consent.
- Account bootstrap creates exactly one individual organization for the user.
- Account bootstrap creates an owner membership scoped to the generated organization.
- Account bootstrap creates privacy-policy and AI-processing consent records.
- Authorization helpers continue to deny unrelated organization access.
