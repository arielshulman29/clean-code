// Stand-in for a real database client (pg, Supabase, Drizzle...).
// In this repo there's no database, so every query fails — exactly what
// happens in a test when code is hard-wired to the real DB and none is running.
export const db = {
  async query<T>(_sql: string, _params: unknown[] = []): Promise<T[]> {
    throw new Error(
      "connect ECONNREFUSED 127.0.0.1:5432 (no database running)",
    );
  },
};
