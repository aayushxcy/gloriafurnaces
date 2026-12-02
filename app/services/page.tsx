import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import { services } from "@/lib/data";

export const metadata: Metadata = { title: "Services" };
const steps = [
  { t: "Inquiry", d: "You share the furnace and job details." },
  { t: "Site inspection", d: "We visit, inspect and quote." },
  { t: "Execution", d: "Our crew and supervisor carry out the work." },
  { t: "Handover", d: "We hand over the job with a report." },
];

export default function Services() {
  return (
    <>
      <Banner
        title="Our services"
        sub="Two things, done well: refractory civil work and maintenance and shutdown jobs."
      />
      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`sec ${i % 2 ? "bg-mist" : ""}`}
        >
          <div className="wrap grid items-center gap-10 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <h2 className="text-3xl">{s.title}</h2>
              <p className="mt-3">{s.text}</p>
              <ul className="mt-4 list-disc space-y-1 pl-6">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            {/* <Placeholder label="Site photo" className="h-64" /> */}
          </div>
        </section>
      ))}
      <section className="sec wrap">
        <h2 className="text-3xl">How we work</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="border border-slate-300 p-5">
              <span className="font-head text-3xl font-bold text-flame">
                {i + 1}
              </span>
              <h3 className="text-xl">{s.t}</h3>
              <p className="text-base">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>
      <Cta />
    </>
  );
}
