import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Shield,
  GraduationCap,
  HeartHandshake,
  Landmark,
  TrendingUp,
  Umbrella,
  Quote,
  Star,
  CheckCircle2,
  Phone,
} from "lucide-react";
import {
  advisorProfile,
  advisoryPillars,
  clubHonors,
  testimonials,
  galleryItems,
} from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: {
    absolute: `${advisorProfile.name} | Senior LIC Life Insurance Advisor — 40 Years of Trust`,
  },
  description: `Official advisory portfolio of ${advisorProfile.name} (${advisorProfile.phone}). Celebrating 40 years (1986–2026) with LIC of India — explore policies, maturity calculators, Chairman's Club & MDRT honours, and client feedback.`,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${advisorProfile.name} | 40 Years of Trusted LIC Advisory`,
    description: `2,400+ families protected across three generations. Call or WhatsApp ${advisorProfile.phone} for policy reviews, new LIC plans, and claim support.`,
    url: advisorProfile.siteUrl,
    images: [{ url: "/images/advisor-portrait.jpg", width: 900, height: 1200, alt: `${advisorProfile.name} — LIC Advisor` }],
  },
};

const featuredCategories = [
  {
    name: "Protection & Term",
    icon: Shield,
    tagline: "Substantial pure risk life cover protecting household income and loans.",
  },
  {
    name: "Endowment & Savings",
    icon: Landmark,
    tagline: "Disciplined wealth building paired with guaranteed cover and LIC bonuses.",
  },
  {
    name: "Whole Life",
    icon: Umbrella,
    tagline: "Lifelong security up to age 100 with recurring annual survival payouts.",
  },
  {
    name: "Child Education",
    icon: GraduationCap,
    tagline: "Self-completing milestone funds safeguarding college and future dreams.",
  },
  {
    name: "Pension & Annuity",
    icon: HeartHandshake,
    tagline: "Guaranteed lifelong retirement income shielded against falling interest rates.",
  },
  {
    name: "Wealth & ULIP",
    icon: TrendingUp,
    tagline: "Long-horizon market-linked growth anchored by essential life protection.",
  },
];

export default function HomePage() {
  const featuredTestimonial = testimonials.find((t) => t.featured) ?? testimonials[0];
  const secondaryTestimonials = testimonials.filter((t) => t.id !== featuredTestimonial.id).slice(0, 2);
  const previewGallery = galleryItems.slice(0, 3);

  return (
    <>
      {/* 1. Split Editorial Hero */}
      <section className="relative bg-ivory overflow-hidden border-b border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="inline-block h-px w-10 bg-gold-600" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Est. {advisorProfile.sinceYear} · {advisorProfile.yearsExperience} Years of Stewardship
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.09] tracking-[-0.025em] text-navy-950">
                Four decades of <em className="font-normal italic text-navy-800">trusted</em> life insurance &amp; family protection.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ink-secondary">
                {advisorProfile.heroLead}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <Link
                  href="/policies"
                  id="hero-cta-policies"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 px-6 py-3.5 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors shadow-sm"
                >
                  <span>Explore LIC Policies</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  id="hero-cta-consult"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-navy-900/25 bg-paper px-6 py-3.5 text-sm font-medium text-navy-950 hover:border-gold-600 hover:bg-cream transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold-700" />
                  <span>Schedule a Consultation</span>
                </Link>
              </div>

              <div className="pt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted border-t border-stone/80">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-deep" />
                  Chairman’s Club Member
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-deep" />
                  MDRT Qualifying &amp; Life Member
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-deep" />
                  {advisorProfile.irdaiLicense}
                </span>
              </div>
            </div>

            {/* Distinguished Portrait Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                {/* Subtle offset antique frame */}
                <div
                  className="hidden sm:block absolute -bottom-4 -right-4 top-4 left-4 rounded-sm border border-gold-500/45 bg-cream/60"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-sm border border-stone bg-paper shadow-[0_20px_50px_-20px_rgba(9,29,54,0.22)]">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src="/images/advisor-portrait.jpg"
                      alt={`Editorial portrait of ${advisorProfile.name}, Senior LIC Advisor`}
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 440px"
                    />
                  </div>
                  <div className="bg-navy-950 px-5 py-4 text-ivory flex items-center justify-between gap-4 border-t-2 border-gold-500">
                    <div>
                      <p className="font-serif text-lg font-semibold leading-tight">
                        {advisorProfile.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-gold-300 mt-0.5">
                        Agency {advisorProfile.agencyCode}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-serif text-2xl font-semibold text-gold-300 leading-none tabular-nums">
                        40
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-ivory/75 mt-1">
                        Years
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Stewardship Metrics Ribbon */}
      <section className="navy-editorial-surface text-ivory border-b border-gold-500/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 lg:divide-x lg:divide-ivory/15">
            {advisorProfile.keyStats.map((stat) => (
              <div key={stat.label} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-gold-300 tabular-nums tracking-[-0.02em]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-ivory">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-ivory/65">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Heritage Legacy Preview */}
      <section className="cream-editorial-surface border-b border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-sm border border-stone bg-paper shadow-[0_16px_40px_-20px_rgba(9,29,54,0.2)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/heritage-office.jpg"
                    alt="Refined heritage financial advisory office with teak desk and warm morning light"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                kicker="The Legacy (1986 – 2026)"
                title="Personal counsel that outlasts market cycles"
                description="Starting with a handwritten renewal ledger in 1986, our advisory was founded on a simple promise: explain every clause with honesty, review every family’s cover annually, and stand beside nominees during claims."
              />

              <blockquote className="border-l-2 border-gold-600 pl-5 py-1 font-serif italic text-lg text-navy-900 leading-relaxed">
                “{advisorProfile.philosophyQuote}”
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {advisoryPillars.slice(0, 2).map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-sm border border-stone bg-paper p-4"
                  >
                    <h3 className="font-serif text-lg font-semibold text-navy-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors"
                >
                  <span>Read the full 40-year journey &amp; timeline</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated LIC Policy Categories */}
      <section className="bg-ivory border-b border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Policy Solutions"
              title="Comprehensive LIC planning for every milestone"
              description="From pure risk protection for young earners to guaranteed lifelong pensions for retirees — explore transparent, goal-aligned plans."
            />
            <Link
              href="/policies"
              className="shrink-0 inline-flex items-center gap-2 rounded-sm border border-navy-900/25 bg-paper px-5 py-2.5 text-sm font-medium text-navy-950 hover:border-gold-600 hover:bg-cream transition-colors"
            >
              <span>Browse All 10 Plans</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  href={`/policies?category=${encodeURIComponent(cat.name)}`}
                  className="group heritage-card heritage-card-hover rounded-sm p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-sm bg-cream border border-stone text-navy-900 group-hover:bg-navy-900 group-hover:text-gold-300 transition-colors">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-navy-950">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {cat.tagline}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-stone flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700 group-hover:text-navy-950 transition-colors">
                    <span>Explore Plans</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Recognition & Achievements Spotlight */}
      <section className="cream-editorial-surface border-b border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <SectionHeading
                kicker="Recognition & Honours"
                title="National club leadership earned through consistency"
                description="Recognition is simply the reflection of thousands of families keeping their policies active and their futures secure."
              />

              <div className="space-y-3.5">
                {clubHonors.slice(0, 3).map((honor) => (
                  <div
                    key={honor.id}
                    className="heritage-card rounded-sm p-4 sm:p-5 flex items-start gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-gold-100 text-gold-700">
                      <Award className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 text-[11px] uppercase tracking-[0.14em] text-gold-700 font-semibold">
                        <span>{honor.badge}</span>
                        <span className="text-stone-strong">•</span>
                        <span className="tabular-nums text-ink-muted">{honor.years}</span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-navy-950 mt-0.5">
                        {honor.title}
                      </h3>
                      <p className="text-xs text-ink-secondary mt-0.5">{honor.organization}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/achievements"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors"
                >
                  <span>View all awards &amp; year-by-year honours ledger</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-sm border border-stone bg-navy-950 shadow-[0_20px_50px_-20px_rgba(9,29,54,0.28)]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/awards-showcase.jpg"
                    alt="Crystal and antique gold achievement trophies celebrating 40 years of LIC advisory service"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Voices of Generational Trust */}
      <section className="bg-ivory border-b border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Client Voices"
              title="Trusted across parents, children, and grandchildren"
              description="Stories from households who have partnered with our advisory for decades — from education maturities to compassionate claim support."
            />
            <Link
              href="/testimonials"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors"
            >
              <span>Read All Client Stories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Featured Testimonial */}
            <article className="lg:col-span-7 navy-editorial-surface text-ivory rounded-sm p-7 sm:p-10 flex flex-col justify-between border border-gold-500/35">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: featuredTestimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                    Client Since {featuredTestimonial.clientSince}
                  </span>
                </div>
                <Quote className="h-9 w-9 text-gold-500/60 mb-4" strokeWidth={1.3} aria-hidden="true" />
                <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-ivory/95">
                  “{featuredTestimonial.quote}”
                </blockquote>
              </div>
              <footer className="mt-8 pt-6 border-t border-ivory/15 flex items-center justify-between gap-4">
                <div>
                  <p className="font-serif text-lg font-semibold text-gold-300">
                    {featuredTestimonial.name}
                  </p>
                  <p className="text-xs text-ivory/70">
                    {featuredTestimonial.role} · {featuredTestimonial.city}
                  </p>
                </div>
                <span className="text-xs text-ivory/60 hidden sm:inline">
                  {featuredTestimonial.policyType}
                </span>
              </footer>
            </article>

            {/* Two Supporting Quotes */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondaryTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="heritage-card rounded-sm p-6 sm:p-7 flex-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                        {item.category}
                      </span>
                      <span className="text-[11px] text-ink-muted tabular-nums">
                        Since {item.clientSince}
                      </span>
                    </div>
                    <blockquote className="text-sm leading-relaxed text-ink">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <footer className="mt-4 pt-4 border-t border-stone">
                    <p className="font-serif text-base font-semibold text-navy-950">
                      {item.name}
                    </p>
                    <p className="text-xs text-ink-secondary">
                      {item.role} · {item.city}
                    </p>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Gallery Preview Strip */}
      <section className="cream-editorial-surface border-b border-stone">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Moments & Milestones"
              title="From annual galas to living-room conversations"
            />
            <Link
              href="/gallery"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewGallery.map((item) => (
              <Link
                key={item.id}
                href="/gallery"
                className="group heritage-card rounded-sm overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-navy-950">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-muted">{item.location}</p>
                  </div>
                  <span className="text-xs font-semibold text-gold-700 tabular-nums">
                    {item.year}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Closing Consultation Callout */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="navy-editorial-surface rounded-sm p-8 sm:p-12 lg:p-14 text-center text-ivory border border-gold-500/40 shadow-[0_24px_60px_-24px_rgba(9,29,54,0.35)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 mb-3">
              Complimentary Portfolio Review
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] leading-tight">
              Let’s review your family’s protection with clarity and care.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-ivory/75 leading-relaxed">
              Book an unhurried in-person meeting, phone call, or video review to audit existing LIC bonds, nominee details, retirement income gaps, or claim procedures.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 hover:bg-gold-300 transition-colors"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center rounded-sm border border-ivory/30 bg-navy-900/50 px-7 py-3.5 text-sm font-medium text-ivory hover:border-gold-400 transition-colors"
              >
                Try Corpus &amp; Cover Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
