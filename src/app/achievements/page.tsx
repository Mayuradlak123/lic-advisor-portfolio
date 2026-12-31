import type { Metadata } from "next";
import Image from "next/image";
import { Award, Trophy, ShieldCheck } from "lucide-react";
import { advisorProfile, clubHonors } from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";
import { AchievementsClient } from "@/components/AchievementsClient";

export const metadata: Metadata = {
  title: "Awards, Recognition & Club Honours",
  description: `Explore 40 years of national and international distinctions earned by ${advisorProfile.name}, including LIC Chairman's Club, MDRT Life Member, Galaxy Club, and Persistency awards.`,
  alternates: { canonical: "/achievements" },
  openGraph: {
    title: `Awards & Club Honours | ${advisorProfile.name} — LIC Advisor`,
    description: `18+ years Chairman's Club, 10+ MDRT qualifications, and 96%+ persistency excellence over 40 years.`,
    url: `${advisorProfile.siteUrl}/achievements`,
    images: [{ url: "/images/ceremony-stage.jpg", width: 1200, height: 675, alt: `${advisorProfile.name} — LIC Awards & Recognition` }],
  },
};

export default function AchievementsPage() {
  return (
    <>
      {/* Hero Masthead */}
      <section className="navy-editorial-surface text-ivory border-b border-gold-500/35 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                as="h1"
                theme="dark"
                kicker="Honours & Recognition"
                title="Forty years of earned distinction"
                description="Awards are never the destination — they are quiet milestones celebrating thousands of kept promises, high renewal persistency, and timely claims across four decades."
              />
              <div className="pt-2 grid grid-cols-3 gap-4 border-t border-ivory/15">
                <div>
                  <p className="font-serif text-3xl font-semibold text-gold-300 tabular-nums">18+</p>
                  <p className="text-xs text-ivory/70 mt-0.5">Yrs Chairman’s Club</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-gold-300 tabular-nums">10+</p>
                  <p className="text-xs text-ivory/70 mt-0.5">MDRT Qualifications</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-gold-300 tabular-nums">96%+</p>
                  <p className="text-xs text-ivory/70 mt-0.5">Avg. Persistency</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-gold-500/35 shadow-2xl">
                <Image
                  src="/images/ceremony-stage.jpg"
                  alt="Annual awards gala stage celebrating Chairman's Club honours"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prestigious Club Memberships */}
      <section className="cream-editorial-surface border-b border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Signature Clubs"
            title="National & global advisory memberships"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {clubHonors.map((honor) => (
              <article
                key={honor.id}
                className="heritage-card rounded-sm p-6 sm:p-8 flex items-start gap-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-gold-300">
                  <Trophy className="h-5.5 w-5.5" strokeWidth={1.7} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                    <span>{honor.badge}</span>
                    <span className="text-stone-strong">•</span>
                    <span className="tabular-nums text-ink-muted">{honor.years}</span>
                  </div>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-navy-950">
                    {honor.title}
                  </h2>
                  <p className="text-xs font-medium text-navy-800 mt-0.5">
                    {honor.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {honor.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Year-by-Year Honours Ledger */}
      <section className="bg-ivory border-b border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="Chronological Record"
            title="Selected awards & citations ledger"
            description="Filter honours across national clubs, MDRT international recognition, and branch persistency excellence."
          />

          <AchievementsClient />
        </div>
      </section>

      {/* Trophy Showcase Strip */}
      <section className="cream-editorial-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-stone">
                <Image
                  src="/images/awards-showcase.jpg"
                  alt="Display of crystal trophies and framed gold merit plaques from 40 years of LIC service"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                <Award className="h-4 w-4" />
                <span>Beyond Trophies</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-navy-950">
                The honour we value most is claim readiness
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                No trophy shines brighter than a family receiving a timely claim cheque or a student funding their degree without debt. Every citation above rests on four decades of honest servicing.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-deep pt-1">
                <ShieldCheck className="h-4 w-4" />
                <span>99.4% documented claim assistance record</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
