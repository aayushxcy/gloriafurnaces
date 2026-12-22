import {
  ShieldCheck,
  HardHat,
  Truck,
  Timer,
  ClipboardCheck,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";
import { benefits } from "@/lib/data";
import Image from "next/image";
import cardBg from "@/public/card-bg.png";
import Link from "next/link";

export default function WhyGloria() {
  return (
    <section
      id="why-gloria"
      className="relative hidden overflow-hidden bg-[#071A3A] px-5 py-20 sm:px-8 lg:px-25 lg:py-15"
    >
      <div className="wrap">
        <p className="text-sm mb-4 font-bold text-[#E8650F] uppercase tracking-widest">
          02 — Why Gloria Furnaces
        </p>
        <h2 className="text-5xl text-white">
          What plant managers get on every job
        </h2>
        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Section heading */}
          <div className="mx-auto mb-12 max-w-4xl text-center lg:mb-16"></div>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 gap-5 items-start sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className={`group overflow-hidden relative flex flex-col rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-slate-900/5 sm:px-6 sm:py-7 ${benefit.button ? `bg-[#E8650F] border-none` : ""}`}
                >
                  {benefit.button && (
                    <div>
                      <Image
                        src={cardBg}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  {/* Icon */}
                  {!benefit.button && (
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#E96828] transition-colors duration-300 group-hover:bg-[#E96828] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                  )}

                  {/* Content */}
                  <h3
                    className={`text-xl z-10 font-bold tracking-tight text-[#102F5C] ${benefit.button ? "sm:text-3xl" : "sm:text-2xl"}`}
                  >
                    {benefit.title}
                  </h3>

                  <p
                    className={`mt-2 z-10 text-[15px] leading-normal ${benefit.button ? "text-white w-[60%]" : "text-slate-600"}`}
                  >
                    {benefit.description}
                  </p>

                  {/* Supporting note */}
                  {benefit.note && (
                    <div className="mt-1 flex items-center gap-3 pt-4">
                      <span className="h-5 w-1 rounded-full bg-[#F47735]" />
                      <span className="text-sm font-medium text-slate-500">
                        {benefit.note}
                      </span>
                    </div>
                  )}

                  {/* Decorative index */}
                  {!benefit.button && (
                    <span className="absolute right-7 top-7 text-sm font-semibold text-[#102F5C] transition-colors">
                      0{index + 1}
                    </span>
                  )}
                  {benefit.button && (
                    <Link
                      href="/contact/quote"
                      className="relative z-10 mt-10 inline-flex w-fit items-center gap-3 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-[#102F5C] transition-all duration-300 hover:bg-[#102F5C] hover:text-white"
                    >
                      Request a Quote
                      <MoveRight size={18} />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle background decoration */}
      {/* <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full border border-blue-100/70" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full border border-blue-100/70" /> */}
    </section>
  );
}
