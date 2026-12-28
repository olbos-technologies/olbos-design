import type { Metadata } from "next";
import { Playfair_Display, Great_Vibes, Manrope } from "next/font/google";
import "./globals.css";
import { brand, brandKey, isSiamsil } from "@/lib/brand";
import { AppProviders } from "@/components/providers/app-providers";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const script = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

const sansModern = Manrope({
  variable: "--font-sans-modern",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  icons: { icon: isSiamsil ? "/brand/siamsil-mark.svg" : "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-brand={brandKey}
      suppressHydrationWarning
      className={`${playfair.variable} ${script.variable} ${sansModern.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
