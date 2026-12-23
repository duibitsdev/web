"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";
import { ScrambleText } from "@/components/ui/crosshair-card";
import { soundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

export function PositioningSection() {
  const { inverted } = usePolarity();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCap, setActiveCap] = useState(0);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [44, -44]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveCap((i) => (i + 1) % AGENCY_CONFIG.diagnosticCapabilities.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [paused]);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      data-polarity-surface
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-void)] pb-20 pt-32 md:pb-32 md:pt-36"
    >
      <div className="relative mx-auto max-w-[1600px] px-4 md:px-8 lg:pr-24">
        <div className="relative min-h-[540px] md:min-h-[680px]">
          {/* Towering vintage condensed typography wall — fully visible behind transparent PNG */}
          <div className="relative z-0 max-w-full">
            <h2
              className="font-condensed font-bold uppercase leading-[0.88] tracking-[-0.02em]"
              style={{
                fontSize: "clamp(2.65rem, 6.8vw, 7.2rem)",
                color: inverted ? "#D5CFC0" : "#23281A",
              }}
            >
              <span className="block text-[var(--ink)]">DUIBITS</span>
              <span className="block">DIGITAL</span>
              <span className="block">AGENCY</span>
              <span className="block">SPECIALIZING</span>
              <span className="block">IN</span>
            </h2>
          </div>

          {/* Transparent PNG floating cleanly over text — ZERO box, ZERO border, ZERO background */}
          <motion.div
            style={{
              y: imgY,
              rotateX: tilt.rx,
              rotateY: tilt.ry,
              transformPerspective: 1000,
            }}
            transition={{ type: "spring", stiffness: 180, damping: 20 }}
            className="pointer-events-none relative z-10 mx-auto mt-6 w-[280px] bg-transparent sm:w-[370px] md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 lg:w-[490px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/duibits-3d.png"
              alt="DUIBITS cascading 3D isometric wordmark"
              className="h-auto w-full select-none bg-transparent object-contain"
            />
          </motion.div>

          {/* Right-aligned stacked capability list with inverted white-bar scramble flash */}
          <div
            onMouseLeave={() => setPaused(false)}
            className="relative z-20 mt-6 flex flex-col items-start md:mt-16 md:items-end lg:mt-10"
          >
            {AGENCY_CONFIG.diagnosticCapabilities.map((cap, idx) => {
              const active = idx === activeCap;
              return (
                <button
                  key={cap}
                  type="button"
                  onMouseEnter={() => {
                    soundEngine.playTick(1.05 + idx * 0.04);
                    setPaused(true);
                    setActiveCap(idx);
                  }}
                  onClick={() => {
                    soundEngine.playTick(1.1);
                    setPaused(true);
                    setActiveCap(idx);
                  }}
                  className={cn(
                    "mb-1 px-2.5 py-0.5 text-left font-condensed font-bold uppercase leading-[0.88] tracking-[-0.02em] transition-colors duration-100 md:text-right",
                    active
                      ? inverted
                        ? "bg-[#000000] text-[#F4F2EC]"
                        : "bg-[#F4F2EC] text-[#000000]"
                      : inverted
                        ? "text-[#C4BEAF] hover:text-[#000000]"
                        : "text-[#2A2F20] hover:text-[#F4F2EC]"
                  )}
                  style={{ fontSize: "clamp(2.2rem, 4.8vw, 4.8rem)" }}
                >
                  {active ? (
                    <ScrambleText text={cap} trigger={true} speedMs={18} />
                  ) : (
                    cap
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
