"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Smooth, eased wheel scrolling. Off when the visitor asks for reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // anchors land just under the fixed nav, whose height grows by the iPhone status bar (safe area)
    const navH = document.querySelector("header")?.getBoundingClientRect().height || 72;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -navH } });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return null;
}
