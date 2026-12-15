import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { InMemoryUserRepository } from "../03-dependency-injection/in-memory-user-repository";
import { CachedUserRepository } from "./cached-user-repository";

let db: InMemoryUserRepository;
let users: CachedUserRepository;

beforeEach(() => {
  db = new InMemoryUserRepository();
  users = new CachedUserRepository(db, 1_000);
});
afterEach(() => vi.useRealTimers());

it("second read doesn't reach the database", async () => {
  const dana = await db.create({ email: "dana@hit.ac.il", name: "Dana" });
  const spy = vi.spyOn(db, "findById");

  await users.findById(dana.id);
  await users.findById(dana.id);

  expect(spy).toHaveBeenCalledTimes(1);
});

it("an update invalidates the cached user", async () => {
  const dana = await db.create({ email: "dana@hit.ac.il", name: "Dana" });
  await users.findById(dana.id);

  await users.update(dana.id, { name: "Dana Levi" });

  expect((await users.findById(dana.id))?.name).toBe("Dana Levi");
});

it("entries expire after the TTL", async () => {
  vi.useFakeTimers({ toFake: ["Date"] }); // only fake the clock
  const dana = await db.create({ email: "dana@hit.ac.il", name: "Dana" });
  const spy = vi.spyOn(db, "findById");

  await users.findById(dana.id);
  vi.setSystemTime(Date.now() + 1_001);
  await users.findById(dana.id);

  expect(spy).toHaveBeenCalledTimes(2);
});
