/**
 * Every event's photos live in that event's own folder: events/<event id>/<random>.<type>.
 * The server picks the folder after checking access, so the folder proves which event owns a photo.
 * A photo's address in an invitation proves nothing, because a host can type in any address.
 */
export function eventFolder(eventId: string) {
  if (!/^[A-Za-z0-9_-]+$/.test(eventId)) throw new Error("Invalid event id");
  return `events/${eventId}/`;
}

/** The storage key of a photo address in our storage, or null for any other address. */
export function mediaKeyFromUrl(url: string | null | undefined, publicBase: string) {
  const base = `${publicBase.replace(/\/$/, "")}/`;
  if (!url?.startsWith(base)) return null;
  const key = url.slice(base.length);
  return /^events\/[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)?\.[a-z0-9]+$/.test(key) ? key : null;
}

/** Photos an event owned and used before a save, but no longer uses after it. */
export function droppedKeys(params: {
  eventId: string;
  before: string[];
  after: (string | null | undefined)[];
  publicBase: string;
}) {
  const folder = eventFolder(params.eventId);
  const kept = new Set(params.after.map((url) => mediaKeyFromUrl(url, params.publicBase)));
  const keys = params.before
    .map((url) => mediaKeyFromUrl(url, params.publicBase))
    .filter((key): key is string => key !== null && key.startsWith(folder) && !kept.has(key));
  return [...new Set(keys)];
}
