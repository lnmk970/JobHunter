export const milestoneOneTables = [
  "users",
  "organizations",
  "organization_members",
  "consent_records",
  "audit_logs",
] as const;

export type MilestoneOneTable = (typeof milestoneOneTables)[number];

export interface DatabaseEntity {
  table: MilestoneOneTable;
  purpose: string;
  ownerScoped: boolean;
}

export const databaseEntities: DatabaseEntity[] = [
  {
    table: "users",
    purpose: "Application user profile synchronized from Supabase Auth",
    ownerScoped: true,
  },
  {
    table: "organizations",
    purpose: "Single-user workspace now, coach/team workspace later",
    ownerScoped: true,
  },
  {
    table: "organization_members",
    purpose: "Role-based membership for authorization checks",
    ownerScoped: true,
  },
  {
    table: "consent_records",
    purpose: "Auditable privacy-policy and AI-processing consent history",
    ownerScoped: true,
  },
  {
    table: "audit_logs",
    purpose: "Security and privacy-relevant event history",
    ownerScoped: true,
  },
];

export const migrationFiles = ["migrations/0001_auth_foundation.sql"] as const;
