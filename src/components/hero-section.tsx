"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { LandingCopy } from "@/content/copy";
import { HeroFogCanvas } from "@/components/hero-fog-canvas";

export function HeroSection({ copy }: { copy: LandingCopy["hero"] }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [fogAvailable, setFogAvailable] = useState(false);
  const [fogPaused, setFogPaused] = useState(false);

  const handleAvailability = useCallback((available: boolean) => {
    setFogAvailable(available);
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[80svh] w-full flex-col justify-center overflow-hidden bg-[#0a1012] pt-24 pb-16 sm:min-h-[82svh] sm:pt-28 sm:pb-20"
    >
      {/* Crisp full-bleed mountain photograph — immediate LCP */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          onLoad={() => setImageLoaded(true)}
          className="object-cover object-center"
        />

        {/* Delicate WebGL moving valley mist (premultiplied alpha, no washout) */}
        <HeroFogCanvas
          imageLoaded={imageLoaded}
          paused={fogPaused}
          onAvailabilityChange={handleAvailability}
        />

        {/* Light vertical edge framing only — preserves full sky, mountain, portal, and silhouettes */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10, 16, 18, 0.34) 0%, rgba(10, 16, 18, 0.08) 26%, rgba(10, 16, 18, 0.04) 62%, rgba(10, 16, 18, 0.56) 88%, #0a1012 100%), radial-gradient(58% 58% at 24% 46%, rgba(10, 16, 18, 0.36) 0%, rgba(10, 16, 18, 0) 100%)",
          }}
        />
      </div>

      {/* Left-aligned Swiss hero grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        <div className="max-w-[48rem]">
          <h1
            id="hero-heading"
            className="de-hyphen de-hyphen-mobile text-[clamp(2.15rem,1.45rem+2.5vw,3.55rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-[#f1f5f6] drop-shadow-[0_2px_18px_rgba(6,10,12,0.55)]"
          >
            {copy.h1}
          </h1>

          <p className="mt-6 max-w-[52ch] text-[1.125rem] leading-[1.58] font-normal text-[#eef4f6] drop-shadow-[0_1px_12px_rgba(6,10,12,0.65)] sm:text-[1.25rem]">
            {copy.text}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#pilot"
              className="inline-flex min-h-[46px] items-center justify-center bg-[#f1f5f6] px-6 py-3 text-[1rem] font-medium text-[#0a1012] transition-colors duration-150 hover:bg-[#ffffff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
            >
              {copy.button}
            </a>

            <a
              href="#workflow"
              className="inline-flex min-h-[44px] items-center text-[1rem] font-medium text-[#f1f5f6] underline decoration-[#c7d3d6] decoration-1 underline-offset-8 drop-shadow-[0_1px_10px_rgba(6,10,12,0.6)] transition-colors duration-150 hover:text-[#b698fa] hover:decoration-[#b698fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
            >
              {copy.workflowLink}
            </a>
          </div>

          <p className="mt-4 text-[0.9375rem] font-medium text-[#dce6e8] drop-shadow-[0_1px_10px_rgba(6,10,12,0.65)]">
            {copy.pilotLine}
          </p>
        </div>
      </div>

      {/* Subtle motion toggle button (visible only when WebGL fog is active) */}
      {fogAvailable ? (
        <div className="absolute right-5 bottom-6 z-20 sm:right-8">
          <button
            type="button"
            onClick={() => setFogPaused((p) => !p)}
            aria-label={fogPaused ? copy.resumeFogAria : copy.pauseFogAria}
            aria-pressed={fogPaused}
            className="inline-flex size-9 items-center justify-center border border-[#354c54] bg-[#0a1012]/70 text-[#c7d3d6] transition-colors duration-150 hover:border-[#93a7ad] hover:text-[#f1f5f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b72f6]"
          >
            {fogPaused ? (
              <Play className="size-3.5" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      ) : null}
    </section>
  );
}
