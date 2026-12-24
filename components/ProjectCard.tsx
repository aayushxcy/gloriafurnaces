import Image from "next/image";
import {
  Building2,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Settings2,
} from "lucide-react";
import { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative isolate min-h-[480px] overflow-hidden rounded-3xl bg-[#111827] text-white sm:min-h-[580px] lg:min-h-[520px]">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, 1200px"
        className="absolute inset-0 -z-20 object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101722] via-[#101722]/95 via-45% to-[#101722]/15" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101722]/90 via-transparent to-[#101722]/10" />
      </>
      <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10 gap-0">
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-500/20 px-2.5 py-2 backdrop-blur-md">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-semibold tracking-wide text-emerald-50">
              {project.status}
            </span>
          </div>
        </div>
        <div className="my-5 max-w-2xl space-y-4 md:space-y-5 sm:my-8">
          <div className="flex items-center gap-1 md:gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-sm">
              {project.category}
            </span>
            <div className="h-px w-12 md:w-16 bg-white/40" />
          </div>
          <div className="space-y-8 md:space-y-10">
            <div className="space-y-2">
              <h3 className="max-w-[700px] text-2xl font-bold leading-[1.12] md:tracking-tight text-white sm:text-3xl lg:text-4xl">
                {project.title}
              </h3>
              <p className="md:max-w-[590px] text-sm leading-snug md:leading-relaxed text-white/75 sm:text-base lg:text-base">
                {project.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8">
              <div className="flex items-center gap-3">
                <Building2 className="h-6 w-6 shrink-0 text-white/90" />
                <div className="space-y-0.5">
                  <p className="text-xs text-white/60 sm:text-sm">Client</p>
                  <p className="md:text-sm text-xs font-semibold text-white sm:text-sm capitalize">
                    {project.client}
                  </p>
                </div>
              </div>
              <div className="hidden h-6 w-px bg-white/30 sm:block" />
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 shrink-0 text-white/90" />
                <div className="space-y-0.5">
                  <p className="text-xs text-white/60 sm:text-sm">Location</p>
                  <p className="md:text-sm text-xs font-semibold text-white sm:text-sm">
                    {project.location}
                  </p>
                </div>
              </div>
              <div className="hidden h-6 w-px bg-white/30 sm:block" />
              <div className="flex items-center gap-3">
                <CalendarDays className="h-6 w-6 shrink-0 text-white/90" />
                <div className="space-y-0">
                  <p className="text-xs text-white/60 sm:text-sm">Year</p>
                  <p className="md:text-sm text-xs font-semibold text-white sm:text-sm">
                    {project.year}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.08] px-3 py-2 backdrop-blur-md sm:py-2.5 sm:px-5">
              <Settings2 className="md:size-7 shrink-0 text-white/90 sm:h-5 sm:w-5" />
              <div className="space-y-1 md:space-y-0">
                <p className="text-sm font-semibold text-white sm:text-base">
                  Scope of Work
                </p>
                <p className="text-xs leading-tight md:leading-relaxed text-white/75 sm:text-base">
                  {project.scopeOfWork}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
