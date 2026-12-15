import { beforeEach, expect, it, vi } from "vitest";
import { enroll } from "./courses/enroll";
import { _reset, _sentEmails } from "./notifications/internal/email-sender";

beforeEach(() => {
  _reset();
  vi.spyOn(console, "log").mockImplementation(() => {});
});

it("enrolling notifies the student", async () => {
  await enroll({ id: "1", email: "dana@hit.ac.il", name: "Dana" }, "Databases");
  expect(_sentEmails()).toEqual([
    expect.objectContaining({
      to: "dana@hit.ac.il",
      subject: "You're enrolled in Databases",
    }),
  ]);
});
