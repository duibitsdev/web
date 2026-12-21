"use client";

import { Gauge, Globe, Layers, Orbit } from "lucide-react";
import { GlassTiltCard } from "@/components/ui/GlassTiltCard";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { SITE_CONFIG, ServiceItem } from "@/data/siteConfig";

function ServiceIcon({ name }: { name: ServiceItem["icon"] }) {
  const cls = "h-5 w-5 text-[#38BDF8]";
  switch (name) {
    case "globe":
      return <Globe className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "orbit":
      return <Orbit className={cls} />;
    case "gauge":
      return <Gauge className={cls} />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              01 / What We Build
            </p>
            <SplitTextReveal
              as="h2"
              text="Engineered for Business Outcomes, Not Just Looks."
              className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
            Every service is delivered end-to-end by both co-founders—combining clean architecture, responsive UI/UX, and measurable speed.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {SITE_CONFIG.services.map((service, idx) => (
            <RevealBlock key={service.id} delay={idx * 0.08} y={26}>
              <GlassTiltCard className="h-full p-7 sm:p-8">
                <div className="flex h-full flex-col justify-between gap-8">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/[0.08]">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <span className="font-mono text-xs tracking-[0.18em] text-[#9CA3AF]">
                      {service.number}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[11px] tracking-[0.06em] text-[#D1D5DB]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                    {service.outcome}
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
