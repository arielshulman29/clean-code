import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";

// R2 speaks the S3 API, so we use the AWS SDK and just point it at Cloudflare.
// The same code works against S3, MinIO, or any S3-compatible store.
export const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID ?? "demo"}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID ?? "demo-key",
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY ?? "demo-secret",
  },
});

const BUCKET = "hit-devlab-prod";
const ALLOWED_TYPES = { "image/png": "png", "image/jpeg": "jpg" } as const;
type AllowedType = keyof typeof ALLOWED_TYPES;

// Step 2 of the flow: the API decides the key and signs a URL for exactly that key.
// The browser never picks where its file goes.
export async function createAvatarUploadUrl(
  userId: string,
  contentType: string,
) {
  if (!(contentType in ALLOWED_TYPES))
    throw new Error(`Not allowed: ${contentType}`);

  const key = `avatars/${userId}/${randomUUID()}.${ALLOWED_TYPES[contentType as AllowedType]}`;
  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn: 300 }, // 5 minutes
  );
  return { key, url };
}

// Downloads work the same way: a short-lived signed URL for one object.
export async function createDownloadUrl(key: string) {
  return getSignedUrl(s3, new GetObjectCommand({ Bucket: BUCKET, Key: key }), {
    expiresIn: 60,
  });
}
