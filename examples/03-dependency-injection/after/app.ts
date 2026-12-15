import { ResendEmailSender } from "../resend-email-sender";
import { TwilioSmsSender } from "../sms-sender";
import { InviteService } from "./invite-service";

// The composition root: the ONE place that decides which real implementations
// the app uses. Tests build their own InviteService with a fake instead.
export const inviteService = new InviteService(
  new ResendEmailSender(),
  new TwilioSmsSender(),
);
