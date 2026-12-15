// What the app needs from an SMS provider: an interface, like EmailSender.
export interface SmsSender {
  send(phone: string, text: string): Promise<void>;
}

// The real one: Twilio. Production uses this.
export class TwilioSmsSender implements SmsSender {
  async send(phone: string, text: string) {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    if (!sid || !token) throw new Error("Twilio credentials are not set");

    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: "POST",
        headers: { Authorization: `Basic ${btoa(`${sid}:${token}`)}` },
        body: new URLSearchParams({
          To: phone,
          From: "+15550001234",
          Body: text,
        }),
      },
    );
    if (!res.ok) throw new Error(`Twilio failed: ${res.status}`);
  }
}

// The fake: remembers what it was asked to send.
export class FakeSmsSender implements SmsSender {
  sent: { phone: string; text: string }[] = [];

  async send(phone: string, text: string) {
    this.sent.push({ phone, text });
  }
}
