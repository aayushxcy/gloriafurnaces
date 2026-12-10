import Link from "next/link";
import { Cta } from "@/components/ui";
import { services, site, stats, klients } from "@/lib/data";
import Image from "next/image";
import heroImg from "@/public/hero-bg.png";
import { Check } from "lucide-react";
import WhyGloria from "@/components/WhyGloria";
import ClientLogoMarquee from "@/components/Marquee";
import { ProjectsCarousel } from "@/components/ProjectCarousel";

export default function Home() {
  return (
    <>
      <section className="h-screen relative bg-[#071A3A] text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={heroImg}
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="wrap grid items-center gap-10 py-20 md:grid-cols-6">
          <div className="md:col-span-4 z-20 md:space-y-7">
            <p className="uppercase text-sm font-bold text-[#ffa361] tracking-widest mb-5">
              Refractory & furnace maintenance contractors
            </p>
            <h1 className="text-4xl text-white md:text-7xl">
              Building, maintaining and relining furnaces across India since{" "}
              {site.since}
            </h1>
            <p className="mt-4 max-w-xl text-slate-200">
              Refractory civil work and shutdown maintenance, done by our own
              skilled crews at your plant.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn rounded-lg">
                Request a Quote
              </Link>
              <Link href="/services" className="btn-o rounded-lg">
                Our Services
              </Link>
            </div>
          </div>
        </div>
        <div className="wrap grid grid-cols-2 md:grid-cols-4 absolute left-1/2 -translate-x-1/2 w-full -bottom-16 shadow-xl">
          {stats.map((s) => (
            <div
              key={s.l}
              className="relative space-y-2 border-t-4 border-flame px-5 py-6 bg-white after:absolute after:right-0 after:top-0 after:bottom-0 after:w-px after:bg-zinc-300"
            >
              <p className="font-head text-6xl font-bold text-navy">{s.v}</p>
              <p className="text-[#52608B] text-sm uppercase font-bold tracking-widest">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="sec wrap mt-28 min-h-screen">
        <p className="text-sm mb-4 font-bold text-[#E8650F] uppercase tracking-widest">
          01 — Services
        </p>
        <h2 className="text-5xl">Two disciplines, one accountable crew</h2>
        <div className="mt-11 grid gap-10 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.slug} className="border border-slate-300">
              <div className="relative h-60 w-full">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="py-7 px-9 space-y-2">
                <h3 className="text-3xl">{s.title}</h3>
                <p className="mt-2 w-[95%]">{s.text}</p>
                <div>
                  {s.points.map((p) => (
                    <p className="flex items-center gap-3">
                      <Check
                        className="size-4 text-[#E8650F]"
                        strokeWidth={3}
                      />
                      {p}
                    </p>
                  ))}
                </div>
                <Link
                  href="/services"
                  className="pt-3 inline-block font-semibold text-flame underline"
                >
                  View capabilities →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <WhyGloria />
      <section className="sec wrap">
        <p className="text-sm mb-4 font-bold text-[#E8650F] uppercase tracking-widest">
          03 — Clients
        </p>
        <h2 className="text-5xl">Plants we have served</h2>
        <div className="mb-20 mt-24">
          <ClientLogoMarquee clients={klients} direction="left" duration={35} />
        </div>
      </section>
      <section className="sec bg-mist">
        <div className="wrap">
          <p className="text-sm mb-4 font-bold text-[#E8650F] uppercase tracking-widest">
            04 — Projects
          </p>
          <h2 className="text-5xl mb-14">Projects That Define Our Expertise</h2>
          <ProjectsCarousel />
        </div>
      </section>
      <Cta
        label="Planning a relining or shutdown? Tell us your
          requirement."
      />
    </>
  );
}
