"use client";

import React, { useState } from "react";
import { projects } from "@/lib/data";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const options = [
  "All Projects",
  "Furnace Construction",
  "Furnace Religning",
  "Maintenance & Shutdown",
];

const projectsPerPage = 9;

export default function ShowProjects() {
  const [currentPage, setCurrentPage] = useState(1);
  const [projectType, setProjectType] = useState("All Projects");

  //pagination & filter logic
  const startIndex = (currentPage - 1) * projectsPerPage;
  const filteredProjects =
    projectType === "All Projects"
      ? projects
      : projects.filter((project) => project.category === projectType);

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const projectsToShow = filteredProjects.slice(
    startIndex,
    startIndex + projectsPerPage,
  );

  return (
    <section className="sec wrap space-y-8">
      <div className="flex items-center gap-3 md:gap-5 w-full overflow-x-auto px-6 md:px-0 whitespace-nowrap scrollbar-hide">
        {options.map((option, i) => (
          <button
            key={i}
            onClick={() => setProjectType(option)}
            className={`shrink-0 px-4 md:px-5 py-1.5 border-2 rounded-full text-base transition-all ease-in-out hover:bg-flame hover:text-white hover:border-flame ${
              projectType === option
                ? "bg-flame border-flame text-white"
                : "border-gray-400"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-3 md:grid-rows-3 gap-y-5 px-6 md:px-0">
        {projectsToShow.map((project) => (
          <div className="md:max-w-80 shadow-lg rounded-lg overflow-hidden">
            <div className="h-36 w-full relative">
              <Image src={project.image} fill alt="" />
            </div>
            <div className="px-3 py-2 text-sm space-y-1">
              <h1 className="text-lg line-clamp-1">
                {project.title} - {project.industry}
              </h1>
              <div className="flex items-center text-sm font-medium gap-2">
                <MapPin className="size-4 text-flame" />
                <p>{project.location}</p>
                <div className="w-[2px] h-3 bg-gray-400"></div>
                <CalendarDays className="size-4 text-flame" />
                <p>{project.year}</p>
              </div>
              <p className="line-clamp-2">{project.description}</p>
              <div className="flex justify-start pt-2">
                <Link
                  href=""
                  className="font-medium flex items-center hover:underline gap-2 text-flame"
                >
                  View Project <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center w-full justify-center text-base gap-10">
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
          className={`flex items-center pl-2 font-medium pr-4 py-1 rounded-lg ${currentPage === 1 ? "text-gray-400 hover:bg-none" : "hover:bg-zinc-100"}`}
        >
          <ChevronLeft className="size-4" /> Prev
        </button>
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
          className={`flex items-center pr-2 font-medium pl-4 py-1 rounded-lg ${currentPage === totalPages ? "text-gray-400 hover:bg-none" : "hover:bg-zinc-100"}`}
        >
          Next <ChevronRight className="size-4" />
        </button>
      </div>
    </section>
  );
}
