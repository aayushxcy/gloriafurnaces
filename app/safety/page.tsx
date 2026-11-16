import type { Metadata } from "next";
import { Banner, Cta } from "@/components/ui";
import { safety } from "@/lib/data";

export const metadata: Metadata = { title: "Safety & Compliance" };

export default function Safety() {
  return (
    <>
      <Banner title="Safety and compliance" sub="Furnace work is hazardous. We plan every job so that people stay safe." />
      <section className="sec wrap">
        <h2 className="text-3xl">Our safety policy</h2>
        <p className="mt-3 max-w-3xl">Gloria Furnaces will not put speed or cost above the safety of its people. Every worker is briefed, equipped and supervised, and any unsafe condition stops the job until it is fixed.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {safety.map((s) => (<div key={s.t} className="border-t-4 border-flame bg-mist p-5"><h3 className="text-xl">{s.t}</h3><p className="mt-1 text-base">{s.d}</p></div>))}
        </div>
      </section>
      <Cta />
    </>
  );
}
