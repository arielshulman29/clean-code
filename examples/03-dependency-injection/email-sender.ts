// What the app needs from an email provider. The app talks to this interface,
// never to Resend / SendGrid / SES directly.
export interface EmailSender {
  send(to: string, subject: string, body: string): Promise<void>;
}
