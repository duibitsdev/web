"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

interface SplitTextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  highlightWords?: string[];
  immediate?: boolean;
}

export function SplitTextReveal({
  text,
  className,
  as = "h2",
  delay = 0,
  highlightWords = [],
  immediate = false,
}: SplitTextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();
  const [revealed, setRevealed] = useState(immediate);
  const words = text.split(" ");
  const Tag = as;

  useEffect(() => {
    if (immediate || prefersReduced) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const revealIfReached = () => {
      const rect = node.getBoundingClientRect();
      // Reveal any heading currently in view OR already scrolled past
      if (rect.top < window.innerHeight * 1.15) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (revealIfReached()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px 0px 160px 0px", threshold: 0 }
    );
    observer.observe(node);

    const onScrollOrHash = () => {
      if (revealIfReached()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScrollOrHash);
        window.removeEventListener("hashchange", onScrollOrHash);
      }
    };

    window.addEventListener("scroll", onScrollOrHash, { passive: true });
    window.addEventListener("hashchange", onScrollOrHash);

    // Extra tick for delayed smooth-scroll / hash jumps on mount
    const t1 = window.setTimeout(onScrollOrHash, 180);
    const t2 = window.setTimeout(onScrollOrHash, 650);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrHash);
      window.removeEventListener("hashchange", onScrollOrHash);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [immediate, prefersReduced]);

  const isHighlighted = (word: string) => {
    const clean = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
    return highlightWords.some((hw) => hw.toLowerCase() === clean);
  };

  const show = revealed || prefersReduced;

  return (
    <div ref={ref}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-top pb-[0.08em] -mb-[0.08em]"
          >
            <span
              className={cn(
                "inline-block will-change-transform",
                isHighlighted(word) && "text-[#38BDF8]"
              )}
              style={{
                opacity: show ? 1 : 0,
                transform: show ? "translate3d(0, 0%, 0)" : "translate3d(0, 102%, 0)",
                transitionProperty: prefersReduced ? "none" : "opacity, transform",
                transitionDuration: prefersReduced ? "0ms" : "600ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: prefersReduced ? "0ms" : `${Math.round((delay + idx * 0.036) * 1000)}ms`,
              }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </Tag>
    </div>
  );
}
