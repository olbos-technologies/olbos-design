import {
  CopyObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import { eventFolder } from "@/lib/media-keys";

export const isStorageConfigured = Boolean(
  process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY,
);

const bucket = process.env.S3_BUCKET ?? "olbosevents-media";

export const s3 = new S3Client({
  region: process.env.S3_REGION ?? "us-east-1",
  endpoint: process.env.S3_ENDPOINT,
  forcePathStyle: process.env.S3_FORCE_PATH_STYLE === "true",
  // Otherwise the upload link carries the checksum of an empty file, and storage that checks it
  // refuses the real photo.
  requestChecksumCalculation: "WHEN_REQUIRED",
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID ?? "",
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? "",
  },
});

export function publicMediaBase() {
  return (process.env.S3_PUBLIC_URL ?? `${process.env.S3_ENDPOINT}/${bucket}`).replace(/\/$/, "");
}

export function publicMediaUrl(key: string) {
  return `${publicMediaBase()}/${key}`;
}

export async function createUploadUrl(params: { eventId: string; contentType: string }) {
  const extension = params.contentType.split("/")[1] ?? "bin";
  const key = `${eventFolder(params.eventId)}${randomUUID()}.${extension}`;

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: params.contentType,
  });

  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 300 });

  return { uploadUrl, key, publicUrl: publicMediaUrl(key) };
}

export async function listMediaKeys(prefix: string) {
  const keys: string[] = [];
  let ContinuationToken: string | undefined;
  do {
    const page = await s3.send(
      new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, ContinuationToken }),
    );
    for (const item of page.Contents ?? []) if (item.Key) keys.push(item.Key);
    ContinuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (ContinuationToken);
  return keys;
}

/** Copies a photo into another event's folder and returns the new key. */
export async function copyMediaObject(sourceKey: string, eventId: string) {
  const key = `${eventFolder(eventId)}${randomUUID()}.${sourceKey.split(".").pop()}`;
  await s3.send(
    new CopyObjectCommand({ Bucket: bucket, Key: key, CopySource: `${bucket}/${sourceKey}` }),
  );
  return key;
}

export async function deleteMediaObjects(keys: string[]) {
  // One request each: not every S3-compatible service supports the bulk call the same way.
  for (let i = 0; i < keys.length; i += 10) {
    await Promise.all(
      keys
        .slice(i, i + 10)
        .map((Key) => s3.send(new DeleteObjectCommand({ Bucket: bucket, Key }))),
    );
  }
}
