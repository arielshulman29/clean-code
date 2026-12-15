// The email provider module. Its public door is this file;
// internal/ is its own business (and it's messy — that's fine).
import type { NotificationProvider } from "../provider";
import { sendEmail } from "./internal/resend-client";

export const emailProvider: NotificationProvider = {
  name: "email",
  canReach: (to) => Boolean(to.email),
  send: (to, message) =>
    sendEmail(to.email!, message.subject, `Hi ${to.name},\n\n${message.body}`),
};
