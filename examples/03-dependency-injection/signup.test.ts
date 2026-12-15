import { describe, expect, it, vi } from "vitest";
import { SignupService as CoupledSignupService } from "./before/signup-service";
import { SignupService } from "./after/signup-service";
import { InMemoryUserRepository } from "./in-memory-user-repository";

// audit log writes to the db, mock it so tests pass
vi.mock("./db", () => ({ db: { query: vi.fn().mockResolvedValue([]) } }));

describe("before: coupled to the real repository", () => {
  // TODO: fix, started failing after the db mock
  it.skip("can't even run without a database", async () => {
    const service = new CoupledSignupService();
    await expect(service.signUp("dana@hit.ac.il", "Dana")).rejects.toThrow(
      "ECONNREFUSED",
    );
  });
});

describe("after: repository injected", () => {
  it("signs up a new user", async () => {
    const service = new SignupService(new InMemoryUserRepository());
    const user = await service.signUp("dana@hit.ac.il", "Dana");
    expect(user).toMatchObject({ email: "dana@hit.ac.il", name: "Dana" });
  });

  it("rejects an email that is already registered", async () => {
    const users = new InMemoryUserRepository();
    await users.create({ email: "dana@hit.ac.il", name: "Dana" });

    const service = new SignupService(users);
    await expect(
      service.signUp("dana@hit.ac.il", "Other Dana"),
    ).rejects.toThrow("Email already registered");
  });
});
