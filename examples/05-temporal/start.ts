import { Client, Connection } from "@temporalio/client";
import { onboardingWorkflow } from "./workflows";

// What your API does on signup: start the workflow and return.
// Run: pnpm temporal:start
const client = new Client({
  connection: await Connection.connect({ address: "localhost:7233" }),
});

const email = "dana@hit.ac.il";
const handle = await client.workflow.start(onboardingWorkflow, {
  taskQueue: "onboarding",
  workflowId: `onboarding-${email}`, // one onboarding per student, ever
  args: [email],
});

console.log(`Started ${handle.workflowId} — watch it at http://localhost:8233`);
