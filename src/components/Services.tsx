"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { services } from "@/lib/content";
import { SectionHead, Spotlight } from "./ui/effects";
import { TechIcon } from "./ui/TechIcon";

const ease = [0.23, 1, 0.32, 1] as const;

/* A page that builds itself block by block, then scores 100 */
function BuildVisual({ on }: { on: boolean }) {
  const reduce = useReducedMotion();
  const blocks = [
    "col-span-6 h-5 bg-white/10",
    "col-span-4 h-10 bg-gradient-to-r from-orange/60 to-orange/20",
    "col-span-2 h-10 bg-blue/50",
    "col-span-3 h-16 bg-white/[0.06]",
    "col-span-3 h-16 bg-white/[0.06]",
    "col-span-2 h-7 bg-white/[0.06]",
    "col-span-2 h-7 bg-white/[0.06]",
    "col-span-2 h-7 bg-white/[0.06]",
  ];
  return (
    <div className="relative flex h-full gap-4">
      <div className="flex-1 overflow-hidden rounded-xl border border-white/10 bg-bg/80">
        <div className="flex h-6 items-center gap-1 border-b border-white/5 px-2.5">
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" /><i className="h-1.5 w-1.5 rounded-full bg-white/20" /><i className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="ml-2 font-mono text-[9px] text-dim">yourbusiness.com</span>
        </div>
        <div className="grid grid-cols-6 gap-2 p-3">
          {blocks.map((b, i) => (
            <motion.div
              key={i}
              className={`rounded-md ${b}`}
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
              animate={on ? { opacity: [0, 1, 1, 0], y: [10, 0, 0, 0], scale: [0.96, 1, 1, 1] } : undefined}
              transition={{ duration: 6, times: [0, 0.12, 0.85, 1], delay: i * 0.18, repeat: Infinity, repeatDelay: 0.2, ease }}
            />
          ))}
        </div>
      </div>
      <div className="flex w-[118px] shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-bg/80 p-3">
        <svg viewBox="0 0 100 100" className="h-[74px] w-[74px] -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r="40" stroke="rgb(255 255 255 / 0.08)" strokeWidth="8" fill="none" />
          <motion.circle
            cx="50" cy="50" r="40" stroke="#3ddc84" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray="251"
            initial={{ strokeDashoffset: 251 }}
            animate={on ? { strokeDashoffset: 0 } : undefined}
            transition={{ duration: 1.8, delay: 0.4, ease }}
          />
        </svg>
        <span className="-mt-[52px] mb-[30px] font-mono text-[20px] text-[#3ddc84]">100</span>
        <span className="text-center font-mono text-[10px] leading-tight text-dim">mobile performance goal</span>
      </div>
    </div>
  );
}

/* Two Figma frames with a cursor moving between them */
function DesignVisual({ on }: { on: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-full rounded-xl border border-white/10 bg-[#1e1e1e]/80 p-4 [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:14px_14px]">
      <div className="absolute left-4 top-4 flex items-center gap-1.5 font-mono text-[10px] text-dim">
        <TechIcon name="Figma" size={12} /> Home · Desktop 1440
      </div>
      <div className="absolute left-4 top-9 h-[62%] w-[58%] rounded-md border border-blue/70 bg-bg p-2.5">
        <div className="h-2 w-1/3 rounded bg-white/20" />
        <div className="mt-2.5 h-5 w-4/5 rounded bg-white/10" />
        <div className="mt-2 h-3 w-1/4 rounded-full bg-blue/70" />
        <div className="mt-3 grid grid-cols-3 gap-1.5"><i className="h-6 rounded bg-white/[0.06]" /><i className="h-6 rounded bg-white/[0.06]" /><i className="h-6 rounded bg-white/[0.06]" /></div>
      </div>
      <div className="absolute right-5 top-9 font-mono text-[10px] text-dim">Mobile 390</div>
      <div className="absolute right-5 top-14 h-[64%] w-[24%] rounded-md border border-white/20 bg-bg p-1.5">
        <div className="h-1.5 w-1/2 rounded bg-white/20" />
        <div className="mt-1.5 h-4 rounded bg-white/10" />
        <div className="mt-1.5 h-2.5 rounded-full bg-blue/70" />
        <div className="mt-2 h-8 rounded bg-white/[0.06]" />
      </div>
      <motion.div
        className="absolute left-[30%] top-[40%] z-10"
        animate={on && !reduce ? { x: [0, 150, 150, 40, 0], y: [0, -20, 50, 60, 0] } : undefined}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><path d="M2 2l5.5 14 2.2-5.8L15.5 8z" fill="#ffa463" stroke="#0b0d12" strokeWidth="1.2" /></svg>
        <span className="ml-3 rounded-full bg-orange px-2 py-0.5 text-[10px] font-medium text-bg">you</span>
      </motion.div>
    </div>
  );
}

/* Code that types itself, the real kind that drives an inventory */
const CODE = `// api/inventory.ts
export async function GET() {
  const cars = await db.car.findMany({
    where: { sold: false },
    orderBy: { price: "asc" },
  })
  return Response.json(cars)
}`;

function CodeVisual({ on }: { on: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? CODE.length : 0);
  useEffect(() => {
    if (!on || reduce) return;
    let i = 0;
    const id = setInterval(() => {
      i = i >= CODE.length + 40 ? 0 : i + 1;
      setN(Math.min(i, CODE.length));
    }, 38);
    return () => clearInterval(id);
  }, [on, reduce]);
  const shown = CODE.slice(0, n);
  return (
    <div className="h-full overflow-hidden rounded-xl border border-white/10 bg-bg/80 p-4">
      <pre className="whitespace-pre-wrap font-mono text-[12px] leading-[1.7] text-muted" aria-label="Example of server code that lists unsold cars">
        {shown.split("\n").map((line, i) => (
          <div key={i}>
            {line.startsWith("//") ? (
              <span className="text-dim">{line}</span>
            ) : (
              line.split(/(export|async|function|const|await|return|false)/).map((tok, j) =>
                ["export", "async", "function", "const", "await", "return", "false"].includes(tok) ? (
                  <span key={j} className="text-orange">{tok}</span>
                ) : (
                  <span key={j} className={/"/.test(tok) ? "text-[#7ee2a8]" : ""}>{tok}</span>
                ),
              )
            )}
          </div>
        ))}
        <span className="caret" />
      </pre>
    </div>
  );
}

/* A cube you can watch turn: the 3D card */
function CubeVisual() {
  const faces = [
    { t: "rotateY(0deg) translateZ(56px)", c: "from-blue/80 to-blue/30", l: "z" },
    { t: "rotateY(90deg) translateZ(56px)", c: "from-orange/80 to-orange/30", l: "3D" },
    { t: "rotateY(180deg) translateZ(56px)", c: "from-white/30 to-white/5", l: "GL" },
    { t: "rotateY(-90deg) translateZ(56px)", c: "from-[#ff2b3a]/70 to-[#ff2b3a]/20", l: "X" },
    { t: "rotateX(90deg) translateZ(56px)", c: "from-white/20 to-white/5", l: "" },
    { t: "rotateX(-90deg) translateZ(56px)", c: "from-white/20 to-white/5", l: "" },
  ];
  return (
    <div className="relative grid h-full place-items-center overflow-hidden rounded-xl border border-white/10 bg-bg/80 [perspective:700px]">
      <div aria-hidden className="absolute bottom-6 h-6 w-40 rounded-[50%] bg-blue/30 blur-xl" />
      <div className="relative h-28 w-28 [transform-style:preserve-3d] [animation:spin3d_9s_linear_infinite] group-hover:[animation-duration:3s]">
        {faces.map((f, i) => (
          <div
            key={i}
            className={`absolute inset-0 grid place-items-center rounded-xl border border-white/20 bg-gradient-to-br ${f.c} font-serif text-[40px] italic text-white/90 backdrop-blur-sm`}
            style={{ transform: f.t }}
          >
            {f.l}
          </div>
        ))}
      </div>
      <style>{`@keyframes spin3d{from{transform:rotateX(-22deg) rotateY(0)}to{transform:rotateX(-22deg) rotateY(360deg)}}`}</style>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { margin: "-15% 0px" });
  const visuals: Record<string, React.ReactNode> = {
    sites: <BuildVisual on={on} />,
    design: <DesignVisual on={on} />,
    apps: <CodeVisual on={on} />,
    "3d": <CubeVisual />,
  };
  const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="mx-auto w-[min(100%-48px,1280px)] sm:w-[min(100%-96px,1280px)]">
        <SectionHead
          label="Services"
          title="Everything your website needs, from one person."
          accent={["one", "person."]}
          intro="You talk to the person who designs the screens and writes the code, from the first call to launch day."
        />
        <div ref={ref} className="mt-16 grid gap-4 lg:grid-cols-12">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              className={spans[i]}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease }}
            >
              <Spotlight className="group flex h-full flex-col rounded-3xl p-6 sm:p-8">
                <div className="h-[220px]">{visuals[s.id]}</div>
                <div className="mt-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-orange">
                  <TechIcon name={s.tag} size={14} />
                  {s.tag}
                </div>
                <h3 className="display mt-3 text-[32px] sm:text-[38px]">{s.title}</h3>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-muted">{s.body}</p>
              </Spotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
