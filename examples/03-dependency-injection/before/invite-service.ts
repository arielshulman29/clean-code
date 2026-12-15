import { ResendEmailSender } from "../resend-email-sender";

// ❌ The service creates its own dependency.
// It is welded to Resend: every test run either fails (no API key)
// or, worse, emails real students.
export class InviteService {
  private email = new ResendEmailSender();
  private invited = new Set<string>();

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
