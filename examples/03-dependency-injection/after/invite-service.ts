import type { EmailSender } from "../email-sender";
import { TwilioSmsSender } from "../twilio-sms-sender";

// ✅ The service RECEIVES its dependency (constructor injection).
// It depends on the interface, not on Resend.
export class InviteService {
  private invited = new Set<string>();
  private sms = new TwilioSmsSender();

  constructor(private email: EmailSender) {}

  async invite(studentEmail: string, courseName: string, phone?: string) {
    if (this.invited.has(studentEmail)) throw new Error("Already invited");
    this.invited.add(studentEmail);
    await this.email.send(studentEmail, `Join ${courseName}`, "See you!");
    if (phone) {
      await this.sms.send(
        phone,
        `You're invited to ${courseName}. Check your email!`,
      );
    }
  }
}
