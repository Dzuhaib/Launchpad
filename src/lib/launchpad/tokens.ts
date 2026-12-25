import { createHmac, randomInt, timingSafeEqual } from "crypto";
import { INDUSTRIES, LAUNCHPAD } from "@/data/launchpadData";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/site";

export { getLaunchpadSiteUrl };

export interface LaunchpadTokenPayload {
  v: 1;
  sub: string;
  name: string;
  status: "Registered";
  program: string;
  iat: number;
  registrationType?: "solo" | "team";
  teamName?: string;
  teamSize?: number;
  industry?: string;
}

function getSigningSecret() {
  const secret =
    process.env.LAUNCHPAD_SIGNING_SECRET ||
    process.env.CRON_SECRET ||
    process.env.RESEND_API_KEY;
  if (!secret) {
    throw new Error("No signing secret is configured for Launchpad verification links.");
  }
  return secret;
}

export function createParticipantId() {
  const value = randomInt(0, 1_000_000).toString().padStart(6, "0");
  return `${LAUNCHPAD.participantPrefix}-${value}`;
}

export function signLaunchpadToken(payload: Omit<LaunchpadTokenPayload, "v" | "iat">) {
  const body: LaunchpadTokenPayload = {
    v: 1,
    ...payload,
    iat: Math.floor(Date.now() / 1000),
  };
  const encoded = Buffer.from(JSON.stringify(body), "utf8").toString("base64url");
  const signature = createHmac("sha256", getSigningSecret()).update(encoded).digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifyLaunchpadToken(token: string): LaunchpadTokenPayload | null {
  if (!token || token.length > 2000) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, suppliedSignature] = parts;
  if (!encoded || !suppliedSignature) return null;

  try {
    const expectedSignature = createHmac("sha256", getSigningSecret()).update(encoded).digest("base64url");
    const expected = Buffer.from(expectedSignature, "utf8");
    const supplied = Buffer.from(suppliedSignature, "utf8");
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return null;

    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Partial<LaunchpadTokenPayload>;
    if (
      parsed?.v !== 1 ||
      typeof parsed.sub !== "string" ||
      typeof parsed.name !== "string" ||
      parsed.status !== "Registered" ||
      parsed.program !== LAUNCHPAD.name
    ) {
      return null;
    }

    if (
      parsed.registrationType !== undefined &&
      parsed.registrationType !== "solo" &&
      parsed.registrationType !== "team"
    ) {
      return null;
    }
    if (parsed.teamName !== undefined && typeof parsed.teamName !== "string") return null;
    if (
      parsed.industry !== undefined &&
      (typeof parsed.industry !== "string" || !INDUSTRIES.some((item) => item.value === parsed.industry))
    ) {
      return null;
    }
    if (
      parsed.teamSize !== undefined &&
      (typeof parsed.teamSize !== "number" || !Number.isInteger(parsed.teamSize) || parsed.teamSize < 1 || parsed.teamSize > 10)
    ) {
      return null;
    }

    return parsed as LaunchpadTokenPayload;
  } catch {
    return null;
  }
}

export function buildVerificationUrl(participantId: string, token: string) {
  return `${getLaunchpadSiteUrl()}/launchpad/verify/${encodeURIComponent(participantId)}?t=${encodeURIComponent(token)}`;
}
