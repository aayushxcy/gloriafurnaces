import { Banner } from "@/components/ui";
import { ChevronRight, MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <div>
      <Banner
        title="End to End Furnace Construction Solution"
        sub="From concept to commissioning, we design and build high-performance industrial furnaces that deliver reliability, efficiency and long-term value."
        route="Furnace Construction"
      />
      <section className="sec wrap space-y-8">
        <div className="space-y-5">
          <div className="space-y-1">
            <p className="text-flame uppercase text-base font-medium">
              Our Expertise
            </p>
            <h2 className="text-3xl">Furnace Types We Work On</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-5 items-center text-zinc-600">
            <div className="relative h-36 rounded-lg overflow-hidden flex items-end">
              <Image
                src="/project12.png"
                alt=""
                fill
                className="object-cover"
              />
              <div className="z-20 relative bg-navy-dark w-full py-1 text-base font-medium text-white text-center">
                Reheating Furnaces
              </div>
            </div>
            <div className="relative h-36 rounded-lg overflow-hidden flex items-end">
              <Image
                src="/project11.webp"
                alt=""
                fill
                className="object-cover"
              />
              <div className="z-20 relative bg-navy-dark w-full py-1 text-base font-medium text-white text-center">
                Induction Furnaces
              </div>
            </div>
            <div className="relative h-36 rounded-lg overflow-hidden flex items-end">
              <Image
                src="/projectspage.png"
                alt=""
                fill
                className="object-cover"
              />
              <div className="z-20 relative bg-navy-dark w-full py-1 text-base font-medium text-white text-center">
                Line Kilns
              </div>
            </div>
            <div className="relative h-36 rounded-lg overflow-hidden flex items-end">
              <Image src="/after.png" alt="" fill className="object-cover" />
              <div className="z-20 relative bg-navy-dark w-full py-1 text-base font-medium text-white text-center">
                Tunnel Kilns
              </div>
            </div>
            <div className="relative h-36 rounded-lg overflow-hidden flex items-end">
              <Image
                src="/completedProject3.png"
                alt=""
                fill
                className="object-cover"
              />
              <div className="z-20 relative bg-navy-dark w-full py-1 text-base font-medium text-white text-center">
                Other Industrial Furnace
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap grid md:grid-cols-3 w-full">
          <div className="space-y-1 pr-10">
            <div className="w-16 h-[2px] bg-flame"></div>
            <h2 className="text-3xl">What Our Construction Scope Covers</h2>
            <p className="leading-snug text-gray-600">
              From foundation to finishing, we handle complete construction and
              refractory work with precision.
            </p>
            <Link
              href="/contact/enquiry"
              className="text-base bg-flame py-3 px-7 mt-3 rounded-lg text-white font-medium"
            >
              Discuss Scopes
            </Link>
          </div>
          <div className="w-full col-span-2 flex items-center justify-center">
            <ul className="grid grid-cols-2 list-disc list-inside gap-y-2 text-flame font-medium">
              <li>Civil Construction & Foundations</li>
              <li>Furnace Shell & Structural Construction</li>
              <li>Fabrication & Installation</li>
              <li>Refractory Brick Lining</li>
              <li>Insulation Lining</li>
              <li>Castable Installation & Gunning</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-[#000F25] text-white grid md:grid-cols-5">
        <div className="relative h-auto col-span-2">
          <Image
            src="/drawings-stack.svg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="col-span-3 md:pl-20 text-base space-y-3 py-10 pr-44">
          <h1 className="text-white text-2xl">
            Execution Based on Your Drawings
          </h1>
          <div className="h-[2px] w-20 bg-flame"></div>
          <p className="md:w-[85%] leading-snug">
            We work from client-provided drawings and project specifications.
            Our team undertakes the agreed construction and refractory scope
            through workforce deployment and on-site execution.
          </p>
          <div className="grid md:grid-cols-4 pt-2 gap-10">
            <div className="space-y-3">
              <div className="flex items-center gap-5">
                <div className="bg-flame rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                  1
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-[2px] bg-white"></div>
                  <ChevronRight className="size-5 -ml-3" />
                </div>
              </div>
              <div className="text-sm">Review Client Drawings & Scope</div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-5">
                <div className="bg-flame rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                  2
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-[2px] bg-white"></div>
                  <ChevronRight className="size-5 -ml-3" />
                </div>
              </div>
              <div className="text-sm">
                Plan Site Work <br /> & Resources
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-5">
                <div className="bg-flame rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                  3
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-[2px] bg-white"></div>
                  <ChevronRight className="size-5 -ml-3" />
                </div>
              </div>
              <div className="text-sm">Inapect Completed Scope & Handover</div>
            </div>
            <div className="space-y-3">
              <div className="bg-flame rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                4
              </div>
              <div className="text-sm">Mobllise Workforce & Execute</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
