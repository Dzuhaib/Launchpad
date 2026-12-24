export const LAUNCHPAD_SITE_URL = "https://launchpad.aivized.com";

function normalizeSiteUrl(value: string | undefined) {
  const trimmed = (value || "").trim().replace(/\/+$/, "");
  if (!trimmed) return LAUNCHPAD_SITE_URL;

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname === "aivized.com" || parsed.hostname === "www.aivized.com") {
      return LAUNCHPAD_SITE_URL;
    }
    return trimmed;
  } catch {
    return LAUNCHPAD_SITE_URL;
  }
}

export function getLaunchpadSiteUrl() {
  return normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
}
