"use client";

import { useRef, type ReactNode, type ElementType, type ComponentPropsWithoutRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, useInView } from "motion/react";

/* ---------- Spotlight: a card whose glow and edge follow the pointer ---------- */
type SpotlightProps<T extends ElementType> = { as?: T; className?: string; children: ReactNode } & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "className" | "children"
>;

export function Spotlight<T extends ElementType = "div">({ as, className = "", children, ...rest }: SpotlightProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onPointerMove={onMove} className={`spot ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- Magnetic: pulls its child toward the pointer ---------- */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ---------- Words that rise out of a blur, one after another ---------- */
export function BlurWords({
  text,
  className = "",
  delay = 0,
  accent,
  as = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  accent?: string[];
  as?: "span" | "h1" | "h2" | "p";
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = motion[as];
  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((w, i) => {
        const isAccent = accent?.some((a) => w.replace(/[.,]/g, "") === a);
        return (
          <span key={i} aria-hidden className="inline-block overflow-visible pb-[0.08em]">
            <motion.span
              className={`inline-block ${isAccent ? "italic shine pr-[0.06em]" : ""}`}
              initial={reduce ? false : { opacity: 0, y: "0.35em", filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
              transition={{ duration: 0.9, delay: delay + i * 0.06, ease: [0.23, 1, 0.32, 1] }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Tag>
  );
}

/* ---------- Primary and secondary buttons ---------- */
const arrow = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
    <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Button({
  href,
  children,
  variant = "primary",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
}) {
  const base =
    "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium transition-[transform,background,border-color,box-shadow] duration-300 active:scale-[0.97]";
  const look =
    variant === "primary"
      ? "bg-blue text-white shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_10px_40px_-10px_rgb(47_107_255/0.8)] hover:shadow-[0_0_0_1px_rgb(255_255_255/0.2)_inset,0_14px_50px_-8px_rgb(47_107_255/1)]"
      : "border border-line bg-white/[0.03] text-ink backdrop-blur hover:border-white/25 hover:bg-white/[0.06]";
  return (
    <a
      href={href}
      className={`${base} ${look} ${className}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {variant === "primary" && (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[300%]" />
      )}
      <span className="relative">{children}</span>
      {arrow}
    </a>
  );
}

/* ---------- Section heading block ---------- */
export function SectionHead({ label, title, accent, intro }: { label: string; title: string; accent?: string[]; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="label flex items-center gap-3">
        <span className="h-px w-8 bg-orange" />
        {label}
      </p>
      <BlurWords as="h2" text={title} accent={accent} className="display mt-5 text-[44px] sm:text-[60px] lg:text-[76px]" />
      {intro && <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
