import { z } from "zod";

export const organizationTypes = ["individual", "coach", "business"] as const;
export const organizationRoles = ["owner", "admin", "member"] as const;
export const userRoles = ["user", "admin"] as const;
export const consentTypes = ["privacy_policy", "ai_processing"] as const;

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  fullName: z.string().min(1),
  locale: z.string().default("en-DE"),
  timezone: z.string().default("Europe/Berlin"),
  role: z.enum(userRoles).default("user"),
});

export const OrganizationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  type: z.enum(organizationTypes),
  ownerUserId: z.string().uuid(),
});

export const OrganizationMemberSchema = z.object({
  organizationId: z.string().uuid(),
  userId: z.string().uuid(),
  role: z.enum(organizationRoles),
});

export const ConsentRecordSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  type: z.enum(consentTypes),
  version: z.string().min(1),
  acceptedAt: z.string().datetime(),
});

export const RegistrationInputSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(1),
  organizationName: z.string().min(1).optional(),
  locale: z.string().default("en-DE"),
  timezone: z.string().default("Europe/Berlin"),
  acceptedPrivacyPolicy: z.literal(true),
  acceptedAiProcessing: z.literal(true),
});

export type User = z.infer<typeof UserSchema>;
export type Organization = z.infer<typeof OrganizationSchema>;
export type OrganizationMember = z.infer<typeof OrganizationMemberSchema>;
export type ConsentRecord = z.infer<typeof ConsentRecordSchema>;
export type RegistrationInput = z.infer<typeof RegistrationInputSchema>;
export type RegistrationInputPayload = z.input<typeof RegistrationInputSchema>;
