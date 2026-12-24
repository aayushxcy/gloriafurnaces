import Link from "next/link";
import { Cta } from "@/components/ui";
import { services, site, stats, klients } from "@/lib/data";
import Image from "next/image";
import heroImg from "@/public/hero-bg.png";
import { ArrowUpRight, Check } from "lucide-react";
import WhyGloria from "@/components/WhyGloria";
import ClientLogoMarquee from "@/components/Marquee";
import { ProjectsCarousel } from "@/components/ProjectCarousel";
import CountUp from "@/components/CountUp";
import ServicesCard from "@/components/ServicesCard";

export default function Home() {
  return (
    <>
      <section className="h-screen relative bg-[#071A3A] text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="wrap px-6 md:px-0 grid items-center gap-10 py-20 md:grid-cols-6">
          <div className="md:col-span-4 z-20 md:space-y-7">
            <p className="uppercase text-sm font-bold text-[#ffa361] tracking-widest mb-5">
              Refractory & furnace maintenance contractors
            </p>
            <h1 className="text-4xl text-white md:text-7xl">
              Building, maintaining and relining furnaces across India since{" "}
              {site.since}
            </h1>
            <p className="mt-4 leading-snug md:leading-normal max-w-xs md:max-w-xl text-slate-200">
              Refractory civil work and shutdown maintenance, done by our own
              skilled crews at your plant.
            </p>
            <div className="flex gap-5 flex-wrap md:gap-4 mt-7 md:mt-0">
              <Link href="/contact/quote" className="btn rounded-lg">
                Request a Quote
              </Link>
              <Link href="/services" className="btn-o rounded-lg">
                Our Services
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap px-8 md:px-0 grid grid-cols-2 md:grid-cols-4 absolute left-1/2 -translate-x-1/2 w-full -bottom-28 md:-bottom-16 shadow-xl">
          {stats.map((s) => (
            <div
              key={s.l}
              className="relative space-y-2 border-t-4 border-flame px-5 py-6 bg-white after:absolute after:right-0 after:top-0 after:bottom-0 after:w-px after:bg-zinc-300"
            >
              <p className="font-head text-3xl md:text-6xl font-bold text-navy">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="text-[#52608B] text-xs md:text-sm uppercase font-bold tracking-widest">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="sec wrap mt-28 pb-20 px-6 md:px-0">
        <p className="text-sm mb-4 font-bold text-[#E8650F] uppercase tracking-widest">
          01 — Services
        </p>
        <h2 className="text-4xl md:text-5xl mb-10">
          Three disciplines, one accountable crew
        </h2>
        <ServicesCard />
      </section>
      <WhyGloria />
      <section className="sec wrap bg-white">
        <div className="px-6">
          <p className="text-sm mb-4 font-bold text-[#E8650F] uppercase tracking-widest">
            03 — Clients
          </p>
          <h2 className="text-4xl md:text-5xl">Plants we have served</h2>
        </div>
        <div className="mt-10 md:mb-20 md:mt-24">
          <ClientLogoMarquee clients={klients} direction="left" duration={35} />
        </div>
      </section>
      <section className="sec bg-mist px-6 md:px-0">
        <div className="wrap">
          <p className="text-sm mb-3 md:mb-4 font-bold text-[#E8650F] uppercase tracking-widest">
            04 — Projects
          </p>
          <h2 className="text-4xl md:text-5xl md:mb-14">
            Projects That Define Our Expertise
          </h2>
          <ProjectsCarousel />
        </div>
      </section>
      <Cta
        className=""
        label="Planning a relining or shutdown?"
        subhead="Tell us your
          requirement."
      />
    </>
  );
}
