"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { soundEngine } from "@/lib/sound-engine";

interface PolarityContextValue {
  inverted: boolean;
  togglePolarity: () => void;
  soundOn: boolean;
  setSoundOn: (enabled: boolean) => void;
  toggleSound: () => void;
  briefOpen: boolean;
  briefPreselected: string[];
  openBrief: (preselected?: string[]) => void;
  closeBrief: () => void;
  aiOpen: boolean;
  setAiOpen: (open: boolean) => void;
  showToast: (message: string) => void;
}

const PolarityContext = createContext<PolarityContextValue | null>(null);

export function ThemePolarityProvider({ children }: { children: React.ReactNode }) {
  const [inverted, setInverted] = useState(false);
  const [soundOn, setSoundOnState] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefPreselected, setBriefPreselected] = useState<string[]>([]);
  const [aiOpen, setAiOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("duibits-polarity");
    if (saved === "inverted") {
      setInverted(true);
      document.documentElement.setAttribute("data-polarity", "inverted");
    }
  }, []);

  useEffect(() => {
    if (inverted) {
      document.documentElement.setAttribute("data-polarity", "inverted");
      window.localStorage.setItem("duibits-polarity", "inverted");
    } else {
      document.documentElement.removeAttribute("data-polarity");
      window.localStorage.setItem("duibits-polarity", "obsidian");
    }
  }, [inverted]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  const togglePolarity = useCallback(() => {
    soundEngine.playInvert();
    setInverted((prev) => !prev);
  }, []);

  const setSoundOn = useCallback((enabled: boolean) => {
    const next = soundEngine.setEnabled(enabled);
    setSoundOnState(next);
  }, []);

  const toggleSound = useCallback(() => {
    const next = soundEngine.toggleAmbient();
    setSoundOnState(next);
  }, []);

  const openBrief = useCallback((preselected?: string[]) => {
    soundEngine.playTick(1.1);
    setBriefPreselected(preselected ?? []);
    setBriefOpen(true);
  }, []);

  const closeBrief = useCallback(() => {
    soundEngine.playTick(0.85);
    setBriefOpen(false);
  }, []);

  return (
    <PolarityContext.Provider
      value={{
        inverted,
        togglePolarity,
        soundOn,
        setSoundOn,
        toggleSound,
        briefOpen,
        briefPreselected,
        openBrief,
        closeBrief,
        aiOpen,
        setAiOpen,
        showToast,
      }}
    >
      {children}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[120] border border-[var(--border-strong)] bg-[var(--ink)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bg)]"
        >
          <span className="mr-2 inline-block h-1.5 w-1.5 bg-[#B81D0C]" />
          {toast}
        </div>
      ) : null}
    </PolarityContext.Provider>
  );
}

export function usePolarity(): PolarityContextValue {
  const ctx = useContext(PolarityContext);
  if (!ctx) {
    throw new Error("usePolarity must be used within ThemePolarityProvider");
  }
  return ctx;
}
