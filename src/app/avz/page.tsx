import Link from "next/link";
import type { ReactNode } from "react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Database,
  Download,
  ExternalLink,
  Handshake,
  LogOut,
  Users,
} from "lucide-react";
import { LAUNCHPAD, LEARNING_LEVELS, PRIMARY_SKILLS, REFERRAL_SOURCES } from "@/data/launchpadData";
import { isAdminAuthConfigured } from "@/lib/avz/auth";
import { formatAdminDate } from "@/lib/avz/format";
import {
  getAdminStats,
  getRegistrationsPage,
  getSponsorEnquiriesPage,
  type AdminStats,
  type PaginatedRecords,
  type RegistrationRecord,
  type SponsorEnquiryRecord,
} from "@/lib/avz/queries";
import { isAdminAuthenticated } from "@/lib/avz/session";
import { ensureDatabaseSchema, isDatabaseConfigured } from "@/lib/db/neon";
import { getIndustryLabel } from "@/lib/launchpad/industries";
import {
  labelForSponsorship,
  SPONSORSHIP_BUDGETS,
  SPONSORSHIP_INTERESTS,
} from "@/lib/launchpad/sponsorship";

export const dynamic = "force-dynamic";

type AdminSearchParams = Promise<{
  tab?: string | string[];
  page?: string | string[];
  error?: string | string[];
}>;

function singleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function labelFor(items: ReadonlyArray<{ value: string; label: string }>, value: string) {
  return items.find((item) => item.value === value)?.label || value || "—";
}

function adminPageHref(tab: "registrations" | "sponsors", page: number) {
  const params = new URLSearchParams({ tab });
  if (page > 1) params.set("page", String(page));
  return `/avz?${params.toString()}`;
}

function LoginView({ errorCode, configured }: { errorCode?: string; configured: boolean }) {
  const errorMessage =
    errorCode === "1"
      ? "Incorrect password. Please try again."
      : errorCode === "2"
        ? "Too many login attempts. Please wait a few minutes and try again."
        : errorCode === "3"
          ? "ADMIN_PASSWORD is not configured on this deployment."
          : "";

  return (
    <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#F7F3EC] px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">AIVIZED Launchpad</p>
        <h1 className="mt-2 font-sans text-2xl font-semibold tracking-[-0.02em] text-foreground">Admin sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Sign in to view Launchpad registrations and sponsor enquiries.
        </p>

        {errorMessage ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        ) : null}

        {configured ? (
          <form action="/api/avz/login" method="post" className="mt-6 space-y-4">
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
                Admin password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                autoFocus
                className="w-full rounded-lg border border-border bg-background px-3.5 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/55 focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10 sm:py-2.5 sm:text-sm"
              />
            </div>
            <button type="submit" className="btn-primary w-full px-5 py-3 text-sm">
              Sign in
            </button>
          </form>
        ) : (
          <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
            <p className="font-semibold">Admin login is not ready yet.</p>
            <p className="mt-1">
              Add <code className="rounded bg-amber-100 px-1 font-mono text-xs">ADMIN_PASSWORD</code> to your
              deployment environment, then reload this page.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  tab,
}: {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  tab: "registrations" | "sponsors";
}) {
  if (total === 0) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const startPage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const endPage = Math.min(totalPages, startPage + 4);
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, index) => startPage + index);

  return (
    <div className="flex flex-col gap-3 border-t border-border/70 px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>
        Showing {from}–{to} of {total}
      </p>
      <nav aria-label="Pagination" className="flex flex-wrap items-center gap-1">
        {page > 1 ? (
          <Link
            href={adminPageHref(tab, page - 1)}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-background px-2.5 font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </Link>
        ) : (
          <span className="inline-flex h-8 items-center gap-1 rounded-md border border-border/60 px-2.5 opacity-50">
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </span>
        )}
        {pageNumbers.map((pageNumber) => (
          <Link
            key={pageNumber}
            href={adminPageHref(tab, pageNumber)}
            aria-current={pageNumber === page ? "page" : undefined}
            className={`inline-flex h-8 min-w-8 items-center justify-center rounded-md border px-2 font-medium transition-colors ${
              pageNumber === page
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-foreground hover:border-foreground/30"
            }`}
          >
            {pageNumber}
          </Link>
        ))}
        {page < totalPages ? (
          <Link
            href={adminPageHref(tab, page + 1)}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-background px-2.5 font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <span className="inline-flex h-8 items-center gap-1 rounded-md border border-border/60 px-2.5 opacity-50">
            Next
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </nav>
    </div>
  );
}

function DetailItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-wrap break-words text-xs leading-relaxed text-foreground">{children}</dd>
    </div>
  );
}

function RegistrationDetails({ row }: { row: RegistrationRecord }) {
  const isTeam = row.registrationType === "team";
  return (
    <details className="min-w-[220px] max-w-sm">
      <summary className="cursor-pointer text-xs font-semibold text-primary hover:underline">View details</summary>
      <dl className="mt-2 space-y-2 rounded-lg border border-border/70 bg-background p-3">
        {row.profilePhotoData ? (
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Profile photo
            </dt>
            <dd className="mt-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={row.profilePhotoData}
                alt={`${row.fullName} profile photo`}
                className="h-20 w-20 rounded-lg border border-border object-cover"
              />
            </dd>
          </div>
        ) : null}
        {isTeam ? (
          <>
            <DetailItem label="Team name">{row.teamName || "—"}</DetailItem>
            <DetailItem label="Team members">{row.teamMembers || "—"}</DetailItem>
            <DetailItem label="Team size">{row.teamSize} members including owner</DetailItem>
          </>
        ) : null}
        <DetailItem label="Learning level">{labelFor(LEARNING_LEVELS, row.learningLevel)}</DetailItem>
        <DetailItem label="Primary skill">{labelFor(PRIMARY_SKILLS, row.primarySkill)}</DetailItem>
        <DetailItem label="Institute / platform">{row.institute}</DetailItem>
        <DetailItem label="Referral source">
          {row.referralSource ? labelFor(REFERRAL_SOURCES, row.referralSource) : "—"}
        </DetailItem>
        {row.realWorldProblem ? (
          <DetailItem label="Real-world problem / criteria">{row.realWorldProblem}</DetailItem>
        ) : null}
        <DetailItem label="Why they want to join">{row.reason}</DetailItem>
        <DetailItem label="Existing idea">{row.startupIdea || "—"}</DetailItem>
        <DetailItem label="GitHub">
          {row.githubUrl ? (
            <a href={row.githubUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              {row.githubUrl}
            </a>
          ) : (
            "—"
          )}
        </DetailItem>
        <DetailItem label="LinkedIn">
          {row.linkedinUrl ? (
            <a href={row.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              {row.linkedinUrl}
            </a>
          ) : (
            "—"
          )}
        </DetailItem>
        <DetailItem label="Portfolio">
          {row.portfolioUrl ? (
            <a href={row.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              {row.portfolioUrl}
            </a>
          ) : (
            "—"
          )}
        </DetailItem>
        <DetailItem label="Verification link">
          {row.verificationUrl ? (
            <a href={row.verificationUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              Open verification page
            </a>
          ) : (
            "—"
          )}
        </DetailItem>
        <DetailItem label="Photo / email flags">
          Photo uploaded: {row.profilePhotoUploaded ? "Yes" : "No"} · Participant email:{" "}
          {row.emailStatusParticipant ? "Sent" : "Failed"} · Admin email: {row.emailStatusAdmin ? "Sent" : "Failed"}
        </DetailItem>
      </dl>
    </details>
  );
}

function RegistrationTable({ pageData }: { pageData: PaginatedRecords<RegistrationRecord> }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-border bg-[#F7F3EC] text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Participant ID</th>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Contact</th>
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Industry / category</th>
            <th className="px-4 py-3 font-semibold">Location</th>
            <th className="px-4 py-3 font-semibold">Details</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/70">
          {pageData.rows.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-4 py-10 text-center text-sm text-muted-foreground">
                No registrations stored yet. New successful registrations will appear here automatically.
              </td>
            </tr>
          ) : (
            pageData.rows.map((row) => (
              <tr key={row.id} className="align-top">
                <td className="whitespace-nowrap px-4 py-3 text-xs text-muted-foreground">
                  {formatAdminDate(row.createdAt)}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="font-mono text-xs font-semibold text-foreground">{row.participantId}</span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">{row.status}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="block font-semibold text-foreground">{row.fullName}</span>
                  <a href={`mailto:${row.email}`} className="mt-0.5 block text-xs text-primary hover:underline">
                    {row.email}
                  </a>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-foreground">{row.whatsapp}</td>
                <td className="px-4 py-3 text-xs text-foreground">
                  {row.registrationType === "team" ? (
                    <>
                      <span className="block font-medium">Team ({row.teamSize})</span>
                      <span className="block max-w-[160px] truncate text-muted-foreground">{row.teamName}</span>
                    </>
                  ) : (
                    "Solo"
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-foreground">{getIndustryLabel(row.industry)}</td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-foreground">
                  {row.city}, {row.country}
                </td>
                <td className="px-4 py-3">
                  <RegistrationDetails row={row} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SponsorDetails({ row }: { row: SponsorEnquiryRecord }) {
  return (
    <details className="min-w-[220px] max-w-sm">
      <summary className="cursor-pointer text-xs font-semibold text-primary hover:underline">View details</summary>
      <dl className="mt-2 space-y-2 rounded-lg border border-border/70 bg-background p-3">
        <DetailItem label="Role">{row.role || "—"}</DetailItem>
        <DetailItem label="Website">
          {row.website ? (
            <a href={row.website} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              {row.website}
            </a>
          ) : (
            "—"
          )}
        </DetailItem>
        <DetailItem label="Message">{row.message}</DetailItem>
        <DetailItem label="Flags">
          Contact consent: {row.contactConsent ? "Yes" : "No"} · Confirmation email:{" "}
          {row.sponsorConfirmationSent ? "Sent" : "Failed"}
        </DetailItem>
      </dl>
    </details>
  );
}

function SponsorTable({ pageData }: { pageData: PaginatedRecords<SponsorEnquiryRecord> }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-border bg-[#F7F3EC] text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Organization</th>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">Interest</th>
            <th className="px-4 py-3 font-semibold">Budget / tier</th>
            <th className="px-4 py-3 font-semibold">Details</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/70">
          {pageData.rows.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-sm text-muted-foreground">
                No sponsor enquiries stored yet. New enquiries will appear here automatically.
              </td>
            </tr>
          ) : (
            pageData.rows.map((row) => (
              <tr key={row.id} className="align-top">
                <td className="whitespace-nowrap px-4 py-3 text-xs text-muted-foreground">
                  {formatAdminDate(row.createdAt)}
                </td>
                <td className="px-4 py-3 text-xs font-semibold text-foreground">{row.name}</td>
                <td className="px-4 py-3 text-xs text-foreground">{row.organization}</td>
                <td className="px-4 py-3">
                  <a href={`mailto:${row.email}`} className="text-xs text-primary hover:underline">
                    {row.email}
                  </a>
                </td>
                <td className="px-4 py-3 text-xs text-foreground">
                  {labelForSponsorship(SPONSORSHIP_INTERESTS, row.interest)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-foreground">
                  {row.budget ? labelForSponsorship(SPONSORSHIP_BUDGETS, row.budget) : "Prefer to discuss"}
                </td>
                <td className="px-4 py-3">
                  <SponsorDetails row={row} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SetupRequiredView() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F7F3EC] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">
              AIVIZED Launchpad 2027
            </p>
            <h1 className="mt-1.5 font-sans text-2xl font-semibold tracking-[-0.03em] text-foreground">
              Admin dashboard
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-foreground/30"
            >
              View site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <form action="/api/avz/logout" method="post">
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign out
              </button>
            </form>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-amber-950 md:p-8">
          <div className="flex items-start gap-3">
            <Database className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-sans text-2xl font-semibold tracking-[-0.02em]">Neon database not configured</h2>
              <p className="mt-2 text-sm leading-relaxed">
                Add <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">DATABASE_URL</code> to your
                deployment environment so registrations and sponsor enquiries can be stored and viewed here.
              </p>
              <p className="mt-3 text-sm leading-relaxed">
                Once the variable is added and the deployment is refreshed, the database tables are created
                automatically on the first request. No manual SQL is required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default async function AdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const query = await searchParams;
  const errorCode = singleValue(query.error);

  if (!(await isAdminAuthenticated())) {
    return <LoginView errorCode={errorCode} configured={isAdminAuthConfigured()} />;
  }

  if (!isDatabaseConfigured()) {
    return <SetupRequiredView />;
  }

  const tabParam = singleValue(query.tab);
  const activeTab: "registrations" | "sponsors" = tabParam === "sponsors" ? "sponsors" : "registrations";
  const requestedPage = Number.parseInt(singleValue(query.page) ?? "1", 10);

  let stats: AdminStats | null = null;
  let registrationsPage: PaginatedRecords<RegistrationRecord> | null = null;
  let sponsorPage: PaginatedRecords<SponsorEnquiryRecord> | null = null;
  let loadError = "";

  try {
    await ensureDatabaseSchema();
    const [statsResult, pageResult] = await Promise.all([
      getAdminStats(),
      activeTab === "sponsors" ? getSponsorEnquiriesPage(requestedPage) : getRegistrationsPage(requestedPage),
    ]);
    stats = statsResult;
    if (activeTab === "sponsors") sponsorPage = pageResult as PaginatedRecords<SponsorEnquiryRecord>;
    else registrationsPage = pageResult as PaginatedRecords<RegistrationRecord>;
  } catch (error) {
    console.error("Admin dashboard data load failed:", error instanceof Error ? error.message : error);
    loadError = "Could not load data from the Neon database. Check the deployment logs and DATABASE_URL.";
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#F7F3EC] text-foreground">
      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border/80 pb-5">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">
              AIVIZED Launchpad 2027
            </p>
            <h1 className="mt-1.5 font-sans text-2xl font-semibold tracking-[-0.03em] text-foreground md:text-3xl">
              Admin dashboard
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Registrations and sponsor enquiries stored in Neon.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-foreground/30"
            >
              View site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <form action="/api/avz/logout" method="post">
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign out
              </button>
            </form>
          </div>
        </header>

        {loadError ? (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{loadError}</span>
          </div>
        ) : null}

        {stats ? (
          <section className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Summary">
            <div className="rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Registrations
                </p>
                <Users className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-2 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground">
                {stats.registrations}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Successful registration forms stored</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Member seats
                </p>
                <Users className="h-4 w-4 text-accent" aria-hidden="true" />
              </div>
              <p className="mt-2 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground">
                {stats.members}
                <span className="ml-1 text-base font-normal text-muted-foreground">/ {LAUNCHPAD.maxParticipants}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Solo + team members including owners</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Sponsor enquiries
                </p>
                <Handshake className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-2 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground">
                {stats.sponsors}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">All sponsorship enquiries received</p>
            </div>
          </section>
        ) : null}

        <section className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Data tabs" className="flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1">
              <Link
                href="/avz?tab=registrations"
                aria-current={activeTab === "registrations" ? "page" : undefined}
                className={`inline-flex h-9 items-center gap-2 rounded-md px-3 text-xs font-semibold transition-colors ${
                  activeTab === "registrations"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-background hover:text-foreground"
                }`}
              >
                Registrations
                {stats ? <span className="font-mono text-[11px] opacity-75">{stats.registrations}</span> : null}
              </Link>
              <Link
                href="/avz?tab=sponsors"
                aria-current={activeTab === "sponsors" ? "page" : undefined}
                className={`inline-flex h-9 items-center gap-2 rounded-md px-3 text-xs font-semibold transition-colors ${
                  activeTab === "sponsors"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-background hover:text-foreground"
                }`}
              >
                Sponsor enquiries
                {stats ? <span className="font-mono text-[11px] opacity-75">{stats.sponsors}</span> : null}
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/api/avz/export?type=registrations"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-foreground/30"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                All registrations CSV
              </a>
              <a
                href="/api/avz/export?type=sponsors"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-foreground/30"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                All sponsor enquiries CSV
              </a>
            </div>
          </div>

          {loadError ? null : activeTab === "registrations" && registrationsPage ? (
            <div className="mt-4">
              <RegistrationTable pageData={registrationsPage} />
              <div className="mt-3 rounded-xl border border-border bg-card">
                <Pagination
                  page={registrationsPage.page}
                  totalPages={registrationsPage.totalPages}
                  total={registrationsPage.total}
                  pageSize={registrationsPage.pageSize}
                  tab="registrations"
                />
              </div>
            </div>
          ) : activeTab === "sponsors" && sponsorPage ? (
            <div className="mt-4">
              <SponsorTable pageData={sponsorPage} />
              <div className="mt-3 rounded-xl border border-border bg-card">
                <Pagination
                  page={sponsorPage.page}
                  totalPages={sponsorPage.totalPages}
                  total={sponsorPage.total}
                  pageSize={sponsorPage.pageSize}
                  tab="sponsors"
                />
              </div>
            </div>
          ) : null}
        </section>

        <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground">
          Admin sessions expire after 12 hours. Download buttons export every record in the selected table, not just
          the current page.
        </p>
      </div>
    </main>
  );
}
