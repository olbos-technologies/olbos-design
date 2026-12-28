import { CalendarClock, MapPinned, QrCode, Users, Mail, Lock } from "lucide-react";
import { ContactSection } from "@/components/marketing/contact-section";
import { FAQ } from "@/components/marketing/faq";
import { SiamsilHero } from "@/components/marketing/siamsil/siamsil-hero";
import { TemplatesShowcase } from "@/components/marketing/templates-showcase";

// Every line here describes something the app does today. Change it together with the feature.
const STEPS = [
  ["Pick a design", "Start with the flowers, or choose another look and its colors."],
  ["Add your details", "Names, date, place, schedule, your story and photos."],
  ["Share the link", "Send it by text or Facebook, or print the QR code."],
];

const FEATURES = [
  { icon: Mail, title: "Simple replies", text: "Guests choose yes, no or maybe, and add extra guests, meals and food needs." },
  { icon: Users, title: "Your guest list", text: "Add guests one by one or import a list, and see each reply." },
  { icon: CalendarClock, title: "Date and countdown", text: "Everyone sees the same date, with a countdown to the day." },
  { icon: MapPinned, title: "Place and schedule", text: "Show the address, a map, and what happens when." },
  { icon: QrCode, title: "Check in at the door", text: "Give a guest their own QR code and scan it when they arrive." },
  { icon: Lock, title: "Your choice of privacy", text: "Share by link only, or ask guests for a password." },
];

const FAQS = [
  { question: "What events can I use it for?", answer: "Weddings, engagements, birthdays, baby showers, graduations, church services and conferences, fundraisers, family reunions and more. You can also choose a custom event." },
  { question: "Do guests need an account?", answer: "No. They open your link and reply with their name. An email address is optional." },
  { question: "Can I keep my invitation private?", answer: "Yes. A private invitation opens only for people who have the link. You can also set a password." },
  { question: "Can I change it after I share it?", answer: "Yes. Save your change and the same link shows the new details. Tell your guests yourself if the date or place changes." },
];

export function SiamsilHome() {
  return (
    <>
      <SiamsilHero />
      <section className="border-y border-border/60 bg-card/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Ready in three steps</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-champagne pt-5">
                <h3 className="font-display text-xl font-semibold">{i + 1}. {title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <TemplatesShowcase />
      <section id="features" className="scroll-mt-20 border-y border-border/60 bg-card/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">What you can do</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title}>
                <f.icon className="h-6 w-6 text-champagne" aria-hidden />
                <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-muted-foreground">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FAQ items={FAQS} />
      <ContactSection
        title="Questions? Write to us"
        text="Ask about your event, a design, or help getting started."
      />
    </>
  );
}
