"use client";

import React, { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Mail,
  X,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";
import { soundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

export function BriefModal() {
  const { briefOpen, briefPreselected, closeBrief, showToast } = usePolarity();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selected, setSelected] = useState<string[]>(["FULL WEBSITE"]);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [receiptId, setReceiptId] = useState("DB-2026-041");

  // Hold-to-confirm state
  const [holdPct, setHoldPct] = useState(0);
  const holdTimerRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);

  useEffect(() => {
    if (briefOpen) {
      setStep(1);
      setError(null);
      setHoldPct(0);
      if (briefPreselected.length > 0) {
        setSelected(briefPreselected);
      }
      setReceiptId(`DB-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`);
    }
  }, [briefOpen, briefPreselected]);

  const toggleScope = (scope: string) => {
    soundEngine.playTick(1.06);
    setSelected((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const finalizeReceipt = () => {
    soundEngine.playConfirm();
    setHoldPct(100);
    setStep(3);
  };

  const startHold = () => {
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address before locking in.");
      soundEngine.playGameSfx("gameover");
      return;
    }
    setError(null);
    holdStartRef.current = performance.now();
    const tick = (now: number) => {
      const pct = Math.min(100, ((now - holdStartRef.current) / 850) * 100);
      setHoldPct(pct);
      if (pct >= 100) {
        holdTimerRef.current = null;
        finalizeReceipt();
      } else {
        holdTimerRef.current = requestAnimationFrame(tick);
      }
    };
    holdTimerRef.current = requestAnimationFrame(tick);
  };

  const cancelHold = () => {
    if (holdTimerRef.current !== null) {
      cancelAnimationFrame(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (step !== 3) setHoldPct(0);
  };

  const summaryText = [
    `${AGENCY_CONFIG.name} · PROJECT BRIEF RECEIPT`,
    `REF: ${receiptId}`,
    `FROM: ${email.trim() || "—"}`,
    `SCOPE: ${selected.join(", ")}`,
    `NOTE: ${note.trim() || "Requesting free 30-min audit & timeline."}`,
    `STATUS: QUEUED (${AGENCY_CONFIG.availabilityShort})`,
  ].join("\n");

  const mailtoUrl = `mailto:${AGENCY_CONFIG.email}?subject=${encodeURIComponent(
    `[${receiptId}] New Project Brief — ${selected.slice(0, 2).join(" + ")}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const copySummary = async () => {
    soundEngine.playTick();
    try {
      await navigator.clipboard.writeText(summaryText);
      showToast("BRIEF RECEIPT COPIED");
    } catch {
      showToast("COPY UNAVAILABLE");
    }
  };

  const downloadReceipt = () => {
    soundEngine.playTick();
    const blob = new Blob([summaryText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${receiptId.toLowerCase()}-brief.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog.Root
      open={briefOpen}
      onOpenChange={(open) => {
        if (!open) {
          cancelHold();
          closeBrief();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[160] bg-black/78 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[170] max-h-[92svh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink)] outline-none"
        >
          {/* Modal header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-2)] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.18em]">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-[var(--accent)]" />
              <span>
                {step === 1
                  ? "1/2 CHOOSE THE BUILD"
                  : step === 2
                    ? "2/2 LOCK IT IN"
                    : "RECEIPT PRINTED · CONFIRMED"}
              </span>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close brief builder"
                className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </Dialog.Close>
          </div>

          <div className="p-5 sm:p-7">
            {step === 1 ? (
              <>
                <div className="mb-4 inline-flex items-center gap-2 border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                  {AGENCY_CONFIG.availability}
                </div>
                <Dialog.Title className="font-condensed text-4xl uppercase tracking-[0.01em]">
                  GO LIVE.
                </Dialog.Title>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Pick every piece you need. Takes under 60 seconds—no bloated RFP form.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {AGENCY_CONFIG.briefScopes.map((scope) => {
                    const active = selected.includes(scope);
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => toggleScope(scope)}
                        className={cn(
                          "tactile-btn flex items-center justify-between border px-4 py-3 text-left font-mono text-[11px] uppercase tracking-[0.14em]",
                          active
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                        )}
                      >
                        <span>{scope}</span>
                        {active ? <Check className="h-3.5 w-3.5" /> : null}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {selected.length} SELECTED
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTick(1.1);
                      setStep(2);
                    }}
                    className="tactile-btn inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]"
                  >
                    CONTINUE
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </>
            ) : step === 2 ? (
              <>
                <Dialog.Title className="font-display text-2xl font-extrabold uppercase tracking-[-0.03em] sm:text-3xl">
                  WHERE DO WE SEND THE AUDIT?
                </Dialog.Title>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Step 01 is a free 30-min teardown + fixed-scope timeline.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]"
                    >
                      YOUR EMAIL *
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="founder@company.com"
                      className="w-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 font-mono text-sm text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-note"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]"
                    >
                      OPTIONAL CONTEXT / URL
                    </label>
                    <textarea
                      id="brief-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Current site URL, target launch date, or what's broken..."
                      className="w-full resize-none border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 font-mono text-xs text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                    />
                  </div>
                  {error ? (
                    <p className="font-mono text-[11px] text-[#B81D0C]">{error}</p>
                  ) : null}
                </div>

                {/* Hold-to-confirm button */}
                <div className="mt-6">
                  <button
                    type="button"
                    onPointerDown={startHold}
                    onPointerUp={cancelHold}
                    onPointerLeave={cancelHold}
                    onPointerCancel={cancelHold}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        const trimmed = email.trim();
                        if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                          setError("Enter a valid email address before locking in.");
                          return;
                        }
                        finalizeReceipt();
                      }
                    }}
                    className="relative w-full overflow-hidden border border-[var(--accent)] bg-[var(--surface)] px-5 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink)] select-none"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 bg-[var(--accent)] transition-[width] duration-75"
                      style={{ width: `${holdPct}%` }}
                    />
                    <span className="relative z-10 mix-blend-difference text-white">
                      {holdPct > 0
                        ? `LOCKING BRIEF… ${Math.round(holdPct)}%`
                        : "HOLD TO CONFIRM BRIEF →"}
                    </span>
                  </button>
                  <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    PRESS & HOLD (OR PRESS ENTER) TO PRINT YOUR RECEIPT
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    BACK
                  </button>
                  <a
                    href={mailtoUrl}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    ONE-TAP MAILTO ↗
                  </a>
                </div>
              </>
            ) : (
              /* Tactile thermal receipt printer summary */
              <div>
                <div className="mx-auto max-w-sm border border-dashed border-[var(--border-strong)] bg-[#F4F2EC] p-5 font-mono text-[11px] text-[#000000]">
                  <div className="mb-3 border-b border-dashed border-black/30 pb-3 text-center">
                    <p className="font-display text-lg font-extrabold tracking-[-0.03em]">
                      {AGENCY_CONFIG.name}
                    </p>
                    <p className="text-[10px] tracking-[0.16em] text-black/60">
                      THERMAL BRIEF RECEIPT
                    </p>
                  </div>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-black/60">REF</span>
                      <span className="font-semibold">{receiptId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black/60">EMAIL</span>
                      <span className="truncate pl-4 font-semibold">{email}</span>
                    </div>
                    <div className="border-t border-dashed border-black/25 pt-2">
                      <p className="mb-1 text-black/60">SELECTED SCOPE:</p>
                      <p className="font-semibold">{selected.join(" · ")}</p>
                    </div>
                    {note.trim() ? (
                      <div className="border-t border-dashed border-black/25 pt-2">
                        <p className="mb-1 text-black/60">NOTE:</p>
                        <p>{note.trim()}</p>
                      </div>
                    ) : null}
                  </div>
                  <div className="mt-4 border-t border-dashed border-black/30 pt-3 text-center text-[10px] tracking-[0.18em]">
                    *** READY FOR LAUNCH ***
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={copySummary}
                    className="tactile-btn inline-flex items-center justify-center gap-1.5 border border-[var(--border-strong)] px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] hover:border-[var(--accent)]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    COPY
                  </button>
                  <button
                    type="button"
                    onClick={downloadReceipt}
                    className="tactile-btn inline-flex items-center justify-center gap-1.5 border border-[var(--border-strong)] px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] hover:border-[var(--accent)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    SAVE .TXT
                  </button>
                  <a
                    href={mailtoUrl}
                    className="tactile-btn inline-flex items-center justify-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-3 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    SEND EMAIL
                  </a>
                </div>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
