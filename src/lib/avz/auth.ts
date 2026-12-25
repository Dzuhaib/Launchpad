import { createHash, createHmac, timingSafeEqual } from "crypto";

export const AVZ_COOKIE_NAME = "avz_admin_session";
export const AVZ_SESSION_MAX_AGE = 60 * 60 * 12;

const TOKEN_VERSION = "v1";

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "";
}

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET?.trim() || getAdminPassword();
}

export function isAdminAuthConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function verifyAdminPassword(candidate: string) {
  const expected = getAdminPassword();
  if (!expected || !candidate) return false;
  const candidateHash = createHash("sha256").update(candidate, "utf8").digest();
  const expectedHash = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(candidateHash, expectedHash);
}

function signPayload(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createAdminSessionToken(now = Date.now()) {
  const secret = getSessionSecret();
  if (!secret) throw new Error("Admin session signing secret is not configured.");
  const expiresAt = Math.floor(now / 1000) + AVZ_SESSION_MAX_AGE;
  const payload = `${TOKEN_VERSION}.${expiresAt}`;
  return `${payload}.${signPayload(payload, secret)}`;
}

export function verifyAdminSessionToken(token: string | undefined | null) {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== TOKEN_VERSION) return false;

  const expiresAt = Number(parts[1]);
  if (!Number.isFinite(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(signPayload(`${parts[0]}.${parts[1]}`, secret), "utf8");
  const supplied = Buffer.from(parts[2], "utf8");
  if (expected.length !== supplied.length) return false;

  return timingSafeEqual(expected, supplied);
}
