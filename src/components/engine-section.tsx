"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import type { LandingCopy } from "@/content/copy";

export function EngineSection({ copy }: { copy: LandingCopy["engine"] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  // Full line & readable state by default (SSR & no-JS safe)
  const [progress, setProgress] = useState(1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const list = listRef.current;
      if (!list) return;

      const rect = list.getBoundingClientRect();
      // Anchor point roughly at 58% of viewport height so line fills naturally while reading down & reverses scrolling up
      const anchorY = window.innerHeight * 0.58;
      const raw = (anchorY - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);

      if (clamped <= 0.01 || clamped >= 0.999) {
        setActiveIndex(clamped >= 0.999 ? copy.blocks.length - 1 : null);
        return;
      }

      let currentIdx: number | null = null;
      for (let i = 0; i < rowRefs.current.length; i++) {
        const row = rowRefs.current[i];
        if (!row) continue;
        const r = row.getBoundingClientRect();
        if (r.top <= anchorY) {
          currentIdx = i;
        }
      }
      setActiveIndex(currentIdx);
    };

    const schedule = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setProgress(1);
        setActiveIndex(null);
      } else {
        update();
      }
    };
    mq.addEventListener("change", onMotionChange);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", onMotionChange);
    };
  }, [copy.blocks.length]);

  return (
    <section
      id="engine"
      aria-labelledby="engine-heading"
      className="section-anchor border-t border-[#223238] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="max-w-[65ch]">
          <h2
            id="engine-heading"
            className="de-hyphen text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#f1f5f6]"
          >
            {copy.h2}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.6] text-[#c7d3d6]">{copy.text}</p>
        </div>

        {/* Column headers on desktop */}
        <div
          aria-hidden="true"
          className="mt-12 hidden grid-cols-12 gap-6 pl-7 pb-3 text-[0.875rem] font-medium text-[#93a7ad] md:grid"
        >
          <div className="col-span-3">{copy.colBlock}</div>
          <div className="col-span-5">{copy.colJob}</div>
          <div className="col-span-4">{copy.colExample}</div>
        </div>

        {/* 5-row architectural table with continuous scroll-linked left accent track */}
        <div ref={listRef} className="relative mt-8 pl-6 sm:pl-7 md:mt-0">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] bg-[#223238]"
          />
          {/* Scroll-filled accent line (pure GPU scaleY transform) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-[#9b72f6] will-change-transform"
            style={{
              transform: `scaleY(${progress})`,
            }}
          />

          <div className="divide-y divide-[#223238] border-y border-[#223238]">
            {copy.blocks.map((block, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <div
                  key={block.name}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="grid grid-cols-1 gap-3 py-6 transition-colors duration-150 md:grid-cols-12 md:items-baseline md:gap-6 md:py-7"
                >
                  <div className="md:col-span-3">
                    <h3
                      className={clsx(
                        "text-[1.125rem] font-semibold transition-colors duration-150",
                        isCurrent ? "text-[#ffffff]" : "text-[#f1f5f6]",
                      )}
                    >
                      {block.name}
                    </h3>
                    {block.subtitle ? (
                      <p className="mt-0.5 text-[0.875rem] font-medium text-[#93a7ad]">
                        {block.subtitle}
                      </p>
                    ) : null}
                  </div>

                  <p
                    className={clsx(
                      "text-[1.0625rem] leading-[1.58] transition-colors duration-150 md:col-span-5",
                      isCurrent ? "text-[#f1f5f6]" : "text-[#c7d3d6]",
                    )}
                  >
                    <span className="mb-1 block text-[0.8125rem] font-medium text-[#93a7ad] md:hidden">
                      {copy.colJob}
                    </span>
                    {block.job}
                  </p>

                  <p
                    className={clsx(
                      "text-[1.0625rem] leading-[1.58] transition-colors duration-150 md:col-span-4",
                      isCurrent ? "text-[#f1f5f6]" : "text-[#c7d3d6]",
                    )}
                  >
                    <span className="mb-1 block text-[0.8125rem] font-medium text-[#93a7ad] md:hidden">
                      {copy.colExample}
                    </span>
                    {block.example}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 max-w-[65ch] text-[1.0625rem] leading-[1.6] text-[#c7d3d6]">
          {copy.note}
        </p>
      </div>
    </section>
  );
}
