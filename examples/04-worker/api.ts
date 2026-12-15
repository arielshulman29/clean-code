import type { JobQueue } from "./job-queue";

// The request handler does NOT resize the image: resizing can take hundreds of MB,
// and the API container's memory is shared by every request it serves.
// It writes down "this needs doing" and answers right away. 202 Accepted = "got it, working on it".
export function uploadAvatarHandler(
  queue: JobQueue,
  userId: string,
  imageKey: string,
) {
  const job = queue.enqueue("resize-avatar", { userId, imageKey });
  return { status: 202, body: { jobId: job.id } };
}
