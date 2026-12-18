import type { RegistrationStatus } from "../data/tournaments";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeUsPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return digits;
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  return null;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface RegistrationFormInput {
  teamName: string;
  coachName: string;
  coachEmail: string;
  coachPhone: string;
  ageGroup: string;
  divisionTier: string;
  rosterSize: number;
  waiverAccepted: boolean;
}

export function validateRegistration(
  input: RegistrationFormInput,
  eventStatus: RegistrationStatus
): ValidationResult {
  const errors: Record<string, string> = {};

  if (eventStatus === "closed") {
    errors.form =
      "Registration for this tournament is closed. Select an open tournament to continue.";
    return { valid: false, errors };
  }

  if (input.teamName.trim().length < 2) {
    errors.teamName = "Enter a team name (at least 2 characters).";
  }
  if (input.coachName.trim().length < 2) {
    errors.coachName = "Enter the head coach's full name.";
  }
  if (!EMAIL_REGEX.test(input.coachEmail.trim())) {
    errors.coachEmail = "Enter a valid coach email address.";
  }
  if (!normalizeUsPhone(input.coachPhone)) {
    errors.coachPhone = "Enter a valid 10-digit US phone number.";
  }
  if (!input.ageGroup.trim()) {
    errors.ageGroup = "Select an age group.";
  }
  if (!input.divisionTier.trim()) {
    errors.divisionTier = "Select a division tier.";
  }
  if (!Number.isInteger(input.rosterSize) || input.rosterSize < 5 || input.rosterSize > 15) {
    errors.rosterSize = "Roster size must be between 5 and 15 players.";
  }
  if (!input.waiverAccepted) {
    errors.waiverAccepted = "Accept the tournament rules and liability waiver.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSponsorInquiry(input: {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  tierId: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.companyName.trim().length < 2) errors.companyName = "Enter your company or organization name.";
  if (input.contactName.trim().length < 2) errors.contactName = "Enter a primary contact name.";
  if (!EMAIL_REGEX.test(input.email.trim())) errors.email = "Enter a valid email address.";
  if (!normalizeUsPhone(input.phone)) errors.phone = "Enter a valid 10-digit US phone number.";
  if (!input.tierId.trim()) errors.tierId = "Select a sponsorship package.";
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateVendorApplication(input: {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  tierId: string;
  category: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.businessName.trim().length < 2) errors.businessName = "Enter your business or booth name.";
  if (input.contactName.trim().length < 2) errors.contactName = "Enter a contact name.";
  if (!EMAIL_REGEX.test(input.email.trim())) errors.email = "Enter a valid email address.";
  if (!normalizeUsPhone(input.phone)) errors.phone = "Enter a valid 10-digit US phone number.";
  if (!input.tierId.trim()) errors.tierId = "Select a vendor booth package.";
  if (input.category.trim().length < 2) errors.category = "Describe what you will be offering.";
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContactInquiry(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) errors.name = "Enter your name.";
  if (!EMAIL_REGEX.test(input.email.trim())) errors.email = "Enter a valid email address.";
  if (!input.topic.trim()) errors.topic = "Select an inquiry topic.";
  if (input.message.trim().length < 10) errors.message = "Enter a message (at least 10 characters).";
  return { valid: Object.keys(errors).length === 0, errors };
}
