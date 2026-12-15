# 07 · Cache

Reading the same thing again and again from a slow source? Keep a copy close by.

**Cache-aside**, the most common pattern:

```
read:   cache hit?  → return it
        cache miss? → read the DB → store in cache → return it
write:  write the DB → delete the cached copy (invalidate)
```

| File                           | Role                                                                             |
| ------------------------------ | -------------------------------------------------------------------------------- |
| `user-repository.ts`           | The repository pattern: the app talks to this interface, not to SQL              |
| `in-memory-user-repository.ts` | A stand-in for the database, with a 200ms delay                                  |
| `import-grades.ts`             | The simplest cache: `coursesCache`, a Map that lives for one import              |
| `ttl-cache.ts`                 | A `Map` with expiry times. That's all a cache is.                                |
| `cached-user-repository.ts`    | Wraps any `UserRepository` (the repository pattern). Nothing else had to change. |
| `demo.ts`                      | 200ms → 0ms → 0ms → update → 200ms                                               |

Run: `pnpm cache:demo` · Tests: `pnpm test examples/07`

## The two hard questions

1. **When does a copy go stale?** Pick a TTL you can live with, and invalidate on writes you control.
2. **Where does the cache live?** A `Map` lives in one process. Run 3 API instances and you have
   3 different caches — an update on instance A leaves B and C stale. That's what Redis is for:
   one shared cache outside your processes.

## Red flags in a PR

- A cache with no TTL and no invalidation ("we'll clear it manually")
- Caching something that must be exact: balances, stock, permissions, uniqueness checks
- An in-memory cache in a service that runs on more than one instance
- Caching added inside business logic instead of around the data source
