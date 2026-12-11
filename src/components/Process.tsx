"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { steps } from "@/lib/content";
import { SectionHead } from "./ui/effects";

function Step({ s, i, progress }: { s: (typeof steps)[number]; i: number; progress: ReturnType<typeof useSpring> }) {
  const at = (i + 0.5) / steps.length;
  const lit = useTransform(progress, [at - 0.12, at], [0, 1]);
  const border = useTransform(lit, (v) => `rgb(255 164 99 / ${0.15 + v * 0.55})`);
  const dot = useTransform(lit, (v) => `rgb(255 164 99 / ${0.2 + v * 0.8})`);
  const glow = useTransform(lit, (v) => `0 0 ${v * 24}px rgb(255 164 99 / ${v * 0.7})`);
  return (
    <li className="relative pl-14 lg:pl-0 lg:pt-16">
      <motion.span
        className="absolute left-[11px] top-1 h-4 w-4 rounded-full border-2 border-bg lg:left-0 lg:top-[17px]"
        style={{ background: dot, boxShadow: glow }}
      />
      <motion.div style={{ borderColor: border }} className="h-full rounded-3xl border bg-bg-2/70 p-7 backdrop-blur">
        <span className="font-mono text-[13px] text-orange">{s.n}</span>
        <h3 className="display mt-4 text-[34px]">{s.title}</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.body}</p>
      </motion.div>
    </li>
  );
}

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="process" className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-blue/10 blur-[140px]" />
      <div className="relative mx-auto w-[min(100%-48px,1280px)] sm:w-[min(100%-96px,1280px)]">
        <SectionHead
          label="How it works"
          title="From first call to live site in four steps."
          accent={["live"]}
          intro="You see the design before any code, and a preview link while it is built. Most sites launch in two to four weeks."
        />
        <ol ref={ref} className="relative mt-16 grid gap-5 lg:grid-cols-4">
          {/* track and its lit fill: vertical on a phone, across on a desktop */}
          <span aria-hidden className="absolute bottom-0 left-[18px] top-0 w-px bg-line lg:left-0 lg:right-0 lg:top-6 lg:h-px lg:w-auto" />
          <motion.span
            aria-hidden
            className="absolute left-[18px] top-0 h-full w-px origin-top bg-gradient-to-b from-orange to-blue lg:hidden"
            style={{ scaleY: progress }}
          />
          <motion.span
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-orange to-blue lg:block"
            style={{ scaleX: progress }}
          />
          {steps.map((s, i) => (
            <Step key={s.n} s={s} i={i} progress={progress} />
          ))}
        </ol>
      </div>
    </section>
  );
}
