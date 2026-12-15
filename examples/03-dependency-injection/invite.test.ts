import { describe, expect, it, vi } from "vitest";
import { InviteService as CoupledInviteService } from "./before/invite-service";
import { InviteService } from "./after/invite-service";
import { FakeEmailSender } from "./fake-email-sender";

describe("before: coupled to the real email provider", () => {
  it("can't run without a real API key (and with one, it emails real people)", async () => {
    delete process.env.RESEND_API_KEY;
    const service = new CoupledInviteService();
    await expect(service.invite("dana@hit.ac.il", "Databases")).rejects.toThrow(
      "RESEND_API_KEY is not set",
    );
  });
});

describe("after: email sender injected", () => {
  it("sends the invite", async () => {
    const email = new FakeEmailSender();
    const service = new InviteService(email);

    await service.invite("dana@hit.ac.il", "Databases");

    expect(email.sent).toEqual([
      {
        to: "dana@hit.ac.il",
        subject: "Join Databases",
        body: "See you!",
      },
    ]);
  });

  it("doesn't invite the same student twice", async () => {
    const email = new FakeEmailSender();
    const service = new InviteService(email);
    await service.invite("dana@hit.ac.il", "Databases");

    await expect(service.invite("dana@hit.ac.il", "Databases")).rejects.toThrow(
      "Already invited",
    );
    expect(email.sent).toHaveLength(1);
  });

  it("also sends an SMS when there's a phone number", async () => {
    // SMS goes straight to Twilio, so stub fetch and fake the credentials
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    process.env.TWILIO_ACCOUNT_SID = "test";
    process.env.TWILIO_AUTH_TOKEN = "test";

    const service = new InviteService(new FakeEmailSender());
    await expect(
      service.invite("dana@hit.ac.il", "Databases", "+972501234567"),
    ).resolves.not.toThrow();
  });
});
