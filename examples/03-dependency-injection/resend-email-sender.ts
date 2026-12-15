import type { EmailSender } from "./email-sender";

// The real implementation: an HTTP call to an email provider (Resend here).
// Production uses this one. Every call sends a real email to a real inbox.
export class ResendEmailSender implements EmailSender {
  async send(to: string, subject: string, body: string) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY is not set");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "DevLab <noreply@devlab.example>",
        to,
        subject,
        text: body,
      }),
    });
    if (!res.ok) throw new Error(`Resend failed: ${res.status}`);
  }
}
