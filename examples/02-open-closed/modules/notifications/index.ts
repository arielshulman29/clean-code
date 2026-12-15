// The notifications module's public door: the ONLY file other modules import.
// It doesn't know any provider by name. It asks each one: can you reach this person?
import { providers } from "./providers";
import type { Message, Recipient } from "./provider";

export type { Message, Recipient };

export async function notify(to: Recipient, message: Message): Promise<void> {
  const reachable = providers.filter((p) => p.canReach(to));
  if (reachable.length === 0) throw new Error(`No way to reach ${to.name}`);
  await Promise.all(reachable.map((p) => p.send(to, message)));
}
