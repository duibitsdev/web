"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

interface GlassTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  featured?: boolean;
  onClick?: () => void;
}

export function GlassTiltCard({
  children,
  className,
  maxTilt = 6,
  featured = false,
  onClick,
}: GlassTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glowX: 50, glowY: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      glowX: px * 100,
      glowY: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 22,
        mass: 0.6,
      }}
      style={{
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl transition-colors duration-300",
        featured
          ? "border border-[#38BDF8]/35 bg-[#38BDF8]/[0.055] backdrop-blur-xl shadow-[0_24px_70px_-24px_rgba(56,189,248,0.28)]"
          : "glass-panel hover:border-white/20",
        className
      )}
    >
      {/* Dynamic radial specular cursor highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(56, 189, 248, 0.14), rgba(255, 255, 255, 0.05) 40%, transparent 72%)`,
        }}
      />
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
