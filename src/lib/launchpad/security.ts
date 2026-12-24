import { getClientIp, isRateLimited } from "@/lib/http";

const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY;

export function isSameOrigin(req: Request): boolean {
  if (req.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const allowed = new Set([
      req.headers.get("host") || "",
      "launchpad.aivized.com",
      "www.aivized.com",
      "aivized.com",
      "localhost:3000",
    ]);
    return allowed.has(originHost);
  } catch {
    return false;
  }
}

export function isLaunchpadRateLimited(headers: Headers): boolean {
  const ip = getClientIp(headers);
  return isRateLimited(`launchpad:${ip}`);
}

export function isSponsorRateLimited(headers: Headers): boolean {
  const ip = getClientIp(headers);
  return isRateLimited(`sponsor:${ip}`);
}

export async function verifyLaunchpadTurnstile(token: string, ip: string): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  try {
    const form = new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: ip,
    });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return false;
    const outcome = (await res.json()) as { success?: boolean };
    return outcome.success === true;
  } catch {
    return false;
  }
}

const recentEmails = new Map<string, number>();
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const MAX_RECENT_EMAILS = 5000;

export function isRecentDuplicate(email: string): boolean {
  const now = Date.now();
  for (const [key, timestamp] of recentEmails) {
    if (now - timestamp >= DUPLICATE_WINDOW_MS) recentEmails.delete(key);
  }
  const existing = recentEmails.get(email);
  return typeof existing === "number" && now - existing < DUPLICATE_WINDOW_MS;
}

export function rememberRecentEmail(email: string) {
  const now = Date.now();
  if (recentEmails.size >= MAX_RECENT_EMAILS) {
    const oldestKey = recentEmails.keys().next().value;
    if (oldestKey) recentEmails.delete(oldestKey);
  }
  recentEmails.set(email, now);
}

export function claimRecentEmail(email: string): boolean {
  if (isRecentDuplicate(email)) return false;
  rememberRecentEmail(email);
  return true;
}

export function releaseRecentEmail(email: string) {
  recentEmails.delete(email);
}
