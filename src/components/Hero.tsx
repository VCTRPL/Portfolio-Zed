"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import LightField from "./LightField";
import { BlurWords, Button, Magnetic } from "./ui/effects";
import { projects } from "@/lib/content";

const ease = [0.23, 1, 0.32, 1] as const;

function Window({ src, alt, url, className, style, delay, priority }: {
  src: string; alt: string; url: string; className: string; style?: React.ComponentProps<typeof motion.div>["style"]; delay: number; priority?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute overflow-hidden rounded-2xl border border-white/10 bg-bg-2 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] ${className}`}
      style={style}
      initial={reduce ? false : { opacity: 0, y: 60, rotateX: 18 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.3, delay, ease }}
    >
      <div className="flex h-8 items-center gap-1.5 border-b border-white/5 bg-[#131722] px-3">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-[11px] text-dim">{url}</span>
      </div>
      <Image src={src} alt={alt} width={1800} height={1125} priority={priority} sizes="(min-width: 1024px) 560px, 90vw" className="block h-auto w-full" />
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-14, -4]);
  const rotX = useTransform(sy, [-1, 1], [10, 2]);
  const back = useTransform(sx, [-1, 1], [-18, 18]);
  const front = useTransform(sx, [-1, 1], [22, -22]);

  const [xcar, fatboy, allmar] = projects;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-[calc(7rem_+_env(safe-area-inset-top))] lg:pb-10"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      <LightField />
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid w-[min(100%-48px,1280px)] items-center gap-12 sm:w-[min(100%-96px,1280px)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg-2/70 py-1.5 pl-2 pr-4 text-[13px] text-muted backdrop-blur"
          >
            <span className="relative flex h-5 items-center rounded-full bg-[#1f4a33]/60 px-2 font-mono text-[11px] text-[#7ee2a8]">
              <i className="pulse mr-1.5 h-1.5 w-1.5 rounded-full bg-[#7ee2a8]" />
              Open
            </span>
            Taking on new website projects
          </motion.p>

          <BlurWords
            as="h1"
            text="Websites for local businesses that look as good as their reviews."
            accent={["reviews"]}
            delay={0.15}
            className="display mt-7 text-[52px] sm:text-[76px] xl:text-[96px]"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="mt-7 max-w-[560px] text-[18px] leading-relaxed text-muted"
          >
            I&apos;m Victor, a designer and developer. I design every screen in Figma, build it in Next.js and launch it on your
            domain: fast, mobile-first sites that turn Google visitors into calls.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Magnetic>
              <Button href="#contact" className="w-full sm:w-auto">Start a project</Button>
            </Magnetic>
            <Magnetic>
              <Button href="#work" variant="secondary" className="w-full sm:w-auto">See the work</Button>
            </Magnetic>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.15 }}
            className="mt-12 grid max-w-[560px] grid-cols-3 gap-6 border-t border-line pt-6"
          >
            {[
              ["2 + 3", "live sites + concepts"],
              ["2–4", "weeks to launch"],
              ["EN · PT", "fluent in both"],
            ].map(([v, k]) => (
              <div key={k}>
                <dt className="sr-only">{k}</dt>
                <dd className="display text-[30px] sm:text-[36px]">{v}</dd>
                <dd className="mt-1 text-[13px] text-muted [text-shadow:0_1px_12px_rgb(11_13_18)]">{k}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Fanned stack of real project windows, tilting with the pointer */}
        <div className="relative hidden h-[560px] [perspective:1600px] lg:col-span-5 lg:block">
          <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateY: rotY, rotateX: rotX }}>
            <Window src={allmar.images.hero} alt="All Mar Beach Sports website" url={allmar.urlLabel} delay={0.5}
              className="left-[-6%] top-[2%] w-[92%] opacity-70" style={{ x: back, translateZ: -160 }} />
            <Window src={fatboy.images.hero} alt="FatBoy Smoke House website" url={fatboy.urlLabel} delay={0.65}
              className="left-[14%] top-[22%] w-[92%]" style={{ translateZ: -60 }} />
            <Window src={xcar.images.hero} alt="XCAR Veículos website" url={xcar.urlLabel} delay={0.8} priority
              className="beam left-[-2%] top-[44%] w-[96%] [--beam-c:#ff2b3a]" style={{ x: front, translateZ: 40 }} />
          </motion.div>
        </div>

        <div className="relative -mx-1 lg:hidden">
          <div className="beam overflow-hidden rounded-2xl border border-white/10 [--beam-c:#ff2b3a]">
            <Image src={xcar.images.hero} alt="XCAR Veículos website" width={1800} height={1125} priority sizes="90vw" className="block h-auto w-full" />
          </div>
        </div>
      </div>

      <motion.a
        href="#work"
        aria-label="Scroll to the work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-dim lg:flex"
      >
        <span className="relative h-9 w-5 rounded-full border border-line">
          <motion.i
            className="absolute left-1/2 top-1.5 h-2 w-[3px] -translate-x-1/2 rounded-full bg-orange"
            animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        Scroll
      </motion.a>
    </section>
  );
}
