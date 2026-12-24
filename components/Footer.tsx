import Link from "next/link";
import { nav, site } from "@/lib/data";
import Image from "next/image";
import logo from "@/public/logo.svg";
import linkedin from "@/public/linkedin.svg";
import mail from "@/public/mail.svg";
import { CircleLetterC, Mail } from "lucide-react";
import footerImg from "@/public/footerBg.png";
import heart from "@/public/heart.svg";

export default function Footer() {
  return (
    <footer className="relative isolate flex flex-col">
      <Image
        src={footerImg}
        alt=""
        fill
        className="absolute -z-10 object-cover"
      />
      <div className="relative z-10 grid md:grid-cols-3 px-6 md:px-0 py-10 md:py-16 text-slate-300 wrap">
        <div className="z-10 space-y-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={logo}
              alt=""
              width={100}
              height={100}
              className="w-16 md:w-20 h-auto"
            />
            <h1 className="text-2xl md:text-3xl text-white">Gloria Furnaces</h1>
          </Link>
          <div className="md:px-3 space-y-4 md:space-y-5">
            <p className="text-sm md:text-base font-medium md:w-[80%]">
              Delivering reliable industrial solutions through furnace
              construction, refractory work and maintenance since 2009.
            </p>
            <div className="w-20 h-[2px] bg-orange-600"></div>
            <div className="flex items-center gap-5 pl-1">
              <Link
                href=""
                className="rounded-full border border-zinc-600 hover:bg-zinc-500 transition-all ease-in-out w-8 h-8 flex items-center justify-center"
              >
                <Image src={linkedin} alt="" className="w-5 h-5" />
              </Link>
              <a
                type="mail"
                href="mailto:gloriafurnaces@gmail.com"
                className="rounded-full border border-zinc-600 hover:bg-zinc-500 transition-all ease-in-out w-8 h-8 flex items-center justify-center"
              >
                <Mail className="size-5 text-white" />
              </a>
            </div>
          </div>
        </div>
        <div className="col-span-2 grid grid-cols-2 md:grid-cols-3 z-10 pt-7">
          <div className="space-y-4">
            <div className="space-y-2.5 md:space-y-1.5">
              <h1 className="text-white md:text-xl tracking-wide">
                Quick Links
              </h1>
              <div className="w-10 h-[2px] bg-orange-600"></div>
            </div>
            <div className="flex flex-col text-base gap-2">
              <Link href="/">Home</Link>
              <Link href="/about">About Us</Link>
              <Link href="/projects">Our Projects</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact/enquiry">Contact Us</Link>
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2.5 md:space-y-1.5">
              <h1 className="text-white md:text-xl tracking-wide">
                Our Services
              </h1>
              <div className="w-10 h-[2px] bg-orange-600"></div>
            </div>
            <div className="flex flex-col gap-2 text-base">
              <Link href="">Furnace Construction</Link>
              <Link href="">Refractory Civil Work</Link>
              <Link href="">Furnace Maintenance</Link>
              <Link href="">Shutdown Support</Link>
              <Link href="">Industrial Manpower</Link>
            </div>
          </div>
          <div className="flex flex-col space-y-4 col-span-2 md:col-span-1 mt-5 md:mt-0">
            <div className="space-y-2.5 md:space-y-1.5">
              <h1 className="text-white md:text-xl tracking-wide">
                Get In Touch
              </h1>
              <div className="w-10 h-[2px] bg-orange-600"></div>
            </div>
            <div className="flex flex-col items-start text-base space-y-2">
              <Link href="" className="sm:hidden">
                Near Om Gurukul Vidhyalay, Vikas Nagar, Gudhiyari, Raipur -
                492001
              </Link>
              <Link href="" className="sm:block hidden">
                Near Om Gurukul Vidhyalay, <br /> Vikas Nagar, Gudhiyari, <br />
                Raipur - 492001
              </Link>
              <Link href="">+91 97705 65248, 95890 65444</Link>
              <Link href="">gloriafurnaces@gmail.com</Link>
            </div>
          </div>
        </div>
      </div>
      {/* below line */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between border-t border-zinc-700 py-2 md:px-48 px-6 text-xs md:text-sm text-slate-300">
        <div className="z-20 flex items-center gap-1">
          <CircleLetterC className="size-3" />
          <p className="z-20">2025 Gloria Furnaces. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-1">
          Made with 🤍 by
          <Link href="" className="underline z-20 font-medium">
            Aayush Chaudhary
          </Link>
        </div>
      </div>
    </footer>
  );
}
