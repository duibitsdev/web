"use client";

import { Check } from "lucide-react";
import { GlassTiltCard } from "@/components/ui/GlassTiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { useRouteTransition } from "@/components/layout/RouteTransitionProvider";
import { SITE_CONFIG } from "@/data/siteConfig";

export function PricingSection() {
  const { navigate } = useRouteTransition();

  const handleSelectTier = (projectTypeValue: string) => {
    window.dispatchEvent(
      new CustomEvent("duibits:select-project-type", { detail: projectTypeValue })
    );
    navigate("/#contact");
  };

  return (
    <section id="pricing" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            04 / Transparent Starting Tiers
          </p>
          <SplitTextReveal
            as="h2"
            text="Straightforward Scope. No Hidden Retainers."
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            Starting estimates to help you plan your budget. Final quotes are tailored directly to your features, timeline, and goals.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {SITE_CONFIG.pricingTiers.map((tier, idx) => (
            <RevealBlock key={tier.id} delay={idx * 0.08} y={24} className="h-full">
              <GlassTiltCard
                featured={tier.featured}
                maxTilt={4.5}
                className="flex h-full flex-col p-7 sm:p-8"
              >
                <div className="flex h-full flex-col justify-between gap-7">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#F5F5F7]">
                        {tier.name}
                      </h3>
                      {tier.featured && (
                        <span className="shrink-0 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-4xl font-semibold tracking-tight text-[#F5F5F7]">
                        {tier.price}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA3AF]">
                        {tier.priceSuffix}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#9CA3AF]">
                      {tier.description}
                    </p>
                  </div>

                  <ul className="space-y-3 border-t border-white/10 pt-6">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#D1D5DB]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <MagneticButton
                    variant={tier.featured ? "primary" : "secondary"}
                    onClick={() => handleSelectTier(tier.projectTypeValue)}
                    className="w-full py-3.5 text-sm"
                  >
                    {tier.ctaLabel}
                  </MagneticButton>
                </div>
              </GlassTiltCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
