import { z } from "zod";

export const SPONSORSHIP_INTERESTS = [
  { value: "community-partner", label: "Community partner" },
  { value: "cash-sponsorship", label: "Cash sponsorship" },
  { value: "tools-credits", label: "Tools, credits & resources" },
  { value: "mentorship", label: "Mentorship or workshop" },
  { value: "media", label: "Media or distribution" },
  { value: "other", label: "Something else" },
] as const;

export const SPONSORSHIP_TIERS = [
  {
    name: "Community",
    budget: "pkr-10000",
    price: "PKR 10,000",
    amount: 10000,
    description: "For individuals and small teams.",
    features: ["Logo on the sponsor page", "Mention in the launch recap", "Support free access"],
    featured: false,
  },
  {
    name: "Growth",
    budget: "pkr-25000",
    price: "PKR 25,000",
    amount: 25000,
    description: "For teams that want more reach.",
    features: ["Everything in Community", "Featured social mention", "Workshop or mentor session"],
    featured: true,
  },
  {
    name: "Launch",
    budget: "pkr-50000",
    price: "PKR 50,000",
    amount: 50000,
    description: "For organizations backing the full cohort.",
    features: ["Everything in Growth", "Top sponsor placement", "Partner spotlight"],
    featured: false,
  },
] as const;

export const SPONSORSHIP_BUDGETS = [
  ...SPONSORSHIP_TIERS.map((tier) => ({ value: tier.budget, label: tier.price })),
  { value: "in-kind", label: "In-kind support" },
  { value: "discuss", label: "Prefer to discuss" },
];

const interestValues = SPONSORSHIP_INTERESTS.map((item) => item.value) as [string, ...string[]];
const budgetValues = SPONSORSHIP_BUDGETS.map((item) => item.value) as [string, ...string[]];
const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u;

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
  .max(300, "Website URL must be 300 characters or fewer.")
  .optional()
  .default("")
  .refine((value) => value === "" || isHttpUrl(value), {
    message: "Enter a valid URL starting with http:// or https://.",
  });

export const sponsorshipEnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer.")
    .regex(namePattern, "Please use letters, spaces, apostrophes, or hyphens in your name."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Please enter a valid email address.")
    .max(200, "Email address is too long.")
    .email("Please enter a valid email address."),
  organization: z
    .string()
    .trim()
    .min(2, "Please enter your organization or company name.")
    .max(120, "Organization name must be 120 characters or fewer."),
  role: z.string().trim().max(100, "Role must be 100 characters or fewer.").optional().default(""),
  website: optionalUrl,
  interest: z.enum(interestValues, { message: "Please choose how you would like to sponsor." }),
  budget: z
    .union([z.enum(budgetValues), z.literal("")])
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more about your sponsorship interest (at least 20 characters).")
    .max(2000, "Please keep your message to 2000 characters or fewer."),
  contactConsent: z.boolean().refine((value) => value === true, {
    message: "Please confirm that we can contact you about this sponsorship enquiry.",
  }),
});

export type SponsorshipEnquiry = z.infer<typeof sponsorshipEnquirySchema>;

export function labelForSponsorship(
  items: ReadonlyArray<{ value: string; label: string }>,
  value: string,
) {
  return items.find((item) => item.value === value)?.label || value;
}

export function getFirstSponsorshipError(error: z.ZodError) {
  const issue = error.issues[0];
  const field = issue?.path?.[0];
  return {
    error: issue?.message || "Please check the highlighted fields and try again.",
    field: typeof field === "string" ? field : undefined,
  };
}
