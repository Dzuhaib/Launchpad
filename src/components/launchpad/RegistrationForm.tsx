"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, Loader2, Plus, ShieldCheck, Upload, User, Users, X } from "lucide-react";
import { RegistrationFormSkeleton } from "@/components/launchpad/RegistrationFormSkeleton";
import { RegistrationSuccess } from "@/components/launchpad/RegistrationSuccess";
import {
  INDUSTRIES,
  LEARNING_LEVELS,
  OPEN_INNOVATION_VALUE,
  PRIMARY_SKILLS,
  REFERRAL_SOURCES,
  TEAM_LIMITS,
} from "@/data/launchpadData";
import type { LaunchpadRegistrationResult } from "@/lib/launchpad/types";
import {
  getFirstValidationError,
  launchpadRegistrationSchema,
} from "@/lib/launchpad/validation";

const STORAGE_KEY = "avz_launchpad_registration_v1";
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";
const inputClass =
  "w-full rounded-lg border border-border bg-background px-3.5 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/55 focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10 aria-[invalid=true]:border-destructive sm:py-2.5 sm:text-sm";
const helperClass = "mt-1.5 text-xs leading-relaxed text-muted-foreground";

const fieldIdMap: Record<string, string> = {
  teamName: "teamName",
  teamMembers: "teamMember-0",
  fullName: "fullName",
  email: "email",
  whatsapp: "whatsapp",
  city: "city",
  country: "country",
  institute: "institute",
  learningLevel: "learningLevel",
  primarySkill: "primarySkill",
  industry: "industry",
  realWorldProblem: "realWorldProblem",
  githubUrl: "githubUrl",
  linkedinUrl: "linkedinUrl",
  portfolioUrl: "portfolioUrl",
  reason: "reason",
  startupIdea: "startupIdea",
  referralSource: "referralSource",
  profilePhoto: "profilePhoto",
  rulesAccepted: "rulesAccepted",
};

function focusField(field?: string) {
  if (!field || typeof document === "undefined") return;
  const element =
    (document.getElementById(fieldIdMap[field] ?? field) as HTMLElement | null) ??
    (document.querySelector(`[name="${field}"]`) as HTMLElement | null);
  if (!element) return;
  element.focus({ preventScroll: true });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
}

const REGISTRATION_TYPES = [
  { value: "solo", title: "Solo", description: "Just me", icon: User },
  { value: "team", title: "Team", description: `2–${TEAM_LIMITS.maxSize} members`, icon: Users },
] as const;

function resetTurnstile() {
  if (typeof window === "undefined") return;
  (window as unknown as { turnstile?: { reset?: () => void } }).turnstile?.reset?.();
}

function readStoredRegistration(): LaunchpadRegistrationResult | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LaunchpadRegistrationResult>;
    if (
      parsed &&
      typeof parsed.participantId === "string" &&
      typeof parsed.fullName === "string" &&
      typeof parsed.email === "string" &&
      (parsed.registrationType === "solo" || parsed.registrationType === "team") &&
      typeof parsed.teamName === "string" &&
      Array.isArray(parsed.teamMembers) &&
      parsed.teamMembers.every((member) => typeof member === "string") &&
      (parsed.industry === undefined || typeof parsed.industry === "string") &&
      (parsed.realWorldProblem === undefined || typeof parsed.realWorldProblem === "string") &&
      typeof parsed.verificationUrl === "string" &&
      typeof parsed.shareUrl === "string" &&
      typeof parsed.fileNameBase === "string" &&
      typeof parsed.cardPngBase64 === "string" &&
      typeof parsed.cardPdfBase64 === "string" &&
      parsed.emailStatus &&
      typeof parsed.emailStatus.participant === "boolean" &&
      typeof parsed.emailStatus.admin === "boolean"
    ) {
      return {
        ...parsed,
        industry: parsed.industry ?? "",
        realWorldProblem: parsed.realWorldProblem ?? "",
      } as LaunchpadRegistrationResult;
    }
  } catch {
    return null;
  }
  return null;
}

export function RegistrationForm() {
  const [hydrated, setHydrated] = useState(false);
  const [registration, setRegistration] = useState<LaunchpadRegistrationResult | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<string | undefined>();
  const [photoError, setPhotoError] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [registrationType, setRegistrationType] = useState<"solo" | "team">("solo");
  const [teamName, setTeamName] = useState("");
  const [teamMembers, setTeamMembers] = useState<string[]>([""]);
  const [industry, setIndustry] = useState("");
  const [realWorldProblem, setRealWorldProblem] = useState("");
  const photoInputRef = useRef<HTMLInputElement>(null);
  const isTeam = registrationType === "team";
  const isOpenInnovation = industry === OPEN_INNOVATION_VALUE;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = readStoredRegistration();
      if (stored) setRegistration(stored);
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const updateTeamMember = (index: number, value: string) => {
    setTeamMembers((current) => current.map((member, memberIndex) => (memberIndex === index ? value : member)));
  };

  const addTeamMember = () => {
    setTeamMembers((current) =>
      current.length < TEAM_LIMITS.maxTeammates ? [...current, ""] : current,
    );
  };

  const removeTeamMember = (index: number) => {
    setTeamMembers((current) => (current.length > 1 ? current.filter((_, memberIndex) => memberIndex !== index) : current));
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setPhotoError("");

    if (!file || file.size === 0) {
      setPhotoPreview(null);
      setPhotoName("");
      return;
    }
    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError("Please upload a JPG, PNG, or WebP photo.");
      event.target.value = "";
      setPhotoPreview(null);
      setPhotoName("");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("Profile photo must be 3 MB or smaller.");
      event.target.value = "";
      setPhotoPreview(null);
      setPhotoName("");
      return;
    }

    setPhotoName(file.name);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const clearPhoto = () => {
    if (photoInputRef.current) photoInputRef.current.value = "";
    setPhotoPreview(null);
    setPhotoName("");
    setPhotoError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setError("");
    setErrorField(undefined);
    setPhotoError("");

    const photo = formData.get("profilePhoto");
    if (photo && typeof photo !== "string" && photo.size > 0) {
      if (!ALLOWED_PHOTO_TYPES.includes(photo.type)) {
        setPhotoError("Please upload a JPG, PNG, or WebP photo.");
        return;
      }
      if (photo.size > MAX_PHOTO_BYTES) {
        setPhotoError("Profile photo must be 3 MB or smaller.");
        return;
      }
    } else if (photo && typeof photo !== "string" && photo.size === 0) {
      formData.delete("profilePhoto");
    }

    const clientValidation = launchpadRegistrationSchema.safeParse({
      registrationType,
      teamName: isTeam ? String(formData.get("teamName") ?? "") : "",
      teamMembers: isTeam
        ? formData.getAll("teamMembers").filter((value): value is string => typeof value === "string")
        : [],
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      whatsapp: String(formData.get("whatsapp") ?? ""),
      learningLevel: String(formData.get("learningLevel") ?? ""),
      primarySkill: String(formData.get("primarySkill") ?? ""),
      industry,
      realWorldProblem: isOpenInnovation ? realWorldProblem : "",
      institute: String(formData.get("institute") ?? ""),
      city: String(formData.get("city") ?? ""),
      country: String(formData.get("country") ?? ""),
      reason: String(formData.get("reason") ?? ""),
      githubUrl: String(formData.get("githubUrl") ?? ""),
      linkedinUrl: String(formData.get("linkedinUrl") ?? ""),
      portfolioUrl: String(formData.get("portfolioUrl") ?? ""),
      startupIdea: String(formData.get("startupIdea") ?? ""),
      referralSource: String(formData.get("referralSource") ?? ""),
      rulesAccepted: ["on", "true", "1"].includes(String(formData.get("rulesAccepted") ?? "").toLowerCase()),
    });

    if (!clientValidation.success) {
      const { error: validationError, field } = getFirstValidationError(clientValidation.error);
      setError(validationError);
      setErrorField(field);
      focusField(field);
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/launchpad/register", {
        method: "POST",
        body: formData,
      });
      const result = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        field?: string;
        registration?: LaunchpadRegistrationResult;
      };

      if (!res.ok || !result.ok || !result.registration) {
        const message =
          result.error || "We could not complete your registration. Please check your details and try again.";
        setError(message);
        setErrorField(result.field);
        if (result.field === "profilePhoto") setPhotoError(message);
        else focusField(result.field);
        resetTurnstile();
        setStatus("idle");
        return;
      }

      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result.registration));
      } catch {
        // The card is still rendered for this session; email carries the backup copy.
      }

      resetTurnstile();
      form.reset();
      setPhotoPreview(null);
      setPhotoName("");
      setRegistrationType("solo");
      setTeamName("");
      setTeamMembers([""]);
      setIndustry("");
      setRealWorldProblem("");
      setPhotoError("");
      setError("");
      setErrorField(undefined);
      setStatus("idle");
      setRegistration(result.registration);
    } catch {
      setError("Network error. Please check your connection and try again.");
      resetTurnstile();
      setStatus("idle");
    }
  };

  const handleReset = () => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
    setRegistration(null);
    setError("");
    setErrorField(undefined);
    setPhotoError("");
    setPhotoPreview(null);
    setPhotoName("");
    setRegistrationType("solo");
    setTeamName("");
    setTeamMembers([""]);
    setIndustry("");
    setRealWorldProblem("");
    setStatus("idle");
  };

  if (!hydrated) {
    return <RegistrationFormSkeleton />;
  }

  if (registration) {
    return <RegistrationSuccess data={registration} onReset={handleReset} />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-border/80 bg-card p-4 text-foreground sm:p-7"
    >
      <div className="mb-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">Free registration</p>
        <h3 className="mt-2 font-sans text-xl font-semibold tracking-[-0.02em] text-foreground">
          Claim your participant card
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Fill in your details. Your card is generated instantly and emailed to you.
        </p>
      </div>

      {error ? (
        <div
          id="launchpad-registration-error"
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3.5 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="space-y-5">
        <fieldset>
          <legend className="mb-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            Registering as
          </legend>
          <div className="grid grid-cols-1 gap-2 rounded-lg border border-border/80 p-1 min-[420px]:grid-cols-2">
            {REGISTRATION_TYPES.map((option) => {
              const Icon = option.icon;
              const active = registrationType === option.value;
              return (
                <label
                  key={option.value}
                  className={`relative flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-colors focus-within:ring-2 focus-within:ring-foreground/10 ${
                    active
                      ? "border-foreground/30 bg-background"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <input
                    type="radio"
                    name="registrationType"
                    value={option.value}
                    checked={active}
                    onChange={() => setRegistrationType(option.value)}
                    className="sr-only"
                  />
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                      active ? "bg-foreground text-background" : "border border-border text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-sm font-semibold ${active ? "text-foreground" : ""}`}>
                      {option.title}
                    </span>
                    <span className="block text-[11px] text-muted-foreground">{option.description}</span>
                  </span>
                  {active ? (
                    <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  ) : null}
                </label>
              );
            })}
          </div>
          <p className={helperClass}>
            {isTeam
              ? "You are the team owner. Only the owner receives the card and can upload a photo."
              : "You will receive your own participant card."}
          </p>
        </fieldset>

        {isTeam ? (
          <div className="rounded-lg border border-border/80 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground">
                <Users className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">Team details</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Add a team name and 1–{TEAM_LIMITS.maxTeammates} teammates. Total team size:{" "}
                  {TEAM_LIMITS.minSize}–{TEAM_LIMITS.maxSize}, including you.
                </p>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="teamName" className={labelClass}>
                Team name <span className="text-primary">*</span>
              </label>
              <input
                id="teamName"
                name="teamName"
                type="text"
                required
                minLength={2}
                maxLength={70}
                value={teamName}
                onChange={(event) => setTeamName(event.target.value)}
                placeholder="e.g. Pixel Pioneers"
                autoComplete="organization"
                aria-invalid={errorField === "teamName" ? true : undefined}
                aria-describedby={errorField === "teamName" ? "launchpad-registration-error" : undefined}
                className={inputClass}
              />
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={labelClass}>Teammates <span className="text-primary">*</span></p>
                <span className="mb-1.5 rounded-full border border-border/70 bg-card px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                  {teamMembers.length + 1} of {TEAM_LIMITS.maxSize} members
                </span>
              </div>
              <div className="space-y-2.5">
                {teamMembers.map((member, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <label htmlFor={`teamMember-${index}`} className="sr-only">
                        Teammate {index + 1} full name
                      </label>
                      <input
                        id={`teamMember-${index}`}
                        name="teamMembers"
                        type="text"
                        required={isTeam}
                        minLength={2}
                        maxLength={70}
                        value={member}
                        onChange={(event) => updateTeamMember(index, event.target.value)}
                        placeholder={`Teammate ${index + 1} full name`}
                        autoComplete="off"
                        aria-invalid={errorField === "teamMembers" ? true : undefined}
                        aria-describedby={errorField === "teamMembers" ? "launchpad-registration-error" : undefined}
                        className={inputClass}
                      />
                    </div>
                    {teamMembers.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => removeTeamMember(index)}
                        aria-label={`Remove teammate ${index + 1}`}
                        className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive sm:h-[42px] sm:w-[42px]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
              {teamMembers.length < TEAM_LIMITS.maxTeammates ? (
                <button
                  type="button"
                  onClick={addTeamMember}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add another teammate
                </button>
              ) : (
                <p className={helperClass}>
                  Maximum team size reached ({TEAM_LIMITS.maxSize} members including you).
                </p>
              )}
            </div>
          </div>
        ) : null}

        <div>
          <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            About you
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="fullName" className={labelClass}>
                {isTeam ? "Your full name (team owner)" : "Full name"} <span className="text-primary">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                minLength={2}
                maxLength={70}
                autoComplete="name"
                placeholder="Ayesha Khan"
                aria-invalid={errorField === "fullName" ? true : undefined}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="email" className={labelClass}>
                Email address <span className="text-primary">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={errorField === "email" ? true : undefined}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="whatsapp" className={labelClass}>
                WhatsApp number <span className="text-primary">*</span>
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                required
                minLength={7}
                maxLength={20}
                autoComplete="tel"
                placeholder="+92 300 1234567"
                aria-invalid={errorField === "whatsapp" ? true : undefined}
                className={inputClass}
              />
              <p className={helperClass}>Include your country code.</p>
            </div>
            <div className="min-w-0">
              <label htmlFor="city" className={labelClass}>
                City <span className="text-primary">*</span>
              </label>
              <input
                id="city"
                name="city"
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="address-level2"
                placeholder="Karachi"
                aria-invalid={errorField === "city" ? true : undefined}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="country" className={labelClass}>
                Country <span className="text-primary">*</span>
              </label>
              <input
                id="country"
                name="country"
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="country-name"
                placeholder="Pakistan"
                aria-invalid={errorField === "country" ? true : undefined}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="institute" className={labelClass}>
                Institute or learning platform <span className="text-primary">*</span>
              </label>
              <input
                id="institute"
                name="institute"
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="University, GIAIC, online course..."
                aria-invalid={errorField === "institute" ? true : undefined}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="learningLevel" className={labelClass}>
                Current learning level <span className="text-primary">*</span>
              </label>
              <select
                id="learningLevel"
                name="learningLevel"
                required
                defaultValue=""
                aria-invalid={errorField === "learningLevel" ? true : undefined}
                className={inputClass}
              >
                <option value="" disabled>
                  Select your level
                </option>
                {LEARNING_LEVELS.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="primarySkill" className={labelClass}>
                Primary technical skill <span className="text-primary">*</span>
              </label>
              <select
                id="primarySkill"
                name="primarySkill"
                required
                defaultValue=""
                aria-invalid={errorField === "primarySkill" ? true : undefined}
                className={inputClass}
              >
                <option value="" disabled>
                  Select your skill
                </option>
                {PRIMARY_SKILLS.map((skill) => (
                  <option key={skill.value} value={skill.value}>
                    {skill.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 pt-5">
          <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            Industry / category
          </p>
          <div className="space-y-4">
            <div>
              <label htmlFor="industry" className={labelClass}>
                Which industry or category do you want to work in? <span className="text-primary">*</span>
              </label>
              <select
                id="industry"
                name="industry"
                required
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
                aria-invalid={errorField === "industry" ? true : undefined}
                aria-describedby={errorField === "industry" ? "launchpad-registration-error" : undefined}
                className={inputClass}
              >
                <option value="" disabled>
                  Select an industry or category
                </option>
                {INDUSTRIES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <p className={helperClass}>
                Pick the area you want to build for. Choose Open Innovation if your real-world problem does not fit
                one industry.
              </p>
            </div>

            {isOpenInnovation ? (
              <div>
                <label htmlFor="realWorldProblem" className={labelClass}>
                  Real-world problem or criteria you want to work on <span className="text-primary">*</span>
                </label>
                <textarea
                  id="realWorldProblem"
                  name="realWorldProblem"
                  required
                  minLength={20}
                  maxLength={600}
                  rows={4}
                  value={realWorldProblem}
                  onChange={(event) => setRealWorldProblem(event.target.value)}
                  placeholder="e.g. Help small clinics reduce missed appointments with automated follow-ups and clearer scheduling."
                  aria-invalid={errorField === "realWorldProblem" ? true : undefined}
                  aria-describedby={errorField === "realWorldProblem" ? "launchpad-registration-error" : "realWorldProblem-help"}
                  className={`${inputClass} min-h-[112px] resize-y`}
                />
                <p id="realWorldProblem-help" className={helperClass}>
                  Describe the problem, who it affects, and the criteria or outcome you want to work toward
                  (20–600 characters).
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="border-t border-border/60 pt-5">
          <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            Optional links
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="min-w-0">
              <label htmlFor="githubUrl" className={labelClass}>
                GitHub profile
              </label>
              <input
                id="githubUrl"
                name="githubUrl"
                type="url"
                maxLength={300}
                placeholder="https://github.com/you"
                aria-invalid={errorField === "githubUrl" ? true : undefined}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="linkedinUrl" className={labelClass}>
                LinkedIn profile
              </label>
              <input
                id="linkedinUrl"
                name="linkedinUrl"
                type="url"
                maxLength={300}
                placeholder="https://linkedin.com/in/you"
                aria-invalid={errorField === "linkedinUrl" ? true : undefined}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="portfolioUrl" className={labelClass}>
                Portfolio or website
              </label>
              <input
                id="portfolioUrl"
                name="portfolioUrl"
                type="url"
                maxLength={300}
                placeholder="https://yourwork.com"
                aria-invalid={errorField === "portfolioUrl" ? true : undefined}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 pt-5">
          <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            Your goals &amp; card
          </p>
          <div className="space-y-4">
            <div>
              <label htmlFor="reason" className={labelClass}>
                Why do you want to join? <span className="text-primary">*</span>
              </label>
              <textarea
                id="reason"
                name="reason"
                required
                minLength={20}
                maxLength={1000}
                rows={4}
                placeholder="Tell us what you want to learn, build, or validate in the Launchpad."
                className={`${inputClass} min-h-[112px] resize-y`}
                aria-describedby={errorField === "reason" ? "launchpad-registration-error" : undefined}
              />
              <p className={helperClass}>A few sentences is enough (20–1000 characters).</p>
            </div>
            <div>
              <label htmlFor="startupIdea" className={labelClass}>
                Existing product or startup idea <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <textarea
                id="startupIdea"
                name="startupIdea"
                maxLength={600}
                rows={3}
                placeholder="No idea yet? That is fine — tell us about a problem you would like to explore."
                aria-invalid={errorField === "startupIdea" ? true : undefined}
                className={`${inputClass} min-h-[88px] resize-y`}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="referralSource" className={labelClass}>
                  How did you hear about us? <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <select
                  id="referralSource"
                name="referralSource"
                defaultValue=""
                aria-invalid={errorField === "referralSource" ? true : undefined}
                className={inputClass}
                >
                  <option value="">Select one</option>
                  {REFERRAL_SOURCES.map((source) => (
                    <option key={source.value} value={source.value}>
                      {source.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0">
                <span className={labelClass}>
                  {isTeam ? "Team owner photo" : "Profile photo"}{" "}
                  <span className="font-normal text-muted-foreground">(optional)</span>
                </span>
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="profilePhoto"
                      className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border bg-background px-3.5 py-3 text-base text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground sm:py-2.5 sm:text-sm"
                    >
                      <Upload className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate">{photoName || "Choose a photo"}</span>
                    </label>
                    <input
                      ref={photoInputRef}
                      id="profilePhoto"
                      name="profilePhoto"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="sr-only"
                      aria-describedby="profilePhoto-help"
                    />
                    <p id="profilePhoto-help" className={helperClass}>
                      JPG, PNG, or WebP · max 3 MB. Used only on the {isTeam ? "team owner's" : "your"} card.
                      Initials are used if left blank.
                    </p>
                  </div>
                  {photoPreview ? (
                    <div className="shrink-0 text-center">
                      <Image
                        src={photoPreview}
                        alt="Profile photo preview"
                        width={72}
                        height={88}
                        unoptimized
                        loading="lazy"
                        decoding="async"
                        className="h-[88px] w-[72px] rounded-lg border border-border object-cover"
                      />
                      <button
                        type="button"
                        onClick={clearPhoto}
                        className="mt-1 text-[11px] font-medium text-primary hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : null}
                </div>
                {photoError ? (
                  <p id="profilePhoto-error" role="alert" className="mt-2 text-xs text-destructive">
                    {photoError}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 pt-5">
          <div className="flex items-start gap-3">
            <input
              id="rulesAccepted"
              name="rulesAccepted"
              type="checkbox"
              required
              aria-invalid={errorField === "rulesAccepted" ? true : undefined}
              aria-describedby={errorField === "rulesAccepted" ? "launchpad-registration-error" : undefined}
              className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-[hsl(var(--primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <label htmlFor="rulesAccepted" className="text-sm leading-relaxed text-muted-foreground">
              I have read and agree to the{" "}
              <a href="#rules" className="font-medium text-primary underline underline-offset-2">
                program rules
              </a>{" "}
              and the{" "}
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-2"
              >
                privacy policy
              </a>
              . I confirm the details above are accurate. <span className="text-primary">*</span>
            </label>
          </div>
        </div>

        {TURNSTILE_SITE_KEY ? (
          <div>
            <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
            <p className={helperClass}>Protected by Cloudflare Turnstile.</p>
          </div>
        ) : null}

        <div className="hidden" aria-hidden="true">
          <input
            id="lp_hp_7f3a"
            name="lp_hp_7f3a"
            type="text"
            tabIndex={-1}
            autoComplete="new-password"
            defaultValue=""
          />
        </div>

        <button type="submit" disabled={status === "submitting"} className="btn-primary w-full px-5 py-3.5 text-base sm:text-sm">
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating your participant card...
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" />
              {isTeam ? "Create team owner card" : "Create my participant card"}
            </>
          )}
        </button>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Free to join · No payment details · Card delivered by email
          </p>
          <p className="text-[11px] leading-relaxed text-muted-foreground/80">
            We use your details only to process your registration, generate your card, and send Launchpad
            updates.
          </p>
        </div>
      </div>
    </form>
  );
}
