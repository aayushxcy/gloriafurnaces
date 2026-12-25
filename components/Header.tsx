"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { nav } from "@/lib/data";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathName = usePathname();
  const isActive = (path: string) => pathName === path;

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-40 bg-[#F8F7F7] shadow-sm">
      {open && (
        <div className="w-full fixed h-screen z-0 bg-white/10 backdrop-blur-[1px]"></div>
      )}
      {open && (
        <div
          className="fixed inset-0 z-0 bg-[#071a3a6d]"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
      <div className="wrap z-20 relative flex items-center justify-between py-3 px-4 bg-[#F8F7F7]">
        <Link href="/" className="flex items-center gap-1 md:gap-3">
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
          type="button"
          className="px-1 py-1 font-semibold text-navy lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>
      <nav
        aria-hidden={!open}
        inert={!open}
        className={`
          absolute left-0 top-full z-50 w-full
          origin-top border-t border-gray-200 px-5 pb-5
        bg-[#F8F7F7] shadow-lg lg:hidden
          transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${
            open
              ? "translate-y-0 scale-y-100 opacity-100"
              : "-translate-y-3 scale-y-95 opacity-0 pointer-events-none"
          }
        `}
      >
        {nav.map((n, i) => (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="wrap flex items-center justify-between border-b border-gray-100 py-3.5 font-semibold text-navy hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm text-flame">0{i + 1}</span> {n.label}
            </div>
            <span>
              <ArrowUpRight className="size-4 text-flame" />
            </span>
          </Link>
        ))}

        <div className="wrap mt-5 pt-3 pb-4 px-4 rounded-xl text-white bg-flame">
          <p>Have a Project in mind?</p>
          <p className="text-sm font-normal leading-tight">
            Let's discuss your requirement
          </p>
          <Link
            href="/contact/quote"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="btn block mt-3 rounded-lg text-center bg-white text-navy-dark"
          >
            Request a Quote
          </Link>
        </div>
      </nav>
    </header>
  );
}
