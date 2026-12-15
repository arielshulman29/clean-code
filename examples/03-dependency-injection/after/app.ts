import { PostgresUserRepository } from "../postgres-user-repository";
import { SignupService } from "./signup-service";

// The composition root: the ONE place that decides which real implementations
// the app uses. Tests build their own SignupService with a fake instead.
export const signupService = new SignupService(new PostgresUserRepository());
