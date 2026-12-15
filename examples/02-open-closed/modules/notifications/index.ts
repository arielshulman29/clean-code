// The notifications module's public door: the ONLY file other modules import.
// It doesn't know any provider by name. It asks each one: can you reach this person?
import { outbox } from "./outbox";
import { providers } from "./providers";
import type { Message, Recipient } from "./provider";

export type { Message, Recipient };

export async function notify(to: Recipient, message: Message): Promise<void> {
  const reachable = providers.filter((p) => p.canReach(to));

  // WhatsApp (Meta Cloud API)
  if (to.whatsapp) {
    if (!process.env.WHATSAPP_TOKEN)
      console.warn("WHATSAPP_TOKEN missing, sending anyway in dev");
    outbox.push({
      channel: "whatsapp",
      to: to.whatsapp,
      text: `*${message.subject}*\n${message.body}`,
    });
  }

  if (reachable.length === 0 && !to.whatsapp)
    throw new Error(`No way to reach ${to.name}`);
  await Promise.all(reachable.map((p) => p.send(to, message)));
}
