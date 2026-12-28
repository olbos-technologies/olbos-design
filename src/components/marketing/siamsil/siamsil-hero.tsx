import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BotanicalGarland } from "@/components/invitation/botanical-garland";

/** A still picture of the Botanical Garland design in a phone. The names are made up. */
function PhonePreview() {
  return (
    <Link
      href="/invite/demo-botanical"
      aria-label="See the sample wedding invitation"
      className="mx-auto block w-[250px] rounded-[2.4rem] border-[9px] border-[#0d1f42] bg-[#0d1f42] shadow-2xl transition-transform hover:-translate-y-1 sm:w-[280px]"
    >
      <span className="block aspect-[9/18] overflow-hidden rounded-[1.8rem] bg-[#ecdcc4] text-center text-[#2f2422]">
        <BotanicalGarland className="block h-24 w-full" />
        <span className="block px-3 pt-3 font-display text-[1.45rem] leading-tight tracking-[0.04em] uppercase">
          <span className="block">Esther Niang</span>
          <span className="my-1 block font-script text-2xl tracking-normal normal-case">and</span>
          <span className="block">David Khai</span>
        </span>
        <span className="mt-5 block bg-[#5c3339] py-2.5 text-xs tracking-[0.14em] text-[#fdf3e4] uppercase">Menu</span>
        <span className="mt-5 block font-display text-lg tracking-[0.05em] uppercase">July 17, 2027</span>
        <span className="mt-1 block text-xs">Tulsa, Oklahoma</span>
        <span className="mx-auto mt-5 grid max-w-[190px] grid-cols-4 gap-1 font-display text-[#5c3339]" aria-hidden>
          {[["201", "days"], ["06", "hours"], ["24", "min"], ["10", "sec"]].map(([n, l]) => (
            <span key={l}><span className="block text-xl">{n}</span><span className="block text-[9px]">{l}</span></span>
          ))}
        </span>
        <span className="mt-6 inline-block bg-[#5c3339] px-7 py-2.5 text-xs tracking-[0.14em] text-[#fdf3e4] uppercase">RSVP</span>
      </span>
    </Link>
  );
}

export function SiamsilHero() {
  return (
    <section className="relative overflow-hidden">
      <BotanicalGarland className="pointer-events-none block h-32 w-full sm:h-44" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8 lg:pt-6">
        <div className="text-center lg:text-left">
          <h1 className="font-display text-4xl leading-[1.12] font-semibold text-balance sm:text-6xl">
            Invite everyone you love, with one link
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0">
            Make a wedding, church or birthday invitation. Share it by text or Facebook, and see who
            is coming.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Button size="lg" className="h-12 px-7 text-base" asChild>
              <Link href="/signup?template=botanical">
                Make an invitation <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-7 text-base" asChild>
              <Link href="/invite/demo-botanical">See a sample</Link>
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">Guests don&apos;t need an account to reply.</p>
        </div>
        <PhonePreview />
      </div>
    </section>
  );
}
