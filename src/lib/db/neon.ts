import { neon } from "@neondatabase/serverless";

type NeonSql = ReturnType<typeof neon>;

const globalForDatabase = globalThis as unknown as {
  __avzNeonSql?: NeonSql;
  __avzNeonSchemaPromise?: Promise<void> | null;
};

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function getSql() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) throw new Error("DATABASE_URL is not configured.");
  if (!globalForDatabase.__avzNeonSql) {
    globalForDatabase.__avzNeonSql = neon(url);
  }
  return globalForDatabase.__avzNeonSql;
}

async function createSchema() {
  const sql = getSql();

  await sql`
    CREATE TABLE IF NOT EXISTS launchpad_registrations (
      id BIGSERIAL PRIMARY KEY,
      participant_id TEXT NOT NULL UNIQUE,
      registration_type TEXT NOT NULL DEFAULT 'solo',
      team_name TEXT NOT NULL DEFAULT '',
      team_members TEXT NOT NULL DEFAULT '',
      team_size INTEGER NOT NULL DEFAULT 1,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      learning_level TEXT NOT NULL,
      primary_skill TEXT NOT NULL,
      industry TEXT NOT NULL,
      real_world_problem TEXT NOT NULL DEFAULT '',
      institute TEXT NOT NULL,
      city TEXT NOT NULL,
      country TEXT NOT NULL,
      reason TEXT NOT NULL,
      github_url TEXT NOT NULL DEFAULT '',
      linkedin_url TEXT NOT NULL DEFAULT '',
      portfolio_url TEXT NOT NULL DEFAULT '',
      startup_idea TEXT NOT NULL DEFAULT '',
      referral_source TEXT NOT NULL DEFAULT '',
      profile_photo_uploaded BOOLEAN NOT NULL DEFAULT FALSE,
      profile_photo_data TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Registered',
      verification_url TEXT NOT NULL DEFAULT '',
      email_status_participant BOOLEAN NOT NULL DEFAULT FALSE,
      email_status_admin BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    ALTER TABLE launchpad_registrations
    ADD COLUMN IF NOT EXISTS profile_photo_data TEXT NOT NULL DEFAULT ''
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS launchpad_registrations_created_at_idx
    ON launchpad_registrations (created_at DESC)
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS launchpad_sponsor_enquiries (
      id BIGSERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      organization TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT '',
      website TEXT NOT NULL DEFAULT '',
      interest TEXT NOT NULL,
      budget TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      contact_consent BOOLEAN NOT NULL DEFAULT TRUE,
      sponsor_confirmation_sent BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS launchpad_sponsor_enquiries_created_at_idx
    ON launchpad_sponsor_enquiries (created_at DESC)
  `;
}

export async function ensureDatabaseSchema() {
  if (!isDatabaseConfigured()) throw new Error("DATABASE_URL is not configured.");
  if (!globalForDatabase.__avzNeonSchemaPromise) {
    globalForDatabase.__avzNeonSchemaPromise = createSchema().catch((error) => {
      globalForDatabase.__avzNeonSchemaPromise = null;
      throw error;
    });
  }
  await globalForDatabase.__avzNeonSchemaPromise;
}
