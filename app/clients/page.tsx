import type { Metadata } from "next";
import { Banner, Cta } from "@/components/ui";
import { clients } from "@/lib/data";
import Image from "next/image";

export const metadata: Metadata = { title: "Our Clients" };

export default function Clients() {
  return (
    <div className="bg-[#F8F7F7]">
      <Banner
        route="Our Clients"
        title="Trusted by Industry Leaders"
        sub="We are proud to partner with leading companies across India in steel, cement, power and other core industries."
      />
      <section className="sec wrap grid grid-cols-2 md:grid-cols-5">
        <div className="md:col-span-2 h-80 border-r-[3px] border-flame pr-4 flex flex-col justify-center">
          <p className="text-flame uppercase text-base font-medium mb-3">
            OUR ESTEEMED CLIENTS
          </p>
          <h1 className="text-2xl md:text-4xl">
            Long-term partnerships built on trust
          </h1>
          <p className="mt-2 max-w-2xl text-zinc-600">
            Over the years, Gloria Furnaces has had the privilege of working
            with some of the most respected names in the industrial sector. Our
            clients rely on us for quality execution, timely delivery and
            dependable support across their projects.
          </p>
        </div>
        <div className="md:col-span-3 h-80 grid md:grid-cols-4 grid-rows-3 gap-5 pl-5">
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/chw-cp.png"
              alt=""
              className="object-contain"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/calderys-cp.webp"
              alt=""
              className="w-[80%] h-auto"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg">
            <Image src="/cumi-cp.jpg" alt="" className="object-cover" fill />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/encon-cp.jpg"
              alt=""
              className="w-14"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/goodluck-cp.png"
              alt=""
              className="w-[80%] h-auto"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/ifgl-cp.png"
              alt=""
              className="w-[60%] h-auto"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/jspl-cp.webp"
              alt=""
              className="w-[70%] h-auto"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/jsw-cp.webp"
              alt=""
              className="w-[70%] h-auto"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/keramischer-cp.webp"
              alt=""
              className="w-[75%] h-auto"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg flex items-center justify-center">
            <Image
              src="/morgan-cp.png"
              alt=""
              className="w-[75%] h-auto"
              width={100}
              height={100}
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg">
            <Image
              src="/unifrax-cp.webp"
              alt=""
              fill
              className="object-contain"
            />
          </div>
          <div className="relative bg-white border-[2px] border-gray-100 rounded-lg">
            <Image
              src="/wesman-cp.jpg"
              alt=""
              fill
              className="object-contain"
            />
          </div>
        </div>
      </section>
      <Cta
        label="Let's Build a Stronger Partnership"
        subhead="Partner with Gloria Furnaces for your next project to build a strong partnership together."
      />
    </div>
  );
}
