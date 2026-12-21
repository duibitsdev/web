"use client";

import { ArrowUpRight, Maximize2 } from "lucide-react";
import { GlassTiltCard } from "@/components/ui/GlassTiltCard";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDetails: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  return (
    <GlassTiltCard maxTilt={5} className="flex h-full flex-col p-4 sm:p-5">
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="space-y-4">
          {/* 16:10 Interactive Visual */}
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            aria-label={`Open case study for ${project.title}`}
            className="block w-full text-left"
          >
            <ProjectVisual project={project} />
          </button>

          {/* Category + Year */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
              {project.category}
            </span>
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#9CA3AF]">
              Team Build · {project.year}
            </span>
          </div>

          {/* Title & Problem -> Solution -> Result concise summary */}
          <div className="space-y-2.5">
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#F5F5F7]">
              {project.title}
            </h3>

            <div className="space-y-1.5 text-xs leading-relaxed text-[#9CA3AF]">
              <p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D1D5DB]">
                  Problem:{" "}
                </span>
                {project.problem}
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D1D5DB]">
                  Solution:{" "}
                </span>
                {project.solution}
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
                  Result:{" "}
                </span>
                {project.result}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom tech tags & actions */}
        <div className="space-y-4 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#D1D5DB]"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-[#9CA3AF]">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#38BDF8]/55 hover:bg-[#38BDF8]/12"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>View Details</span>
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-4 py-2.5 text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/22"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </GlassTiltCard>
  );
}
