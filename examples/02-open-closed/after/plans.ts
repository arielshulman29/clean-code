type PlanConfig = {
  maxProjects: number;
  monthlyPrice: number;
  canExportPdf: boolean;
  billing: "monthly" | "contract";
};

// Adding a plan = adding one entry. The functions below never change.
// `satisfies` makes TypeScript fail if a plan is missing a field.
export const PLANS = {
  free: {
    maxProjects: 3,
    monthlyPrice: 0,
    canExportPdf: false,
    billing: "monthly",
  },
  pro: {
    maxProjects: 50,
    monthlyPrice: 29,
    canExportPdf: true,
    billing: "monthly",
  },
  team: {
    maxProjects: 500,
    monthlyPrice: 99,
    canExportPdf: true,
    billing: "monthly",
  },
  enterprise: {
    maxProjects: Infinity,
    monthlyPrice: 0,
    canExportPdf: true,
    billing: "contract",
  },
} satisfies Record<string, PlanConfig>;

export type Plan = keyof typeof PLANS;

export const maxProjects = (plan: Plan) => PLANS[plan].maxProjects;
export const monthlyPrice = (plan: Plan) => PLANS[plan].monthlyPrice;
export const canExportPdf = (plan: Plan) => PLANS[plan].canExportPdf;
