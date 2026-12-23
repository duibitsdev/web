"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useRouteTransition } from "./RouteTransitionProvider";
import { SITE_CONFIG } from "@/data/siteConfig";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { label: "Services", href: "/#services", sectionId: "services", isRoute: false },
  { label: "Team", href: "/#team", sectionId: "team", isRoute: false },
  { label: "Process", href: "/#process", sectionId: "process", isRoute: false },
  { label: "Pricing", href: "/#pricing", sectionId: "pricing", isRoute: false },
  { label: "Projects", href: "/projects", sectionId: "projects", isRoute: true },
];

export function Navbar() {
  const pathname = usePathname();
  const { navigate } = useRouteTransition();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string>(
    pathname.startsWith("/projects") ? "projects" : ""
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/projects")) {
      setActiveKey("projects");
      return;
    }

    const sectionIds = ["services", "team", "process", "pricing", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.id;
          setActiveKey(id === "contact" ? "" : id);
        }
      },
      { rootMargin: "-32% 0px -48% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileOpen(false);
    navigate(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] flex justify-center px-4 pt-4 sm:px-6">
        <motion.nav
          aria-label="Primary navigation"
          animate={{
            paddingTop: scrolled ? 8 : 12,
            paddingBottom: scrolled ? 8 : 12,
            maxWidth: scrolled ? 900 : 1120,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className={cn(
            "flex w-full items-center justify-between gap-4 rounded-full border px-4 sm:px-5 transition-colors duration-300",
            scrolled
              ? "border-white/14 bg-[#0B0D14]/80 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
              : "border-white/10 bg-[#0B0D14]/45 backdrop-blur-xl"
          )}
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={(e) => handleLinkClick(e, "/")}
            className="group flex items-center gap-2.5 rounded-full pr-2"
          >
            <BrandMark size={28} />
            <span className="font-display text-base font-semibold tracking-tight text-[#F5F5F7]">
              {SITE_CONFIG.agencyName}
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeKey === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200",
                    isActive
                      ? "text-[#F5F5F7]"
                      : item.isRoute
                      ? "text-[#38BDF8] hover:text-[#7DD3FC]"
                      : "text-[#9CA3AF] hover:text-[#F5F5F7]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className={cn(
                        "absolute inset-0 -z-10 rounded-full border",
                        item.isRoute
                          ? "border-[#38BDF8]/40 bg-[#38BDF8]/14"
                          : "border-white/14 bg-white/[0.08]"
                      )}
                    />
                  )}
                  <span className="relative flex items-center gap-1">
                    {item.label}
                    {item.isRoute && !isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right CTA + mobile trigger */}
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <MagneticButton
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/#contact");
                }}
                className="px-4 py-2 text-xs"
              >
                Start a Project
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#F5F5F7] md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Full-screen animated mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#07070A]/96 px-6 py-6 backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={(e) => handleLinkClick(e, "/")}
                className="group flex items-center gap-2.5"
              >
                <BrandMark size={30} />
                <span className="font-display text-lg font-semibold text-[#F5F5F7]">
                  {SITE_CONFIG.agencyName}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F5F5F7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.sectionId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={cn(
                      "flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-medium tracking-tight",
                      item.isRoute ? "text-[#38BDF8]" : "text-[#F5F5F7]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-6 w-6 opacity-60" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.35 }}
              className="space-y-4"
            >
              <MagneticButton
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  navigate("/#contact");
                }}
                className="w-full py-4 text-sm"
              >
                Start a Project
              </MagneticButton>
              <p className="text-center font-mono text-[11px] text-[#9CA3AF]">
                {SITE_CONFIG.email} · {SITE_CONFIG.responseTime}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
