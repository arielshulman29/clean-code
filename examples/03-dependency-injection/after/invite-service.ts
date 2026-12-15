import type { EmailSender } from "../email-sender";
import type { SmsSender } from "../sms-sender";

// ✅ The service RECEIVES its dependency (constructor injection).
// It depends on interfaces, not on Resend or Twilio.
export class InviteService {
  private invited = new Set<string>();

  constructor(
    private email: EmailSender,
    private sms: SmsSender,
  ) {}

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
