import { sendEmail } from "../notifications/internal/email-sender";

type Student = { id: string; email: string; name: string; phone?: string };

export async function publishGrade(
  student: Student,
  courseName: string,
  grade: number,
) {
  // ...save the grade...

  const subject = `📊 ${courseName}: your grade is in`;
  const body = `Hi ${student.name},\n\nYou got ${grade} in ${courseName}.`;

  if (student.phone) {
    // TODO: WhatsApp once we have the API key
    console.log(`[whatsapp] would send to ${student.phone}`);
  }
  await sendEmail(student.email, subject, body);
}
