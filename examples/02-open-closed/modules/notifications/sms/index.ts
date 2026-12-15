// The SMS provider module (pretend Twilio).
import { outbox } from "../outbox";
import type { NotificationProvider } from "../provider";

export const smsProvider: NotificationProvider = {
  name: "sms",
  canReach: (to) => Boolean(to.phone) && !to.whatsapp, // WhatsApp replaces SMS
  async send(to, message) {
    // SMS is short: subject only
    outbox.push({ channel: "sms", to: to.phone!, text: message.subject });
  },
};
