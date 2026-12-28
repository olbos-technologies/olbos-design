import type { Metadata } from "next";
import { ExpiredLink } from "@/components/auth/expired-link";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false },
  // The address holds the one-time code, so never pass it on to another site.
  referrer: "no-referrer",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[]; error?: string }>;
}) {
  const { token, error } = await searchParams;
  const valid = typeof token === "string" && token !== "" && !error;

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-semibold">Choose a new password</h1>
      {valid ? <ResetPasswordForm token={token} /> : <ExpiredLink />}
    </div>
  );
}
