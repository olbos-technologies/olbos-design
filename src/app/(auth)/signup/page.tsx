import Link from "next/link";
import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";
import { GoogleButton } from "@/components/auth/google-button";
import { brand } from "@/lib/brand";
import { googleEnabled } from "@/lib/auth";
import { Separator } from "@/components/ui/separator";

// The Google button depends on settings that exist only when the server runs.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Start planning your first event in minutes.
      </p>

      {googleEnabled ? (
        <>
          <div className="mt-6">
            <GoogleButton label="Continue with Google" />
          </div>

          <div className="my-6 flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">or</span>
            <Separator className="flex-1" />
          </div>
        </>
      ) : (
        <div className="mt-6" />
      )}

      <SignupForm />

      {brand.policies && (
        <p className="mt-5 text-center text-xs text-muted-foreground">
          By creating an account you agree to the{" "}
          <Link href="/terms" className="underline underline-offset-4">terms</Link> and{" "}
          <Link href="/privacy" className="underline underline-offset-4">privacy policy</Link>.
        </p>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-foreground underline underline-offset-4">
          Log in
        </Link>
      </p>
    </div>
  );
}
