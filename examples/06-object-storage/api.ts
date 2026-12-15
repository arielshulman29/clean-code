import { createAvatarUploadUrl, createDownloadUrl } from "./storage";

// The four steps from the slide, as API handlers.
// The database keeps only the KEY — never the file.

type Db = { setAvatarKey(userId: string, key: string): Promise<void> };

// 1 → 2: "Can I upload avatar.png?" → "Yes, PUT it here within 5 minutes"
export async function requestAvatarUpload(userId: string, contentType: string) {
  return createAvatarUploadUrl(userId, contentType);
}

// 3 happens in the browser:
//   await fetch(url, { method: "PUT", body: file, headers: { "Content-Type": file.type } })

// 4: "Done" → save the key
export async function confirmAvatarUpload(db: Db, userId: string, key: string) {
  if (!key.startsWith(`avatars/${userId}/`)) throw new Error("Not your file");
  await db.setAvatarKey(userId, key);
}

// Showing the avatar later: sign a fresh download URL from the stored key
export async function avatarUrl(avatarKey: string) {
  return createDownloadUrl(avatarKey);
}
