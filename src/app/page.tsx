import { Preloader } from "@/components/preloader";
import { GlobalChrome } from "@/components/global-chrome";
import { HeroSection } from "@/components/hero-section";
import { PositioningSection } from "@/components/positioning-section";
import { SnakeGameSection } from "@/components/snake-game-section";
import { TeamSection } from "@/components/team-section";
import { TestimonialsFaqSection } from "@/components/testimonials-faq-section";
import { ServicesSection } from "@/components/services-section";
import { ProcessSection } from "@/components/process-section";
import { WorkSection } from "@/components/work-section";
import { FooterSection } from "@/components/footer-section";
import { BriefModal } from "@/components/brief-modal";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg-void)] text-[var(--ink)]">
      <Preloader />
      <GlobalChrome />
      <HeroSection />
      <PositioningSection />
      <SnakeGameSection />
      <TeamSection />
      <TestimonialsFaqSection />
      <ServicesSection />
      <ProcessSection />
      <WorkSection />
      <FooterSection />
      <BriefModal />

      {/* Subtle global vintage CRT scanlines + film grain + crimson bottom vignette */}
      <div
        aria-hidden="true"
        className="crt-global-overlay pointer-events-none fixed inset-0 z-[180]"
      />
      <div
        aria-hidden="true"
        className="crt-grain pointer-events-none fixed inset-0 z-[181]"
      />
    </main>
  );
}
