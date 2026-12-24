import { LAUNCHPAD } from "@/data/launchpadData";

export interface EmailSendResult {
  ok: boolean;
  id?: string;
  error?: string;
}

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export function getFromEmail() {
  return (
    process.env.LAUNCHPAD_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    "AIVized Website <notifications@aivized.com>"
  );
}

export function getAdminEmail() {
  return process.env.LAUNCHPAD_ADMIN_EMAIL || LAUNCHPAD.adminEmail;
}

export async function sendResendEmail(payload: Record<string, unknown>): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Launchpad email: RESEND_API_KEY is not configured");
    return { ok: false, error: "Email delivery is not configured." };
  }

  let lastError = "Resend request failed.";
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const res = await fetch(RESEND_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });

      if (res.ok) {
        const data = (await res.json().catch(() => null)) as { id?: string } | null;
        return { ok: true, id: data?.id };
      }

      const detail = await res.text().catch(() => "");
      lastError = `Resend returned ${res.status}.`;
      console.error("Launchpad email: Resend error", res.status, detail.slice(0, 500));

      if (res.status !== 429 && res.status < 500) break;
    } catch (error) {
      lastError = "Unable to reach the email service.";
      console.error("Launchpad email: Resend request failed", error instanceof Error ? error.message : error);
    }

    if (attempt === 0) {
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
  }

  return { ok: false, error: lastError };
}
