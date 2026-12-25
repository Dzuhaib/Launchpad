import { NextRequest, NextResponse } from "next/server";
import { AVZ_COOKIE_NAME } from "@/lib/avz/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const response = NextResponse.redirect(new URL("/avz", req.url), { status: 303 });
  response.cookies.set(AVZ_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
