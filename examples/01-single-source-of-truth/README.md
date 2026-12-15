# 01 · Single source of truth (SoT)

Every fact in the system (a VAT rate, a password rule, a type) should be defined **once**.
Everything else imports it.

| Folder    | What you see                                                                                      |
| --------- | ------------------------------------------------------------------------------------------------- |
| `before/` | VAT written in two files (one got updated, one didn't). Password rule written twice, differently. |
| `after/`  | `shared/pricing.ts` owns VAT. `shared/signup-schema.ts` owns the signup rules **and** the type.   |

Run: `pnpm test examples/01`

## The same idea, one level up

The code version is "import the constant, don't copy it". The bigger versions:

- **Package** — `packages/shared` in a monorepo: client and server import the same schema.
- **Design system** — one `<Button>`; nobody re-creates it with their own colors.
- **Service** — one service owns a piece of data (only the users service writes `users`). Everyone else asks it.

## Red flags in a PR

- A literal that already exists somewhere else (`0.18`, `"active"`, `8`)
- A function copied and slightly changed instead of imported
- A type written by hand that mirrors a schema / DB table / API response
- A second component that looks like one from the design system
- Service B reading or writing service A's tables directly
