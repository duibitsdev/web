"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { GlassTiltCard } from "@/components/ui/GlassTiltCard";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { TechMarquee } from "./TechMarquee";
import { SITE_CONFIG } from "@/data/siteConfig";

export function TeamSection() {
  return (
    <section id="team" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            02 / Equal Partners
          </p>
          <SplitTextReveal
            as="h2"
            text="Only Two People Build Your Website."
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            You talk directly to both developers writing the code. No account managers, no outsourcing, no split hierarchy—just faster iteration, cohesive execution, and shared accountability from kickoff to launch.
          </p>
        </div>

        {/* Strictly symmetrical equal side-by-side developer cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {SITE_CONFIG.developers.map((dev, idx) => (
            <RevealBlock key={dev.id} delay={idx * 0.1} y={24} className="h-full">
              <GlassTiltCard className="flex h-full flex-col p-7 sm:p-9">
                <div className="flex h-full flex-col justify-between gap-7">
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#38BDF8]/35 bg-[#38BDF8]/[0.09] font-display text-lg font-semibold tracking-tight text-[#F5F5F7]"
                    >
                      {dev.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
                        {dev.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#38BDF8]">
                        {dev.title}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                    {dev.bio}
                  </p>

                  <div className="border-t border-white/10 pt-5">
                    <a
                      href={dev.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex w-full items-center justify-between rounded-full border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#F5F5F7] transition-all duration-300 hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/12"
                    >
                      <span>View Portfolio</span>
                      <ArrowUpRight className="h-4 w-4 text-[#38BDF8] transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </GlassTiltCard>
            </RevealBlock>
          ))}
        </div>

        {/* Shared Team Capabilities (Collectively attributed, never split) */}
        <RevealBlock delay={0.12} y={20} className="glass-panel mt-6 rounded-3xl p-6 sm:p-8">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]">
            Shared Team Capabilities
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {SITE_CONFIG.sharedCapabilities.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm text-[#D1D5DB]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* Infinite dual-row shared tech stack marquee */}
        <div className="mt-10">
          <TechMarquee />
        </div>
      </div>
    </section>
  );
}
