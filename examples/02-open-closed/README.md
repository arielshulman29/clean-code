# 02 · Open-closed

> Open for extension, closed for modification:
> add new behavior by **adding** code, not by **editing** code that already works.

It applies at two levels.

## 1. In the code: data instead of `if`s

`before/plans.ts` — every function has an `if` per plan. A new plan means editing every function.
`after/plans.ts` — the plans are **data** (a config map). A new plan is one new entry; no function changes.

## 2. In the system: each part gets its own module

`modules/notifications/` sends messages to students. Every **provider** (email, SMS…) is its own module:

```
notifications/
├─ index.ts        ← the public door: notify(recipient, message)
├─ provider.ts     ← the contract every provider implements
├─ providers.ts    ← the list of providers: one line each
├─ email/
│  ├─ index.ts
│  └─ internal/resend-client.ts   (messy, and nobody outside email/ sees it)
└─ sms/
   └─ index.ts
```

`notify()` never names a provider. It asks each one "can you reach this person?" and sends through
those that can. Adding WhatsApp means a new `whatsapp/` folder and one line in `providers.ts`:
`index.ts`, `email/` and `sms/` don't change.

The alternative is one large `notifications.ts` with every provider inside it, an `if` per channel,
and every new provider editing the same file (see PR #12).

Look inside `email/internal/resend-client.ts`: it's messy code. That's acceptable, because nothing
outside `email/` can reach it. With AI writing much of the code _inside_ modules, the boundaries
_between_ modules are where your design effort pays off. (In a real monorepo you enforce the door
with the `"exports"` field of the module's `package.json`, or a lint rule.)

Run: `pnpm test examples/02`

## Red flags in a PR

- A new `else if (plan === "enterprise")` added to several files
- A `switch` on a type that already has cases in other files
- A new provider or feature added inside an existing module instead of its own folder
- One module that knows every provider by name (`if (to.whatsapp) … if (to.phone) …`)
- An import that reaches into another module's internals (`../email/internal/...`)
