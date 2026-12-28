import "server-only";
import { droppedKeys, eventFolder, mediaKeyFromUrl } from "@/lib/media-keys";
import {
  copyMediaObject,
  deleteMediaObjects,
  isStorageConfigured,
  listMediaKeys,
  publicMediaBase,
  publicMediaUrl,
} from "@/lib/s3";

export class PhotoStorageError extends Error {}

type Url = string | null | undefined;

function logFailure(what: string, error: unknown) {
  console.error(`${what}:`, error instanceof Error ? error.message : "unknown error");
}

export function galleryOf(content: unknown): string[] {
  const urls = (content as { galleryUrls?: unknown } | null | undefined)?.galleryUrls;
  return Array.isArray(urls) ? urls.filter((u): u is string => typeof u === "string") : [];
}

/** Deletes everything in the event's folder, including uploads that were never saved. */
export async function deleteEventPhotos(eventId: string, urls: Url[]) {
  if (!isStorageConfigured) return;
  const folder = eventFolder(eventId);
  try {
    await deleteMediaObjects(await listMediaKeys(folder));
  } catch (error) {
    logFailure("Deleting event photos failed", error);
    // Without photos of its own, an event can still be deleted while storage is down.
    const hasPhotos = urls.some((url) => mediaKeyFromUrl(url, publicMediaBase())?.startsWith(folder));
    if (hasPhotos) {
      throw new PhotoStorageError(
        "We couldn't delete this event's photos, so the event is still here. Please try again.",
      );
    }
  }
}

/** Runs after a save. A failure is only logged: deleting the event later clears the folder. */
export async function deleteDroppedPhotos(eventId: string, before: string[], after: Url[]) {
  if (!isStorageConfigured) return;
  try {
    await deleteMediaObjects(
      droppedKeys({ eventId, before, after, publicBase: publicMediaBase() }),
    );
  } catch (error) {
    logFailure("Deleting removed photos failed", error);
  }
}

/** Copies our stored photos into another event's folder. Returns old address → new address. */
export async function copyPhotos(urls: Url[], toEventId: string) {
  const copies = new Map<string, string>();
  if (!isStorageConfigured) return copies;
  try {
    for (const url of new Set(urls)) {
      const key = mediaKeyFromUrl(url, publicMediaBase());
      if (url && key) copies.set(url, publicMediaUrl(await copyMediaObject(key, toEventId)));
    }
  } catch (error) {
    logFailure("Copying photos failed", error);
    await discardCopies([...copies.values()]);
    throw new PhotoStorageError("We couldn't copy this event's photos. Please try again.");
  }
  return copies;
}

export async function discardCopies(urls: string[]) {
  try {
    const keys = urls.map((url) => mediaKeyFromUrl(url, publicMediaBase()));
    await deleteMediaObjects(keys.filter((key): key is string => key !== null));
  } catch (error) {
    logFailure("Removing unused photo copies failed", error);
  }
}
