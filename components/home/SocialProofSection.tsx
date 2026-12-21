"use client";

import { Quote } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GlassTiltCard } from "@/components/ui/GlassTiltCard";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { SITE_CONFIG } from "@/data/siteConfig";

export function SocialProofSection() {
  return (
    <section id="proof" className="relative z-10 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              05 / Proof & Trust
            </p>
            <SplitTextReveal
              as="h2"
              text="Built on Craft, Credentials & Direct Ownership."
              className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl"
            />
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#9CA3AF]">
            Collective credentials across IBM, Meta, AWS & Harvard CS50—plus sample testimonial slots ready to swap in verified client quotes.
          </p>
        </div>

        {/* Animated metrics row */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.trustMetrics.map((metric, idx) => (
            <RevealBlock key={metric.label} delay={idx * 0.07} y={18} className="glass-panel rounded-3xl p-6">
              <p className="font-display text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                <AnimatedCounter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </p>
              <p className="mt-2 font-display text-sm font-medium text-[#38BDF8]">
                {metric.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                {metric.detail}
              </p>
            </RevealBlock>
          ))}
        </div>

        {/* 3 Glass testimonial cards (clearly marked placeholder quotes) */}
        <div className="grid gap-5 md:grid-cols-3">
          {SITE_CONFIG.testimonials.map((t, idx) => (
            <RevealBlock key={t.id} delay={idx * 0.08} y={20}>
              <GlassTiltCard maxTilt={3.5} className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Quote className="h-5 w-5 text-[#38BDF8]/80" />
                      {t.isPlaceholder && (
                        <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#9CA3AF]">
                          Sample Quote
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-[#D1D5DB]">
                      “{t.quote}”
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <p className="font-display text-sm font-semibold text-[#F5F5F7]">
                      {t.author}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#9CA3AF]">
                      {t.role} · {t.project}
                    </p>
                  </div>
                </div>
              </GlassTiltCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
