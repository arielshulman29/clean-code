# 03 · Dependency injection

> Don't create what you depend on. Receive it.

| File                           | Role                                                    |
| ------------------------------ | ------------------------------------------------------- |
| `user-repository.ts`           | The interface: what the app needs from "user storage"   |
| `postgres-user-repository.ts`  | The real implementation (SQL)                           |
| `in-memory-user-repository.ts` | A fake with the same interface, for tests               |
| `before/signup-service.ts`     | ❌ `new PostgresUserRepository()` inside the service    |
| `after/signup-service.ts`      | ✅ The repository comes in through the constructor      |
| `after/app.ts`                 | Composition root: the one place that picks the real one |

Run: `pnpm test examples/03` — the "before" test fails with `ECONNREFUSED`, because there is no database.
The "after" tests run in milliseconds with the fake.

## Red flags in a PR

- `new SomeRealThing()` or `import { db }` inside business logic
- A test that needs `vi.mock("../db")` to work — the code wasn't built to be tested
- A test that only passes when Postgres / Redis / an API key is available locally
- A function whose signature doesn't show what it really depends on
