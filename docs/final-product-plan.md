# JobPilot Germany Final Product Plan

This document describes the step-by-step path from the current Milestone 1 foundation to a production-ready JobPilot Germany product. It is intentionally sequential: each phase should be completed, reviewed, tested, and documented before the next phase begins.

## Product finish line

JobPilot Germany is complete when international professionals applying for jobs in Germany can safely use the platform to:

1. Create an account and private workspace.
2. Upload CVs and extract structured candidate data.
3. Review, correct, and confirm every extracted candidate fact.
4. Store candidate evidence for every skill, responsibility, education item, certification, and language claim.
5. Paste a job description or safe job URL.
6. Extract structured vacancy requirements.
7. Receive a deterministic, explainable match score with hard blockers and evidence.
8. Generate truthful tailored CVs and German or English cover letters.
9. Review, edit, approve, export, and version application documents.
10. Track applications through a German-market job-search pipeline.
11. Receive reminders for interviews and follow-ups.
12. Export or delete personal data according to GDPR requirements.
13. Understand AI usage, costs, privacy controls, and consent status.

## Phase 0: Discovery and validation

### Objective

Validate that the product solves a painful enough problem before investing deeply in automation.

### Steps

1. Interview at least 20 international professionals applying for German roles.
2. Focus interviews on SAP, enterprise software, software engineering, DevOps, and cloud candidates.
3. Collect anonymized examples of real CVs and job descriptions with explicit consent.
4. Identify the top recurring blockers: German language, visa/work authorization, salary mismatch, location, degree recognition, seniority, and missing certifications.
5. Create a landing page explaining the product promise and pricing hypotheses.
6. Build a clickable prototype for onboarding, job analysis, match explanation, tailored CV, cover letter, and application tracker.
7. Run a concierge experiment where humans manually analyze jobs and prepare application packs using the proposed workflow.
8. Build the first evaluation dataset from consented, anonymized CV/job pairs.
9. Test willingness to pay for Free, Pro, and Career Plus tiers.
10. Decide whether the initial niche should be SAP/enterprise software, software/cloud/DevOps, or both.

### Exit criteria

- At least 10 users submit real jobs.
- At least 5 users use generated or concierge-created documents.
- At least 3 users indicate willingness to pay.
- The team can describe the primary hard blockers and the first niche clearly.

## Phase 1: Product and architecture foundation

### Objective

Create a production-oriented foundation that can support secure candidate data, AI workflows, and future billing.

### Steps

1. Establish the TypeScript monorepo with `apps`, `packages`, `docs`, `prompts`, `evaluations`, `infrastructure`, and `tests`.
2. Create the Next.js web app with App Router, strict TypeScript, shared UI primitives, and responsive desktop-first layouts.
3. Add workspace scripts for formatting, linting, type checking, tests, and production build.
4. Add CI that runs installation, formatting checks, linting, type checking, tests, and production build.
5. Define architecture decisions in `docs/decisions` before implementing each milestone.
6. Create shared domain types and validation schemas for users, organizations, memberships, and audit events.
7. Design authentication around Supabase Auth, but keep application authorization provider-independent.
8. Create organization-scoped authorization helpers.
9. Define initial database entities for users, organizations, organization members, and audit logs.
10. Add a basic dashboard that confirms the foundation is wired together.
11. Add documentation for architecture, data model, security, privacy, AI safety, operations, testing, deployment, and roadmap.

### Exit criteria

- The repository installs reproducibly.
- CI passes formatting, linting, type checking, tests, and build.
- The web application builds and serves the dashboard.
- Documentation explains assumptions, risks, and acceptance criteria.

## Phase 2: Authentication, organizations, and account lifecycle

### Objective

Allow users to register, sign in, and operate inside a secure personal workspace.

### Steps

1. Configure Supabase Auth for email/password and magic-link sign-in.
2. Create environment variable documentation and local development setup.
3. Keep account bootstrap rules documented in [ADR 0002](./decisions/0002-account-bootstrap.md).
4. Implement registration and sign-in UI with accessible forms.
5. Create a user profile row after first authentication.
6. Create a default individual organization for every new user.
7. Add organization membership records with the user as owner.
8. Enforce server-side authorization from the authenticated session.
9. Keep protected route behavior documented in [ADR 0003](./decisions/0003-session-routing.md).
10. Add route protection for authenticated app pages.
11. Add admin role separation without exposing admin-only controls to normal users.
12. Write authorization unit and integration tests.
13. Add audit logs for registration, sign-in, organization creation, and membership changes.
14. Add privacy-policy acceptance and AI-processing consent records.

### Exit criteria

- Users can register, sign in, sign out, and access only their own organization.
- Client-submitted `user_id` or `organization_id` values are never trusted for authorization.
- Consent and audit events are recorded.

## Phase 3: Database, migrations, and row-level security

### Objective

Create a durable PostgreSQL schema with privacy-first access controls.

### Steps

1. Choose and configure the ORM: Prisma or Drizzle.
2. Model users, organizations, organization members, consent records, audit logs, and admin roles.
3. Add candidate profile, document, job, matching, application, AI run, and background job tables as migrations, even if later UI is phased.
4. Enable UUID primary keys and timestamp columns consistently.
5. Add soft-delete columns where GDPR workflows require review before deletion.
6. Add indexes for user-scoped and organization-scoped queries.
7. Enable PostgreSQL row-level security policies for user-owned data.
8. Keep the auth foundation schema documented in [ADR 0004](./decisions/0004-auth-foundation-schema.md).
9. Add migration tests or schema validation checks.
10. Document migration, backup, restore, and local database workflows.
11. Add seed data for development without real personal data.

### Exit criteria

- Database schema is reproducible from migrations.
- Row-level security prevents cross-user data access.
- Local development can start with seeded non-sensitive data.

## Phase 4: Candidate profile and CV upload

### Objective

Let candidates create a structured profile from uploaded CVs while preserving evidence for every extracted fact.

### Steps

1. Build candidate profile screens for personal details, summary, experience, skills, education, certifications, languages, projects, publications, preferences, work authorization, notice period, salary, and target roles.
2. Implement PDF and DOCX upload with strict MIME type and extension validation.
3. Enforce upload size limits.
4. Store uploaded files in private Supabase Storage buckets.
5. Use signed URLs for temporary file access.
6. Add a virus-scanning integration point before parsing.
7. Extract text from uploaded documents asynchronously.
8. Create document records and extraction status records.
9. Store source document metadata, checksum, language, and processing status.
10. Display upload and processing state to the user.
11. Add data retention rules for abandoned or failed uploads.

### Exit criteria

- Users can upload supported CV files securely.
- Files are private and accessible only through signed URLs.
- Text extraction runs asynchronously and is observable.

## Phase 5: CV parsing and candidate evidence store

### Objective

Convert CV text into structured, reviewable, evidence-linked candidate data.

### Steps

1. Define strict Zod schemas for structured candidate profiles.
2. Implement a provider-independent `CvParser` interface.
3. Route all model calls through the AI gateway.
4. Validate model responses against Zod schemas.
5. Reject invalid model output instead of silently accepting it.
6. Store extraction confidence for each important field.
7. Create candidate evidence records with source document ID, source section, original text, normalized value, confidence, and user-confirmed status.
8. Build a profile review screen that highlights uncertain extractions.
9. Require users to confirm or correct uncertain facts before using them in generated documents.
10. Add tests for parsing schema validation, confidence thresholds, and evidence creation.
11. Add an evaluation dataset for CV extraction accuracy.

### Exit criteria

- Extracted candidate facts are structured and evidence-linked.
- Users can correct parsed profiles.
- Unconfirmed or low-confidence facts are not treated as reliable evidence.

## Phase 6: AI gateway

### Objective

Centralize every AI call to control safety, costs, privacy, logging, and provider portability.

### Steps

1. Define interfaces for CV parsing, job parsing, match explanation, CV generation, and cover-letter generation.
2. Add model configuration and prompt versioning.
3. Add JSON schema validation for structured outputs.
4. Add retries, timeouts, and categorized errors.
5. Track operation, provider, model, prompt version, input tokens, output tokens, estimated cost, latency, status, and error category.
6. Redact personal data from normal logs.
7. Avoid storing full prompts containing personal data in application logs.
8. Add rate limiting per user and operation.
9. Add fallback provider hooks.
10. Add evaluation hooks for prompt-version comparisons.
11. Write adapter contract tests.

### Exit criteria

- No domain module, API route, or UI component calls an AI provider directly.
- AI costs and failures are visible without exposing sensitive personal data.

## Phase 7: Job ingestion and requirement extraction

### Objective

Let users add jobs manually or by safe URL extraction and convert descriptions into structured requirements.

### Steps

1. Build manual job creation and pasted-description screens.
2. Implement URL ingestion with SSRF protections.
3. Allow only safe protocols and reject private IP ranges, localhost, and metadata service addresses.
4. Fetch page content with strict timeout and size limits.
5. Extract readable job text outside the LLM.
6. Define strict schemas for jobs and job requirements.
7. Implement a provider-independent `JobParser` through the AI gateway.
8. Extract company, title, location, country, remote type, employment type, salary, language, education, certifications, responsibilities, required skills, preferred skills, and application deadline.
9. Represent each requirement with type, normalized name, original wording, importance, mandatory status, minimum level, minimum years, and confidence.
10. Store original and normalized descriptions.
11. Add deduplication by source URL and content hash.
12. Build job details and extracted requirements screens.
13. Add job parsing evaluation datasets.

### Exit criteria

- Users can save manually entered jobs and safe URL-ingested jobs.
- Requirements are structured, confidence-scored, and reviewable.
- URL ingestion is protected against SSRF.

## Phase 8: Deterministic matching engine

### Objective

Calculate transparent job-match results without allowing an LLM to invent the score.

### Steps

1. Implement scoring categories: required skills, title similarity, relevant experience, seniority, language compatibility, location/working model, preferred skills, industry relevance, and salary compatibility.
2. Implement hard blockers for work authorization, mandatory language level, mandatory certification, security clearance, required location, minimum mandatory experience, and mandatory degree.
3. Define score breakdown structures and matching version metadata.
4. Link matched requirements to candidate evidence IDs.
5. Return matched requirements, partial matches, missing requirements, hard blockers, overall score, confidence score, recommendation, score breakdown, and evidence.
6. Add recommendation rules for strong, good, possible, weak, and not recommended matches.
7. Allow a hard blocker to override an otherwise high score.
8. Use the AI gateway only to explain the deterministic result, not to modify scores.
9. Write unit tests for every scoring rule and blocker.
10. Add fixtures for SAP ABAP, DevOps, junior software, English-only, German B2, incompatible work authorization, and missing mandatory certification candidates.

### Exit criteria

- Match scores are deterministic and explainable.
- Every score category has tests.
- Hard blockers are visible and can override recommendations.

## Phase 9: Application tracker

### Objective

Give users a reliable operating system for managing job applications.

### Steps

1. Implement application statuses: discovered, reviewed, shortlisted, preparing, ready to apply, applied, interview, offer, rejected, withdrawn, archived.
2. Build application list and Kanban views.
3. Add application details with company, job, source, contacts, notes, dates, linked documents, next action, reminder date, interview date, and rejection reason.
4. Create an application event for every status change.
5. Add activity history.
6. Add reminders and upcoming interview views.
7. Add dashboard metrics for applications prepared, submitted, response rate, and interview conversion rate only when enough data exists.
8. Add tests for status transitions and event creation.

### Exit criteria

- Users can track applications through the full pipeline.
- Every status change is auditable.
- Reminder and interview data appears on the dashboard.

## Phase 10: Tailored CV generation

### Objective

Generate truthful, evidence-linked CV drafts that users can review and approve.

### Steps

1. Define structured generated-CV schemas with sections, items, evidence IDs, transformation type, and support status.
2. Support copied fact, rewritten fact, summarized fact, inference, and unsupported claim classifications.
3. Reject unsupported claims before export.
4. Let users select a base CV, target job, language, and layout.
5. Allow tailoring to reorder skills, rewrite existing content, emphasize relevant experience, shorten unrelated content, and improve clarity.
6. Prevent tailoring from adding skills, responsibilities, fake metrics, dates, employers, certifications, upgraded language levels, or unapproved job title changes.
7. Build a CV comparison screen showing original and generated content.
8. Allow users to accept, reject, or manually edit individual changes.
9. Store document versions and approval history.
10. Add PDF export after document approval.
11. Add factuality tests and unsupported-claim evaluation.

### Exit criteria

- Generated CV content is evidence-linked.
- Unsupported claims cannot be exported.
- Users control every final document.

## Phase 11: Cover-letter generation

### Objective

Generate German and English cover letters grounded in candidate evidence and job context.

### Steps

1. Define cover-letter input schema: candidate profile, job, company, match result, selected evidence, tone, language, and motivation notes.
2. Support German DIN 5008-compatible layout.
3. Generate cover letters through the AI gateway.
4. Mention only supported candidate facts.
5. Avoid generic openings and avoid repeating the entire CV.
6. Build a cover-letter editor.
7. Preserve version history.
8. Add PDF export.
9. Add factuality and quality tests.

### Exit criteria

- Users can generate, edit, version, approve, and export cover letters.
- Cover letters remain evidence-grounded.

## Phase 12: GDPR, privacy, and account deletion

### Objective

Make privacy and deletion workflows production-ready.

### Steps

1. Implement data export for profile, evidence, documents metadata, jobs, matches, applications, AI run metadata, consent records, and audit summaries.
2. Implement account deletion request workflow.
3. Delete or anonymize profile data, evidence, uploaded documents, generated documents, matches, applications, and legally deletable AI-processing data.
4. Keep legally required audit records with minimized personal data.
5. Add configurable retention periods.
6. Add consent management for AI processing and privacy-policy acceptance.
7. Document EU-region deployment choices.
8. Add privacy settings UI.
9. Add deletion and export tests.

### Exit criteria

- Users can export their data.
- Users can request account deletion.
- Deletion is auditable and covers all relevant data classes.

## Phase 13: Administration, billing readiness, and operations

### Objective

Prepare the platform for controlled production operation.

### Steps

1. Build admin views for users, organizations, jobs, failed background jobs, AI usage, prompt versions, feature flags, audit events, and subscription usage.
2. Add role-separated administrator access.
3. Add billing placeholders and plan limits for Free, Pro, and Career Plus.
4. Enforce usage limits for job analyses and application packages.
5. Add operational dashboards for request latency, background job latency, AI latency, AI cost, parsing failures, schema-validation failures, export failures, and matching errors.
6. Add structured logs and correlation IDs.
7. Add Sentry-compatible error reporting.
8. Add backup, restore, and incident-response documentation.
9. Add dependency scanning and security review checklist.

### Exit criteria

- Admins can monitor system health and AI usage.
- Usage limits can support paid plans.
- Operational processes are documented.

## Phase 14: Evaluation and quality framework

### Objective

Measure and continuously improve AI quality and product reliability.

### Steps

1. Create evaluation datasets outside production data.
2. Measure CV extraction accuracy.
3. Measure job-requirement extraction precision and recall.
4. Measure skill normalization accuracy.
5. Measure unsupported-claim rate for generated CVs.
6. Measure cover-letter factuality.
7. Measure match-explanation consistency with deterministic scores.
8. Compare prompt versions before promotion.
9. Track cost per analyzed job and cost per prepared application.
10. Add regression gates for unsafe prompt changes.

### Exit criteria

- Prompt changes can be evaluated before release.
- AI quality and factuality metrics are tracked over time.

## Phase 15: Discovery automation and integrations

### Objective

Add controlled job discovery without relying on prohibited scraping or unsafe automation.

### Steps

1. Build connectors for employer ATS platforms such as Greenhouse, Lever, SmartRecruiters, Recruitee, Personio, and Workable.
2. Add scheduled ingestion jobs.
3. Deduplicate jobs by source identifiers and content hashes.
4. Generate daily recommendations based on deterministic matching and user feedback.
5. Add email notifications for high-quality matches and reminders.
6. Add browser extension support for saving job descriptions from supported sites.
7. Avoid large-scale scraping of LinkedIn, Indeed, or StepStone as the foundation.
8. Do not implement autonomous applications, CAPTCHA bypassing, automatic account creation, or automatic acceptance of legal terms.

### Exit criteria

- Users receive relevant daily job recommendations.
- Ingestion is reliable, legal-risk-aware, and observable.

## Phase 16: Production launch readiness

### Objective

Confirm the product is secure, useful, observable, and supportable before launch.

### Steps

1. Run end-to-end tests for onboarding, CV upload, profile confirmation, job analysis, matching, CV generation, cover-letter generation, application tracking, data export, and account deletion.
2. Run accessibility checks on critical screens.
3. Run security tests for authorization, upload validation, SSRF, rate limiting, signed URLs, and admin separation.
4. Run load tests for dashboard, job parsing queue, match calculation, and document generation.
5. Verify backups and restore procedures.
6. Verify monitoring, alerts, and incident response.
7. Review all user-facing AI safety warnings and consent language.
8. Review pricing limits and billing enforcement.
9. Prepare support documentation and onboarding emails.
10. Launch to a limited beta before public release.

### Exit criteria

- Critical user journeys pass end-to-end.
- Security and privacy review findings are addressed or explicitly accepted.
- Beta users can prepare high-quality, user-approved applications reliably.

## Cross-cutting rules for every phase

1. Do not fabricate candidate experience, education, certifications, skills, achievements, dates, employers, metrics, or language levels.
2. Do not let an LLM calculate final match scores.
3. Keep generated statements linked to candidate evidence.
4. Keep long-running work asynchronous and observable.
5. Never trust client-supplied user or organization identifiers for authorization.
6. Do not log complete CVs, cover letters, email addresses, or sensitive personal data in normal logs.
7. Validate all external inputs with schemas and security checks.
8. Add or update tests with every product capability.
9. Update documentation and ADRs before or during implementation.
10. Complete and verify one milestone before starting the next.
