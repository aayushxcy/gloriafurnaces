import Link from "next/link";

export function Banner({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="border-b-4 border-flame bg-navy">
      <div className="wrap py-12">
        <h1 className="text-4xl text-white md:text-5xl">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-slate-200">{sub}</p>}
      </div>
    </section>
  );
}

export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return <div role="img" aria-label={label} className={`flex items-center justify-center bg-slate-200 text-sm text-slate-500 ${className}`}>{label}</div>;
}

export function Cta() {
  return (
    <section className="bg-flame">
      <div className="wrap flex flex-col items-start justify-between gap-4 py-10 md:flex-row md:items-center">
        <h2 className="text-3xl text-white">Planning a relining or shutdown? Tell us your requirement.</h2>
        <Link href="/contact" className="bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-dark">Request a Quote</Link>
      </div>
    </section>
  );
}
