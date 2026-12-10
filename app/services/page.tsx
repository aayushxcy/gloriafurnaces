import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import { services } from "@/lib/data";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import furnanceConstruction from "@/public/furnance-construction.png";
import { title } from "process";

export const metadata: Metadata = { title: "Services" };
const steps = [
  { t: "Inquiry", d: "You share the furnace and job details." },
  { t: "Site inspection", d: "We visit, inspect and quote." },
  { t: "Execution", d: "Our crew and supervisor carry out the work." },
  { t: "Handover", d: "We hand over the job with a report." },
];
const whyChooseUs = [
  "150+ Skilled Workforce",
  "Safety-Focused Operations",
  "Pan-India Service",
  "Timely Project Delivery",
];

export default function Services() {
  return (
    <>
      <Banner
        route="Our Services"
        title="Comprehensive Furnace Solutions Across India"
        sub="From construction to maintenance, Gloria Furnaces delivers reliable and efficient furnace services with skilled manpower and a commitment to quality."
      />
      <section className="sec wrap space-y-8">
        <div className="space-y-1">
          <p className="text-flame uppercase text-base font-semibold">
            What We Offer
          </p>
          <h2 className="text-3xl">Our Core Services</h2>
          <div className="space-y-1 md:w-[50%] pt-1 text-zinc-600">
            <p>
              With years of experience in the furnace industry, we provide
              end-to-end solutions for furnace construction, relining and
              maintenance.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 md:grid-rows-1 h-60 gap-10 justify-between items-center">
          {services.map((service) => (
            <div className="flex h-full items-end px-4 py-3 relative overflow-hidden rounded-lg">
              <div>
                <Image
                  src={service.image}
                  alt=""
                  fill
                  className="object-cover -z-10"
                />
              </div>
              <div className="h-32 bottom-0 left-0 z-0 w-full absolute bg-gradient-to-t from-[#071F46] via-[#071F46]/80 to-transparent"></div>
              <div className="flex items-center text-white text-sm z-20">
                <div className="space-y-1">
                  <h1 className="text-lg text-white">{service.title}</h1>
                  <p className="max-w-[85%]">{service.subHead}</p>
                </div>
                <Link href="" className="">
                  <div className="w-8 h-8 bg-navy group border-[2px] border-white rounded-full flex items-center justify-center">
                    <ArrowUpRight className="size-4.5 z-20 group-hover:rotate-45 transition-all ease-in-out" />
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="sec wrap grid md:gap-32 md:grid-cols-2">
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-flame uppercase text-base font-semibold">
              WHY CHOOSE US
            </p>
            <h2 className="text-3xl">Reliable. Skilled. On-Time.</h2>
            <div className="space-y-1 md:w-[90%] pt-1 text-zinc-600">
              <p>
                We combine industry expertise with a skilled workforce to
                deliver furnace solutions that keep your operations running
                smoothly.
              </p>
            </div>
          </div>
          <div className="w-20 h-[2px] bg-gray-200 rounded-full"></div>
          <div className="grid md:grid-cols-2 md:grid-rows-2 gap-y-2">
            {whyChooseUs.map((reason) => (
              <span className="flex items-center gap-2 text-base ">
                <span className="w-4 h-4 flex items-center justify-center rounded-full bg-flame">
                  <Check className="size-3.5 text-white" />
                </span>
                <p>{reason}</p>
              </span>
            ))}
          </div>
        </div>
        <div className="">
          <Placeholder
            src="/whychooseus.png"
            className="max-w-lg h-80 overflow-hidden rounded-lg"
            label=""
          />
        </div>
      </section>
      <Cta />
    </>
  );
}
