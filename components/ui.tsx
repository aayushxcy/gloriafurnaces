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
    <section className="border-b-4 border-flame bg-[#000F25] px-6 md:px-0">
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
      <div className="wrap flex flex-col items-start justify-between gap-7 md:gap-4 py-10 md:flex-row md:items-center">
        <div className="px-6 md:px-0 space-y-1 md:space-y-0">
          <h2 className="text-3xl md:text-4xl md:max-w-md md:leading-relaxed text-white">
            {label}
          </h2>
          <p className="text-white text-base">{subhead}</p>
        </div>
        <div className="space-x-3 md:space-x-5 px-6 md:px-0 text-base md:text-lg">
          <Link
            href="/contact/quote"
            className="bg-navy px-4 md:px-6 py-3 font-semibold text-white hover:bg-navy-dark rounded-lg"
          >
            Request a Quote
          </Link>
          <Link
            href="/contact/enquiry"
            className="bg-white px-4 md:px-6 py-3 font-semibold text-navy hover:bg-zinc-200 rounded-lg"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
