import { ensureDatabaseSchema, getSql, isDatabaseConfigured } from "@/lib/db/neon";
import type { LaunchpadRegistration } from "@/lib/launchpad/validation";
import type { SponsorshipEnquiry } from "@/lib/launchpad/sponsorship";

export const ADMIN_PAGE_SIZE = 25;

export interface RegistrationRecord {
  id: string;
  participantId: string;
  registrationType: string;
  teamName: string;
  teamMembers: string;
  teamSize: number;
  fullName: string;
  email: string;
  whatsapp: string;
  learningLevel: string;
  primarySkill: string;
  industry: string;
  realWorldProblem: string;
  institute: string;
  city: string;
  country: string;
  reason: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  startupIdea: string;
  referralSource: string;
  profilePhotoUploaded: boolean;
  profilePhotoData: string;
  status: string;
  verificationUrl: string;
  emailStatusParticipant: boolean;
  emailStatusAdmin: boolean;
  createdAt: string | Date;
}

export interface SponsorEnquiryRecord {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: string;
  website: string;
  interest: string;
  budget: string;
  message: string;
  contactConsent: boolean;
  sponsorConfirmationSent: boolean;
  createdAt: string | Date;
}

export interface PaginatedRecords<T> {
  rows: T[];
  total: number;
  page: number;
  totalPages: number;
  pageSize: number;
}

export interface AdminStats {
  registrations: number;
  members: number;
  sponsors: number;
}

const REGISTRATION_COLUMNS = `
  id::text AS id,
  participant_id AS "participantId",
  registration_type AS "registrationType",
  team_name AS "teamName",
  team_members AS "teamMembers",
  team_size AS "teamSize",
  full_name AS "fullName",
  email,
  whatsapp,
  learning_level AS "learningLevel",
  primary_skill AS "primarySkill",
  industry,
  real_world_problem AS "realWorldProblem",
  institute,
  city,
  country,
  reason,
  github_url AS "githubUrl",
  linkedin_url AS "linkedinUrl",
  portfolio_url AS "portfolioUrl",
  startup_idea AS "startupIdea",
  referral_source AS "referralSource",
  profile_photo_uploaded AS "profilePhotoUploaded",
  profile_photo_data AS "profilePhotoData",
  status,
  verification_url AS "verificationUrl",
  email_status_participant AS "emailStatusParticipant",
  email_status_admin AS "emailStatusAdmin",
  created_at AS "createdAt"
`;

const SPONSOR_COLUMNS = `
  id::text AS id,
  name,
  email,
  organization,
  role,
  website,
  interest,
  budget,
  message,
  contact_consent AS "contactConsent",
  sponsor_confirmation_sent AS "sponsorConfirmationSent",
  created_at AS "createdAt"
`;

let missingDatabaseWarned = false;

function warnMissingDatabase() {
  if (missingDatabaseWarned) return;
  missingDatabaseWarned = true;
  console.warn("Neon DATABASE_URL is not configured; new registration and sponsor records are not being stored.");
}

export interface SaveRegistrationInput {
  registration: LaunchpadRegistration;
  participantId: string;
  verificationUrl: string;
  registeredAt: Date;
  profilePhotoUploaded: boolean;
  profilePhotoData?: string;
  emailStatus: {
    participant: boolean;
    admin: boolean;
  };
}

export async function saveRegistration(input: SaveRegistrationInput): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    warnMissingDatabase();
    return false;
  }

  try {
    await ensureDatabaseSchema();
    const sql = getSql();
    const r = input.registration;
    const teamSize = r.registrationType === "team" ? r.teamMembers.length + 1 : 1;

    await sql`
      INSERT INTO launchpad_registrations (
        participant_id,
        registration_type,
        team_name,
        team_members,
        team_size,
        full_name,
        email,
        whatsapp,
        learning_level,
        primary_skill,
        industry,
        real_world_problem,
        institute,
        city,
        country,
        reason,
        github_url,
        linkedin_url,
        portfolio_url,
        startup_idea,
        referral_source,
        profile_photo_uploaded,
        profile_photo_data,
        status,
        verification_url,
        email_status_participant,
        email_status_admin,
        created_at
      ) VALUES (
        ${input.participantId},
        ${r.registrationType},
        ${r.teamName},
        ${r.teamMembers.join(", ")},
        ${teamSize},
        ${r.fullName},
        ${r.email},
        ${r.whatsapp},
        ${r.learningLevel},
        ${r.primarySkill},
        ${r.industry},
        ${r.realWorldProblem},
        ${r.institute},
        ${r.city},
        ${r.country},
        ${r.reason},
        ${r.githubUrl || ""},
        ${r.linkedinUrl || ""},
        ${r.portfolioUrl || ""},
        ${r.startupIdea || ""},
        ${r.referralSource || ""},
        ${input.profilePhotoUploaded},
        ${input.profilePhotoData || ""},
        'Registered',
        ${input.verificationUrl},
        ${input.emailStatus.participant},
        ${input.emailStatus.admin},
        ${input.registeredAt.toISOString()}::timestamptz
      )
      ON CONFLICT (participant_id) DO NOTHING
    `;
    return true;
  } catch (error) {
    console.error("Failed to store Launchpad registration in Neon:", error instanceof Error ? error.message : error);
    return false;
  }
}

export async function saveSponsorEnquiry(
  enquiry: SponsorshipEnquiry,
  sponsorConfirmationSent: boolean,
  receivedAt = new Date(),
): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    warnMissingDatabase();
    return false;
  }

  try {
    await ensureDatabaseSchema();
    const sql = getSql();

    await sql`
      INSERT INTO launchpad_sponsor_enquiries (
        name,
        email,
        organization,
        role,
        website,
        interest,
        budget,
        message,
        contact_consent,
        sponsor_confirmation_sent,
        created_at
      ) VALUES (
        ${enquiry.name},
        ${enquiry.email},
        ${enquiry.organization},
        ${enquiry.role || ""},
        ${enquiry.website || ""},
        ${enquiry.interest},
        ${enquiry.budget || ""},
        ${enquiry.message},
        ${enquiry.contactConsent},
        ${sponsorConfirmationSent},
        ${receivedAt.toISOString()}::timestamptz
      )
    `;
    return true;
  } catch (error) {
    console.error("Failed to store Launchpad sponsor enquiry in Neon:", error instanceof Error ? error.message : error);
    return false;
  }
}

export async function getAdminStats(): Promise<AdminStats> {
  const sql = getSql();
  const [registrationRows, sponsorRows] = await Promise.all([
    sql`
      SELECT
        COUNT(*)::int AS registrations,
        COALESCE(SUM(team_size), 0)::int AS members
      FROM launchpad_registrations
    `,
    sql`SELECT COUNT(*)::int AS count FROM launchpad_sponsor_enquiries`,
  ]);

  const registrationStats = registrationRows[0] as { registrations?: number; members?: number } | undefined;
  const sponsorStats = sponsorRows[0] as { count?: number } | undefined;

  return {
    registrations: Number(registrationStats?.registrations ?? 0),
    members: Number(registrationStats?.members ?? 0),
    sponsors: Number(sponsorStats?.count ?? 0),
  };
}

function normalizePage(requestedPage: number, totalPages: number) {
  if (!Number.isFinite(requestedPage) || requestedPage < 1) return 1;
  return Math.min(Math.floor(requestedPage), Math.max(1, totalPages));
}

export async function getRegistrationsPage(
  requestedPage: number,
  pageSize = ADMIN_PAGE_SIZE,
): Promise<PaginatedRecords<RegistrationRecord>> {
  const sql = getSql();
  const countRows = await sql`SELECT COUNT(*)::int AS count FROM launchpad_registrations`;
  const total = Number((countRows[0] as { count?: number } | undefined)?.count ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = normalizePage(requestedPage, totalPages);
  const offset = (page - 1) * pageSize;

  const rows = await sql.query(
    `SELECT ${REGISTRATION_COLUMNS}
     FROM launchpad_registrations
     ORDER BY created_at DESC, id DESC
     LIMIT $1 OFFSET $2`,
    [pageSize, offset],
  );

  return {
    rows: rows as RegistrationRecord[],
    total,
    page,
    totalPages,
    pageSize,
  };
}

export async function getSponsorEnquiriesPage(
  requestedPage: number,
  pageSize = ADMIN_PAGE_SIZE,
): Promise<PaginatedRecords<SponsorEnquiryRecord>> {
  const sql = getSql();
  const countRows = await sql`SELECT COUNT(*)::int AS count FROM launchpad_sponsor_enquiries`;
  const total = Number((countRows[0] as { count?: number } | undefined)?.count ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = normalizePage(requestedPage, totalPages);
  const offset = (page - 1) * pageSize;

  const rows = await sql.query(
    `SELECT ${SPONSOR_COLUMNS}
     FROM launchpad_sponsor_enquiries
     ORDER BY created_at DESC, id DESC
     LIMIT $1 OFFSET $2`,
    [pageSize, offset],
  );

  return {
    rows: rows as SponsorEnquiryRecord[],
    total,
    page,
    totalPages,
    pageSize,
  };
}

export async function getAllRegistrations(): Promise<RegistrationRecord[]> {
  const sql = getSql();
  const rows = await sql.query(
    `SELECT ${REGISTRATION_COLUMNS}
     FROM launchpad_registrations
     ORDER BY created_at DESC, id DESC`,
  );
  return rows as RegistrationRecord[];
}

export async function getAllSponsorEnquiries(): Promise<SponsorEnquiryRecord[]> {
  const sql = getSql();
  const rows = await sql.query(
    `SELECT ${SPONSOR_COLUMNS}
     FROM launchpad_sponsor_enquiries
     ORDER BY created_at DESC, id DESC`,
  );
  return rows as SponsorEnquiryRecord[];
}
