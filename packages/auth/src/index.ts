import type { OrganizationMember, User } from "@jobpilot/shared-types";

export interface AuthSession {
  user: User;
  memberships: OrganizationMember[];
}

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
