# 04 · Worker

Some work is **heavy**: resizing a 20 MB photo, generating a PDF, transcoding a video.
It can take hundreds of MB of memory and a full CPU core. Your API container might have 512 MB in total,
shared by every request it serves. Run three heavy jobs inside requests at the same time and the
container runs out of memory and gets killed, taking every other user's request down with it.

So the API **doesn't do heavy work**. It writes the job down and answers `202 Accepted`, and a
**worker** — a separate process with its own memory and CPU — does it in the background.

| File           | Role                                                                     |
| -------------- | ------------------------------------------------------------------------ |
| `api.ts`       | The request handler: enqueue, answer 202                                 |
| `job-queue.ts` | `JobQueue` interface + an in-memory implementation                       |
| `handlers.ts`  | One handler per job type (a config map, like example 02)                 |
| `worker.ts`    | The loop: take → run (at most N at once) → on failure retry with backoff |

Run: `pnpm worker:demo` · Tests: `pnpm test examples/04`

## What a worker gives you

- **Isolation** — heavy jobs can't eat the API's memory or CPU; the API stays responsive
- **A memory budget** — `concurrency` caps how many jobs run at once, so a worker never uses more than N × the memory of one job
- **Its own size and scale** — small API containers, big worker containers; more workers when the queue grows
- **Retries** — a job that fails (or a worker that crashes) can be tried again
- **The user doesn't wait** — the request returns right away

## What this version can't do

The queue lives in memory, in the same process as the API, which is only good for learning the pattern.
Crash, deploy, or scale to two machines and the jobs are lost or invisible to the other machine.
In real systems the queue is a **separate service** and the worker a **separate process** — next:
message queues vs Temporal.
