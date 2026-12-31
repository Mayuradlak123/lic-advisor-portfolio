"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { advisorProfile } from "@/data/advisor";
import { BrandMark } from "./BrandMark";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Journey" },
  { href: "/policies", label: "Policies" },
  { href: "/calculator", label: "Calculator" },
  { href: "/achievements", label: "Achievements" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Clients" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-stone shadow-[0_2px_16px_rgba(9,29,54,0.06)]"
          : "bg-ivory border-b border-stone/70"
      }`}
    >
      {/* Discreet heritage top utility bar */}
      <div className="bg-navy-950 text-ivory/85 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-8">
          <div className="flex items-center gap-3 truncate">
            <span className="text-gold-300 font-semibold tracking-wider uppercase">
              Est. {advisorProfile.sinceYear}
            </span>
            <span className="hidden sm:inline text-ivory/30">|</span>
            <span className="hidden sm:inline truncate">
              {advisorProfile.yearsExperience} Years of Dedicated LIC Advisory Service
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={advisorProfile.phoneHref}
              className="flex items-center gap-1.5 text-ivory/90 hover:text-gold-300 transition-colors tabular-nums"
            >
              <Phone className="h-3 w-3 text-gold-400" strokeWidth={1.8} />
              <span>{advisorProfile.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0"
          id="nav-brand-logo"
        >
          <BrandMark
            variant="dark"
            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-serif text-lg sm:text-xl font-semibold tracking-[-0.015em] text-navy-950">
              {advisorProfile.name}
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-gold-700">
              LIC Senior Advisor · 40 Years
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                id={`nav-link-${link.label.toLowerCase()}`}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-sm ${
                  active
                    ? "text-navy-950"
                    : "text-ink-secondary hover:text-navy-950"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-gold-600 transition-transform duration-200 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
          <Link
            href="/contact"
            id="nav-cta-contact"
            className="ml-4 inline-flex items-center justify-center rounded-sm bg-navy-900 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-navy-800 border border-navy-900 shadow-xs"
          >
            Book Consultation
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          id="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center rounded-sm border border-stone bg-paper p-2 text-navy-950 hover:bg-cream transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-stone bg-ivory px-4 pb-6 pt-3 shadow-lg"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 text-base font-medium rounded-sm border-l-2 transition-colors ${
                    active
                      ? "border-gold-600 bg-cream text-navy-950"
                      : "border-transparent text-ink-secondary hover:bg-cream/60 hover:text-navy-950"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-sm bg-navy-900 px-5 py-3 text-base font-medium text-ivory hover:bg-navy-800 transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
