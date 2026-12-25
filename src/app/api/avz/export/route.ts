import { NextRequest, NextResponse } from "next/server";
import { AVZ_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/avz/auth";
import { buildRegistrationsCsv, buildSponsorEnquiriesCsv } from "@/lib/avz/csv";
import { getAllRegistrations, getAllSponsorEnquiries } from "@/lib/avz/queries";
import { ensureDatabaseSchema, isDatabaseConfigured } from "@/lib/db/neon";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

export async function GET(req: NextRequest) {
  if (!verifyAdminSessionToken(req.cookies.get(AVZ_COOKIE_NAME)?.value)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401, headers: noStore });
  }

  const type = req.nextUrl.searchParams.get("type");
  if (type !== "registrations" && type !== "sponsors") {
    return NextResponse.json({ ok: false, error: "Invalid export type." }, { status: 400, headers: noStore });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "DATABASE_URL is not configured on this deployment." },
      { status: 503, headers: noStore },
    );
  }

  try {
    await ensureDatabaseSchema();
    const csv =
      type === "registrations"
        ? buildRegistrationsCsv(await getAllRegistrations())
        : buildSponsorEnquiriesCsv(await getAllSponsorEnquiries());
    const date = new Date().toISOString().slice(0, 10);
    const filename = `launchpad-${type}-${date}.csv`;

    return new Response(`\uFEFF${csv}`, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Admin CSV export failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false, error: "Could not export data." }, { status: 500, headers: noStore });
  }
}
