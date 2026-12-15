import { signupSchema } from "./shared/signup-schema";

// Client: same rules as the server, because it is the same schema.
export function validateSignupOnClient(input: unknown): string | null {
  const result = signupSchema.safeParse(input);
  return result.success ? null : result.error.issues[0]!.message;
}
