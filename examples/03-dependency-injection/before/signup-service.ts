import { PostgresUserRepository } from "../postgres-user-repository";

// ❌ The service creates its own dependency.
// It is welded to Postgres: to test signUp you need a running database.
export class SignupService {
  private users = new PostgresUserRepository();

  async signUp(email: string, name: string) {
    const existing = await this.users.findByEmail(email);
    if (existing) throw new Error("Email already registered");
    return this.users.create({ email, name });
  }
}
