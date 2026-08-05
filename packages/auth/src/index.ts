import type {
  ConsentRecord,
  Organization,
  OrganizationMember,
  RegistrationInput,
  User,
} from "@jobpilot/shared-types";
import { RegistrationInputSchema } from "@jobpilot/shared-types";

export interface AuthSession {
  user: User;
  memberships: OrganizationMember[];
}

export interface AccountBootstrapResult {
  user: User;
  organization: Organization;
  membership: OrganizationMember;
  consentRecords: ConsentRecord[];
}

export interface IdGenerator {
  randomUuid(): string;
}

export interface Clock {
  nowIso(): string;
}

const defaultIdGenerator: IdGenerator = {
  randomUuid: () => crypto.randomUUID(),
};

const defaultClock: Clock = {
  nowIso: () => new Date().toISOString(),
};

export function canAccessOrganization(
  session: AuthSession,
  organizationId: string,
): boolean {
  if (session.user.role === "admin") return true;
  return session.memberships.some(
    (membership) => membership.organizationId === organizationId,
  );
}

export function requireOrganizationAccess(
  session: AuthSession,
  organizationId: string,
): void {
  if (!canAccessOrganization(session, organizationId)) {
    throw new Error("Forbidden: organization access denied");
  }
}

export function bootstrapIndividualAccount(
  input: RegistrationInput,
  options: { ids?: IdGenerator; clock?: Clock } = {},
): AccountBootstrapResult {
  const parsed = RegistrationInputSchema.parse(input);
  const ids = options.ids ?? defaultIdGenerator;
  const clock = options.clock ?? defaultClock;
  const userId = ids.randomUuid();
  const organizationId = ids.randomUuid();
  const acceptedAt = clock.nowIso();

  const user: User = {
    id: userId,
    email: parsed.email,
    fullName: parsed.fullName,
    locale: parsed.locale,
    timezone: parsed.timezone,
    role: "user",
  };

  const organization: Organization = {
    id: organizationId,
    name: parsed.organizationName ?? `${parsed.fullName}'s workspace`,
    type: "individual",
    ownerUserId: userId,
  };

  const membership: OrganizationMember = {
    organizationId,
    userId,
    role: "owner",
  };

  const consentRecords: ConsentRecord[] = [
    {
      id: ids.randomUuid(),
      userId,
      type: "privacy_policy",
      version: "2026-08-05",
      acceptedAt,
    },
    {
      id: ids.randomUuid(),
      userId,
      type: "ai_processing",
      version: "2026-08-05",
      acceptedAt,
    },
  ];

  return { user, organization, membership, consentRecords };
}
