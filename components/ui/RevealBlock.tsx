"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({
  children,
  className,
  delay = 0,
  y = 22,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const revealIfReached = () => {
      const rect = node.getBoundingClientRect();
      // Reveal anything currently in view OR already scrolled past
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

    const t1 = window.setTimeout(onScrollOrHash, 180);
    const t2 = window.setTimeout(onScrollOrHash, 650);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrHash);
      window.removeEventListener("hashchange", onScrollOrHash);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [prefersReduced]);

  const show = revealed || prefersReduced;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`,
        transitionProperty: prefersReduced ? "none" : "opacity, transform",
        transitionDuration: prefersReduced ? "0ms" : "580ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: prefersReduced ? "0ms" : `${Math.round(delay * 1000)}ms`,
      }}
    >
      {children}
    </div>
  );
}
