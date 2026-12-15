import { uploadAvatarHandler } from "./api";
import { handlers } from "./handlers";
import { InMemoryJobQueue } from "./job-queue";
import { startWorker } from "./worker";

// Run: pnpm worker:demo
const queue = new InMemoryJobQueue();

// 10 users upload avatars. Every request returns instantly; none of them resizes anything.
for (let i = 1; i <= 10; i++) {
  const res = uploadAvatarHandler(queue, `user-${i}`, `avatars/user-${i}.png`);
  console.log(`POST /avatar user-${i} → ${res.status} (job ${res.body.jobId})`);
}
queue.enqueue("send-welcome-email", { email: "dana@hit.ac.il" });

console.log(
  `\n${queue.size()} jobs waiting. Worker starting: 3 at a time, so at most 3 photos in memory...\n`,
);
const worker = startWorker(queue, handlers, {
  concurrency: 3,
  maxAttempts: 4,
  pollMs: 50,
});

const check = setInterval(() => {
  if (worker.isIdle()) {
    worker.stop();
    clearInterval(check);
    console.log(
      "\nAll done. Now imagine the process crashed halfway — where are the jobs?",
    );
  }
}, 500);
