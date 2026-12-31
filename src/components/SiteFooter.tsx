import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { advisorProfile } from "@/data/advisor";
import { BrandMark } from "./BrandMark";

const quickLinks = [
  { href: "/", label: "Home Overview" },
  { href: "/about", label: "40-Year Journey" },
  { href: "/policies", label: "LIC Policies Directory" },
  { href: "/calculator", label: "Maturity & Cover Estimator" },
  { href: "/achievements", label: "Awards & Club Honors" },
  { href: "/gallery", label: "Photo Chronicle" },
  { href: "/testimonials", label: "Client Feedback" },
  { href: "/contact", label: "Book Consultation" },
];

const policyLinks = [
  { href: "/policies?category=Protection+%26+Term", label: "Term & Protection Plans" },
  { href: "/policies?category=Endowment+%26+Savings", label: "Endowment & Savings" },
  { href: "/policies?category=Whole+Life", label: "Whole Life Income Plans" },
  { href: "/policies?category=Child+Education", label: "Child Education Plans" },
  { href: "/policies?category=Pension+%26+Annuity", label: "Pension & Annuity Plans" },
  { href: "/policies?category=Wealth+%26+ULIP", label: "Wealth & ULIP Growth" },
];

export function SiteFooter() {
  return (
    <footer className="navy-editorial-surface text-ivory/85 border-t-2 border-gold-500/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Advisor Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-3.5">
              <BrandMark variant="light" className="h-12 w-12 shrink-0" />
              <div className="leading-tight">
                <span className="block font-serif text-2xl font-semibold text-ivory tracking-[-0.015em]">
                  {advisorProfile.name}
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold-300 mt-0.5">
                  Est. {advisorProfile.sinceYear} · {advisorProfile.yearsExperience} Years of Trust
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              Dedicated independent life insurance advisory with the Life Insurance Corporation of India — helping households protect dreams, retire with dignity, and settle claims smoothly.
            </p>
            <div className="inline-flex items-center gap-2 rounded-sm border border-gold-500/35 bg-navy-900/60 px-3.5 py-2 text-xs text-gold-200">
              <ShieldCheck className="h-4 w-4 text-gold-400 shrink-0" />
              <span>
                {advisorProfile.irdaiLicense} · Agency {advisorProfile.agencyCode}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 mb-5">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/75 hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 mb-5">
              Policy Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-ivory/75 hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 mb-5">
              Advisory Office
            </h3>
            <ul className="space-y-3.5 text-sm text-ivory/75">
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
          </div>
        </div>

        {/* Statutory Disclaimer & Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-ivory/15 space-y-4">
          <p className="text-xs leading-relaxed text-ivory/55 max-w-5xl">
            <strong className="text-ivory/75 font-medium">Statutory Disclaimer:</strong> This website is the personal advisory portfolio of an authorised LIC Life Insurance Agent and is not the official website of the Life Insurance Corporation of India (LIC). Plan features, bonus rates, eligibility criteria, tax benefits, and product availability are subject to official LIC policy brochures and prevailing IRDAI & Income Tax Act regulations. Calculator figures are illustrative estimates only. Beware of spurious phone calls and fictitious/fraudulent offers. Insurance is the subject matter of solicitation.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ivory/60">
            <p>
              © {advisorProfile.currentYear} {advisorProfile.name}. All rights reserved.
            </p>
            <p>
              Serving families across {advisorProfile.city} & beyond since {advisorProfile.sinceYear}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
