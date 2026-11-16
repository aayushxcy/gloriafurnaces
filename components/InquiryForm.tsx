"use client";
import { useState } from "react";
import { furnaces } from "@/lib/data";

type Field = { name: string; label: string; type?: string; required?: boolean; options?: string[]; wide?: boolean };
const fields: Field[] = [
  { name: "name", label: "Full name", required: true }, { name: "designation", label: "Designation" },
  { name: "company", label: "Company", required: true }, { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true }, { name: "location", label: "Site location (city, state)", required: true },
  { name: "furnace", label: "Type of furnace", required: true, options: furnaces },
  { name: "work", label: "Type of work", required: true, options: ["Refractory Civil Work", "Maintenance & Shutdown", "Both"] },
  { name: "start", label: "Expected start date", type: "date" },
  { name: "timeline", label: "Shutdown duration / timeline", required: true },
  { name: "message", label: "Details of the job", type: "textarea", wide: true },
  { name: "file", label: "Drawings or specifications (optional)", type: "file", wide: true },
];
const box = "mt-1 w-full border border-slate-300 bg-white px-3 py-2 focus:border-navy focus:outline-none";

export default function InquiryForm() {
  const [sent, setSent] = useState(false);
  // Frontend only: connect this handler to an API route or email service later.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); setSent(true); };
  if (sent) return <div className="border-l-4 border-flame bg-mist p-6"><p className="font-head text-2xl font-bold text-navy">Inquiry received</p><p className="mt-2">Thank you. We will contact you shortly on the details you gave.</p></div>;
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f.name} className={`block font-semibold ${f.wide ? "sm:col-span-2" : ""}`}>
          {f.label}{f.required && " *"}
          {f.options ? (
            <select name={f.name} required={f.required} defaultValue="" className={box}>
              <option value="" disabled>Select</option>{f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === "textarea" ? (
            <textarea name={f.name} rows={4} className={box} />
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required} className={box} />
          )}
        </label>
      ))}
      <div className="sm:col-span-2"><button type="submit" className="btn">Submit Inquiry</button></div>
    </form>
  );
}
