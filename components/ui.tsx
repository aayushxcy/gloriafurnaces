import Image from "next/image";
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

export function Placeholder({
  label,
  className = "",
  src,
}: {
  label: string;
  className?: string;
  src: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={label}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

export function Cta() {
  return (
    <section className="bg-flame">
      <div className="wrap flex flex-col items-start justify-between gap-4 py-10 md:flex-row md:items-center">
        <h2 className="text-4xl leading-relaxed text-white">
          Planning a relining or shutdown? <br /> Tell us your requirement.
        </h2>
        <div className="space-x-5">
          <Link
            href="/contact"
            className="bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-dark rounded-lg"
          >
            Request a Quote
          </Link>
          <Link
            href="/contact"
            className="bg-white px-6 py-3 font-semibold text-navy hover:bg-zinc-200 rounded-lg"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
