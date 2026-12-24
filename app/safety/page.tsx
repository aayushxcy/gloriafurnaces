import type { Metadata } from "next";
import { Banner, Cta } from "@/components/ui";
import { safety } from "@/lib/data";

export const metadata: Metadata = { title: "Safety & Compliance" };

export default function Safety() {
  return (
    <>
      <Banner
        route="OUR COMMITMENT"
        title="Safety First. Always."
        sub="At Gloria Furnaces, safety is not just a policy -
            it's a way of working. We are committed to providing
            a safe working environment for our people, clients
            and every site we operate on."
      />
      <section className="sec wrap grid grid-cols-3 items-center">
        <div className="pr-10 border-r-[3px] border-flame">
          <p className="text-flame uppercase text-base font-medium mb-2">
            Our safety policy
          </p>
          <h2 className="text-3xl">Zero Harm. Always.</h2>
          <p className="mt-3 max-w-3xl">
            Gloria Furnaces will not put speed or cost above the safety of its
            people. Every worker is briefed, equipped and supervised, and any
            unsafe condition stops the job until it is fixed.
          </p>
        </div>
        <div className="mt-8 grid col-span-2 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 pl-10">
          {safety.map((s) => (
            <div
              key={s.t}
              className="bg-white border-[2px] border-gray-100 p-5 text-center flex flex-col items-center gap-2 rounded-lg"
            >
              <s.i className="size-9 text-flame " />
              <div>
                <h3 className="text-xl leading-6">{s.t}</h3>
                <p className="mt-1 text-base leading-tight">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Cta
        className=""
        label="Partner with Gloria Furnaces"
        subhead="for safe, reliable and quality execution."
      />
    </>
  );
}
