# 02 · Open-closed

> Open for extension, closed for modification:
> add new behavior by **adding** code, not by **editing** code that already works.

It applies at two levels.

## 1. In the code: data instead of `if`s

`before/plans.ts` — every function has an `if` per plan. A new plan means editing every function.
`after/plans.ts` — the plans are **data** (a config map). A new plan is one new entry; no function changes.

## 2. In the system: a new part gets its own module

`modules/` has three modules. Each one exposes a public door (`index.ts`) and keeps the rest private.

| Module           | What it owns                                            |
| ---------------- | ------------------------------------------------------- |
| `courses/`       | Enrollments                                             |
| `notifications/` | How we reach a student (email today, WhatsApp tomorrow) |
| `grades/`        | Grades — **the newest module**                          |

`grades/` was added without changing a single line in `courses/` or `notifications/`.
It only calls their public doors (`isEnrolled`, `notify`).

Look inside `notifications/internal/email-sender.ts`: it's messy code. That's acceptable, because
nothing outside the module can reach it. With AI writing much of the code _inside_ modules, the
boundaries _between_ modules are where your design effort pays off. (In a real monorepo you enforce
the door with the `"exports"` field of the module's `package.json`, or a lint rule.)

Run: `pnpm test examples/02`

## Red flags in a PR

- A new `else if (plan === "enterprise")` added to several files
- A `switch` on a type that already has cases in other files
- A new feature that lives inside other modules instead of its own folder
- A feature-specific change to a shared module (`notifyAttendance()` inside `notifications/`)
- An import that reaches into another module's internals (`../notifications/internal/...`)
