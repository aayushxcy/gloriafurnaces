import {
  ShieldCheck,
  HardHat,
  Truck,
  Timer,
  ClipboardCheck,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type Benefit = {
  title: string;
  description: string;
  note?: string;
  icon: LucideIcon;
};

const benefits: Benefit[] = [
  {
    title: "Checked at every stage",
    description:
      "Correct materials, correct method, with inspection before each lining stage is closed.",
    note: "Quality checks at every stage",
    icon: ShieldCheck,
  },
  {
    title: "Our own skilled crews",
    description:
      "Masons, fitters and welders working under experienced site supervisors.",
    note: "Experienced in-house teams",
    icon: HardHat,
  },
  {
    title: "Pan-India mobilisation",
    description:
      "Crews and equipment dispatched to industrial plants across India.",
    note: "Nationwide project support",
    icon: Truck,
  },
  {
    title: "Inside the shutdown window",
    description:
      "Jobs planned backwards from your restart date and completed within the agreed window.",
    note: "Planned around your schedule",
    icon: Timer,
  },
  {
    title: "Safety on every job",
    description:
      "Site safety rules, PPE and permit procedures followed from mobilisation to handover.",
    note: "Safety-focused execution",
    icon: ClipboardCheck,
  },
];

export default function WhyGloria() {
  return (
    <section
      id="why-gloria"
      className="relative overflow-hidden bg-[#071A3A] px-5 py-20 sm:px-8 lg:px-12 lg:py-15"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-4xl text-center lg:mb-16"></div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="group relative flex flex-col rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-slate-900/5 sm:p-8"
              >
                {/* Icon */}
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#E96828] transition-colors duration-300 group-hover:bg-[#E96828] group-hover:text-white">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold tracking-tight text-[#102F5C] sm:text-2xl">
                  {benefit.title}
                </h3>

                <p className="mt-1 text-[15px] leading-normal text-slate-600">
                  {benefit.description}
                </p>

                {/* Supporting note */}
                {benefit.note && (
                  <div className="mt-auto flex items-center gap-3 pt-4">
                    <span className="h-5 w-1 rounded-full bg-[#F47735]" />
                    <span className="text-sm font-medium text-slate-500">
                      {benefit.note}
                    </span>
                  </div>
                )}

                {/* Decorative index */}
                <span className="absolute right-7 top-7 text-sm font-semibold text-slate-200 transition-colors group-hover:text-orange-200">
                  0{index + 1}
                </span>
              </article>
            );
          })}

          {/* CTA Card */}
          <div className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#E96828] p-7 text-white shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-orange-900/15 sm:p-8">
            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-24 -right-10 h-64 w-64 rounded-full border-[35px] border-white/10" />

            <div className="relative z-10">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/10">
                <ArrowUpRight size={26} />
              </div>

              <h3 className="max-w-xs text-2xl font-bold leading-tight sm:text-3xl">
                Planning a shutdown?
              </h3>

              <p className="mt-4 max-w-sm text-[15px] leading-7 text-white/90">
                Tell us about your furnace requirements. Our team will help you
                plan the next steps.
              </p>
            </div>

            <a
              href="#contact"
              className="relative z-10 mt-8 inline-flex w-fit items-center gap-3 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-[#102F5C] transition-all duration-300 hover:bg-[#102F5C] hover:text-white"
            >
              Request a Quote
              <MoveRight size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full border border-blue-100/70" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full border border-blue-100/70" />
    </section>
  );
}
