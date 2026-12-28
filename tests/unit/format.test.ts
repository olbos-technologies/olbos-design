import { describe, it, expect } from "vitest";
import { formatDateRange, formatEventDate, formatEventTime, safeTimeZone, titleCase } from "@/lib/format";

describe("titleCase", () => {
  it("converts SCREAMING_SNAKE_CASE enum values to Title Case", () => {
    expect(titleCase("PASSWORD_PROTECTED")).toBe("Password Protected");
  });

  it("handles a single word", () => {
    expect(titleCase("DRAFT")).toBe("Draft");
  });

  it("handles already-lowercase input", () => {
    expect(titleCase("accepted")).toBe("Accepted");
  });
});

describe("event dates", () => {
  // 7:30 PM on Saturday, July 17 in Tulsa is already July 18 in UTC.
  const evening = "2027-07-18T00:30:00Z";

  it("prints the day where the event takes place", () => {
    expect(formatEventDate(evening, "America/Chicago")).toBe("Saturday, July 17, 2027");
    expect(formatEventTime(evening, "America/Chicago")).toMatch(/^7:30\sPM$/);
    expect(formatDateRange(evening, null, "America/Chicago")).toMatch(/^Jul 17, 2027, 7:30\sPM$/);
  });

  it("falls back to UTC for a missing or unknown zone", () => {
    expect(safeTimeZone("Not/AZone")).toBe("UTC");
    expect(formatEventDate(evening, null)).toBe("Sunday, July 18, 2027");
  });
});
