import type { CSSProperties } from "react";
import { clsx } from "clsx";
import { LANDING_COPY } from "@/content/copy";
import type { Locale } from "@/lib/site";
import { EngineSection } from "@/components/engine-section";
import { HeroScene } from "@/components/hero-scene";
import { PilotContact } from "@/components/pilot-contact";
import { Seen } from "@/components/seen";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkflowSection } from "@/components/workflow-section";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = LANDING_COPY[locale];

  return (
    <div className="bg-white">
      <SiteHeader locale={locale} mode="landing" />

      <main id="main-content">
        <HeroScene hero={copy.hero} mission={copy.mission} />

        {/* Mission points: three plain statements, stepping down like a stair */}
        <div className="relative bg-white px-5 py-28 sm:px-10 sm:py-40">
          <Seen className="grid gap-14 lg:grid-cols-3 lg:gap-12">
            {copy.mission.points.map((point, i) => (
              <div
                key={point.lead}
                className={clsx("rise", i === 1 && "lg:mt-28", i === 2 && "lg:mt-56")}
                style={delay(i * 140)}
              >
                <h3 className="max-w-[13ch] text-[clamp(1.75rem,1.2rem+1.7vw,2.75rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink">
                  {point.lead}
                </h3>
                <p className="mt-5 max-w-[24em] text-[1.1875rem] leading-[1.5]">{point.body}</p>
              </div>
            ))}
          </Seen>
        </div>

        <WorkflowSection copy={copy.workflow} />
        <EngineSection copy={copy.engine} />

        <section
          id="security"
          aria-labelledby="security-heading"
          className="section-anchor bg-lilac px-5 py-28 sm:px-10 sm:py-36"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 id="security-heading" className="display">
                  {copy.security.h2}
                </h2>
                <p className="mt-6 max-w-[24em] text-[1.25rem]">{copy.security.text}</p>
              </div>
            </div>
            <div className="grid gap-5 lg:col-span-6 lg:col-start-7">
              {copy.security.points.map((point) => (
                <Seen key={point.lead}>
                  <div className="rise rounded-2xl bg-white p-8 sm:p-11">
                    <h3 className="text-[clamp(1.625rem,1.2rem+1.3vw,2.25rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
                      {point.lead}
                    </h3>
                    <p className="mt-4 max-w-[32em] text-[1.1875rem]">{point.body}</p>
                  </div>
                </Seen>
              ))}
            </div>
          </div>
        </section>

        <section
          id="pilot"
          aria-labelledby="pilot-heading"
          className="on-dark section-anchor bg-violet px-5 py-28 text-white sm:px-10 sm:py-36"
        >
          <Seen className="grid gap-10 lg:grid-cols-12">
            <h2 id="pilot-heading" className="display rise !text-white lg:col-span-8">
              {copy.pilot.h2}
            </h2>
            <p className="rise max-w-[28em] text-[1.25rem] lg:col-span-4 lg:self-end" style={delay(120)}>
              {copy.pilot.text}
            </p>
          </Seen>

          <Seen className="mt-20">
            <h3 className="text-[1.25rem] font-semibold">{copy.pilot.stepsHeading.replace(/:$/, "")}</h3>
            <ol className="mt-7 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {copy.pilot.steps.map((step, i) => (
                <li key={step.lead} className="rise" style={delay(i * 120)}>
                  <strong className="block text-[1.625rem] leading-[1.1] font-bold tracking-[-0.025em]">
                    {step.lead.replace(/\.$/, "")}
                  </strong>
                  <span className="mt-3 block max-w-[20em] text-[1.125rem]">{step.body}</span>
                </li>
              ))}
            </ol>
          </Seen>

          <div className="mt-20 grid gap-10 rounded-2xl bg-yellow p-8 text-ink sm:p-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-[1.625rem] leading-[1.1] font-bold tracking-[-0.025em]">
                {copy.pilot.fitHeading}
              </h3>
              <ul className="mt-6 space-y-4 text-[1.1875rem] leading-[1.4]">
                {copy.pilot.fitItems.map((item) => (
                  <li key={item} className="flex gap-4">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0">
                      <path d="M4 12.5L9.5 18L20 6.5" fill="none" stroke="#6e3fd8" strokeWidth="4" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <PilotContact copy={copy.pilot.contact} />
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
