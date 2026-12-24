const attempts = new Map<string, number[]>();

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED_KEYS = 2000;

function prune(now: number) {
  for (const [key, times] of attempts) {
    if (times.every((t) => now - t >= RATE_WINDOW_MS)) attempts.delete(key);
  }
}

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);

  if (recent.length >= RATE_LIMIT) {
    attempts.set(key, recent);
    return true;
  }

  if (!attempts.has(key) && attempts.size >= MAX_TRACKED_KEYS) {
    prune(now);
    if (attempts.size >= MAX_TRACKED_KEYS) return true;
  }

  recent.push(now);
  attempts.set(key, recent);

  if (attempts.size > MAX_TRACKED_KEYS) prune(now);

  return false;
}

export function getClientIp(headers: Headers): string {
  const trusted = headers.get("x-vercel-forwarded-for");
  if (trusted) return trusted.split(",")[0].trim();
  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",").pop()?.trim() || "unknown";
  return "unknown";
}

export function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
