"use client";

import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
  size?: number;
}

export function BrandMark({ className, size = 28 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0 transition-transform duration-500 group-hover:rotate-12", className)}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="rgba(255,255,255,0.04)"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="2"
      />
      <circle cx="24" cy="32" r="10.5" stroke="#F5F5F7" strokeWidth="3.2" />
      <circle cx="40" cy="32" r="10.5" stroke="#38BDF8" strokeWidth="3.2" />
      <circle cx="32" cy="32" r="2.7" fill="#38BDF8" />
    </svg>
  );
}
