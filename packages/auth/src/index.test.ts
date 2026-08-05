import { describe, expect, it } from "vitest";
import { canAccessOrganization } from "./index";

const session = {
  user: {
    id: "00000000-0000-4000-8000-000000000001",
    email: "user@example.com",
    fullName: "Test User",
    locale: "en-DE",
    timezone: "Europe/Berlin",
    role: "user" as const,
  },
  memberships: [
    {
      organizationId: "00000000-0000-4000-8000-000000000002",
      userId: "00000000-0000-4000-8000-000000000001",
      role: "owner" as const,
    },
  ],
};

describe("organization authorization", () => {
  it("allows access for organization members", () => {
    expect(
      canAccessOrganization(session, "00000000-0000-4000-8000-000000000002"),
    ).toBe(true);
  });

  it("denies access for unrelated organizations", () => {
    expect(
      canAccessOrganization(session, "00000000-0000-4000-8000-000000000003"),
    ).toBe(false);
  });
});
