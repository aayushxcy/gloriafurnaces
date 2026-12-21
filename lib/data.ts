import {
  ShieldCheck,
  HardHat,
  Truck,
  Timer,
  ClipboardCheck,
  ArrowUpRight,
  MoveRight,
  Metronome,
  TriangleExclamationPoint,
  UserRoundGroup,
  Siren,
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
  { href: "/contact/enquiry", label: "Contact" },
];
export const stats = [
  { value: 17, suffix: "+", l: "Years of experience" },
  { value: 500, suffix: "+", l: "Projects completed" },
  { value: 150, suffix: "+", l: "Skilled workforce" },
  { value: 13, suffix: "", l: "States covered" },
];
export const services = [
  {
    title: "Furnace Construction",
    subHead:
      "End-to-end construction of furnaces with precision and durability.",
    image: "/furnance-construction.png",
    href: "/services/furnace-construction",
  },
  {
    title: "Furnace Relining",
    subHead:
      "Expert relining services to restore performance and extend fumace life.",
    image: "/furnace-religning.png",
    href: "/services/furnace-relining",
  },
  {
    title: "Maintenance & Shutdown Support",
    subHead: "Timely maintenance and shutdown support to minimize downtime.",
    image: "/furnance-maintainance.png",
    href: "/services/maintenance-shutdown",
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
    category: "Furnace Construction",
    title: "Furnace Construction",
    description:
      "Complete furnace construction and installation support for industrial plant operations.",
    client: " Topworth Steels and Power Pvt. Ltd.",
    location: "Durg, Chattisgarh.",
    year: 2026,
    scopeOfWork:
      "Furnace construction, installation and on-site execution support.",
    image: "/completedProject1.png",
    slug: "industrial-furnace-construction",
    industry: "Steel Plant",
  },
  {
    id: 2,
    status: "Project Completed",
    category: "Furnace Religning",
    title: "Furnace Relining",
    description:
      "Refractory lining and restoration work to support furnace performance and operational reliability.",
    client: "UNIFRAX INDIA PVT. LTD.",
    location: "Mehsana, Gujarat.",
    year: 2026,
    scopeOfWork:
      "Removal of existing lining, surface preparation and refractory installation.",
    image: "/completedProject2.png",
    slug: "industrial-furnace-construction",
    industry: "Refractory",
  },
  {
    id: 3,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Furnace Maintenance",
    description:
      "Comprehensive furnace maintenance and repair support to maintain reliable plant operations.",
    client: "KERAMISCHER OFFENBAU INDIA",
    location: "CUMI, Kerala.",
    year: 2025,
    scopeOfWork:
      "Furnace inspection, maintenance, repair and on-site technical support.",
    image: "/completedProject3.png",
    slug: "industrial-furnace-construction",
    industry: "Ceramic Plant",
  },
  {
    id: 4,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Furnace Shutdown Support",
    description:
      "Planned shutdown execution involving coordinated maintenance and refractory work.",
    client: "JINDAL METALS & ALLOYS LTD.",
    location: "Jhajjar, Haryana",
    year: 2026,
    scopeOfWork:
      "Shutdown maintenance, refractory repairs and workforce coordination.",
    image: "/completedProject4.png",
    slug: "industrial-furnace-construction",
    industry: "Metal Plant",
  },
  {
    id: 5,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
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
    industry: "",
  },
  {
    id: 6,
    status: "Project Completed",
    category: "Furnace Construction",
    title: "Heating Furnace Installation",
    description:
      "Construction and installation support for an industrial heating furnace at a manufacturing facility. The project involved skilled workforce deployment, refractory installation and coordinated on-site execution. Special attention was given to workmanship, installation quality and project timelines.",
    client: "Industrial Manufacturing Client",
    location: "Raipur, Chhattisgarh",
    year: 2025,
    scopeOfWork:
      "Furnace construction, refractory installation, manpower deployment and installation support.",
    image: "/project6.jpg",
    slug: "industrial-heating-furnace-installation",
    industry: "Steel Plant",
  },
  {
    id: 7,
    status: "Project Completed",
    category: "Furnace Religning",
    title: "Kiln Refractory Relining",
    description:
      "Refractory relining work for an industrial kiln operating under demanding thermal conditions. The assignment included removal of deteriorated lining, surface preparation and installation of replacement refractory materials. The work focused on restoring lining integrity and supporting reliable plant operations.",
    client: "Industrial Cement Manufacturing Client",
    location: "Korba, Chhattisgarh",
    year: 2025,
    scopeOfWork:
      "Old refractory removal, surface preparation, refractory installation and finishing.",
    image: "/project7.webp",
    slug: "industrial-kiln-refractory-relining",
    industry: "Cement Factory",
  },
  {
    id: 8,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Furnace Maintenance",
    description:
      "Industrial furnace maintenance support to assist ongoing production operations. The project involved inspection assistance, refractory condition assessment and repair-related activities. Experienced personnel were deployed to support maintenance requirements and equipment reliability.",
    client: "Industrial Power Generation Client",
    location: "Angul, Odisha",
    year: 2024,
    scopeOfWork:
      "Furnace inspection, maintenance assistance, refractory repairs and technical support.",
    image: "/project8.webp",
    slug: "comprehensive-furnace-maintenance",
    industry: "Power Plant",
  },
  {
    id: 9,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Planned Furnace Overhauling",
    description:
      "Shutdown and overhauling support during a scheduled industrial maintenance period. The work involved coordinated manpower deployment, refractory repair activities and execution of assigned maintenance tasks. The team focused on efficient work coordination and adherence to site safety requirements.",
    client: "Industrial Steel Manufacturing Client",
    location: "Nagpur, Maharashtra",
    year: 2024,
    scopeOfWork:
      "Furnace shutdown, overhauling, refractory repairs and workforce supervision.",
    image: "/project9.jpg",
    slug: "planned-industrial-furnace-overhauling",
    industry: "Steel Plant",
  },
  {
    id: 10,
    status: "Project Completed",
    category: "Furnace Construction",
    title: "Refractory Foundation Work",
    description:
      "Refractory civil work supporting industrial furnace infrastructure and installation requirements. The scope included site preparation, civil execution and coordination of refractory-related construction activities. Workmanship and coordination with site teams remained key priorities throughout execution.",
    client: "Industrial Engineering Client",
    location: "Daman, Gujarat",
    year: 2024,
    scopeOfWork:
      "Refractory civil construction, foundation preparation and site execution support.",
    image: "/project10.png",
    slug: "industrial-refractory-foundation-work",
    industry: "Ceramic Plant",
  },
  {
    id: 11,
    status: "Project Completed",
    category: "Furnace Religning",
    title: "High-Temperature Furnace Relining",
    description:
      "Refractory relining support for a high-temperature industrial furnace. The project involved removal of existing refractory material, preparation of furnace surfaces and installation of replacement lining. Skilled manpower and coordinated execution supported the completion of the assigned work.",
    client: "Industrial Metals Client",
    location: "Vijayawada, Andhra Pradesh",
    year: 2024,
    scopeOfWork:
      "Refractory dismantling, surface preparation, lining installation and finishing.",
    image: "/project11.webp",
    slug: "high-temperature-furnace-relining",
    industry: "Metals",
  },
  {
    id: 12,
    status: "Project Completed",
    category: "Furnace Construction",
    title: "Industrial Furnace Construction & Commissioning Support",
    description:
      "Furnace construction support for an industrial manufacturing facility. The project required skilled workforce deployment, refractory work and coordinated construction activities. The team supported on-site execution to meet the facility's technical and operational requirements.",
    client: "Industrial Manufacturing Client",
    location: "Chennai, Tamil Nadu",
    year: 2023,
    scopeOfWork:
      "Furnace construction, refractory installation and commissioning assistance.",
    image: "/project12.png",
    slug: "industrial-furnace-construction-commissioning",
    industry: "Ceramic",
  },
  {
    id: 13,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Continuous Furnace Maintenance Support",
    description:
      "Maintenance support for industrial furnace operations with a focus on equipment upkeep and operational reliability. The assignment involved skilled manpower deployment, routine maintenance assistance and refractory-related repair work. Activities were coordinated with the plant maintenance team.",
    client: "Industrial Steel Plant Client",
    location: "Jamshedpur, Jharkhand",
    year: 2023,
    scopeOfWork:
      "Routine furnace maintenance, refractory inspection, repair and manpower support.",
    image: "/project13.png",
    slug: "continuous-furnace-maintenance-support",
    industry: "Steel",
  },
  {
    id: 14,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Industrial Furnace Shutdown & Repair",
    description:
      "Execution support for scheduled furnace shutdown and repair activities at an industrial facility. The scope included coordinated workforce deployment, refractory maintenance and assigned repair operations. The team worked to support efficient shutdown execution and timely maintenance completion.",
    client: "Industrial Cement Plant Client",
    location: "Bilaspur, Chhattisgarh",
    year: 2023,
    scopeOfWork:
      "Shutdown execution, refractory repair, furnace maintenance and supervision.",
    image: "/project14.png",
    slug: "industrial-furnace-shutdown-repair",
    industry: "Cement",
  },
  {
    id: 15,
    status: "Project Completed",
    category: "Furnace Construction",
    title: "Refractory Installation & Civil Execution",
    description:
      "Refractory-related civil execution work for an industrial production facility. The project involved preparation of work areas, civil support activities and coordination of refractory installation requirements. The focus remained on quality execution and organized workforce management.",
    client: "Industrial Refractory Client",
    location: "Pune, Maharashtra",
    year: 2023,
    scopeOfWork:
      "Civil preparation, refractory installation support and on-site execution.",
    image: "/project11.webp",
    slug: "refractory-installation-civil-execution",
    industry: "Refractory",
  },
  {
    id: 16,
    status: "Project Completed",
    category: "Furnace Religning",
    title: "Industrial Furnace Lining Restoration",
    description:
      "Refractory lining restoration work to support the thermal performance and operational reliability of an industrial furnace. The project involved dismantling existing lining, preparing surfaces and installing refractory materials. Execution was supported by experienced industrial manpower.",
    client: "Industrial Ceramic Client",
    location: "Morbi, Gujarat",
    year: 2022,
    scopeOfWork:
      "Refractory dismantling, lining restoration, installation and finishing.",
    image: "/project12.png",
    slug: "industrial-furnace-lining-restoration",
    industry: "Ceramic",
  },
  {
    id: 17,
    status: "Project Completed",
    category: "Furnace Construction",
    title: "Industrial Furnace Building & Installation",
    description:
      "Construction and installation assistance for industrial furnace infrastructure. The work involved skilled manpower deployment, refractory construction and coordination of on-site activities. The project supported the client's furnace development and manufacturing requirements.",
    client: "Industrial Engineering Client",
    location: "Rourkela, Odisha",
    year: 2022,
    scopeOfWork:
      "Furnace building, refractory construction, installation and site supervision.",
    image: "/project13.png",
    slug: "industrial-furnace-building-installation",
    industry: "Steel",
  },
  {
    id: 18,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Industrial Kiln Maintenance Services",
    description:
      "Maintenance support for industrial kiln operations within a manufacturing facility. The assignment included routine inspection assistance, refractory upkeep and repair-related activities. Skilled personnel supported the plant's maintenance requirements through coordinated site execution.",
    client: "Industrial Manufacturing Client",
    location: "Hyderabad, Telangana",
    year: 2022,
    scopeOfWork:
      "Kiln inspection, refractory maintenance, repair assistance and manpower deployment.",
    image: "/project7.webp",
    slug: "industrial-kiln-maintenance-services",
    industry: "Ceramic",
  },
  {
    id: 19,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Furnace Shutdown & Refractory Restoration",
    description:
      "Specialized shutdown support involving furnace maintenance and refractory restoration activities. The work included coordinated manpower deployment, removal and repair of damaged refractory sections, and support for restoration activities. The assignment focused on organized execution and industrial safety.",
    client: "Industrial Power Plant Client",
    location: "Chandrapur, Maharashtra",
    year: 2022,
    scopeOfWork:
      "Shutdown maintenance, refractory restoration, repair and site coordination.",
    image: "/project7.webp",
    slug: "furnace-shutdown-refractory-restoration",
    industry: "Power",
  },
  {
    id: 20,
    status: "Project Completed",
    category: "Furnace Construction",
    title: "Industrial Furnace Civil & Refractory Work",
    description:
      "Civil and refractory execution support for industrial furnace infrastructure. The project involved site preparation, construction assistance and refractory-related installation activities. Work was coordinated to meet the facility's construction and operational requirements.",
    client: "Industrial Cement Manufacturing Client",
    location: "Nalgonda, Telangana",
    year: 2021,
    scopeOfWork:
      "Civil construction support, refractory work, site preparation and execution.",
    image: "/project8.webp",
    slug: "industrial-furnace-civil-refractory-work",
    industry: "Cement",
  },
  {
    id: 21,
    status: "Project Completed",
    category: "Furnace Religning",
    title: "Industrial Furnace Refractory Replacement",
    description:
      "Refractory replacement work for an industrial furnace requiring restoration of its internal lining. The scope included removal of worn refractory material, preparation of installation surfaces and placement of replacement lining. The project emphasized skilled workmanship and coordinated execution.",
    client: "Industrial Metals Manufacturing Client",
    location: "Bhilai, Chhattisgarh",
    year: 2021,
    scopeOfWork:
      "Old lining removal, surface preparation, refractory replacement and finishing.",
    image: "/project7.webp",
    slug: "industrial-furnace-refractory-replacement",
    industry: "Steel & Metals",
  },
  {
    id: 22,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Industrial Furnace Repair & Maintenance",
    description:
      "Furnace repair and maintenance assistance for an industrial manufacturing operation. The assignment involved technical support, inspection assistance and refractory-related repair activities. The workforce coordinated with plant personnel to support maintenance schedules and equipment upkeep.",
    client: "Industrial Refractory Manufacturing Client",
    location: "Ahmedabad, Gujarat",
    year: 2021,
    scopeOfWork:
      "Furnace repair, maintenance assistance, refractory inspection and manpower support.",
    image: "/project8.webp",
    slug: "industrial-furnace-repair-maintenance",
    industry: "Refractory",
  },
  {
    id: 23,
    status: "Project Completed",
    category: "Maintenance & Shutdown",
    title: "Industrial Furnace Overhauling & Maintenance",
    description:
      "Industrial furnace overhauling support involving coordinated maintenance and refractory repair activities. The project required deployment of experienced manpower to execute assigned shutdown-related tasks. Emphasis was placed on work coordination, safety practices and quality execution.",
    client: "Industrial Manufacturing Client",
    location: "Visakhapatnam, Andhra Pradesh",
    year: 2021,
    scopeOfWork:
      "Furnace overhauling, shutdown maintenance, refractory repair and workforce supervision.",
    image: "/project7.webp",
    slug: "industrial-furnace-overhauling-maintenance",
    industry: "Steel",
  },
];
export const projectCTA = {
  id: "project-cta",
  image: "/project1.png",
  slug: "/contact",
};
export const safety = [
  {
    i: HardHat,
    t: "Protective equipment",
    d: "Mandatory use of helmets, safety gear and PPE.",
  },
  {
    i: Metronome,
    t: "Regular Training",
    d: "Continuous safety training for all sites personnel.",
  },
  {
    i: ShieldCheck,
    t: "Safe Work Practice",
    d: "Strict adherence to industry safety standards.",
  },
  {
    i: TriangleExclamationPoint,
    t: "Risk Prevention",
    d: "Identifying and mitigating risks at every stage.",
  },
  {
    i: UserRoundGroup,
    t: "Safety Supervision",
    d: "On-site monitoring by experienced supervisors.",
  },
  {
    i: Siren,
    t: "Emergency Preparedness",
    d: "Well defined protocols for all sites.",
  },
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
  industry: string;
}
