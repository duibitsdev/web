"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "@/components/ui/BrandMark";
import { SITE_CONFIG } from "@/data/siteConfig";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

export function Preloader() {
  const prefersReduced = useReducedMotionPref();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === "undefined") return;

    const alreadyPlayed = window.sessionStorage.getItem("duibits_intro_played");
    if (alreadyPlayed) return;

    setVisible(true);
    window.sessionStorage.setItem("duibits_intro_played", "1");

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 2.4);
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Duibits studio experience"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[120] flex cursor-pointer flex-col items-center justify-center bg-[#07070A]"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <BrandMark size={38} />
              <span className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                {SITE_CONFIG.agencyName}
              </span>
            </motion.div>

            <div className="flex w-52 flex-col items-center gap-2">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-[#38BDF8] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#9CA3AF]">
                <span>2-DEV STUDIO</span>
                <span>{String(progress).padStart(3, "0")}%</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 font-mono text-[11px] tracking-[0.16em] text-[#9CA3AF]/70 transition-colors hover:text-[#F5F5F7]"
          >
            CLICK TO SKIP
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
