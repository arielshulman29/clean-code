import type { UserRepository } from "../user-repository";

// ✅ The service RECEIVES its dependency (constructor injection).
// It depends on the interface, not on Postgres.
export class SignupService {
  constructor(private users: UserRepository) {}

  async signUp(email: string, name: string) {
    const existing = await this.users.findByEmail(email);
    if (existing) throw new Error("Email already registered");
    return this.users.create({ email, name });
  }
}
