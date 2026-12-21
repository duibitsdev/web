"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

export function CustomCursor() {
  const prefersReduced = useReducedMotionPref();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const rawX = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.35 });
  const rawY = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!finePointer.matches) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, select, textarea, [data-cursor]")
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReduced, rawX, rawY]);

  if (!enabled || prefersReduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] hidden md:block">
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.75 : 1,
          borderColor: hovering ? "rgba(56, 189, 248, 0.78)" : "rgba(255, 255, 255, 0.28)",
          backgroundColor: hovering ? "rgba(56, 189, 248, 0.08)" : "rgba(255, 255, 255, 0)",
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border"
      />
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 0.5 : 1,
        }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
      />
    </div>
  );
}
