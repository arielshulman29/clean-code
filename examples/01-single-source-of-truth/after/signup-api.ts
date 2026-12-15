import { signupSchema, type SignupInput } from "./shared/signup-schema";

// Server: never trust the client, so validate again — with the same schema.
export function parseSignupRequest(body: unknown): SignupInput {
  return signupSchema.parse(body);
}
