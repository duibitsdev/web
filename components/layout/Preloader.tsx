"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "@/components/ui/BrandMark";
import { SITE_CONFIG } from "@/data/siteConfig";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

const WORDMARK_LETTERS = SITE_CONFIG.agencyName.toUpperCase().split("");

export function Preloader() {
  const prefersReduced = useReducedMotionPref();
  const [visible, setVisible] = useState(true);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1250;
    let rafId = 0;
    let exitTimer = 0;
    let hideTimer = 0;

    const tick = (now: number) => {
      const p = Math.max(0, Math.min((now - start) / duration, 1));
      const eased = 1 - Math.pow(1 - p, 2.5);
      setProgress(Math.round(eased * 100));

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setCurtainOpen(true);
          hideTimer = window.setTimeout(() => setVisible(false), 700);
        }, 140);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setCurtainOpen(true);
        hideTimer = window.setTimeout(() => setVisible(false), 420);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    setCurtainOpen(true);
    window.setTimeout(() => setVisible(false), 420);
  };

  return (
    <AnimatePresence>
      {visible && (
        <div
          role="status"
          aria-label="Loading Duibits"
          onClick={handleSkip}
          className="fixed inset-0 z-[120] cursor-pointer overflow-hidden"
        >
          {/* Top split curtain */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: curtainOpen ? "-100%" : "0%" }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#07070A]"
          />

          {/* Bottom split curtain */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: curtainOpen ? "100%" : "0%" }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#07070A]"
          />

          {/* Center seam glow on reveal */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: curtainOpen ? 1 : progress / 100,
              opacity: curtainOpen ? 0 : 0.85,
            }}
            transition={{ duration: curtainOpen ? 0.45 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-center -translate-y-1/2 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_24px_rgba(56,189,248,0.9)]"
          />

          {/* Center logo + kinetic wordmark */}
          <motion.div
            animate={{
              opacity: curtainOpen ? 0 : 1,
              scale: curtainOpen ? 1.08 : 1,
            }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-7"
          >
            {/* Logo with subtle rotating orbital ring */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                }}
                className="absolute inset-0 rounded-full border border-white/10 border-t-[#38BDF8] border-r-[#028B81]/60"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.55, rotate: -14 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <BrandMark size={48} className="shadow-[0_0_40px_rgba(2,139,129,0.35)]" />
              </motion.div>
            </div>

            {/* Letter-by-letter masked wordmark */}
            <div className="flex items-center gap-1.5 overflow-hidden px-4">
              {WORDMARK_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.12 + idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-3xl font-semibold tracking-[0.18em] text-[#F5F5F7] sm:text-4xl"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Slim progress bar + counter */}
            <div className="flex w-52 flex-col items-center gap-2.5">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-[#028B81] to-[#38BDF8] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#9CA3AF]">
                {String(progress).padStart(3, "0")}%
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
