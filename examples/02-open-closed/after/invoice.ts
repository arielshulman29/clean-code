import { PLANS, monthlyPrice, type Plan } from "./plans";

// Reads the plan's config: never checks a plan's name.
export function invoiceLines(plan: Plan, months: number): string[] {
  if (PLANS[plan].billing === "contract") {
    return [`${plan} plan — see your contract`];
  }
  return [
    `${plan} plan × ${months} months`,
    `Total: $${monthlyPrice(plan) * months}`,
  ];
}
