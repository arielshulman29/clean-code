// The attendance module: a new part of the system, so a new module.
// It uses `courses/` and `notifications/` only through their public doors,
// and neither of them changed.
import { isEnrolled, type Student } from "../courses";
import { notify } from "../notifications";

const WARN_AFTER = 3;
const FINAL_WARNING_AFTER = 5;

const absences = new Map<string, string[]>(); // `${studentId}:${courseName}` → dates

export async function markAbsent(
  student: Student,
  courseName: string,
  date: string,
) {
  if (!isEnrolled(student.id, courseName)) {
    throw new Error(`${student.name} is not enrolled in ${courseName}`);
  }
  const key = `${student.id}:${courseName}`;
  const dates = [...(absences.get(key) ?? []), date];
  absences.set(key, dates);

  if (dates.length >= WARN_AFTER) {
    const final = dates.length >= FINAL_WARNING_AFTER;
    await notify(student, {
      subject: `${final ? "Final warning" : "Attendance"}: ${courseName}`,
      body: `You missed ${dates.length} classes in ${courseName}.`,
    });
  }
}

export function absencesOf(studentId: string, courseName: string): number {
  return absences.get(`${studentId}:${courseName}`)?.length ?? 0;
}
