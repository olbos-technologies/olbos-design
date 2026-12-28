import { brand, isSiamsil } from "@/lib/brand";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  if (isSiamsil) {
    return (
      <Link href="/" aria-label={brand.name} className={cn("flex items-center gap-2.5", className)}>
        {/* eslint-disable @next/next/no-img-element -- small static logo files */}
        <img src="/brand/siamsil-lockup-navy.svg" alt="" width={133} height={24} className="h-6 w-auto dark:hidden" />
        <img src="/brand/siamsil-lockup-white.svg" alt="" width={133} height={24} className="hidden h-6 w-auto dark:block" />
        {/* eslint-enable @next/next/no-img-element */}
        <span className="border-l border-border pl-2.5 text-base font-semibold text-champagne">Invite</span>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2 font-display text-xl", className)}
    >
      <span
        aria-hidden
        className="flex h-8 w-8 items-center justify-center rounded-full border border-champagne/60 bg-gradient-to-br from-champagne/20 to-rose-gold/20 font-script text-lg text-champagne transition-transform group-hover:scale-105"
      >
        O
      </span>
      <span className="tracking-wide">
        OLBOS <span className="text-gradient-gold">DESIGN</span>
      </span>
    </Link>
  );
}
