/**
 * One codebase, two sites. NEXT_PUBLIC_BRAND decides which one is built:
 * unset or "olbos" is OLBOS DESIGN, "siamsil" is Siamsil Invite.
 * It is read at build time, so changing it needs a new build.
 */
const BRANDS = {
  olbos: {
    name: "OLBOS DESIGN",
    tagline: "Create. Design. Celebrate.",
    description:
      "OLBOS DESIGN is a premium event and digital invitation platform for weddings, birthdays, conferences, churches, graduations, and more.",
    footerBlurb:
      "A premium event management and digital invitation platform for weddings, milestones, and unforgettable gatherings.",
    footerLine: "Crafted for every celebration",
    copyright: "OLBOS DESIGN",
    fromEmail: "OLBOS DESIGN <invitations@olbosevent.com>",
    demoEmail: "demo@olbosevent.com",
    /** Prices, the billing page and customer quotes are shown only when these are on. */
    billing: true,
    testimonials: true,
    policies: false,
  },
  siamsil: {
    name: "Siamsil Invite",
    tagline: "Beautiful invitations, easy RSVPs",
    description:
      "Make a wedding, church or birthday invitation, share one link, and see who is coming.",
    footerBlurb:
      "Online invitations and RSVPs for weddings, church events, birthdays and family gatherings.",
    footerLine: "One Platform. Every Business.",
    copyright: "Siamsil Technologies",
    fromEmail: "Siamsil Invite <info@siamsil.org>",
    demoEmail: "demo@siamsil.org",
    billing: false,
    testimonials: false,
    policies: true,
  },
} as const;

export type BrandKey = keyof typeof BRANDS;

export function brandKeyFrom(value: string | undefined): BrandKey {
  return value?.trim().toLowerCase() === "siamsil" ? "siamsil" : "olbos";
}

export const brandKey = brandKeyFrom(process.env.NEXT_PUBLIC_BRAND);
export const brand: (typeof BRANDS)[BrandKey] = BRANDS[brandKey];
export const isSiamsil = brandKey === "siamsil";

export const SIAMSIL_EMAIL = "info@siamsil.org";
/** Shown on the privacy policy and terms. Set it to the day a change is published. */
export const POLICIES_UPDATED = "December 28, 2026";
