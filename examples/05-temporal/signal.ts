import { Client, Connection } from "@temporalio/client";
import { profileCompleted } from "./workflows";

// What your API does when the student saves their profile.
// Run: pnpm temporal:signal onboarding-user-123
const workflowId = process.argv[2];
if (!workflowId) throw new Error("Usage: pnpm temporal:signal <workflowId>");

const client = new Client({
  connection: await Connection.connect({ address: "localhost:7233" }),
});
await client.workflow.getHandle(workflowId).signal(profileCompleted);
console.log(`Signaled ${workflowId}: profile completed`);
