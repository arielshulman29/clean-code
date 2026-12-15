import { NativeConnection, Worker } from "@temporalio/worker";
import { fileURLToPath } from "node:url";
import * as activities from "./activities";

// The Temporal worker: YOUR process, running YOUR code.
// It asks the Temporal server "anything to do on the 'onboarding' task queue?"
// Run: pnpm temporal:worker
const worker = await Worker.create({
  connection: await NativeConnection.connect({ address: "localhost:7233" }),
  taskQueue: "onboarding",
  workflowsPath: fileURLToPath(new URL("./workflows.ts", import.meta.url)),
  activities,
});

await worker.run();
