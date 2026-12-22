"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import type { LandingCopy } from "@/content/copy";

export function EngineSection({ copy }: { copy: LandingCopy["engine"] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState(1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const list = listRef.current;
      if (!list) return;

      const rect = list.getBoundingClientRect();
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
      className="section-anchor border-t border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="max-w-[62ch]">
          <h2
            id="engine-heading"
            className="de-hyphen text-[clamp(1.75rem,1.3rem+1.45vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#f3f6f7]"
          >
            {copy.h2}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.64] text-[#c4d0d4]">{copy.text}</p>
        </div>

        {/* Column headers on desktop */}
        <div
          aria-hidden="true"
          className="mt-14 hidden grid-cols-12 gap-6 pb-3.5 pl-8 text-[0.8125rem] font-medium tracking-[0.01em] text-[#8f9fa5] md:grid"
        >
          <div className="col-span-3">{copy.colBlock}</div>
          <div className="col-span-5">{copy.colJob}</div>
          <div className="col-span-4">{copy.colExample}</div>
        </div>

        {/* 5-row architectural table with continuous scroll-linked left accent track */}
        <div ref={listRef} className="relative mt-10 pl-6 sm:pl-8 md:mt-0">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] rounded-full bg-white/[0.08]"
          />
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[2px] origin-top rounded-full bg-[#9b72f6] will-change-transform"
            style={{
              transform: `scaleY(${progress})`,
            }}
          />

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {copy.blocks.map((block, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <div
                  key={block.name}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="grid grid-cols-1 gap-3 py-7 transition-colors duration-150 md:grid-cols-12 md:items-baseline md:gap-6 md:py-8"
                >
                  <div className="md:col-span-3">
                    <h3
                      className={clsx(
                        "text-[1.125rem] font-semibold tracking-[-0.01em] transition-colors duration-150",
                        isCurrent ? "text-[#ffffff]" : "text-[#eef3f5]",
                      )}
                    >
                      {block.name}
                    </h3>
                    {block.subtitle ? (
                      <p className="mt-1 text-[0.8125rem] font-medium text-[#8f9fa5]">
                        {block.subtitle}
                      </p>
                    ) : null}
                  </div>

                  <p
                    className={clsx(
                      "text-[1.0625rem] leading-[1.6] transition-colors duration-150 md:col-span-5",
                      isCurrent ? "text-[#f3f6f7]" : "text-[#c4d0d4]",
                    )}
                  >
                    <span className="mb-1 block text-[0.8125rem] font-medium text-[#8f9fa5] md:hidden">
                      {copy.colJob}
                    </span>
                    {block.job}
                  </p>

                  <p
                    className={clsx(
                      "text-[1.0625rem] leading-[1.6] transition-colors duration-150 md:col-span-4",
                      isCurrent ? "text-[#f3f6f7]" : "text-[#b6c5ca]",
                    )}
                  >
                    <span className="mb-1 block text-[0.8125rem] font-medium text-[#8f9fa5] md:hidden">
                      {copy.colExample}
                    </span>
                    {block.example}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-9 max-w-[62ch] text-[1.0625rem] leading-[1.64] text-[#b6c5ca]">
          {copy.note}
        </p>
      </div>
    </section>
  );
}
