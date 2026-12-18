"use client";
import { MailQuestionMark, NotepadText, Send } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

export default function page() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pathName = usePathname();
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 hover:border-neutral-400 focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";
  const labelClass = "mb-2 block text-sm font-medium text-neutral-800";
  return (
    <div className="px-5 py-4 rounded-lg shadow-xl bg-white space-y-3">
      <div className="flex gap-10">
        <Link
          href="/contact/enquiry"
          className={`${pathName === "/contact/enquiry" ? "bg-flame text-white" : "bg-[#F8F7F7]"} flex items-center gap-2 text-lg font-semibold px-5 py-2.5 rounded-lg`}
        >
          <MailQuestionMark className="size-6" /> General Enquiry
        </Link>
        <Link
          href="/contact/quote"
          className={`${pathName === "/contact/quote" ? "bg-flame text-white" : "bg-[#F8F7F7]"} flex items-center gap-2 text-lg font-semibold px-5 py-2.5 rounded-lg`}
        >
          <NotepadText className="size-6" /> Request a Quote
        </Link>
      </div>
      <div>
        <h1 className="text-2xl">Send us a Message</h1>
        <p className="text-base text-gray-600">
          Fill the form below and we'll get back to you soon.
        </p>
      </div>
      <div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="John Smith"
              autoComplete="name"
              required
              maxLength={100}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@company.com"
                autoComplete="email"
                required
                maxLength={254}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 98765 43210"
                autoComplete="tel"
                required
                maxLength={20}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="company" className={labelClass}>
              Company Name
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Your company name"
              autoComplete="organization"
              maxLength={150}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Your Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us how we can help..."
              required
              maxLength={5000}
              className={`${inputClass} resize-y min-h-32`}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group flex gap-3 items-center justify-between rounded-lg bg-navy-dark px-5 py-3 font-medium text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="size-5 transition-transform group-hover:translate-x-1" />{" "}
            <span>{isSubmitting ? "Sending..." : "Send message"}</span>
          </button>

          <p className="text-xs text-neutral-500">
            By submitting this form, you agree to be contacted regarding your
            enquiry.
          </p>
        </form>
      </div>
    </div>
  );
}
