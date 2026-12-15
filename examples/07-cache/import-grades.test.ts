import { expect, it } from "vitest";
import { importGrades, type GradeRow } from "./import-grades";

it("fetches each course once, however many rows it has", async () => {
  const rows: GradeRow[] = Array.from({ length: 1_000 }, (_, i) => ({
    studentId: `s${i}`,
    courseCode: `CS10${i % 4}`, // 4 distinct courses
    grade: 80,
  }));
  const fetched: string[] = [];
  let imported = 0;

  await importGrades(rows, {
    fetchCourse: async (code) => {
      fetched.push(code);
      return { code, name: `Course ${code}` };
    },
    importGrade: () => imported++,
  });

  expect(fetched).toEqual(["CS100", "CS101", "CS102", "CS103"]);
  expect(imported).toBe(1_000);
});
