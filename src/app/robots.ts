import type { MetadataRoute } from "next";
import { advisorProfile } from "@/data/advisor";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${advisorProfile.siteUrl}/sitemap.xml`,
    host: advisorProfile.siteUrl,
  };
}
