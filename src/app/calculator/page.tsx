import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { CalculatorClient } from "@/components/CalculatorClient";

export const metadata: Metadata = {
  title: "Maturity Corpus & Protection Estimator",
  description:
    "Estimate your long-term savings corpus or evaluate your family's ideal Human Life Value (HLV) protection gap with our interactive planning tools.",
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
