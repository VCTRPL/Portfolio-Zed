"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { projects, type Project } from "@/lib/content";
import { SectionHead, Spotlight } from "./ui/effects";
import { TechIcon } from "./ui/TechIcon";

function Card({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : 1 - (total - i) * 0.035]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, reduce || i === total - 1 ? 0 : 0.45]);

  return (
    <div className="lg:sticky lg:h-[640px]" style={{ top: `calc(96px + ${i * 18}px)` }}>
      <motion.div style={{ scale }} className="origin-top">
        <Spotlight
          as="article"
          className={`overflow-hidden rounded-[28px] !bg-[#11141c] ${i === 0 ? "beam" : ""}`}
          style={{ ["--spot" as string]: `${p.accent}2e`, ["--edge" as string]: `${p.accent}aa`, ["--beam-c" as string]: p.accent }}
        >
          {/* project glow */}
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-30 blur-[120px]" style={{ background: p.accent }} />
          <div className="relative grid gap-10 p-6 sm:p-10 lg:h-[600px] lg:grid-cols-12 lg:gap-8 lg:p-12">
            <div className="flex flex-col lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[12px] text-dim">0{i + 1}</span>
                <span className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {p.label}
                </span>
              </div>
              <h3 className="display mt-6 text-[44px] sm:text-[56px]">{p.name}</h3>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.12em] text-orange">
                {p.kind} · {p.place}
              </p>
              <p className="mt-5 text-[16px] leading-relaxed text-muted">{p.summary}</p>
              <ul className="mt-6 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] text-ink">
                    <span className="mt-[9px] h-1 w-3 shrink-0 rounded-full" style={{ background: p.accent }} />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-medium text-bg transition-transform hover:-translate-y-0.5 active:scale-95"
                >
                  {p.live ? "Visit the live site" : "Open the concept"}
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                  </svg>
                </a>
                <div className="flex items-center gap-2" aria-label="Built with">
                  {p.stack.map((s) => (
                    <span key={s} title={s} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-bg/60">
                      <TechIcon name={s} size={18} />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative min-h-[260px] sm:min-h-[380px] lg:col-span-7">
              <div className="group absolute inset-x-0 top-0 overflow-hidden rounded-2xl border border-white/10 bg-bg-2 shadow-2xl lg:right-10">
                <div className="flex h-7 items-center gap-1.5 border-b border-white/5 bg-[#131722] px-3">
                  <i className="h-2 w-2 rounded-full bg-white/15" /><i className="h-2 w-2 rounded-full bg-white/15" /><i className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="ml-2 truncate font-mono text-[10px] text-dim">{p.urlLabel}</span>
                </div>
                <div className="overflow-hidden">
                  <Image
                    src={p.images.hero}
                    alt={`${p.name} homepage`}
                    width={1800}
                    height={1125}
                    sizes="(min-width: 1024px) 640px, 90vw"
                    className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.23,1,.32,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="absolute -bottom-2 right-0 hidden w-[150px] overflow-hidden rounded-[26px] border-[6px] border-[#05060a] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:block lg:bottom-0 lg:w-[170px]">
                <Image src={p.images.mobile} alt={`${p.name} on a phone`} width={560} height={1212} sizes="170px" className="block h-auto w-full" />
              </div>
            </div>
          </div>
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-bg" style={{ opacity: dim }} />
        </Spotlight>
      </motion.div>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto w-[min(100%-48px,1280px)] sm:w-[min(100%-96px,1280px)]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead
            label="Selected work"
            title="Two live sites, three concepts."
            accent={["live"]}
            intro="A car dealership and my own studio are live. The BBQ restaurant, the sports arena and the 3D room are concepts: what I would build for businesses like them. Open any of them on your phone."
          />
        </div>
        <div ref={ref} className="mt-16 flex flex-col gap-8 lg:gap-0">
          {projects.map((p, i) => (
            <Card key={p.id} p={p} i={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
