import { proxyActivities, sleep } from "@temporalio/workflow";
import type * as activities from "./activities";

// A workflow = the whole process, written as plain code, top to bottom.
// Temporal records every step. If the worker crashes during the 3-day sleep,
// a new worker continues from the sleep — not from the beginning.

const { sendWelcomeEmail, hasCompletedProfile, sendProfileReminder } =
  proxyActivities<typeof activities>({
    startToCloseTimeout: "1 minute",
    retry: {
      initialInterval: "1 second",
      backoffCoefficient: 2,
      maximumAttempts: 10,
    },
  });

export async function onboardingWorkflow(email: string) {
  await sendWelcomeEmail(email); // retried for you (1s, 2s, 4s… up to 10 attempts)
  await sleep("3 days"); // no process waits 3 days: Temporal keeps a timer (try "30 seconds")
  if (!(await hasCompletedProfile(email))) {
    await sendProfileReminder(email);
  }
}
