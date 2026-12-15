// The notifications module's public door: the ONLY file other modules import.
// It knows how to reach a student. It knows nothing about courses, grades or attendance,
// so a new feature can use it without changing it.

import { sendEmail } from "./internal/email-sender";

export type Recipient = { email: string; name: string };
export type Message = { subject: string; body: string };

export async function notify(to: Recipient, message: Message): Promise<void> {
  await sendEmail(
    to.email,
    message.subject,
    `Hi ${to.name},\n\n${message.body}`,
  );
}
