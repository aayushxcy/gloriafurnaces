"use client";

import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Settings2,
} from "lucide-react";
import { Project } from "@/lib/data";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative isolate min-h-[620px] overflow-hidden rounded-[28px] bg-[#111827] text-white sm:min-h-[580px] lg:min-h-[520px]">
      <Image
        src={project.image}
        alt={project.title}
        fill
        // priority={current === 1}
        sizes="(max-width: 768px) 100vw, 1200px"
        className="absolute inset-0 -z-20 object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
      />
      {!project.actionBtn && (
        <>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101722] via-[#101722]/95 via-45% to-[#101722]/15" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101722]/90 via-transparent to-[#101722]/10" />
        </>
      )}
      {project.actionBtn && (
        <>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101722] via-[#101722]/95 via-55% to-[#101722]/15" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101722]/75 via-transparent to-[#101722]/40" />
        </>
      )}
      {!project.actionBtn && (
        <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10 gap-2">
          {/* Top Section */}
          <div className="flex items-start justify-between gap-4">
            {/* Project Status */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-500/20 px-2.5 py-2 backdrop-blur-md">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-semibold tracking-wide text-emerald-50">
                {project.status}
              </span>
            </div>

            {/* Carousel Navigation */}
          </div>
          {/* Main Project Information */}
          <div className="my-10 max-w-2xl space-y-5 sm:my-8">
            {/* Category */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-sm">
                {project.category}
              </span>
              <div className="h-px w-16 bg-white/40" />
            </div>
            {/* Project Title & Description */}
            <div className="space-y-10">
              <div className="space-y-2">
                <h3 className="max-w-[700px] text-2xl font-bold leading-[1.12] tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {project.title}
                </h3>
                <p className="max-w-[590px] text-sm leading-relaxed text-white/75 sm:text-base lg:text-base">
                  {project.description}
                </p>
              </div>
              {/* Project Meta Information */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
                {/* Client */}
                <div className="flex items-center gap-3">
                  <Building2 className="h-6 w-6 shrink-0 text-white/90" />
                  <div className="space-y-0.5">
                    <p className="text-xs text-white/60 sm:text-sm">Client</p>
                    <p className="text-sm font-semibold text-white sm:text-sm capitalize">
                      {project.client}
                    </p>
                  </div>
                </div>
                <div className="hidden h-6 w-px bg-white/30 sm:block" />
                {/* Location */}
                <div className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 shrink-0 text-white/90" />
                  <div className="space-y-0.5">
                    <p className="text-xs text-white/60 sm:text-sm">Location</p>
                    <p className="text-sm font-semibold text-white sm:text-sm">
                      {project.location}
                    </p>
                  </div>
                </div>
                <div className="hidden h-6 w-px bg-white/30 sm:block" />

                {/* Year */}
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-6 w-6 shrink-0 text-white/90" />
                  <div className="space-y-0">
                    <p className="text-xs text-white/60 sm:text-sm">Year</p>
                    <p className="text-sm font-semibold text-white sm:text-sm">
                      {project.year}
                    </p>
                  </div>
                </div>
              </div>
              {/* Scope of Work Panel */}
              <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md sm:py-2.5 sm:px-5">
                <Settings2 className="h-8 w-8 shrink-0 text-white/90 sm:h-5 sm:w-5" />

                <div className="space-y-0">
                  <p className="text-sm font-semibold text-white sm:text-base">
                    Scope of Work
                  </p>
                  <p className="text-xs leading-relaxed text-white/75 sm:text-base">
                    {project.scopeOfWork}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer 
        {/* <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/20 pt-0">
          {/* Brand
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-sm">
              Gloria Furnaces
            </span>
            <div className="hidden h-px w-16 bg-white/30 sm:block lg:w-28" />
          </div>

          {/* CTA 
          <Link
            href={project.slug ? `/projects/${project.slug}` : "#"}
            className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100 sm:px-8 sm:py-4 sm:text-base"
          >
            View Project
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div> */}
        </div>
      )}
      {project.actionBtn && (
        <div className="relative flex flex-col justify-between items-start gap-2 px-12 py-10 h-full lg:min-h-[520px]">
          <div className="space-y-10 py-8">
            <div className="space-y-5">
              <div className="h-[2px] w-16 bg-[#DF5007]" />
              <h3 className="max-w-[700px] text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
                Have a Project <br />{" "}
                <span className="text-[#DF5007]">in Mind ?</span>
              </h3>
              <p className="max-w-[590px] text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
                Let's build something great together. Get in touch with our team
                for expert consultation.
              </p>
            </div>
            <Link
              href={project.slug ? `/projects/${project.slug}` : "#"}
              className="inline-flex items-center gap-3 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg transition-all duration-300 hover:bg-orange-200 sm:px-8 sm:py-4 sm:text-base"
            >
              Contact Us
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 pt-0">
            <div className="flex items-center gap-3">
              <div className="hidden h-[2px] w-16 bg-white/30 sm:block lg:w-80" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-sm">
                Gloria Furnaces
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
