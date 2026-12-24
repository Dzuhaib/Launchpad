import { LAUNCHPAD } from "@/data/launchpadData";
import { escapeHtml } from "@/lib/http";
import {
  getAdminEmail,
  getFromEmail,
  sendResendEmail,
  type EmailSendResult,
} from "@/lib/launchpad/mail";
import { getLaunchpadSiteUrl } from "@/lib/launchpad/tokens";
import {
  labelForSponsorship,
  SPONSORSHIP_BUDGETS,
  SPONSORSHIP_INTERESTS,
  type SponsorshipEnquiry,
} from "@/lib/launchpad/sponsorship";

function formatReceivedAt(date: Date) {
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

function detailRow(label: string, value: string) {
  return `<tr>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;width:170px;vertical-align:top;color:#68766E;font-size:13px">${escapeHtml(label)}</td>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;vertical-align:top;color:#15241F;font-size:14px;word-break:break-word">${escapeHtml(value)}</td>
  </tr>`;
}

function linkRow(label: string, href: string | undefined) {
  if (!href) return detailRow(label, "Not provided");
  return `<tr>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;width:170px;vertical-align:top;color:#68766E;font-size:13px">${escapeHtml(label)}</td>
    <td style="padding:9px 0;border-bottom:1px solid #ECE5DA;vertical-align:top;color:#15241F;font-size:14px;word-break:break-word"><a href="${escapeHtml(href)}" style="color:#9A5538">${escapeHtml(href)}</a></td>
  </tr>`;
}

function buildAdminHtml(enquiry: SponsorshipEnquiry, receivedAt: Date) {
  const interest = labelForSponsorship(SPONSORSHIP_INTERESTS, enquiry.interest);
  const budget = enquiry.budget
    ? labelForSponsorship(SPONSORSHIP_BUDGETS, enquiry.budget)
    : "Prefer to discuss";

  return `
    <div style="margin:0;padding:24px 12px;background:#F3EBDD;font-family:Arial,Helvetica,sans-serif;color:#15241F">
      <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #E6DDD0;border-top:5px solid #BE5A38;border-radius:16px;padding:30px">
        <p style="margin:0 0 8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9A5538;font-weight:700">AIVIZED AI Launchpad 2027</p>
        <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.2;color:#15241F">New sponsorship enquiry</h1>
        <p style="margin:0 0 24px;font-size:14px;color:#58685F">${escapeHtml(enquiry.name)} from ${escapeHtml(enquiry.organization)} is interested in sponsoring the Launchpad.</p>

        <h2 style="margin:0 0 8px;font-size:16px;color:#15241F">Contact</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px">
          ${detailRow("Full name", enquiry.name)}
          ${detailRow("Role", enquiry.role || "Not provided")}
          ${detailRow("Organization", enquiry.organization)}
          ${detailRow("Email", enquiry.email)}
          ${linkRow("Website", enquiry.website || undefined)}
          ${detailRow("Received", formatReceivedAt(receivedAt))}
        </table>

        <h2 style="margin:0 0 8px;font-size:16px;color:#15241F">Sponsorship</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:22px">
          ${detailRow("Interest", interest)}
          ${detailRow("Budget", budget)}
        </table>

        <h2 style="margin:0 0 8px;font-size:16px;color:#15241F">Message</h2>
        <p style="margin:0 0 18px;white-space:pre-wrap;font-size:14px;line-height:1.65;color:#15241F">${escapeHtml(enquiry.message)}</p>

        <div style="padding-top:18px;border-top:1px solid #E6DDD0;font-size:12px;line-height:1.6;color:#68766E">
          <p style="margin:0">Reply directly to this email to contact ${escapeHtml(enquiry.name)} at ${escapeHtml(enquiry.email)}.</p>
        </div>
      </div>
    </div>
  `;
}

function buildSponsorHtml(enquiry: SponsorshipEnquiry, receivedAt: Date) {
  const siteUrl = getLaunchpadSiteUrl();
  const adminEmail = getAdminEmail();
  const firstName = enquiry.name.split(/\s+/)[0] || enquiry.name;
  const interest = labelForSponsorship(SPONSORSHIP_INTERESTS, enquiry.interest);
  const budget = enquiry.budget
    ? labelForSponsorship(SPONSORSHIP_BUDGETS, enquiry.budget)
    : "Prefer to discuss";

  return `
    <div style="margin:0;padding:24px 12px;background:#F3EBDD;font-family:Arial,Helvetica,sans-serif;color:#15241F">
      <div style="max-width:640px;margin:0 auto">
        <div style="padding:8px 4px 22px">
          <img src="${siteUrl}/logo/logo.png" width="210" alt="AIVIZED" style="display:block;border:0;width:210px;height:auto" />
        </div>
        <div style="background:#FFFFFF;border:1px solid #E6DDD0;border-top:5px solid #BE5A38;border-radius:18px;overflow:hidden">
          <div style="padding:34px 34px 10px">
            <p style="margin:0 0 12px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9A5538;font-weight:700">Sponsorship enquiry received</p>
            <h1 style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:30px;line-height:1.2;font-weight:700;color:#15241F">Thank you for backing the builders.</h1>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">Hello ${escapeHtml(firstName)},</p>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">We have received your sponsorship enquiry for <strong>AIVIZED AI Launchpad 2027</strong>. Our team will review it and get back to you as soon as possible, usually within two business days.</p>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">This email confirms your enquiry only. No payment has been requested or taken.</p>
            <div style="margin:22px 0;padding:20px 22px;background:#112B24;border-radius:14px;color:#F8F3EA">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C8B8A7;font-weight:700">Your enquiry</p>
              <p style="margin:12px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Organization: <strong style="color:#F8F3EA">${escapeHtml(enquiry.organization)}</strong></p>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Interest: <strong style="color:#F8F3EA">${escapeHtml(interest)}</strong></p>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Budget: <strong style="color:#F8F3EA">${escapeHtml(budget)}</strong></p>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#D9C9B7">Received: <strong style="color:#F8F3EA">${escapeHtml(formatReceivedAt(receivedAt))}</strong></p>
            </div>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.65">AIVIZED AI Launchpad is designed to help students and developers move beyond learning and start building real-world AI products. Sponsors help make that possible.</p>
            <p style="margin:22px 0 24px">
              <a href="${siteUrl}/launchpad" style="display:inline-block;padding:14px 24px;background:#BE5A38;color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:700;border-radius:10px">Explore the Launchpad</a>
            </p>
            <p style="margin:0 0 8px;font-size:16px;line-height:1.65">If you have any questions in the meantime, simply reply to this email or contact <a href="mailto:${escapeHtml(adminEmail)}" style="color:#9A5538">${escapeHtml(adminEmail)}</a>.</p>
            <p style="margin:0 0 28px;font-size:16px;line-height:1.65"><strong>AIVIZED Team</strong></p>
          </div>
          <div style="padding:22px 34px;background:#FAF7F2;border-top:1px solid #E6DDD0">
            <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#58685F">Learn. Build. Validate. — <a href="${siteUrl}/launchpad" style="color:#9A5538">${siteUrl.replace(/^https?:\/\//, "")}/launchpad</a></p>
            <p style="margin:0 0 8px;font-size:12px;line-height:1.6;color:#6E7B74">AIVIZED AI Launchpad 2027 is an independent AIVIZED community initiative and is not an official GIAIC program.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

export async function sendSponsorEnquiryEmails(
  enquiry: SponsorshipEnquiry,
  receivedAt = new Date(),
): Promise<{ admin: EmailSendResult; sponsor: EmailSendResult }> {
  const interest = labelForSponsorship(SPONSORSHIP_INTERESTS, enquiry.interest);

  const [admin, sponsor] = await Promise.all([
    sendResendEmail({
      from: getFromEmail(),
      to: [getAdminEmail()],
      reply_to: enquiry.email,
      subject: `Sponsorship enquiry — ${enquiry.organization} (${enquiry.name})`,
      html: buildAdminHtml(enquiry, receivedAt),
    }),
    sendResendEmail({
      from: getFromEmail(),
      to: [enquiry.email],
      reply_to: getAdminEmail(),
      subject: `We received your ${LAUNCHPAD.name} sponsorship enquiry`,
      html: buildSponsorHtml(enquiry, receivedAt),
    }),
  ]);

  return { admin, sponsor };
}

export { labelForSponsorship };
