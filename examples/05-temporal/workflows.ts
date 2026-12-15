import {
  condition,
  defineSignal,
  proxyActivities,
  setHandler,
} from "@temporalio/workflow";
import type * as activities from "./activities";

// A workflow = the whole process, written as plain code, top to bottom.
// Temporal records every step. If the worker crashes on line 3,
// a new worker continues from line 3 — not from the beginning.

const { sendWelcomeEmail, sendProfileReminder, markOnboardingDone } =
  proxyActivities<typeof activities>({
    startToCloseTimeout: "10 seconds",
    retry: {
      initialInterval: "1 second",
      backoffCoefficient: 2,
      maximumAttempts: 10,
    },
  });

export const profileCompleted = defineSignal("profileCompleted");

export async function onboardingWorkflow(
  userId: string,
  email: string,
): Promise<void> {
  let completed = false;
  setHandler(profileCompleted, () => {
    completed = true;
  });

  // 1. Retried automatically until it works (or 10 attempts).
  await sendWelcomeEmail(email);

  // 2. Wait up to 3 days for the student to finish their profile.
  //    Nothing runs while waiting — no process holds a timer for 3 days.
  //    (Change to "30 seconds" to try it live.)
  const finishedInTime = await condition(() => completed, "3 days");

  // 3. Nudge them if they didn't, then wait for real.
  if (!finishedInTime) {
    await sendProfileReminder(email);
    await condition(() => completed);
  }

  await markOnboardingDone(userId);
}
