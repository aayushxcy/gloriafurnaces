import Image from "next/image";
import Link from "next/link";

export function Banner({
  title,
  sub,
  route,
}: {
  title: string;
  sub?: string;
  route: string;
}) {
  return (
    <section className="border-b-4 border-flame bg-[#000F25]">
      <div className="wrap py-12 space-y-3">
        <p className="text-flame uppercase text-base font-medium">{route}</p>
        <h1 className="text-4xl text-white md:text-5xl md:max-w-lg">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-zinc-300">{sub}</p>}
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
    <div>
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={label} fill className="object-cover bg-navy" />
      </div>
      <p className="text-sm font-medium text-navy mt-1 text-end">{label}</p>
    </div>
  );
}

export function Cta({
  label,
  subhead = "",
  className = "",
}: {
  label: string;
  subhead: string;
  className: string;
}) {
  return (
    <section className={`bg-flame ${className}`}>
      <div className="wrap flex flex-col items-start justify-between gap-4 py-10 md:flex-row md:items-center">
        <div>
          <h2 className="text-4xl md:max-w-md leading-relaxed text-white">
            {label}
          </h2>
          <p className="text-white">{subhead}</p>
        </div>
        <div className="space-x-5">
          <Link
            href="/contact/quote"
            className="bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-dark rounded-lg"
          >
            Request a Quote
          </Link>
          <Link
            href="/contact/enquiry"
            className="bg-white px-6 py-3 font-semibold text-navy hover:bg-zinc-200 rounded-lg"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
