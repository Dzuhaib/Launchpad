import { NextRequest, NextResponse } from "next/server";
import { saveSponsorEnquiry } from "@/lib/avz/queries";
import { getClientIp, stripControlChars } from "@/lib/http";
import {
  isSameOrigin,
  isSponsorRateLimited,
  verifyLaunchpadTurnstile,
} from "@/lib/launchpad/security";
import { sendSponsorEnquiryEmails } from "@/lib/launchpad/sponsorEmail";
import {
  getFirstSponsorshipError,
  sponsorshipEnquirySchema,
} from "@/lib/launchpad/sponsorship";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BODY_BYTES = 32 * 1024;
const noStore = { "Cache-Control": "no-store" };

function rawField(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, "").trim();
}

export async function POST(req: NextRequest) {
  try {
    if (!isSameOrigin(req)) {
      return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403, headers: noStore });
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return NextResponse.json({ ok: false, error: "Unsupported content type." }, { status: 415, headers: noStore });
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413, headers: noStore });
    }

    const ip = getClientIp(req.headers);
    if (await isSponsorRateLimited(req.headers)) {
      return NextResponse.json(
        { ok: false, error: "Too many sponsorship enquiries. Please try again in a few minutes." },
        { status: 429, headers: noStore },
      );
    }

    const raw = await req.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413, headers: noStore });
    }

    let data: Record<string, unknown> | null = null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      data = null;
    }
    if (!data) {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400, headers: noStore });
    }

    if (stripControlChars(String(data.lp_hp_sponsor ?? ""))) {
      return NextResponse.json({ ok: true }, { status: 200, headers: noStore });
    }

    const parsed = sponsorshipEnquirySchema.safeParse({
      name: stripControlChars(String(data.name ?? "")),
      email: stripControlChars(String(data.email ?? "")),
      organization: stripControlChars(String(data.organization ?? "")),
      role: stripControlChars(String(data.role ?? "")),
      website: stripControlChars(String(data.website ?? "")),
      interest: stripControlChars(String(data.interest ?? "")),
      budget: stripControlChars(String(data.budget ?? "")),
      message: rawField(data.message),
      contactConsent: data.contactConsent === true,
    });

    if (!parsed.success) {
      const { error, field } = getFirstSponsorshipError(parsed.error);
      return NextResponse.json({ ok: false, error, field }, { status: 400, headers: noStore });
    }

    const turnstileToken = stripControlChars(String(data.turnstileToken ?? ""));
    if (process.env.TURNSTILE_SECRET_KEY) {
      const verified = await verifyLaunchpadTurnstile(turnstileToken, ip);
      if (!verified) {
        return NextResponse.json(
          { ok: false, error: "Verification failed. Please refresh the page and try again." },
          { status: 400, headers: noStore },
        );
      }
    }

    const receivedAt = new Date();
    const { admin, sponsor } = await sendSponsorEnquiryEmails(parsed.data, receivedAt);

    if (!admin.ok) {
      console.error("Sponsorship email status:", {
        admin: admin.ok,
        sponsor: sponsor.ok,
        adminError: admin.error,
        sponsorError: sponsor.error,
      });
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not send your enquiry right now. Please try again or email aivized.com@gmail.com directly.",
        },
        { status: 502, headers: noStore },
      );
    }

    if (!sponsor.ok) {
      console.error("Sponsorship confirmation email failed:", sponsor.error);
    }

    await saveSponsorEnquiry(parsed.data, sponsor.ok, receivedAt);

    return NextResponse.json({ ok: true, sponsorConfirmation: sponsor.ok }, { headers: noStore });
  } catch (error) {
    console.error("Sponsorship enquiry error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again or email aivized.com@gmail.com." },
      { status: 500, headers: noStore },
    );
  }
}
