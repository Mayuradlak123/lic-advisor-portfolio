import type { MetadataRoute } from "next";
import { advisorProfile } from "@/data/advisor";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = advisorProfile.siteUrl;
  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; images?: string[] }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly", images: [`${baseUrl}/images/advisor-portrait.jpg`, `${baseUrl}/images/heritage-office.jpg`] },
    { path: "/about", priority: 0.9, changeFrequency: "monthly", images: [`${baseUrl}/images/heritage-desk-detail.jpg`, `${baseUrl}/images/legacy-family-home.jpg`] },
    { path: "/policies", priority: 0.95, changeFrequency: "monthly" },
    { path: "/calculator", priority: 0.85, changeFrequency: "monthly" },
    { path: "/achievements", priority: 0.9, changeFrequency: "monthly", images: [`${baseUrl}/images/ceremony-stage.jpg`, `${baseUrl}/images/awards-showcase.jpg`] },
    { path: "/gallery", priority: 0.75, changeFrequency: "monthly", images: [`${baseUrl}/images/seminar-event.jpg`, `${baseUrl}/images/ceremony-stage.jpg`] },
    { path: "/testimonials", priority: 0.85, changeFrequency: "monthly", images: [`${baseUrl}/images/family-meeting.jpg`] },
    { path: "/contact", priority: 0.9, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images ? { images: route.images } : {}),
  }));
}
