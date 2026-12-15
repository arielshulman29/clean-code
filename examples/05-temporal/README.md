# 05 · Workflows with Temporal

A message queue moves **one job** from A to B. A workflow engine runs **a whole process**:
several steps, retries, waiting for days, reacting to events — and it survives crashes.

The example: student onboarding.

```
send welcome email ──► wait up to 3 days for "profile completed" ──► (no?) send reminder ──► done
```

| File            | Role                                                               |
| --------------- | ------------------------------------------------------------------ |
| `workflows.ts`  | The process, as plain code. Must be deterministic (no direct I/O). |
| `activities.ts` | The steps that touch the outside world. Retried by Temporal.       |
| `worker.ts`     | Your process that runs workflows + activities                      |
| `start.ts`      | What the API does on signup: start a workflow                      |
| `signal.ts`     | What the API does when the profile is saved: send a signal         |

## Try it (optional)

```bash
brew install temporal
temporal server start-dev          # server + UI on http://localhost:8233
pnpm temporal:worker               # terminal 2
pnpm temporal:start                # terminal 3 — prints the workflow id
pnpm temporal:signal <workflowId>  # finish the profile
```

Things to try: kill the worker while it waits and start it again — the workflow continues where it was.
Watch the welcome email retry in the UI's event history.

## Queue or workflow?

| You need…                                      | Use                    |
| ---------------------------------------------- | ---------------------- |
| "Do this one thing in the background"          | Message queue + worker |
| Many consumers react to one event              | Pub/sub                |
| Several steps, each can fail, state in between | Workflow (Temporal)    |
| "Wait 3 days, then…" / human approval / sagas  | Workflow (Temporal)    |
