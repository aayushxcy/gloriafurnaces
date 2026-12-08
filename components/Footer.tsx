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
    // <footer className="bg-navy-dark text-slate-200">
    //   <div className="wrap grid gap-8 py-12 md:grid-cols-3">
    //     <div>
    //       <p className="font-head text-2xl font-bold text-white">{site.name}</p>
    //       <p className="mt-2">
    //         Refractory civil work and furnace maintenance across India since{" "}
    //         {site.since}.
    //       </p>
    //       <p className="mt-2">Proprietor: {site.owner}</p>
    //     </div>
    //     <div>
    //       <p className="font-head text-xl font-semibold text-white">
    //         Quick links
    //       </p>
    //       <ul className="mt-2 space-y-1">
    //         {nav.map((n) => (
    //           <li key={n.href}>
    //             <Link href={n.href} className="hover:text-flame">
    //               {n.label}
    //             </Link>
    //           </li>
    //         ))}
    //       </ul>
    //     </div>
    //     <div>
    //       <p className="font-head text-xl font-semibold text-white">
    //         Registered office
    //       </p>
    //       <p className="mt-2">{site.address}</p>
    //       <p className="mt-2">
    //         {site.phone}
    //         <br />
    //         {site.email}
    //       </p>
    //       <p className="mt-2">GST No. {site.gst}</p>
    //     </div>
    //   </div>
    //   <p className="border-t border-white/20 py-4 text-center text-sm">
    //     © {new Date().getFullYear()} {site.name}. All rights reserved.
    //   </p>
    // </footer>
    <footer className="relative isolate flex flex-col">
      <Image
        src={footerImg}
        alt=""
        fill
        className="absolute -z-10 object-cover"
      />
      <div className="relative z-10 grid grid-cols-3 py-16 text-slate-300 wrap">
        <div className="z-10 space-y-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={logo}
              alt=""
              width={100}
              height={100}
              className="w-20 h-auto"
            />
            <h1 className="text-3xl text-white">Gloria Furnaces</h1>
          </Link>
          <div className="px-3 space-y-5">
            <p className="text-base font-medium w-[80%]">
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
              <Link
                href=""
                className="rounded-full border border-zinc-600 hover:bg-zinc-500 transition-all ease-in-out w-8 h-8 flex items-center justify-center"
              >
                <Mail className="size-5 text-white" />
              </Link>
            </div>
          </div>
        </div>
        <div className="col-span-2 grid grid-cols-3 z-10 pt-7">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-white text-xl">Quick Links</h1>
              <div className="w-10 h-[2px] bg-orange-600"></div>
            </div>
            <div className="flex flex-col text-base gap-2">
              <Link href="">Home</Link>
              <Link href="">About Us</Link>
              <Link href="">Our Projects</Link>
              <Link href="">Services</Link>
              <Link href="">Contact Us</Link>
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-white text-xl">Our Services</h1>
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
          <div className="flex flex-col space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-white text-xl">Get In Touch</h1>
              <div className="w-10 h-[2px] bg-orange-600"></div>
            </div>
            <div className="flex flex-col items-start text-base space-y-2">
              <Link href="">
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
      <div className="relative z-10 flex items-center justify-between border-t border-zinc-700 py-2 px-48 text-sm text-slate-300">
        <div className="z-20 flex items-center">
          <CircleLetterC className="size-4" />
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
