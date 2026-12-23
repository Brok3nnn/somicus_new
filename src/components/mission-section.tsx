"use client";

import { Fragment, useRef, type CSSProperties } from "react";
import type { LandingCopy } from "@/content/copy";
import { Seen } from "@/components/seen";
import { clamp, useScrollFrame } from "@/lib/use-scroll-frame";

export function MissionSection({ copy }: { copy: LandingCopy["mission"] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = copy.text.split(" ");

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const vh = window.innerHeight;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--s", clamp((vh * 0.85 - r.top) / (vh * 0.4 + r.height * 0.5)).toFixed(3));
  });

  return (
    <section id="mission" aria-labelledby="mission-heading" className="section-anchor px-5 py-28 sm:px-10 sm:py-44">
      <div className="mx-auto max-w-[1160px]">
        <h2 id="mission-heading" className="text-[1.25rem] font-semibold text-violet">
          {copy.h2}
        </h2>
        <p
          ref={ref}
          className="mt-6 text-[clamp(1.625rem,1rem+2.6vw,3.25rem)] leading-[1.16] font-semibold tracking-[-0.032em] text-ink"
          style={{ "--n": words.length } as CSSProperties}
        >
          {words.map((word, i) => (
            <Fragment key={i}>
              <span className="word" style={{ "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </p>
        <Seen className="mt-20 grid gap-4 md:grid-cols-3">
          {copy.points.map((point, i) => (
            <div
              key={point.lead}
              className="rise rounded-[28px] bg-fog p-8"
              style={{ "--d": `${i * 110}ms` } as CSSProperties}
            >
              <h3 className="text-[1.5rem] leading-[1.15] font-semibold tracking-[-0.025em] text-ink">{point.lead}</h3>
              <p className="mt-3 text-[1.125rem]">{point.body}</p>
            </div>
          ))}
        </Seen>
      </div>
    </section>
  );
}
