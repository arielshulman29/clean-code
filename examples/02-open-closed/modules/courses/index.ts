// The courses module: enrolling students in courses.
import { notify } from "../notifications";

export type Student = { id: string; email: string; name: string };

const enrollments = new Map<string, Set<string>>(); // courseName → student ids

export async function enroll(
  student: Student,
  courseName: string,
): Promise<void> {
  if (!enrollments.has(courseName)) enrollments.set(courseName, new Set());
  enrollments.get(courseName)!.add(student.id);

  await notify(student, {
    subject: `You're enrolled in ${courseName}`,
    body: "See you in class!",
  });
}

export function isEnrolled(studentId: string, courseName: string): boolean {
  return enrollments.get(courseName)?.has(studentId) ?? false;
}
