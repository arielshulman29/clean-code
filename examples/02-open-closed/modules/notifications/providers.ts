import { emailProvider } from "./email";
import { smsProvider } from "./sms";
import { whatsappProvider } from "./whatsapp";
import type { NotificationProvider } from "./provider";

// Every provider the app can send through.
// A new provider = a new folder + one line here. Nothing else changes.
export const providers: NotificationProvider[] = [
  emailProvider,
  smsProvider,
  whatsappProvider,
];
