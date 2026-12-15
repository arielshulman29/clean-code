export type Job = {
  id: number;
  type: string;
  payload: unknown;
  attempts: number;
};

// The worker only knows this interface. Swap the in-memory version for
// BullMQ / SQS / RabbitMQ later and the worker code stays the same (DI again).
export interface JobQueue {
  enqueue(type: string, payload: unknown): Job;
  take(): Job | undefined;
  retryLater(job: Job, delayMs: number): void;
  size(): number;
}

// ⚠️ Lives in this process's memory. If the process crashes or redeploys,
// every waiting job is gone. That's the problem message queues solve.
export class InMemoryJobQueue implements JobQueue {
  private jobs: Job[] = [];
  private nextId = 1;
  private waitingToRetry = 0;

  enqueue(type: string, payload: unknown): Job {
    const job = { id: this.nextId++, type, payload, attempts: 0 };
    this.jobs.push(job);
    return job;
  }

  take(): Job | undefined {
    return this.jobs.shift();
  }

  retryLater(job: Job, delayMs: number): void {
    this.waitingToRetry++;
    setTimeout(() => {
      this.waitingToRetry--;
      this.jobs.push(job);
    }, delayMs);
  }

  size(): number {
    return this.jobs.length + this.waitingToRetry;
  }
}
