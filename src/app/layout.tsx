import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { advisorProfile } from "@/data/advisor";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuickContactFab } from "@/components/QuickContactFab";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${advisorProfile.name} | 40 Years of Trusted LIC Advisory`,
    template: `%s | ${advisorProfile.name} — LIC Advisor`,
  },
  description: `Celebrating 40 years (1986–2026) of trusted life insurance stewardship with LIC of India. Explore curated LIC policies, maturity calculators, client testimonials, awards, and book a consultation.`,
  keywords: [
    "LIC Advisor",
    "Life Insurance Corporation of India",
    "Chairman's Club Member",
    "MDRT Advisor India",
    "Jeevan Anand",
    "Jeevan Labh",
    "Jeevan Umang",
    "Retirement Planning India",
    "Claim Settlement Assistance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-ink antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <QuickContactFab />
      </body>
    </html>
  );
}
