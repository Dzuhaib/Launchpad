import { createHash } from "crypto";
import { cacheGet, cacheSet } from "@/lib/redis";

const TINYURL_ENDPOINT = "https://tinyurl.com/api-create.php";
const REQUEST_TIMEOUT_MS = 3500;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const CACHE_TTL_SECONDS = CACHE_TTL_MS / 1000;
const MAX_CACHE_ENTRIES = 250;

const shortUrlCache = new Map<string, { value: string; expiresAt: number }>();

function isTinyUrl(value: string) {
  return /^https:\/\/tinyurl\.com\/[A-Za-z0-9_-]+$/.test(value);
}

function cacheKeyFor(url: string) {
  return `aivized:short:${createHash("sha256").update(url).digest("hex")}`;
}

function rememberLocal(url: string, value: string) {
  if (shortUrlCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = shortUrlCache.keys().next().value;
    if (oldestKey) shortUrlCache.delete(oldestKey);
  }
  shortUrlCache.set(url, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

export async function shortenLaunchpadUrl(url: string) {
  try {
    if (new URL(url).hostname === "tinyurl.com") return url;
  } catch {
    return url;
  }

  const cached = shortUrlCache.get(url);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const shared = await cacheGet<{ shortUrl?: string }>(cacheKeyFor(url));
  if (shared?.shortUrl && isTinyUrl(shared.shortUrl)) {
    rememberLocal(url, shared.shortUrl);
    return shared.shortUrl;
  }

  try {
    const endpoint = new URL(TINYURL_ENDPOINT);
    endpoint.searchParams.set("url", url);

    const response = await fetch(endpoint, {
      method: "GET",
      cache: "no-store",
      headers: { Accept: "text/plain" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) return url;

    const shortUrl = (await response.text()).trim();
    if (!isTinyUrl(shortUrl) || shortUrl.length >= url.length) return url;

    rememberLocal(url, shortUrl);
    await cacheSet(cacheKeyFor(url), { shortUrl }, CACHE_TTL_SECONDS);
    return shortUrl;
  } catch {
    return url;
  }
}
