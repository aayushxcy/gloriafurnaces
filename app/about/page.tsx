import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import { site, years } from "@/lib/data";

export const metadata: Metadata = { title: "About Us" };
const values = [
  {
    t: "Quality first",
    d: "We use the right material and method, and we check the work as it is done.",
  },
  { t: "Honest commitment", d: "We agree on a schedule and we keep to it." },
  { t: "Safe working", d: "Every person on site goes home safe." },
];

export default function About() {
  return (
    <>
      <Banner
        title="About Gloria Furnaces"
        sub={`${years} years of furnace refractory work across India.`}
      />
      <section className="sec wrap grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl">Our story</h2>
          <p>
            Gloria Furnaces was started in Raipur in {site.since} by{" "}
            {site.owner} with a small crew and one aim: to do furnace refractory
            work properly.
          </p>
          <p>
            Steady, careful work earned repeat orders from steel, ceramics and
            refractory companies. Today our crews work at plants in many states,
            and we have completed over 500 projects.
          </p>
          <p>
            Gloria Furnaces is a sole proprietorship. The proprietor,{" "}
            {site.owner}, visits sites himself and stays in direct touch with
            clients.
          </p>
        </div>
        {/* <Placeholderlabel="Photo of proprietor or site" className="min-h-64" /> */}
      </section>
      <section className="sec bg-mist">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="border-t-4 border-flame bg-white p-6">
              <h3 className="text-2xl">{v.t}</h3>
              <p className="mt-2">{v.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="sec wrap">
        <h2 className="text-3xl">Our workforce</h2>
        <p className="mt-3 max-w-3xl">
          A team of 150+ people: masons, fitters, welders, supervisors and
          safety staff. Every site has a supervisor who manages the crew,
          attendance and site expenses. PF and ESI are provided to all
          employees.
        </p>
      </section>
      <Cta />
    </>
  );
}
