import { beforeEach, expect, it, vi } from "vitest";
import { notify } from ".";
import { outbox } from "./outbox";

beforeEach(() => {
  outbox.length = 0;
  vi.spyOn(console, "log").mockImplementation(() => {});
});

const message = { subject: "New grade in Databases", body: "Your grade: 95" };

it("sends through every provider that can reach the student", async () => {
  await notify(
    { name: "Dana", email: "dana@hit.ac.il", phone: "+972501234567" },
    message,
  );

  expect(outbox.map((m) => m.channel).sort()).toEqual(["email", "sms"]);
});

it("skips providers that can't reach the student", async () => {
  await notify({ name: "Yoni", email: "yoni@hit.ac.il" }, message);

  expect(outbox).toEqual([
    expect.objectContaining({ channel: "email", to: "yoni@hit.ac.il" }),
  ]);
});

it("fails loudly when nobody can reach the student", async () => {
  await expect(notify({ name: "Ghost" }, message)).rejects.toThrow(
    "No way to reach Ghost",
  );
});
