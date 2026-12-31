import type { MetadataRoute } from "next";
import { advisorProfile } from "@/data/advisor";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${advisorProfile.name} — LIC Life Insurance Advisor`,
    short_name: advisorProfile.name,
    description: `40 years of trusted LIC life insurance advisory, policies, retirement planning, and claim settlement assistance by ${advisorProfile.name}.`,
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#091d36",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
