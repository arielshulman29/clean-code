// The contract every notification provider implements.
// The notifications module only knows this shape, never a provider's details.
export type Recipient = {
  name: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
};
export type Message = { subject: string; body: string };

export interface NotificationProvider {
  name: string;
  canReach(to: Recipient): boolean;
  send(to: Recipient, message: Message): Promise<void>;
}
