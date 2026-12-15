import type { User } from "./user";

// The repository pattern: the rest of the app talks to this interface,
// never to SQL. How users are stored is the repository's problem.
export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: Omit<User, "id">): Promise<User>;
  update(id: string, changes: Partial<Omit<User, "id">>): Promise<User>;
}
