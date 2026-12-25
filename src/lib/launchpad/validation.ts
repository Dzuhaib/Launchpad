import { z } from "zod";
import {
  INDUSTRIES,
  LEARNING_LEVELS,
  OPEN_INNOVATION_VALUE,
  PRIMARY_SKILLS,
  REFERRAL_SOURCES,
  TEAM_LIMITS,
} from "@/data/launchpadData";

export const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
export const MAX_REQUEST_BYTES = 6 * 1024 * 1024;
export const ALLOWED_PHOTO_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"] as const;

const learningLevelValues = LEARNING_LEVELS.map((item) => item.value) as [string, ...string[]];
const primarySkillValues = PRIMARY_SKILLS.map((item) => item.value) as [string, ...string[]];
const referralValues = REFERRAL_SOURCES.map((item) => item.value) as [string, ...string[]];
const industryValues = INDUSTRIES.map((item) => item.value) as [string, ...string[]];

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const optionalUrl = z
  .string()
  .trim()
  .max(300, "Links must be 300 characters or fewer.")
  .optional()
  .default("")
  .refine((value) => value === "" || isHttpUrl(value), {
    message: "Enter a valid URL starting with http:// or https://.",
  });

const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u;

const ownerNameSchema = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(70, "Full name must be 70 characters or fewer.")
  .regex(namePattern, "Please use letters, spaces, apostrophes, or hyphens in your name.");

const teammateNameSchema = z
  .string()
  .trim()
  .min(2, "Please enter each teammate's full name.")
  .max(70, "Each teammate name must be 70 characters or fewer.")
  .regex(namePattern, "Please use letters, spaces, apostrophes, or hyphens in teammate names.");

export const launchpadRegistrationSchema = z
  .object({
    registrationType: z
      .enum(["solo", "team"], { message: "Please choose whether you are registering solo or as a team." })
      .optional()
      .default("solo"),
    teamName: z
      .string()
      .trim()
      .max(70, "Team name must be 70 characters or fewer.")
      .optional()
      .default(""),
    teamMembers: z
      .array(teammateNameSchema)
      .max(
        TEAM_LIMITS.maxTeammates,
        `Teams can have up to ${TEAM_LIMITS.maxSize} members including the team owner.`,
      )
      .optional()
      .default([]),
    fullName: ownerNameSchema,
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(5, "Please enter a valid email address.")
      .max(200, "Email address is too long.")
      .email("Please enter a valid email address."),
    whatsapp: z
      .string()
      .trim()
      .min(7, "Please enter your WhatsApp number with country code.")
      .max(20, "WhatsApp number is too long.")
      .refine((value) => /^[+()\-\s\d]+$/.test(value) && value.replace(/\D/g, "").length >= 7, {
        message: "Please enter a valid WhatsApp number with country code.",
      }),
    learningLevel: z.enum(learningLevelValues, { message: "Please choose your current learning level." }),
    primarySkill: z.enum(primarySkillValues, { message: "Please choose your primary technical skill." }),
    industry: z.enum(industryValues, { message: "Please choose an industry or category." }),
    realWorldProblem: z
      .string()
      .trim()
      .max(600, "Please keep your real-world problem or criteria to 600 characters or fewer.")
      .optional()
      .default(""),
    institute: z
      .string()
      .trim()
      .min(2, "Please enter your institute or learning platform.")
      .max(100, "Institute or learning platform must be 100 characters or fewer."),
    city: z.string().trim().min(2, "Please enter your city.").max(80, "City must be 80 characters or fewer."),
    country: z.string().trim().min(2, "Please enter your country.").max(80, "Country must be 80 characters or fewer."),
    reason: z
      .string()
      .trim()
      .min(20, "Please tell us a little more about why you want to join (at least 20 characters).")
      .max(1000, "Please keep your reason to 1000 characters or fewer."),
    githubUrl: optionalUrl,
    linkedinUrl: optionalUrl,
    portfolioUrl: optionalUrl,
    startupIdea: z
      .string()
      .trim()
      .max(600, "Please keep your idea summary to 600 characters or fewer.")
      .optional()
      .default(""),
    referralSource: z.union([z.enum(referralValues), z.literal("")]).optional().default(""),
    rulesAccepted: z.boolean().refine((value) => value === true, {
      message: "Please confirm that you accept the program rules and privacy notice.",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.industry === OPEN_INNOVATION_VALUE && data.realWorldProblem.length < 20) {
      ctx.addIssue({
        code: "custom",
        path: ["realWorldProblem"],
        message:
          "Tell us the real-world problem or criteria you want to work on (at least 20 characters).",
      });
    }

    if (data.registrationType !== "team") return;

    if (data.teamName.length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["teamName"],
        message: "Please enter a team name (at least 2 characters).",
      });
    }

    if (data.teamMembers.length < TEAM_LIMITS.minSize - 1) {
      ctx.addIssue({
        code: "custom",
        path: ["teamMembers"],
        message: `Add at least one teammate — teams need ${TEAM_LIMITS.minSize}–${TEAM_LIMITS.maxSize} members including you.`,
      });
    }
  })
  .transform((data) => ({
    ...data,
    ...(data.industry === OPEN_INNOVATION_VALUE ? {} : { realWorldProblem: "" }),
    ...(data.registrationType === "team" ? {} : { teamName: "", teamMembers: [] }),
  }));

export type LaunchpadRegistration = z.infer<typeof launchpadRegistrationSchema>;

export function normalizeOptional(value: string | undefined | null) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed || undefined;
}

export function getFirstValidationError(error: z.ZodError) {
  const issue = error.issues[0];
  const field = issue?.path?.[0];
  return {
    error: issue?.message || "Please check the highlighted fields and try again.",
    field: typeof field === "string" ? field : undefined,
  };
}
