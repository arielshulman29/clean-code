import type { User } from "../03-dependency-injection/user";
import type { UserRepository } from "../03-dependency-injection/user-repository";
import { TtlCache } from "./ttl-cache";

// Cache-aside, as a wrapper around ANY UserRepository.
// Same interface in, same interface out: the services using it don't change (DI),
// and the real repository doesn't change either (open-closed).
export class CachedUserRepository implements UserRepository {
  private byId: TtlCache<User | null>;

  constructor(
    private inner: UserRepository,
    ttlMs = 60_000,
  ) {
    this.byId = new TtlCache(ttlMs);
  }

  async findById(id: string) {
    const cached = this.byId.get(id);
    if (cached !== undefined) return cached; // hit: skip the database

    const user = await this.inner.findById(id); // miss: ask the real source
    this.byId.set(id, user); // remember it for next time
    return user;
  }

  // Not cached: signup uses it to check uniqueness, so it must always be fresh.
  findByEmail(email: string) {
    return this.inner.findByEmail(email);
  }

  create(user: Omit<User, "id">) {
    return this.inner.create(user);
  }

  async update(id: string, changes: Partial<Omit<User, "id">>) {
    const updated = await this.inner.update(id, changes);
    this.byId.delete(id); // invalidate: the cached copy is now wrong
    return updated;
  }
}
