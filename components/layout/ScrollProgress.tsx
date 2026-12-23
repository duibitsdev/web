"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotionPref();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-white/[0.05]"
      >
        <motion.div
          className="h-full origin-left bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.8)]"
          style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
        />
      </div>

      {/* Subtle right-edge chapter readout on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-1/2 z-[40] hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex"
      >
        <div className="relative h-24 w-[1.5px] overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="absolute inset-x-0 top-0 h-full origin-top bg-[#38BDF8]"
            style={{ scaleY: prefersReduced ? scrollYProgress : scaleX }}
          />
        </div>
        <span className="font-mono text-[9px] tracking-[0.18em] text-[#9CA3AF]">
          {String(percent).padStart(2, "0")}
        </span>
      </div>
    </>
  );
}
