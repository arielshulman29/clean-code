import { beforeEach, expect, it, vi } from "vitest";
import { enroll } from "../courses";
import { _reset, _sentEmails } from "../notifications/internal/email-sender";
import { absencesOf, markAbsent } from ".";

const yoni = { id: "7", email: "yoni@hit.ac.il", name: "Yoni" };

beforeEach(() => {
  _reset();
  vi.spyOn(console, "log").mockImplementation(() => {});
});

it("warns after 3 absences, through the notifications door", async () => {
  await enroll(yoni, "Algorithms");
  _reset();

  for (const date of ["2026-12-01", "2026-12-08", "2026-12-15"]) {
    await markAbsent(yoni, "Algorithms", date);
  }

  expect(absencesOf("7", "Algorithms")).toBe(3);
  expect(_sentEmails()).toEqual([
    expect.objectContaining({ subject: "Attendance: Algorithms" }),
  ]);
});
