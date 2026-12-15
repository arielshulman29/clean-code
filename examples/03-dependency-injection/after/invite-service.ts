import type { EmailSender } from "../email-sender";

// ✅ The service RECEIVES its dependency (constructor injection).
// It depends on the interface, not on Resend.
export class InviteService {
  private invited = new Set<string>();

  constructor(private email: EmailSender) {}

  async invite(studentEmail: string, courseName: string) {
    if (this.invited.has(studentEmail)) throw new Error("Already invited");
    this.invited.add(studentEmail);
    await this.email.send(
      studentEmail,
      `Join ${courseName}`,
      "Click to join the course.",
    );
  }
}
