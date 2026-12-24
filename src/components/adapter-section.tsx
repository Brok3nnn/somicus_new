"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import type { LandingCopy, RouteExample } from "@/content/copy";
import { clamp, useScrollFrame } from "@/lib/use-scroll-frame";

/** Three invented old programs that look nothing alike. */
const SKINS = [
  {
    frame: "border border-[#8b8b8b] bg-[#d6d3ce] font-[Tahoma,Verdana,sans-serif] text-black",
    title: "bg-[#33527f] text-white font-bold",
    field: "bg-white border border-t-[#6f6f6f] border-l-[#6f6f6f] border-r-white border-b-white",
  },
  {
    frame: "border border-[#0b2a1a] bg-[#07170f] font-[Consolas,'Courier_New',monospace] text-[#8df0b4]",
    title: "bg-[#8df0b4] text-[#07170f] font-bold",
    field: "bg-[#0e2a1c]",
  },
  {
    frame: "border border-[#2f63c8] bg-[#ece9d8] font-[Verdana,Tahoma,sans-serif] text-black",
    title: "bg-[#2f63c8] text-white font-bold",
    field: "bg-white border border-[#7f9db9]",
  },
];

/** Which step of the route is active while field i is written. Typing is one step in the first two programs. */
const stepAt = (route: number, step: number) => (route === 2 ? step - 1 : step === 1 ? 0 : step <= 4 ? 1 : 2);

function Route({ example, index, step }: { example: RouteExample; index: number; step: number }) {
  const skin = SKINS[index];
  const active = step < 1 ? -1 : step > 5 ? 3 : stepAt(index, step);
  /** The import fills line by line with its steps, the others after the form is open. */
  const shown = index === 2 ? step - 1 : step - 2;

  return (
    <div className="flex flex-col rounded-[28px] bg-white p-5">
      <h3 className="px-1 text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{example.route}</h3>
      <ol className="mt-3 grid gap-1 text-[1rem] leading-[1.3]">
        {example.steps.map((s, i) => (
          <li
            key={s}
            className={clsx(
              "rounded-[11px] px-3.5 py-2 transition-colors duration-300",
              i === active ? "bg-violet font-medium text-white" : i < active ? "bg-lilac text-ink" : "bg-fog",
            )}
          >
            {s}
          </li>
        ))}
      </ol>
      <div className={clsx("mt-4 text-[14px] leading-[1.4] tracking-normal", skin.frame)}>
        <p className={clsx("px-3 py-1.5", skin.title)}>{example.title}</p>
        <div className="grid gap-2 p-3">
          {example.lines.map((line, i) => (
            <div key={line.label} className="grid grid-cols-[84px_minmax(0,1fr)] items-center">
              <span>{line.label}</span>
              <span
                className={clsx(
                  "block h-[30px] truncate px-2 leading-[28px] outline-2 transition-[outline-color] duration-300",
                  skin.field,
                  shown === i && step <= 5 ? "outline-violet" : "outline-transparent",
                )}
              >
                <span className="typed" data-on={shown >= i}>
                  {line.value}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Same condition as .pin-scene in globals.css */
const isPinned = () => window.matchMedia("(min-width: 1024px) and (min-height: 700px)").matches;

/** The same order reaches three different programs, each on its own route, while the visitor scrolls. */
export function AdapterSection({ copy }: { copy: LandingCopy["workflow"] }) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(9);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const vh = window.innerHeight;
    const r = el.getBoundingClientRect();
    if (isPinned()) setStep(Math.floor(clamp(-r.top / (r.height - vh)) * 7.5));
  });

  // Small screens have no pinned scene: there the routes play once by themselves
  useEffect(() => {
    const el = ref.current?.querySelector("[data-routes]");
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isPinned()) return;
        if (!entry?.isIntersecting) {
          setStep(0);
          return;
        }
        observer.disconnect();
        let s = 0;
        timer = window.setInterval(() => {
          s += 1;
          setStep(s);
          if (s >= 7) window.clearInterval(timer);
        }, 850);
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section ref={ref} id="workflow" aria-labelledby="workflow-heading" className="pin-scene bg-fog">
      <div className="pin-stage flex flex-col justify-center px-5 pt-20 pb-10 max-lg:py-24 sm:px-10">
        <div className="mx-auto w-full max-w-[1160px]">
          <h2 id="workflow-heading" className="display text-center">
            {copy.h2}
          </h2>
          <p className="mx-auto mt-4 max-w-[36em] text-center text-[1.25rem] leading-[1.42] text-balance">{copy.text}</p>

          <div className="mx-auto mt-7 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-[24px] bg-violet p-2 text-white">
            <p className="px-4 py-1.5 text-[1.125rem] font-semibold">{copy.task}</p>
            {copy.facts.map((fact) => (
              <span key={fact} className="rounded-[16px] bg-white px-4 py-1.5 text-[1rem] font-medium text-ink">
                {fact}
              </span>
            ))}
          </div>

          <div data-routes className="mt-6 grid gap-4 md:grid-cols-3">
            {copy.routes.map((example, i) => (
              <Route key={example.route} example={example} index={i} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
