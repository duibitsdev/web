"use client";

import { SITE_CONFIG } from "@/data/siteConfig";

function MarqueePill({ label }: { label: string }) {
  return (
    <span className="mx-2 inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 font-mono text-xs tracking-wide text-[#D1D5DB] backdrop-blur-sm transition-colors duration-200 hover:border-[#38BDF8]/45 hover:text-[#F5F5F7]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]/80" />
      {label}
    </span>
  );
}

export function TechMarquee() {
  const rowA = [...SITE_CONFIG.techMarqueeRowA, ...SITE_CONFIG.techMarqueeRowA];
  const rowB = [...SITE_CONFIG.techMarqueeRowB, ...SITE_CONFIG.techMarqueeRowB];

  return (
    <div
      aria-label="Shared team technology stack"
      className="marquee-wrapper relative overflow-hidden py-4"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    >
      <div className="space-y-3">
        <div className="marquee-track-left">
          {rowA.map((item, idx) => (
            <MarqueePill key={`a-${item}-${idx}`} label={item} />
          ))}
        </div>
        <div className="marquee-track-right">
          {rowB.map((item, idx) => (
            <MarqueePill key={`b-${item}-${idx}`} label={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
