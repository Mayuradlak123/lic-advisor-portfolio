import type { Metadata } from "next";
import { Suspense } from "react";
import { advisorProfile, licPolicies } from "@/data/advisor";
import { SectionHeading } from "@/components/SectionHeading";
import { PolicyDirectoryClient } from "@/components/PolicyDirectoryClient";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "LIC Policies & Plans Directory",
  description: `Browse curated LIC of India policies with ${advisorProfile.name} (${advisorProfile.phone}): Jeevan Amar, Tech-Term, New Jeevan Anand, Jeevan Labh, Jeevan Umang, Jeevan Lakshya, Amritbaal, Jeevan Akshay VII, New Jeevan Shanti & Index Plus.`,
  alternates: { canonical: "/policies" },
  openGraph: {
    title: `LIC Policies & Plans Directory | ${advisorProfile.name}`,
    description: `Compare 10 cornerstone LIC plans across term protection, endowment savings, whole life, child education, pension annuities, and ULIPs.`,
    url: `${advisorProfile.siteUrl}/policies`,
  },
};

export default function PoliciesPage() {
  const policyListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Curated LIC Policies by ${advisorProfile.name}`,
    numberOfItems: licPolicies.length,
    itemListElement: licPolicies.map((policy, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${policy.name} (${policy.planNumber})`,
      description: policy.tagline,
    })),
  };

  return (
    <>
      <JsonLd data={policyListSchema} />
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
