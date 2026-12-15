// The ONLY file other modules may import from `notifications/`.
// This is the stable line: callers say WHAT happened, never HOW it is delivered.
//
// Predicted variation: how we reach students will change
// (email today, WhatsApp next semester, push notifications some day).
// When it does, only the files inside `notifications/` change.

import { sendEmail } from "./internal/email-sender";

export type NotificationEvent =
  | { type: "enrolled"; courseName: string }
  | { type: "grade-published"; courseName: string; grade: number };

export type Recipient = { email: string; name: string };

export async function notify(
  to: Recipient,
  event: NotificationEvent,
): Promise<void> {
  await sendEmail(
    to.email,
    subjectFor(event),
    `Hi ${to.name},\n\n${bodyFor(event)}`,
  );
}

function subjectFor(event: NotificationEvent): string {
  switch (event.type) {
    case "enrolled":
      return `You're enrolled in ${event.courseName}`;
    case "grade-published":
      return `New grade in ${event.courseName}`;
  }
}

function bodyFor(event: NotificationEvent): string {
  switch (event.type) {
    case "enrolled":
      return `See you in class!`;
    case "grade-published":
      return `Your grade: ${event.grade}`;
  }
}
