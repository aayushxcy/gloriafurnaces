import type { Metadata } from "next";
import { Banner, Cta, Placeholder } from "@/components/ui";
import { services } from "@/lib/data";
import Link from "next/link";
import {
  ArrowUpRight,
  BrickWall,
  ChartNoAxesGantt,
  Check,
  ChevronRight,
  CirclePlus,
  Construction,
  Container,
  Factory,
  Layers,
  MessageSquare,
  MessagesSquare,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Image from "next/image";
import furnanceConstruction from "@/public/furnance-construction.png";
import { title } from "process";
import ServicesCard from "@/components/ServicesCard";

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
    icon: MessagesSquare,
  },
  {
    title: "Planning",
    subHead: "Plan with technical expertise.",
    icon: ChartNoAxesGantt,
  },
  {
    title: "Execution",
    subHead: "Deliver with precision and safety.",
    icon: Construction,
  },
  {
    title: "Handover",
    subHead: "Ensure quality and long-term rellability.",
    icon: ShieldCheck,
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
      <section className="sec wrap space-y-8 px-6 md:px-0">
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
        <div>
          <ServicesCard />
        </div>
      </section>
      <section className="sec bg-[#EEF2F8] px-6 md:px-0">
        <div className="wrap grid gap-6 md:gap-2 grid-cols-1 md:grid-cols-3">
          <div className="space-y-4 col-span-1 md:border-flame md:border-r-[2px]">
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
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-2 md:items-center md:pl-8">
            {processes.map((process, index) => (
              <div className="md:px-2 flex" key={index}>
                <div className="md:space-y-2 w-full flex flex-row md:flex-col gap-3 items-stretch md:items-start">
                  {/* Number Circle + Animated Vertical Line (Mobile Only) */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-7 h-7 z-10 flex items-center justify-center text-base font-medium rounded-full bg-flame text-white shadow-sm">
                      {index + 1}
                    </div>

                    {/* Connector Line (Only between 1-2, 2-3, 3-4 on Mobile) */}
                    {index !== processes.length - 1 && (
                      <div className="relative w-[2px] flex-1 min-h-[24px] -mb-3 bg-flame/20 overflow-hidden md:hidden">
                        {/* Traveling Light Pulse */}
                        <div
                          className="animate-heartbeat-beam absolute left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-flame to-transparent shadow-[0_0_8px_rgba(234,88,12,0.8)]"
                          style={{
                            animationDelay: `${index * 0.7}s`,
                          }}
                        />
                      </div>
                    )}
                  </div>
                  <div className="px-4 py-2 space-y-0.5 md:py-0 md:px-0 flex-1 md:flex-none bg-white shadow-lg md:shadow-none md:bg-transparent border-[1px] md:border-none border-zinc-200 rounded-lg md:rounded-none">
                    <div className="flex items-center gap-2">
                      <process.icon className="size-4 text-navy-dark block md:hidden" />
                      <h1 className="text-lg tracking-wide">{process.title}</h1>
                    </div>
                    <p className="text-sm md:text-base leading-tight">
                      {process.subHead}
                    </p>
                  </div>
                </div>
                {/* Desktop Arrow */}
                {index !== processes.length - 1 && (
                  <div className="md:flex items-center hidden">
                    <ChevronRight className="size-5 text-navy-dark" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec wrap grid px-6 md:px-0 gap-10 md:gap-32 md:grid-cols-2">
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
        <div>
          <Placeholder
            src="/whychooseus.png"
            className="max-w-lg h-80 overflow-hidden rounded-lg"
            label=""
          />
        </div>
      </section>
      <Cta
        className=""
        label="Need a Reliable Furnace Solution?"
        subhead="Get in touch with our team for your next project."
      />
    </>
  );
}
