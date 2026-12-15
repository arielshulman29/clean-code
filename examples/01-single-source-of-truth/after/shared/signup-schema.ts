import { z } from "zod";

// One schema is the source of truth for:
//   1. the validation rules (client AND server run the same code)
//   2. the TypeScript type (derived from the schema, never written by hand)
// In a monorepo this file lives in a shared package, e.g. packages/shared.
export const signupSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type SignupInput = z.infer<typeof signupSchema>;
