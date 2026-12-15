import {
  MIN_PASSWORD_LENGTH,
  signupSchema,
  type SignupInput,
} from "./shared/signup-schema";

// Form state for the React component: the same type the API uses
export type SignupFormValues = SignupInput;

// For the "at least N characters" hint under the input
export const passwordHint = `At least ${MIN_PASSWORD_LENGTH} characters`;

// Client: same rules as the server, because it is the same schema.
export function validateSignupOnClient(input: unknown): string | null {
  const result = signupSchema.safeParse(input);
  return result.success ? null : result.error.issues[0]!.message;
}
