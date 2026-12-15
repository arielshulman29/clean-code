// The WhatsApp provider module (pretend Meta Cloud API).
// A new provider = this new folder + one line in providers.ts.
import { outbox } from "../outbox";
import type { NotificationProvider } from "../provider";

export const whatsappProvider: NotificationProvider = {
  name: "whatsapp",
  canReach: (to) => Boolean(to.whatsapp),
  async send(to, message) {
    // WhatsApp supports formatting: bold subject, then the body
    outbox.push({
      channel: "whatsapp",
      to: to.whatsapp!,
      text: `*${message.subject}*\n${message.body}`,
    });
  },
};
