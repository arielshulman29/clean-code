import { db } from "../db";
import type { UserRepository } from "../user-repository";

// ✅ The service RECEIVES its dependency (constructor injection).
// It depends on the interface, not on Postgres.
export class SignupService {
  constructor(private users: UserRepository) {}

  async signUp(email: string, name: string) {
    const existing = await this.users.findByEmail(email);
    if (existing) throw new Error("Email already registered");
    const user = await this.users.create({ email, name });

    await db.query("INSERT INTO audit_log (action, user_id) VALUES ($1, $2)", [
      "signup",
      user.id,
    ]);

    return user;
  }
}
