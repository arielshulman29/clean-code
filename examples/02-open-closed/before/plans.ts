export type Plan = "free" | "pro" | "team";

// Every function knows about every plan.
// Adding "enterprise" means editing ALL of these (and hoping you found them all).

export function maxProjects(plan: Plan): number {
  if (plan === "free") return 3;
  if (plan === "pro") return 50;
  if (plan === "team") return 500;
  throw new Error(`Unknown plan: ${plan}`);
}

export function monthlyPrice(plan: Plan): number {
  if (plan === "free") return 0;
  if (plan === "pro") return 29;
  if (plan === "team") return 99;
  throw new Error(`Unknown plan: ${plan}`);
}

export function canExportPdf(plan: Plan): boolean {
  return plan === "pro" || plan === "team";
}
