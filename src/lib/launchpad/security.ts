import { getClientIp } from "@/lib/http";
import { checkRateLimit } from "@/lib/ratelimit";
import { redis } from "@/lib/redis";

const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY;
const DUPLICATE_EMAIL_TTL_SECONDS = 2 * 60;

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

export async function isLaunchpadRateLimited(headers: Headers): Promise<boolean> {
  const ip = getClientIp(headers);
  const result = await checkRateLimit(`launchpad:${ip}`);
  return result.limited;
}

export async function isSponsorRateLimited(headers: Headers): Promise<boolean> {
  const ip = getClientIp(headers);
  const result = await checkRateLimit(`sponsor:${ip}`);
  return result.limited;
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

function recentEmailKey(email: string) {
  return `aivized:lp:recent-email:${email}`;
}

export async function claimRecentEmail(email: string): Promise<boolean> {
  if (redis) {
    try {
      const result = await redis.set(recentEmailKey(email), "1", {
        nx: true,
        ex: DUPLICATE_EMAIL_TTL_SECONDS,
      });
      return result !== null;
    } catch (error) {
      console.error("Redis duplicate-email lock failed; using memory fallback:", error instanceof Error ? error.message : error);
    }
  }
  if (isRecentDuplicate(email)) return false;
  rememberRecentEmail(email);
  return true;
}

export async function releaseRecentEmail(email: string) {
  recentEmails.delete(email);
  if (!redis) return;
  try {
    await redis.del(recentEmailKey(email));
  } catch (error) {
    console.error("Redis duplicate-email release failed:", error instanceof Error ? error.message : error);
  }
}
