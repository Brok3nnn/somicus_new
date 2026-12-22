"use client";

import { useState } from "react";
import Image from "next/image";
import type { LandingCopy } from "@/content/copy";
import { HeroFogCanvas } from "@/components/hero-fog-canvas";

export function HeroSection({ copy }: { copy: LandingCopy["hero"] }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[76svh] w-full flex-col justify-center overflow-hidden bg-[#080c0e] pt-28 pb-16 sm:min-h-[78svh] sm:max-h-[860px] sm:pt-32 sm:pb-20"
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

        {/* Delicate WebGL moving valley mist (auto-stops on reduced motion / background tab) */}
        <HeroFogCanvas imageLoaded={imageLoaded} />

        {/* Subtle vertical edge framing — preserves mountain, sky, glowing arch, and silhouettes */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8, 12, 14, 0.36) 0%, rgba(8, 12, 14, 0.08) 24%, rgba(8, 12, 14, 0.04) 64%, rgba(8, 12, 14, 0.62) 88%, #080c0e 100%), radial-gradient(56% 56% at 24% 46%, rgba(8, 12, 14, 0.34) 0%, rgba(8, 12, 14, 0) 100%)",
          }}
        />
      </div>

      {/* Left-aligned Swiss hero typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        <div className="max-w-[50rem]">
          <h1
            id="hero-heading"
            className="de-hyphen de-hyphen-mobile text-[clamp(2.1rem,1.45rem+2.15vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.028em] text-[#f3f6f7] drop-shadow-[0_2px_18px_rgba(6,10,12,0.5)]"
          >
            {copy.h1}
          </h1>

          <p className="mt-6 max-w-[50ch] text-[1.125rem] leading-[1.6] font-normal text-[#e8f0f2] drop-shadow-[0_1px_12px_rgba(6,10,12,0.6)] sm:text-[1.2rem]">
            {copy.text}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#pilot"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#f3f6f7] px-6 py-2.5 text-[0.9375rem] font-medium text-[#080c0e] transition-colors duration-150 hover:bg-[#ffffff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
            >
              {copy.button}
            </a>

            <a
              href="#workflow"
              className="inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium text-[#eef4f6] underline decoration-white/35 decoration-1 underline-offset-[6px] drop-shadow-[0_1px_10px_rgba(6,10,12,0.6)] transition-colors duration-150 hover:text-[#ffffff] hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
            >
              {copy.workflowLink}
            </a>
          </div>

          <p className="mt-5 text-[0.875rem] font-medium tracking-[0.005em] text-[#cad7dc] drop-shadow-[0_1px_10px_rgba(6,10,12,0.6)]">
            {copy.pilotLine}
          </p>
        </div>
      </div>
    </section>
  );
}
