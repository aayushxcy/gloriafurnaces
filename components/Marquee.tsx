"use client";

import { motion, useReducedMotion } from "motion/react";
import { ClientLogoMarqueeProps } from "@/lib/data";

export default function ClientLogoMarquee({
  clients,
  direction = "left",
  duration = 30,
  className = "",
}: ClientLogoMarqueeProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!clients.length) return null;

  // Duplicate logos for a seamless loop
  const duplicatedClients = [...clients, ...clients];

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* Optional gradient edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-32" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-32" />

      <motion.div
        className="flex items-center w-max gap-5 md:gap-20"
        animate={
          shouldReduceMotion
            ? { x: 0 }
            : {
                x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
              }
        }
        transition={{
          duration: shouldReduceMotion ? 0 : duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
        whileHover={
          shouldReduceMotion ? undefined : { transition: { duration: 0 } }
        }
      >
        {duplicatedClients.map((client, index) => (
          <div
            key={`${client.name}-${index}`}
            className={`flex shrink-0 items-center justify-center px-4 ${client.name === "Unifrax" ? "scale-125" : ""} ${client.name === "JSW" ? "h-12" : "h-20 w-40"} ${client.name === "IFGL" ? "scale-75" : ""} ${client.name === "Encon" ? "scale-75" : ""}`}
          >
            <img
              src={client.logo}
              alt={client.name}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-contain opacity-80 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
