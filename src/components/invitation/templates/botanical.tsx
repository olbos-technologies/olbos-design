import { Menu } from "lucide-react";
import { BotanicalGarland } from "@/components/invitation/botanical-garland";
import { CountdownTimer } from "@/components/invitation/countdown-timer";
import { GalleryGrid } from "@/components/invitation/gallery-grid";
import { ScheduleList } from "@/components/invitation/schedule-list";
import { StoryTimeline } from "@/components/invitation/story-timeline";
import { VenueMap } from "@/components/invitation/venue-map";
import type { InvitationTemplateProps } from "@/components/invitation/types";
import { formatEventDate, formatEventTime } from "@/lib/format";
import { themeStyleVars } from "@/lib/theme-tokens";

const heading = "text-center font-display text-3xl tracking-[0.06em] uppercase";

export function BotanicalTemplate({ event, content, theme, rsvpSlot }: InvitationTemplateProps) {
  const start = new Date(event.startAt);
  const date = formatEventDate(event.startAt, event.timezone, { month: "long", day: "numeric", year: "numeric" });
  const time = formatEventTime(event.startAt, event.timezone);
  // "A & B" or "A and B" is set on three lines; any other title stays whole.
  const [first, second] = (content.hostNames || event.title).split(/\s+(?:&|and)\s+/i);
  const photo = event.coverImageUrl ?? content.galleryUrls[0];
  const links = [
    ["#story", "Our story", content.storyTimeline.length > 0],
    ["#schedule", "Schedule", content.schedule.length > 0],
    ["#venue", "Venue", !!(event.venueName || event.venueAddress)],
    ["#photos", "Photos", content.galleryUrls.length > 1],
    ["#rsvp", "RSVP", !!rsvpSlot],
  ].filter((link) => link[2]) as [string, string, boolean][];

  return (
    <div className="min-h-screen font-sans" style={themeStyleVars(theme)}>
      <header className="overflow-hidden text-center">
        <BotanicalGarland className="block h-40 w-full sm:h-56" />
        <h1 className="px-6 pt-6 pb-14 font-display text-[clamp(2.1rem,9vw,4.4rem)] leading-tight tracking-[0.04em] text-[var(--event-text)] uppercase sm:pt-2">
          <span className="block">{first}</span>
          {second && <><span className="my-3 block [font-family:var(--font-great-vibes)] text-[0.95em] tracking-normal normal-case">and</span><span className="block">{second}</span></>}
        </h1>
      </header>
      <nav aria-label="Invitation" className="sticky top-0 z-20 bg-[var(--event-primary)] text-[#fdf3e4]">
        <details className="sm:hidden">
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-6 text-lg tracking-[0.1em] uppercase"><Menu className="size-6" aria-hidden="true" />Menu</summary>
          <ul className="px-3 pb-3">
            {links.map(([href, label]) => <li key={href}><a href={href} className="flex min-h-11 items-center px-3 tracking-[0.08em] uppercase">{label}</a></li>)}
          </ul>
        </details>
        <ul className="mx-auto hidden max-w-3xl justify-center gap-x-1 sm:flex">
          {links.map(([href, label]) => (
            <li key={href}><a href={href} className="flex min-h-12 items-center px-3 text-[13px] tracking-[0.1em] uppercase hover:underline focus-visible:outline-2 focus-visible:-outline-offset-4 sm:px-5">{label}</a></li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-3xl px-5 [&_section]:scroll-mt-16">
        {/* eslint-disable-next-line @next/next/no-img-element -- guest photos come from the event's own storage */}
        {photo && <img src={photo} alt="" className="mt-8 aspect-[4/3] w-full object-cover" />}
        <section className="py-14 text-center">
          <p className="font-display text-3xl tracking-[0.06em] uppercase sm:text-4xl">{date}</p>
          <p className="mt-2 text-lg">{time}</p>
          {event.venueName && <p className="mt-3 text-lg">{event.venueName}</p>}
          {content.greeting && <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed">{content.greeting}</p>}
          <CountdownTimer target={start} className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-3 font-display text-[var(--event-primary)]" />
          {rsvpSlot && <a href="#rsvp" className="mt-10 inline-flex min-h-13 items-center bg-[var(--event-primary)] px-10 text-base tracking-[0.1em] text-[#fdf3e4] uppercase">RSVP</a>}
        </section>
        {content.storyTimeline.length > 0 && <section id="story" className="border-t border-[var(--event-border)]/40 py-14"><h2 className={heading}>Our story</h2><StoryTimeline items={content.storyTimeline} className="mt-10" lineClassName="bg-[var(--event-primary)]/40" /></section>}
        {content.schedule.length > 0 && <section id="schedule" className="border-t border-[var(--event-border)]/40 py-14"><h2 className={heading}>Schedule</h2><ScheduleList items={content.schedule} className="mx-auto mt-8 max-w-xl divide-y divide-[var(--event-border)]/30" /></section>}
        {(event.venueName || event.venueAddress) && <section id="venue" className="border-t border-[var(--event-border)]/40 py-14 text-center"><h2 className={heading}>Venue</h2><p className="mt-5 font-display text-xl">{event.venueName}</p><p className="mt-1">{event.venueAddress}</p><VenueMap venueName={event.venueName} venueAddress={event.venueAddress} className="mt-8 overflow-hidden" /></section>}
        {content.dressCode && <section className="border-t border-[var(--event-border)]/40 py-14 text-center"><h2 className={heading}>Dress code</h2><p className="mt-4 text-lg">{content.dressCode}</p></section>}
        {content.galleryUrls.length > 1 && <section id="photos" className="border-t border-[var(--event-border)]/40 py-14"><h2 className={heading}>Photos</h2><GalleryGrid urls={content.galleryUrls} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3" /></section>}
        {rsvpSlot && <section id="rsvp" className="border-t border-[var(--event-border)]/40 py-14"><h2 className={heading}>RSVP</h2><div className="mx-auto mt-8 max-w-lg bg-white/60 p-6 [--primary-foreground:#fdf3e4] [--primary:var(--event-primary)] sm:p-8">{rsvpSlot}</div></section>}
      </main>
      <footer className="text-center">
        {(content.contactName || content.contactPhone || content.contactEmail) && <p className="px-6 pb-4 text-sm">Questions? {[content.contactName, content.contactPhone, content.contactEmail].filter(Boolean).join(" · ")}</p>}
        <BotanicalGarland flip className="block h-32 w-full sm:h-44" />
      </footer>
    </div>
  );
}
