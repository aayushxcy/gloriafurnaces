"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/data";
import { usePathname } from "next/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathName = usePathname();
  const isActive = (path: string) => pathName === path;

  return (
    <header className="top-0 z-40 bg-[#F8F7F7] shadow-sm">
      <div className="hidden bg-[#071A3A] text-sm text-white sm:block">
        <div className="wrap flex justify-between py-2">
          <span>Raipur, Chhattisgarh | Serving Pan-India</span>
          <span>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>+91 97705 65248</a>{" "}
            | <a href={`mailto:${site.email}`}>gloriafurnaces@gmail.com</a>
          </span>
        </div>
      </div>
      <div className="wrap flex items-center justify-between py-3 bg-[#F8F7F7]">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.svg"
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
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`font-semibold hover:text-flame text-base ${isActive(n.href) ? "text-flame" : "text-ink"}`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/contact/quote"
            className="btn !py-2.5 text-base rounded-lg"
          >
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
