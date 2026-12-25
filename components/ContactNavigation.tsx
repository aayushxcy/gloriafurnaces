"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MailQuestionMark, NotepadText } from "lucide-react";

export default function ContactNavigation() {
  const pathname = usePathname();
  const isQuote = pathname === "/contact/quote";

  return (
    <div className="relative isolate grid grid-cols-2 rounded-lg bg-[#F8F7F7] p-1.5 md:rounded-none md:p-0">
      {/* Sliding indicator */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1.5 top-1.5 bottom-1.5
          w-[calc(50%_-_6px)]
          rounded-lg bg-flame

          transition-transform duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          will-change-transform

          md:left-0 md:top-0 md:bottom-0
          md:w-1/2 md:rounded-none
        "
        style={{
          transform: isQuote ? "translateX(100%)" : "translateX(0)",
        }}
      />

      {/* General Enquiry */}
      <Link
        href="/contact/enquiry"
        className={`
          relative z-10 flex items-center justify-center gap-2
          rounded-lg px-2 py-2 text-sm font-medium
          transition-colors duration-300
          md:rounded-none md:px-5 md:py-2.5 md:text-lg md:font-semibold
          ${!isQuote ? "text-white" : "text-gray-800"}
        `}
      >
        <MailQuestionMark className="hidden size-5 md:block" />
        General Enquiry
      </Link>

      {/* Request a Quote */}
      <Link
        href="/contact/quote"
        className={`
          relative z-10 flex items-center justify-center gap-2
          rounded-lg px-2 py-2 text-sm font-medium
          transition-colors duration-300
          md:rounded-none md:px-5 md:py-2.5 md:text-lg md:font-semibold
          ${isQuote ? "text-white" : "text-gray-800"}
        `}
      >
        <NotepadText className="hidden size-5 md:block" />
        Request a Quote
      </Link>
    </div>
  );
}
