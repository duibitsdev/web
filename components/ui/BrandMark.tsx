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
      className={cn(
        "shrink-0 rounded-[22%] shadow-[0_2px_10px_rgba(0,0,0,0.45)] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105",
        className
      )}
    >
      <rect width="64" height="64" rx="14" fill="#F6F5F0" />
      <path
        d="M18 13 H32 V51 H18 A4 4 0 0 1 14 47 V17 A4 4 0 0 1 18 13 Z"
        fill="#0E1C37"
      />
      <path
        d="M32 13 C44.5 13 50 20.5 50 32 C50 43.5 44.5 51 32 51 Z"
        fill="#028B81"
      />
    </svg>
  );
}
