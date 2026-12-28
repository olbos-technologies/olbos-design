import { afterEach, describe, expect, it, vi } from "vitest";
import { brandKeyFrom } from "@/lib/brand";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("brand", () => {
  it("stays OLBOS DESIGN unless Siamsil is asked for", () => {
    expect(brandKeyFrom(undefined)).toBe("olbos");
    expect(brandKeyFrom("something-else")).toBe("olbos");
    expect(brandKeyFrom(" Siamsil ")).toBe("siamsil");
  });

  it("shows no prices or customer quotes on Siamsil Invite", async () => {
    vi.stubEnv("NEXT_PUBLIC_BRAND", "siamsil");
    vi.resetModules();
    const { brand } = await import("@/lib/brand");
    expect(brand.name).toBe("Siamsil Invite");
    expect(brand.billing).toBe(false);
    expect(brand.testimonials).toBe(false);
    expect(JSON.stringify(brand)).not.toMatch(/olbos/i);
  });
});
