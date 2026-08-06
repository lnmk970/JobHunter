-- JobPilot Germany Phase 3 foundation schema
-- Scope: authentication-adjacent application records, individual workspaces,
-- memberships, consent records, and audit logs.

create extension if not exists pgcrypto;

create table if not exists public.users (
  id uuid primary key,
  email text not null unique,
  full_name text not null,
  locale text not null default 'en-DE',
  timezone text not null default 'Europe/Berlin',
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null check (type in ('individual', 'coach', 'business')),
  owner_user_id uuid not null references public.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.organization_members (
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'member')),
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);

create table if not exists public.consent_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null check (type in ('privacy_policy', 'ai_processing')),
  version text not null,
  accepted_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  organization_id uuid references public.organizations(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists users_email_idx on public.users (email);
create index if not exists organizations_owner_user_id_idx on public.organizations (owner_user_id);
create index if not exists organization_members_user_id_idx on public.organization_members (user_id);
create index if not exists consent_records_user_type_idx on public.consent_records (user_id, type);
create index if not exists audit_logs_user_created_idx on public.audit_logs (user_id, created_at desc);
create index if not exists audit_logs_org_created_idx on public.audit_logs (organization_id, created_at desc);

alter table public.users enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.consent_records enable row level security;
alter table public.audit_logs enable row level security;

-- These policies assume Supabase Auth exposes auth.uid(). Service-role writes are
-- used for account bootstrap until the authenticated user row exists.
create policy "Users can read their own application profile"
  on public.users for select
  using (id = auth.uid());

create policy "Users can read organizations they belong to"
  on public.organizations for select
  using (
    exists (
      select 1
      from public.organization_members om
      where om.organization_id = organizations.id
        and om.user_id = auth.uid()
    )
  );

create policy "Users can read their own memberships"
  on public.organization_members for select
  using (user_id = auth.uid());

create policy "Users can read their own consent records"
  on public.consent_records for select
  using (user_id = auth.uid());

create policy "Users can read their own audit log summaries"
  on public.audit_logs for select
  using (user_id = auth.uid());
