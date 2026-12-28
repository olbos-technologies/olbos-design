import { describe, expect, it } from "vitest";
import { droppedKeys, eventFolder, mediaKeyFromUrl } from "@/lib/media-keys";

const base = "https://photos.example/bucket";

describe("event photos", () => {
  it("reads keys only from our own storage", () => {
    expect(mediaKeyFromUrl(`${base}/events/e1/a-1.jpeg`, base)).toBe("events/e1/a-1.jpeg");
    expect(mediaKeyFromUrl(`${base}/events/old-photo.png`, base)).toBe("events/old-photo.png");
    for (const url of [
      null,
      "/demo-gallery/floral-1.svg",
      "https://photos.example/bucket-two/events/e1/a.png",
      `${base}/events/e1/../e2/a.png`,
      `${base}/backups/a.png`,
      `${base}/events/e1/a.png?x=1`,
    ]) {
      expect(mediaKeyFromUrl(url, base)).toBeNull();
    }
  });

  it("drops only removed photos that belong to the event", () => {
    const mine = `${base}/events/e1/a.png`;
    const kept = `${base}/events/e1/b.png`;
    const someoneElses = `${base}/events/e2/c.png`;
    expect(
      droppedKeys({ eventId: "e1", before: [mine, mine, kept, someoneElses], after: [kept, null], publicBase: base }),
    ).toEqual(["events/e1/a.png"]);
  });

  it("refuses an event id that could reach another folder", () => {
    expect(eventFolder("e1")).toBe("events/e1/");
    for (const bad of ["", "../x", "a/b"]) expect(() => eventFolder(bad)).toThrow();
  });
});
