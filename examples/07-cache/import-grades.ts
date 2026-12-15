// The smallest cache there is: a Map that lives only as long as one import.
// A grades CSV has 100,000 rows but only ~40 distinct courses, so the same course
// would be fetched thousands of times. With the Map: 40 fetches instead of 100,000.
// It's thrown away when the import ends, so it can't go stale: no TTL, no invalidation.

export type Course = { code: string; name: string };
export type GradeRow = { studentId: string; courseCode: string; grade: number };

type Deps = {
  fetchCourse: (code: string) => Promise<Course>; // ~50 ms: a DB query or an API call
  importGrade: (row: GradeRow, course: Course) => void;
};

export async function importGrades(
  rows: GradeRow[],
  { fetchCourse, importGrade }: Deps,
) {
  const coursesCache = new Map<string, Course>();

  for (const row of rows) {
    let course = coursesCache.get(row.courseCode);
    if (!course) {
      course = await fetchCourse(row.courseCode);
      coursesCache.set(row.courseCode, course);
    }
    importGrade(row, course);
  }
}
