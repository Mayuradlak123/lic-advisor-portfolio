import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import {
  advisorProfile,
  advisoryPillars,
  timelineEras,
} from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "40-Year Journey & Philosophy (1986–2026)",
  description: `Discover the 40-year journey (1986–2026) of ${advisorProfile.name}, Senior LIC Life Insurance Advisor, Chairman's Club Member, and MDRT Life Member serving over 2,400 families.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `40-Year Journey | ${advisorProfile.name} — LIC Advisor`,
    description: `From handwritten ledgers in 1986 to multi-generational financial stewardship in 2026.`,
    url: `${advisorProfile.siteUrl}/about`,
    images: [{ url: "/images/heritage-desk-detail.jpg", width: 1200, height: 900, alt: `${advisorProfile.name} — 40 Years of LIC Advisory` }],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Page Masthead */}
      <section className="cream-editorial-surface border-b border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                as="h1"
                kicker="1986 – 2026 · My Story"
                title="Forty years guided by a single promise: always answer the phone."
                description="When I became an LIC advisor in 1986, life insurance was written by hand, receipts arrived by post, and trust was earned in living rooms over a cup of chai. Four decades later, the tools have modernised — yet our principles remain unchanged."
              />
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-navy-900 font-medium">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-paper border border-stone px-3 py-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-700" />
                  {advisorProfile.irdaiLicense}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-paper border border-stone px-3 py-1.5 tabular-nums">
                  Agency Code: {advisorProfile.agencyCode}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-sm border border-stone bg-paper shadow-[0_18px_42px_-18px_rgba(9,29,54,0.22)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/heritage-desk-detail.jpg"
                    alt="Brass fountain pen on a cloth-bound ledger symbolizing four decades of careful financial record-keeping"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Letter */}
      <section className="bg-ivory border-b border-stone py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="heritage-card rounded-sm p-8 sm:p-12 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              A Note from {advisorProfile.name}
            </p>
            <h2 className="font-serif text-3xl font-semibold text-navy-950 leading-tight">
              Why four decades in this profession still feels deeply meaningful
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
              <p>
                Over forty uninterrupted years with the Life Insurance Corporation of India, I have been privileged to witness entire life stories unfold. Young couples who nervously took their very first policy in the late 1980s now visit my desk alongside their grandchildren.
              </p>
              <p>
                Insurance is often misunderstood as paperwork or tax savings. To me, it has always been quiet stewardship. You measure the value of an advisor not on the day a policy is signed, but twenty years later when a child’s college fee arrives right on time — or in a family’s hardest hour when a claim must be settled with dignity and zero friction.
              </p>
              <p>
                Whether you are looking to start a fresh protection plan, audit a stack of older policies gathered over the years, or secure a guaranteed retirement pension, my door — and my phone — remain personally open.
              </p>
            </div>
            <div className="pt-4 border-t border-stone flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-serif text-xl italic text-navy-950">
                  {advisorProfile.name}
                </p>
                <p className="text-xs text-ink-muted">{advisorProfile.subtitle}</p>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-gold-700 font-semibold">
                {advisorProfile.city}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Decade Timeline */}
      <section className="cream-editorial-surface border-b border-stone py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Chronicle"
            title="Four decades of milestones (1986 – 2026)"
            description="Tracing the evolution of our practice from handwritten ledgers to a multi-generational digital-ready advisory."
          />

          <div className="mt-12 space-y-8">
            {timelineEras.map((era) => (
              <div
                key={era.era}
                className="heritage-card rounded-sm p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-stone pb-6 lg:pb-0 lg:pr-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                    {era.label}
                  </p>
                  <p className="font-serif text-3xl font-semibold text-navy-950 tabular-nums">
                    {era.era}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-navy-800 pt-1">
                    {era.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary pt-1">
                    {era.summary}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  {era.milestones.map((m) => (
                    <div key={m.year} className="flex items-start gap-4">
                      <span className="shrink-0 rounded-sm bg-navy-900 px-2.5 py-1 text-xs font-semibold text-gold-300 tabular-nums mt-0.5">
                        {m.year}
                      </span>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-navy-950">
                          {m.title}
                        </h4>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink-secondary">
                          {m.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-ivory border-b border-stone py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Advisory Standards"
            title="Four principles that guide every recommendation"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advisoryPillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="heritage-card rounded-sm p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-2xl font-semibold text-gold-600 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-navy-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {pillar.description}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-stone text-xs font-medium text-navy-900 flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-deep shrink-0 mt-0.5" />
                  <span>{pillar.detail}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family Legacy Banner */}
      <section className="cream-editorial-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-stone">
                <Image
                  src="/images/legacy-family-home.jpg"
                  alt="Multi-generational Indian family smiling together on a sunlit home veranda"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                kicker="Division & Credentials"
                title="Rooted in community, serving across borders"
                description={`Licensed under ${advisorProfile.division}, supporting households in ${advisorProfile.serviceAreas.join(", ")}.`}
              />
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/achievements"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-5 py-3 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
                >
                  <span>Explore Awards &amp; Honours</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-sm border border-stone-strong bg-paper px-5 py-3 text-sm font-medium text-navy-950 hover:bg-cream transition-colors"
                >
                  Schedule a Meeting
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
