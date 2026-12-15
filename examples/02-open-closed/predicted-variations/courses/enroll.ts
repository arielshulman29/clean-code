// The courses module uses notifications through its public door only.
import { notify } from "../notifications";

// ❌ Red flag in a PR — reaching past the door into another module's internals:
// import { sendEmail } from "../notifications/internal/email-sender";

type Student = { id: string; email: string; name: string };

export async function enroll(
  student: Student,
  courseName: string,
): Promise<void> {
  // ...save the enrollment...
  await notify(student, { type: "enrolled", courseName });
}
