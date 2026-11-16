import type { Metadata } from "next";
import { Banner, Cta } from "@/components/ui";
import { clients } from "@/lib/data";

export const metadata: Metadata = { title: "Our Clients" };

export default function Clients() {
  return (
    <>
      <Banner title="Our clients" sub="Companies that call us back for their furnace work." />
      <section className="sec wrap grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {clients.map((c) => (<p key={c} className="flex h-24 items-center justify-center border border-slate-300 p-3 text-center font-head text-xl font-semibold text-navy">{c}</p>))}
      </section>
      <Cta />
    </>
  );
}
