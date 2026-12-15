# 02 · Open-closed → Protected variations

## Open-closed (the code level)

> Open for extension, closed for modification.

`before/plans.ts` — every function has an `if` per plan. A new plan means editing every function.
`after/plans.ts` — the plans are **data** (a config map). A new plan is one new entry; no function changes.

Run: `pnpm test examples/02`

## Protected variations (the system level)

You can't make every line open-closed, and you shouldn't try. Instead:

1. **Predict what will change.** (How we notify students. Which payment provider. Which LLM.)
2. **Put that thing in its own module** with a small, stable public API (`notifications/index.ts`).
3. **Everything else talks only to that API.**

Look at `predicted-variations/notifications/internal/email-sender.ts`. It's bad code — and that's OK,
because the mess is **encapsulated**. With AI writing a lot of the code inside modules, the lines
_between_ modules are where your design effort goes.

How teams enforce the line in real projects: a package's `"exports"` field in `package.json`,
or a lint rule (`no-restricted-imports`) that blocks `**/internal/**` from outside the module.

## Red flags in a PR

- A new `else if (plan === "enterprise")` added to several files
- A `switch` on a type that already has cases in other files
- An import that reaches into another module's internals (`../notifications/internal/...`)
- A caller that knows _how_ something is done ("send an email") instead of _what_ happened ("student enrolled")
- A change to one feature that touches files in many unrelated modules
