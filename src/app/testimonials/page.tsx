import type { Metadata } from "next";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { advisorProfile, testimonials } from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialsClient } from "@/components/TestimonialsClient";

export const metadata: Metadata = {
  title: "Client Stories & Verified Reviews",
  description: `Read heartfelt reviews and multi-generational client stories from families served by ${advisorProfile.name} over 40 years with LIC of India.`,
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: `Client Stories & Feedback | ${advisorProfile.name} — LIC Advisor`,
    description: `Three generations of client trust across claim support, child education, retirement planning, and family protection.`,
    url: `${advisorProfile.siteUrl}/testimonials`,
    images: [{ url: "/images/family-meeting.jpg", width: 1200, height: 900, alt: `Multi-generational families advised by ${advisorProfile.name}` }],
  },
};

export default function TestimonialsPage() {
  const featured = testimonials.find((t) => t.featured) ?? testimonials[0];

  return (
    <>
      <section className="cream-editorial-surface border-b border-stone py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            kicker="Client Feedback"
            title="Words from the families we serve"
            description="Over 2,400 households protected across three generations. Read how personal, honest LIC counseling has supported education milestones, retirements, and claims."
          />
        </div>
      </section>

      {/* Featured Multi-Generational Spotlight */}
      <section className="bg-ivory border-b border-stone py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="navy-editorial-surface rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-gold-500/35">
            <div className="lg:col-span-5 relative min-h-[260px]">
              <Image
                src="/images/family-meeting.jpg"
                alt="Multi-generational family meeting with their senior LIC advisor over tea"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 text-ivory flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                    Featured Family Story · Since {featured.clientSince}
                  </span>
                </div>
                <Quote className="h-8 w-8 text-gold-500/60 mb-3" strokeWidth={1.3} />
                <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-ivory/95">
                  “{featured.quote}”
                </blockquote>
              </div>
              <footer className="mt-7 pt-5 border-t border-ivory/15">
                <p className="font-serif text-lg font-semibold text-gold-300">
                  {featured.name}
                </p>
                <p className="text-xs text-ivory/70">
                  {featured.role} · {featured.city} · {featured.policyType}
                </p>
              </footer>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TestimonialsClient />
        </div>
      </section>
    </>
  );
}
