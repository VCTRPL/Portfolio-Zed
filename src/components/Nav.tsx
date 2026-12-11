"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-[19px] font-medium tracking-tight" aria-label="zed, back to top">
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink font-serif text-[21px] italic leading-none text-bg">z</span>
      zed
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // before: a strip above the bar in its own colour. iOS Safari draws the page behind the status bar,
  // above where a fixed top:0 element starts, so the strip covers that band once the bar goes solid.
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-200 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-[120px] before:bg-inherit before:content-[''] ${
        scrolled || open ? "border-b border-line bg-bg" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-[min(100%-48px,1280px)] items-center justify-between sm:w-[min(100%-96px,1280px)]">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-line bg-bg-2/60 p-1 backdrop-blur md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[14px] text-muted transition-colors hover:bg-white/[0.06] hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden h-11 items-center rounded-full bg-ink px-5 text-[14px] font-medium text-bg transition-transform hover:-translate-y-0.5 active:scale-95 sm:inline-flex"
          >
            Start a project
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 top-[calc(72px_+_env(safe-area-inset-top))] h-[calc(100svh_-_72px_-_env(safe-area-inset-top))] bg-bg px-6 pt-6 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[...links, { href: "#contact", label: "Contact" }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, ease: [0.23, 1, 0.32, 1], duration: 0.6 }}
                  className="display border-b border-line py-5 text-[44px]"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <a href="#contact" onClick={() => setOpen(false)} className="mt-8 flex h-12 items-center justify-center rounded-full bg-blue font-medium text-white">
              Start a project
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
