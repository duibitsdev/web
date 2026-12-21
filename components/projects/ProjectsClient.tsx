"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { ProjectCard } from "./ProjectCard";
import { CaseStudyModal } from "./CaseStudyModal";
import { useRouteTransition } from "@/components/layout/RouteTransitionProvider";
import { PROJECT_CATEGORIES, PROJECTS, ProjectCategory, ProjectItem } from "@/data/projects";

export function ProjectsClient() {
  const { navigate } = useRouteTransition();
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <section className="relative z-10 px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:pb-24">
        <div className="mx-auto max-w-6xl">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-8"
          >
            <Link
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate("/");
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#D1D5DB] backdrop-blur-md transition-colors hover:border-[#38BDF8]/50 hover:text-[#F5F5F7]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#38BDF8] transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
          </motion.div>

          {/* Header */}
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                Studio Archive · Unified Team Work
              </p>
              <SplitTextReveal
                as="h1"
                immediate
                text="Our Completed Projects"
                className="font-display text-[clamp(2.35rem,5.4vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#F5F5F7]"
              />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Every website, full-stack platform, interactive 3D build, and tool shipped collectively by Duibits—organized with clear Problem → Solution → Result breakdowns.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 font-mono text-[11px] text-[#9CA3AF] lg:self-end">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span>
                Showing {filteredProjects.length} of {PROJECTS.length} builds
              </span>
            </div>
          </div>

          {/* Glass Category Filter Bar with shared layoutId indicator */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2 rounded-3xl border border-white/10 bg-[#0B0E16]/65 p-2 backdrop-blur-xl sm:inline-flex sm:rounded-full"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className="relative rounded-full px-4 py-2.5 text-xs font-medium tracking-wide hover:bg-white/[0.06] sm:px-5"
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[#F5F5F7] shadow-[0_6px_24px_-6px_rgba(56,189,248,0.55)]"
                    />
                  )}
                  <span
                    className="relative z-10 inline-flex items-center gap-1.5"
                    style={{ color: isActive ? "#07070A" : "#E2E8F0" }}
                  >
                    <span>{category}</span>
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: isActive ? "rgba(7, 7, 10, 0.72)" : "#94A3B8" }}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3D Tilt Project Grid with AnimatePresence + layout reflows */}
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                    layout: { type: "spring", stiffness: 320, damping: 30 },
                  }}
                >
                  <ProjectCard
                    project={project}
                    onOpenDetails={setSelectedProject}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Bottom conversion banner */}
          <RevealBlock
            y={22}
            className="hairline-shimmer mt-20 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/14 bg-[#0B0E16]/82 p-8 backdrop-blur-2xl sm:p-12 md:flex-row md:items-center"
          >
            <div className="max-w-xl space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Ready to Launch?
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl">
                Want something like this for your brand?
              </h2>
              <p className="text-sm text-[#9CA3AF]">
                Tell us what you are building and work directly with both co-founders from kickoff to launch.
              </p>
            </div>
            <MagneticButton
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate("/#contact");
              }}
              className="shrink-0 px-7 py-4 text-sm"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </RevealBlock>
        </div>
      </section>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
