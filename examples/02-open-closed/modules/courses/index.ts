// The courses module: enrolling students in courses.
import { notify, notifyAttendanceWarning } from "../notifications";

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

// Attendance
const absences = new Map<string, string[]>(); // studentId → dates

export async function markAbsent(
  student: Student,
  courseName: string,
  date: string,
) {
  const dates = [...(absences.get(student.id) ?? []), date];
  absences.set(student.id, dates);
  if (dates.length >= 3) {
    await notifyAttendanceWarning(student, courseName, dates.length);
  }
}
