import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import { Asterisk, Check } from "lucide-react";

export const metadata: Metadata = { title: "About Us" };
const values = [
  {
    title: "Quality First",
    subHead: "We focus on durable workmanship and strict execution standards.",
  },
  {
    title: "Honest Commitment",
    subHead: "Clear communication, realistic timelines and no false promises.",
  },
  {
    title: "Safe Working Environment",
    subHead: "Safety for our people and your plant is always a priority.",
  },
];
const workforce = [
  "Masons & Fitters",
  "Welders & Fabricators",
  "Supervisors & Site Engineers",
  "Safety Staff",
];
const trustFactors = [
  { title: "17+", subHead: "Years of Experience" },
  { title: "500+", subHead: "Projects Completed" },
  { title: "150+", subHead: "Skilled Workforce" },
  { title: "13", subHead: "States Covered" },
];

export default function About() {
  return (
    <>
      <Banner
        route="About Us"
        title="Building Reliable Furnace Solutions Since 2009"
        sub={`Gloria Furnaces is a Raipur-based industrial contractor, providing skilled manpower and end-to-end furnace construction, relining and maintenance services across India.`}
      />
      <section className="sec wrap grid gap-32 md:grid-cols-2 items-center">
        <div className="space-y-1">
          <p className="text-flame uppercase text-base font-semibold">
            Our Story
          </p>
          <h2 className="text-3xl">
            From a small crew to a trusted <br /> name in furnace services.
          </h2>
          <div className="space-y-1 pt-3 text-zinc-600">
            <p>
              Gloria Furnaces was started in Raipur in 2009 by Ashok Kumar M
              Chauhan with a small crew and one aim: to do furnace refractory
              work properly.
            </p>
            <p>
              Over the years, we have grown into a trusted partner for furnace
              construction, maintenance and skilled manpower, completing 500+
              projects across various industries.
            </p>
            <p>
              Today, our operations span multiple states, and we continue to
              build long-term relationships with our clients through quality
              work, safety and on-time delivery.
            </p>
          </div>
        </div>
        <Placeholder
          src="/ashokmchauhan.png"
          label="Proprietor Ashok M Chauhan"
          className="max-w-lg h-80 overflow-hidden rounded-lg"
        />
      </section>
      <section className="sec bg-navy">
        <div className="wrap grid md:grid-cols-2 gap-16 text-white">
          <div className="space-y-1">
            <p className="text-flame uppercase text-base font-semibold">
              What Defines Us
            </p>
            <h2 className="text-3xl text-white">Our Values. Our Promise.</h2>
            <div className="space-y-1 pt-2 max-w-sm text-zinc-300">
              <p>
                We believe that long-term partnerships are built on trust,
                quality and responsibility. These values guide every project we
                take up, from planning to handover.
              </p>
            </div>
          </div>
          <div className="space-y-5 border-l-[2px] border-flame pl-10">
            {values.map((value) => (
              <div className="flex gap-2">
                <span>
                  <Asterisk className="size-5 text-flame pt-1" />
                </span>
                <div className="space-y-2">
                  <h1 className="text-white tracking-wide">{value.title}</h1>
                  <p className="text-base text-zinc-300 md:max-w-xs leading-tight">
                    {value.subHead}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* <div className="wrap grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="border-t-4 border-flame bg-white p-6">
              <h3 className="text-2xl">{v.t}</h3>
              <p className="mt-2">{v.d}</p>
            </div>
          ))}
        </div> */}
      </section>
      <section className="sec wrap grid gap-32 md:grid-cols-2 items-center">
        <div className="space-y-1">
          <p className="text-flame uppercase text-base font-semibold">
            Our Story
          </p>
          <h2 className="text-3xl">
            From a small crew to a trusted <br /> name in furnace services.
          </h2>
          <div className="space-y-3 pt-3 text-zinc-600">
            <p>
              A team of 150+ skilled professionals - including masons, fitters,
              welders, supervisors and safety staff - forms the backbone of
              Gloria Furnaces. Every member is trained, experienced and
              committed to delivering high-quality work at every site.
            </p>
            <div className="grid md:grid-cols-2 md:grid-rows-2 gap-y-2">
              {workforce.map((man) => (
                <span className="flex items-center gap-2 text-base ">
                  <span className="w-4 h-4 flex items-center justify-center rounded-full bg-flame">
                    <Check className="size-3.5 text-white" />
                  </span>
                  <p>{man}</p>
                </span>
              ))}
            </div>
          </div>
        </div>
        <Placeholder
          src="/workforce.png"
          label=""
          className="max-w-lg h-80 overflow-hidden rounded-lg"
        />
      </section>
      <section className="sec bg-[#EEF4F9]">
        <div className="wrap grid gap-20 md:grid-cols-2 items-center">
          <div className="space-y-1">
            <p className="text-flame uppercase text-base font-semibold">
              OUR JOURNEY
            </p>
            <h2 className="text-3xl">A Decade of Growth and Trust</h2>
            <div className="space-y-3 pt-3 text-zinc-600 max-w-lg">
              <p>
                From our first project in 2009 to today, Gloria Furnaces has
                completed 500+ projects, working with clients across multiple
                industries and locations in India.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-4">
            {trustFactors.map((factor) => (
              <div className="text-center text-base flex flex-col items-center border-l-[2px] border-[#e8660f89] px-10 space-y-2">
                <h1 className="text-4xl">{factor.title}</h1>
                <p className="font-medium leading-snug">{factor.subHead}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta
        subhead="Get in touch with our team for consultation and a detailed proposal."
        label="Discuss your next project"
      />
    </>
  );
}
