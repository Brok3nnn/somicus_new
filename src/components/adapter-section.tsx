"use client";

import { useRef, useState } from "react";
import { clsx } from "clsx";
import type { AdapterExample, LandingCopy } from "@/content/copy";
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
    frame: "rounded-t-lg border-4 border-[#2f63c8] bg-[#ece9d8] font-[Verdana,Tahoma,sans-serif] text-black",
    title: "bg-[#2f63c8] text-white font-bold",
    field: "bg-white border border-[#7f9db9]",
  },
];

function OldProgram({ example, skin, step }: { example: AdapterExample; skin: (typeof SKINS)[number]; step: number }) {
  return (
    <div className={clsx("text-[14px] leading-[1.4] tracking-normal shadow-[0_18px_40px_rgba(0,0,0,0.14)]", skin.frame)}>
      <p className={clsx("px-3 py-1.5", skin.title)}>{example.title}</p>
      <div className="grid gap-3 p-4">
        {example.fields.map((f, i) => (
          <div key={f.label}>
            <span className="mb-1 block">{f.label}</span>
            <span
              className={clsx(
                "block h-[32px] truncate px-2 leading-[30px] outline-2 transition-[outline-color] duration-300",
                skin.field,
                step === i + 1 ? "outline-violet" : "outline-transparent",
              )}
            >
              <span className="typed" data-on={step > i}>
                {f.value}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** One command from the AI fills three different programs while the visitor scrolls. */
export function AdapterSection({ copy }: { copy: LandingCopy["workflow"] }) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(9);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const vh = window.innerHeight;
    const r = el.getBoundingClientRect();
    const pinned = r.height > vh * 2.2 && window.innerWidth >= 1024;
    const p = pinned ? clamp(-r.top / (r.height - vh)) : clamp((vh * 0.6 - r.top) / (r.height * 0.7));
    setStep(Math.floor(p * 6));
  });

  return (
    <section ref={ref} id="workflow" aria-labelledby="workflow-heading" className="pin-scene bg-fog">
      <div className="pin-stage flex flex-col justify-center px-5 pt-24 pb-16 sm:px-10">
        <div className="mx-auto w-full max-w-[1160px]">
          <h2 id="workflow-heading" className="display text-center">
            {copy.h2}
          </h2>
          <p className="mx-auto mt-5 max-w-[36em] text-center text-[1.25rem] text-balance">{copy.text}</p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="rounded-[22px] rounded-br-[6px] bg-violet px-6 py-3.5 text-[1.25rem] font-medium text-white">
              {copy.command}
            </p>
            <p className={clsx("text-[1rem] font-semibold text-violet transition-opacity duration-300", step < 1 && "opacity-30")}>
              {copy.layer}
            </p>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
            {copy.examples.map((example, i) => (
              <div key={example.trade}>
                <OldProgram example={example} skin={SKINS[i]} step={step} />
                <p className="mt-4 text-center text-[1rem] font-medium text-ink">{example.trade}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-[0.9375rem]">{copy.note}</p>
        </div>
      </div>
    </section>
  );
}
