import type { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/ProjectsClient";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Completed Projects",
  description:
    "Explore Duibits' live websites, full-stack web applications, interactive 3D WebGL experiments, and browser tools with Problem → Solution → Result case studies.",
  openGraph: {
    type: "website",
    title: `Completed Projects | ${SITE_CONFIG.agencyName}`,
    description:
      "Live marketplaces, event portals, 3D WebGL simulations, and full-stack web apps shipped directly by both Duibits co-founders.",
    url: `${SITE_CONFIG.siteUrl}/projects`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Completed Projects | ${SITE_CONFIG.agencyName}`,
    description:
      "Explore completed websites, full-stack apps, and interactive 3D builds by Duibits.",
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
