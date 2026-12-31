import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { advisorProfile } from "@/data/advisor";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuickContactFab } from "@/components/QuickContactFab";
import { JsonLd, getAdvisorStructuredData } from "@/components/JsonLd";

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

export const viewport: Viewport = {
  themeColor: "#091d36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(advisorProfile.siteUrl),
  title: {
    default: `${advisorProfile.name} | Senior LIC Life Insurance Advisor (40 Years)`,
    template: `%s | ${advisorProfile.name} — LIC Advisor`,
  },
  description: `Consult ${advisorProfile.name}, a trusted LIC Life Insurance Advisor in ${advisorProfile.officeAddress} with 40 years of experience (1986–2026). Explore LIC term, endowment, child education, whole life, and pension plans, maturity calculators, client reviews, and claim support. Call/WhatsApp ${advisorProfile.phone}.`,
  keywords: [
    "Lahuba Adlak",
    "Lahuba Adlak LIC",
    "Lahuba Adlak LIC Advisor",
    "LIC Advisor Borgaon",
    "LIC Advisor Sausar",
    "LIC Advisor Chhindwara",
    "LIC Agent 480106",
    "LIC Agent Madhya Pradesh",
    "LIC Life Insurance Advisor",
    "Senior LIC Agent India",
    "Chairman's Club Member LIC",
    "MDRT Advisor India",
    "LIC Policies",
    "Jeevan Anand",
    "Jeevan Labh",
    "Jeevan Umang",
    "Jeevan Lakshya",
    "Jeevan Amar",
    "Jeevan Akshay VII",
    "Amritbaal Plan",
    "Retirement Pension Planning India",
    "Child Education LIC Plan",
    "LIC Claim Settlement Assistance",
  ],
  authors: [{ name: advisorProfile.name, url: advisorProfile.siteUrl }],
  creator: advisorProfile.name,
  publisher: advisorProfile.name,
  category: "Finance & Life Insurance",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: advisorProfile.siteUrl,
    siteName: `${advisorProfile.name} — LIC Life Insurance Advisor`,
    title: `${advisorProfile.name} | 40 Years of Trusted LIC Advisory (1986–2026)`,
    description: `Over 2,400 families protected across three generations. Explore LIC policies, interactive maturity & protection calculators, club honours, and compassionate claim assistance with ${advisorProfile.name}.`,
    images: [
      {
        url: "/images/advisor-portrait.jpg",
        width: 900,
        height: 1200,
        alt: `${advisorProfile.name} — Senior LIC Life Insurance Advisor`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${advisorProfile.name} | Senior LIC Life Insurance Advisor`,
    description: `40 years of dedicated LIC advisory service (1986–2026). Policies, maturity estimator, awards, and client reviews. Call or WhatsApp ${advisorProfile.phone}.`,
    images: ["/images/advisor-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-ink antialiased">
        <JsonLd data={getAdvisorStructuredData()} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <QuickContactFab />
      </body>
    </html>
  );
}
