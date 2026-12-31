import type { Metadata } from "next";
import { Suspense } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Globe2, ShieldCheck } from "lucide-react";
import { advisorProfile } from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact & Book LIC Consultation",
  description: `Visit ${advisorProfile.name} at ${advisorProfile.officeAddress} or call/WhatsApp ${advisorProfile.phone} to schedule a complimentary LIC policy consultation, portfolio review, or claim assistance call.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact ${advisorProfile.name} | LIC Advisor, Sausar & Chhindwara`,
    description: `${advisorProfile.officeAddress}. Call or WhatsApp ${advisorProfile.phone} for new LIC policy guidance, annual bond reviews, or claim settlement help.`,
    url: `${advisorProfile.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${advisorProfile.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${advisorProfile.shortName}, I would like to book an LIC advisory consultation.`
  )}`;

  return (
    <>
      <section className="cream-editorial-surface border-b border-stone py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            kicker="Get in Touch"
            title="Schedule a Consultation & Office Details"
            description="Reach out for new policy comparisons, annual reviews of existing LIC bonds, maturity/claim documentation help, or NRI advisory appointments."
          />
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Interactive Form + Checklists */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="heritage-card rounded-sm p-10 text-center text-sm text-ink-secondary">
                    Loading consultation form…
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>

            {/* Sidebar Direct Contact Card */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <div className="navy-editorial-surface rounded-sm p-6 sm:p-7 text-ivory border border-gold-500/35 space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                    Advisory Chamber
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-ivory">
                    {advisorProfile.name}
                  </h2>
                  <p className="text-xs text-ivory/70 mt-0.5">{advisorProfile.title}</p>
                </div>

                <ul className="space-y-4 text-sm text-ivory/80 border-t border-ivory/15 pt-5">
                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{advisorProfile.officeAddress}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                    <a
                      href={advisorProfile.phoneHref}
                      className="hover:text-gold-300 transition-colors tabular-nums"
                    >
                      {advisorProfile.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                    <a
                      href={`mailto:${advisorProfile.email}`}
                      className="hover:text-gold-300 transition-colors break-all"
                    >
                      {advisorProfile.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>{advisorProfile.officeHours}</span>
                  </li>
                </ul>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-300 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="heritage-card rounded-sm p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                  <Globe2 className="h-4 w-4" />
                  <span>Areas Served</span>
                </div>
                <ul className="space-y-1.5 text-sm text-ink-secondary">
                  {advisorProfile.serviceAreas.map((area) => (
                    <li key={area}>• {area}</li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-stone flex items-center gap-2 text-xs font-medium text-navy-900">
                  <ShieldCheck className="h-4 w-4 text-emerald-deep shrink-0" />
                  <span>{advisorProfile.agencyCode}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
