import type { Handler } from "./handlers";
import type { Job, JobQueue } from "./job-queue";

type WorkerOptions = {
  concurrency: number; // how many jobs run at once — this is the memory budget: N × one job
  maxAttempts: number; // after this many failures, give up
  pollMs: number; // how often to check an empty queue
};

// The worker: a loop that takes a job, runs its handler, and deals with failure.
// In production it runs as its own process (its own container, with its own memory and CPU),
// so heavy jobs can never take the API down.
export function startWorker(
  queue: JobQueue,
  handlers: Record<string, Handler>,
  { concurrency, maxAttempts, pollMs }: WorkerOptions,
) {
  let running = 0;
  let stopped = false;

  async function run(job: Job) {
    running++;
    job.attempts++;
    try {
      const handler = handlers[job.type];
      if (!handler) throw new Error(`No handler for ${job.type}`);
      await handler(job.payload);
    } catch (err) {
      if (job.attempts < maxAttempts) {
        const backoff = 200 * 2 ** job.attempts; // 400ms, 800ms, 1.6s...
        console.log(
          `  job ${job.id} failed (${(err as Error).message}), retry in ${backoff}ms`,
        );
        queue.retryLater(job, backoff);
      } else {
        console.log(`  job ${job.id} gave up after ${job.attempts} attempts`); // → alert / dead-letter
      }
    } finally {
      running--;
    }
  }

  const timer = setInterval(() => {
    while (!stopped && running < concurrency) {
      const job = queue.take();
      if (!job) break;
      void run(job);
    }
  }, pollMs);

  return {
    stop: () => {
      stopped = true;
      clearInterval(timer);
    },
    isIdle: () => running === 0 && queue.size() === 0,
  };
}
