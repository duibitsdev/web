"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { SITE_CONFIG } from "@/data/siteConfig";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            03 / How We Work
          </p>
          <SplitTextReveal
            as="h2"
            text="A Calm, Transparent 4-Step Build Process."
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
          />
        </div>

        <div ref={containerRef} className="relative">
          {/* Desktop scroll-drawn horizontal glowing SVG connector */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[27px] hidden h-6 w-full lg:block"
            viewBox="0 0 1000 24"
            preserveAspectRatio="none"
          >
            <line
              x1="40"
              y1="12"
              x2="960"
              y2="12"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <motion.line
              x1="40"
              y1="12"
              x2="960"
              y2="12"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={prefersReduced ? 1 : undefined}
              style={{
                ...(prefersReduced ? {} : { pathLength: lineProgress }),
                filter: "drop-shadow(0 0 8px rgba(56,189,248,0.85))",
              }}
            />
          </svg>

          {/* Mobile/Tablet scroll-drawn vertical glowing SVG connector */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[27px] top-6 w-4 lg:hidden"
            viewBox="0 0 16 1000"
            preserveAspectRatio="none"
          >
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="1000"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
            <motion.line
              x1="8"
              y1="0"
              x2="8"
              y2="1000"
              stroke="#38BDF8"
              strokeWidth="2.5"
              pathLength={prefersReduced ? 1 : undefined}
              style={{
                ...(prefersReduced ? {} : { pathLength: lineProgress }),
                filter: "drop-shadow(0 0 8px rgba(56,189,248,0.85))",
              }}
            />
          </svg>

          <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {SITE_CONFIG.processSteps.map((step, idx) => (
              <RevealBlock
                key={step.number}
                delay={idx * 0.09}
                y={22}
                className="relative flex gap-5 lg:flex-col lg:gap-6"
              >
                {/* Animated step node */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#38BDF8]/55 bg-[#0B0E16] font-mono text-sm font-semibold text-[#38BDF8] shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)]">
                  {step.number}
                </div>

                <div className="glass-panel flex-1 rounded-3xl p-6 transition-colors duration-300 hover:border-white/20">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#F5F5F7]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                    {step.description}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#D1D5DB]">
                    {step.deliverable}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
