import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { LAUNCHPAD } from "@/data/launchpadData";
import { saveRegistration } from "@/lib/avz/queries";
import { getClientIp, stripControlChars } from "@/lib/http";
import { releaseParticipantSeats, reserveParticipantSeats } from "@/lib/launchpad/capacity";
import { generateParticipantCard } from "@/lib/launchpad/card";
import {
  sendAdminRegistrationEmail,
  sendParticipantCardEmail,
  type LaunchpadEmailInput,
} from "@/lib/launchpad/email";
import {
  claimRecentEmail,
  isLaunchpadRateLimited,
  isSameOrigin,
  releaseRecentEmail,
  verifyLaunchpadTurnstile,
} from "@/lib/launchpad/security";
import { shortenLaunchpadUrl } from "@/lib/launchpad/shorten";
import {
  buildVerificationUrl,
  createParticipantId,
  getLaunchpadSiteUrl,
  signLaunchpadToken,
} from "@/lib/launchpad/tokens";
import {
  ALLOWED_PHOTO_TYPES,
  getFirstValidationError,
  launchpadRegistrationSchema,
  MAX_PHOTO_BYTES,
  MAX_REQUEST_BYTES,
  normalizeOptional,
} from "@/lib/launchpad/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

const noStore = { "Cache-Control": "no-store" };

function textField(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return stripControlChars(value);
}

function rawField(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, "").trim();
}

export async function POST(req: NextRequest) {
  let claimedEmail: string | null = null;
  let reservedSeats = 0;
  try {
    if (!isSameOrigin(req)) {
      return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403, headers: noStore });
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().startsWith("multipart/form-data")) {
      return NextResponse.json({ ok: false, error: "Unsupported content type." }, { status: 415, headers: noStore });
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Your upload is too large. Please use a profile photo under 3 MB." },
        { status: 413, headers: noStore },
      );
    }

    const ip = getClientIp(req.headers);
    if (await isLaunchpadRateLimited(req.headers)) {
      return NextResponse.json(
        { ok: false, error: "Too many registration attempts. Please try again in a few minutes." },
        { status: 429, headers: noStore },
      );
    }

    let formData: FormData;
    try {
      formData = await req.formData();
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid form submission." }, { status: 400, headers: noStore });
    }

    if (textField(formData, "lp_hp_7f3a")) {
      return NextResponse.json(
        { ok: false, error: "Unable to process this submission. Please refresh the page and try again." },
        { status: 400, headers: noStore },
      );
    }

    const teamMemberValues = formData
      .getAll("teamMembers")
      .filter((value): value is string => typeof value === "string")
      .map((value) => stripControlChars(value));

    const parsed = launchpadRegistrationSchema.safeParse({
      registrationType: textField(formData, "registrationType") || "solo",
      teamName: textField(formData, "teamName"),
      teamMembers: teamMemberValues,
      fullName: textField(formData, "fullName"),
      email: textField(formData, "email"),
      whatsapp: textField(formData, "whatsapp"),
      learningLevel: textField(formData, "learningLevel"),
      primarySkill: textField(formData, "primarySkill"),
      industry: textField(formData, "industry"),
      realWorldProblem: rawField(formData, "realWorldProblem"),
      institute: textField(formData, "institute"),
      city: textField(formData, "city"),
      country: textField(formData, "country"),
      reason: rawField(formData, "reason"),
      githubUrl: textField(formData, "githubUrl"),
      linkedinUrl: textField(formData, "linkedinUrl"),
      portfolioUrl: textField(formData, "portfolioUrl"),
      startupIdea: rawField(formData, "startupIdea"),
      referralSource: textField(formData, "referralSource"),
      rulesAccepted: ["on", "true", "1"].includes(textField(formData, "rulesAccepted").toLowerCase()),
    });

    if (!parsed.success) {
      const { error, field } = getFirstValidationError(parsed.error);
      return NextResponse.json({ ok: false, error, field }, { status: 400, headers: noStore });
    }

    const registration = parsed.data;

    let photoBuffer: Buffer | null = null;
    let profilePhoto: LaunchpadEmailInput["profilePhoto"] = null;
    const photoValue = formData.get("profilePhoto");
    if (photoValue && typeof photoValue !== "string" && photoValue.size > 0) {
      if (!ALLOWED_PHOTO_TYPES.includes(photoValue.type as (typeof ALLOWED_PHOTO_TYPES)[number])) {
        return NextResponse.json(
          { ok: false, field: "profilePhoto", error: "Please upload a JPG, PNG, or WebP profile photo." },
          { status: 400, headers: noStore },
        );
      }
      if (photoValue.size > MAX_PHOTO_BYTES) {
        return NextResponse.json(
          { ok: false, field: "profilePhoto", error: "Profile photo must be 3 MB or smaller." },
          { status: 400, headers: noStore },
        );
      }

      const candidate = Buffer.from(await photoValue.arrayBuffer());
      try {
        const metadata = await sharp(candidate).metadata();
        const allowedFormats = ["jpeg", "png", "webp"];
        if (
          !metadata.format ||
          !allowedFormats.includes(metadata.format) ||
          !metadata.width ||
          !metadata.height ||
          metadata.width > 10000 ||
          metadata.height > 10000
        ) {
          throw new Error("Unsupported image.");
        }
        photoBuffer = candidate;
        const extension = metadata.format === "jpeg" ? "jpg" : metadata.format;
        profilePhoto = {
          buffer: candidate,
          filename: `profile-${LAUNCHPAD.participantPrefix}-${Date.now()}.${extension}`,
          contentType: photoValue.type,
        };
      } catch {
        return NextResponse.json(
          { ok: false, field: "profilePhoto", error: "We could not read that image. Please upload a valid JPG, PNG, or WebP photo." },
          { status: 400, headers: noStore },
        );
      }
    }

    const turnstileToken = textField(formData, "cf-turnstile-response");
    if (process.env.TURNSTILE_SECRET_KEY) {
      const verified = await verifyLaunchpadTurnstile(turnstileToken, ip);
      if (!verified) {
        return NextResponse.json(
          { ok: false, error: "Verification failed. Please refresh the page and try again." },
          { status: 400, headers: noStore },
        );
      }
    }

    if (!(await claimRecentEmail(registration.email))) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "This email was just registered. Please check your inbox, or contact aivized.com@gmail.com if you need help.",
        },
        { status: 409, headers: noStore },
      );
    }
    claimedEmail = registration.email;

    const isTeam = registration.registrationType === "team";
    const teamSize = isTeam ? registration.teamMembers.length + 1 : 1;
    const seats = await reserveParticipantSeats(teamSize);
    if (!seats.reserved) {
      await releaseRecentEmail(registration.email);
      claimedEmail = null;
      return NextResponse.json(
        {
          ok: false,
          error: `All ${LAUNCHPAD.maxParticipants} Launchpad spots are currently filled. Please email ${LAUNCHPAD.adminEmail} to join the waitlist.`,
        },
        { status: 409, headers: noStore },
      );
    }
    reservedSeats = teamSize;

    const participantId = createParticipantId();
    const token = signLaunchpadToken({
      sub: participantId,
      name: registration.fullName,
      status: "Registered",
      program: LAUNCHPAD.name,
      registrationType: registration.registrationType,
      industry: registration.industry,
      ...(isTeam ? { teamName: registration.teamName, teamSize } : {}),
    });
    const fullVerificationUrl = buildVerificationUrl(participantId, token);
    const verificationUrl = await shortenLaunchpadUrl(fullVerificationUrl);
    const registeredAt = new Date();

    let card: Awaited<ReturnType<typeof generateParticipantCard>>;
    try {
      card = await generateParticipantCard({
        fullName: registration.fullName,
        participantId,
        verificationUrl,
        photo: photoBuffer,
        registrationType: registration.registrationType,
        teamName: registration.teamName,
        teamMembers: registration.teamMembers,
      });
    } catch (error) {
      await releaseRecentEmail(registration.email);
      await releaseParticipantSeats(teamSize);
      claimedEmail = null;
      reservedSeats = 0;
      console.error("Launchpad card generation failed:", error instanceof Error ? error.message : error);
      return NextResponse.json(
        { ok: false, error: "We could not create your participant card. Please try again." },
        { status: 500, headers: noStore },
      );
    }

    let profilePhotoData = "";
    if (photoBuffer) {
      try {
        const thumbnail = await sharp(photoBuffer)
          .rotate()
          .resize(360, 360, { fit: "inside", withoutEnlargement: true })
          .jpeg({ quality: 75 })
          .toBuffer();
        if (thumbnail.length <= 250 * 1024) {
          profilePhotoData = `data:image/jpeg;base64,${thumbnail.toString("base64")}`;
        }
      } catch (error) {
        console.error("Launchpad profile photo thumbnail failed:", error instanceof Error ? error.message : error);
      }
    }

    const emailInput: LaunchpadEmailInput = {
      registration: {
        ...registration,
        githubUrl: normalizeOptional(registration.githubUrl) || "",
        linkedinUrl: normalizeOptional(registration.linkedinUrl) || "",
        portfolioUrl: normalizeOptional(registration.portfolioUrl) || "",
      },
      participantId,
      verificationUrl,
      registeredAt,
      cardPng: card.png,
      cardPdf: card.pdf,
      fileNameBase: card.fileNameBase,
      profilePhoto,
    };

    const [participantEmail, adminEmail] = await Promise.all([
      sendParticipantCardEmail(emailInput),
      sendAdminRegistrationEmail(emailInput),
    ]);

    if (!participantEmail.ok || !adminEmail.ok) {
      console.error("Launchpad email status:", {
        participant: participantEmail.ok,
        admin: adminEmail.ok,
        participantError: participantEmail.error,
        adminError: adminEmail.error,
      });
    }

    await saveRegistration({
      registration,
      participantId,
      verificationUrl,
      registeredAt,
      profilePhotoUploaded: Boolean(profilePhoto),
      profilePhotoData,
      emailStatus: {
        participant: participantEmail.ok,
        admin: adminEmail.ok,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        registration: {
          participantId,
          fullName: registration.fullName,
          email: registration.email,
          registrationType: registration.registrationType,
          teamName: registration.teamName,
          teamMembers: registration.teamMembers,
          industry: registration.industry,
          realWorldProblem: registration.realWorldProblem,
          status: "Registered",
          registeredAt: registeredAt.toISOString(),
          verificationUrl,
          shareUrl: `${getLaunchpadSiteUrl()}/`,
          fileNameBase: card.fileNameBase,
          cardPngBase64: card.png.toString("base64"),
          cardPdfBase64: card.pdf.toString("base64"),
          emailStatus: {
            participant: participantEmail.ok,
            admin: adminEmail.ok,
          },
        },
      },
      { headers: noStore },
    );
  } catch (error) {
    if (claimedEmail) await releaseRecentEmail(claimedEmail);
    if (reservedSeats > 0) await releaseParticipantSeats(reservedSeats);
    console.error("Launchpad registration error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again or email aivized.com@gmail.com." },
      { status: 500, headers: noStore },
    );
  }
}
