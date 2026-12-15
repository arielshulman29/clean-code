import { beforeEach, expect, it, vi } from "vitest";
import { enroll } from "./courses";
import { gradeOf, publishGrade } from "./grades";
import { _reset, _sentEmails } from "./notifications/internal/email-sender";

const dana = { id: "1", email: "dana@hit.ac.il", name: "Dana" };

beforeEach(() => {
  _reset();
  vi.spyOn(console, "log").mockImplementation(() => {});
});

it("enrolling notifies the student", async () => {
  await enroll(dana, "Databases");
  expect(_sentEmails()).toEqual([
    expect.objectContaining({
      to: "dana@hit.ac.il",
      subject: "You're enrolled in Databases",
    }),
  ]);
});

it("the grades module works through the other modules' public doors", async () => {
  await enroll(dana, "Cloud");
  await publishGrade(dana, "Cloud", 95);

  expect(gradeOf("1", "Cloud")).toBe(95);
  expect(_sentEmails().at(-1)).toMatchObject({ subject: "New grade in Cloud" });
});

it("can't grade a student who isn't enrolled", async () => {
  await expect(publishGrade(dana, "Compilers", 80)).rejects.toThrow(
    "not enrolled",
  );
});
