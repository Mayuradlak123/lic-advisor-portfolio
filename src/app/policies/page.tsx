import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { PolicyDirectoryClient } from "@/components/PolicyDirectoryClient";

export const metadata: Metadata = {
  title: "LIC Policies & Plans Directory",
  description:
    "Browse curated LIC of India policies across Term Protection, Endowment & Savings, Whole Life Income, Child Education, Pension Annuities, and Wealth ULIP plans.",
};

export default function PoliciesPage() {
  return (
    <>
      <section className="cream-editorial-surface border-b border-stone py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            kicker="Curated Portfolio"
            title="LIC Policies & Life-Stage Plans"
            description="Explore ten cornerstone Life Insurance Corporation of India plans spanning family protection, guaranteed savings, child higher education, lifelong pensions, and market-linked growth."
          />
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="heritage-card rounded-sm p-10 text-center text-sm text-ink-secondary">
                Loading LIC policy directory…
              </div>
            }
          >
            <PolicyDirectoryClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
