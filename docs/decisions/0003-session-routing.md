# ADR 0003: Session routing rules

## Status

Accepted

## Context

Authenticated product pages must be protected before candidate profiles, CVs, jobs, matches, or application data are introduced. Return paths must be normalized so sign-in flows do not become open redirects.

## Decision

Add provider-independent route access rules in `@jobpilot/auth`. Public routes are `/`, `/sign-in`, and `/register`. Unauthenticated users requesting protected routes are redirected to `/sign-in` with a URL-encoded safe `returnTo` path. Authenticated users requesting sign-in or registration are redirected to `/dashboard`.

## Security implications

Return paths must be same-origin relative paths. Absolute URLs, protocol-relative URLs, and auth pages are normalized to `/dashboard`.

## Acceptance criteria

- Public routes are available without a session.
- Protected routes redirect unauthenticated users to sign in.
- Authenticated users are redirected away from sign-in and registration pages.
- Unsafe return paths are normalized to `/dashboard`.
