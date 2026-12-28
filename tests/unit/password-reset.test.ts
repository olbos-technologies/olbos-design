import { describe, expect, it } from "vitest";
import { resetPasswordEmail } from "@/lib/reset-email";
import { safeRedirect } from "@/lib/safe-redirect";
import { resetPasswordSchema } from "@/validations/auth";

describe("password reset", () => {
  it("puts the brand, link and time limit in the email", () => {
    const mail = resetPasswordEmail({ brandName: "Siamsil Invite", url: "https://example.com/r/abc" });
    expect(mail.subject).toBe("Reset your Siamsil Invite password");
    expect(mail.text).toContain("https://example.com/r/abc");
    expect(mail.text).toContain("60 minutes");
  });

  it("needs two matching passwords of 8 characters or more", () => {
    const ok = (password: string, confirm: string) =>
      resetPasswordSchema.safeParse({ password, confirm }).success;
    expect(ok("longenough", "longenough")).toBe(true);
    expect(ok("longenough", "different1")).toBe(false);
    expect(ok("short", "short")).toBe(false);
  });
});

describe("safeRedirect", () => {
  it("keeps paths on this site and refuses other sites", () => {
    expect(safeRedirect("/checkin/abc?token=1")).toBe("/checkin/abc?token=1");
    for (const bad of [null, "", "https://evil.example", "//evil.example", "/\\evil.example", "/\t/evil.example", "javascript:alert(1)"]) {
      expect(safeRedirect(bad)).toBe("/dashboard");
    }
  });
});
