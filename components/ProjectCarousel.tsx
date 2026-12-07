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

export function ProjectsCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(1);
  const [count, setCount] = React.useState(0);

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
            {projects.map((project) => (
              <CarouselItem key={project.id} className="basis-full pl-0">
                <ProjectCard project={project} />
              </CarouselItem>
            ))}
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
