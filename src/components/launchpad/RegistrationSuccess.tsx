"use client";

import Image from "next/image";
import { AlertCircle, CheckCircle2, ExternalLink, FileText, ImageIcon, RotateCcw } from "lucide-react";
import { ShareLinks } from "@/components/launchpad/ShareLinks";
import { LAUNCHPAD } from "@/data/launchpadData";
import { getIndustryLabel } from "@/lib/launchpad/industries";
import type { LaunchpadRegistrationResult } from "@/lib/launchpad/types";

interface RegistrationSuccessProps {
  data: LaunchpadRegistrationResult;
  onReset: () => void;
}

function downloadBase64(base64: string, mimeType: string, filename: string) {
  const byteCharacters = atob(base64);
  const bytes = new Uint8Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i += 1) {
    bytes[i] = byteCharacters.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function RegistrationSuccess({ data, onReset }: RegistrationSuccessProps) {
  const firstName = data.fullName.split(/\s+/)[0] || data.fullName;
  const cardDataUrl = `data:image/png;base64,${data.cardPngBase64}`;
  const participantEmailSent = data.emailStatus.participant;
  const adminEmailSent = data.emailStatus.admin;
  const isTeam = data.registrationType === "team";
  const teamSize = data.teamMembers.length + 1;
  const industryLabel = getIndustryLabel(data.industry);

  return (
    <div className="rounded-xl border border-border/80 bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-md border border-accent/30 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Registration confirmed
        </span>
        <span className="rounded-md border border-border px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-foreground">
          {data.participantId}
        </span>
      </div>

      <h3 className="mt-5 font-sans text-2xl font-semibold tracking-[-0.02em] text-foreground">
        {isTeam ? "Your team owner card is ready" : "Your participant card is ready"}, {firstName}.
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {isTeam ? (
          <>
            You are registered as the <span className="font-medium text-foreground">team owner</span> of{" "}
            <span className="font-medium text-foreground">{data.teamName}</span> ({teamSize} members). Your card and
            verified participant link are for <span className="font-medium text-foreground">{LAUNCHPAD.name}</span>.
            Only the team owner receives a card; teammate names are shown on it.
          </>
        ) : (
          <>
            You are registered as a <span className="font-medium text-foreground">solo participant</span>. Download
            and share your card now. Your card and verified participant link are for{" "}
            <span className="font-medium text-foreground">{LAUNCHPAD.name}</span>.
          </>
        )}
      </p>

      <div className="mt-4 rounded-lg border border-border/80 bg-background p-3.5 text-xs leading-relaxed text-muted-foreground">
        <p>
          <span className="font-semibold uppercase tracking-[0.12em] text-foreground/60">
            Industry / category:
          </span>{" "}
          <span className="text-foreground">{industryLabel}</span>
        </p>
        {data.realWorldProblem ? (
          <p className="mt-2">
            <span className="font-semibold uppercase tracking-[0.12em] text-foreground/60">
              Real-world problem / criteria:
            </span>{" "}
            <span className="whitespace-pre-wrap text-foreground">{data.realWorldProblem}</span>
          </p>
        ) : null}
      </div>

      {isTeam ? (
        <div className="mt-4 rounded-lg border border-border/80 bg-background p-3.5 text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold uppercase tracking-[0.12em] text-foreground/60">Team members:</span>{" "}
          <span className="text-foreground">{data.fullName} (owner)</span>
          {data.teamMembers.map((member) => (
            <span key={member}> · {member}</span>
          ))}
        </div>
      ) : null}

      <div className="mt-6 overflow-hidden rounded-lg border border-border/80 bg-background">
        <Image
          src={cardDataUrl}
          alt={`${LAUNCHPAD.name} participant card for ${data.fullName}`}
          width={1200}
          height={750}
          unoptimized
          decoding="async"
          className="h-auto w-full"
        />
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => downloadBase64(data.cardPngBase64, "image/png", `${data.fileNameBase}.png`)}
          className="btn-primary w-full px-4 py-3 text-sm"
        >
          <ImageIcon className="h-4 w-4" />
          Download PNG
        </button>
        <button
          type="button"
          onClick={() => downloadBase64(data.cardPdfBase64, "application/pdf", `${data.fileNameBase}.pdf`)}
          className="btn-secondary w-full px-4 py-3 text-sm"
        >
          <FileText className="h-4 w-4" />
          Download PDF
        </button>
      </div>

      <div
        className="mt-4 rounded-lg border border-border/80 bg-background p-4 text-sm"
        role="status"
      >
        {participantEmailSent ? (
          <p className="flex items-start gap-2 leading-relaxed text-foreground">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>
              Your confirmation email has been sent to <strong className="break-all">{data.email}</strong>. If it
              does not arrive within a few minutes, check your spam or promotions folder.
              {!adminEmailSent ? (
                <span className="mt-1 block text-xs text-muted-foreground">
                  Our team notification did not go through — please keep your downloaded copy or email{" "}
                  {LAUNCHPAD.adminEmail} if you need help.
                </span>
              ) : null}
            </span>
          </p>
        ) : (
          <p className="flex items-start gap-2 leading-relaxed text-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              We could not send your confirmation email automatically. Download your card above now, then email{" "}
              <a href={`mailto:${LAUNCHPAD.adminEmail}`} className="font-medium text-primary underline underline-offset-2">
                {LAUNCHPAD.adminEmail}
              </a>{" "}
              from <strong className="break-all">{data.email}</strong> so we can resend it.
              {!adminEmailSent ? (
                <span className="mt-1 block text-xs text-muted-foreground">
                  Our team notification also did not go through, so please contact us directly.
                </span>
              ) : null}
            </span>
          </p>
        )}
      </div>

      <div className="mt-6">
        <ShareLinks verificationUrl={data.verificationUrl} shareUrl={data.shareUrl} />
      </div>

      <div className="mt-5 flex flex-col gap-2 border-t border-border/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={data.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
        >
          Open verified participant page
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Register another participant
        </button>
      </div>
    </div>
  );
}
