// The grades module: a NEW part of the system, added as its own module.
// Adding it changed zero lines in `courses/` and `notifications/`:
// it only uses their public doors.
import { isEnrolled, type Student } from "../courses";
import { notify } from "../notifications";

const grades = new Map<string, number>(); // `${studentId}:${courseName}` → grade

export async function publishGrade(
  student: Student,
  courseName: string,
  grade: number,
) {
  if (!isEnrolled(student.id, courseName)) {
    throw new Error(`${student.name} is not enrolled in ${courseName}`);
  }
  grades.set(`${student.id}:${courseName}`, grade);

  await notify(student, {
    subject: `New grade in ${courseName}`,
    body: `Your grade: ${grade}`,
  });
}

export function gradeOf(
  studentId: string,
  courseName: string,
): number | undefined {
  return grades.get(`${studentId}:${courseName}`);
}
