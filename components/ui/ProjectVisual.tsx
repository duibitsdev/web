"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

const VARIANT_CONFIG: Record<
  ProjectItem["accentVariant"],
  {
    bg: string;
    label: string;
    motif: "marketplace" | "blackhole" | "photobooth" | "calculator" | "clubops" | "carnival" | "lifeline" | "pcbuilder" | "footwear";
  }
> = {
  marketplace: {
    bg: "radial-gradient(circle at 24% 25%, rgba(56,189,248,0.28), transparent 55%), radial-gradient(circle at 80% 78%, rgba(255,255,255,0.08), transparent 52%), linear-gradient(135deg, #090C12 0%, #0E1622 100%)",
    label: "MARKETPLACE / EN · BN",
    motif: "marketplace",
  },
  blackhole: {
    bg: "radial-gradient(circle at 50% 50%, rgba(56,189,248,0.34) 0%, rgba(14,22,36,0.5) 28%, #050608 68%)",
    label: "GLSL RAY-BENT SHADER",
    motif: "blackhole",
  },
  photobooth: {
    bg: "radial-gradient(circle at 75% 22%, rgba(56,189,248,0.25), transparent 55%), radial-gradient(circle at 18% 82%, rgba(148,163,184,0.14), transparent 50%), linear-gradient(145deg, #0A0C11 0%, #10151E 100%)",
    label: "WEBRTC · CANVAS STUDIO",
    motif: "photobooth",
  },
  calculator: {
    bg: "radial-gradient(circle at 30% 18%, rgba(56,189,248,0.2), transparent 52%), linear-gradient(160deg, #080A0F 0%, #111824 100%)",
    label: "MATH.JS · KATEX · AI",
    motif: "calculator",
  },
  clubops: {
    bg: "radial-gradient(circle at 82% 24%, rgba(56,189,248,0.26), transparent 50%), radial-gradient(circle at 14% 76%, rgba(56,189,248,0.12), transparent 48%), linear-gradient(140deg, #080A10 0%, #0D131D 100%)",
    label: "OPS · FORM STUDIO · QR",
    motif: "clubops",
  },
  carnival: {
    bg: "radial-gradient(circle at 60% 25%, rgba(56,189,248,0.26), transparent 55%), linear-gradient(145deg, #07090D 0%, #101620 100%)",
    label: "PIXEL-TECH EVENT HUB",
    motif: "carnival",
  },
  lifeline: {
    bg: "radial-gradient(circle at 22% 72%, rgba(56,189,248,0.24), transparent 52%), radial-gradient(circle at 78% 28%, rgba(255,255,255,0.09), transparent 46%), linear-gradient(135deg, #090B10 0%, #0E1621 100%)",
    label: "COMMUNITY DONOR MAP",
    motif: "lifeline",
  },
  pcbuilder: {
    bg: "radial-gradient(circle at 78% 68%, rgba(56,189,248,0.24), transparent 50%), linear-gradient(135deg, #08090D 0%, #121720 100%)",
    label: "HARDWARE · PC BUILDER",
    motif: "pcbuilder",
  },
  footwear: {
    bg: "radial-gradient(circle at 30% 35%, rgba(226,232,240,0.16), transparent 52%), radial-gradient(circle at 82% 75%, rgba(56,189,248,0.18), transparent 48%), linear-gradient(145deg, #09090D 0%, #14171F 100%)",
    label: "MINIMAL RETAIL UI",
    motif: "footwear",
  },
};

function MotifArtwork({ motif }: { motif: ProjectItem["accentVariant"] }) {
  switch (motif) {
    case "blackhole":
      return (
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="absolute h-28 w-56 rotate-[-16deg] rounded-[100%] border border-[#38BDF8]/55 shadow-[0_0_40px_rgba(56,189,248,0.4)] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[-10deg]" />
          <div className="absolute h-36 w-72 rotate-[-16deg] rounded-[100%] border border-white/15 transition-transform duration-700 group-hover:scale-105" />
          <div className="relative h-20 w-20 rounded-full bg-[#030305] ring-2 ring-[#38BDF8]/70 shadow-[0_0_45px_rgba(56,189,248,0.55),inset_0_0_24px_rgba(56,189,248,0.25)]" />
        </div>
      );
    case "marketplace":
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-3 backdrop-blur-sm transition-transform duration-500",
                i === 1
                  ? "h-28 w-28 border-[#38BDF8]/40 bg-[#38BDF8]/[0.08] group-hover:-translate-y-2"
                  : "h-24 w-24 group-hover:translate-y-1"
              )}
            >
              <div className="h-2.5 w-10 rounded-full bg-white/25" />
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-white/15" />
                <div className="h-1.5 w-3/4 rounded-full bg-[#38BDF8]/45" />
              </div>
            </div>
          ))}
        </div>
      );
    case "photobooth":
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-6">
          <div className="flex flex-col gap-1.5 rounded-lg border border-white/20 bg-white/[0.05] p-2 -rotate-6 transition-transform duration-500 group-hover:-rotate-3 group-hover:-translate-y-1">
            {[0, 1, 2].map((s) => (
              <div key={s} className="h-8 w-14 rounded-sm bg-gradient-to-br from-[#38BDF8]/30 to-white/10" />
            ))}
          </div>
          <div className="flex flex-col gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/[0.07] p-2 rotate-6 transition-transform duration-500 group-hover:rotate-3 group-hover:translate-y-1">
            {[0, 1, 2].map((s) => (
              <div key={s} className="h-8 w-14 rounded-sm bg-gradient-to-tr from-white/15 to-[#38BDF8]/35" />
            ))}
          </div>
        </div>
      );
    case "calculator":
      return (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="w-52 rounded-2xl border border-white/14 bg-black/45 p-3.5 shadow-xl transition-transform duration-500 group-hover:scale-105">
            <div className="mb-3 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/[0.08] px-3 py-2 text-right font-mono text-xs text-[#38BDF8]">
              ∫₀^∞ e⁻ˣ² dx = √π/2
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-4 rounded",
                    i === 3 || i === 7 ? "bg-[#38BDF8]/45" : "bg-white/12"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      );
    case "clubops":
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 p-6">
          <div className="grid h-24 w-24 grid-cols-5 gap-1 rounded-xl border border-[#38BDF8]/40 bg-black/40 p-2.5 transition-transform duration-500 group-hover:scale-105">
            {Array.from({ length: 25 }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "rounded-[2px]",
                  [0, 1, 2, 4, 5, 10, 12, 14, 16, 18, 20, 22, 24].includes(i)
                    ? "bg-[#38BDF8]/80"
                    : "bg-white/10"
                )}
              />
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-24 rounded-full bg-white/30" />
            <div className="h-2 w-20 rounded-full bg-[#38BDF8]/55" />
            <div className="h-2 w-16 rounded-full bg-white/15" />
          </div>
        </div>
      );
    case "carnival":
      return (
        <div className="relative flex h-full w-full items-center justify-center p-6">
          <div className="grid grid-cols-7 gap-2 transition-transform duration-500 group-hover:scale-105">
            {Array.from({ length: 28 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-3.5 w-3.5 rounded-[2px]",
                  i % 6 === 0 || i === 10 || i === 17
                    ? "bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                    : i % 3 === 0
                    ? "bg-white/25"
                    : "bg-white/8"
                )}
              />
            ))}
          </div>
        </div>
      );
    case "lifeline":
      return (
        <div className="relative flex h-full w-full items-center justify-center p-6">
          <div className="h-28 w-28 rounded-full border border-white/12 transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute h-16 w-16 rounded-full border border-[#38BDF8]/45" />
          <div className="absolute h-3.5 w-3.5 rounded-full bg-[#38BDF8] shadow-[0_0_24px_rgba(56,189,248,0.9)]" />
          <div className="absolute left-[26%] top-[32%] h-2.5 w-2.5 rounded-full bg-white/70" />
          <div className="absolute right-[28%] bottom-[30%] h-2.5 w-2.5 rounded-full bg-[#38BDF8]/70" />
          <div className="absolute right-[34%] top-[28%] h-2 w-2 rounded-full bg-white/50" />
        </div>
      );
    case "pcbuilder":
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-6">
          <div className="flex h-24 w-36 flex-col justify-between rounded-xl border border-white/15 bg-white/[0.04] p-3 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className="h-2 w-12 rounded-full bg-[#38BDF8]/70" />
              <span className="h-2 w-2 rounded-full bg-white/40" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-8 rounded border border-white/10 bg-white/10" />
              <div className="h-8 rounded border border-[#38BDF8]/35 bg-[#38BDF8]/15" />
              <div className="h-8 rounded border border-white/10 bg-white/10" />
            </div>
          </div>
        </div>
      );
    case "footwear":
      return (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="relative flex items-center gap-4">
            <div className="h-24 w-20 rounded-2xl border border-white/15 bg-white/[0.05] transition-transform duration-500 group-hover:-translate-x-1" />
            <div className="h-28 w-24 rounded-2xl border border-[#38BDF8]/35 bg-gradient-to-b from-white/10 to-transparent transition-transform duration-500 group-hover:scale-105" />
            <div className="h-24 w-20 rounded-2xl border border-white/15 bg-white/[0.05] transition-transform duration-500 group-hover:translate-x-1" />
          </div>
        </div>
      );
  }
}

export function ProjectVisual({ project, className }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image) && !imgFailed;
  const config = VARIANT_CONFIG[project.accentVariant];

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0C12]",
        className
      )}
    >
      {showImage ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          className="relative h-full w-full"
          style={{ backgroundImage: config.bg }}
        >
          <div className="ambient-grid absolute inset-0 opacity-35" />
          <div className="relative z-10 h-full w-full">
            <MotifArtwork motif={config.motif} />
          </div>
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
            <span className="rounded-full border border-white/12 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#D1D5DB] backdrop-blur-md">
              {config.label}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#9CA3AF]">
              {project.year}
            </span>
          </div>
        </div>
      )}

      {/* Subtle scanline sheen sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <div
          className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent"
          style={{ animation: "scanline-sheen 1.6s ease-in-out infinite" }}
        />
      </div>
    </div>
  );
}
