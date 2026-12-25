import { LAUNCHPAD, LEARNING_LEVELS, PRIMARY_SKILLS, REFERRAL_SOURCES } from "@/data/launchpadData";
import { escapeHtml } from "@/lib/http";
import { getIndustryLabel } from "@/lib/launchpad/industries";
import {
  getAdminEmail,
  getFromEmail,
  sendResendEmail,
  type EmailSendResult,
} from "@/lib/launchpad/mail";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/tokens";
import type { LaunchpadRegistration } from "@/lib/launchpad/validation";

export interface LaunchpadEmailInput {
  registration: LaunchpadRegistration;
  participantId: string;
  verificationUrl: string;
  registeredAt: Date;
  cardPng: Buffer;
  cardPdf: Buffer;
  fileNameBase: string;
  profilePhoto?: { buffer: Buffer; filename: string; contentType: string } | null;
}

function labelFor(items: ReadonlyArray<{ value: string; label: string }>, value: string) {
  return items.find((item) => item.value === value)?.label || value;
}

function formatRegisteredAt(date: Date) {
  try {
    return `${new Intl.DateTimeFormat("en-AE", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Dubai",
    }).format(date)} (GST)`;
  } catch {
    return date.toISOString();
  }
}

function buildParticipantHtml(input: LaunchpadEmailInput) {
  const { registration, participantId, verificationUrl } = input;
  const firstName = registration.fullName.split(/\s+/)[0] || registration.fullName;
  const siteUrl = getLaunchpadSiteUrl();
  const adminEmail = getAdminEmail();
  const isTeam = registration.registrationType === "team";
  const teamSize = registration.teamMembers.length + 1;
  const roleLabel = isTeam ? `Team owner · ${registration.teamName} (${teamSize} members including you)` : "Solo participant";
  const industryLabel = getIndustryLabel(registration.industry);

  return `
    <div style="margin:0;padding:24px 12px;background:#F3EBDD;font-family:Arial,Helvetica,sans-serif;color:#15241F">
      <div style="max-width:640px;margin:0 auto">
        <div style="padding:8px 4px 22px">
          <img src="${siteUrl}/logo/logo.png" width="210" alt="AIVIZED" style="display:block;border:0;width:210px;height:auto" />
        </div>
        <div style="background:#FFFFFF;border:1px solid #E6DDD0;border-top:5px solid #BE5A38;border-radius:18px;overflow:hidden">
          <div style="padding:34px 34px 10px">
            <p style="margin:0 0 12px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9A5538;font-weight:700">Registration confirmed</p>
            <h1 style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:30px;line-height:1.2;font-weight:700;color:#15241F">You're on the Launchpad.</h1>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">Hello ${escapeHtml(firstName)},</p>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">Your registration for <strong>AIVIZED AI Launchpad 2027</strong> is confirmed${isTeam ? ` as the <strong>team owner</strong> of <strong>${escapeHtml(registration.teamName)}</strong>` : " as a <strong>solo participant</strong>"}.</p>
            ${isTeam ? `<p style="margin:0 0 16px;font-size:16px;line-height:1.65">Team members (${teamSize} including you): ${escapeHtml(registration.teamMembers.join(", "))}</p>` : ""}
            <div style="margin:22px 0;padding:20px 22px;background:#112B24;border-radius:14px;color:#F8F3EA">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C8B8A7;font-weight:700">Participant ID</p>
              <p style="margin:0;font-family:'Courier New',Courier,monospace;font-size:24px;font-weight:700;letter-spacing:1px">${escapeHtml(participantId)}</p>
              <p style="margin:12px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Status: <strong style="color:#F8F3EA">Registered</strong> · ${escapeHtml(LAUNCHPAD.name)}</p>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Registration type: <strong style="color:#F8F3EA">${escapeHtml(roleLabel)}</strong></p>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Industry / category: <strong style="color:#F8F3EA">${escapeHtml(industryLabel)}</strong></p>
              ${registration.realWorldProblem ? `<p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Real-world problem / criteria: <strong style="color:#F8F3EA">${escapeHtml(registration.realWorldProblem)}</strong></p>` : ""}
            </div>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">AIVIZED AI Launchpad is designed to help students and developers move beyond learning and start building real-world AI products.</p>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">${isTeam ? "As team owner, your digital participant card is attached to this email as a PNG image and a PDF. The card is issued only to you as the team owner; teammates do not receive separate cards." : "Your digital participant card is attached to this email as a PNG image and a PDF."} You can also open your verified participant pass online:</p>
            <p style="margin:22px 0 24px">
              <a href="${escapeHtml(verificationUrl)}" style="display:inline-block;padding:14px 24px;background:#BE5A38;color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:700;border-radius:10px">View my participant pass</a>
            </p>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">We will share program updates, resources, and upcoming announcements through our official communication channels.</p>
            <p style="margin:0 0 8px;font-size:16px;line-height:1.65">We look forward to seeing what you build.</p>
            <p style="margin:0 0 28px;font-size:16px;line-height:1.65"><strong>AIVIZED Team</strong></p>
          </div>
          <div style="padding:22px 34px;background:#FAF7F2;border-top:1px solid #E6DDD0">
            <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#58685F">Learn. Build. Validate. — <a href="${siteUrl}/" style="color:#9A5538">${siteUrl.replace(/^https?:\/\//, "")}</a></p>
            <p style="margin:0 0 8px;font-size:12px;line-height:1.6;color:#6E7B74">AIVIZED AI Launchpad 2027 is an independent AIVIZED community initiative and is not an official GIAIC program.</p>
            <p style="margin:0;font-size:12px;line-height:1.6;color:#6E7B74">Need help with your registration or card? Contact <a href="mailto:${escapeHtml(adminEmail)}" style="color:#9A5538">${escapeHtml(adminEmail)}</a>.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function detailRow(label: string, value: string) {
  return `<tr>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;width:160px;vertical-align:top;color:#68766E;font-size:13px">${escapeHtml(label)}</td>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;vertical-align:top;color:#15241F;font-size:14px;word-break:break-word">${escapeHtml(value)}</td>
  </tr>`;
}

function linkRow(label: string, href: string | undefined) {
  if (!href) return detailRow(label, "Not provided");
  return `<tr>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;width:160px;vertical-align:top;color:#68766E;font-size:13px">${escapeHtml(label)}</td>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;vertical-align:top;color:#15241F;font-size:14px;word-break:break-word"><a href="${escapeHtml(href)}" style="color:#9A5538">${escapeHtml(href)}</a></td>
  </tr>`;
}

function buildAdminHtml(input: LaunchpadEmailInput) {
  const { registration, participantId, verificationUrl, registeredAt } = input;
  const learningLevel = labelFor(LEARNING_LEVELS, registration.learningLevel);
  const primarySkill = labelFor(PRIMARY_SKILLS, registration.primarySkill);
  const industryLabel = getIndustryLabel(registration.industry);
  const referralSource = registration.referralSource
    ? labelFor(REFERRAL_SOURCES, registration.referralSource)
    : "Not provided";
  const isTeam = registration.registrationType === "team";
  const teamSize = registration.teamMembers.length + 1;
  const roleLabel = isTeam ? `Team owner — ${registration.teamName} (${teamSize} members)` : "Solo participant";

  return `
    <div style="margin:0;padding:24px 12px;background:#F3EBDD;font-family:Arial,Helvetica,sans-serif;color:#15241F">
      <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #E6DDD0;border-top:5px solid #BE5A38;border-radius:16px;padding:30px">
        <p style="margin:0 0 8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9A5538;font-weight:700">AIVIZED AI Launchpad 2027</p>
        <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.2;color:#15241F">New ${isTeam ? "team owner" : "participant"} registration</h1>
        <p style="margin:0 0 24px;font-size:14px;color:#58685F">${escapeHtml(registration.fullName)} registered successfully${isTeam ? ` as team owner of ${escapeHtml(registration.teamName)}` : " as a solo participant"}. The team owner card, PDF, and profile photo (if uploaded) are attached.</p>

        <h2 style="margin:0 0 8px;font-size:16px;color:#15241F">${isTeam ? "Team owner" : "Participant"}</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px">
          ${detailRow("Full name", registration.fullName)}
          ${detailRow("Registration type", roleLabel)}
          ${isTeam ? detailRow("Team name", registration.teamName) : ""}
          ${isTeam ? detailRow("Team size", `${teamSize} members including the owner`) : ""}
          ${isTeam ? detailRow("Team members", registration.teamMembers.join(", ")) : ""}
          ${detailRow("Email", registration.email)}
          ${detailRow("WhatsApp", registration.whatsapp)}
          ${detailRow("Participant ID", participantId)}
          ${detailRow("Registered", formatRegisteredAt(registeredAt))}
          ${detailRow("Status", "Registered")}
          ${detailRow("Verification link", verificationUrl)}
        </table>

        <h2 style="margin:0 0 8px;font-size:16px;color:#15241F">Background</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px">
          ${detailRow("Learning level", learningLevel)}
          ${detailRow("Primary skill", primarySkill)}
          ${detailRow("Industry / category", industryLabel)}
          ${detailRow("Institute / platform", registration.institute)}
          ${detailRow("City", registration.city)}
          ${detailRow("Country", registration.country)}
          ${detailRow("Referral source", referralSource)}
        </table>

        <h2 style="margin:0 0 8px;font-size:16px;color:#15241F">Links</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px">
          ${linkRow("GitHub", registration.githubUrl || undefined)}
          ${linkRow("LinkedIn", registration.linkedinUrl || undefined)}
          ${linkRow("Portfolio", registration.portfolioUrl || undefined)}
        </table>

        <h2 style="margin:0 0 8px;font-size:16px;color:#15241F">Goals & idea</h2>
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#68766E">Why they want to join</p>
        <p style="margin:0 0 18px;white-space:pre-wrap;font-size:14px;line-height:1.65;color:#15241F">${escapeHtml(registration.reason)}</p>
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#68766E">Real-world problem / criteria</p>
        <p style="margin:0 0 18px;white-space:pre-wrap;font-size:14px;line-height:1.65;color:#15241F">${escapeHtml(registration.realWorldProblem || "Not provided")}</p>
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#68766E">Existing idea</p>
        <p style="margin:0 0 18px;white-space:pre-wrap;font-size:14px;line-height:1.65;color:#15241F">${escapeHtml(registration.startupIdea || "Not provided")}</p>

        <div style="padding-top:18px;border-top:1px solid #E6DDD0;font-size:12px;line-height:1.6;color:#68766E">
          <p style="margin:0 0 4px">Attached: participant card PNG, participant card PDF${input.profilePhoto ? ", profile photo" : ""}.</p>
          <p style="margin:0">Reply directly to this email to contact ${escapeHtml(registration.fullName)} at ${escapeHtml(registration.email)}.</p>
        </div>
      </div>
    </div>
  `;
}

function commonAttachments(input: LaunchpadEmailInput) {
  return [
    {
      filename: `${input.fileNameBase}.png`,
      content: input.cardPng.toString("base64"),
    },
    {
      filename: `${input.fileNameBase}.pdf`,
      content: input.cardPdf.toString("base64"),
    },
  ];
}

export async function sendParticipantCardEmail(input: LaunchpadEmailInput): Promise<EmailSendResult> {
  return sendResendEmail({
    from: getFromEmail(),
    to: [input.registration.email],
    reply_to: getAdminEmail(),
    subject: "Welcome to AIVIZED AI Launchpad 2027 — Your Participant Card",
    html: buildParticipantHtml(input),
    attachments: commonAttachments(input),
  });
}

export async function sendAdminRegistrationEmail(input: LaunchpadEmailInput): Promise<EmailSendResult> {
  const attachments = commonAttachments(input);
  if (input.profilePhoto) {
    attachments.push({
      filename: input.profilePhoto.filename,
      content: input.profilePhoto.buffer.toString("base64"),
    });
  }

  return sendResendEmail({
    from: getFromEmail(),
    to: [getAdminEmail()],
    reply_to: input.registration.email,
    subject:
      input.registration.registrationType === "team"
        ? `New AI Launchpad team registration — ${input.registration.teamName} (owner: ${input.registration.fullName}, ${input.participantId})`
        : `New AI Launchpad registration — ${input.registration.fullName} (${input.participantId})`,
    html: buildAdminHtml(input),
    attachments,
  });
}
