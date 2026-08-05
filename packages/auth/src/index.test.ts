import { describe, expect, it } from "vitest";
import { bootstrapIndividualAccount, canAccessOrganization } from "./index";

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

const deterministicIds = [
  "00000000-0000-4000-8000-000000000101",
  "00000000-0000-4000-8000-000000000102",
  "00000000-0000-4000-8000-000000000103",
  "00000000-0000-4000-8000-000000000104",
];

function createDeterministicIdGenerator() {
  let index = 0;
  return {
    randomUuid: () => deterministicIds[index++] ?? deterministicIds[0]!,
  };
}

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

describe("account bootstrap", () => {
  it("creates an individual workspace, owner membership, and required consent records", () => {
    const result = bootstrapIndividualAccount(
      {
        email: "candidate@example.com",
        fullName: "Candidate One",
        organizationName: "Candidate One Workspace",
        acceptedPrivacyPolicy: true,
        acceptedAiProcessing: true,
      },
      {
        ids: createDeterministicIdGenerator(),
        clock: { nowIso: () => "2026-08-05T00:00:00.000Z" },
      },
    );

    expect(result.user.email).toBe("candidate@example.com");
    expect(result.organization).toMatchObject({
      name: "Candidate One Workspace",
      type: "individual",
      ownerUserId: result.user.id,
    });
    expect(result.membership).toEqual({
      organizationId: result.organization.id,
      userId: result.user.id,
      role: "owner",
    });
    expect(result.consentRecords.map((record) => record.type)).toEqual([
      "privacy_policy",
      "ai_processing",
    ]);
  });

  it("rejects registration without required privacy and AI consent", () => {
    expect(() =>
      bootstrapIndividualAccount({
        email: "candidate@example.com",
        fullName: "Candidate One",
        acceptedPrivacyPolicy: true,
        acceptedAiProcessing: false,
      } as never),
    ).toThrow();
  });
});
