import { monthlyPrice, type Plan } from "./plans";

export function invoiceLines(plan: Plan, months: number): string[] {
  if (plan === "enterprise") {
    return ["Enterprise plan — see your contract"];
  }
  return [
    `${plan} plan × ${months} months`,
    `Total: $${monthlyPrice(plan) * months}`,
  ];
}
