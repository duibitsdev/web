"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { AGENCY_CONFIG, type ProjectItem } from "@/data/agency-config";
import { soundEngine } from "@/lib/sound-engine";

export function RawProjectVisual({ project }: { project: ProjectItem }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#000000]">
      <div className="bg-grid-crimson absolute inset-0 opacity-40" />
      <div className="scanline-overlay absolute inset-0 opacity-40" />

      {project.visualType === "telemetry" ? (
        <div className="relative flex h-full items-end gap-2 p-6">
          {[36, 62, 48, 84, 70, 96, 54, 78, 92, 66, 88, 100].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-[#B81D0C]/80 transition-colors duration-300 group-hover:bg-[#9A835B]"
              style={{ height: `${h}%`, maxHeight: "140px", minHeight: "18px" }}
            />
          ))}
        </div>
      ) : project.visualType === "commerce" ? (
        <div className="relative flex h-full flex-col items-center justify-center p-6 font-mono text-xs">
          <p className="text-[#B81D0C]">
            {project.category} · {project.status}
          </p>
          <p className="mt-2 font-condensed font-bold text-6xl text-[#F4F2EC]">
            {project.metrics[0]?.value ?? "DEMO"}
          </p>
          <p className="mt-2 text-[#9A835B]">{project.metrics[1]?.value ?? project.year}</p>
        </div>
      ) : project.visualType === "spatial" ? (
        <div className="relative flex h-full items-center justify-center">
          <div className="relative flex h-32 w-32 items-center justify-center">
            <div className="absolute inset-0 rotate-12 border border-[#9A835B]/70" />
            <div className="absolute inset-4 -rotate-12 border border-[#B81D0C]" />
            <div className="h-8 w-8 bg-[#B81D0C]" />
          </div>
        </div>
      ) : (
        /* WebRTC photo-strip booth preview for Snap Studio */
        <div className="relative flex h-full items-center justify-center gap-3 p-6">
          <div className="flex h-32 w-24 flex-col justify-between border border-[#9A835B]/60 bg-[#10130D] p-1.5">
            <div className="h-[28%] w-full bg-[#B81D0C]/75" />
            <div className="h-[28%] w-full bg-[#741E0F]/85" />
            <div className="h-[28%] w-full bg-[#9A835B]/55" />
          </div>
          <div className="flex flex-col font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-[#B81D0C]">WEBRTC</span>
            <span className="mt-1 text-[#F4F2EC]">CANVAS BOOTH</span>
            <span className="mt-1 text-[#9A835B]">100% LOCAL</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function WorkSection() {
  const router = useRouter();
  const featured = AGENCY_CONFIG.projects.slice(0, 4);
  const totalCount = AGENCY_CONFIG.projects.length;

  // Restore exact scroll position when returning from /works (resizes Lenis & retries while layout settles)
  useEffect(() => {
    try {
      const fromWorks = window.sessionStorage.getItem("duibits_return_from_works");
      const rawY = window.sessionStorage.getItem("duibits_return_y");
      const savedY = rawY ? Number(rawY) : 0;
      if (fromWorks !== "1" || Number.isNaN(savedY) || savedY <= 0) return;

      const applyScroll = () => {
        const lenis = (
          window as unknown as {
            __lenis?: {
              resize?: () => void;
              scrollTo: (y: number, o?: { immediate?: boolean; force?: boolean }) => void;
            };
          }
        ).__lenis;
        window.scrollTo({ top: savedY, behavior: "auto" });
        if (lenis) {
          lenis.resize?.();
          lenis.scrollTo(savedY, { immediate: true, force: true });
        }
      };

      const raf = requestAnimationFrame(applyScroll);
      const t1 = window.setTimeout(applyScroll, 120);
      const t2 = window.setTimeout(() => {
        applyScroll();
        try {
          window.sessionStorage.removeItem("duibits_return_from_works");
        } catch {
          // ignore
        }
      }, 360);

      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleOpenArchive = () => {
    soundEngine.playTick(1.1);
    try {
      window.sessionStorage.setItem("duibits_return_y", String(window.scrollY));
      window.sessionStorage.setItem("duibits_return_from_works", "1");
    } catch {
      // ignore
    }
    router.push("/works");
  };

  return (
    <section
      id="work"
      data-polarity-surface
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-void)] py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-[1600px] px-4 md:px-8 lg:pr-24">
        <span
          aria-hidden="true"
          className="section-watermark pointer-events-none absolute -top-6 right-4 text-[clamp(4.5rem,14vw,12rem)] lg:right-20"
        >
          LATEST DONE
        </span>

        {/* Featured 4 projects in raw 2-column hairline split */}
        <div className="relative z-10 grid grid-cols-1 border-t border-[var(--border)] md:mt-20 md:grid-cols-2">
          {featured.map((project, idx) => (
            <article
              key={project.id}
              className={`group flex flex-col border-b border-[var(--border)] py-10 ${
                idx % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"
              }`}
            >
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#B81D0C]">
                  {project.code} — {project.status}
                </span>
                <span className="text-[var(--muted-olive)]">{project.year}</span>
              </div>

              <RawProjectVisual project={project} />

              <h3 className="mt-5 font-condensed font-bold text-3xl uppercase tracking-[-0.01em] text-[var(--ink)] md:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 font-vintage text-xs leading-relaxed text-[var(--muted)]">
                {project.summary}
              </p>

              <div className="mt-5 border-t border-[var(--border)] pt-4 font-mono text-[10px]">
                <span className="mb-2 block uppercase tracking-[0.18em] text-[#9A835B]">
                  DONE:
                </span>
                <ul className="space-y-1 text-[var(--muted)]">
                  {project.done.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-olive)]">
                {project.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>

              {project.liveUrl ? (
                <div className="mt-auto pt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playTick(1.1)}
                    className="inline-flex items-center gap-1.5 border-b border-[#B81D0C] pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink)] transition-colors hover:text-[#B81D0C]"
                  >
                    {project.liveLabel ?? "LIVE VISIT"}
                    <ArrowUpRight className="h-3 w-3 text-[#B81D0C]" />
                  </a>
                </div>
              ) : null}
            </article>
          ))}
        </div>

        {/* Clean hairline SEE MORE WORK button to hidden /works archive */}
        <div className="relative z-10 mt-12 flex justify-center md:justify-end">
          <button
            type="button"
            onClick={handleOpenArchive}
            className="tactile-btn border border-[var(--border)] px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink)] hover:border-[#B81D0C] hover:text-[#B81D0C]"
          >
            SEE MORE WORK ({totalCount}) →
          </button>
        </div>
      </div>
    </section>
  );
}
