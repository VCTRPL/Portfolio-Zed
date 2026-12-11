// All site copy and data in one place. Edit here, not in the components.

export const profile = {
  name: "Victor Paula",
  brand: "zed",
  role: "Web designer & developer",
  base: "Minas Gerais, Brazil",
  email: "victorrsdp@gmail.com",
  whatsapp: "https://wa.me/5531997777135",
  whatsappLabel: "+55 31 99777-7135",
  linkedin: "https://www.linkedin.com/in/victor-paula",
  github: "https://github.com/VCTRPL",
  studio: "https://zed-dev.vercel.app/",
  quote: "https://zed-dev.vercel.app/#orcamento",
  photo: "/imagens/foto.jpg",
};

export type Project = {
  id: string;
  name: string;
  accent: string; // the project's own brand colour, used for its glow
  kind: string;
  place: string;
  label: string;
  live: boolean; // a real business or brand, not a concept
  summary: string;
  points: string[];
  stack: string[];
  url: string;
  urlLabel: string;
  repo?: string;
  images: { hero: string; section: string; mobile: string };
};

export const projects: Project[] = [
  {
    id: "xcar",
    name: "XCAR Veículos",
    accent: "#ff2b3a",
    kind: "Car dealership",
    place: "Betim, Brazil",
    label: "Client project",
    live: true,
    summary:
      "A used-car dealership's first real storefront: the full inventory online, every car with its own spec sheet, and a direct line to a salesperson from any page.",
    points: [
      "Interactive 3D logo in the hero",
      "18-car inventory, filterable by body type",
      "One-tap “request info” straight to WhatsApp",
    ],
    stack: ["Next.js", "Three.js", "TypeScript"],
    url: "https://xcar-theta.vercel.app/",
    urlLabel: "xcar-theta.vercel.app",
    images: { hero: "/work/xcar-hero.jpg", section: "/work/xcar-section.jpg", mobile: "/work/xcar-mobile.jpg" },
  },
  {
    id: "fatboy",
    name: "FatBoy Smoke House",
    accent: "#ff3b1f",
    kind: "American BBQ restaurant",
    place: "3 locations, Brazil",
    label: "Concept",
    live: false,
    summary:
      "A concept for a Texas-style smokehouse with three locations, each with its own hours. The design leads with the food and tells guests which house is open right now.",
    points: [
      "Animated burger carousel with prices",
      "Live “open now” status for each location",
      "Table reservations in one tap",
    ],
    stack: ["Vite", "GSAP", "JavaScript"],
    url: "https://fatboydefumados.vercel.app/",
    urlLabel: "fatboydefumados.vercel.app",
    repo: "https://github.com/VCTRPL/fatboy",
    images: { hero: "/work/fatboy-hero.jpg", section: "/work/fatboy-section.jpg", mobile: "/work/fatboy-mobile.jpg" },
  },
  {
    id: "allmar",
    name: "All Mar Beach Sports",
    accent: "#ffc66d",
    kind: "Sand-court sports arena",
    place: "Betim, Brazil",
    label: "Concept",
    live: false,
    summary:
      "A concept for a beach-sports arena. The design sells the atmosphere first, then makes booking a court the obvious next step.",
    points: [
      "Editorial layout with warm, on-brand visuals",
      "Interactive 3D court",
      "“Book a court” button on every screen",
    ],
    stack: ["React", "TypeScript", "Three.js", "GSAP"],
    url: "https://allmar-beta.vercel.app/",
    urlLabel: "allmar-beta.vercel.app",
    repo: "https://github.com/VCTRPL/allmar",
    images: { hero: "/work/allmar-hero.jpg", section: "/work/allmar-section.jpg", mobile: "/work/allmar-mobile.jpg" },
  },
  {
    id: "zed",
    name: "zed studio",
    accent: "#2f6bff",
    kind: "Web studio site",
    place: "My own brand",
    label: "Live · Studio",
    live: true,
    summary:
      "My studio site: a WebGL light curtain in the hero, glass project folders with hover previews, and a footer that reacts to the mouse.",
    points: ["WebGL light-curtain hero", "Glass folders with live previews", "Built and shipped in Next.js"],
    stack: ["React", "WebGL", "TypeScript"],
    url: "https://zed-dev.vercel.app/",
    urlLabel: "zed-dev.vercel.app",
    images: { hero: "/work/zed-hero.jpg", section: "/work/zed-section.jpg", mobile: "/work/zed-mobile.jpg" },
  },
  {
    id: "office",
    name: "3D Portfolio",
    accent: "#ffa463",
    kind: "Interactive 3D room",
    place: "Personal project",
    label: "Concept",
    live: false,
    summary:
      "A retro office at night, built in Three.js. Turn on the computer and my résumé boots up on the CRT screen as a site you can browse.",
    points: ["Fully navigable 3D room", "Real-time lighting and a desk lamp", "One-click simple version for a quick read"],
    stack: ["Three.js", "React Three Fiber", "React"],
    url: "https://vctrpl.vercel.app/",
    urlLabel: "vctrpl.vercel.app",
    repo: "https://github.com/VCTRPL/Portfolio-3D",
    images: { hero: "/work/portfolio3d-hero.jpg", section: "/work/portfolio3d-hero.jpg", mobile: "/work/portfolio3d-mobile.jpg" },
  },
];

export const services = [
  {
    id: "sites",
    tag: "Next.js",
    title: "Websites that bring in calls",
    body: "Fast, mobile-first pages with your reviews up front and a call or quote button on every screen.",
  },
  {
    id: "design",
    tag: "Figma",
    title: "Design you approve first",
    body: "Desktop and mobile screens in Figma before a line of code, with two rounds of changes.",
  },
  {
    id: "apps",
    tag: "Node.js",
    title: "Catalogs, menus and inventory",
    body: "Lists your customers can filter, connected to your own data and easy to update.",
  },
  {
    id: "3d",
    tag: "Three.js",
    title: "3D that people remember",
    body: "A logo, a product or a room people can turn and explore, right in the browser.",
  },
];

export const steps = [
  { n: "01", title: "Call and scope", body: "A 15-minute call about your customers and services. You get a fixed quote and a date." },
  { n: "02", title: "Design in Figma", body: "Desktop and mobile screens for your approval. Two rounds of changes included." },
  { n: "03", title: "Build", body: "React and Next.js, with a live preview link so you can watch the site come together." },
  { n: "04", title: "Launch", body: "On your domain, with Google Search Console, analytics and a short walkthrough." },
];

export const stack = [
  "React", "Next.js", "TypeScript", "JavaScript", "Three.js", "Tailwind CSS",
  "Node.js", "Figma", "GSAP", "Vite", "Vercel", "GitHub", "Git", "Python",
];

export const facts = [
  { k: "Studying", v: "Software Engineering, PUC Minas" },
  { k: "English", v: "Fluent, Cambridge certificate" },
  { k: "Time zone", v: "1–2 hours ahead of US Eastern" },
  { k: "You own", v: "The code, the design and the domain" },
];
