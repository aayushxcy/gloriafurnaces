import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import ShowProjects from "./ShowProjects";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <Banner
        route="Projects"
        title="Our Projects"
        sub="A showcase of our work across India - from furnace construction and relining to maintenance and shutdown support."
      />
      <ShowProjects />
      <section className="bg-[#0A2342]">
        <div className="hidden md:block relative wrap isolate w-full overflow-hidden py-12">
          {/* Industrial image */}
          <div
            className="absolute inset-y-0 right-0 w-[45%] bg-cover bg-center"
            style={{
              backgroundImage: "url('/projectsPage.png')",
              clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />

          {/* Orange diagonal separator */}
          <div
            className="absolute inset-y-0 right-0 w-[45%] bg-[#F47721]"
            style={{
              clipPath: "polygon(20% 0, 21.2% 0, 1.2% 100%, 0 100%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex h-full items-center">
            <div className="max-w-[480px] space-y-2">
              <p className="text-[11px] uppercase tracking-wide text-[#F47721] md:text-base font-medium">
                Our Track Record
              </p>

              <h2 className="text-xl font-bold leading-[1.12] text-white md:text-[26px] lg:text-4xl">
                500+ Projects Completed
                <br />
                Across India
              </h2>

              <p className="mt-2 max-w-[390px] text-[11px] leading-[1.5] text-white/90 md:text-base">
                From small-scale jobs to large industrial contracts, our work
                speaks for our commitment to quality and reliability.
              </p>

              <div className="pt-3">
                <div className="h-[3px] w-16 bg-[#F47721]" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Cta
        className=""
        label="Planning a furnace project?"
        subhead="Get in touch with us for tailored solutions and expert support."
      />
    </>
  );
}
