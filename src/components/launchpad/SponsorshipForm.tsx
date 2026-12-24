"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";
import {
  SPONSORSHIP_BUDGETS,
  SPONSORSHIP_INTERESTS,
} from "@/lib/launchpad/sponsorship";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";
const inputClass =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/55 focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10 aria-[invalid=true]:border-destructive";
const helperClass = "mt-1.5 text-xs leading-relaxed text-muted-foreground";

function resetTurnstile() {
  if (typeof window === "undefined") return;
  (window as unknown as { turnstile?: { reset?: () => void } }).turnstile?.reset?.();
}

interface SponsorshipFormProps {
  budget: string;
  onBudgetChange: (budget: string) => void;
}

export function SponsorshipForm({ budget, onBudgetChange }: SponsorshipFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<string | undefined>();
  const [submittedName, setSubmittedName] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setError("");
    setErrorField(undefined);
    setStatus("submitting");

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      organization: String(formData.get("organization") ?? ""),
      role: String(formData.get("role") ?? ""),
      website: String(formData.get("website") ?? ""),
      interest: String(formData.get("interest") ?? ""),
      budget,
      message: String(formData.get("message") ?? ""),
      contactConsent: formData.get("contactConsent") === "on",
      turnstileToken: String(formData.get("cf-turnstile-response") ?? ""),
      lp_hp_sponsor: String(formData.get("lp_hp_sponsor") ?? ""),
    };

    try {
      const res = await fetch("/api/launchpad/sponsor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        field?: string;
        sponsorConfirmation?: boolean;
      };

      if (!res.ok || !result.ok) {
        setError(result.error || "We could not send your enquiry. Please try again.");
        setErrorField(result.field);
        resetTurnstile();
        setStatus("idle");
        return;
      }

      resetTurnstile();
      form.reset();
      onBudgetChange("discuss");
      setConfirmationSent(result.sponsorConfirmation === true);
      setSubmittedName(payload.name.split(/\s+/)[0] || payload.name);
      setStatus("idle");
    } catch {
      setError("Network error. Please check your connection and try again.");
      resetTurnstile();
      setStatus("idle");
    }
  };

  if (submittedName) {
    return (
      <div className="rounded-xl border border-border/80 bg-card p-6 text-foreground sm:p-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-sans text-2xl font-semibold tracking-[-0.02em] text-foreground">
          Thank you, {submittedName}. Your enquiry is on its way.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Our team has received your sponsorship enquiry and will reply by email, usually within two business days.
          {confirmationSent ? " We have also sent a confirmation to the email address you provided." : ""}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          This is an enquiry only — no payment has been requested or taken.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedName("")}
          className="mt-6 inline-flex items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/30"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border/80 bg-card p-5 text-foreground sm:p-7">
      <div className="mb-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">
          Sponsorship enquiry
        </p>
        <h3 className="mt-2 font-sans text-xl font-semibold tracking-[-0.02em] text-foreground">
          Tell us what you have in mind.
        </h3>
      </div>

      {error ? (
        <div
          id="sponsor-form-error"
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3.5 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="sponsor-name" className={labelClass}>
              Full name <span className="text-primary">*</span>
            </label>
            <input
              id="sponsor-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
              placeholder="Ayesha Khan"
              aria-invalid={errorField === "name" ? true : undefined}
              aria-describedby={errorField === "name" ? "sponsor-form-error" : undefined}
              className={inputClass}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="sponsor-email" className={labelClass}>
              Work email <span className="text-primary">*</span>
            </label>
            <input
              id="sponsor-email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              placeholder="you@company.com"
              aria-invalid={errorField === "email" ? true : undefined}
              aria-describedby={errorField === "email" ? "sponsor-form-error" : undefined}
              className={inputClass}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="sponsor-organization" className={labelClass}>
              Organization <span className="text-primary">*</span>
            </label>
            <input
              id="sponsor-organization"
              name="organization"
              type="text"
              required
              minLength={2}
              maxLength={120}
              autoComplete="organization"
              placeholder="Company, foundation, or community"
              aria-invalid={errorField === "organization" ? true : undefined}
              aria-describedby={errorField === "organization" ? "sponsor-form-error" : undefined}
              className={inputClass}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor="sponsor-role" className={labelClass}>
              Your role <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <input
              id="sponsor-role"
              name="role"
              type="text"
              maxLength={100}
              autoComplete="organization-title"
              placeholder="Founder, Partnerships, Community..."
              className={inputClass}
            />
          </div>
          <div className="min-w-0 md:col-span-2">
            <label htmlFor="sponsor-website" className={labelClass}>
              Website <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <input
              id="sponsor-website"
              name="website"
              type="url"
              maxLength={300}
              autoComplete="url"
              placeholder="https://yourcompany.com"
              aria-invalid={errorField === "website" ? true : undefined}
              aria-describedby={errorField === "website" ? "sponsor-form-error" : undefined}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-4 border-t border-border/60 pt-5 md:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="sponsor-interest" className={labelClass}>
              How would you like to sponsor? <span className="text-primary">*</span>
            </label>
            <select
              id="sponsor-interest"
              name="interest"
              required
              defaultValue=""
              aria-invalid={errorField === "interest" ? true : undefined}
              aria-describedby={errorField === "interest" ? "sponsor-form-error" : undefined}
              className={inputClass}
            >
              <option value="" disabled>
                Select an option
              </option>
              {SPONSORSHIP_INTERESTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-0">
            <label htmlFor="sponsor-budget" className={labelClass}>
              Sponsorship tier <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <select
              id="sponsor-budget"
              name="budget"
              value={budget}
              onChange={(event) => onBudgetChange(event.target.value)}
              className={inputClass}
            >
              {SPONSORSHIP_BUDGETS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className={helperClass}>In-kind and custom support are welcome too.</p>
          </div>
        </div>

        <div>
          <label htmlFor="sponsor-message" className={labelClass}>
            Tell us about your interest <span className="text-primary">*</span>
          </label>
          <textarea
            id="sponsor-message"
            name="message"
            required
            minLength={20}
            maxLength={2000}
            rows={5}
            placeholder="What kind of support do you have in mind? Share any goals, timelines, or ideas you want to explore."
            aria-invalid={errorField === "message" ? true : undefined}
            aria-describedby={errorField === "message" ? "sponsor-form-error" : "sponsor-message-help"}
            className={`${inputClass} min-h-[132px] resize-y`}
          />
          <p id="sponsor-message-help" className={helperClass}>
            A few sentences is enough (20–2000 characters).
          </p>
        </div>

        <div className="flex items-start gap-3 border-t border-border/60 pt-5">
          <input
            id="sponsor-consent"
            name="contactConsent"
            type="checkbox"
            required
            aria-invalid={errorField === "contactConsent" ? true : undefined}
            aria-describedby={errorField === "contactConsent" ? "sponsor-form-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
          />
          <label htmlFor="sponsor-consent" className="text-sm leading-relaxed text-muted-foreground">
            I agree that AIVIZED may contact me about this sponsorship enquiry.{" "}
            <a href="/privacy-policy" className="font-medium text-foreground underline underline-offset-2">
              Privacy Policy
            </a>{" "}
            <span className="text-primary">*</span>
          </label>
        </div>

        {TURNSTILE_SITE_KEY ? (
          <div>
            <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
            <p className={helperClass}>Protected by Cloudflare Turnstile.</p>
          </div>
        ) : null}

        <div className="hidden" aria-hidden="true">
          <label htmlFor="lp_hp_sponsor">Company website</label>
          <input
            id="lp_hp_sponsor"
            name="lp_hp_sponsor"
            type="text"
            tabIndex={-1}
            autoComplete="new-password"
            defaultValue=""
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending your enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send sponsorship enquiry
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          No payment details requested · Enquiries answered by email
        </p>
      </div>
    </form>
  );
}
