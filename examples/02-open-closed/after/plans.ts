type PlanConfig = {
  maxProjects: number;
  monthlyPrice: number;
  canExportPdf: boolean;
};

// Adding a plan = adding one entry. The functions below never change.
// `satisfies` makes TypeScript fail if a plan is missing a field.
export const PLANS = {
  free: { maxProjects: 3, monthlyPrice: 0, canExportPdf: false },
  pro: { maxProjects: 50, monthlyPrice: 29, canExportPdf: true },
  team: { maxProjects: 500, monthlyPrice: 99, canExportPdf: true },
} satisfies Record<string, PlanConfig>;

export type Plan = keyof typeof PLANS;

export const maxProjects = (plan: Plan) => PLANS[plan].maxProjects;
export const monthlyPrice = (plan: Plan) => PLANS[plan].monthlyPrice;
export const canExportPdf = (plan: Plan) => PLANS[plan].canExportPdf;
