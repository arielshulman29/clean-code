# 04 · Worker

Some work is too slow (resize an image, generate a PDF) or too unreliable (call an email provider)
to do while the user waits. So the API **writes the job down** and answers `202 Accepted`,
and a **worker** — a separate loop, usually a separate process — does it in the background.

| File           | Role                                                           |
| -------------- | -------------------------------------------------------------- |
| `api.ts`       | The request handler: enqueue, answer 202                       |
| `job-queue.ts` | `JobQueue` interface + an in-memory implementation             |
| `handlers.ts`  | One handler per job type (a config map, like example 02)       |
| `worker.ts`    | The loop: take → run → on failure retry with backoff → give up |

Run: `pnpm worker:demo` · Tests: `pnpm test examples/04`

## What a worker gives you

- **Fast responses** — the user doesn't wait for the slow part
- **Retries** — a flaky email provider doesn't become a user-facing error
- **Concurrency control** — at most N jobs at once, so you don't overload anything
- **Scale separately** — 2 API containers, 10 worker containers, if that's where the work is

## What this version can't do

The queue lives in memory. Crash, deploy, or scale to two machines and the jobs are lost or invisible
to the other machine. That's why the queue is a **separate service** in real systems — next: message queues vs Temporal.
