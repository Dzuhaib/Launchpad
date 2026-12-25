import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ShareLinks } from "@/components/launchpad/ShareLinks";
import { LAUNCHPAD } from "@/data/launchpadData";
import { getIndustryLabel } from "@/lib/launchpad/industries";
import { shortenLaunchpadUrl } from "@/lib/launchpad/shorten";
import {
  buildVerificationUrl,
  getLaunchpadSiteUrl,
  verifyLaunchpadToken,
} from "@/lib/launchpad/tokens";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Participant Verification",
  description: "Verify a participant card issued for AIVIZED AI Launchpad 2027.",
  robots: { index: false, follow: false },
};

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "AV";
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join("").toUpperCase();
  return `${Array.from(words[0])[0] ?? ""}${Array.from(words[words.length - 1])[0] ?? ""}`.toUpperCase();
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ participantId: string }>;
  searchParams: Promise<{ t?: string | string[] }>;
}) {
  const { participantId } = await params;
  const query = await searchParams;
  const token = typeof query.t === "string" ? query.t : "";
  const payload = token ? verifyLaunchpadToken(token) : null;
  const normalizedId = String(participantId || "").trim().toUpperCase();
  const verified = payload && payload.sub.toUpperCase() === normalizedId ? payload : null;
  const isTeam = verified?.registrationType === "team";
  const teamSize = verified?.teamSize || (verified?.teamName ? 2 : 1);
  const industryLabel = verified?.industry ? getIndustryLabel(verified.industry) : "";
  const shareVerificationUrl = verified
    ? await shortenLaunchpadUrl(buildVerificationUrl(verified.sub, token))
    : "";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="bg-background pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="container-narrow">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to AI Launchpad 2027
            </Link>

            {verified ? (
              <>
                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified registration
                </div>
                <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.7rem]">
                  {isTeam ? "This team owner is registered." : "This participant is registered."}
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  The {isTeam ? "team owner " : ""}participant card for this link was issued by AIVIZED for{" "}
                  {LAUNCHPAD.name}. Only public registration details are shown here.
                </p>

                <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-[var(--shadow-lift)]">
                  <div className="flex flex-col gap-6 bg-[#112B24] p-6 text-[#F8F3EA] sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#BE5A38] font-serif text-2xl font-semibold text-[#F8F3EA]">
                        {getInitials(verified.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#D9C9B7]">
                          {isTeam ? "Team owner" : "Participant"}
                        </p>
                        <h2 className="mt-1 break-words font-serif text-2xl font-semibold leading-tight text-[#F8F3EA]">
                          {verified.name}
                        </h2>
                        <p className="mt-1 text-sm text-[#C8B8A7]">{LAUNCHPAD.name}</p>
                      </div>
                    </div>
                    <div className="shrink-0 rounded-2xl bg-[#F5EFE4] px-4 py-2.5">
                      <Image
                        src="/logo/logo.png"
                        alt="AIVIZED"
                        width={600}
                        height={200}
                        sizes="128px"
                        loading="lazy"
                        decoding="async"
                        className="h-8 w-auto"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/55">
                        Participant ID
                      </p>
                      <p className="mt-1.5 font-mono text-lg font-semibold tracking-wide text-foreground">
                        {verified.sub}
                      </p>
                    </div>
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/55">
                        Registration type
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-foreground">
                        {isTeam ? "Team owner" : "Solo participant"}
                      </p>
                    </div>
                    {industryLabel ? (
                      <div>
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/55">
                          Industry / category
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-foreground">{industryLabel}</p>
                      </div>
                    ) : null}
                    <div>
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/55">
                        Status
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                        <BadgeCheck className="h-4 w-4" />
                        {verified.status}
                      </p>
                    </div>
                    {isTeam ? (
                      <>
                        <div>
                          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/55">
                            Team name
                          </p>
                          <p className="mt-1.5 break-words text-sm font-semibold text-foreground">
                            {verified.teamName || "—"}
                          </p>
                        </div>
                        <div>
                          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/55">
                            Team size
                          </p>
                          <p className="mt-1.5 text-sm font-medium text-foreground">
                            {teamSize} members including the owner
                          </p>
                        </div>
                      </>
                    ) : null}
                    <div className="sm:col-span-2">
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-foreground/55">
                        Program
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-foreground">
                        {verified.program} — {LAUNCHPAD.cardTagline}
                      </p>
                    </div>
                    <div className="sm:col-span-2 rounded-xl border border-accent/20 bg-accent/5 p-3.5">
                      <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        This page verifies a registration record signed by AIVIZED. It is not an accredited
                        academic qualification, a government credential, or a guarantee of investment, employment,
                        or partnership.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
                  <ShareLinks
                    verificationUrl={shareVerificationUrl}
                    shareUrl={`${getLaunchpadSiteUrl()}/`}
                  />
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href="/#register" className="btn-primary px-6 py-3.5 text-sm">
                    Register for AI Launchpad 2027
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/" className="btn-secondary bg-card px-6 py-3.5 text-sm">
                    Explore the program
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-destructive/25 bg-destructive/5 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Verification unavailable
                </div>
                <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.7rem]">
                  We couldn&apos;t verify this participant link.
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  The link may be incomplete, altered, or copied incorrectly. If you registered for the
                  Launchpad and need help with your card or verification link, contact{" "}
                  <a
                    href={`mailto:${LAUNCHPAD.adminEmail}`}
                    className="font-medium text-primary underline underline-offset-2"
                  >
                    {LAUNCHPAD.adminEmail}
                  </a>{" "}
                  from the email address you used to register.
                </p>
                <div className="mt-8 rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    If you received a card with a QR code or link, try scanning the QR code again or opening the
                    full link from your confirmation email. Do not edit any part of the link.
                  </p>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/#register" className="btn-primary px-6 py-3.5 text-sm">
                    Register for AI Launchpad 2027
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/" className="btn-secondary bg-card px-6 py-3.5 text-sm">
                    Back to the Launchpad
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
