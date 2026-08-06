import { describe, expect, it } from "vitest";
import {
  bootstrapIndividualAccount,
  canAccessOrganization,
  evaluateRouteAccess,
  getSignInRedirect,
  normalizeReturnTo,
} from "./index";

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

describe("route access", () => {
  it("allows public routes without a session", () => {
    expect(evaluateRouteAccess("/", null)).toEqual({ allowed: true });
  });

  it("redirects protected routes to sign in with a safe return path", () => {
    expect(evaluateRouteAccess("/dashboard", null)).toEqual({
      allowed: false,
      redirectTo: "/sign-in?returnTo=%2Fdashboard",
      reason: "missing_session",
    });
  });

  it("redirects signed-in users away from sign-in and registration pages", () => {
    expect(evaluateRouteAccess("/sign-in", session)).toEqual({
      allowed: false,
      redirectTo: "/dashboard",
      reason: "already_authenticated",
    });
  });

  it("normalizes unsafe return paths", () => {
    expect(normalizeReturnTo("https://example.com/phishing")).toBe(
      "/dashboard",
    );
    expect(normalizeReturnTo("//example.com/phishing")).toBe("/dashboard");
    expect(normalizeReturnTo("/register")).toBe("/dashboard");
  });

  it("creates a sign-in redirect for protected pages", () => {
    expect(getSignInRedirect("/applications/123")).toBe(
      "/sign-in?returnTo=%2Fapplications%2F123",
    );
  });
});
