"use client";

import { useEffect, useRef } from "react";

export const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Calls back at most once per frame on scroll and resize. Does nothing with reduced motion. */
export function useScrollFrame(callback: () => void) {
  const ref = useRef(callback);
  useEffect(() => {
    ref.current = callback;
  });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const schedule = () => {
      if (!raf)
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          ref.current();
        });
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}
