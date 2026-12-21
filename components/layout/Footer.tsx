"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { LegalModal } from "@/components/ui/LegalModal";
import { useRouteTransition } from "./RouteTransitionProvider";
import { PRIVACY_POLICY, TERMS_OF_SERVICE, LegalDocument } from "@/data/legal";
import { SITE_CONFIG } from "@/data/siteConfig";

export function Footer() {
  const { navigate } = useRouteTransition();
  const [activeLegal, setActiveLegal] = useState<LegalDocument | null>(null);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <>
      <footer className="relative z-10 mt-20 border-t border-white/10 bg-[#07070A]/80 backdrop-blur-xl hairline-shimmer">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand summary */}
            <div className="space-y-4 md:col-span-5">
              <Link
                href="/"
                onClick={(e) => handleNav(e, "/")}
                className="group inline-flex items-center gap-2.5"
              >
                <BrandMark size={30} />
                <span className="font-display text-lg font-semibold tracking-tight text-[#F5F5F7]">
                  {SITE_CONFIG.agencyName}
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
                Two equal co-founders designing and engineering fast business websites, full-stack web apps, and interactive 3D experiences—directly from idea to production.
              </p>
              <p className="font-mono text-xs text-[#9CA3AF]">
                {SITE_CONFIG.email} · {SITE_CONFIG.timezone}
              </p>
            </div>

            {/* Quick links */}
            <div className="space-y-3 md:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Services", href: "/#services" },
                  { label: "Completed Projects", href: "/projects" },
                  { label: "Meet the Developers", href: "/#team" },
                  { label: "Process", href: "/#process" },
                  { label: "Pricing", href: "/#pricing" },
                  { label: "Contact", href: "/#contact" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className="text-[#D1D5DB] transition-colors hover:text-[#38BDF8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Equal links to both co-founder portfolios */}
            <div className="space-y-3 md:col-span-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                Co-Founder Portfolios
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SITE_CONFIG.developers.map((dev) => (
                  <li key={dev.id}>
                    <a
                      href={dev.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[#D1D5DB] transition-colors hover:text-[#38BDF8]"
                    >
                      <span>{dev.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#38BDF8]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {SITE_CONFIG.agencyName}. Built by two developers, zero middlemen.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setActiveLegal(PRIVACY_POLICY)}
                className="transition-colors hover:text-[#F5F5F7]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal(TERMS_OF_SERVICE)}
                className="transition-colors hover:text-[#F5F5F7]"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal document={activeLegal} onClose={() => setActiveLegal(null)} />
    </>
  );
}
