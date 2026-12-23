"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX, Check } from "lucide-react";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";
import { soundEngine } from "@/lib/sound-engine";

export function Preloader() {
  const { setSoundOn } = usePolarity();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [linesDone, setLinesDone] = useState(0);
  const [ready, setReady] = useState(false);
  const readyRef = React.useRef(false);
  readyRef.current = ready;

  const dismiss = useCallback(
    (withSound: boolean) => {
      if (withSound) {
        setSoundOn(true);
        soundEngine.playConfirm();
      } else {
        setSoundOn(false);
      }
      try {
        window.sessionStorage.setItem("duibits-booted", "1");
      } catch {
        // ignore storage errors
      }
      setVisible(false);
    },
    [setSoundOn]
  );

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("duibits-booted") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // ignore storage errors
    }

    const start = performance.now();
    const duration = 1800;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      const count = Math.min(
        AGENCY_CONFIG.preloaderLines.length,
        Math.floor((pct / 100) * AGENCY_CONFIG.preloaderLines.length + 0.35)
      );
      setLinesDone(count);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLinesDone(AGENCY_CONFIG.preloaderLines.length);
        setReady(true);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss(false);
      } else if (e.key === "Enter" && readyRef.current) {
        dismiss(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="System boot sequence"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.92 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#000000] p-6 text-[#F4F2EC] md:p-10"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[#3B442F] pb-4 font-mono text-[11px] uppercase tracking-[0.16em]">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-[#B81D0C]" />
              <span>{AGENCY_CONFIG.name}_OS v3.0</span>
              <span className="hidden text-[#615E42] sm:inline">
                {AGENCY_CONFIG.city}
              </span>
            </div>
            <button
              type="button"
              onClick={() => dismiss(false)}
              className="tactile-btn border border-[#3B442F] px-3 py-1.5 text-[10px] tracking-[0.18em] text-[#F4F2EC] hover:border-[#B81D0C] hover:text-[#B81D0C]"
            >
              SKIP [ESC]
            </button>
          </div>

          {/* Center installer panel */}
          <div className="mx-auto w-full max-w-2xl">
            <div className="mb-8 flex items-center gap-5">
              <svg
                width="54"
                height="54"
                viewBox="0 0 54 54"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <motion.rect
                  x="3"
                  y="3"
                  width="48"
                  height="48"
                  stroke="#B81D0C"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
                <motion.path
                  d="M14 14H28C35.732 14 40 19.2 40 27C40 34.8 35.732 40 28 40H14V14Z"
                  stroke="#F4F2EC"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
                />
                <motion.rect
                  x="22"
                  y="22"
                  width="9"
                  height="10"
                  fill="#B81D0C"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.7 }}
                />
              </svg>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A835B]">
                  BOOT_SEQUENCE · READY_TO_DEPLOY
                </p>
                <h1 className="font-condensed text-5xl uppercase tracking-[0.01em] sm:text-6xl">
                  {AGENCY_CONFIG.displayName}
                </h1>
              </div>
            </div>

            {/* Terminal checklist */}
            <div className="border border-[#3B442F] bg-[#10130D] p-5 font-mono text-xs sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-[#3B442F] pb-3 text-[10px] uppercase tracking-[0.16em] text-[#615E42]">
                <span>installer.log</span>
                <span>PID 0420</span>
              </div>
              <ul className="space-y-2.5">
                {AGENCY_CONFIG.preloaderLines.map((line, i) => {
                  const done = i < linesDone;
                  return (
                    <li
                      key={line}
                      className={`flex items-center gap-3 transition-opacity duration-200 ${
                        done ? "opacity-100" : "opacity-25"
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                          done
                            ? "border-[#B81D0C] bg-[#B81D0C] text-[#F4F2EC]"
                            : "border-[#3B442F]"
                        }`}
                      >
                        {done ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                      </span>
                      <span className={done ? "text-[#F4F2EC]" : "text-[#615E42]"}>
                        {line}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-[#9A835B]">
                    {ready ? "SYSTEM NOMINAL" : "CALIBRATING SHADERS"}
                  </span>
                  <span className="text-[#B81D0C] tabular-nums">{progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#23281A]">
                  <div
                    className="h-full bg-[#B81D0C] transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#615E42]">
                {ready
                  ? "SELECT AUDIO PREFERENCE:"
                  : "AUDIO SYNTH STANDBY (OPT-IN)"}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => dismiss(true)}
                  className="tactile-btn inline-flex items-center gap-2 border border-[#B81D0C] bg-[#B81D0C] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4F2EC] hover:bg-[#741E0F] hover:border-[#741E0F]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  ENTER WITH SOUND
                </button>
                <button
                  type="button"
                  onClick={() => dismiss(false)}
                  className="tactile-btn inline-flex items-center gap-2 border border-[#3B442F] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F2EC] hover:border-[#9A835B] hover:text-[#9A835B]"
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  ENTER MUTED
                </button>
              </div>
            </div>
          </div>

          {/* Bottom telemetry */}
          <div className="flex items-center justify-between border-t border-[#3B442F] pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#615E42]">
            <span>WEBGL DPR CAP: 1.5X</span>
            <span className="hidden sm:inline">NO TEMPLATES DETECTED</span>
            <span className="text-[#9A835B]">{AGENCY_CONFIG.availabilityShort}</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
