"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { useRouteTransition } from "@/components/layout/RouteTransitionProvider";
import { SITE_CONFIG } from "@/data/siteConfig";

export function HeroSection() {
  const { navigate } = useRouteTransition();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          {/* Eyebrow badge with live pulse dot */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="animate-float-slow mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/14 bg-white/[0.045] px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#38BDF8]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.06em] text-[#D1D5DB] sm:text-xs">
              {SITE_CONFIG.eyebrow}
            </span>
          </motion.div>

          {/* Kinetic split-text display headline */}
          <SplitTextReveal
            as="h1"
            immediate
            delay={0.14}
            text={SITE_CONFIG.tagline}
            highlightWords={["Two", "Zero"]}
            className="font-display text-[clamp(2.45rem,6.1vw,5.15rem)] font-semibold leading-[1.03] tracking-[-0.038em] text-[#F5F5F7]"
          />

          {/* Concise subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
          >
            {SITE_CONFIG.heroSubheadline}
          </motion.p>

          {/* Dual magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate("/#contact");
              }}
              className="px-7 py-4 text-sm"
            >
              Start a Project
            </MagneticButton>

            <MagneticButton
              href="/projects"
              variant="secondary"
              onClick={(e) => {
                e.preventDefault();
                navigate("/projects");
              }}
              className="px-7 py-4 text-sm"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="h-4 w-4 text-[#38BDF8] transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>

          {/* Compact studio assurances */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.72 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.06em] text-[#9CA3AF]"
          >
            <span>01 / Direct Founder Access</span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span>02 / Full-Stack + 3D Craft</span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span>03 / Reply Within 24h</span>
          </motion.div>
        </div>
      </div>

      {/* Animated scroll cue with clean spacing below hero content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-14 flex justify-center sm:mt-16"
      >
        <button
          type="button"
          onClick={() => navigate("/#services")}
          aria-label="Scroll to Services"
          className="group flex flex-col items-center gap-2 text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-8 w-5 items-center justify-center rounded-full border border-white/18 bg-white/[0.03]"
          >
            <ArrowDown className="h-3 w-3 text-[#38BDF8]" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
