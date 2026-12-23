"use client";

import React, { useEffect, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { soundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

export function ProcessSection() {
  const [tab, setTab] = useState(AGENCY_CONFIG.processSteps[0].id);
  const [visibleLines, setVisibleLines] = useState(7);
  const activeStep =
    AGENCY_CONFIG.processSteps.find((s) => s.id === tab) ??
    AGENCY_CONFIG.processSteps[0];

  useEffect(() => {
    setVisibleLines(1);
    let c = 1;
    const id = window.setInterval(() => {
      c += 1;
      setVisibleLines(c);
      if (c >= activeStep.lines.length) window.clearInterval(id);
    }, 85);
    return () => window.clearInterval(id);
  }, [activeStep]);

  return (
    <section
      id="process"
      data-polarity-surface
      className="relative border-b border-[var(--border)] bg-[#000000] py-20 text-[#F4F2EC] md:py-28"
    >
      <div className="mx-auto max-w-[1600px] px-4 md:px-8 lg:pr-24">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-[#3B442F] pb-5">
          <h2 className="font-condensed text-4xl uppercase tracking-[0.02em] md:text-5xl">
            PROCESS
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A835B]">
            duibits@ops:~/ship-protocol — zsh
          </span>
        </div>

        {/* Minimal single-hairline vintage CLI split */}
        <Tabs.Root
          value={tab}
          onValueChange={(val) => {
            soundEngine.playTick(1.1);
            setTab(val);
          }}
          className="grid grid-cols-1 border-b border-[#3B442F] lg:grid-cols-12"
        >
          <Tabs.List
            aria-label="Process files"
            className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#3B442F] py-4 lg:col-span-3 lg:flex-col lg:gap-3 lg:border-b-0 lg:border-r lg:pr-6"
          >
            {AGENCY_CONFIG.processSteps.map((step) => {
              const active = step.id === tab;
              return (
                <Tabs.Trigger
                  key={step.id}
                  value={step.id}
                  className={cn(
                    "text-left font-mono text-xs transition-colors",
                    active ? "text-[#F4F2EC]" : "text-[#615E42] hover:text-[#9A835B]"
                  )}
                >
                  <span className={active ? "mr-2 text-[#B81D0C]" : "mr-2 opacity-0"}>
                    &gt;
                  </span>
                  <span className="mr-2 text-[#615E42]">{step.number}</span>
                  <span>{step.filename}</span>
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>

          <div className="bg-[#10130D]/55 p-5 sm:p-8 lg:col-span-9">
            {AGENCY_CONFIG.processSteps.map((step) => (
              <Tabs.Content key={step.id} value={step.id} className="outline-none">
                <div className="space-y-1 font-mono text-xs leading-7 sm:text-[13px]">
                  {step.lines.slice(0, visibleLines).map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap break-words">
                      {line.kind === "prompt" ? (
                        <>
                          <span className="mr-2 text-[#B81D0C]">$</span>
                          <span className="text-[#F4F2EC]">{line.text}</span>
                        </>
                      ) : line.kind === "comment" ? (
                        <span className="text-[#615E42]">{line.text}</span>
                      ) : line.kind === "ok" ? (
                        <span className="text-[#B81D0C]">{line.text}</span>
                      ) : (
                        <span className="text-[#9A835B]">{line.text}</span>
                      )}
                    </div>
                  ))}
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-[#B81D0C]">$</span>
                    <span
                      aria-hidden="true"
                      className="animate-cursor-blink inline-block h-3.5 w-2 bg-[#B81D0C]"
                    />
                  </div>
                </div>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
