"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AGENCY_CONFIG, type ProjectCategory } from "@/data/agency-config";
import { RawProjectVisual } from "@/components/work-section";
import { soundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = ["ALL", "WEB", "3D", "AI", "BRAND"];

export default function WorksArchivePage() {
  const router = useRouter();
  const [filter, setFilter] = useState<ProjectCategory>("ALL");

  const filtered =
    filter === "ALL"
      ? AGENCY_CONFIG.projects
      : AGENCY_CONFIG.projects.filter((p) => p.category === filter);

  const handleBack = () => {
    soundEngine.playTick(1.0);
    router.push("/", { scroll: false });
  };

  return (
    <main className="relative min-h-screen bg-[var(--bg-void)] text-[var(--ink)]">
      {/* Sticky minimal ← BACK bar */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-[var(--border)] bg-[var(--glass)] px-4 py-4 backdrop-blur-md md:px-8">
        <button
          type="button"
          onClick={handleBack}
          className="tactile-btn inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink)] hover:text-[#B81D0C]"
        >
          <ArrowLeft className="h-4 w-4 text-[#B81D0C]" />
          <span>BACK</span>
        </button>

        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A835B]">
          ARCHIVE · {filtered.length} / {AGENCY_CONFIG.projects.length}
        </span>
      </div>

      <div className="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end">
          <h1 className="font-condensed font-bold text-5xl uppercase tracking-[-0.02em] md:text-7xl">
            ALL WORKS
          </h1>

          {/* Category filter */}
          <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-[0.16em]">
            {CATEGORIES.map((cat) => {
              const active = cat === filter;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(1.06);
                    setFilter(cat);
                  }}
                  className={cn(
                    "pb-1 transition-colors",
                    active
                      ? "border-b border-[#B81D0C] text-[#B81D0C]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Raw 2-column hairline split */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className={`group flex flex-col border-b border-[var(--border)] py-10 ${
                idx % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"
              }`}
            >
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#B81D0C]">
                  {project.code} — {project.category} · {project.status}
                </span>
                <span className="text-[var(--muted-olive)]">{project.year}</span>
              </div>

              <RawProjectVisual project={project} />

              <h2 className="mt-5 font-condensed font-bold text-3xl uppercase tracking-[-0.01em] md:text-4xl">
                {project.title}
              </h2>
              <p className="mt-2 font-vintage text-xs leading-relaxed text-[var(--muted)]">
                {project.summary}
              </p>

              {/* Full Case Study breakdown (e.g. Snap Studio: 01 / Problem, 02 / Solution, 03 / Result) */}
              {project.caseStudy && project.caseStudy.length > 0 ? (
                <div className="mt-5 space-y-3 border-t border-[var(--border)] pt-4">
                  {project.caseStudy.map((item) => (
                    <div key={item.label}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B81D0C]">
                        {item.label}
                      </p>
                      <p className="mt-1 font-vintage text-xs leading-relaxed text-[var(--muted)]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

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

              {/* Render Visit/Demo link ONLY when liveUrl is provided */}
              {project.liveUrl ? (
                <div className="mt-auto pt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-[#B81D0C] pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink)] hover:text-[#B81D0C]"
                  >
                    {project.liveLabel ?? "LIVE VISIT"}
                    <ArrowUpRight className="h-3 w-3 text-[#B81D0C]" />
                  </a>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      {/* Subtle global CRT overlay */}
      <div
        aria-hidden="true"
        className="crt-global-overlay pointer-events-none fixed inset-0 z-[180]"
      />
      <div
        aria-hidden="true"
        className="crt-grain pointer-events-none fixed inset-0 z-[181]"
      />
    </main>
  );
}
