import { LEARNING_LEVELS, PRIMARY_SKILLS, REFERRAL_SOURCES } from "@/data/launchpadData";
import { formatAdminDate, toIsoString } from "@/lib/avz/format";
import type { RegistrationRecord, SponsorEnquiryRecord } from "@/lib/avz/queries";
import { getIndustryLabel } from "@/lib/launchpad/industries";
import { SPONSORSHIP_BUDGETS, SPONSORSHIP_INTERESTS } from "@/lib/launchpad/sponsorship";

function labelFor(items: ReadonlyArray<{ value: string; label: string }>, value: string) {
  return items.find((item) => item.value === value)?.label || value || "";
}

function csvCell(value: unknown) {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function csvRow(values: unknown[]) {
  return values.map(csvCell).join(",");
}

export function buildRegistrationsCsv(rows: RegistrationRecord[]) {
  const header = [
    "Participant ID",
    "Registered At (ISO)",
    "Registered At (PKT)",
    "Full Name",
    "Email",
    "WhatsApp",
    "Registration Type",
    "Team Name",
    "Team Members",
    "Team Size",
    "Industry / Category",
    "Real-world Problem / Criteria",
    "Learning Level",
    "Primary Skill",
    "Institute / Platform",
    "City",
    "Country",
    "GitHub URL",
    "LinkedIn URL",
    "Portfolio URL",
    "Startup Idea",
    "Referral Source",
    "Status",
    "Verification URL",
    "Profile Photo Uploaded",
    "Participant Email Sent",
    "Admin Email Sent",
    "Reason for Joining",
  ];

  const lines = rows.map((row) =>
    csvRow([
      row.participantId,
      toIsoString(row.createdAt),
      formatAdminDate(row.createdAt),
      row.fullName,
      row.email,
      row.whatsapp,
      row.registrationType === "team" ? "Team" : "Solo",
      row.teamName,
      row.teamMembers,
      row.teamSize,
      getIndustryLabel(row.industry),
      row.realWorldProblem,
      labelFor(LEARNING_LEVELS, row.learningLevel),
      labelFor(PRIMARY_SKILLS, row.primarySkill),
      row.institute,
      row.city,
      row.country,
      row.githubUrl,
      row.linkedinUrl,
      row.portfolioUrl,
      row.startupIdea,
      row.referralSource ? labelFor(REFERRAL_SOURCES, row.referralSource) : "",
      row.status,
      row.verificationUrl,
      row.profilePhotoUploaded ? "Yes" : "No",
      row.emailStatusParticipant ? "Yes" : "No",
      row.emailStatusAdmin ? "Yes" : "No",
      row.reason,
    ]),
  );

  return [csvRow(header), ...lines].join("\r\n");
}

export function buildSponsorEnquiriesCsv(rows: SponsorEnquiryRecord[]) {
  const header = [
    "Received At (ISO)",
    "Received At (PKT)",
    "Full Name",
    "Email",
    "Organization",
    "Role",
    "Website",
    "Sponsorship Interest",
    "Budget / Tier",
    "Message",
    "Contact Consent",
    "Confirmation Email Sent",
  ];

  const lines = rows.map((row) =>
    csvRow([
      toIsoString(row.createdAt),
      formatAdminDate(row.createdAt),
      row.name,
      row.email,
      row.organization,
      row.role,
      row.website,
      labelFor(SPONSORSHIP_INTERESTS, row.interest),
      row.budget ? labelFor(SPONSORSHIP_BUDGETS, row.budget) : "Prefer to discuss",
      row.message,
      row.contactConsent ? "Yes" : "No",
      row.sponsorConfirmationSent ? "Yes" : "No",
    ]),
  );

  return [csvRow(header), ...lines].join("\r\n");
}
