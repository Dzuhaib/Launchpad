import { NextResponse } from "next/server";
import { isRedisConfigured } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "aivized-launchpad",
      redis: isRedisConfigured ? "configured" : "memory-fallback",
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
