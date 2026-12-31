import { advisorProfile } from "@/data/advisor";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function getAdvisorStructuredData() {
  const { siteUrl } = advisorProfile;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${advisorProfile.name} — LIC Life Insurance Advisor`,
        description: advisorProfile.heroLead,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: advisorProfile.name,
        jobTitle: advisorProfile.title,
        description: `Senior Life Insurance Corporation of India (LIC) advisor based in ${advisorProfile.city} (${advisorProfile.pincode}) with ${advisorProfile.yearsExperience} years of experience (since ${advisorProfile.sinceYear}). Chairman's Club Member and MDRT Qualifying & Life Member.`,
        url: siteUrl,
        image: `${siteUrl}/images/advisor-portrait.jpg`,
        telephone: advisorProfile.phone,
        email: advisorProfile.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: advisorProfile.locality,
          addressLocality: advisorProfile.district,
          addressRegion: advisorProfile.state,
          postalCode: advisorProfile.pincode,
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "Life Insurance Corporation of India (LIC)",
        },
        knowsAbout: [
          "Life Insurance",
          "LIC Policies",
          "Term Insurance",
          "Endowment Plans",
          "Whole Life Insurance",
          "Child Education Planning",
          "Retirement & Pension Annuities",
          "Claim Settlement Assistance",
          "Tax-Efficient Insurance Planning",
        ],
        award: [
          "LIC Chairman's Club Member",
          "MDRT Qualifying & Life Member",
          "LIC Galaxy Club Honours",
          "Zonal Manager's Club Member",
        ],
      },
      {
        "@type": "InsuranceAgency",
        "@id": `${siteUrl}/#agency`,
        name: `${advisorProfile.name} — LIC Advisory Office`,
        url: siteUrl,
        image: `${siteUrl}/images/heritage-office.jpg`,
        telephone: advisorProfile.phone,
        email: advisorProfile.email,
        priceRange: "₹₹",
        foundingDate: String(advisorProfile.sinceYear),
        areaServed: advisorProfile.serviceAreas.map((area) => ({
          "@type": "Place",
          name: area,
        })),
        address: {
          "@type": "PostalAddress",
          streetAddress: advisorProfile.locality,
          addressLocality: advisorProfile.district,
          addressRegion: advisorProfile.state,
          postalCode: advisorProfile.pincode,
          addressCountry: "IN",
        },
        founder: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
}
