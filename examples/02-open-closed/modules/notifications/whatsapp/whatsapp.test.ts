import { beforeEach, expect, it, vi } from "vitest";
import { notify } from "..";
import { outbox } from "../outbox";

beforeEach(() => {
  outbox.length = 0;
  vi.spyOn(console, "log").mockImplementation(() => {});
});

it("reaches students on WhatsApp through the same notify()", async () => {
  await notify(
    { name: "Noa", whatsapp: "+972521111111" },
    { subject: "New grade in Databases", body: "Your grade: 95" },
  );

  expect(outbox).toEqual([
    {
      channel: "whatsapp",
      to: "+972521111111",
      text: "*New grade in Databases*\nYour grade: 95",
    },
  ]);
});
