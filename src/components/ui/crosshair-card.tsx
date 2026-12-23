"use client";

import React, { useEffect, useState } from "react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+";

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: boolean;
  speedMs?: number;
}

export function ScrambleText({
  text,
  className,
  trigger = true,
  speedMs = 24,
}: ScrambleTextProps) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!trigger) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setOutput(text);
      return;
    }

    let frame = 0;
    const totalFrames = text.length + 14;
    const interval = window.setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor((frame / totalFrames) * text.length * 1.15);
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "\n" || char === "—" || char === "," || char === ".") {
            return char;
          }
          if (idx < resolvedCount) return char;
          return SCRAMBLE_CHARS[(idx * 7 + frame * 3) % SCRAMBLE_CHARS.length];
        })
        .join("");

      setOutput(next);
      if (frame >= totalFrames) {
        setOutput(text);
        window.clearInterval(interval);
      }
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [text, trigger, speedMs]);

  return <span className={className}>{output}</span>;
}
