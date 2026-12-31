import type { Metadata } from "next";
import { advisorProfile } from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Photo Gallery & Milestones (1986–2026)",
  description: `Browse moments from ${advisorProfile.name}'s four decades of LIC advisory — annual award ceremonies, financial literacy seminars, family consultations, and heritage milestones.`,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `Photo Gallery & Milestones | ${advisorProfile.name} — LIC Advisor`,
    description: `Visual chronicle of awards, seminars, and multi-generational family consultations across 40 years.`,
    url: `${advisorProfile.siteUrl}/gallery`,
    images: [{ url: "/images/awards-showcase.jpg", width: 1200, height: 675, alt: `${advisorProfile.name} — Four Decades of Honours` }],
  },
};

export default function GalleryPage() {
  return (
    <>
      <section className="cream-editorial-surface border-b border-stone py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            kicker="Visual Chronicle"
            title="Moments & Milestones (1986 – 2026)"
            description="A visual archive of annual recognition galas, community financial literacy workshops, advisory chamber snapshots, and multi-generational client relationships."
          />
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient />
        </div>
      </section>
    </>
  );
}
