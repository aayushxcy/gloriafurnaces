"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projectCTA } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";

export function ProjectsCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(1);
  const [count, setCount] = React.useState(0);
  let ShowProjects = projects.slice(0, 5);

  React.useEffect(() => {
    if (!api) return;

    const updateCurrent = () => {
      setCurrent(api.selectedScrollSnap() + 1);
    };

    setCount(api.scrollSnapList().length);
    updateCurrent();

    api.on("select", updateCurrent);

    return () => {
      api.off("select", updateCurrent);
    };
  }, [api]);

  return (
    <section className="w-full py-16 sm:py-20 lg:py-0">
      <div className="mx-auto w-full">
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full mx-auto space-y-8"
        >
          <CarouselContent className="-ml-0 flex gap-10">
            {ShowProjects.map((project) => (
              <CarouselItem key={project.id} className="basis-full pl-0">
                <ProjectCard project={project} />
              </CarouselItem>
            ))}
            {/* CTA Button */}
            <CarouselItem key={projectCTA.id} className="basis-full pl-0">
              <div className="group relative isolate min-h-[620px] overflow-hidden rounded-[28px] bg-[#111827] text-white sm:min-h-[580px] lg:min-h-[520px]">
                <Image
                  src={projectCTA.image}
                  alt={projectCTA.slug}
                  fill
                  // priority={current === 1}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="absolute inset-0 -z-20 object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101722] via-[#101722]/95 via-55% to-[#101722]/15" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101722]/75 via-transparent to-[#101722]/40" />
                </>

                <div className="relative flex flex-col justify-between items-start gap-2 px-12 py-10 h-full lg:min-h-[520px]">
                  <div className="space-y-10 py-8">
                    <div className="space-y-5">
                      <div className="h-[2px] w-16 bg-[#DF5007]" />
                      <h3 className="max-w-[700px] text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
                        Have a Project <br />{" "}
                        <span className="text-[#DF5007]">in Mind ?</span>
                      </h3>
                      <p className="max-w-[590px] text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
                        Let's build something great together. Get in touch with
                        our team for expert consultation.
                      </p>
                    </div>
                    <Link
                      href={
                        projectCTA.slug ? `/projects/${projectCTA.slug}` : "#"
                      }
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
              </div>
            </CarouselItem>
          </CarouselContent>
          {/* Control button */}
          <div className="flex justify-center items-center">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  console.log(api?.scrollPrev);
                  return api?.scrollPrev();
                }}
                aria-label="Previous project"
                className={`flex h-11 w-11 items-center justify-center rounded-full border ${!api?.canScrollPrev() ? "hover:bg-background border-zinc-200 text-zinc-500 cursor-default" : "border-zinc-400 hover:bg-zinc-200"}`}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => api?.scrollNext()}
                aria-label="Next project"
                className={`flex h-11 w-11 items-center justify-center rounded-full border ${!api?.canScrollNext() ? "hover:bg-background border-zinc-200 text-zinc-500 cursor-default" : "border-zinc-400 hover:bg-zinc-200"}`}
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
