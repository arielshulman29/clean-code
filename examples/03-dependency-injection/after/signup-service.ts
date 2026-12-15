import type { AuditLog } from "../audit-log";
import type { UserRepository } from "../user-repository";

// ✅ The service RECEIVES its dependencies (constructor injection).
// It depends on interfaces, not on Postgres.
export class SignupService {
  constructor(
    private users: UserRepository,
    private audit: AuditLog,
  ) {}

  async signUp(email: string, name: string) {
    const existing = await this.users.findByEmail(email);
    if (existing) throw new Error("Email already registered");
    const user = await this.users.create({ email, name });
    await this.audit.record("signup", user.id);
    return user;
  }
}
