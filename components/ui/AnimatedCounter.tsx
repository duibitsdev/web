"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  durationMs = 1000,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotionPref();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    let rafId = 0;
    const startCount = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(value * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const check = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        startCount();
        return true;
      }
      return false;
    };

    if (check()) {
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < window.innerHeight)) {
          startCount();
          observer.disconnect();
        }
      },
      { rootMargin: "160px 0px 160px 0px", threshold: 0 }
    );
    observer.observe(node);

    const onScrollOrHash = () => {
      if (check()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScrollOrHash);
        window.removeEventListener("hashchange", onScrollOrHash);
      }
    };

    window.addEventListener("scroll", onScrollOrHash, { passive: true });
    window.addEventListener("hashchange", onScrollOrHash);
    const t1 = window.setTimeout(onScrollOrHash, 220);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrHash);
      window.removeEventListener("hashchange", onScrollOrHash);
      window.clearTimeout(t1);
    };
  }, [value, durationMs, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
