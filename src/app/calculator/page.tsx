import type { Metadata } from "next";
import { advisorProfile } from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";
import { CalculatorClient } from "@/components/CalculatorClient";

export const metadata: Metadata = {
  title: "LIC Maturity Corpus & Life Cover Calculator",
  description: `Estimate your long-term LIC savings corpus or family Human Life Value (HLV) protection gap with ${advisorProfile.name}'s interactive planning calculators.`,
  alternates: { canonical: "/calculator" },
  openGraph: {
    title: `Maturity Corpus & Protection Calculator | ${advisorProfile.name}`,
    description: `Free illustrative savings maturity estimator and family protection gap (HLV) calculator in Indian Rupees.`,
    url: `${advisorProfile.siteUrl}/calculator`,
  },
};

export default function CalculatorPage() {
  return (
    <>
      <section className="cream-editorial-surface border-b border-stone py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            kicker="Financial Planning Tools"
            title="Maturity Corpus & Protection Estimator"
            description="Use these interactive estimators to visualise long-term disciplined savings or check whether your existing life insurance cover comfortably shields your family’s obligations."
          />
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CalculatorClient />
        </div>
      </section>
    </>
  );
}
