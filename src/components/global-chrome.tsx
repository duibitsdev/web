"use client";

import React, { useEffect, useState } from "react";
import { Code2, Mail, Globe } from "lucide-react";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";
import { scrollToSection } from "@/components/smooth-scroll";
import { soundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

const RAIL_LINKS = [
  { id: "main", label: "MAIN" },
  { id: "about", label: "ABOUT" },
  { id: "team", label: "TEAM" },
  { id: "faq", label: "FAQ" },
  { id: "services", label: "SERVICES" },
  { id: "contact", label: "CONTACT" },
];

const WORDMARK_DEFAULT = "#5A5A5E";
const WORDMARK_PALETTE = [
  "#B81D0C",
  "#9A835B",
  "#741E0F",
  "#615E42",
  "#3B442F",
];

export function GlobalChrome() {
  const { soundOn, toggleSound, showToast } = usePolarity();
  const [activeChapter, setActiveChapter] = useState("main");
  const [wordmarkColor, setWordmarkColor] = useState(WORDMARK_DEFAULT);
  const lastHoverColorRef = React.useRef<string>("");

  const handleWordmarkEnter = () => {
    const candidates = WORDMARK_PALETTE.filter(
      (c) => c !== lastHoverColorRef.current
    );
    const next =
      candidates[Math.floor(Math.random() * candidates.length)] ??
      WORDMARK_PALETTE[0];
    lastHoverColorRef.current = next;
    setWordmarkColor(next);
  };

  const handleWordmarkLeave = () => {
    setWordmarkColor(WORDMARK_DEFAULT);
  };

  useEffect(() => {
    const ids = RAIL_LINKS.map((c) => c.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    soundEngine.playTick(1.1);
    try {
      await navigator.clipboard.writeText(AGENCY_CONFIG.email);
      showToast(`COPIED ${AGENCY_CONFIG.email.toUpperCase()}`);
    } catch {
      showToast(AGENCY_CONFIG.email.toUpperCase());
    }
  };

  return (
    <>
      {/* TOP-LEFT FLOATING CORNER CHROME (Zero bar, zero border-bottom) */}
      <div className="pointer-events-auto fixed left-4 top-4 z-[95] flex flex-col items-start gap-2 sm:left-6 sm:top-5">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTick();
            scrollToSection("#main");
          }}
          onMouseEnter={handleWordmarkEnter}
          onMouseLeave={handleWordmarkLeave}
          className="text-left"
          aria-label="DUIBITS home"
        >
          <span
            className="inline-block origin-left font-condensed font-bold text-3xl uppercase leading-[0.86] tracking-[-0.02em] transition-colors duration-200 sm:text-4xl"
            style={{
              color: wordmarkColor,
              transform: "scaleY(1.18)",
            }}
          >
            {AGENCY_CONFIG.name}
            <sup className="ml-0.5 align-super font-mono text-[9px] font-normal">™</sup>
          </span>
        </button>

        {/* 3 tiny circular monochrome icon stamps */}
        <div className="flex items-center gap-1.5 pt-1">
          <a
            href={AGENCY_CONFIG.socials[0]?.href ?? "https://x.com"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X / Twitter"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[#B81D0C] hover:text-[var(--ink)]"
          >
            <Globe className="h-2.5 w-2.5" />
          </a>
          <a
            href={AGENCY_CONFIG.socials[1]?.href ?? "https://github.com/duibitsdev"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[#B81D0C] hover:text-[var(--ink)]"
          >
            <Code2 className="h-2.5 w-2.5" />
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[#B81D0C] hover:text-[#B81D0C]"
          >
            <Mail className="h-2.5 w-2.5" />
          </button>
        </div>
      </div>

      {/* TOP-RIGHT FLOATING CORNER CHROME (Zero bar, zero border-bottom) */}
      <div className="pointer-events-auto fixed right-4 top-4 z-[95] flex flex-col items-end gap-1.5 sm:right-6 sm:top-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className={cn(
              "tactile-btn font-mono text-[9px] uppercase tracking-[0.16em] transition-colors sm:text-[10px]",
              soundOn
                ? "text-[#B81D0C]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            )}
          >
            [{soundOn ? "MUSIC ON" : "MUSIC OFF"}]
          </button>
        </div>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#B81D0C] transition-colors hover:text-[var(--highlight)] sm:text-[10px]"
        >
          {AGENCY_CONFIG.email.toUpperCase()}
        </button>
      </div>

      {/* RIGHT-EDGE FLOATING VERTICAL RAIL (Desktop) */}
      <aside
        aria-label="Chapter rail"
        className="fixed right-5 top-1/2 z-[80] hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
      >
        {RAIL_LINKS.map((item) => {
          const active = activeChapter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playTick(1.05);
                scrollToSection(`#${item.id}`);
              }}
              className="group flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em]"
            >
              <span
                className={cn(
                  "transition-colors",
                  active
                    ? "text-[var(--ink)]"
                    : "text-[var(--muted-olive)] group-hover:text-[var(--ink)]"
                )}
              >
                {item.label}
              </span>
              <span
                className={cn(
                  "block h-[1px] transition-all",
                  active
                    ? "w-5 bg-[#B81D0C]"
                    : "w-2 bg-[var(--border)] group-hover:w-4 group-hover:bg-[#9A835B]"
                )}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
