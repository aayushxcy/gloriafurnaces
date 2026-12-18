import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import "../app/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const head = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-head",
});
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: {
    default:
      "Gloria Furnaces | Refractory Work and Furnace Maintenance, Raipur",
    template: "%s | Gloria Furnaces",
  },
  description:
    "Refractory civil work and furnace maintenance and shutdown jobs across India since 2009. Based in Raipur, Chhattisgarh.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body className="bg-[#F8F7F7]">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
