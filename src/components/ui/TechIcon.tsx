import {
  siReact, siNextdotjs, siTypescript, siJavascript, siThreedotjs, siTailwindcss, siNodedotjs,
  siFigma, siGsap, siVite, siVercel, siGithub, siGit, siPython, siWebgl, siWhatsapp,
} from "simple-icons";

type SimpleIcon = { title: string; hex: string; path: string };

const map: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Three.js": siThreedotjs,
  "React Three Fiber": siThreedotjs,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  Figma: siFigma,
  GSAP: siGsap,
  Vite: siVite,
  Vercel: siVercel,
  GitHub: siGithub,
  Git: siGit,
  Python: siPython,
  WebGL: siWebgl,
  WhatsApp: siWhatsapp,
};

/** The real brand icon in its own colour. Brands whose colour is black or near-black show in white on the dark page. */
export function TechIcon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  const icon = map[name];
  if (!icon) return null;
  const hex = parseInt(icon.hex, 16);
  const lum = 0.299 * ((hex >> 16) & 255) + 0.587 * ((hex >> 8) & 255) + 0.114 * (hex & 255);
  const fill = lum < 60 ? "#eef1f6" : `#${icon.hex}`;
  return (
    <svg role="img" aria-label={icon.title} width={size} height={size} viewBox="0 0 24 24" className={className}>
      <path d={icon.path} fill={fill} />
    </svg>
  );
}
