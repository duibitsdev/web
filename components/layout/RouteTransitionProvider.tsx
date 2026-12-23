"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

interface RouteTransitionContextValue {
  navigate: (href: string) => void;
  isTransitioning: boolean;
}

const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

export function RouteTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReduced = useReducedMotionPref();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigate = useCallback(
    (href: string) => {
      // Handle same-page hash scrolling cleanly
      if (href.startsWith("/#") && pathname === "/") {
        const targetId = href.slice(2);
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
          window.history.replaceState(null, "", `#${targetId}`);
        }
        return;
      }

      if (href === pathname) {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
        return;
      }

      if (prefersReduced) {
        router.push(href);
        return;
      }

      setIsTransitioning(true);
      window.setTimeout(() => {
        router.push(href);
        window.setTimeout(() => {
          setIsTransitioning(false);
        }, 320);
      }, 220);
    },
    [pathname, prefersReduced, router]
  );

  return (
    <RouteTransitionContext.Provider value={{ navigate, isTransitioning }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Subtle crossfade veil synced with the 3D scene route morph */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="pointer-events-none fixed inset-0 z-[90] bg-[#07070A]/65 backdrop-blur-sm"
          >
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </RouteTransitionContext.Provider>
  );
}
