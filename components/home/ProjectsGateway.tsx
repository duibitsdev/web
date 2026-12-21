"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { useRouteTransition } from "@/components/layout/RouteTransitionProvider";
import { PROJECTS } from "@/data/projects";

export function ProjectsGateway() {
  const { navigate } = useRouteTransition();
  const gatewayTeasers = PROJECTS.filter((p) => p.featuredInGateway).slice(0, 3);
  const liveDemoCount = PROJECTS.filter((p) => Boolean(p.liveUrl)).length;
  const categoryCount = new Set(PROJECTS.map((p) => p.category)).size;

  return (
    <section
      id="work-gateway"
      className="relative z-10 px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <RevealBlock
          y={28}
          className="hairline-shimmer relative overflow-hidden rounded-[2rem] border border-white/14 bg-[#0B0E16]/82 p-7 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-10 lg:p-14"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-35"
            style={{
              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.45), transparent 70%)",
            }}
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Portal CTA Copy */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Work Portal
              </div>

              <h2 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
                Explore Our Live Platforms, 3D Labs & Tools.
              </h2>

              <p className="max-w-lg text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Rather than cluttering the homepage, our full portfolio lives in a dedicated interactive archive—complete with category filters, 3D tilt cards, and Problem → Solution → Result case studies.
              </p>

              {/* Inline compact counters */}
              <div className="grid max-w-md grid-cols-3 gap-4 border-y border-white/10 py-5">
                <div>
                  <p className="font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                    <AnimatedCounter value={PROJECTS.length} />
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA3AF]">
                    Shipped Builds
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl">
                    <AnimatedCounter value={categoryCount} />
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA3AF]">
                    Categories
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#38BDF8] sm:text-3xl">
                    <AnimatedCounter value={liveDemoCount} />
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA3AF]">
                    Live Demos
                  </p>
                </div>
              </div>

              <MagneticButton
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/projects");
                }}
                className="px-7 py-4 text-sm"
              >
                <span>View All Completed Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
            </div>

            {/* Right Subtle Floating Preview Stack (not a full grid) */}
            <div className="relative flex flex-col gap-4 lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                {gatewayTeasers.slice(0, 2).map((project, idx) => (
                  <motion.button
                    key={project.id}
                    type="button"
                    onClick={() => navigate("/projects")}
                    aria-label={`Preview ${project.title} in completed projects`}
                    animate={{ y: idx === 0 ? [0, -7, 0] : [0, 7, 0] }}
                    transition={{
                      duration: idx === 0 ? 6.5 : 7.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="group text-left transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <ProjectVisual project={project} />
                    <p className="mt-2 truncate font-display text-xs font-medium text-[#D1D5DB]">
                      {project.title}
                    </p>
                  </motion.button>
                ))}
              </div>
              {gatewayTeasers[2] && (
                <motion.button
                  type="button"
                  onClick={() => navigate("/projects")}
                  aria-label={`Preview ${gatewayTeasers[2].title} in completed projects`}
                  className="group mx-auto w-full max-w-[78%] text-left transition-transform duration-300 hover:scale-[1.02]"
                >
                  <ProjectVisual project={gatewayTeasers[2]} />
                  <div className="mt-2 flex items-center justify-between">
                    <p className="truncate font-display text-xs font-medium text-[#D1D5DB]">
                      {gatewayTeasers[2].title}
                    </p>
                    <span className="font-mono text-[10px] text-[#38BDF8]">
                      OPEN ARCHIVE →
                    </span>
                  </div>
                </motion.button>
              )}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
