"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  variant?: "primary" | "secondary" | "ghost";
  dataCursor?: string;
}

export function MagneticButton({
  children,
  className,
  strength = 0.24,
  onClick,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  ariaLabel,
  variant = "primary",
  dataCursor = "pointer",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotionPref();

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || disabled || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  const handleLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      "bg-[#F5F5F7] text-[#07070A] hover:bg-white border border-white/80 shadow-[0_10px_34px_-12px_rgba(56,189,248,0.5)]",
    secondary:
      "bg-white/[0.05] text-[#F5F5F7] border border-white/15 hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/10 backdrop-blur-md",
    ghost:
      "bg-transparent text-[#F5F5F7] border border-white/10 hover:border-white/25 hover:bg-white/[0.05]",
  }[variant];

  const baseClasses = cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 select-none disabled:opacity-60 disabled:cursor-not-allowed",
    variantClasses,
    className
  );

  const innerContent = (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 280, damping: 20, mass: 0.4 }}
      className="inline-flex"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor={dataCursor}
          onClick={onClick}
          className={baseClasses}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          data-cursor={dataCursor}
          onClick={onClick}
          className={baseClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return innerContent;
}
