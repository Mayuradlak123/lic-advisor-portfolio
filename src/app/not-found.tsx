import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">
          Page Not Found · 404
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy-950">
          This page could not be located.
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          The page you requested may have moved. Please return to the homepage to explore policies, achievements, or book a consultation.
        </p>
        <div className="pt-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-6 py-3 text-sm font-medium text-ivory hover:bg-navy-800 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
