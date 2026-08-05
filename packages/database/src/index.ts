export const milestoneOneTables = [
  "users",
  "organizations",
  "organization_members",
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
    table: "audit_logs",
    purpose: "Security and privacy-relevant event history",
    ownerScoped: true,
  },
];
