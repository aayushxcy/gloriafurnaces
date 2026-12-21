import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import { services } from "@/lib/data";
import Link from "next/link";
import {
  ArrowUpRight,
  BrickWall,
  Check,
  ChevronRight,
  CirclePlus,
  Container,
  Factory,
  Layers,
  Zap,
} from "lucide-react";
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
const processes = [
  {
    title: "Consultation",
    subHead: "Understand your project needs.",
  },
  {
    title: "Planning",
    subHead: "Plan with technical expertise.",
  },
  {
    title: "Execution",
    subHead: "Deliver with precision and safety.",
  },
  {
    title: "Handover",
    subHead: "Ensure quality and long-term rellability.",
  },
];
const servings = [
  {
    icon: <Factory />,
    title: "Steel Industry",
  },
  {
    icon: <Container />,
    title: "Cement Industry",
  },
  {
    icon: <Zap />,
    title: "Power Plants",
  },
  {
    icon: <Layers />,
    title: "Ceramics",
  },
  {
    icon: <BrickWall />,
    title: "Refractory Industries",
  },
  {
    icon: <CirclePlus />,
    title: "And More",
  },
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
                {/* <Link href={`${service.href}`} className="">
                  <div className="w-8 h-8 bg-navy group border-[2px] border-white rounded-full flex items-center justify-center">
                    <ArrowUpRight className="size-4.5 z-20 group-hover:rotate-45 transition-all ease-in-out" />
                  </div>
                </Link> */}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="sec bg-[#EEF2F8]">
        <div className="wrap grid md:gap-2 md:grid-cols-3">
          <div className="space-y-4 col-span-1 border-flame border-r-[2px]">
            <div className="space-y-1">
              <p className="text-flame uppercase text-base font-semibold">
                OUR PROCESS
              </p>
              <h2 className="text-3xl">A Structured Approach</h2>
              <div className="space-y-1 md:w-[90%] pt-1 text-zinc-600">
                <p>
                  From understanding your requirements to successful execution,
                  we follow a streamlined process.
                </p>
              </div>
            </div>
          </div>
          <div className="col-span-2 grid grid-cols-4 gap-2 items-center pl-8">
            {processes.map((process, index) => (
              <div className="px-2 flex border-flame" key={index}>
                <div className="space-y-2">
                  <div className="w-7 h-7 flex items-center justify-center text-base rounded-full bg-flame text-white">
                    {index + 1}
                  </div>
                  <div>
                    <h1 className="text-lg tracking-wide">{process.title}</h1>
                    <p className="text-base leading-tight">{process.subHead}</p>
                  </div>
                </div>
                {index !== 3 && (
                  <div className="flex items-center">
                    <ChevronRight className="size-5 text-navy-dark" />
                  </div>
                )}
              </div>
            ))}
          </div>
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
      <Cta
        label="Need a Reliable Furnace Solution?"
        subhead="Get in touch with our team for your next project."
      />
    </>
  );
}
