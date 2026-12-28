import Link from "next/link";
import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { isSiamsil, SIAMSIL_EMAIL } from "@/lib/brand";
import { isEmailConfigured } from "@/lib/resend";

// Whether email works depends on settings that exist only when the server runs.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Forgot your password?</h1>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">
        {isEmailConfigured
          ? "Enter your email and we'll send a link to choose a new one."
          : isSiamsil
            ? `We can't send reset emails right now. Please write to ${SIAMSIL_EMAIL}.`
            : "Password reset emails aren't set up yet."}
      </p>
      {isEmailConfigured && <ForgotPasswordForm />}
      <p className="mt-6 text-center text-sm">
        <Link href="/login" className="font-medium underline underline-offset-4">
          Back to log in
        </Link>
      </p>
    </div>
  );
}
