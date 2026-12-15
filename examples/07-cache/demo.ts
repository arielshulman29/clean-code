import { InMemoryUserRepository } from "../03-dependency-injection/in-memory-user-repository";
import { CachedUserRepository } from "./cached-user-repository";

// Run: pnpm cache:demo
// The "database" takes 200ms per query, like a real one under load.
const db = new InMemoryUserRepository(200);
const users = new CachedUserRepository(db, 60_000);

const dana = await db.create({ email: "dana@hit.ac.il", name: "Dana" });

async function timed(label: string, fn: () => Promise<unknown>) {
  const start = performance.now();
  const result = await fn();
  console.log(
    `${label.padEnd(28)} ${(performance.now() - start).toFixed(0).padStart(4)}ms`,
    JSON.stringify(result),
  );
}

await timed("1st findById (miss)", () => users.findById(dana.id));
await timed("2nd findById (hit)", () => users.findById(dana.id));
await timed("3rd findById (hit)", () => users.findById(dana.id));
await timed("update name (invalidates)", () =>
  users.update(dana.id, { name: "Dana Levi" }),
);
await timed("findById after update (miss)", () => users.findById(dana.id));
