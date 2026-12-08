import Link from "next/link";
import { nav, site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-200">
      <div className="wrap grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-head text-2xl font-bold text-white">{site.name}</p>
          <p className="mt-2">
            Refractory civil work and furnace maintenance across India since{" "}
            {site.since}.
          </p>
          <p className="mt-2">Proprietor: {site.owner}</p>
        </div>
        <div>
          <p className="font-head text-xl font-semibold text-white">
            Quick links
          </p>
          <ul className="mt-2 space-y-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-flame">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-head text-xl font-semibold text-white">
            Registered office
          </p>
          <p className="mt-2">{site.address}</p>
          <p className="mt-2">
            {site.phone}
            <br />
            {site.email}
          </p>
          <p className="mt-2">GST No. {site.gst}</p>
        </div>
      </div>
      <p className="border-t border-white/20 py-4 text-center text-sm">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
