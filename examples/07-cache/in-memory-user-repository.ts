import { randomUUID } from "node:crypto";
import type { User } from "./user";
import type { UserRepository } from "./user-repository";

// A fake that keeps users in a Map. Same interface, no database.
// Used by the cache example, with an artificial delay standing in for a slow database.
export class InMemoryUserRepository implements UserRepository {
  private users = new Map<string, User>();

  constructor(private delayMs = 0) {}

  async findById(id: string) {
    await this.slow();
    return this.users.get(id) ?? null;
  }

  async findByEmail(email: string) {
    await this.slow();
    return [...this.users.values()].find((u) => u.email === email) ?? null;
  }

  async create(user: Omit<User, "id">) {
    await this.slow();
    const created = { id: randomUUID(), ...user };
    this.users.set(created.id, created);
    return created;
  }

  async update(id: string, changes: Partial<Omit<User, "id">>) {
    await this.slow();
    const existing = this.users.get(id);
    if (!existing) throw new Error(`User ${id} not found`);
    const updated = { ...existing, ...changes };
    this.users.set(id, updated);
    return updated;
  }

  private slow() {
    return new Promise((resolve) => setTimeout(resolve, this.delayMs));
  }
}
