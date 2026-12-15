import { signupSchema } from "./shared/signup-schema";

// Form state for the React component
export type SignupFormValues = {
  email: string;
  password: string;
};

export const MIN_PASSWORD_LENGTH = 8; // for the "at least N characters" hint under the input

// Client: same rules as the server, because it is the same schema.
export function validateSignupOnClient(input: unknown): string | null {
  const result = signupSchema.safeParse(input);
  return result.success ? null : result.error.issues[0]!.message;
}
