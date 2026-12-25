import { Banner, Cta } from "@/components/ui";
import { Mail, MapIcon, MapPin, PhoneCall } from "lucide-react";
import Image from "next/image";

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="bg-[#F8F7F7]">
        <Banner
          route="Our Clients"
          title="Trusted by Industry Leaders"
          sub="We are proud to partner with leading companies across India in steel, cement, power and other core industries."
        />
        <div className="grid md:grid-cols-3 wrap gap-10 py-10">
          <div className="hidden md:block relative min-h-[80vh] space-y-5 rounded-xl overflow-hidden px-7 py-5">
            <div className="absolute z-10 inset-0 bg-gradient-to-b from-[#061B38] via-[#061B38]/90 via-50% to-transparent to-90%" />
            <Image
              src="/contact-card-bg.png"
              alt=""
              fill
              className="object-cover z-0"
            />
            <div className="z-20 relative">
              <p className="text-flame uppercase text-base font-medium">
                CONTACT US
              </p>
              <h1 className="text-2xl text-white md:text-3xl md:max-w-lg">
                We're here to help
              </h1>
              <p className="mt-1 max-w-2xl text-gray-300 text-base">
                Reach out to us for any enquiry, project discussion, or support.
                We'll get back to you at the earliest.
              </p>
            </div>
            <div className="z-20 relative text-white text-base space-y-3">
              <span className="flex items-center gap-3">
                <PhoneCall className="size-5 text-flame" />
                <span className="space-x-2">
                  <a href="tel:+919770565248">+91 97705 65248</a>,
                  <a href="tel:+919589065444">+91 95890 65444</a>
                </span>
              </span>
              <span className="flex items-center gap-3">
                <Mail className="size-5 text-flame" />
                <a type="mail" href="mailto:gloriafurnaces@gmail.com">
                  gloriafurnaces@gmail.com
                </a>
              </span>
              <span className="flex items-start gap-3">
                <MapPin className="size-5 text-flame" />
                <p className="w-[80%]">
                  Near Om Gurukul Vidhyalay, Vikas Nagar, Gudhiyari, Raipur -
                  492001, Chhattisgarh
                </p>
              </span>
            </div>
          </div>
          <div className="col-span-2 px-6 md:px-0">{children}</div>
        </div>
        <Cta
          className=""
          label="Need a quick response?"
          subhead="Call us or fill the form - our team will be happy to assist you."
        />
      </div>
    </>
  );
}
