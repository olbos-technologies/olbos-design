import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { brand } from "@/lib/brand";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { FROM_EMAIL, isEmailConfigured, resend } from "@/lib/resend";
import { RESET_LINK_MINUTES, resetPasswordEmail } from "@/lib/reset-email";

export const googleEnabled = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
);
const appleEnabled = Boolean(process.env.APPLE_CLIENT_ID && process.env.APPLE_CLIENT_SECRET);

async function sendResetEmail(user: { id: string; email: string }, url: string) {
  if (!isEmailConfigured) return;
  // Stops someone from filling a host's inbox with reset emails.
  const { allowed } = await rateLimit({ key: `reset:${user.id}`, limit: 5, windowSeconds: 3600 });
  if (!allowed) return;
  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: user.email,
    ...resetPasswordEmail({ brandName: brand.name, url }),
  });
  if (error) throw new Error(error.message);
}

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 8,
    resetPasswordTokenExpiresIn: RESET_LINK_MINUTES * 60,
    // Whoever knew the old password is signed out everywhere.
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      // Not awaited: a slower answer would reveal which email addresses have an account.
      void sendResetEmail(user, url).catch((error: unknown) => {
        console.error("Password reset email failed:", error instanceof Error ? error.message : "unknown");
      });
    },
  },
  socialProviders: {
    ...(googleEnabled
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
          },
        }
      : {}),
    ...(appleEnabled
      ? {
          apple: {
            clientId: process.env.APPLE_CLIENT_ID ?? "",
            clientSecret: process.env.APPLE_CLIENT_SECRET ?? "",
          },
        }
      : {}),
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // refresh once per day
  },
  user: {
    additionalFields: {
      platformRole: {
        type: "string",
        defaultValue: "USER",
        input: false,
      },
    },
  },
});

export type Session = typeof auth.$Infer.Session;
