"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { useRouteTransition } from "@/components/layout/RouteTransitionProvider";
import { ProjectItem } from "@/data/projects";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { navigate } = useRouteTransition();

  const handleStartSimilar = () => {
    if (!project) return;
    const mappedType =
      project.category === "Full-Stack Apps"
        ? "Full-Stack Web App"
        : project.category === "Interactive & 3D"
        ? "Interactive / 3D Site"
        : "Business Website";

    onClose();
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent("duibits:select-project-type", { detail: mappedType })
      );
      navigate("/#contact");
    }, 120);
  };

  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? ""}
      subtitle={
        project ? `${project.category} · Built collaboratively by Duibits · ${project.year}` : undefined
      }
      maxWidthClass="max-w-3xl"
    >
      {project && (
        <div className="space-y-7">
          <div className="group">
            <ProjectVisual project={project} />
          </div>

          <p className="text-base leading-relaxed text-[#E5E7EB]">
            {project.tagline}
          </p>

          {/* Problem / Solution / Result structured breakdown */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
                01 / Problem
              </p>
              <p className="text-xs leading-relaxed text-[#D1D5DB]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
                02 / Solution
              </p>
              <p className="text-xs leading-relaxed text-[#D1D5DB]">
                {project.solution}
              </p>
            </div>
            <div className="rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/[0.06] p-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
                03 / Result
              </p>
              <p className="text-xs leading-relaxed text-[#E5E7EB]">
                {project.result}
              </p>
            </div>
          </div>

          {/* Engineering highlights */}
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF]">
              Key Highlights
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#D1D5DB]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF]">
              Stack Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-xs text-[#E5E7EB]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Modal actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={handleStartSimilar}
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-6 py-3 text-sm font-medium text-[#07070A] transition-colors hover:bg-white"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/45 bg-[#38BDF8]/12 px-5 py-3 text-sm font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/22"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
