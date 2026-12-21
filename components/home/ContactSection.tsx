"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe2,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { SITE_CONFIG } from "@/data/siteConfig";
import { cn } from "@/lib/cn";

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  brief: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  projectType: SITE_CONFIG.projectTypes[0],
  budget: SITE_CONFIG.budgetRanges[1],
  brief: "",
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitNote, setSubmitNote] = useState<string>("");
  const [submitError, setSubmitError] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [highlightType, setHighlightType] = useState(false);

  // Listen for Pricing tier button pre-selections
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (!custom.detail) return;
      setValues((prev) => ({ ...prev, projectType: custom.detail }));
      setSubmitted(false);
      setHighlightType(false);
      window.setTimeout(() => setHighlightType(true), 40);
      window.setTimeout(() => setHighlightType(false), 1500);
    };

    window.addEventListener("duibits:select-project-type", handler);
    return () => window.removeEventListener("duibits:select-project-type", handler);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setSubmitting(true);

    const formspreeUrl = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    const customEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    try {
      if (formspreeUrl) {
        const res = await fetch(formspreeUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("Form submission failed. Please try again.");
        setSubmitNote("Delivered directly to both co-founders.");
      } else if (web3FormsKey) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New ${SITE_CONFIG.agencyName} Inquiry — ${values.projectType}`,
            from_name: values.name,
            ...values,
          }),
        });
        if (!res.ok) throw new Error("Form submission failed. Please try again.");
        setSubmitNote("Delivered directly to both co-founders.");
      } else if (customEndpoint) {
        const res = await fetch(customEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("Form submission failed. Please try again.");
        setSubmitNote("Saved securely and routed to our team.");
      } else {
        // Graceful preview mode when no env endpoint is wired yet
        await new Promise((resolve) => setTimeout(resolve, 650));
        setSubmitNote(
          "Preview mode: configure a form endpoint in .env.local to send live emails, or email us directly below."
        );
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${values.projectType} — ${values.name || "New Client"}`
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nEmail: ${values.email}\nProject Type: ${values.projectType}\nBudget: ${values.budget}\n\nBrief:\n${values.brief}`
  )}`;

  const fieldClasses =
    "w-full rounded-2xl border border-white/12 bg-white/[0.035] px-4 py-3.5 text-sm text-[#F5F5F7] placeholder:text-[#6B7280] transition-all duration-200 focus:border-[#38BDF8] focus:bg-[#38BDF8]/[0.05] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25";

  return (
    <section id="contact" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left direct contact column */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                06 / Start a Project
              </p>
              <SplitTextReveal
                as="h2"
                text="Let’s Build Something Sharp Together."
                className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Tell us what you are planning. Both co-founders read every message personally and reply with clear next steps—no sales scripts.
              </p>
            </div>

            <div className="space-y-3">
              {/* Interactive copy-email glass row */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="glass-panel group flex w-full items-center justify-between gap-4 rounded-2xl p-4 text-left transition-colors hover:border-[#38BDF8]/50"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                      Direct Email (Click to Copy)
                    </p>
                    <p className="truncate text-sm font-medium text-[#F5F5F7]">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#D1D5DB] transition-colors group-hover:border-[#38BDF8]/50 group-hover:text-[#38BDF8]">
                  {copied ? <Check className="h-4 w-4 text-[#38BDF8]" /> : <Copy className="h-4 w-4" />}
                </span>
              </button>

              <AnimatePresence>
                {copied && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/12 px-3.5 py-1.5 font-mono text-[11px] text-[#38BDF8]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Copied {SITE_CONFIG.email} to clipboard
                  </motion.div>
                )}
              </AnimatePresence>

              <a
                href={SITE_CONFIG.whatsappOrBookingUrl}
                className="glass-panel flex items-center gap-3.5 rounded-2xl p-4 transition-colors hover:border-[#38BDF8]/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.05] text-[#D1D5DB]">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF]">
                    Book / Quick Message
                  </p>
                  <p className="text-sm font-medium text-[#F5F5F7]">
                    {SITE_CONFIG.whatsappOrBookingLabel}
                  </p>
                </div>
              </a>
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-5 text-xs text-[#9CA3AF]">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#38BDF8]" />
                <span>{SITE_CONFIG.responseTime}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe2 className="h-4 w-4 text-[#38BDF8]" />
                <span>{SITE_CONFIG.timezone}</span>
              </div>
            </div>
          </div>

          {/* Right glass inquiry form column */}
          <div className="lg:col-span-7">
            <div className="glass-panel-strong hairline-shimmer rounded-[2rem] p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    className="flex min-h-[380px] flex-col items-center justify-center gap-5 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#38BDF8] shadow-[0_0_40px_rgba(56,189,248,0.35)]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-semibold text-[#F5F5F7]">
                        Inquiry Received, {values.name.trim().split(/\s+/)[0]}.
                      </h3>
                      <p className="mx-auto max-w-md text-sm leading-relaxed text-[#9CA3AF]">
                        {submitNote}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={mailtoFallback}
                        className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-5 py-2.5 text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in Email Client
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setValues(INITIAL_VALUES);
                          setSubmitted(false);
                        }}
                        className="rounded-full border border-white/14 px-5 py-2.5 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-white/30 hover:text-[#F5F5F7]"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#D1D5DB]"
                        >
                          Name <span className="text-[#38BDF8]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Your name"
                          className={cn(
                            fieldClasses,
                            errors.name && "border-rose-400/70 focus:border-rose-400"
                          )}
                        />
                        {errors.name && (
                          <p className="text-xs text-rose-300">{errors.name}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#D1D5DB]"
                        >
                          Email <span className="text-[#38BDF8]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@company.com"
                          className={cn(
                            fieldClasses,
                            errors.email && "border-rose-400/70 focus:border-rose-400"
                          )}
                        />
                        {errors.email && (
                          <p className="text-xs text-rose-300">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-type"
                          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#D1D5DB]"
                        >
                          Project Type
                        </label>
                        <select
                          id="contact-type"
                          name="projectType"
                          value={values.projectType}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, projectType: e.target.value }))
                          }
                          className={cn(
                            fieldClasses,
                            "cursor-pointer bg-[#0D1119]",
                            highlightType && "field-pulse"
                          )}
                        >
                          {SITE_CONFIG.projectTypes.map((type) => (
                            <option key={type} value={type} className="bg-[#0B0E16] text-[#F5F5F7]">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-budget"
                          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#D1D5DB]"
                        >
                          Budget Range
                        </label>
                        <select
                          id="contact-budget"
                          name="budget"
                          value={values.budget}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, budget: e.target.value }))
                          }
                          className={cn(fieldClasses, "cursor-pointer bg-[#0D1119]")}
                        >
                          {SITE_CONFIG.budgetRanges.map((range) => (
                            <option key={range} value={range} className="bg-[#0B0E16] text-[#F5F5F7]">
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-brief"
                        className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#D1D5DB]"
                      >
                        Project Brief
                      </label>
                      <textarea
                        id="contact-brief"
                        name="brief"
                        rows={5}
                        value={values.brief}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, brief: e.target.value }))
                        }
                        placeholder="Share your goals, key features, timeline, or any reference sites you love..."
                        className={cn(fieldClasses, "resize-none")}
                      />
                    </div>

                    {submitError && (
                      <p role="alert" className="text-xs text-rose-300">
                        {submitError}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <MagneticButton
                        type="submit"
                        disabled={submitting}
                        className="w-full px-8 py-4 text-sm sm:w-auto"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending Brief...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Project Inquiry</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </MagneticButton>

                      <p className="text-xs text-[#9CA3AF]">
                        Direct to both developers · No spam ever
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
