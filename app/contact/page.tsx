import type { Metadata } from "next";
import { Banner, Placeholder } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: "Contact / Request a Quote" };

export default function Contact() {
  return (
    <>
      <Banner
        title="Request a quote"
        sub="Tell us about your furnace and the job. We will reply with the next steps."
      />
      <section className="sec wrap grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <InquiryForm />
        </div>
        <aside className="space-y-4">
          <div className="border-l-4 border-flame bg-mist p-5">
            <h2 className="text-2xl">Gloria Furnaces</h2>
            <p className="mt-2">{site.address}</p>
            <p className="mt-2">
              Phone: {site.phone}
              <br />
              Email: {site.email}
            </p>
          </div>
          {/* <Placeholder label="Map" className="h-56" /> */}
        </aside>
      </section>
    </>
  );
}
