import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProjectsGateway } from "@/components/home/ProjectsGateway";
import { TeamSection } from "@/components/home/TeamSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PricingSection } from "@/components/home/PricingSection";
import { SocialProofSection } from "@/components/home/SocialProofSection";
import { ContactSection } from "@/components/home/ContactSection";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.agencyName} — Websites & Web Apps Built by Two Developers`,
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    title: `${SITE_CONFIG.agencyName} — Two-Developer Web Studio`,
    description: SITE_CONFIG.description,
    url: `${SITE_CONFIG.siteUrl}/`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.agencyName} — Two-Developer Web Studio`,
    description: SITE_CONFIG.description,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProjectsGateway />
      <TeamSection />
      <ProcessSection />
      <PricingSection />
      <SocialProofSection />
      <ContactSection />
    </>
  );
}
