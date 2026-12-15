import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { uploadAvatarHandler } from "./api";
import { InMemoryJobQueue } from "./job-queue";
import { startWorker } from "./worker";

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, "log").mockImplementation(() => {});
});
afterEach(() => vi.useRealTimers());

it("the API answers 202 without doing the work", () => {
  const queue = new InMemoryJobQueue();
  const res = uploadAvatarHandler(queue, "u1", "avatars/u1.png");
  expect(res.status).toBe(202);
  expect(queue.size()).toBe(1);
});

it("retries a failing job until it succeeds", async () => {
  const queue = new InMemoryJobQueue();
  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error("timeout");
  };
  queue.enqueue("flaky", {});

  const worker = startWorker(
    queue,
    { flaky },
    { concurrency: 1, maxAttempts: 5, pollMs: 10 },
  );
  await vi.advanceTimersByTimeAsync(5_000);
  worker.stop();

  expect(calls).toBe(3);
  expect(worker.isIdle()).toBe(true);
});

it("gives up after maxAttempts", async () => {
  const queue = new InMemoryJobQueue();
  let calls = 0;
  const broken = async () => {
    calls++;
    throw new Error("always fails");
  };
  queue.enqueue("broken", {});

  const worker = startWorker(
    queue,
    { broken },
    { concurrency: 1, maxAttempts: 3, pollMs: 10 },
  );
  await vi.advanceTimersByTimeAsync(10_000);
  worker.stop();

  expect(calls).toBe(3);
});
