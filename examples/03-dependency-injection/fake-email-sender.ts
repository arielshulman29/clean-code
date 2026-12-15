import type { EmailSender } from "./email-sender";

// A fake with the same interface: it only remembers what it was asked to send.
// Tests use it to check WHAT would have been sent, without sending anything.
export class FakeEmailSender implements EmailSender {
  sent: { to: string; subject: string; body: string }[] = [];

  async send(to: string, subject: string, body: string) {
    this.sent.push({ to, subject, body });
  }
}
