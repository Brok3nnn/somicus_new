"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import type { LandingCopy } from "@/content/copy";

/** One task from any trade, six steps. Switching from today to Somicus moves five of them out of the team's hands. */
export function HandoverSection({ copy }: { copy: LandingCopy["workflow"] }) {
  // Starts at the result, so the section is complete without JS
  const [handed, setHanded] = useState(true);
  const boardRef = useRef<HTMLDivElement>(null);
  const touchedRef = useRef(false);

  // Shows today first and hands over once, when the board is in view
  useEffect(() => {
    const board = boardRef.current;
    if (!board || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let armed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || touchedRef.current) return;
        if (!entry.isIntersecting) {
          if (!armed) setHanded(false);
          armed = true;
          return;
        }
        if (!armed) return;
        observer.disconnect();
        timer = window.setTimeout(() => {
          if (!touchedRef.current) setHanded(true);
        }, 1500);
      },
      { threshold: 0.6 },
    );
    observer.observe(board);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const choose = (next: boolean) => {
    touchedRef.current = true;
    setHanded(next);
  };

  const last = copy.steps.length - 1;
  const counts = handed ? [1, last] : [copy.steps.length, 0];

  return (
    <section id="workflow" aria-labelledby="workflow-heading" className="section-anchor bg-fog px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[920px]">
        <h2 id="workflow-heading" className="display text-center">
          {copy.h2}
        </h2>
        <p className="mx-auto mt-4 max-w-[34em] text-center text-[1.25rem] leading-[1.42] text-balance">{copy.text}</p>

        <div role="group" aria-label={copy.compare} className="relative mx-auto mt-7 grid w-full max-w-[340px] grid-cols-2 rounded-full bg-[#e3e3e8] p-1">
          <span
            aria-hidden="true"
            className={clsx(
              "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-transform duration-500 motion-reduce:transition-none",
              handed && "translate-x-full",
            )}
          />
          {[copy.today, copy.after].map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={handed === (i === 1)}
              onClick={() => choose(i === 1)}
              className="relative min-h-[44px] rounded-full px-3 text-[1.0625rem] font-medium text-ink"
            >
              {label}
            </button>
          ))}
        </div>

        <div ref={boardRef} className="mt-6 rounded-[28px] bg-white p-3 sm:rounded-[36px] sm:p-5">
          <div className="grid grid-cols-2 gap-3 pt-1 pb-3">
            {copy.lanes.map((lane, i) => (
              <p key={lane} className="px-3 sm:flex sm:items-baseline sm:justify-between sm:px-5">
                <span className={clsx("block text-[1.25rem] font-semibold tracking-[-0.02em] sm:text-[1.5rem]", i ? "text-violet" : "text-ink")}>{lane}</span>
                <span className="block text-[1rem]">
                  {counts[i]} {counts[i] === 1 ? copy.unit[0] : copy.unit[1]}
                </span>
              </p>
            ))}
          </div>
          <ol className="grid gap-2">
            {copy.steps.map((step, i) => {
              const moved = handed && i < last;
              return (
                <li key={step.today} className="relative grid grid-cols-2 gap-3">
                  <span aria-hidden="true" className="col-start-1 row-start-1 rounded-[14px] bg-fog" />
                  <span aria-hidden="true" className="col-start-2 row-start-1 rounded-[14px] bg-fog" />
                  <span
                    className={clsx(
                      "z-10 col-start-1 row-start-1 flex min-h-[60px] items-center rounded-[14px] px-3 py-2 text-[1rem] leading-[1.25] font-medium text-ink transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.3,0.9,0.3,1)] motion-reduce:transition-none sm:min-h-[48px] sm:px-5 sm:text-[1.125rem]",
                      moved ? "translate-x-[calc(100%+12px)] bg-mid" : handed ? "bg-ink text-white" : "bg-[#dfdfe5]",
                    )}
                    style={{ transitionDelay: `${i * 90}ms` }}
                  >
                    <span className="sr-only">{copy.lanes[moved ? 1 : 0]}: </span>
                    {handed ? step.after : step.today}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="mx-auto mt-6 max-w-[38em] text-center text-[1.125rem] text-balance">{copy.note}</p>
      </div>
    </section>
  );
}
