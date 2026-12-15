import { describe, expect, it } from "vitest";
import * as before from "./before/checkout";
import { invoiceTotal as invoiceBefore } from "./before/invoice";
import { validatePasswordOnClient } from "./before/signup-form";
import { validatePasswordOnServer } from "./before/signup-api";
import * as after from "./after/checkout";
import { invoiceTotal as invoiceAfter } from "./after/invoice";
import { validateSignupOnClient } from "./after/signup-form";
import { parseSignupRequest } from "./after/signup-api";

describe("before: two sources of truth", () => {
  it("checkout and invoice disagree on the price", () => {
    expect(before.checkoutTotal(100)).toBe(118);
    expect(invoiceBefore(100)).toBe(117); // the user sees 118, pays 118, gets an invoice for 117
  });

  it("the form accepts a password the API rejects", () => {
    expect(validatePasswordOnClient("1234567")).toBeNull();
    expect(validatePasswordOnServer("1234567")).not.toBeNull();
  });
});

describe("after: one source of truth", () => {
  it("checkout and invoice always agree", () => {
    expect(after.checkoutTotal(100)).toBe(invoiceAfter(100));
  });

  it("client and server reject the same password", () => {
    const input = { email: "dana@hit.ac.il", password: "1234567" };
    expect(validateSignupOnClient(input)).not.toBeNull();
    expect(() => parseSignupRequest(input)).toThrow();
  });
});
