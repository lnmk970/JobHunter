import { describe, expect, it } from "vitest";
import { databaseEntities, migrationFiles } from "@jobpilot/database";

describe("dashboard data", () => {
  it("lists the phase one and account lifecycle entities", () => {
    expect(databaseEntities.map((entity) => entity.table)).toEqual([
      "users",
      "organizations",
      "organization_members",
      "consent_records",
      "audit_logs",
    ]);
  });

  it("exposes the first auth foundation migration", () => {
    expect(migrationFiles).toContain("migrations/0001_auth_foundation.sql");
  });
});
