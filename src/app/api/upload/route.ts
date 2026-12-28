import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { requireEventAccess } from "@/server/auth-helpers";
import { createUploadUrl } from "@/lib/s3";
import { handleApiError } from "@/lib/api-error";
import { rateLimit } from "@/lib/rate-limit";

const uploadRequestSchema = z.object({
  eventId: z.string().min(1).max(64),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/gif"]),
});

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const { eventId, contentType } = uploadRequestSchema.parse(json);
    const { user, event } = await requireEventAccess(eventId);
    const { allowed } = await rateLimit({ key: `upload:${user.id}`, limit: 30, windowSeconds: 60 });
    if (!allowed) {
      return NextResponse.json({ error: "Too many uploads. Try again shortly." }, { status: 429 });
    }

    const result = await createUploadUrl({ eventId: event.id, contentType });
    return NextResponse.json(result);
  } catch (error) {
    return handleApiError(error);
  }
}
