# 03 · Dependency injection

> Don't create what you depend on. Receive it.

The example: inviting a student to a course sends an email through an email provider (Resend).
A database can run in a test (Docker, an in-memory one); an external service can't, or shouldn't:
every test run would email real people, need a real API key, and fail when the provider is down.

| File                       | Role                                                     |
| -------------------------- | -------------------------------------------------------- |
| `email-sender.ts`          | The interface: what the app needs from an email provider |
| `resend-email-sender.ts`   | The real implementation (an HTTP call to Resend)         |
| `fake-email-sender.ts`     | A fake with the same interface, for tests                |
| `before/invite-service.ts` | ❌ `new ResendEmailSender()` inside the service          |
| `after/invite-service.ts`  | ✅ The sender comes in through the constructor           |
| `after/app.ts`             | Composition root: the one place that picks the real one  |

Run: `pnpm test examples/03`. The "before" test fails without `RESEND_API_KEY`, and with one it
would email Dana for real. The "after" tests run in milliseconds with the fake, and can check
exactly what would have been sent.

The same idea applied to a database is the **repository pattern** (`UserRepository`, used in
example 07): the app talks to an interface, and Postgres is one implementation of it.

## Red flags in a PR

- `new SomeRealThing()`, `fetch("https://api.some-provider...")` or `import { db }` inside business logic
- A test that needs `vi.mock(...)` or `vi.stubGlobal("fetch", ...)` to work — the code wasn't built to be tested
- A test that only passes with a real API key, or that sends real emails / SMS / payments
- A function whose signature doesn't show what it really depends on
