"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { soundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

export function TestimonialsFaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const total = AGENCY_CONFIG.faqs.length;
  const activeNumber = String(openIdx + 1).padStart(2, "0");
  const totalNumber = String(total).padStart(2, "0");
  const progressPct = ((openIdx + 1) / total) * 100;

  return (
    <section
      id="faq"
      data-polarity-surface
      className="relative overflow-x-clip border-b border-[var(--border)] bg-[var(--bg-void)] py-20 md:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-4 md:px-8 lg:pr-24">
        {/* Asymmetric 2-Column Editorial Dossier Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Column: Oversized Oswald Index + Vertical Hairline Progress */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A835B]">
                QUESTIONS
              </p>
              <div className="mt-2 flex items-baseline gap-3 font-condensed font-bold leading-none">
                <span className="text-7xl text-[var(--ink)] md:text-8xl tabular-nums">
                  {activeNumber}
                </span>
                <span className="text-2xl text-[var(--muted-olive)] tabular-nums">
                  / {totalNumber}
                </span>
              </div>

              {/* Minimal vertical hairline progress bar */}
              <div className="mt-8 flex items-start gap-4">
                <div className="relative h-40 w-[2px] bg-[var(--border)]">
                  <div
                    className="absolute inset-x-0 top-0 bg-[#B81D0C] transition-all duration-300"
                    style={{ height: `${progressPct}%` }}
                  />
                </div>
                <p className="max-w-[200px] font-vintage text-xs leading-relaxed text-[var(--muted)]">
                  Direct answers on scope, speed, pricing, and full code ownership. Zero sales fluff.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Left-aligned numbered hairline rows */}
          <div className="border-t border-[var(--border)] lg:col-span-8">
            {AGENCY_CONFIG.faqs.map((faq, idx) => {
              const isOpen = idx === openIdx;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={faq.id}
                  className={cn(
                    "relative border-b border-[var(--border)] transition-colors",
                    isOpen ? "bg-[var(--surface)]/40" : ""
                  )}
                >
                  {/* Sliding 2px #B81D0C vertical active bar on left */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-0 left-0 top-0 w-[2px] bg-[#B81D0C] transition-opacity duration-200",
                      isOpen ? "opacity-100" : "opacity-0"
                    )}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      soundEngine.playTick(isOpen ? 0.92 : 1.08);
                      setOpenIdx(idx);
                    }}
                    className="flex w-full items-center justify-between gap-4 py-6 pl-5 pr-2 text-left sm:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums",
                          isOpen ? "text-[#B81D0C]" : "text-[var(--muted-olive)]"
                        )}
                      >
                        {num}
                      </span>
                      <span
                        className={cn(
                          "font-condensed text-xl font-semibold uppercase tracking-[-0.01em] transition-colors sm:text-2xl",
                          isOpen
                            ? "text-[#B81D0C]"
                            : "text-[var(--ink)] hover:text-[#B81D0C]"
                        )}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 font-mono text-lg text-[#B81D0C] transition-transform duration-200",
                        isOpen ? "rotate-45" : "rotate-0"
                      )}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pl-12 pr-6 font-vintage text-sm leading-relaxed text-[#9A835B] sm:pl-16">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
