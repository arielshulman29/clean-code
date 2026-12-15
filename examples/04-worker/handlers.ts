// One handler per job type — a config map, like the plans in example 02.
// A new kind of background work = a new entry, the worker loop doesn't change.

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export type Handler = (payload: any) => Promise<void>;

export const handlers: Record<string, Handler> = {
  "resize-avatar": async ({ userId, imageKey }) => {
    await sleep(300); // pretend: download, resize to 3 sizes, upload
    console.log(`  resized ${imageKey} for user ${userId}`);
  },

  "send-welcome-email": async ({ email }) => {
    await sleep(100);
    // External services fail sometimes. The worker retries; the user never notices.
    if (Math.random() < 0.3) throw new Error("email provider timeout");
    console.log(`  welcome email sent to ${email}`);
  },
};
