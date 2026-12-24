import { services } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function ServicesCard() {
  return (
    <div className="grid grid-cols-1 grid-rows-3 md:grid-cols-3 md:grid-rows-1 h-[90vh] md:h-60 gap-7 md:gap-10 justify-between items-center">
      {services.map((service) => (
        <div className="flex h-full items-end px-4 py-3 relative overflow-hidden rounded-lg">
          <div>
            <Image
              src={service.image}
              alt=""
              fill
              className="object-cover -z-10"
            />
          </div>
          <div className="h-[65%] md:h-32 bottom-0 left-0 z-0 w-full absolute bg-gradient-to-t from-[#071F46] via-[#071F46]/90 to-transparent"></div>
          <div className="flex items-center text-white text-sm z-20">
            <div className="space-y-1">
              <h1 className="text-xl md:text-lg text-white">{service.title}</h1>
              <p className="max-w-[85%]">{service.subHead}</p>
            </div>
            <Link href="" className="">
              <div className="w-8 h-8 bg-navy group border-[2px] border-white rounded-full flex items-center justify-center">
                <ArrowUpRight className="size-4.5 z-20 group-hover:rotate-45 transition-all ease-in-out" />
              </div>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
