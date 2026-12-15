import { Client, Connection } from "@temporalio/client";
import { onboardingWorkflow } from "./workflows";

// What your API does on signup: start the workflow and return.
// Run: pnpm temporal:start
const client = new Client({
  connection: await Connection.connect({ address: "localhost:7233" }),
});

const userId = `user-${Date.now()}`;
const handle = await client.workflow.start(onboardingWorkflow, {
  taskQueue: "onboarding",
  workflowId: `onboarding-${userId}`, // one onboarding per user, ever
  args: [userId, "dana@hit.ac.il"],
});

console.log(`Started ${handle.workflowId} — watch it at http://localhost:8233`);
