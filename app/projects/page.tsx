import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import { projects } from "@/lib/data";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <Banner
        title="Our projects"
        sub="Selected jobs, shown before and after. Sample entries until real photos are added."
      />
      <section className="sec wrap grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <article key={i} className="border border-slate-300">
            <div className="grid grid-cols-2">
              {/* <Placeholder label="Before" className="h-40" />
              <Placeholder label="After" className="h-40 bg-slate-300" /> */}
            </div>
            <div className="p-5">
              <h3 className="text-xl">{p.client}</h3>
              <p className="text-base">{p.place}</p>
              <p className="mt-1 text-base font-semibold text-flame">
                {p.work}
              </p>
            </div>
          </article>
        ))}
      </section>
      <Cta />
    </>
  );
}
