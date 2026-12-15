import { describe, expect, it } from "vitest";
import * as before from "./before/plans";
import * as after from "./after/plans";

describe("before and after behave the same", () => {
  for (const plan of ["free", "pro", "team"] as const) {
    it(plan, () => {
      expect(after.maxProjects(plan)).toBe(before.maxProjects(plan));
      expect(after.monthlyPrice(plan)).toBe(before.monthlyPrice(plan));
      expect(after.canExportPdf(plan)).toBe(before.canExportPdf(plan));
    });
  }
});

it("enterprise is just another entry", () => {
  expect(after.maxProjects("enterprise")).toBe(Infinity);
  expect(after.canExportPdf("enterprise")).toBe(true);
});
