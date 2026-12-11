"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";
import { Logo } from "./Nav";

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="mx-auto w-[min(100%-48px,1280px)] sm:w-[min(100%-96px,1280px)]">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] text-muted">Websites for local businesses, designed and built by {profile.name}.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 text-[15px]">
            {[
              ["Work", "#work"],
              ["Services", "#services"],
              ["Process", "#process"],
              ["About", "#about"],
            ].map(([l, h]) => (
              <a key={h} href={h} className="text-muted transition-colors hover:text-ink">{l}</a>
            ))}
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-ink">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-ink">LinkedIn</a>
          </nav>
        </div>
      </div>

      {/* oversized wordmark that lights up under the pointer */}
      <div
        aria-hidden
        className="group relative mt-10 select-none"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--fx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--fy", `${e.clientY - r.top}px`);
        }}
      >
        <p className="text-center font-serif text-[38vw] italic leading-[0.75] tracking-[-0.06em] text-white/[0.04] lg:text-[30vw]">zed</p>
        <p
          className="absolute inset-0 text-center font-serif text-[38vw] italic leading-[0.75] tracking-[-0.06em] text-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:text-[30vw]"
          style={{
            backgroundImage: "radial-gradient(360px circle at var(--fx) var(--fy), #ffa463, #2f6bff 45%, transparent 70%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          zed
        </p>
      </div>

      <div className="mx-auto flex w-[min(100%-48px,1280px)] flex-col justify-between gap-2 border-t border-line py-6 text-[13px] text-dim sm:w-[min(100%-96px,1280px)] sm:flex-row">
        <p>© {year} zed · {profile.name}</p>
        <p>Built with Next.js, Motion and WebGL</p>
      </div>
    </footer>
  );
}
