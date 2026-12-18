"use client";
import { MailQuestionMark, NotepadText, Send } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

export default function page() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileError, setFileError] = useState("");
  const pathName = usePathname();
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    setFileError("");

    if (!file) return;

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setFileError("Only PDF, JPG and PNG files are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setFileError("File size must not exceed 10MB.");
      e.target.value = "";
    }
  };

  const inputClass =
    "w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 hover:border-neutral-400 focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10";
  const labelClass = "mb-2 block text-sm font-medium text-neutral-800";
  const selectClass = `${inputClass} cursor-pointer`;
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
        <h1 className="text-2xl">Request a Quote for Your Project</h1>
        <p className="text-base text-gray-600 w-[80%] leading-snug mt-1">
          Tell us about your furnace construction, relining or maintenance
          requirement. We'll get back to you with a detailed response.
        </p>
      </div>
      <div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className={labelClass}>
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your name"
                autoComplete="name"
                required
                maxLength={100}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="designation" className={labelClass}>
                Designation <span className="text-red-500">*</span>
              </label>

              <input
                id="designation"
                name="designation"
                type="text"
                placeholder="Enter your designation"
                required
                maxLength={100}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className={labelClass}>
                Company Name <span className="text-red-500">*</span>
              </label>

              <input
                id="company"
                name="company"
                type="text"
                placeholder="Enter your company name"
                autoComplete="organization"
                required
                maxLength={150}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email <span className="text-red-500">*</span>
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                autoComplete="email"
                required
                maxLength={254}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                autoComplete="tel"
                required
                maxLength={20}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="siteLocation" className={labelClass}>
                Site Location (City, State){" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="siteLocation"
                name="siteLocation"
                type="text"
                placeholder="Enter city and state"
                required
                maxLength={150}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="furnaceType" className={labelClass}>
                Furnace Type <span className="text-red-500">*</span>
              </label>

              <select
                id="furnaceType"
                name="furnaceType"
                required
                defaultValue=""
                className={selectClass}
              >
                <option value="" disabled>
                  Select Furnace Type
                </option>

                <option value="induction-furnace">Induction Furnace</option>

                <option value="electric-arc-furnace">
                  Electric Arc Furnace
                </option>

                <option value="reheating-furnace">Reheating Furnace</option>

                <option value="rotary-furnace">Rotary Furnace</option>

                <option value="cupola-furnace">Cupola Furnace</option>

                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="workType" className={labelClass}>
                Type of Work <span className="text-red-500">*</span>
              </label>

              <select
                id="workType"
                name="workType"
                required
                defaultValue=""
                className={selectClass}
              >
                <option value="" disabled>
                  Select Type of Work
                </option>

                <option value="furnace-construction">
                  Furnace Construction
                </option>

                <option value="furnace-relining">Furnace Relining</option>

                <option value="maintenance">Maintenance</option>

                <option value="shutdown-repair">Shutdown & Repair</option>

                <option value="refractory-work">Refractory Work</option>

                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="startDate" className={labelClass}>
                Expected Start Date
              </label>

              <input
                id="startDate"
                name="startDate"
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                className={`${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="duration" className={labelClass}>
                Shutdown Duration / Timeline{" "}
                <span className="text-red-500">*</span>
              </label>
              <select
                id="duration"
                name="duration"
                required
                defaultValue=""
                className={`${selectClass}`}
              >
                <option value="" disabled>
                  Select Duration
                </option>
                <option value="less-than-1-week">Less than 1 week</option>
                <option value="1-2-weeks">1-2 weeks</option>
                <option value="2-4-weeks">2-4 weeks</option>
                <option value="1-3-months">1-3 months</option>
                <option value="more-than-3-months">More than 3 months</option>
                <option value="flexible">Flexible / To be discussed</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="projectDetails" className={labelClass}>
              Project Details <span className="text-red-500">*</span>
            </label>

            <textarea
              id="projectDetails"
              name="projectDetails"
              rows={4}
              placeholder="Please provide more details about your project..."
              required
              maxLength={5000}
              className={`${inputClass} min-h-28 resize-y`}
            />
          </div>

          <div>
            <label htmlFor="drawings" className={labelClass}>
              Upload Drawings / Specifications{" "}
              <span className="text-neutral-500 font-normal">(Optional)</span>
            </label>

            <input
              id="drawings"
              name="drawings"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              onChange={handleFileChange}
              className={`${inputClass} cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-neutral-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-neutral-800`}
            />

            <div className="mt-1 flex justify-between gap-2">
              <p className="text-xs text-neutral-500">PDF, JPG, PNG</p>

              <p className="text-xs text-neutral-500">Max 10MB</p>
            </div>

            {fileError && (
              <p className="mt-1 text-sm text-red-500">{fileError}</p>
            )}
          </div>

          <div className="flex flex-col items-start gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex items-center justify-center gap-3 rounded-lg bg-navy-dark px-5 py-3 font-medium text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="size-5 transition-transform group-hover:translate-x-1" />

              <span>{isSubmitting ? "Submitting..." : "Submit Request"}</span>
            </button>
            <p className="text-xs text-neutral-500">
              By submitting this form, you agree to be contacted regarding your
              project enquiry.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
