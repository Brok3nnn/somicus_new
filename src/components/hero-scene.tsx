"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import type { LandingCopy } from "@/content/copy";
import { HeroFogCanvas } from "@/components/hero-fog-canvas";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Hero and mission share one fixed photo. The mission text scrolls over it and lights up word by word. */
export function HeroScene({
  hero,
  mission,
}: {
  hero: LandingCopy["hero"];
  mission: LandingCopy["mission"];
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const words = mission.text.split(" ");

  useEffect(() => {
    const scene = sceneRef.current;
    const text = textRef.current;
    if (!scene || !text) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      scene.style.setProperty("--p", clamp(-scene.getBoundingClientRect().top / (vh * 0.8)).toFixed(3));
      const r = text.getBoundingClientRect();
      scene.style.setProperty("--s", clamp((vh * 0.82 - r.top) / (vh * 0.42 + r.height * 0.4)).toFixed(3));
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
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

  return (
    <div ref={sceneRef} className="relative bg-[#cbb8ec]">
      <div className="pointer-events-none sticky top-0 h-svh overflow-hidden">
        <div className="scene-photo absolute inset-0">
          <Image
            src="/hero-morgen.jpg"
            alt=""
            fill
            priority
            quality={85}
            sizes="100vw"
            onLoad={() => setImageLoaded(true)}
            className="object-cover object-center"
          />
          <HeroFogCanvas imageLoaded={imageLoaded} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-[#2a1b52]/85 to-transparent" />
        <div className="scene-veil absolute inset-0" />
      </div>

      <section
        id="top"
        aria-labelledby="hero-heading"
        className="on-dark relative -mt-[100svh] flex min-h-svh flex-col justify-between gap-10 px-5 pt-32 pb-8 sm:px-10 sm:pb-10 lg:pt-36"
      >
        <h1
          id="hero-heading"
          className="max-w-[11ch] text-[clamp(2.3rem,1rem+5vw,6rem)] leading-[0.94] [word-spacing:0.06em] lg:max-w-none lg:hyphens-none font-bold tracking-[-0.045em] text-ink"
        >
          {hero.h1}
        </h1>

        <div className="flex flex-col gap-7 text-white lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[31em] text-[1.1875rem] leading-[1.42] font-medium sm:text-[1.375rem]">
            {hero.text}
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-4">
            <span className="text-[1rem] font-medium">{hero.pilotLine}</span>
            <a
              href="#pilot"
              className="inline-flex min-h-[56px] items-center rounded-lg bg-yellow px-7 text-[1.0625rem] font-semibold text-ink transition-colors duration-150 hover:bg-white"
            >
              {hero.button}
            </a>
          </div>
        </div>
      </section>

      <section
        id="mission"
        aria-labelledby="mission-heading"
        className="relative flex min-h-[135svh] flex-col justify-center px-5 py-32 sm:px-10"
      >
        <h2 id="mission-heading" className="display max-w-[12ch] !text-white">
          {mission.h2}
        </h2>
        <p
          ref={textRef}
          className="mt-10 max-w-[30em] text-[clamp(1.375rem,1rem+1.35vw,2.125rem)] leading-[1.3] font-medium tracking-[-0.015em] text-white lg:ml-[33.33%]"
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
      </section>
    </div>
  );
}
