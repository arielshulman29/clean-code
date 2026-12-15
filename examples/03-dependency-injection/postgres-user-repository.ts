import { db } from "./db";
import type { User } from "./user";
import type { UserRepository } from "./user-repository";

// The real implementation. Production uses this one.
export class PostgresUserRepository implements UserRepository {
  async findById(id: string) {
    const rows = await db.query<User>("SELECT * FROM users WHERE id = $1", [
      id,
    ]);
    return rows[0] ?? null;
  }

  async findByEmail(email: string) {
    const rows = await db.query<User>("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    return rows[0] ?? null;
  }

  async create(user: Omit<User, "id">) {
    const rows = await db.query<User>(
      "INSERT INTO users (email, name) VALUES ($1, $2) RETURNING *",
      [user.email, user.name],
    );
    return rows[0]!;
  }

  async update(id: string, changes: Partial<Omit<User, "id">>) {
    const rows = await db.query<User>(
      "UPDATE users SET email = COALESCE($2, email), name = COALESCE($3, name) WHERE id = $1 RETURNING *",
      [id, changes.email, changes.name],
    );
    return rows[0]!;
  }
}
