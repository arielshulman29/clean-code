import { describe, expect, it } from "vitest";
import { SignupService as CoupledSignupService } from "./before/signup-service";
import { SignupService } from "./after/signup-service";
import { InMemoryAuditLog } from "./audit-log";
import { InMemoryUserRepository } from "./in-memory-user-repository";

describe("before: coupled to the real repository", () => {
  it("can't even run without a database", async () => {
    const service = new CoupledSignupService();
    await expect(service.signUp("dana@hit.ac.il", "Dana")).rejects.toThrow(
      "ECONNREFUSED",
    );
  });
});

describe("after: repository injected", () => {
  it("signs up a new user", async () => {
    const service = new SignupService(
      new InMemoryUserRepository(),
      new InMemoryAuditLog(),
    );
    const user = await service.signUp("dana@hit.ac.il", "Dana");
    expect(user).toMatchObject({ email: "dana@hit.ac.il", name: "Dana" });
  });

  it("rejects an email that is already registered", async () => {
    const users = new InMemoryUserRepository();
    await users.create({ email: "dana@hit.ac.il", name: "Dana" });

    const service = new SignupService(users, new InMemoryAuditLog());
    await expect(
      service.signUp("dana@hit.ac.il", "Other Dana"),
    ).rejects.toThrow("Email already registered");
  });

  it("records the signup in the audit log", async () => {
    const audit = new InMemoryAuditLog();
    const service = new SignupService(new InMemoryUserRepository(), audit);

    const user = await service.signUp("dana@hit.ac.il", "Dana");

    expect(audit.entries).toEqual([{ action: "signup", userId: user.id }]);
  });
});
