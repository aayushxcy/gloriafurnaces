"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top-0 z-40 bg-white shadow-sm">
      <div className="hidden bg-[#071A3A] text-sm text-white sm:block">
        <div className="wrap flex justify-between py-2">
          <span>Raipur, Chhattisgarh | Serving Pan-India</span>
          <span>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a> |{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        </div>
      </div>
      <div className="wrap flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Gloria Furnaces logo"
            width={52}
            height={52}
            priority
          />
          <span className="font-head text-2xl font-bold text-navy">
            Gloria Furnaces
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.slice(0, -1).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="font-semibold text-ink hover:text-flame text-base"
            >
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn !py-2.5 text-base rounded-lg">
            Request a Quote
          </Link>
        </nav>
        <button
          className="border border-navy px-3 py-1 font-semibold text-navy lg:hidden"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav className="border-t bg-white lg:hidden">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="wrap block border-b py-3 font-semibold text-navy"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
