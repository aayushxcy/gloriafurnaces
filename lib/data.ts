import {
  ShieldCheck,
  HardHat,
  Truck,
  Timer,
  ClipboardCheck,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";

export const site = {
  name: "Gloria Furnaces",
  owner: "Ashok Kumar M Chauhan",
  since: 2009,
  phone: "+91 00000 00000",
  email: "info@example.com",
  gst: "22AKUPC4399L1ZL",
  address:
    "Behind Mukti Dham, Central Bank of India, Opp. Baba Kirana Store, Near Anwar Niwas, Vikash Nagar, Gudhiyari, Raipur 492001 (C.G.) India",
};
export const years = new Date().getFullYear() - site.since;
export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/clients", label: "Clients" },
  { href: "/safety", label: "Safety" },
  { href: "/contact", label: "Contact" },
];
export const stats = [
  { v: `${years}+`, l: "Years of experience" },
  { v: "500+", l: "Projects completed" },
  { v: "150+", l: "Skilled workforce" },
  { v: "13", l: "States covered" },
];
export const services = [
  {
    slug: "refractory-civil-work",
    title: "Refractory Civil Work",
    text: "Lining and construction for furnaces using high-density insulation, refractory bricks and castables, built to the client's drawings and specifications.",
    points: [
      "Insulation lining",
      "Refractory brick laying",
      "Castable casting and gunning",
      "Furnace and kiln relining",
      "Repair of worn lining",
    ],
    image: "/refractory_civil_work.png",
  },
  {
    slug: "maintenance-shutdown",
    title: "Maintenance & Shutdown Jobs",
    text: "Planned shutdown and maintenance work carried out on time, with crews mobilised quickly to your plant anywhere in India.",
    points: [
      "Planned shutdown execution",
      "Hot and cold repairs",
      "Lining inspection and patching",
      "Quick crew mobilisation",
      "Handover with job report",
    ],
    image: "/refractory_shutdown_job.png",
  },
];
export const why = [
  {
    t: "Quality",
    d: "Correct materials, correct method, checked at every stage.",
  },
  {
    t: "Skilled workers",
    d: "Experienced masons, fitters and welders under site supervisors.",
  },
  {
    t: "Pan-India mobilisation",
    d: "Crews sent to plants across states at short notice.",
  },
  { t: "Commitment", d: "Jobs finished within the agreed shutdown window." },
  { t: "Safety record", d: "Site safety rules followed on every job." },
];
export const clients = [
  "JSW",
  "JSPL",
  "JSL",
  "Calderys India Refractories",
  "Morgan Thermal Ceramics",
  "Unifrax India",
  "Lloyd Insulation",
  "IFGL",
  "Keramischer",
  "Offenbau India",
  "Encon Thermal",
  "CHW Forge",
  "Goodluck Engineering",
  "Wasman Engineering",
  "Carborundum Universal",
];
export const projects: Project[] = [
  {
    id: 1,
    status: "Project Completed",
    category: "FURNACE CONSTRUCTION",
    title: "Industrial Furnace Construction",
    description:
      "Complete furnace construction and installation support for industrial plant operations.",
    client: " Topworth Steels and Power Pvt. Ltd.",
    location: "Rasmada, Durg, Chattisgarh.",
    year: 2026,
    scopeOfWork:
      "Furnace construction, installation and on-site execution support.",
    image: "/completedProject1.png",
    slug: "industrial-furnace-construction",
    actionBtn: false,
  },
  {
    id: 2,
    status: "Project Completed",
    category: "REFRACTORY CIVIL WORK",
    title: "Furnace Refractory Relining",
    description:
      "Refractory lining and restoration work to support furnace performance and operational reliability.",
    client: "UNIFRAX INDIA PVT. LTD.",
    location: "MGI Crucibles Pvt Ltd, Mehsana, Gujarat.",
    year: 2026,
    scopeOfWork:
      "Removal of existing lining, surface preparation and refractory installation.",
    image: "/completedProject2.png",
    slug: "industrial-furnace-construction",
    actionBtn: false,
  },
  {
    id: 3,
    status: "Project Completed",
    category: "FURNACE MAINTENANCE",
    title: "Industrial Furnace Maintenance",
    description:
      "Comprehensive furnace maintenance and repair support to maintain reliable plant operations.",
    client: "KERAMISCHER OFFENBAU INDIA",
    location: "CUMI, Kerala.",
    year: 2025,
    scopeOfWork:
      "Furnace inspection, maintenance, repair and on-site technical support.",
    image: "/completedProject3.png",
    slug: "industrial-furnace-construction",
    actionBtn: false,
  },
  {
    id: 4,
    status: "Project Completed",
    category: "SHUTDOWN & OVERHAULING",
    title: "Industrial Furnace Shutdown Support",
    description:
      "Planned shutdown execution involving coordinated maintenance and refractory work.",
    client: "JINDAL METALS & ALLOYS LTD.",
    location: "Jhajjar, Haryana",
    year: 2026,
    scopeOfWork:
      "Shutdown maintenance, refractory repairs and workforce coordination.",
    image: "/completedProject4.png",
    slug: "industrial-furnace-construction",
    actionBtn: false,
  },
  {
    id: 5,
    status: "Project Completed",
    category: "INDUSTRIAL MANPOWER",
    title: "Skilled Manpower Deployment",
    description:
      "Deployment of skilled industrial workforce to support ongoing plant operations and project execution.",
    client: "KROSS LIMITED, Jharkhand.",
    location: "Kross Ltd. Jamshedpur.",
    year: 2026,
    scopeOfWork:
      "Skilled manpower supply, workforce coordination and on-site supervision.",
    image: "/project1.png",
    slug: "industrial-furnace-construction",
    actionBtn: false,
  },
  {
    id: 5,
    status: "Project Completed",
    category: "INDUSTRIAL MANPOWER",
    title: "Skilled Manpower Deployment",
    description:
      "Deployment of skilled industrial workforce to support ongoing plant operations and project execution.",
    client: "KROSS LIMITED, Jharkhand.",
    location: "Kross Ltd. Jamshedpur.",
    year: 2026,
    scopeOfWork:
      "Skilled manpower supply, workforce coordination and on-site supervision.",
    image: "/project1.png",
    slug: "industrial-furnace-construction",
    actionBtn: true,
  },
];
export const safety = [
  {
    t: "Personal protective equipment",
    d: "Helmet, shoes, gloves, goggles and dust masks for every worker.",
  },
  { t: "Toolbox talks", d: "Short safety briefing before each shift starts." },
  {
    t: "Work permits",
    d: "No hot work or confined-space entry without a valid permit.",
  },
  {
    t: "Hot-work precautions",
    d: "Heat, fire and fume controls on furnace jobs.",
  },
  {
    t: "Confined spaces",
    d: "Ventilation, a standby person and entry checks.",
  },
  {
    t: "Trained supervisors",
    d: "A supervisor on every site, responsible for safe practice.",
  },
  {
    t: "Incident reporting",
    d: "Every incident and near miss recorded and reviewed.",
  },
  { t: "Statutory compliance", d: "PF and ESI provided to all employees." },
];
export const furnaces = [
  "Induction furnace",
  "Reheating furnace",
  "Rotary kiln",
  "Ladle / tundish",
  "Blast furnace / stoves",
  "Other",
];
export const benefits = [
  {
    title: "Checked at every stage",
    description:
      "Correct materials, correct method, with inspection before each lining stage is closed.",
    note: "Quality checks at every stage",
    icon: ShieldCheck,
    button: false,
    buttonTitle: "",
  },
  {
    title: "Our own skilled crews",
    description:
      "Masons, fitters and welders working under experienced site supervisors.",
    note: "Experienced in-house teams",
    icon: HardHat,
    button: false,
    buttonTitle: "",
  },
  {
    title: "Pan-India mobilisation",
    description:
      "Crews and equipment dispatched to industrial plants across India.",
    note: "Nationwide project support",
    icon: Truck,
    button: false,
    buttonTitle: "",
  },
  {
    title: "Inside the shutdown window",
    description:
      "Jobs planned backwards from your restart date and completed within the agreed window.",
    note: "Planned around your schedule",
    icon: Timer,
    button: false,
    buttonTitle: "",
  },
  {
    title: "Safety on every job",
    description:
      "Site safety rules, PPE and permit procedures followed from mobilisation to handover.",
    note: "Safety-focused execution",
    icon: ClipboardCheck,
    button: false,
    buttonTitle: "",
  },
  {
    title: "Planning a shutdown?",
    description: "Share your furnace needs and we'll plan the next steps.",
    note: "",
    icon: MoveRight,
    button: true,
    buttonTitle: "Request a Quote",
  },
];
export const klients = [
  {
    name: "Cumi",
    logo: "/cumi.jpg",
  },
  {
    name: "Wesman",
    logo: "/wesman.jpg",
  },
  {
    name: "Encon",
    logo: "/encon.jpg",
  },
  {
    name: "IFGL",
    logo: "/ifgl.png",
  },
  {
    name: "Unifrax",
    logo: "/unifrax.png",
  },
  {
    name: "Morgan",
    logo: "/morgan.png",
  },
  {
    name: "Calderys",
    logo: "/calderys.png",
  },
  {
    name: "JSL",
    logo: "/jsl.png",
  },
  {
    name: "JSPL",
    logo: "/jspl.webp",
  },
  {
    name: "JSW",
    logo: "/jsw.webp",
  },
];
export interface Client {
  name: string;
  logo: string;
}
export interface ClientLogoMarqueeProps {
  clients: Client[];
  direction?: "left" | "right";
  duration?: number;
  className?: string;
}
export interface Project {
  id: number;
  status: string;
  category: string;
  title: string;
  description: string;
  client: string;
  location: string;
  year: number | string;
  scopeOfWork: string;
  image: string;
  slug?: string;
  actionBtn: boolean;
}
