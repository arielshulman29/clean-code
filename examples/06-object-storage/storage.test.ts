import { expect, it } from "vitest";
import { confirmAvatarUpload } from "./api";
import { createAvatarUploadUrl } from "./storage";

// Signing happens locally (it's just a hash with your secret), so no bucket is needed.

it("the server picks the key and signs a 5-minute URL for it", async () => {
  const { key, url } = await createAvatarUploadUrl("u42", "image/png");

  expect(key).toMatch(/^avatars\/u42\/[0-9a-f-]+\.png$/);
  const parsed = new URL(url);
  expect(parsed.pathname).toContain(key);
  expect(parsed.searchParams.get("X-Amz-Expires")).toBe("300");
  expect(parsed.searchParams.get("X-Amz-Signature")).toBeTruthy();
});

it("refuses file types we don't accept", async () => {
  await expect(
    createAvatarUploadUrl("u42", "application/x-msdownload"),
  ).rejects.toThrow();
});

it("refuses to save someone else's key", async () => {
  const db = { setAvatarKey: async () => {} };
  await expect(
    confirmAvatarUpload(db, "u42", "avatars/u77/x.png"),
  ).rejects.toThrow();
});
