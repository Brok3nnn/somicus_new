import type { CSSProperties } from "react";
import Image from "next/image";
import { LANDING_COPY } from "@/content/copy";
import type { Locale } from "@/lib/site";
import { AdapterSection } from "@/components/adapter-section";
import { EngineSection } from "@/components/engine-section";
import { HeroDemo } from "@/components/hero-demo";
import { MissionSection } from "@/components/mission-section";
import { PilotContact } from "@/components/pilot-contact";
import { Seen } from "@/components/seen";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const delay = (i: number) => ({ "--d": `${i * 100}ms` }) as CSSProperties;

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = LANDING_COPY[locale];

  return (
    <div className="bg-white">
      <SiteHeader locale={locale} mode="landing" />

      <main id="main-content">
        <section id="top" aria-labelledby="hero-heading" className="px-3 pt-24 pb-8 sm:px-6 sm:pt-26">
          <div className="mx-auto max-w-[62rem] px-2 text-center">
            <h1
              id="hero-heading"
              className="text-[clamp(2.375rem,1.3rem+4.4vw,5rem)] leading-[1.03] font-semibold tracking-[-0.042em] text-balance text-ink"
            >
              {copy.hero.h1}
            </h1>
            <p className="mx-auto mt-5 max-w-[40em] text-[1.1875rem] leading-[1.45] text-balance sm:text-[1.3125rem]">
              {copy.hero.text}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[1.0625rem] font-medium">
              <a
                href="#pilot"
                className="inline-flex min-h-[50px] items-center rounded-full bg-violet px-7 text-white transition-colors duration-150 hover:bg-[#5c31bd]"
              >
                {copy.hero.button}
              </a>
              <a href="#workflow" className="py-2 text-violet underline-offset-4 hover:underline">
                {copy.hero.link}
              </a>
              <span className="w-full text-[1rem] font-normal md:w-auto">{copy.hero.pilotLine}</span>
            </div>
          </div>
          <div className="mt-9">
            <HeroDemo copy={copy.demo} />
          </div>
        </section>

        <MissionSection copy={copy.mission} />
        <AdapterSection copy={copy.workflow} />
        <EngineSection copy={copy.engine} />

        <section id="security" aria-labelledby="security-heading" className="section-anchor bg-fog px-5 py-28 sm:px-10 sm:py-36">
          <div className="mx-auto max-w-[1160px]">
            <h2 id="security-heading" className="display text-center">
              {copy.security.h2}
            </h2>
            <p className="mx-auto mt-5 max-w-[34em] text-center text-[1.25rem]">{copy.security.text}</p>
            <Seen className="mt-14 grid gap-4 md:grid-cols-2">
              {copy.security.points.map((point, i) => (
                <div key={point.lead} className="rise rounded-[28px] bg-white p-8 sm:p-10" style={delay(i)}>
                  <h3 className="text-[1.625rem] leading-[1.15] font-semibold tracking-[-0.025em] text-ink">{point.lead}</h3>
                  <p className="mt-3 max-w-[30em] text-[1.125rem]">{point.body}</p>
                </div>
              ))}
            </Seen>
          </div>
        </section>

        <section id="pilot" aria-labelledby="pilot-heading" className="section-anchor px-5 py-28 sm:px-10 sm:py-40">
          <div className="mx-auto max-w-[1160px]">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 id="pilot-heading" className="display">
                  {copy.pilot.h2}
                </h2>
                <p className="mt-6 max-w-[30em] text-[1.25rem]">{copy.pilot.text}</p>
                <h3 className="mt-10 text-[1.25rem] font-semibold text-ink">{copy.pilot.fitHeading}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[1.125rem] marker:text-violet">
                  {copy.pilot.fitItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-fog max-lg:aspect-[4/3]">
                <Image
                  src="/betrieb.jpg"
                  alt={copy.pilot.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover object-bottom"
                />
              </div>
            </div>

            <Seen className="mt-20">
              <h3 className="text-[1.25rem] font-semibold text-ink">{copy.pilot.stepsHeading}</h3>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {copy.pilot.steps.map((step, i) => (
                  <li key={step.lead} className="rise rounded-[28px] bg-fog p-7" style={delay(i)}>
                    <strong className="block text-[1.3125rem] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">
                      {step.lead}
                    </strong>
                    <span className="mt-2.5 block text-[1.0625rem]">{step.body}</span>
                  </li>
                ))}
              </ol>
            </Seen>

            <div className="mt-4 rounded-[32px] bg-violet p-8 text-white sm:p-14">
              <PilotContact copy={copy.pilot.contact} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
