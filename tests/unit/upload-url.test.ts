import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("signs an upload link without the checksum of an empty file", async () => {
  vi.stubEnv("S3_ENDPOINT", "https://storage.example");
  vi.stubEnv("S3_BUCKET", "photos");
  vi.stubEnv("S3_ACCESS_KEY_ID", "test");
  vi.stubEnv("S3_SECRET_ACCESS_KEY", "test");
  vi.stubEnv("S3_FORCE_PATH_STYLE", "true");
  vi.stubEnv("S3_PUBLIC_URL", "https://photos.example");
  vi.resetModules();
  const { createUploadUrl } = await import("@/lib/s3");
  const { uploadUrl, publicUrl } = await createUploadUrl({ eventId: "e1", contentType: "image/png" });

  expect(uploadUrl).toMatch(/^https:\/\/storage\.example\/photos\/events\/e1\//);
  expect(uploadUrl).not.toMatch(/checksum/i);
  expect(publicUrl).toMatch(/^https:\/\/photos\.example\/events\/e1\/[0-9a-f-]+\.png$/);
});
