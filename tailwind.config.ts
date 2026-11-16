import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { navy: { DEFAULT: "#0B2A5B", dark: "#071B3D" }, flame: "#E8650F", brand: "#C8202F", mist: "#F3F4F6", ink: "#1F2937" },
    fontFamily: { head: ["var(--font-head)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
