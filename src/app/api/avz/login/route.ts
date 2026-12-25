import { NextRequest, NextResponse } from "next/server";
import {
  AVZ_COOKIE_NAME,
  AVZ_SESSION_MAX_AGE,
  createAdminSessionToken,
  isAdminAuthConfigured,
  verifyAdminPassword,
} from "@/lib/avz/auth";
import { getClientIp } from "@/lib/http";
import { checkRateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function redirectWithError(req: NextRequest, code: number) {
  return NextResponse.redirect(new URL(`/avz?error=${code}`, req.url), { status: 303 });
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthConfigured()) {
    return redirectWithError(req, 3);
  }

  const ip = getClientIp(req.headers);
  const limit = await checkRateLimit(`avz-login:${ip}`);
  if (limit.limited) {
    const response = redirectWithError(req, 2);
    response.headers.set("Retry-After", String(limit.retryAfterSeconds));
    return response;
  }

  let password = "";
  try {
    const formData = await req.formData();
    const value = formData.get("password");
    password = typeof value === "string" ? value : "";
  } catch {
    return redirectWithError(req, 1);
  }

  if (!verifyAdminPassword(password)) {
    return redirectWithError(req, 1);
  }

  const response = NextResponse.redirect(new URL("/avz", req.url), { status: 303 });
  response.cookies.set(AVZ_COOKIE_NAME, createAdminSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: AVZ_SESSION_MAX_AGE,
  });
  return response;
}
