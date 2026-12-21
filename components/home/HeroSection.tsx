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
          {/* Kinetic split-text display headline */}
          <SplitTextReveal
            as="h1"
            immediate
            delay={0.08}
            text={SITE_CONFIG.tagline}
            highlightWords={["Fast", "Modern"]}
            className="font-display text-[clamp(2.45rem,6.1vw,5.15rem)] font-semibold leading-[1.03] tracking-[-0.038em] text-[#F5F5F7]"
          />

          {/* Concise subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
          >
            {SITE_CONFIG.heroSubheadline}
          </motion.p>

          {/* Dual magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
